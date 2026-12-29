// server/scenarios/water-leak.ts
export const WATER_LEAK_SCENARIO = {
  id: 'WATER_LEAK',
  name: 'Water Leak Emergency',
  description: 'Sudden 5x increase in water demand due to pipe leak. Tests water reallocation and alert system.',
  durationSeconds: 120,
  modifiers: {
    waterDemandMultiplier: 5.0,
    solarMultiplier: 1.0,
    demandMultiplier: 1.0,
  },
};
