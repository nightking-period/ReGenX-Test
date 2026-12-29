// contracts/v1/autonomy.ts — v1.1

export type OperatingMode = 'AUTONOMOUS' | 'SUPERVISED' | 'MANUAL' | 'EMERGENCY_STOP';

export interface AutonomyScoreComponent {
  name: string;
  score: number;    // 0-1
  weight: number;   // 0-1
  detail: string;
}

export interface AutonomyScore {
  overall: number;  // 0-100
  mode: OperatingMode;
  components: AutonomyScoreComponent[];
  lastUpdated: number;
}

export const AUTONOMY_WEIGHTS = {
  mlPredictionConfidence: 0.20,
  resourceAvailability: 0.15,
  matchingConfidence: 0.15,
  deviceHealth: 0.15,
  communicationHealth: 0.10,
  safetyStatus: 0.10,
  staleDataDetection: 0.10,
  knowledgeGraphCompleteness: 0.05,
} as const;

export function modeFromScore(score: number): OperatingMode {
  if (score >= 80) return 'AUTONOMOUS';
  if (score >= 50) return 'SUPERVISED';
  return 'MANUAL';
}
