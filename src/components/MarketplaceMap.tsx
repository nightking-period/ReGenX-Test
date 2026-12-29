import { useCallback, useRef, useState } from 'react';
import {
    GoogleMap,
    useLoadScript,
    OverlayView,
    InfoWindow,
} from '@react-google-maps/api';
import { motion, AnimatePresence } from 'motion/react';
import { Droplet, Zap, Flame, Recycle, MapPin, X } from 'lucide-react';
import { Button } from './ui/button';
import type { MarketplaceListing } from '../types/database.types';

const MAP_CENTER = { lat: 17.385044, lng: 78.486671 }; // Hyderabad, India
const MAP_ZOOM = 13;

// MUST be defined outside the component — a stable reference prevents useLoadScript
// from reloading the Maps API on every render cycle.
const GOOGLE_MAPS_LIBRARIES: ("places" | "geometry" | "drawing")[] = ['places'];

const MAP_STYLES: google.maps.MapTypeStyle[] = [
    { featureType: 'all', elementType: 'geometry', stylers: [{ color: '#f8f4ed' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9e4f0' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
    { featureType: 'road.arterial', elementType: 'geometry', stylers: [{ color: '#fef3c7' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#fde68a' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#d1fae5' }] },
    { featureType: 'poi.business', stylers: [{ visibility: 'off' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative', elementType: 'labels.text.fill', stylers: [{ color: '#64748b' }] },
    { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
];

const MAP_OPTIONS: google.maps.MapOptions = {
    styles: MAP_STYLES,
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
    clickableIcons: false,
};

const RESOURCE_CONFIG: Record<string, {
    icon: React.FC<{ className?: string }>;
    bg: string;
    border: string;
    text: string;
    glow: string;
    label: string;
}> = {
    water: {
        icon: Droplet,
        bg: 'bg-blue-500',
        border: 'border-blue-300',
        text: 'text-blue-700',
        glow: '#3b82f6',
        label: 'Water',
    },
    electricity: {
        icon: Zap,
        bg: 'bg-amber-400',
        border: 'border-amber-300',
        text: 'text-amber-700',
        glow: '#f59e0b',
        label: 'Electricity',
    },
    heat: {
        icon: Flame,
        bg: 'bg-orange-500',
        border: 'border-orange-300',
        text: 'text-orange-700',
        glow: '#f97316',
        label: 'Heat',
    },
    waste: {
        icon: Recycle,
        bg: 'bg-emerald-500',
        border: 'border-emerald-300',
        text: 'text-emerald-700',
        glow: '#10b981',
        label: 'Waste',
    },
};

interface MarketplaceMapProps {
    listings: MarketplaceListing[];
    onBuySell: (listing: MarketplaceListing) => void;
}

// ─── Custom Animated Marker ─────────────────────────────────────────────────
function ResourceMarker({
    listing,
    isSelected,
    onClick,
}: {
    listing: MarketplaceListing;
    isSelected: boolean;
    onClick: () => void;
}) {
    const cfg = RESOURCE_CONFIG[listing.resource_type] || {
        icon: MapPin,
        bg: 'bg-slate-500',
        border: 'border-slate-300',
        text: 'text-slate-700',
        glow: '#64748b',
        label: listing.resource_type,
    };
    const Icon = cfg.icon;

    return (
        <div onClick={onClick} style={{ transform: 'translate(-50%, -100%)', cursor: 'pointer' }}>
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.15 }}
                className="relative"
            >
                {/* Pulse ring */}
                <motion.div
                    className={`absolute inset-0 rounded-full ${cfg.bg} opacity-30`}
                    animate={{ scale: [1, 2.2, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ width: 44, height: 44 }}
                />

                {/* Pin body */}
                <div
                    className={`w-11 h-11 rounded-full ${cfg.bg} border-2 border-white shadow-xl flex items-center justify-center text-white relative z-10`}
                    style={{
                        boxShadow: isSelected
                            ? `0 0 0 3px white, 0 0 0 5px ${cfg.glow}, 0 8px 20px ${cfg.glow}80`
                            : `0 4px 14px ${cfg.glow}80`,
                    }}
                >
                    <Icon className="w-5 h-5" />
                </div>

                {/* Pin tail */}
                <div
                    className={`absolute left-1/2 -translate-x-1/2 -bottom-2 w-3 h-3 ${cfg.bg} rotate-45 -z-0`}
                    style={{ bottom: -6 }}
                />

                {/* Type badge */}
                <div
                    className={`absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold px-2 py-0.5 rounded-full bg-white shadow border ${cfg.border} ${cfg.text}`}
                >
                    {listing.listing_type === 'buy' ? '🛒 Buy' : '💰 Sell'}
                </div>
            </motion.div>
        </div>
    );
}

// ─── Info Window Panel ────────────────────────────────────────────────────────
function ListingInfoWindow({
    listing,
    onClose,
    onAction,
}: {
    listing: MarketplaceListing;
    onClose: () => void;
    onAction: () => void;
}) {
    const cfg = RESOURCE_CONFIG[listing.resource_type] || {
        icon: MapPin,
        bg: 'bg-slate-500',
        border: 'border-slate-200',
        text: 'text-slate-700',
        glow: '#64748b',
        label: listing.resource_type,
    };
    const Icon = cfg.icon;
    const isBuy = listing.listing_type === 'buy';

    return (
        <div
            className="bg-white rounded-2xl shadow-2xl border border-amber-100 overflow-hidden"
            style={{ width: 260, fontFamily: 'inherit' }}
            onClick={(e) => e.stopPropagation()}
        >
            {/* Header */}
            <div className={`${cfg.bg} p-3 flex items-center justify-between`}>
                <div className="flex items-center gap-2 text-white">
                    <Icon className="w-5 h-5" />
                    <span className="font-semibold capitalize text-sm">{listing.resource_type}</span>
                    <span className="text-xs opacity-80 bg-white/20 rounded-full px-2 py-0.5">
                        {isBuy ? 'For Sale' : 'Buying'}
                    </span>
                </div>
                <button
                    onClick={onClose}
                    className="text-white/80 hover:text-white rounded-full p-0.5 hover:bg-white/20 transition"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            {/* Body */}
            <div className="p-3 space-y-2">
                {listing.address && (
                    <div className="flex items-start gap-1.5 text-xs text-slate-500">
                        <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-amber-500" />
                        <span>{listing.address}</span>
                    </div>
                )}
                {listing.description && (
                    <p className="text-xs text-slate-600 font-medium">{listing.description}</p>
                )}

                <div className="bg-amber-50 rounded-xl p-2.5 space-y-1.5">
                    <Row label="Available" value={`${listing.quantity} ${listing.unit}`} />
                    <Row label="Price / unit" value={`₹${listing.price}`} />
                    <Row
                        label="Estimated total"
                        value={`₹${(listing.price * listing.quantity).toFixed(0)}`}
                        highlight
                    />
                </div>

                {listing.listing_type === 'buy' && (
                    <p className="text-[10px] text-emerald-600 font-medium text-center">
                        🌱 Earn {Math.floor(listing.price * listing.quantity * 0.05)} ReGenCredits
                    </p>
                )}
            </div>

            {/* Action */}
            <div className="px-3 pb-3">
                <Button
                    onClick={onAction}
                    className={`w-full text-sm font-semibold text-white ${isBuy
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600'
                        : 'bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600'
                        }`}
                >
                    {isBuy ? '🛒 Buy Now' : '💰 Sell Now'}
                </Button>
            </div>
        </div>
    );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
    return (
        <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500">{label}</span>
            <span className={`text-xs font-semibold ${highlight ? 'text-amber-600 text-sm' : 'text-slate-700'}`}>
                {value}
            </span>
        </div>
    );
}

// ─── Main Map Component ───────────────────────────────────────────────────────
export default function MarketplaceMap({ listings, onBuySell }: MarketplaceMapProps) {
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
        libraries: GOOGLE_MAPS_LIBRARIES,
    });

    const mapRef = useRef<google.maps.Map | null>(null);
    const [selectedListing, setSelectedListing] = useState<MarketplaceListing | null>(null);

    const onMapLoad = useCallback((map: google.maps.Map) => {
        mapRef.current = map;
    }, []);

    const handleMarkerClick = (listing: MarketplaceListing) => {
        setSelectedListing((prev) => (prev?.id === listing.id ? null : listing));
        if (listing.latitude && listing.longitude && mapRef.current) {
            mapRef.current.panTo({ lat: listing.latitude, lng: listing.longitude });
        }
    };

    const handleAction = () => {
        if (selectedListing) {
            onBuySell(selectedListing);
            setSelectedListing(null);
        }
    };

    if (loadError) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-amber-50 rounded-xl border-2 border-amber-200">
                <div className="text-center p-8">
                    <MapPin className="w-12 h-12 mx-auto mb-3 text-amber-400" />
                    <p className="text-slate-600 font-medium">Failed to load Google Maps</p>
                    <p className="text-xs text-slate-500 mt-1">Check your API key in .env</p>
                </div>
            </div>
        );
    }

    if (!isLoaded) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl border-2 border-amber-200">
                <div className="text-center">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        <MapPin className="w-12 h-12 mx-auto text-amber-500" />
                    </motion.div>
                    <p className="text-slate-600 mt-3 text-sm">Loading map...</p>
                </div>
            </div>
        );
    }

    // Spread listings that have no coordinates across Hyderabad as fallback
    const FALLBACK_COORDS = [
        { lat: 17.4123, lng: 78.4772 },
        { lat: 17.3850, lng: 78.4867 },
        { lat: 17.4200, lng: 78.4500 },
        { lat: 17.3616, lng: 78.4747 },
        { lat: 17.4400, lng: 78.4980 },
        { lat: 17.4000, lng: 78.5100 },
        { lat: 17.4500, lng: 78.4600 },
        { lat: 17.3750, lng: 78.5200 },
    ];

    const validListings = listings.map((l, i) => ({
        ...l,
        latitude: l.latitude ?? FALLBACK_COORDS[i % FALLBACK_COORDS.length].lat,
        longitude: l.longitude ?? FALLBACK_COORDS[i % FALLBACK_COORDS.length].lng,
        address: l.address ?? 'Hyderabad, Telangana',
    }));

    return (
        <div className="relative w-full h-full rounded-xl overflow-hidden border-2 border-amber-200 shadow-xl">
            <GoogleMap
                mapContainerStyle={{ width: '100%', height: '100%' }}
                center={MAP_CENTER}
                zoom={MAP_ZOOM}
                options={MAP_OPTIONS}
                onLoad={onMapLoad}
                onClick={() => setSelectedListing(null)}
            >
                {/* Resource markers */}
                {validListings.map((listing) => (
                    <OverlayView
                        key={listing.id}
                        position={{ lat: listing.latitude!, lng: listing.longitude! }}
                        mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                    >
                        <ResourceMarker
                            listing={listing}
                            isSelected={selectedListing?.id === listing.id}
                            onClick={() => handleMarkerClick(listing)}
                        />
                    </OverlayView>
                ))}

                {/* Info window */}
                {selectedListing && selectedListing.latitude && selectedListing.longitude && (
                    <InfoWindow
                        position={{ lat: selectedListing.latitude, lng: selectedListing.longitude }}
                        onCloseClick={() => setSelectedListing(null)}
                        options={{ disableAutoPan: false, pixelOffset: new window.google.maps.Size(0, -60) }}
                    >
                        <ListingInfoWindow
                            listing={selectedListing}
                            onClose={() => setSelectedListing(null)}
                            onAction={handleAction}
                        />
                    </InfoWindow>
                )}
            </GoogleMap>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-amber-100 p-3">
                <p className="text-[10px] text-slate-500 font-semibold mb-2 uppercase tracking-wider">Resources</p>
                <div className="space-y-1.5">
                    {Object.entries(RESOURCE_CONFIG).map(([key, cfg]) => {
                        const Icon = cfg.icon;
                        return (
                            <div key={key} className="flex items-center gap-2">
                                <div className={`w-5 h-5 rounded-full ${cfg.bg} flex items-center justify-center`}>
                                    <Icon className="w-3 h-3 text-white" />
                                </div>
                                <span className="text-xs text-slate-600">{cfg.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Listings count badge */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-full shadow-lg border border-amber-200 px-4 py-1.5 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-slate-700">
                    {validListings.length} live listing{validListings.length !== 1 ? 's' : ''} near you
                </span>
            </div>
        </div>
    );
}
