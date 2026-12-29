import React from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { Zap, Droplets, Leaf, IndianRupee, Network, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const ImpactPanel: React.FC = () => {
  const impactMetrics = useResourceStore((s) => s.resourceState.impactMetrics);

  // Mock data for sparkline
  const chartData = [
    { time: '10:00', impact: 45 },
    { time: '10:15', impact: 52 },
    { time: '10:30', impact: 48 },
    { time: '10:45', impact: 61 },
    { time: '11:00', impact: 59 },
    { time: '11:15', impact: 68 },
    { time: '11:30', impact: 75 },
    { time: '11:45', impact: 82 },
    { time: '12:00', impact: 79 },
    { time: '12:15', impact: 85 },
  ];

  const metrics = [
    {
      label: 'Energy Exchanged',
      value: `${impactMetrics.energyExchanged.toFixed(1)} kWh`,
      icon: <Zap size={18} className="text-amber-400" />,
      color: 'text-amber-400'
    },
    {
      label: 'Water Exchanged',
      value: `${impactMetrics.waterExchanged.toFixed(1)} L`,
      icon: <Droplets size={18} className="text-cyan-400" />,
      color: 'text-cyan-400'
    },
    {
      label: 'CO₂ Avoided',
      value: `${impactMetrics.co2Avoided.toFixed(1)} kg`,
      icon: <Leaf size={18} className="text-emerald-400" />,
      color: 'text-emerald-400'
    },
    {
      label: 'Money Saved',
      value: `₹${impactMetrics.estimatedMoneySaved.toFixed(0)}`,
      icon: <IndianRupee size={18} className="text-yellow-400" />,
      color: 'text-yellow-400'
    },
    {
      label: 'Grid Independence',
      value: `${impactMetrics.gridDependencyReduction.toFixed(1)}%`,
      icon: <Network size={18} className="text-purple-400" />,
      color: 'text-purple-400'
    },
    {
      label: 'Success Rate',
      value: `${impactMetrics.successfulExchanges}`,
      icon: <Activity size={18} className="text-rose-400" />,
      color: 'text-rose-400'
    }
  ];

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4 w-full h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-sans font-semibold text-gray-200 flex items-center gap-2">
          <Leaf size={18} className="text-emerald-400" />
          Cumulative Impact
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
        {metrics.map((m, i) => (
          <div key={i} className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              {m.icon}
              <span className="truncate">{m.label}</span>
            </div>
            <div className={`text-xl font-mono font-bold ${m.color}`}>
              {m.value}
            </div>
          </div>
        ))}
      </div>

      <div className="h-24 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorImpact" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
              contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151' }}
              itemStyle={{ color: '#10b981' }}
            />
            <Area 
              type="monotone" 
              dataKey="impact" 
              stroke="#10b981" 
              fillOpacity={1} 
              fill="url(#colorImpact)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-2">
        <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
          <span>Network Capacity Utilization</span>
          <span className="font-mono text-emerald-400">
            {Math.round(impactMetrics.networkUtilization * 100)}%
          </span>
        </div>
        <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
            style={{ width: `${impactMetrics.networkUtilization * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};
