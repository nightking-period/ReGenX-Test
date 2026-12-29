// server/src/engine/simulation.ts
// Server-side simulation engine for ReGenX 2.0
// Generates realistic resource supply/demand data for all 4 resource types

import { resourceStateEngine } from './resource-state.js';

const TWO_PI = Math.PI * 2;

// Configurable simulation parameters
const PARAMS = {
  TICK_INTERVAL_MS: 1000,           // 1 tick per second real time
  MAX_DECISIONS_PER_MINUTE: 10,
  SOLAR_PEAK_HOUR: 12,
  SOLAR_MAX_KW: 8.0,
  BASE_ELECTRICITY_DEMAND_KW: 3.5,
  BASE_WATER_DEMAND_L: 50,
  BATTERY_CAPACITY_KWH: 20,
  EV_ARRIVAL_PROBABILITY: 0.05,    // per tick during peak (5-8PM)
  DEVICE_FAILURE_PROBABILITY: 0.001,
  FAILURE_RATE_SEED: 42,
};

interface SimState {
  batteryLevel: number;   // kWh
  cloudCover: number;     // 0-1
  tickCount: number;
  simulatedHour: number;  // 0-24 floating
  activeScenario: string | null;
  scenarioTick: number;
}

export class SimulationEngine {
  private interval: ReturnType<typeof setInterval> | null = null;
  private state: SimState = {
    batteryLevel: 10,
    cloudCover: 0.2,
    tickCount: 0,
    simulatedHour: 8,  // start at 8AM
    activeScenario: null,
    scenarioTick: 0,
  };

  start(): void {
    if (this.interval) return;
    resourceStateEngine.updateSimulationState({ status: 'RUNNING', tick: 0 });
    this.interval = setInterval(() => this.tick(), PARAMS.TICK_INTERVAL_MS);
    console.log('[Simulation] Engine started');
  }

  stop(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    resourceStateEngine.updateSimulationState({ status: 'STOPPED' });
    console.log('[Simulation] Engine stopped');
  }

  pause(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    resourceStateEngine.updateSimulationState({ status: 'PAUSED' });
  }

  reset(): void {
    this.stop();
    this.state = {
      batteryLevel: 10,
      cloudCover: 0.2,
      tickCount: 0,
      simulatedHour: 8,
      activeScenario: null,
      scenarioTick: 0,
    };
    resourceStateEngine.updateSimulationState({ status: 'STOPPED', tick: 0, scenario: null });
    // Reset supply/demand
    resourceStateEngine.updateSupply('ELECTRICITY', 0);
    resourceStateEngine.updateSupply('WATER', 0);
    resourceStateEngine.updateDemand('ELECTRICITY', 0);
    resourceStateEngine.updateDemand('WATER', 0);
    console.log('[Simulation] Engine reset');
  }

  setScenario(scenarioId: string): void {
    this.state.activeScenario = scenarioId;
    this.state.scenarioTick = 0;
    if (!this.interval) this.start();
    console.log(`[Simulation] Scenario: ${scenarioId}`);
  }

  private tick(): void {
    this.state.tickCount++;
    this.state.scenarioTick++;

    // Advance simulated time: 1 real second = 1 simulated minute
    this.state.simulatedHour = (this.state.simulatedHour + 1/60) % 24;
    const h = this.state.simulatedHour;

    // Random cloud cover drift
    this.state.cloudCover = Math.max(0, Math.min(1,
      this.state.cloudCover + (Math.random() - 0.5) * 0.02
    ));

    // === SOLAR GENERATION ===
    // Sinusoidal curve peaking at noon, with cloud cover reduction
    const solarBase = Math.max(0, Math.sin((h - 6) / 12 * Math.PI)) * PARAMS.SOLAR_MAX_KW;
    let solarGeneration = solarBase * (1 - this.state.cloudCover * 0.7);

    // === ELECTRICITY DEMAND ===
    // Morning peak 7-9AM, evening peak 6-9PM, low at night
    const morningPeak = Math.exp(-Math.pow(h - 8, 2) / 2) * 2.5;
    const eveningPeak = Math.exp(-Math.pow(h - 19, 2) / 2) * 3.0;
    const baseLoad = 1.5;
    let electricityDemand = PARAMS.BASE_ELECTRICITY_DEMAND_KW + morningPeak + eveningPeak + baseLoad;
    electricityDemand *= (1 + (Math.random() - 0.5) * 0.1); // ±10% noise

    // === WATER DEMAND ===
    // Morning and evening usage spikes
    const waterMorning = Math.exp(-Math.pow(h - 7, 2) / 1.5) * 80;
    const waterEvening = Math.exp(-Math.pow(h - 20, 2) / 1.5) * 60;
    let waterDemand = PARAMS.BASE_WATER_DEMAND_L + waterMorning + waterEvening;
    waterDemand *= (1 + (Math.random() - 0.5) * 0.15);

    // === BATTERY ===
    const surplus = solarGeneration - electricityDemand;
    if (surplus > 0) {
      this.state.batteryLevel = Math.min(PARAMS.BATTERY_CAPACITY_KWH, this.state.batteryLevel + surplus * 0.016);
    } else {
      this.state.batteryLevel = Math.max(0, this.state.batteryLevel + surplus * 0.016);
    }

    // === SCENARIO MODIFIERS ===
    const scenario = this.state.activeScenario;
    if (scenario === 'SOLAR_SURPLUS') {
      solarGeneration *= 2.0;
      electricityDemand *= 0.6;
    } else if (scenario === 'EV_DEMAND_SPIKE') {
      electricityDemand += 7.2; // 3 EVs at 2.4kW each
    } else if (scenario === 'WATER_LEAK') {
      waterDemand *= 5.0;
    } else if (scenario === 'SOLAR_FAILURE') {
      solarGeneration = 0;
    } else if (scenario === 'GRID_PEAK') {
      electricityDemand *= 1.8;
    } else if (scenario === 'CASCADE_FAILURE') {
      const t = this.state.scenarioTick;
      solarGeneration *= 0.4;
      electricityDemand += t > 5 ? 7.2 : 0; // EVs arrive after 5s
      this.state.batteryLevel = Math.min(this.state.batteryLevel, 4); // force low battery
      waterDemand *= t > 15 ? 3.0 : 1.0; // irrigation after 15s
    } else if (scenario === 'FULL_AUTONOMOUS_DEMO') {
      // Scripted: solar surplus → EV demand → match → execute
      const t = this.state.scenarioTick;
      if (t < 30) { solarGeneration *= 2; electricityDemand *= 0.7; }
      else if (t < 60) { electricityDemand += 4.8; } // EV arrives
    }

    // Apply to resource state
    resourceStateEngine.updateSupply('ELECTRICITY', Math.round(solarGeneration * 100) / 100);
    resourceStateEngine.updateSupply('WATER', Math.round(waterDemand * 0.3 * 100) / 100);
    resourceStateEngine.updateDemand('ELECTRICITY', Math.round(electricityDemand * 100) / 100);
    resourceStateEngine.updateDemand('WATER', Math.round(waterDemand * 100) / 100);

    // Update simulation state tick
    resourceStateEngine.updateSimulationState({
      tick: this.state.tickCount,
      simulatedTime: Date.now(),
    });

    // Basic matching: if surplus > 1kWh, trigger a match
    if (surplus > 1.0 && this.state.tickCount % 10 === 0) {
      this.triggerBasicMatch(solarGeneration, electricityDemand, surplus);
    }
  }

  private triggerBasicMatch(supply: number, demand: number, surplus: number): void {
    const matchQty = Math.min(surplus, 3.0); // max 3kWh per match
    const matchScore = Math.round(70 + Math.random() * 25);
    const traceId = `DEC-${Date.now()}-${this.state.tickCount}`;

    const match = {
      id: `M-${Date.now()}`,
      traceId,
      producerId: 'HOUSE_A_SOLAR',
      consumerId: 'EV_STATION_B',
      resourceType: 'ELECTRICITY' as const,
      quantity: Math.round(matchQty * 100) / 100,
      matchScore,
      reason: `Solar surplus detected. ${matchQty.toFixed(1)} kWh available from House A Solar. EV Station B requires charge.`,
      estimatedBenefit: {
        carbonAvoided: Math.round(matchQty * 0.5 * 100) / 100,
        costSaving: Math.round(matchQty * 5),
        gridReduction: Math.round(matchQty * 100) / 100,
      },
      estimatedLoss: Math.round(matchQty * 0.04 * 100) / 100,
      confidence: matchScore / 100,
      status: 'EXECUTING' as const,
      createdAt: Date.now(),
      expiresAt: Date.now() + 60000,
      aiDecisionId: null,
      rejectedAlternatives: [
        { id: 'HOUSE_C', score: 61, rejectionReason: 'Lower urgency priority' },
        { id: 'BUILDING_D', score: 47, rejectionReason: 'Distance too far, 12% transfer loss' },
      ],
    };

    resourceStateEngine.addMatch(match);

    // Add AI decision
    const decision = {
      id: `AI-${Date.now()}`,
      traceId,
      type: 'RESOURCE_MATCH' as const,
      timestamp: Date.now(),
      event: `Solar surplus of ${matchQty.toFixed(1)} kWh detected at House A`,
      decision: `Allocate ${matchQty.toFixed(1)} kWh to EV Station B`,
      reason: `Best match score: ${matchScore}/100. Distance 0.8km, 96% efficiency, urgency HIGH.`,
      confidence: matchScore / 100,
      impact: {
        carbonAvoided: Math.round(matchQty * 0.5 * 100) / 100,
        creditsGenerated: Math.round(matchQty * 5),
        resourcesOptimized: 1,
      },
      status: 'EXECUTED' as const,
      explanation: {
        inputs: { solarGeneration: supply, electricityDemand: demand, surplus },
        predictions: [],
        candidates: [
          { description: 'EV Station B', score: matchScore, pros: ['High urgency', 'Close proximity'], cons: [] },
          { description: 'House C', score: 61, pros: ['Nearby'], cons: ['Lower urgency'] },
        ],
        selectedOption: 'EV Station B',
        rejectedAlternatives: ['House C (lower urgency)', 'Building D (too far)'],
        expectedBenefit: `${matchQty.toFixed(1)} kWh exchanged, ${(matchQty * 0.5).toFixed(1)} kg CO2 avoided, ₹${Math.round(matchQty * 8)} saved`,
        safetyChecks: ['maxCurrent ✓', 'maxVoltage ✓', 'deviceOnline ✓', 'telemetryFresh ✓', 'rateLimit ✓'],
      },
      matchId: match.id,
      transactionId: null,
    };

    resourceStateEngine.addAIDecision(decision);

    // Update impact metrics
    const currentImpact = resourceStateEngine.getState().impactMetrics;
    resourceStateEngine.updateImpactMetrics({
      energyExchanged: Math.round((currentImpact.energyExchanged + matchQty) * 100) / 100,
      co2Avoided: Math.round((currentImpact.co2Avoided + matchQty * 0.5) * 100) / 100,
      estimatedMoneySaved: Math.round(currentImpact.estimatedMoneySaved + matchQty * 8),
      successfulExchanges: currentImpact.successfulExchanges + 1,
      regenCreditsIssued: currentImpact.regenCreditsIssued + Math.round(matchQty * 5),
      networkUtilization: Math.min(1, currentImpact.networkUtilization + 0.05),
    });

    // Update autonomy score
    const autonomyPct = Math.round(75 + Math.random() * 20);
    const mode = autonomyPct >= 80 ? 'AUTONOMOUS' : autonomyPct >= 50 ? 'SUPERVISED' : 'MANUAL';
    resourceStateEngine.updateAutonomyScore({
      overall: autonomyPct,
      mode: mode as any,
      components: [
        { name: 'ML Confidence', score: 0.88, weight: 0.20, detail: 'XGBoost model confidence' },
        { name: 'Resource Availability', score: surplus > 0 ? 0.9 : 0.3, weight: 0.15, detail: 'Supply/demand ratio' },
        { name: 'Matching Confidence', score: matchScore / 100, weight: 0.15, detail: 'Average match score' },
        { name: 'Device Health', score: 0.95, weight: 0.15, detail: '19/20 devices online' },
        { name: 'Communication', score: 0.90, weight: 0.10, detail: 'WebSocket+MQTT active' },
        { name: 'Safety Status', score: 1.0, weight: 0.10, detail: 'No CRITICAL alerts' },
        { name: 'Data Freshness', score: 0.98, weight: 0.10, detail: 'All telemetry < 5s old' },
        { name: 'Knowledge Graph', score: 0.75, weight: 0.05, detail: 'In-memory adapter' },
      ],
      lastUpdated: Date.now(),
    });
  }
}

export const simulationEngine = new SimulationEngine();
