// server/scenarios/cascade-failure.ts
export const CASCADE_FAILURE_SCENARIO = {
  id: 'CASCADE_FAILURE',
  name: 'Cascade Failure',
  description: 'Multi-stage failure sequence starting with solar drop, followed by EV surge, low battery, and water leak.',
  durationSeconds: 180,
  modifiers: {
    solarMultiplier: 0.4,
    evArrivalTick: 5,
    batteryCapKwh: 4,
    waterLeakTick: 15,
  },
};
