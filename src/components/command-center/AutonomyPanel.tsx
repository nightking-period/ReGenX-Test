import React from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { ShieldCheck } from 'lucide-react';

export const AutonomyPanel: React.FC = () => {
  const autonomyScore = useResourceStore((s) => s.resourceState.autonomyScore);
  const operatingMode = useResourceStore((s) => s.resourceState.operatingMode);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 stroke-emerald-500';
    if (score >= 50) return 'text-amber-400 stroke-amber-500';
    return 'text-red-400 stroke-red-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'stroke-emerald-900/30';
    if (score >= 50) return 'stroke-amber-900/30';
    return 'stroke-red-900/30';
  };

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (autonomyScore.overall / 100) * circumference;

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4 flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-2">
        <h2 className="text-lg font-sans font-semibold text-gray-200 flex items-center gap-2">
          <ShieldCheck size={18} className="text-blue-400" />
          Autonomy Index
        </h2>
        <div className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider border ${
          operatingMode === 'AUTONOMOUS' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
          operatingMode === 'SUPERVISED' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }`}>
          {operatingMode}
        </div>
      </div>

      <div className="relative w-40 h-40 flex items-center justify-center my-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={radius}
            className={`fill-none stroke-[8] ${getScoreBg(autonomyScore.overall)}`}
          />
          <circle
            cx="80"
            cy="80"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`fill-none stroke-[8] transition-all duration-1000 ease-in-out ${getScoreColor(autonomyScore.overall)}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className={`text-4xl font-mono font-bold ${getScoreColor(autonomyScore.overall).split(' ')[0]}`}>
            {Math.round(autonomyScore.overall)}
          </span>
          <span className="text-xs text-gray-500">SCORE</span>
        </div>
      </div>

      <div className="w-full space-y-3 mt-2">
        {autonomyScore.components.map((comp, idx) => (
          <div key={idx} className="text-sm">
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-400 text-xs">{comp.name} <span className="text-gray-600">({comp.weight * 100}%)</span></span>
              <span className="font-mono text-emerald-400 text-xs">{Math.round(comp.score)}/100</span>
            </div>
            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500/70 rounded-full transition-all duration-500"
                style={{ width: `${comp.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
