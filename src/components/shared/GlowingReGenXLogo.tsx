import { motion } from 'motion/react';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';

interface GlowingReGenXLogoProps {
  /** Base square dimension in pixels (default 128) */
  size?: number;
}

/**
 * Blue ReGenX app-icon logo with a pulsing amber/blue neon aura
 * and smooth continuous zoom-in / zoom-out animation.
 */
export default function GlowingReGenXLogo({ size = 128 }: GlowingReGenXLogoProps) {
  return (
    <motion.div
      className="flex justify-center mb-8"
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="relative inline-flex items-center justify-center">
        {/* Dual-tone outer glow matching warm golden-amber + electric blue */}
        <motion.div
          className="absolute rounded-3xl pointer-events-none"
          style={{
            inset: -14,
            background:
              'radial-gradient(circle at 30% 40%, rgba(250, 204, 21, 0.55), transparent 62%), radial-gradient(circle at 75% 60%, rgba(56, 189, 248, 0.55), transparent 65%)',
            filter: 'blur(20px)',
          }}
          animate={{
            scale: [0.95, 1.25, 0.95],
            opacity: [0.55, 0.95, 0.55],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          aria-hidden="true"
        />

        {/* Pulsing neon blue rim halo */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            boxShadow:
              '0 0 24px rgba(37, 99, 235, 0.55), 0 0 48px rgba(245, 158, 11, 0.35)',
          }}
          animate={{
            scale: [0.94, 1.09, 0.94],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          aria-hidden="true"
        />

        {/* Blue ReGenX logo smoothly zooming in and out */}
        <motion.div
          className="relative flex items-center justify-center overflow-hidden rounded-3xl shadow-xl"
          style={{ width: size, height: size }}
          animate={{
            scale: [0.94, 1.09, 0.94],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <img
            src={logoImage}
            alt="ReGenX Logo"
            className="w-full h-full object-cover"
          />
          {/* Subtle diagonal shimmer across the blue logo */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.28) 50%, transparent 70%)',
            }}
            animate={{ x: ['-120%', '140%'] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              repeatDelay: 0.8,
              ease: 'easeInOut',
            }}
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
