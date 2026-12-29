// server/scenarios/full-autonomous.ts
export const FULL_AUTONOMOUS_SCENARIO = {
  id: 'FULL_AUTONOMOUS_DEMO',
  name: 'Full Autonomous Demo',
  description: 'Scripted sequence demonstrating end-to-end autonomous surplus detection, EV matching, and execution.',
  durationSeconds: 120,
  modifiers: {
    surplusPhaseTicks: 30,
    evArrivalPhaseTicks: 60,
  },
};
