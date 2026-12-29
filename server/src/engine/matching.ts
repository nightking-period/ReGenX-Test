// server/src/engine/matching.ts
// Multi-factor resource matching engine
// MATCH_SCORE = Σ (wᵢ × fᵢ)

import type { Producer, Consumer, ResourceType } from '../../../contracts/v1/index.js';

const WEIGHTS = {
  supplyCompatibility: 0.20,
  demandUrgency: 0.15,
  proximity: 0.15,
  transferEfficiency: 0.10,
  carbonBenefit: 0.10,
  economicBenefit: 0.10,
  producerReliability: 0.10,
  temporalAlignment: 0.05,
  capacityFit: 0.05,
} as const;

export interface MatchCandidate {
  producerId: string;
  consumerId: string;
  resourceType: ResourceType;
  quantity: number;
  score: number;
  breakdown: Record<string, number>;
}

const URGENCY_SCORES = { CRITICAL: 1.0, HIGH: 0.8, MEDIUM: 0.5, LOW: 0.2 };

export function calculateMatchScore(
  producerSurplus: number,
  consumerDemand: number,
  urgency: string,
  distanceKm: number,
  maxRangeKm: number,
  producerReliability: number,
): { score: number; breakdown: Record<string, number> } {
  const f1 = Math.min(1, producerSurplus / Math.max(0.001, consumerDemand));
  const f2 = (URGENCY_SCORES as any)[urgency] ?? 0.5;
  const f3 = Math.max(0, 1 - distanceKm / maxRangeKm);
  const f4 = Math.max(0, 1 - distanceKm * 0.02); // ~2% loss per km
  const f5 = 0.6; // simulated carbon benefit
  const f6 = 0.7; // simulated economic benefit
  const f7 = Math.max(0, Math.min(1, producerReliability));
  const f8 = 0.8; // temporal alignment (simplified)
  const f9 = Math.max(0, 1 - Math.abs(producerSurplus - consumerDemand) / Math.max(producerSurplus, consumerDemand));

  const breakdown = {
    supplyCompatibility: f1,
    demandUrgency: f2,
    proximity: f3,
    transferEfficiency: f4,
    carbonBenefit: f5,
    economicBenefit: f6,
    producerReliability: f7,
    temporalAlignment: f8,
    capacityFit: f9,
  };

  const score = Math.round(
    (f1 * WEIGHTS.supplyCompatibility +
      f2 * WEIGHTS.demandUrgency +
      f3 * WEIGHTS.proximity +
      f4 * WEIGHTS.transferEfficiency +
      f5 * WEIGHTS.carbonBenefit +
      f6 * WEIGHTS.economicBenefit +
      f7 * WEIGHTS.producerReliability +
      f8 * WEIGHTS.temporalAlignment +
      f9 * WEIGHTS.capacityFit) * 100
  );

  return { score, breakdown };
}
