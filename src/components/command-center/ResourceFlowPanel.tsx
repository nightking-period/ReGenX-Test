import React from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Droplets, Activity } from 'lucide-react';

export const ResourceFlowPanel: React.FC = () => {
  const activeTransfers = useResourceStore((s) => s.resourceState.activeTransfers);

  const getResourceIcon = (type: string) => {
    if (type === 'ELECTRICITY') return <Zap size={14} className="text-amber-400" />;
    if (type === 'WATER') return <Droplets size={14} className="text-cyan-400" />;
    return <Activity size={14} className="text-gray-400" />;
  };

  const getResourceColor = (type: string) => {
    if (type === 'ELECTRICITY') return 'bg-amber-500';
    if (type === 'WATER') return 'bg-cyan-500';
    return 'bg-gray-500';
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4 flex flex-col h-[280px]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-sans font-semibold text-gray-200 flex items-center gap-2">
          <ArrowRight size={18} className="text-emerald-400" />
          Live Resource Flows
        </h2>
        <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-full border border-emerald-500/30">
          {activeTransfers.length} ACTIVE
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {activeTransfers.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500 text-sm italic">
            No active resource transfers
          </div>
        ) : (
          activeTransfers.map((transfer) => (
            <motion.div 
              key={transfer.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-950 border border-gray-800 rounded-lg p-3"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-gray-300 bg-gray-800 px-2 py-0.5 rounded">
                    {transfer.producerId.slice(0, 8)}
                  </span>
                  <ArrowRight size={14} className="text-gray-500" />
                  <span className="text-sm font-mono text-gray-300 bg-gray-800 px-2 py-0.5 rounded">
                    {transfer.consumerId.slice(0, 8)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-gray-200">
                  {getResourceIcon(transfer.resourceType)}
                  {transfer.quantity} {transfer.resourceType === 'ELECTRICITY' ? 'kWh' : 'L'}
                </div>
              </div>
              
              <div className="relative pt-1">
                <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1 font-mono uppercase">
                  <span>Transferring...</span>
                  <span>{Math.round((Date.now() - transfer.createdAt) / 1000 % 100)}%</span>
                </div>
                <div className="overflow-hidden h-1.5 mb-1 text-xs flex rounded-full bg-gray-800">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${getResourceColor(transfer.resourceType)}`}
                  />
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
