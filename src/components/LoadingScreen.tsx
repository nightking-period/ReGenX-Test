import { motion } from 'motion/react';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';

export default function LoadingScreen() {
  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen flex items-center justify-center">
      <div className="text-center">
        {/* Logo Container with Pulsing Animation */}
        <motion.div
          className="inline-block mb-8 relative"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Outer Glow Ring */}
          <motion.div
            className="absolute inset-0 rounded-3xl bg-gradient-to-r from-yellow-400 via-amber-400 to-blue-400 blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Logo Image with Subtle Rotation */}
          <motion.div
            className="relative w-32 h-32 flex items-center justify-center overflow-hidden rounded-3xl"
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <motion.img
              src={logoImage}
              alt="ReGenX Logo"
              className="w-full h-full object-cover"
              style={{ transform: 'scale(1.15)' }}
              animate={{
                rotate: [0, 5, 0, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent mb-4"
        >
          ReGenX
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-slate-600 text-lg mb-2"
        >
          Connecting Communities, Regenerating Resources
        </motion.p>

        {/* Loading Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-slate-500"
        >
          Initializing the Grid...
        </motion.p>

        {/* Animated Dots */}
        <motion.div
          className="mt-8 flex justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>

        {/* Resource Icons Animation */}
        <motion.div
          className="mt-12 flex justify-center gap-6 text-xs text-slate-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {['💧 Water', '⚡ Energy', '♻️ Waste', '🌡️ Heat'].map((resource, i) => (
            <motion.span
              key={resource}
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              {resource}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}