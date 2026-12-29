// src/hooks/useResourceState.ts
// Convenience hook to read specific slices of resource state

import { useResourceStore } from '../store/resourceStore';

export function useResourceState() {
  const resourceState = useResourceStore((s) => s.resourceState);
  const isConnected = useResourceStore((s) => s.isConnected);

  return {
    // Top-level state
    operatingMode: resourceState.operatingMode,
    simulationState: resourceState.simulationState,
    systemHealth: resourceState.systemHealth,
    isConnected,

    // Resource data
    supply: resourceState.supply,
    demand: resourceState.demand,

    // Operational
    activeMatches: resourceState.activeMatches,
    pendingTransactions: resourceState.pendingTransactions,
    activeTransfers: resourceState.activeTransfers,
    completedTransactions: resourceState.completedTransactions,

    // Intelligence
    predictions: resourceState.predictions,
    aiDecisions: resourceState.aiDecisions,
    alerts: resourceState.alerts,
    devices: resourceState.devices,

    // Impact + Autonomy
    impactMetrics: resourceState.impactMetrics,
    autonomyScore: resourceState.autonomyScore,

    // Digital Twin
    digitalTwin: resourceState.digitalTwin,

    // Credits
    regenCredits: resourceState.regenCredits,
  };
}
