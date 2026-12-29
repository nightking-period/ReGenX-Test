// contracts/v1/alert.ts — v1.1

export type AlertSeverity = 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
export type AlertCategory = 'DEVICE' | 'RESOURCE' | 'SAFETY' | 'ANOMALY' | 'SYSTEM';

export interface Alert {
  id: string;
  severity: AlertSeverity;
  category: AlertCategory;
  title: string;
  message: string;
  sourceId: string;
  timestamp: number;
  acknowledged: boolean;
  resolvedAt: number | null;
  metadata: Record<string, unknown>;
}
