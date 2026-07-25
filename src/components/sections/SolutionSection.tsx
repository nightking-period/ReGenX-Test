import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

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
            <span className="bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
              Waste
            </span>{' '}
            Into{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Worth
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            By connecting households, industries, and EVs through IoT sensors and AI scheduling, 
            ReGenX redistributes surplus resources intelligently — cutting costs, carbon, and congestion.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <FlowDiagram isInView={isInView} />
        </div>
      </div>
    </section>
  );
}

function FlowDiagram({ isInView }: { isInView: boolean }) {
  const nodes = [
    { id: 1, label: 'Homes', icon: '🏠', x: 10, y: 50 },
    { id: 2, label: 'Industry', icon: '🏭', x: 90, y: 30 },
    { id: 3, label: 'ReGenX AI', icon: '🧠', x: 50, y: 50 },
    { id: 4, label: 'EVs', icon: '🚗', x: 90, y: 70 },
    { id: 5, label: 'Solar', icon: '☀️', x: 10, y: 30 },
  ];

  const connections = [
    { from: 1, to: 3 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 5, to: 3 },
  ];

  return (
    <div className="relative w-full h-96 bg-white rounded-3xl border-2 border-slate-200 p-8 overflow-hidden shadow-lg">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgb(100, 116, 139) 1px, transparent 1px),
              linear-gradient(90deg, rgb(100, 116, 139) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      {/* Connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {connections.map((conn, index) => {
          const fromNode = nodes.find((n) => n.id === conn.from);
          const toNode = nodes.find((n) => n.id === conn.to);
          if (!fromNode || !toNode) return null;

          return (
            <motion.line
              key={index}
              x1={`${fromNode.x}%`}
              y1={`${fromNode.y}%`}
              x2={`${toNode.x}%`}
              y2={`${toNode.y}%`}
              stroke="url(#lineGradient)"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                isInView
                  ? {
                      pathLength: 1,
                      opacity: 0.6,
                    }
                  : {}
              }
              transition={{ delay: index * 0.2, duration: 1 }}
            />
          );
        })}

        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgb(251, 191, 36)" />
            <stop offset="100%" stopColor="rgb(245, 158, 11)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Nodes */}
      {nodes.map((node, index) => (
        <motion.div
          key={node.id}
          className="absolute flex flex-col items-center gap-2"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.15, duration: 0.5 }}
        >
          <motion.div
            className="w-20 h-20 bg-gradient-to-br from-yellow-400 via-amber-500 to-blue-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg border-2 border-white"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            {node.icon}
          </motion.div>
          <span className="text-sm text-slate-700 bg-white/90 px-3 py-1 rounded-full shadow-sm border border-slate-200">
            {node.label}
          </span>
        </motion.div>
      ))}

      {/* Animated pulse from center */}
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-amber-400/20"
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          scale: [1, 2, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}