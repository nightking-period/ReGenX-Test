import React from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { motion } from 'motion/react';
import { Zap, Droplets, ArrowRightLeft, Leaf, Coins, Activity, ActivitySquare } from 'lucide-react';

export const KPICards: React.FC = () => {
  const state = useResourceStore((s) => s.resourceState);
  const { supply, demand, activeTransfers, impactMetrics, regenCredits } = state;


  const kpis = [
    {
      id: 'energy-supply',
      label: 'Energy Supply',
      value: `${supply.ELECTRICITY.toFixed(1)} kWh`,
      icon: <Zap size={20} className="text-amber-400" />,
      color: 'border-amber-500/30'
    },
    {
      id: 'water-supply',
      label: 'Water Supply',
      value: `${supply.WATER.toFixed(1)} L`,
      icon: <Droplets size={20} className="text-cyan-400" />,
      color: 'border-cyan-500/30'
    },
    {
      id: 'energy-demand',
      label: 'Energy Demand',
      value: `${demand.ELECTRICITY.toFixed(1)} kWh`,
      icon: <Zap size={20} className="text-orange-400" />,
      color: 'border-orange-500/30'
    },
    {
      id: 'water-demand',
      label: 'Water Demand',
      value: `${demand.WATER.toFixed(1)} L`,
      icon: <Droplets size={20} className="text-blue-400" />,
      color: 'border-blue-500/30'
    },
    {
      id: 'active-exchanges',
      label: 'Active Exchanges',
      value: activeTransfers.length.toString(),
      icon: <ArrowRightLeft size={20} className="text-purple-400" />,
      color: 'border-purple-500/30'
    },
    {
      id: 'co2-avoided',
      label: 'CO₂ Avoided',
      value: `${impactMetrics.co2Avoided.toFixed(2)} kg`,
      icon: <Leaf size={20} className="text-emerald-400" />,
      color: 'border-emerald-500/30'
    },
    {
      id: 'regen-credits',
      label: 'ReGenCredits',
      value: regenCredits.totalIssued.toFixed(0),
      icon: <Coins size={20} className="text-yellow-400" />,
      color: 'border-yellow-500/30'
    },
    {
      id: 'network-util',
      label: 'Network Util.',
      value: `${(impactMetrics.networkUtilization * 100).toFixed(1)}%`,
      icon: <Activity size={20} className="text-rose-400" />,
      color: 'border-rose-500/30'
    }
  ];

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4">
      <h2 className="text-lg font-sans font-semibold text-gray-200 mb-4 flex items-center gap-2">
        <ActivitySquare size={18} className="text-emerald-400" />
        Key Performance Indicators
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {kpis.map((kpi) => (
          <motion.div
            key={kpi.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-gray-950 rounded-lg p-3 border ${kpi.color} flex flex-col gap-2`}
          >
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-xs uppercase tracking-wider">{kpi.label}</span>
              {kpi.icon}
            </div>
            <motion.div
              key={kpi.id}
              initial={{ scale: 1.05, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="text-xl font-mono font-bold text-gray-200"
            >
              {kpi.value}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
