// src/store/resourceStore.ts
// Zustand store — single source of truth for real-time resource state
// Fed by Socket.IO via useSocket hook.

import { create } from 'zustand';
import type { ResourceState, OperatingMode } from '../../contracts/v1/resource-state';
import type { ImpactMetrics } from '../../contracts/v1/impact';
import type { AutonomyScore } from '../../contracts/v1/autonomy';
import { INITIAL_IMPACT_METRICS } from '../../contracts/v1/impact';

const INITIAL_STATE: ResourceState = {
  timestamp: 0,
  operatingMode: 'MANUAL',
  supply: { ELECTRICITY: 0, WATER: 0, THERMAL: 0, WASTE: 0 },
  demand: { ELECTRICITY: 0, WATER: 0, THERMAL: 0, WASTE: 0 },
  activeMatches: [],
  pendingTransactions: [],
  activeTransfers: [],
  completedTransactions: [],
  devices: [],
  alerts: [],
  predictions: [],
  aiDecisions: [],
  regenCredits: { totalIssued: 0, totalCO2Avoided: 0, totalResourceExchanged: 0 },
  systemHealth: {
    backend: 'OFFLINE',
    mlService: 'OFFLINE',
    blockchain: 'OFFLINE',
    mqtt: 'OFFLINE',
    knowledgeGraph: 'OFFLINE',
    aiAgent: 'OFFLINE',
  },
  simulationState: {
    status: 'STOPPED',
    speed: 1,
    simulatedTime: 0,
    scenario: null,
    mode: 'SIMULATION',
    tick: 0,
  },
  impactMetrics: INITIAL_IMPACT_METRICS,
  autonomyScore: {
    overall: 0,
    mode: 'MANUAL',
    components: [],
    lastUpdated: 0,
  },
  digitalTwin: {
    entities: [],
    flows: [],
    timestamp: 0,
  },
};

interface ResourceStore {
  // State
  resourceState: ResourceState;
  isConnected: boolean;
  connectionError: string | null;

  // Actions
  setResourceState: (state: ResourceState) => void;
  setConnected: (connected: boolean) => void;
  setConnectionError: (error: string | null) => void;
  setOperatingMode: (mode: OperatingMode) => void;
  clearAlert: (alertId: string) => void;

  // Derived selectors
  getImpactMetrics: () => ImpactMetrics;
  getAutonomyScore: () => AutonomyScore;
  getAlerts: () => ResourceState['alerts'];
  getActiveTransfers: () => ResourceState['activeTransfers'];
}

export const useResourceStore = create<ResourceStore>((set, get) => ({
  resourceState: INITIAL_STATE,
  isConnected: false,
  connectionError: null,

  setResourceState: (state) => set({ resourceState: state }),

  setConnected: (connected) => set({
    isConnected: connected,
    connectionError: connected ? null : get().connectionError,
  }),

  setConnectionError: (error) => set({ connectionError: error }),

  setOperatingMode: (mode) => set((s) => ({
    resourceState: { ...s.resourceState, operatingMode: mode },
  })),

  clearAlert: (alertId) => set((s) => ({
    resourceState: {
      ...s.resourceState,
      alerts: s.resourceState.alerts.map(a =>
        a.id === alertId ? { ...a, acknowledged: true } : a
      ),
    },
  })),

  // Selectors
  getImpactMetrics: () => get().resourceState.impactMetrics,
  getAutonomyScore: () => get().resourceState.autonomyScore,
  getAlerts: () => get().resourceState.alerts,
  getActiveTransfers: () => get().resourceState.activeTransfers,
}));
