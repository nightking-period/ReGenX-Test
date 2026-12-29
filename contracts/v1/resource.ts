// contracts/v1/resource.ts — v1.1
// Shared between frontend and server. DO NOT edit without Master Agent approval.

export type ResourceType = 'ELECTRICITY' | 'WATER' | 'THERMAL' | 'WASTE';

export type ResourceStatus = 'AVAILABLE' | 'RESERVED' | 'IN_TRANSFER' | 'DEPLETED' | 'ERROR';

export interface Resource {
  id: string;
  type: ResourceType;
  unit: string;                    // 'kWh', 'L', 'kWh_thermal', 'kg'
  producerId: string;
  consumerId: string | null;
  quantity: number;
  availableQuantity: number;
  demand: number;
  location: GeoLocation;
  timestamp: number;               // Unix ms
  quality: number;                 // 0–1
  confidence: number;              // 0–1
  price: number;                   // per unit in ReGenCredits
  carbonImpact: number;            // kg CO2 avoided per unit
  status: ResourceStatus;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  zone: string;
}

export const RESOURCE_UNITS: Record<ResourceType, string> = {
  ELECTRICITY: 'kWh',
  WATER: 'L',
  THERMAL: 'kWh',
  WASTE: 'kg',
};

export type UrgencyLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type ProducerStatus = 'ACTIVE' | 'IDLE' | 'MAINTENANCE' | 'OFFLINE';
export type ConsumerStatus = 'ACTIVE' | 'IDLE' | 'OFFLINE';

export interface Producer {
  id: string;
  name: string;
  type: string;
  resourceTypes: ResourceType[];
  currentProduction: number;
  historicalProduction: number[];
  predictedProduction: number;
  availableSurplus: number;
  location: GeoLocation;
  deviceIds: string[];
  status: ProducerStatus;
  reliability: number;             // 0–1
}

export interface Consumer {
  id: string;
  name: string;
  type: string;
  acceptableResourceTypes: ResourceType[];
  currentDemand: number;
  predictedDemand: number;
  urgency: UrgencyLevel;
  location: GeoLocation;
  maxCapacity: number;
  currentAllocation: number;
  deviceIds: string[];
  status: ConsumerStatus;
}
