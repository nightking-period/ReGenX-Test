// server/scenarios/solar-surplus.ts
export const SOLAR_SURPLUS_SCENARIO = {
  id: 'SOLAR_SURPLUS',
  name: 'Solar Surplus',
  description: 'Solar generation 2x normal, low demand. Tests optimal distribution of excess energy.',
  durationSeconds: 120,
  modifiers: {
    solarMultiplier: 2.0,
    demandMultiplier: 0.6,
    waterDemandMultiplier: 1.0,
  },
};
