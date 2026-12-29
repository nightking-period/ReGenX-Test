// contracts/v1/valuation.ts — v1.1

import type { ResourceType } from './resource';

export interface ResourceValuation {
  resourceType: ResourceType;
  basePrice: number;             // ReGenCredits per unit
  scarcityMultiplier: number;    // [0.5, 3.0]
  urgencyPremium: number;        // 0.8–1.5
  distanceDiscount: number;      // 0–1 (fraction)
  timeOfDayFactor: number;       // 0.8–1.3
  carbonPremium: number;         // 0–0.5
  finalValue: number;            // computed
  gridReferencePrice: number;    // INR per unit (grid comparison)
  estimatedSavings: number;      // INR vs grid
  regenCreditsEarned: number;
  timestamp: number;
}

// Base prices (configurable)
export const BASE_PRICES: Record<ResourceType, number> = {
  ELECTRICITY: 8,   // ReGenCredits per kWh
  WATER: 3,         // ReGenCredits per liter
  THERMAL: 6,       // ReGenCredits per kWh
  WASTE: 2,         // ReGenCredits per kg
};

// Grid reference prices in INR
export const GRID_PRICES: Record<ResourceType, number> = {
  ELECTRICITY: 8.5, // INR per kWh
  WATER: 0.05,      // INR per liter
  THERMAL: 7.0,     // INR per kWh
  WASTE: 1.0,       // INR per kg (disposal)
};
