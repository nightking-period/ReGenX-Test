// contracts/v1/prediction.ts — v1.1

export type PredictionType =
  | 'ELECTRICITY_DEMAND'
  | 'WATER_DEMAND'
  | 'EV_DEMAND'
  | 'SOLAR_GENERATION'
  | 'ANOMALY';

export interface Prediction {
  id: string;
  type: PredictionType;
  targetId: string;
  predictedValue: number;
  confidence: number;              // 0–1
  timestamp: number;
  horizonMinutes: number;
  model: string;
  inputContext: Record<string, number>;
  isAnomaly?: boolean;
  anomalyScore?: number;
}
