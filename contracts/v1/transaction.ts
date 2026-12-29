// contracts/v1/transaction.ts — v1.1

import type { ResourceType } from './resource';

export type TransactionStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'ACTIVE'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED';

export type DelFlowStatus = 'PENDING' | 'APPROVED' | 'ACTIVE' | 'COMPLETED' | 'REJECTED';

export interface ResourceTransaction {
  id: string;
  traceId: string;                 // v1.1 addition
  matchId: string;
  producerId: string;
  consumerId: string;
  resourceType: ResourceType;
  quantity: number;
  price: number;
  carbonImpact: number;
  status: TransactionStatus;
  createdAt: number;
  completedAt: number | null;
  blockchainTxHash: string | null;
  creditsIssued: number;
  deliveryWindow: { start: number; end: number };
  safetyValidation: {
    passed: boolean;
    checks: string[];
    rejectionReason: string | null;
  };
}

export interface DelFlow {
  id: string;
  transactionId: string;
  resourceType: ResourceType;
  amount: number;
  producerId: string;
  consumerId: string;
  deliveryWindow: { start: number; end: number };
  status: DelFlowStatus;
  permission: {
    grantedBy: string;
    grantedAt: number;
    safetyCleared: boolean;
  };
}
