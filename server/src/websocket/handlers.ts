import type { Server as SocketIOServer, Socket } from 'socket.io';
import { resourceStateEngine } from '../engine/resource-state.js';
import { simulationEngine } from '../engine/simulation.js';
import { safetyEngine } from '../engine/safety.js';

export function setupWebSocketHandlers(io: SocketIOServer): void {
  // Broadcast state updates to all clients whenever state changes
  const unsubscribe = resourceStateEngine.onStateChange((state) => {
    io.emit('resource:state:update', state);
  });

  io.on('connection', (socket: Socket) => {
    console.log(`[WS] Client connected: ${socket.id}`);

    // Send full current state immediately on connect
    socket.emit('resource:state:update', resourceStateEngine.getState());

    // ── Simulation controls ────────────────────────────────────────────────
    socket.on('simulation:start', () => {
      simulationEngine.start();
    });

    socket.on('simulation:stop', () => {
      simulationEngine.stop();
    });

    socket.on('simulation:pause', () => {
      simulationEngine.pause();
    });

    socket.on('simulation:reset', () => {
      simulationEngine.reset();
      // Add a fresh system alert after reset
      resourceStateEngine.addAlert({
        id: `ALERT-RESET-${Date.now()}`,
        severity: 'INFO',
        category: 'SYSTEM',
        title: 'Simulation Reset',
        message: 'All simulation state has been reset to initial values.',
        timestamp: Date.now(),
        acknowledged: false,
        sourceId: 'SYSTEM',
        resolvedAt: null,
        metadata: {},
      });
    });

    socket.on('simulation:speed', (data: { speed: number }) => {
      const speed = Math.max(1, Math.min(60, Number(data.speed) || 1));
      resourceStateEngine.updateSimulationState({ speed });
      console.log(`[WS] Simulation speed set to ${speed}x`);
    });

    socket.on('simulation:scenario', (data: { scenarioId: string }) => {
      const { scenarioId } = data;
      console.log(`[WS] Activating scenario: ${scenarioId}`);
      simulationEngine.setScenario(scenarioId);

      // Add a contextual alert for the scenario
      const scenarioLabels: Record<string, string> = {
        SOLAR_SURPLUS: 'Solar Surplus — 2x solar generation detected. Optimal distribution underway.',
        EV_DEMAND_SPIKE: 'EV Demand Spike — 3 EVs arrived simultaneously. Autonomous matching activated.',
        WATER_LEAK: 'Water Leak Detected — 5x demand spike. Emergency allocation in progress.',
        SOLAR_FAILURE: 'Solar Failure — Cloud cover eliminated solar generation. Grid fallback active.',
        GRID_PEAK: 'Grid Peak Demand — 1.8x demand spike. Demand response activated.',
        MULTI_RESOURCE: 'Multi-Resource Scenario — Combined electricity and water optimization active.',
        CASCADE_FAILURE: 'CASCADE FAILURE — Multiple system failures detected. Emergency protocols active.',
        FULL_AUTONOMOUS_DEMO: 'Full Autonomous Demo — Scripted 60s pipeline: Solar → Match → Execute → Impact.',
      };

      resourceStateEngine.addAlert({
        id: `ALERT-SCENARIO-${Date.now()}`,
        severity: scenarioId === 'CASCADE_FAILURE' ? 'CRITICAL' : scenarioId === 'WATER_LEAK' ? 'ERROR' : 'INFO',
        category: 'SYSTEM',
        title: `Scenario: ${scenarioId.replace(/_/g, ' ')}`,
        message: scenarioLabels[scenarioId] ?? `Scenario ${scenarioId} activated.`,
        timestamp: Date.now(),
        acknowledged: false,
        sourceId: 'SIMULATION',
        resolvedAt: null,
        metadata: { scenarioId },
      });
    });

    // ── Emergency stop ─────────────────────────────────────────────────────
    socket.on('emergency:stop', () => {
      safetyEngine.activateEmergencyStop();
      simulationEngine.stop();
      resourceStateEngine.setOperatingMode('EMERGENCY_STOP');
      resourceStateEngine.addAlert({
        id: `ALERT-ESTOP-${Date.now()}`,
        severity: 'CRITICAL',
        category: 'SAFETY',
        title: 'EMERGENCY STOP ACTIVATED',
        message: 'All resource transfers have been halted. Manual intervention required.',
        timestamp: Date.now(),
        acknowledged: false,
        sourceId: 'SAFETY',
        resolvedAt: null,
        metadata: {},
      });
      console.warn('[WS] EMERGENCY STOP activated by client');
    });

    socket.on('emergency:resume', () => {
      safetyEngine.deactivateEmergencyStop();
      resourceStateEngine.setOperatingMode('SUPERVISED');
      console.log('[WS] Emergency stop deactivated');
    });

    // ── AI query ───────────────────────────────────────────────────────────
    socket.on('ai:query', (data: { query: string }) => {
      socket.emit('ai:response', {
        response: `[MockDemoAdapter] Analyzing: "${data.query}"\n\nBased on current ResourceState:\n• Supply surplus: ${resourceStateEngine.getState().supply.ELECTRICITY.toFixed(1)} kWh\n• Demand: ${resourceStateEngine.getState().demand.ELECTRICITY.toFixed(1)} kWh\n• Autonomy: ${resourceStateEngine.getState().autonomyScore.overall}%\n\nRecommendation: Proceed with autonomous matching. Safety checks pass.`,
        timestamp: Date.now(),
      });
    });

    socket.on('disconnect', () => {
      console.log(`[WS] Client disconnected: ${socket.id}`);
    });
  });

  // Cleanup on process exit
  process.on('SIGTERM', unsubscribe);
  process.on('SIGINT', unsubscribe);
}
