import { motion } from 'motion/react';
import { Droplet, Zap, Flame, Recycle, MapPin, TrendingUp, Award, Loader2 } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useState, useEffect } from 'react';
import { MarketplaceModal } from './MarketplaceModal';
import MarketplaceMap from './MarketplaceMap';
import { toast } from 'sonner';
import { getActiveListings } from '../src/lib/marketplace';
import { db } from '../src/lib/firebaseClient';
import { getCurrentUser } from '../src/lib/auth';
import { collection, addDoc, getDocs, where, query, getDoc, doc } from 'firebase/firestore';
import type { MarketplaceListing } from '../src/types/database.types';

const RESOURCE_ICONS: Record<string, any> = {
  water: Droplet, electricity: Zap, heat: Flame, waste: Recycle,
};

const RESOURCE_COLORS: Record<string, string> = {
  water: 'from-blue-400 to-blue-600',
  electricity: 'from-yellow-400 to-amber-500',
  heat: 'from-orange-400 to-red-500',
  waste: 'from-green-400 to-emerald-600',
};

// Realistic Hyderabad coordinates for demo listings
const DEMO_LISTINGS = [
  {
    resource_type: 'water', listing_type: 'buy' as const, quantity: 500, unit: 'L',
    price: 0.8, description: 'Green Heights Building',
    latitude: 17.4123, longitude: 78.4772, address: 'Green Heights, Banjara Hills, Hyderabad',
  },
  {
    resource_type: 'electricity', listing_type: 'buy' as const, quantity: 150, unit: 'kWh',
    price: 3.5, description: 'Solar Park Complex',
    latitude: 17.3850, longitude: 78.4867, address: 'Solar Park, HiTech City, Hyderabad',
  },
  {
    resource_type: 'heat', listing_type: 'buy' as const, quantity: 200, unit: 'kWh',
    price: 2.2, description: 'Eco Apartments',
    latitude: 17.4200, longitude: 78.4500, address: 'Eco Residency, Jubilee Hills, Hyderabad',
  },
  {
    resource_type: 'waste', listing_type: 'sell' as const, quantity: 120, unit: 'kg',
    price: 1.5, description: 'Urban Recycling Hub',
    latitude: 17.3616, longitude: 78.4747, address: 'Urban Hub, Begumpet, Hyderabad',
  },
  {
    resource_type: 'water', listing_type: 'buy' as const, quantity: 300, unit: 'L',
    price: 0.75, description: 'Rainwater Collective',
    latitude: 17.4400, longitude: 78.4980, address: 'Rainwater Park, Secunderabad, Hyderabad',
  },
  {
    resource_type: 'electricity', listing_type: 'sell' as const, quantity: 400, unit: 'kWh',
    price: 3.8, description: 'My Building (Excess Solar)',
    latitude: 17.4000, longitude: 78.5100, address: 'Sunrise Towers, Uppal, Hyderabad',
  },
];

export default function MarketplacePage() {
  const [listings, setListings] = useState<MarketplaceListing[]>([]);
  const [selectedItem, setSelectedItem] = useState<MarketplaceListing | null>(null);
  const [showMarketplaceModal, setShowMarketplaceModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [regenCredits, setRegenCredits] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const user = await getCurrentUser();
      if (!user) { setLoading(false); return; }

      // Load credits
      const creditsSnap = await getDoc(doc(db, 'regen_credits', user.uid));
      if (creditsSnap.exists()) setRegenCredits(creditsSnap.data().total_earned || 0);

      // Load transaction count
      const txRef = collection(db, 'marketplace_transactions');
      const [buySnap, sellSnap] = await Promise.all([
        getDocs(query(txRef, where('buyer_id', '==', user.uid))),
        getDocs(query(txRef, where('seller_id', '==', user.uid))),
      ]);
      const txIds = new Set([...buySnap.docs.map(d => d.id), ...sellSnap.docs.map(d => d.id)]);
      setTotalTransactions(txIds.size);

      // Load listings
      let active = await getActiveListings();
      if (active.length === 0) {
        // Seed demo listings with coordinates
        const listingsRef = collection(db, 'marketplace_listings');
        const now = new Date().toISOString();
        const seeded: MarketplaceListing[] = [];
        for (const demo of DEMO_LISTINGS) {
          const docRef = await addDoc(listingsRef, {
            ...demo,
            owner_id: user.uid,
            currency: 'INR',
            is_active: true,
            created_at: now,
            updated_at: now,
          });
          seeded.push({ ...demo, id: docRef.id, owner_id: user.uid, currency: 'INR', is_active: true, created_at: now, updated_at: now });
        }
        active = seeded;
      }
      setListings(active);
    } catch (err) {
      console.error('Error loading marketplace data:', err);
      toast.error('Failed to load marketplace');
    } finally {
      setLoading(false);
    }
  };

  const handleTransactionSuccess = (listingId: string, quantitySold: number, creditsEarned: number) => {
    setListings(prev =>
      prev.map(l => {
        if (l.id === listingId) {
          const newQty = l.quantity - quantitySold;
          return { ...l, quantity: newQty, is_active: newQty > 0 };
        }
        return l;
      }).filter(l => l.is_active)
    );
    setRegenCredits(prev => prev + creditsEarned);
    setTotalTransactions(prev => prev + 1);
  };

  const openModal = (listing: MarketplaceListing) => {
    setSelectedItem(listing);
    setShowMarketplaceModal(true);
  };

  return (
    <div className="p-8 space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="text-4xl text-slate-800 mb-2">
          Resource <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">Marketplace</span>
        </h1>
        <p className="text-slate-600">Buy and sell resources with nearby buildings — live on the map</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'ReGenCredits Earned', value: regenCredits.toLocaleString(), sub: 'From marketplace transactions', icon: Award, gradient: 'from-yellow-500 to-amber-500' },
          { label: 'Total Transactions', value: totalTransactions.toString(), sub: 'All time', icon: TrendingUp, gradient: 'from-blue-500 to-cyan-500' },
          { label: 'Active Listings', value: listings.length.toString(), sub: 'Available now', icon: MapPin, gradient: 'from-green-500 to-emerald-500' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * (i + 1), duration: 0.6 }}>
              <Card className={`bg-gradient-to-br ${stat.gradient} border-0 text-white p-6 shadow-2xl relative overflow-hidden`}>
                <motion.div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 3, repeat: Infinity }} />
                <div className="relative z-10">
                  <Icon className="w-8 h-8 mb-3" />
                  <p className="text-sm opacity-90 mb-1">{stat.label}</p>
                  <p className="text-3xl">{stat.value}</p>
                  <p className="text-xs opacity-80 mt-2">{stat.sub}</p>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Map + Resource List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Google Map */}
        <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.6 }}>
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-0 overflow-hidden h-full">
            <div className="flex items-center justify-between p-4 border-b border-amber-100">
              <div>
                <h2 className="text-xl text-slate-800 font-semibold">Live Resource Map</h2>
                <p className="text-xs text-slate-500 mt-0.5">Click a pin to view details and transact</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </div>
            </div>
            <div className="h-[500px]">
              {loading ? (
                <div className="h-full flex items-center justify-center bg-amber-50">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-amber-500 mx-auto" />
                    <p className="text-slate-600 mt-3 text-sm">Loading map data...</p>
                  </div>
                </div>
              ) : (
                <MarketplaceMap
                  listings={listings}
                  onBuySell={openModal}
                />
              )}
            </div>
          </Card>
        </motion.div>

        {/* Resource List Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.6 }}
          className="space-y-3 max-h-[620px] overflow-y-auto pr-1"
        >
          <div className="sticky top-0 bg-white/60 backdrop-blur-sm pb-2 pt-1">
            <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wider">All Listings</h3>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
            </div>
          ) : listings.map((item, index) => (
            <ResourceCard
              key={item.id}
              item={item}
              delay={0.6 + index * 0.05}
              onBuySell={() => openModal(item)}
            />
          ))}
        </motion.div>
      </div>

      {/* Marketplace Modal */}
      {showMarketplaceModal && selectedItem && (
        <MarketplaceModal
          isOpen={showMarketplaceModal}
          item={selectedItem}
          onClose={() => setShowMarketplaceModal(false)}
          onSuccess={(creditsEarned) => {
            if (selectedItem) handleTransactionSuccess(selectedItem.id, 1, creditsEarned || 0);
            toast.success('Transaction completed successfully!');
          }}
        />
      )}
    </div>
  );
}

function ResourceCard({ item, delay, onBuySell }: { item: MarketplaceListing; delay: number; onBuySell: () => void }) {
  const Icon = RESOURCE_ICONS[item.resource_type] || MapPin;
  const color = RESOURCE_COLORS[item.resource_type] || 'from-slate-400 to-slate-600';

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4 }} whileHover={{ scale: 1.02, x: 4 }}>
      <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-lg hover:shadow-xl transition-all p-4 relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${color} opacity-10 rounded-full blur-xl`} />
        <div className="relative z-10">
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm text-slate-800 capitalize font-medium">{item.resource_type}</h4>
                <Badge className={`text-xs ${item.listing_type === 'buy' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                  {item.listing_type === 'buy' ? 'Buy' : 'Sell'}
                </Badge>
              </div>
              <p className="text-xs text-slate-600 truncate mb-1">{item.description}</p>
              {item.address && (
                <p className="text-[10px] text-slate-400 truncate flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 flex-shrink-0" />{item.address}
                </p>
              )}
              <div className="flex items-center justify-between mt-2">
                <span className="text-amber-600 text-sm font-semibold">₹{item.price}/{item.unit}</span>
                <Button
                  size="sm"
                  className={`text-xs h-7 ${item.listing_type === 'buy' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-green-500 to-emerald-500'} text-white`}
                  onClick={onBuySell}
                >
                  {item.listing_type === 'buy' ? 'Buy Now' : 'Sell Now'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}