// contracts/v1/match.ts — v1.1

import type { ResourceType } from './resource';

export type MatchStatus = 'PROPOSED' | 'ACCEPTED' | 'REJECTED' | 'EXECUTING' | 'COMPLETED' | 'FAILED';

export interface ResourceMatch {
  id: string;
  traceId: string;                 // v1.1 addition
  producerId: string;
  consumerId: string;
  resourceType: ResourceType;
  quantity: number;
  matchScore: number;              // 0–100
  reason: string;
  estimatedBenefit: {
    carbonAvoided: number;
    costSaving: number;
    gridReduction: number;
  };
  estimatedLoss: number;
  confidence: number;
  status: MatchStatus;
  createdAt: number;
  expiresAt: number;
  aiDecisionId: string | null;
  rejectedAlternatives: Array<{
    id: string;
    score: number;
    rejectionReason: string;
  }>;
}
