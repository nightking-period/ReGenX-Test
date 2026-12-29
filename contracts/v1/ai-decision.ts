// contracts/v1/ai-decision.ts — v1.1

import type { Prediction } from './prediction';

export type AIDecisionType =
  | 'RESOURCE_MATCH'
  | 'ANOMALY_RESPONSE'
  | 'DEMAND_ADJUSTMENT'
  | 'EMERGENCY_ACTION'
  | 'OPTIMIZATION';

export type AIDecisionStatus = 'PROPOSED' | 'APPROVED' | 'REJECTED' | 'EXECUTED';

export interface CandidateOption {
  description: string;
  score: number;
  pros: string[];
  cons: string[];
}

export interface AIExplanation {
  inputs: Record<string, unknown>;
  predictions: Prediction[];
  candidates: CandidateOption[];
  selectedOption: string;
  rejectedAlternatives: string[];
  expectedBenefit: string;
  safetyChecks: string[];
}

export interface AIDecision {
  id: string;
  traceId: string;                 // v1.1 addition
  type: AIDecisionType;
  timestamp: number;
  event: string;
  decision: string;
  reason: string;
  confidence: number;
  impact: {
    carbonAvoided: number;
    creditsGenerated: number;
    resourcesOptimized: number;
  };
  status: AIDecisionStatus;
  explanation: AIExplanation;
  matchId: string | null;
  transactionId: string | null;
}
