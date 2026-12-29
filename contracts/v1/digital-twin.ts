// contracts/v1/digital-twin.ts — v1.1

import type { ResourceType } from './resource';

export interface DigitalTwinEntity {
  physicalId: string;
  digitalId: string;
  graphNodeId: string;
  type: 'building' | 'solar' | 'battery' | 'ev_station' | 'water_tank' | 'hub' | 'grid';
  position: { x: number; y: number; z: number };
  state: Record<string, number>;
  status: 'ACTIVE' | 'IDLE' | 'ALERT' | 'OFFLINE';
  alerts: string[];
}

export interface ResourceFlow {
  id: string;
  sourceId: string;
  targetId: string;
  resourceType: ResourceType;
  quantity: number;
  status: 'ACTIVE' | 'COMPLETED';
  startedAt: number;
}

export interface DigitalTwinState {
  entities: DigitalTwinEntity[];
  flows: ResourceFlow[];
  timestamp: number;
}
