import React from 'react';
import { useResourceStore } from '../../store/resourceStore';
import { AlertTriangle, Info, AlertCircle, XCircle, CheckCircle2 } from 'lucide-react';

function relativeTime(timestamp: number): string {
  const diffMs = Date.now() - timestamp;
  const diffS = Math.floor(diffMs / 1000);
  if (diffS < 60) return `${diffS}s ago`;
  const diffM = Math.floor(diffS / 60);
  if (diffM < 60) return `${diffM}m ago`;
  const diffH = Math.floor(diffM / 60);
  return `${diffH}h ago`;
}


export const AlertsPanel: React.FC = () => {
  const { alerts, clearAlert } = useResourceStore();
  
  const activeAlerts = alerts.filter(a => !a.acknowledged);

  const getSeverityStyles = (severity: string) => {
    switch(severity) {
      case 'CRITICAL': 
        return {
          icon: <XCircle size={18} className="text-red-500 animate-pulse" />,
          color: 'bg-red-500/10 border-red-500/50',
          text: 'text-red-400'
        };
      case 'ERROR':
        return {
          icon: <AlertCircle size={18} className="text-red-400" />,
          color: 'bg-red-500/5 border-red-500/30',
          text: 'text-red-300'
        };
      case 'WARNING':
        return {
          icon: <AlertTriangle size={18} className="text-amber-400" />,
          color: 'bg-amber-500/10 border-amber-500/30',
          text: 'text-amber-300'
        };
      case 'INFO':
      default:
        return {
          icon: <Info size={18} className="text-blue-400" />,
          color: 'bg-blue-500/10 border-blue-500/30',
          text: 'text-blue-300'
        };
    }
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-4 flex flex-col max-h-[400px]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-sans font-semibold text-gray-200 flex items-center gap-2">
          <AlertTriangle size={18} className="text-amber-400" />
          System Alerts
        </h2>
        {activeAlerts.length > 0 && (
          <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded-full border border-red-500/30 font-bold">
            {activeAlerts.length} ACTIVE
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
        {activeAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-emerald-500/70">
            <CheckCircle2 size={32} className="mb-2" />
            <span className="text-sm">All systems nominal</span>
          </div>
        ) : (
          activeAlerts.map(alert => {
            const styles = getSeverityStyles(alert.severity);
            
            return (
              <div key={alert.id} className={`p-3 rounded-lg border flex gap-3 ${styles.color}`}>
                <div className="pt-0.5">{styles.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className={`text-sm font-semibold truncate ${styles.text}`}>
                      {alert.title}
                    </h3>
                    <span className="text-[10px] text-gray-500 whitespace-nowrap font-mono mt-0.5">
                      {relativeTime(alert.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-300 mb-2">{alert.message}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 uppercase tracking-wider">
                      {alert.category}
                    </span>
                    <button 
                      onClick={() => clearAlert(alert.id)}
                      className="text-xs text-gray-400 hover:text-white hover:underline transition-colors"
                    >
                      Acknowledge
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
