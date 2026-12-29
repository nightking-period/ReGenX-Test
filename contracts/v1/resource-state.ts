// contracts/v1/resource-state.ts — v1.1
// Central real-time state contract shared by frontend (Zustand) and backend (ResourceStateEngine)

import type { ResourceType } from './resource';
import type { ResourceMatch } from './match';
import type { ResourceTransaction } from './transaction';
import type { Device } from './device';
import type { Alert } from './alert';
import type { Prediction } from './prediction';
import type { AIDecision } from './ai-decision';
import type { ImpactMetrics } from './impact';
import type { AutonomyScore, OperatingMode } from './autonomy';
import type { DigitalTwinState } from './digital-twin';

export type SimulationStatus = 'STOPPED' | 'RUNNING' | 'PAUSED';
export type ScenarioId =
  | 'SOLAR_SURPLUS'
  | 'EV_DEMAND_SPIKE'
  | 'WATER_LEAK'
  | 'SOLAR_FAILURE'
  | 'GRID_PEAK'
  | 'MULTI_RESOURCE_EXCHANGE'
  | 'CASCADE_FAILURE'
  | 'FULL_AUTONOMOUS_DEMO';

export interface SystemHealth {
  backend: 'ONLINE' | 'DEGRADED' | 'OFFLINE';
  mlService: 'ONLINE' | 'DEGRADED' | 'OFFLINE';
  blockchain: 'ONLINE' | 'DEMO' | 'OFFLINE';
  mqtt: 'ONLINE' | 'DEMO' | 'OFFLINE';
  knowledgeGraph: 'ONLINE' | 'DEGRADED' | 'OFFLINE';
  aiAgent: 'ONLINE' | 'DEMO' | 'OFFLINE';
}

export interface SimulationState {
  status: SimulationStatus;
  speed: number;
  simulatedTime: number;
  scenario: ScenarioId | null;
  mode: 'SIMULATION' | 'HARDWARE' | 'HYBRID';
  tick: number;
}

export interface ResourceState {
  timestamp: number;
  operatingMode: OperatingMode;    // v1.1 addition
  supply: Record<ResourceType, number>;
  demand: Record<ResourceType, number>;
  activeMatches: ResourceMatch[];
  pendingTransactions: ResourceTransaction[];
  activeTransfers: ResourceTransaction[];
  completedTransactions: ResourceTransaction[];
  devices: Device[];
  alerts: Alert[];
  predictions: Prediction[];
  aiDecisions: AIDecision[];
  regenCredits: {
    totalIssued: number;
    totalCO2Avoided: number;
    totalResourceExchanged: number;
  };
  systemHealth: SystemHealth;
  simulationState: SimulationState;
  impactMetrics: ImpactMetrics;    // v1.1 addition
  autonomyScore: AutonomyScore;    // v1.1 addition
  digitalTwin: DigitalTwinState;   // v1.1 addition
}
