import React from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { Server, Settings, Activity } from 'lucide-react';

export const SystemHealthPanel: React.FC = () => {
  const systemHealth = useResourceStore((s) => s.resourceState.systemHealth);
  const operatingMode = useResourceStore((s) => s.resourceState.operatingMode);
  const simulationState = useResourceStore((s) => s.resourceState.simulationState);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ONLINE': return 'bg-emerald-500 shadow-[0_0_10px_#10b981]';
      case 'DEGRADED': return 'bg-amber-500 shadow-[0_0_10px_#f59e0b]';
      case 'OFFLINE': 
      case 'DEMO': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ONLINE': return 'text-emerald-400';
      case 'DEGRADED': return 'text-amber-400';
      case 'OFFLINE': 
      case 'DEMO': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const components = [
    { id: 'backend', label: 'Core Backend' },
    { id: 'mlService', label: 'ML Engine' },
    { id: 'blockchain', label: 'Blockchain' },
    { id: 'mqtt', label: 'MQTT Broker' },
    { id: 'knowledgeGraph', label: 'Knowledge Graph' },
    { id: 'aiAgent', label: 'AI Agent' },
  ];

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-sans font-semibold text-gray-200 flex items-center gap-2">
          <Server size={18} className="text-blue-400" />
          System Health
        </h2>
        <div className="flex items-center gap-2 text-xs">
          <Activity size={14} className="text-gray-400" />
          <span className="text-gray-400 font-mono">1.0x SPEED</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {components.map(({ id, label }) => {
          const status = systemHealth[id as keyof typeof systemHealth] || 'OFFLINE';
          
          return (
            <div key={id} className="bg-gray-950 rounded-lg p-2.5 border border-gray-800/50 flex items-center justify-between">
              <span className="text-xs text-gray-300 font-medium">{label}</span>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold tracking-wider ${getStatusText(status)}`}>
                  {status}
                </span>
                <div className="relative flex items-center justify-center">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(status)}`} />
                  {status === 'ONLINE' && (
                    <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-40" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-gray-950 rounded-lg p-3 border border-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings size={16} className="text-gray-400" />
          <span className="text-sm text-gray-300">Simulation</span>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-bold border ${
          simulationState.status === 'RUNNING'
            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
            : simulationState.status === 'PAUSED'
            ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
            : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }`}>
          {simulationState.status} {simulationState.status === 'RUNNING' ? `${simulationState.speed}x` : ''}
        </div>
      </div>
    </div>
  );
};
