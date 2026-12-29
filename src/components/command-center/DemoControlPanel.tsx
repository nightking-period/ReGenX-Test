import React, { useState } from 'react';
import { useSocket } from '../../hooks/useSocket';
import { 
  Sun, Zap, Droplets, SunDim, BatteryCharging, 
  Network, AlertTriangle, PlayCircle, RefreshCw 
} from 'lucide-react';

export const DemoControlPanel: React.FC = () => {
  const { emit } = useSocket();
  const [speed, setSpeed] = useState(1);

  const handleScenario = (scenarioId: string) => {
    emit('simulation:scenario', { scenarioId });
  };

  const handleReset = () => {
    emit('simulation:reset');
  };

  const handleSpeedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSpeed = parseInt(e.target.value);
    setSpeed(newSpeed);
    emit('simulation:speed', { speed: newSpeed });
  };

  const scenarios = [
    { id: 'SOLAR_SURPLUS', label: 'Solar Surplus', icon: <Sun size={16} />, color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/20' },
    { id: 'EV_DEMAND_SPIKE', label: 'EV Spike', icon: <Zap size={16} />, color: 'bg-blue-500/10 text-blue-400 border-blue-500/30 hover:bg-blue-500/20' },
    { id: 'WATER_LEAK', label: 'Water Leak', icon: <Droplets size={16} />, color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/20' },
    { id: 'SOLAR_FAILURE', label: 'Solar Fail', icon: <SunDim size={16} />, color: 'bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20' },
    { id: 'GRID_PEAK', label: 'Grid Peak', icon: <BatteryCharging size={16} />, color: 'bg-orange-500/10 text-orange-400 border-orange-500/30 hover:bg-orange-500/20' },
    { id: 'MULTI_RESOURCE', label: 'Multi-Res', icon: <Network size={16} />, color: 'bg-purple-500/10 text-purple-400 border-purple-500/30 hover:bg-purple-500/20' },
    { id: 'CASCADE_FAILURE', label: 'Cascade', icon: <AlertTriangle size={16} />, color: 'bg-red-500/20 text-red-500 border-red-500/50 hover:bg-red-500/30' },
    { id: 'FULL_AUTONOMOUS', label: 'Auto Demo', icon: <PlayCircle size={16} />, color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50 hover:bg-emerald-500/30' },
  ];

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-sans font-semibold text-gray-200 flex items-center gap-2">
          <PlayCircle size={18} className="text-blue-400" />
          Demo Controls
        </h2>
        <button 
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded text-xs transition-colors border border-gray-700"
        >
          <RefreshCw size={12} />
          RESET
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        {scenarios.map((s) => (
          <button
            key={s.id}
            onClick={() => handleScenario(s.id)}
            className={`flex items-center gap-2 p-2 rounded-lg border text-xs font-semibold transition-all ${s.color}`}
          >
            {s.icon}
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-gray-800">
        <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
          <span>Simulation Speed</span>
          <span className="font-mono text-blue-400 font-bold">{speed}x</span>
        </div>
        <input 
          type="range" 
          min="1" 
          max="60" 
          step="1"
          value={speed}
          onChange={handleSpeedChange}
          className="w-full accent-blue-500 h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
          <span>1x</span>
          <span>10x</span>
          <span>60x</span>
        </div>
      </div>
    </div>
  );
};
