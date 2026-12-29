// contracts/v1/impact.ts — v1.1

export interface ImpactMetrics {
  energyExchanged: number;        // kWh
  waterExchanged: number;         // Liters
  thermalExchanged: number;       // kWh
  wasteRecovered: number;         // kg
  co2Avoided: number;             // kg CO2
  peakLoadReduction: number;      // kWh
  gridDependencyReduction: number; // percentage 0-100
  estimatedMoneySaved: number;    // INR (simulated)
  resourceWastageAvoided: number; // units
  successfulExchanges: number;    // count
  networkUtilization: number;     // 0-1
  regenCreditsIssued: number;     // count
  source: 'SIMULATION' | 'HARDWARE' | 'HYBRID';
}

export const INITIAL_IMPACT_METRICS: ImpactMetrics = {
  energyExchanged: 0,
  waterExchanged: 0,
  thermalExchanged: 0,
  wasteRecovered: 0,
  co2Avoided: 0,
  peakLoadReduction: 0,
  gridDependencyReduction: 0,
  estimatedMoneySaved: 0,
  resourceWastageAvoided: 0,
  successfulExchanges: 0,
  networkUtilization: 0,
  regenCreditsIssued: 0,
  source: 'SIMULATION',
};
