import React from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { Brain, CheckCircle, XCircle, Clock, ChevronDown } from 'lucide-react';

export const AIDecisionPanel: React.FC = () => {
  const aiDecisions = useResourceStore((s) => s.resourceState.aiDecisions);
  const recentDecisions = aiDecisions.slice(0, 5);

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'EXECUTED':
      case 'APPROVED': return <CheckCircle size={16} className="text-emerald-400" />;
      case 'REJECTED': return <XCircle size={16} className="text-red-400" />;
      case 'PROPOSED': return <Clock size={16} className="text-amber-400" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'EXECUTED':
      case 'APPROVED': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30';
      case 'REJECTED': return 'text-red-400 bg-red-400/10 border-red-400/30';
      case 'PROPOSED': return 'text-amber-400 bg-amber-400/10 border-amber-400/30';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-sans font-semibold text-gray-200 flex items-center gap-2">
          <Brain size={18} className="text-purple-400" />
          AI Decisions Log
        </h2>
        <span className="text-xs text-gray-500 font-mono">LATEST {recentDecisions.length}</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {recentDecisions.length === 0 ? (
          <div className="flex items-center justify-center h-24 text-gray-500 text-sm italic">
            No recent AI decisions
          </div>
        ) : (
          recentDecisions.map((decision) => (
            <div key={decision.traceId} className="bg-gray-950 border border-gray-800 rounded-lg p-3 text-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-gray-500">#{decision.traceId.slice(0, 8)}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-purple-500/20 text-purple-400 border border-purple-500/30">
                    {decision.type}
                  </span>
                </div>
                <div className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border flex items-center gap-1 ${getStatusColor(decision.status)}`}>
                  {getStatusIcon(decision.status)}
                  {decision.status}
                </div>
              </div>

              <div className="text-gray-200 mb-3 font-medium">
                {decision.decision}
              </div>

              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs text-gray-400 w-20">Confidence</span>
                <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500"
                    style={{ width: `${decision.confidence * 100}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-purple-400">
                  {Math.round(decision.confidence * 100)}%
                </span>
              </div>

              <details className="group">
                <summary className="text-xs text-gray-400 cursor-pointer hover:text-gray-300 flex items-center gap-1 select-none">
                  <ChevronDown size={14} className="group-open:rotate-180 transition-transform" />
                  Reasoning
                </summary>
                <div className="mt-2 pl-4 border-l-2 border-gray-800 space-y-2">
                  <div>
                    <span className="text-emerald-400/80 text-xs block mb-1">Selected:</span>
                    <p className="text-xs text-gray-400">{decision.explanation.selectedOption}</p>
                  </div>
                  {decision.explanation.rejectedAlternatives.length > 0 && (
                    <div>
                      <span className="text-red-400/80 text-xs block mb-1">Rejected:</span>
                      <ul className="text-xs text-gray-500 list-disc pl-4 space-y-1">
                        {decision.explanation.rejectedAlternatives.map((alt, i) => (
                          <li key={i}>{alt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </details>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
