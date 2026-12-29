// server/scenarios/ev-demand-spike.ts
export const EV_DEMAND_SPIKE_SCENARIO = {
  id: 'EV_DEMAND_SPIKE',
  name: 'EV Demand Spike',
  description: 'Sudden arrival of multiple EVs causing rapid demand spike. Tests demand response allocation.',
  durationSeconds: 120,
  modifiers: {
    electricityDemandAddKw: 7.2,
    solarMultiplier: 1.0,
    waterDemandMultiplier: 1.0,
  },
};
