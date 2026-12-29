// server/src/engine/safety.ts
// SafetyPolicyEngine — deterministic safety validation gate
// Called BEFORE every resource transfer execution
// If ANY check fails, action is REJECTED

import type { ResourceMatch, Device, ResourceTransaction } from '../../../contracts/v1/index.js';

export interface SafetyCheckResult {
  passed: boolean;
  checks: Array<{
    name: string;
    passed: boolean;
    reason: string;
  }>;
  rejectionReason: string | null;
}

export interface SafetyContext {
  match: ResourceMatch;
  producerDevice?: Device;
  consumerDevice?: Device;
  currentTransactionsPerMinute: number;
  maxTransactionsPerMinute?: number;
  emergencyStopActive?: boolean;
}

export class SafetyPolicyEngine {
  private readonly MAX_TX_PER_MINUTE = 10;
  private emergencyStopActive = false;

  activateEmergencyStop(): void {
    this.emergencyStopActive = true;
    console.warn('[Safety] EMERGENCY STOP ACTIVATED');
  }

  deactivateEmergencyStop(): void {
    this.emergencyStopActive = false;
    console.log('[Safety] Emergency stop deactivated');
  }

  isEmergencyStopActive(): boolean {
    return this.emergencyStopActive;
  }

  validate(ctx: SafetyContext): SafetyCheckResult {
    const checks: SafetyCheckResult['checks'] = [];

    // Check 1: Emergency stop
    const emergencyOk = !this.emergencyStopActive;
    checks.push({
      name: 'Emergency Stop',
      passed: emergencyOk,
      reason: emergencyOk ? 'No emergency stop active' : 'EMERGENCY STOP IS ACTIVE — all transfers halted',
    });

    // Check 2: Match score threshold
    const scoreOk = ctx.match.matchScore >= 50;
    checks.push({
      name: 'Match Score Threshold',
      passed: scoreOk,
      reason: scoreOk ? `Score ${ctx.match.matchScore} ≥ 50` : `Score ${ctx.match.matchScore} below minimum 50`,
    });

    // Check 3: Transfer quantity limit
    const qtyOk = ctx.match.quantity > 0 && ctx.match.quantity <= 100;
    checks.push({
      name: 'Transfer Quantity',
      passed: qtyOk,
      reason: qtyOk ? `Quantity ${ctx.match.quantity} within limits` : `Quantity ${ctx.match.quantity} out of valid range (0–100)`,
    });

    // Check 4: Producer device available
    const producerOk = !ctx.producerDevice || ctx.producerDevice.status === 'ONLINE';
    checks.push({
      name: 'Producer Device Available',
      passed: producerOk,
      reason: producerOk ? 'Producer device ONLINE' : `Producer device ${ctx.producerDevice?.status}`,
    });

    // Check 5: Consumer device available
    const consumerOk = !ctx.consumerDevice || ctx.consumerDevice.status === 'ONLINE';
    checks.push({
      name: 'Consumer Device Available',
      passed: consumerOk,
      reason: consumerOk ? 'Consumer device ONLINE' : `Consumer device ${ctx.consumerDevice?.status}`,
    });

    // Check 6: Producer device telemetry freshness
    const producerFresh = !ctx.producerDevice ||
      (Date.now() - ctx.producerDevice.lastSeen) < 30000;
    checks.push({
      name: 'Producer Telemetry Freshness',
      passed: producerFresh,
      reason: producerFresh ? 'Producer telemetry < 30s old' : 'Producer telemetry STALE (> 30s)',
    });

    // Check 7: Consumer device telemetry freshness
    const consumerFresh = !ctx.consumerDevice ||
      (Date.now() - ctx.consumerDevice.lastSeen) < 30000;
    checks.push({
      name: 'Consumer Telemetry Freshness',
      passed: consumerFresh,
      reason: consumerFresh ? 'Consumer telemetry < 30s old' : 'Consumer telemetry STALE (> 30s)',
    });

    // Check 8: Max current limit
    const currentOk = !ctx.producerDevice?.safetyLimits.maxCurrent ||
      ctx.match.quantity < ctx.producerDevice.safetyLimits.maxCurrent;
    checks.push({
      name: 'Max Current',
      passed: currentOk,
      reason: currentOk ? 'Current within device limits' : `Exceeds device max current ${ctx.producerDevice?.safetyLimits.maxCurrent}A`,
    });

    // Check 9: Max transfer quantity per device
    const maxQtyOk = !ctx.producerDevice?.safetyLimits.maxTransferQuantity ||
      ctx.match.quantity <= ctx.producerDevice.safetyLimits.maxTransferQuantity;
    checks.push({
      name: 'Max Transfer Quantity',
      passed: maxQtyOk,
      reason: maxQtyOk ? 'Transfer quantity within device limits' : `Exceeds device max transfer quantity`,
    });

    // Check 10: Rate limit
    const rateOk = ctx.currentTransactionsPerMinute <
      (ctx.maxTransactionsPerMinute ?? this.MAX_TX_PER_MINUTE);
    checks.push({
      name: 'Rate Limit',
      passed: rateOk,
      reason: rateOk
        ? `${ctx.currentTransactionsPerMinute} tx/min < limit`
        : `Rate limit exceeded: ${ctx.currentTransactionsPerMinute} tx/min`,
    });

    const allPassed = checks.every(c => c.passed);
    const failed = checks.find(c => !c.passed);

    return {
      passed: allPassed,
      checks,
      rejectionReason: failed
        ? `AI proposed action rejected by safety policy: ${failed.reason}`
        : null,
    };
  }
}

export const safetyEngine = new SafetyPolicyEngine();
