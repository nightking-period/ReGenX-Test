// contracts/v1/device.ts — v1.1

export type DeviceType =
  | 'ENERGY_METER'
  | 'WATER_METER'
  | 'SOLAR_SENSOR'
  | 'BATTERY'
  | 'EV_CHARGER'
  | 'WATER_PUMP'
  | 'TEMPERATURE_SENSOR'
  | 'GATEWAY';

export type DeviceStatus = 'ONLINE' | 'OFFLINE' | 'ERROR' | 'MAINTENANCE';

export interface SafetyLimits {
  maxCurrent?: number;
  maxVoltage?: number;
  maxFlowRate?: number;
  maxTemperature?: number;
  maxTransferQuantity?: number;
  emergencyStopEnabled: boolean;
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  location: { latitude: number; longitude: number; zone: string };
  sensorTypes: string[];
  status: DeviceStatus;
  lastSeen: number;
  firmwareVersion: string;
  capabilities: string[];
  safetyLimits: SafetyLimits;
  ownerId: string;
}

export interface TelemetryPoint {
  deviceId: string;
  timestamp: number;
  metrics: Record<string, number>;
  quality: 'GOOD' | 'DEGRADED' | 'STALE' | 'INVALID';
  source: 'HARDWARE' | 'SIMULATION';
}

export interface HardwareCommand {
  id: string;
  deviceId: string;
  command: string;
  value: number;
  unit: string;
  requestedBy: string;
  reason: string;
  safetyValidated: boolean;
  timestamp: number;
  status: 'PENDING' | 'SENT' | 'ACKNOWLEDGED' | 'FAILED' | 'REJECTED';
  acknowledgement?: {
    receivedAt: number;
    success: boolean;
    message: string;
  };
}

export interface CommandAck {
  commandId: string;
  success: boolean;
  message: string;
  receivedAt: number;
}

export interface DeviceAdapter {
  getDeviceId(): string;
  getTelemetry(): TelemetryPoint;
  sendCommand(cmd: HardwareCommand): Promise<CommandAck>;
  getStatus(): DeviceStatus;
  getSource(): 'HARDWARE' | 'SIMULATION';
}
