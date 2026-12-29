// contracts/v1/regen-credits.ts — v1.1

export interface ReGenCreditBalance {
  userId: string;
  balance: number;
  totalEarned: number;
  totalSpent: number;
  carbonOffset: number;
  updatedAt: number;
}

export interface CreditTransaction {
  id: string;
  userId: string;
  amount: number;
  reason: string;
  resourceTransactionId: string | null;
  breakdown: {
    resourceExchanged: number;
    carbonImpact: number;
    efficiency: number;
    reliability: number;
  };
  timestamp: number;
}

// Credit calculation rates (configurable)
export const CREDIT_RATES = {
  perKWh: 5,
  perLiter: 2,
  perKgCO2: 10,
  efficiencyBonus: 2,
  reliabilityBonus: 3,
} as const;
