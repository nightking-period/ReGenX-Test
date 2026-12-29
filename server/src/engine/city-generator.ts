// server/src/engine/city-generator.ts

export interface CityBuilding {
  id: string;
  name: string;
  type: 'residential' | 'commercial' | 'industrial' | 'solar_farm' | 'ev_station' | 'water_plant';
  resourceRole: 'PRODUCER' | 'CONSUMER' | 'BOTH';
  location: { latitude: number; longitude: number; zone: string };
  capacity: number;
  resourceType: string;
}

export interface CityConfig {
  buildingCount: number;
  centerLat: number;
  centerLng: number;
  radiusKm: number;
  seed: number;
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

export function generateCity(config: CityConfig): CityBuilding[] {
  const rand = seededRandom(config.seed);
  const buildings: CityBuilding[] = [];
  const types: CityBuilding['type'][] = ['residential', 'commercial', 'industrial', 'solar_farm', 'ev_station', 'water_plant'];

  for (let i = 0; i < config.buildingCount; i++) {
    const angle = rand() * Math.PI * 2;
    const distance = rand() * config.radiusKm / 111; // convert km to degrees
    const lat = config.centerLat + Math.cos(angle) * distance;
    const lng = config.centerLng + Math.sin(angle) * distance;
    const type = types[Math.floor(rand() * types.length)];
    const isProducer = ['solar_farm', 'water_plant'].includes(type) || (type === 'residential' && rand() > 0.5);

    buildings.push({
      id: `BUILDING_${i.toString().padStart(3, '0')}`,
      name: `${type.replace('_', ' ').toUpperCase()} ${i + 1}`,
      type,
      resourceRole: isProducer ? 'PRODUCER' : 'CONSUMER',
      location: { latitude: lat, longitude: lng, zone: `ZONE_${String.fromCharCode(65 + Math.floor(rand() * 6))}` },
      capacity: Math.round(rand() * 10 + 1),
      resourceType: ['solar_farm'].includes(type) ? 'ELECTRICITY' : type === 'water_plant' ? 'WATER' : 'ELECTRICITY',
    });
  }

  return buildings;
}

export const DEFAULT_CITY_CONFIG: CityConfig = {
  buildingCount: 20,
  centerLat: 12.9716,  // Bangalore
  centerLng: 77.5946,
  radiusKm: 5,
  seed: 42,
};
