import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import {
  Activity,
  Cpu,
  ShieldCheck,
  Radio,
  Monitor,
  Database,
  SlidersHorizontal,
  ArrowDown,
} from 'lucide-react';
import type { FC } from 'react';

export default function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative py-24 px-4 bg-gradient-to-br from-white to-yellow-50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 mb-6">
            ReGenX Turns{' '}
            <span className="bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text text-transparent">
              Waste
            </span>{' '}
            Into{' '}
            <span className="bg-gradient-to-r from-amber-500 to-blue-600 bg-clip-text text-transparent">
              Worth
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            By connecting households, industries, and EVs through IoT sensors and AI scheduling,
            ReGenX redistributes surplus resources intelligently — cutting costs, carbon, and congestion.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <NetworkFlowchart isInView={isInView} />
        </div>
      </div>
    </section>
  );
}

interface NetworkNode {
  id: string;
  label: string;
  sublabel: string;
  Icon: FC<{ className?: string }>;
  xPct: number;
  yPct: number;
  x: number;
  y: number;
  tone: 'amber' | 'blue' | 'hybrid';
  isGate?: boolean;
}

// 1000x470 coordinate space:
// xPct * 10 = x | yPct * 4.7 = y
const NETWORK_NODES: NetworkNode[] = [
  {
    id: 'sim-iot',
    label: 'Simulation & IoT',
    sublabel: 'Solar • Homes • EVs',
    Icon: Activity,
    xPct: 13,
    yPct: 26,
    x: 130,
    y: 122,
    tone: 'amber',
  },
  {
    id: 'user-actions',
    label: 'User Controls',
    sublabel: 'Scenarios • E-Stop',
    Icon: SlidersHorizontal,
    xPct: 13,
    yPct: 76,
    x: 130,
    y: 357,
    tone: 'blue',
  },
  {
    id: 'backend-ml',
    label: 'Backend & ML',
    sublabel: ':3001 State • :8000 AI',
    Icon: Cpu,
    xPct: 38,
    yPct: 32,
    x: 380,
    y: 150,
    tone: 'hybrid',
  },
  {
    id: 'safety-gate',
    label: 'Safety Gate',
    sublabel: '10-Point Policy Check',
    Icon: ShieldCheck,
    xPct: 38,
    yPct: 76,
    x: 380,
    y: 357,
    tone: 'amber',
    isGate: true,
  },
  {
    id: 'ws-bridge',
    label: 'Socket.IO & REST',
    sublabel: 'Real-Time Sync',
    Icon: Radio,
    xPct: 63,
    yPct: 50,
    x: 630,
    y: 235,
    tone: 'blue',
  },
  {
    id: 'command-twin',
    label: 'Command & 3D Twin',
    sublabel: 'Zustand • Three.js',
    Icon: Monitor,
    xPct: 87,
    yPct: 26,
    x: 870,
    y: 122,
    tone: 'hybrid',
  },
  {
    id: 'firebase-credits',
    label: 'Firebase & Credits',
    sublabel: 'Marketplace • Receipts',
    Icon: Database,
    xPct: 87,
    yPct: 76,
    x: 870,
    y: 357,
    tone: 'blue',
  },
];

interface NetworkEdge {
  id: string;
  d: string;
  label: string;
  labelX: number;
  labelY: number;
  color: string;
  duration: number;
  delay: number;
}

const NETWORK_EDGES: NetworkEdge[] = [
  {
    id: 'sim-to-backend',
    d: 'M 130 122 C 235 122, 275 150, 380 150',
    label: '1s Telemetry',
    labelX: 255,
    labelY: 118,
    color: '#f59e0b',
    duration: 2.3,
    delay: 0,
  },
  {
    id: 'user-to-sim',
    d: 'M 130 357 L 130 122',
    label: 'Scenarios',
    labelX: 72,
    labelY: 240,
    color: '#3b82f6',
    duration: 2.4,
    delay: 0.4,
  },
  {
    id: 'user-to-safety',
    d: 'M 130 357 L 380 357',
    label: 'E-Stop / Mode',
    labelX: 255,
    labelY: 382,
    color: '#2563eb',
    duration: 2.5,
    delay: 0.2,
  },
  {
    id: 'backend-to-safety',
    d: 'M 380 150 L 380 357',
    label: 'Match',
    labelX: 416,
    labelY: 254,
    color: '#f59e0b',
    duration: 2.2,
    delay: 0.6,
  },
  {
    id: 'backend-to-ws',
    d: 'M 380 150 C 485 150, 525 235, 630 235',
    label: 'State + AI',
    labelX: 505,
    labelY: 168,
    color: '#3b82f6',
    duration: 2.4,
    delay: 0.8,
  },
  {
    id: 'safety-to-ws',
    d: 'M 380 357 C 485 357, 525 235, 630 235',
    label: 'Approved',
    labelX: 505,
    labelY: 326,
    color: '#f59e0b',
    duration: 2.4,
    delay: 1.0,
  },
  {
    id: 'ws-to-command',
    d: 'M 630 235 C 735 235, 765 122, 870 122',
    label: 'Live Push',
    labelX: 750,
    labelY: 158,
    color: '#2563eb',
    duration: 2.3,
    delay: 1.2,
  },
  {
    id: 'ws-to-firebase',
    d: 'M 630 235 C 735 235, 765 357, 870 357',
    label: 'Ledger & Credits',
    labelX: 750,
    labelY: 326,
    color: '#f59e0b',
    duration: 2.5,
    delay: 1.4,
  },
];

function getNodeStyle(tone: NetworkNode['tone']) {
  if (tone === 'amber') {
    return {
      gradient: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      shadow: '0 8px 22px rgba(245, 158, 11, 0.28)',
      borderColor: '#fde68a',
    };
  }
  if (tone === 'blue') {
    return {
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      shadow: '0 8px 22px rgba(37, 99, 235, 0.24)',
      borderColor: '#bfdbfe',
    };
  }
  return {
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #eab308 40%, #2563eb 100%)',
    shadow: '0 10px 24px rgba(245, 158, 11, 0.28), 0 0 18px rgba(37, 99, 235, 0.18)',
    borderColor: '#fde68a',
  };
}

function NetworkFlowchart({ isInView }: { isInView: boolean }) {
  return (
    <div className="relative w-full bg-white rounded-3xl border border-amber-200 shadow-lg overflow-hidden">
      {/* Soft warm page-matched radial highlights (no grid) */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '-60px',
          left: '10%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(254, 240, 138, 0.35) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '-60px',
          right: '10%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(191, 219, 254, 0.35) 0%, transparent 70%)',
        }}
      />

      {/* DESKTOP HORIZONTAL NETWORK FLOWCHART */}
      <div className="hidden md:flex relative w-full" style={{ height: '470px' }}>
        {/* Layer Zone Tags */}
        <div className="absolute top-4 left-6 z-10 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          Backend (:3001 / :8000)
        </div>
        <div className="absolute top-4 right-6 z-10 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
          Frontend &amp; Firebase (:5173)
        </div>

        {/* SVG Network Edges & Animated Packets */}
        <svg
          viewBox="0 0 1000 470"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            <marker
              id="arrow-amber"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
            <marker
              id="arrow-blue"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6" />
            </marker>
          </defs>

          {NETWORK_EDGES.map((edge, idx) => (
            <g key={edge.id}>
              {/* Soft base connector */}
              <path
                d={edge.d}
                fill="none"
                stroke={edge.color}
                strokeWidth="4"
                strokeOpacity="0.12"
              />

              {/* Animated dashed directional line */}
              <motion.path
                d={edge.d}
                fill="none"
                stroke={edge.color}
                strokeWidth="2"
                strokeDasharray="6 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={
                  isInView
                    ? {
                        pathLength: 1,
                        opacity: 0.75,
                        strokeDashoffset: [0, -48],
                      }
                    : {}
                }
                transition={{
                  pathLength: { delay: idx * 0.1, duration: 0.7 },
                  opacity: { delay: idx * 0.1, duration: 0.5 },
                  strokeDashoffset: { duration: 2, repeat: Infinity, ease: 'linear' },
                }}
              />

              {/* Moving data packet */}
              {isInView && (
                <circle r="4.5" fill={edge.color}>
                  <animateMotion
                    dur={`${edge.duration}s`}
                    begin={`${edge.delay}s`}
                    repeatCount="indefinite"
                    path={edge.d}
                  />
                </circle>
              )}
            </g>
          ))}
        </svg>

        {/* Edge Labels positioned cleanly in SVG space */}
        {NETWORK_EDGES.map((edge) => (
          <div
            key={`${edge.id}-label`}
            className="absolute pointer-events-none z-10 text-[11px] font-medium text-slate-600 bg-white/95 px-2.5 py-0.5 rounded-full border border-slate-200 shadow-sm whitespace-nowrap"
            style={{
              left: `${edge.labelX / 10}%`,
              top: `${(edge.labelY / 470) * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {edge.label}
          </div>
        ))}

        {/* Centered Network Nodes */}
        {NETWORK_NODES.map((node, index) => {
          const { Icon, isGate } = node;
          const style = getNodeStyle(node.tone);

          return (
            <div
              key={node.id}
              className="absolute z-20"
              style={{
                left: `${node.xPct}%`,
                top: `${node.yPct}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <motion.div
                className="flex flex-col items-center"
                style={{ gap: '0.45rem' }}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.45, type: 'spring', stiffness: 200 }}
              >
                <motion.div
                  className="flex items-center justify-center text-white border-2 border-white"
                  style={{
                    width: isGate ? 60 : 62,
                    height: isGate ? 60 : 62,
                    borderRadius: isGate ? '16px' : '18px',
                    transform: isGate ? 'rotate(45deg)' : 'none',
                    background: style.gradient,
                    boxShadow: style.shadow,
                  }}
                  whileHover={{ scale: 1.08 }}
                >
                  <div style={{ transform: isGate ? 'rotate(-45deg)' : 'none' }}>
                    <Icon className="w-7 h-7" />
                  </div>
                </motion.div>

                <div
                  className="flex flex-col items-center bg-white px-3 py-1 rounded-xl shadow-sm whitespace-nowrap"
                  style={{ border: `1px solid ${style.borderColor}` }}
                >
                  <span className="text-xs font-semibold text-slate-800 leading-tight">
                    {node.label}
                  </span>
                  <span className="text-[10px] text-slate-500 leading-tight">{node.sublabel}</span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* MOBILE VERTICAL FLOWCHART */}
      <div className="flex flex-col md:hidden p-6 items-center gap-3">
        {[
          NETWORK_NODES[0],
          NETWORK_NODES[2],
          NETWORK_NODES[3],
          NETWORK_NODES[4],
          NETWORK_NODES[5],
          NETWORK_NODES[6],
        ].map((node, idx, arr) => {
          const { Icon } = node;
          const style = getNodeStyle(node.tone);

          return (
            <div key={node.id} className="flex flex-col items-center w-full max-w-xs gap-2">
              <div
                className="w-full flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm"
                style={{ border: `1px solid ${style.borderColor}` }}
              >
                <div
                  className="flex items-center justify-center text-white rounded-xl shrink-0"
                  style={{ width: 44, height: 44, background: style.gradient }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{node.label}</p>
                  <p className="text-xs text-slate-500">{node.sublabel}</p>
                </div>
              </div>
              {idx < arr.length - 1 && <ArrowDown className="w-4 h-4 text-amber-500" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
