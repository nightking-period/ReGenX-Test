import { motion } from 'motion/react';
import FloatingShapes from './shared/FloatingShapes';
import GlowingReGenXLogo from './shared/GlowingReGenXLogo';
import { NeonAmbientSymbols, NeonResourceBar } from './shared/NeonResourceSymbols';

export default function LoadingScreen() {
  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 fixed inset-0 w-screen h-screen overflow-hidden flex items-center justify-center z-[100]">
      {/* Subtle ambient background */}
      <FloatingShapes count={6} intensity={0.45} />
      <NeonAmbientSymbols />

      {/* Soft radial gradient highlights */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-yellow-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-200/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Blue ReGenX Logo — glowing & zooming in and out */}
          <GlowingReGenXLogo size={124} />

          {/* Main Title */}
          <motion.h1
            className="text-5xl md:text-6xl font-medium tracking-tight mb-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(90deg, #f59e0b 0%, #eab308 45%, #64748b 100%)',
              }}
            >
              ReGenX
            </span>
          </motion.h1>

          {/* Tagline matching screenshot */}
          <motion.p
            className="text-base md:text-lg text-slate-600 mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            Connecting Communities, Regenerating Resources
          </motion.p>

          {/* Initialization status */}
          <motion.p
            className="text-sm text-slate-500 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            Initializing the Grid...
          </motion.p>

          {/* Three pulsing amber dots */}
          <motion.div
            className="flex justify-center gap-2.5 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-3 h-3 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500"
                style={{
                  boxShadow: '0 0 10px rgba(245, 158, 11, 0.6)',
                }}
                animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
              />
            ))}
          </motion.div>

          {/* Neon glowing & shimmering Water, Energy, Waste, Heat symbols */}
          <NeonResourceBar />
        </motion.div>
      </div>
    </div>
  );
}
