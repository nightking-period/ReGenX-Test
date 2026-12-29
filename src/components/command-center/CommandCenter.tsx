import React, { lazy, Suspense } from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { KPICards } from './KPICards';
import { ResourceFlowPanel } from './ResourceFlowPanel';
import { AIDecisionPanel } from './AIDecisionPanel';
import { AutonomyPanel } from './AutonomyPanel';
import { AlertsPanel } from './AlertsPanel';
import { SystemHealthPanel } from './SystemHealthPanel';
import { ImpactPanel } from './ImpactPanel';
import { DemoControlPanel } from './DemoControlPanel';

// Lazy-load Digital Twin (Three.js is heavy)
const DigitalTwinPanel = lazy(() =>
  import('../digital-twin/DigitalTwinPanel').then(m => ({ default: m.DigitalTwinPanel ?? m.default }))
);

export const CommandCenter: React.FC = () => {
  const resourceState = useResourceStore((s) => s.resourceState);
  const isConnected = useResourceStore((s) => s.isConnected);
  const setOperatingMode = useResourceStore((s) => s.setOperatingMode);

  const { operatingMode, systemHealth, autonomyScore } = resourceState;

  const handleEmergencyStop = () => {
    setOperatingMode('EMERGENCY_STOP');
    // Also notify backend via API call
    const backendBase = (import.meta.env.VITE_BACKEND_URL || '').replace(/\/$/, '');
    fetch(`${backendBase}/api/emergency-stop`, { method: 'POST' }).catch(() => {});
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case 'AUTONOMOUS':     return 'text-emerald-400 border-emerald-500 bg-emerald-500/10';
      case 'SUPERVISED':     return 'text-amber-400 border-amber-500 bg-amber-500/10';
      case 'EMERGENCY_STOP': return 'text-red-500 border-red-500 bg-red-500/10 animate-pulse';
      case 'MANUAL':
      default:               return 'text-gray-400 border-gray-500 bg-gray-500/10';
    }
  };

  const healthDotColor = (status: string) => {
    if (status === 'ONLINE') return 'bg-emerald-500';
    if (status === 'DEMO')   return 'bg-blue-500';
    if (status === 'DEGRADED') return 'bg-amber-500';
    return 'bg-gray-600';
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 font-sans flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4">
        <div className="flex items-center gap-4">
          {/* Connection status */}
          <div className="relative flex-shrink-0">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-red-500'}`} />
            {isConnected && <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-75" />}
          </div>
          <h1 className="text-xl md:text-2xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            REGENX 2.0 — COMMAND CENTER
          </h1>
          <span className="hidden md:inline text-xs text-gray-500 font-mono">
            {isConnected ? '● LIVE' : '○ DISCONNECTED'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className={`px-3 py-1 rounded-full border text-xs font-bold tracking-wider ${getModeColor(operatingMode)}`}>
            {operatingMode}
          </div>
          <button
            onClick={handleEmergencyStop}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg uppercase tracking-wider text-xs transition-colors border border-red-500 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
          >
            ⚠ Emergency Stop
          </button>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex flex-wrap items-center gap-4 bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-3 px-5 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-gray-400 uppercase tracking-wider text-xs">Autonomy:</span>
          <span className="font-mono text-emerald-400 font-bold">{Math.round(autonomyScore.overall)}%</span>
          <span className={`text-xs px-2 py-0.5 rounded font-bold ${getModeColor(autonomyScore.mode)}`}>
            {autonomyScore.mode}
          </span>
        </div>
        <div className="w-px h-4 bg-gray-700 hidden md:block" />
        <div className="flex flex-wrap items-center gap-3">
          {Object.entries(systemHealth).map(([key, status]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${healthDotColor(status)}`} />
              <span className="text-gray-400 text-xs uppercase tracking-wide">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
              <span className="text-gray-500 text-xs">({status})</span>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Cards — always full width at top */}
      <KPICards />

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-4 flex-1">
        {/* Left — Resource Flow + AI Decisions */}
        <div className="col-span-12 xl:col-span-7 flex flex-col gap-4">
          <ResourceFlowPanel />
          <AIDecisionPanel />
        </div>

        {/* Right — Autonomy + Alerts + Health */}
        <div className="col-span-12 xl:col-span-5 flex flex-col gap-4">
          <AutonomyPanel />
          <AlertsPanel />
          <SystemHealthPanel />
        </div>
      </div>

      {/* Digital Twin — full width */}
      <Suspense fallback={
        <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-8 text-center text-emerald-400 font-mono">
          <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Loading Digital Twin...
        </div>
      }>
        <DigitalTwinPanel />
      </Suspense>

      {/* Bottom Row — Impact + Demo */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 xl:col-span-8">
          <ImpactPanel />
        </div>
        <div className="col-span-12 xl:col-span-4">
          <DemoControlPanel />
        </div>
      </div>
    </div>
  );
};

export default CommandCenter;
