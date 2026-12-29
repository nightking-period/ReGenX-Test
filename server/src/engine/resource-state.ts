// ResourceStateEngine — central in-memory state store for ReGenX 2.0
import type {
  ResourceState,
  ResourceType,
  ResourceMatch,
  ResourceTransaction,
  Device,
  Alert,
  Prediction,
  AIDecision,
  ImpactMetrics,
  AutonomyScore,
  DigitalTwinState,
  SimulationState,
  SystemHealth,
  OperatingMode,
} from '../../../contracts/v1/index.js';
import { INITIAL_IMPACT_METRICS } from '../../../contracts/v1/impact.js';
import { modeFromScore } from '../../../contracts/v1/autonomy.js';

const INITIAL_SUPPLY: Record<ResourceType, number> = {
  ELECTRICITY: 0,
  WATER: 0,
  THERMAL: 0,
  WASTE: 0,
};

const INITIAL_SIM_STATE: SimulationState = {
  status: 'STOPPED',
  speed: 1,
  simulatedTime: Date.now(),
  scenario: null,
  mode: 'SIMULATION',
  tick: 0,
};

const INITIAL_HEALTH: SystemHealth = {
  backend: 'ONLINE',
  mlService: 'OFFLINE',
  blockchain: 'OFFLINE',
  mqtt: 'DEMO',
  knowledgeGraph: 'ONLINE',
  aiAgent: 'DEMO',
};

const INITIAL_AUTONOMY: AutonomyScore = {
  overall: 0,
  mode: 'MANUAL',
  components: [],
  lastUpdated: Date.now(),
};

const INITIAL_TWIN: DigitalTwinState = {
  entities: [],
  flows: [],
  timestamp: Date.now(),
};

export class ResourceStateEngine {
  private state: ResourceState;
  private decisionLog: Array<{ traceId: string; timestamp: number; summary: string }> = [];
  private listeners: Array<(state: ResourceState) => void> = [];

  constructor() {
    this.state = {
      timestamp: Date.now(),
      operatingMode: 'MANUAL',
      supply: { ...INITIAL_SUPPLY },
      demand: { ...INITIAL_SUPPLY },
      activeMatches: [],
      pendingTransactions: [],
      activeTransfers: [],
      completedTransactions: [],
      devices: [],
      alerts: [],
      predictions: [],
      aiDecisions: [],
      regenCredits: { totalIssued: 0, totalCO2Avoided: 0, totalResourceExchanged: 0 },
      systemHealth: { ...INITIAL_HEALTH },
      simulationState: { ...INITIAL_SIM_STATE },
      impactMetrics: { ...INITIAL_IMPACT_METRICS },
      autonomyScore: { ...INITIAL_AUTONOMY },
      digitalTwin: { ...INITIAL_TWIN },
    };
  }

  getState(): ResourceState {
    return { ...this.state, timestamp: Date.now() };
  }

  updateSupply(type: ResourceType, value: number): void {
    this.state.supply[type] = value;
    this.notifyListeners();
  }

  updateDemand(type: ResourceType, value: number): void {
    this.state.demand[type] = value;
    this.notifyListeners();
  }

  addAlert(alert: Alert): void {
    this.state.alerts = [alert, ...this.state.alerts].slice(0, 100);
    this.notifyListeners();
  }

  addPrediction(prediction: Prediction): void {
    this.state.predictions = [prediction, ...this.state.predictions].slice(0, 50);
    this.notifyListeners();
  }

  addAIDecision(decision: AIDecision): void {
    this.state.aiDecisions = [decision, ...this.state.aiDecisions].slice(0, 50);
    this.logDecisionTrace(decision.traceId, decision.decision);
    this.notifyListeners();
  }

  addMatch(match: ResourceMatch): void {
    this.state.activeMatches = [match, ...this.state.activeMatches];
    this.notifyListeners();
  }

  addTransaction(tx: ResourceTransaction): void {
    this.state.pendingTransactions = [tx, ...this.state.pendingTransactions];
    this.notifyListeners();
  }

  updateTransactionStatus(txId: string, status: ResourceTransaction['status']): void {
    const move = (tx: ResourceTransaction) => ({ ...tx, status });
    this.state.pendingTransactions = this.state.pendingTransactions.map(tx => tx.id === txId ? move(tx) : tx);
    this.state.activeTransfers = this.state.activeTransfers.map(tx => tx.id === txId ? move(tx) : tx);
    if (status === 'ACTIVE') {
      const found = this.state.pendingTransactions.find(tx => tx.id === txId);
      if (found) {
        this.state.activeTransfers = [move(found), ...this.state.activeTransfers];
        this.state.pendingTransactions = this.state.pendingTransactions.filter(tx => tx.id !== txId);
      }
    } else if (status === 'COMPLETED' || status === 'FAILED') {
      const found = this.state.activeTransfers.find(tx => tx.id === txId);
      if (found) {
        this.state.completedTransactions = [move(found), ...this.state.completedTransactions].slice(0, 100);
        this.state.activeTransfers = this.state.activeTransfers.filter(tx => tx.id !== txId);
      }
    }
    this.notifyListeners();
  }

  setDevices(devices: Device[]): void {
    this.state.devices = devices;
    this.notifyListeners();
  }

  updateSystemHealth(health: Partial<SystemHealth>): void {
    this.state.systemHealth = { ...this.state.systemHealth, ...health };
    this.notifyListeners();
  }

  updateSimulationState(sim: Partial<SimulationState>): void {
    this.state.simulationState = { ...this.state.simulationState, ...sim };
    this.notifyListeners();
  }

  updateImpactMetrics(metrics: Partial<ImpactMetrics>): void {
    this.state.impactMetrics = { ...this.state.impactMetrics, ...metrics };
    this.notifyListeners();
  }

  updateAutonomyScore(score: AutonomyScore): void {
    this.state.autonomyScore = score;
    this.state.operatingMode = score.mode;
    this.notifyListeners();
  }

  updateDigitalTwin(twin: Partial<DigitalTwinState>): void {
    this.state.digitalTwin = { ...this.state.digitalTwin, ...twin };
    this.notifyListeners();
  }

  setOperatingMode(mode: OperatingMode): void {
    this.state.operatingMode = mode;
    this.notifyListeners();
  }

  private logDecisionTrace(traceId: string, summary: string): void {
    this.decisionLog = [{ traceId, timestamp: Date.now(), summary }, ...this.decisionLog].slice(0, 500);
  }

  getTrace(traceId: string) {
    return this.decisionLog.find(d => d.traceId === traceId) ?? null;
  }

  getAllTraces() {
    return this.decisionLog;
  }

  onStateChange(listener: (state: ResourceState) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners(): void {
    const state = this.getState();
    this.listeners.forEach(l => l(state));
  }
}

export const resourceStateEngine = new ResourceStateEngine();
