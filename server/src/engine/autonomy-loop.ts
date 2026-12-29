// server/src/engine/autonomy-loop.ts
// Wires the ResourceStateEngine state change listener to safety validation
// and autonomous decision execution

import { resourceStateEngine } from './resource-state.js';
import { safetyEngine } from './safety.js';

export function startAutonomyLoop(): void {
  let txThisMinute = 0;
  setInterval(() => { txThisMinute = 0; }, 60000);

  resourceStateEngine.onStateChange((state) => {
    if (state.operatingMode === 'EMERGENCY_STOP') return;
    if (state.operatingMode === 'MANUAL') return;
    if (state.simulationState.status !== 'RUNNING') return;

    // Process any PROPOSED matches
    for (const match of state.activeMatches) {
      if (match.status !== 'PROPOSED') continue;

      const result = safetyEngine.validate({
        match,
        currentTransactionsPerMinute: txThisMinute,
      });

      if (result.passed) {
        txThisMinute++;
        // In SUPERVISED mode, just mark as ACCEPTED but don't execute
        if (state.operatingMode === 'SUPERVISED') {
          console.log(`[AutoLoop] SUPERVISED: Match ${match.id} awaiting human approval`);
        } else {
          // AUTONOMOUS: execute immediately
          console.log(`[AutoLoop] AUTONOMOUS: Executing match ${match.id}`);
        }
      } else {
        console.warn(`[AutoLoop] Match ${match.id} REJECTED: ${result.rejectionReason}`);
      }
    }
  });

  console.log('[AutonomyLoop] Started');
}
