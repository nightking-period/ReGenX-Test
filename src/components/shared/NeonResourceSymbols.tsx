import { motion } from 'motion/react';
import {
  Droplet,
  Zap,
  Trash2,
  Flame,
  Wind,
  Sun,
  Recycle,
  Leaf,
  Waves,
  BatteryCharging,
  Sparkles,
} from 'lucide-react';
import type { FC } from 'react';

interface ResourceSymbolConfig {
  id: 'water' | 'energy' | 'waste' | 'heat';
  label: string;
  Icon: FC<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  glowFilter: string;
  haloColor: string;
  textGlow: string;
}

const NEON_RESOURCES: ResourceSymbolConfig[] = [
  {
    id: 'water',
    label: 'Water',
    Icon: Droplet,
    color: '#38bdf8',
    glowFilter:
      'drop-shadow(0 0 6px rgba(56, 189, 248, 0.95)) drop-shadow(0 0 16px rgba(14, 165, 233, 0.85))',
    haloColor: 'rgba(56, 189, 248, 0.42)',
    textGlow: '0 0 10px rgba(56, 189, 248, 0.45)',
  },
  {
    id: 'energy',
    label: 'Energy',
    Icon: Zap,
    color: '#facc15',
    glowFilter:
      'drop-shadow(0 0 6px rgba(250, 204, 21, 0.98)) drop-shadow(0 0 16px rgba(245, 158, 11, 0.85))',
    haloColor: 'rgba(250, 204, 21, 0.45)',
    textGlow: '0 0 10px rgba(245, 158, 11, 0.45)',
  },
  {
    id: 'waste',
    label: 'Waste',
    Icon: Trash2,
    color: '#34d399',
    glowFilter:
      'drop-shadow(0 0 6px rgba(52, 211, 153, 0.95)) drop-shadow(0 0 16px rgba(16, 185, 129, 0.85))',
    haloColor: 'rgba(52, 211, 153, 0.42)',
    textGlow: '0 0 10px rgba(16, 185, 129, 0.45)',
  },
  {
    id: 'heat',
    label: 'Heat',
    Icon: Flame,
    color: '#fb923c',
    glowFilter:
      'drop-shadow(0 0 6px rgba(251, 146, 60, 0.98)) drop-shadow(0 0 16px rgba(244, 63, 94, 0.85))',
    haloColor: 'rgba(249, 115, 22, 0.45)',
    textGlow: '0 0 10px rgba(249, 115, 22, 0.45)',
  },
];

interface ScatteredSymbol {
  Icon: FC<{ style?: React.CSSProperties }>;
  top: string;
  left: string;
  size: number;
  rotate: number;
  color: string;
  glow: string;
  halo: string;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
}

// Irregularly distributed neon symbols across the entire viewport (keeping center readable)
const SCATTERED_SYMBOLS: ScatteredSymbol[] = [
  {
    Icon: Wind,
    top: '8%',
    left: '7%',
    size: 46,
    rotate: -12,
    color: '#22d3ee',
    glow: 'drop-shadow(0 0 7px rgba(34,211,238,0.9)) drop-shadow(0 0 18px rgba(6,182,212,0.75))',
    halo: 'rgba(34, 211, 238, 0.34)',
    minOpacity: 0.32,
    maxOpacity: 0.72,
    duration: 4.1,
    delay: 0.2,
    driftX: 16,
    driftY: -9,
  },
  {
    Icon: Sun,
    top: '11%',
    left: '24%',
    size: 32,
    rotate: 18,
    color: '#fbbf24',
    glow: 'drop-shadow(0 0 7px rgba(251,191,36,0.95)) drop-shadow(0 0 16px rgba(245,158,11,0.75))',
    halo: 'rgba(251, 191, 36, 0.32)',
    minOpacity: 0.25,
    maxOpacity: 0.62,
    duration: 4.8,
    delay: 1.1,
    driftX: -8,
    driftY: -12,
  },
  {
    Icon: Zap,
    top: '6%',
    left: '69%',
    size: 38,
    rotate: 14,
    color: '#facc15',
    glow: 'drop-shadow(0 0 7px rgba(250,204,21,0.95)) drop-shadow(0 0 18px rgba(245,158,11,0.8))',
    halo: 'rgba(250, 204, 21, 0.36)',
    minOpacity: 0.3,
    maxOpacity: 0.74,
    duration: 3.4,
    delay: 0.5,
    driftX: 9,
    driftY: -14,
  },
  {
    Icon: Wind,
    top: '17%',
    left: '86%',
    size: 52,
    rotate: 8,
    color: '#60a5fa',
    glow: 'drop-shadow(0 0 7px rgba(96,165,250,0.9)) drop-shadow(0 0 18px rgba(59,130,246,0.75))',
    halo: 'rgba(96, 165, 250, 0.34)',
    minOpacity: 0.32,
    maxOpacity: 0.7,
    duration: 4.6,
    delay: 0.9,
    driftX: -18,
    driftY: 10,
  },
  {
    Icon: Droplet,
    top: '27%',
    left: '14%',
    size: 34,
    rotate: -18,
    color: '#38bdf8',
    glow: 'drop-shadow(0 0 6px rgba(56,189,248,0.95)) drop-shadow(0 0 16px rgba(14,165,233,0.8))',
    halo: 'rgba(56, 189, 248, 0.35)',
    minOpacity: 0.28,
    maxOpacity: 0.68,
    duration: 3.8,
    delay: 1.4,
    driftX: 10,
    driftY: -12,
  },
  {
    Icon: Sparkles,
    top: '23%',
    left: '77%',
    size: 26,
    rotate: -8,
    color: '#34d399',
    glow: 'drop-shadow(0 0 6px rgba(52,211,153,0.95)) drop-shadow(0 0 14px rgba(16,185,129,0.75))',
    halo: 'rgba(52, 211, 153, 0.3)',
    minOpacity: 0.25,
    maxOpacity: 0.72,
    duration: 2.9,
    delay: 0.3,
    driftX: -7,
    driftY: -9,
  },
  {
    Icon: Flame,
    top: '43%',
    left: '4%',
    size: 44,
    rotate: -10,
    color: '#fb923c',
    glow: 'drop-shadow(0 0 7px rgba(251,146,60,0.95)) drop-shadow(0 0 18px rgba(244,63,94,0.8))',
    halo: 'rgba(249, 115, 22, 0.38)',
    minOpacity: 0.34,
    maxOpacity: 0.76,
    duration: 3.5,
    delay: 0.7,
    driftX: 8,
    driftY: -14,
  },
  {
    Icon: Recycle,
    top: '39%',
    left: '91%',
    size: 40,
    rotate: 22,
    color: '#4ade80',
    glow: 'drop-shadow(0 0 7px rgba(74,222,128,0.95)) drop-shadow(0 0 16px rgba(34,197,94,0.75))',
    halo: 'rgba(74, 222, 128, 0.34)',
    minOpacity: 0.3,
    maxOpacity: 0.7,
    duration: 4.3,
    delay: 1.7,
    driftX: -12,
    driftY: 11,
  },
  {
    Icon: Leaf,
    top: '57%',
    left: '17%',
    size: 28,
    rotate: -26,
    color: '#10b981',
    glow: 'drop-shadow(0 0 6px rgba(16,185,129,0.9)) drop-shadow(0 0 14px rgba(52,211,153,0.75))',
    halo: 'rgba(16, 185, 129, 0.28)',
    minOpacity: 0.22,
    maxOpacity: 0.58,
    duration: 4.7,
    delay: 0.4,
    driftX: 11,
    driftY: 8,
  },
  {
    Icon: Waves,
    top: '56%',
    left: '81%',
    size: 42,
    rotate: -6,
    color: '#0ea5e9',
    glow: 'drop-shadow(0 0 6px rgba(14,165,233,0.9)) drop-shadow(0 0 16px rgba(56,189,248,0.75))',
    halo: 'rgba(14, 165, 233, 0.32)',
    minOpacity: 0.26,
    maxOpacity: 0.65,
    duration: 4.0,
    delay: 1.2,
    driftX: -14,
    driftY: -7,
  },
  {
    Icon: Trash2,
    top: '72%',
    left: '8%',
    size: 36,
    rotate: 12,
    color: '#34d399',
    glow: 'drop-shadow(0 0 6px rgba(52,211,153,0.95)) drop-shadow(0 0 16px rgba(16,185,129,0.8))',
    halo: 'rgba(52, 211, 153, 0.35)',
    minOpacity: 0.3,
    maxOpacity: 0.7,
    duration: 3.9,
    delay: 0.8,
    driftX: 10,
    driftY: -11,
  },
  {
    Icon: BatteryCharging,
    top: '76%',
    left: '26%',
    size: 30,
    rotate: -14,
    color: '#eab308',
    glow: 'drop-shadow(0 0 6px rgba(234,179,8,0.95)) drop-shadow(0 0 14px rgba(250,204,21,0.75))',
    halo: 'rgba(234, 179, 8, 0.3)',
    minOpacity: 0.24,
    maxOpacity: 0.6,
    duration: 3.6,
    delay: 1.9,
    driftX: 7,
    driftY: 10,
  },
  {
    Icon: Wind,
    top: '84%',
    left: '67%',
    size: 46,
    rotate: -16,
    color: '#38bdf8',
    glow: 'drop-shadow(0 0 7px rgba(56,189,248,0.95)) drop-shadow(0 0 18px rgba(14,165,233,0.78))',
    halo: 'rgba(56, 189, 248, 0.34)',
    minOpacity: 0.3,
    maxOpacity: 0.72,
    duration: 4.4,
    delay: 0.6,
    driftX: 18,
    driftY: -8,
  },
  {
    Icon: Flame,
    top: '74%',
    left: '89%',
    size: 38,
    rotate: 16,
    color: '#f97316',
    glow: 'drop-shadow(0 0 7px rgba(249,115,22,0.95)) drop-shadow(0 0 18px rgba(244,63,94,0.8))',
    halo: 'rgba(249, 115, 22, 0.36)',
    minOpacity: 0.3,
    maxOpacity: 0.72,
    duration: 3.3,
    delay: 1.5,
    driftX: -10,
    driftY: -13,
  },
  {
    Icon: Sparkles,
    top: '88%',
    left: '16%',
    size: 24,
    rotate: 20,
    color: '#facc15',
    glow: 'drop-shadow(0 0 6px rgba(250,204,21,0.95)) drop-shadow(0 0 14px rgba(245,158,11,0.8))',
    halo: 'rgba(250, 204, 21, 0.32)',
    minOpacity: 0.28,
    maxOpacity: 0.74,
    duration: 2.8,
    delay: 1.0,
    driftX: 8,
    driftY: -8,
  },
  {
    Icon: Droplet,
    top: '9%',
    left: '49%',
    size: 24,
    rotate: 10,
    color: '#06b6d4',
    glow: 'drop-shadow(0 0 6px rgba(6,182,212,0.9)) drop-shadow(0 0 14px rgba(56,189,248,0.75))',
    halo: 'rgba(6, 182, 212, 0.28)',
    minOpacity: 0.2,
    maxOpacity: 0.55,
    duration: 3.7,
    delay: 1.3,
    driftX: -6,
    driftY: 9,
  },
  {
    Icon: Zap,
    top: '89%',
    left: '44%',
    size: 26,
    rotate: -12,
    color: '#fbbf24',
    glow: 'drop-shadow(0 0 6px rgba(251,191,36,0.95)) drop-shadow(0 0 14px rgba(245,158,11,0.75))',
    halo: 'rgba(251, 191, 36, 0.3)',
    minOpacity: 0.22,
    maxOpacity: 0.58,
    duration: 3.5,
    delay: 0.1,
    driftX: 9,
    driftY: -9,
  },
];

/**
 * Unbordered row of neon glowing & shimmering Water, Energy, Waste (garbage), and Heat symbols.
 */
export function NeonResourceBar({
  className = '',
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center ${className}`}
      style={{ columnGap: '2.5rem', rowGap: '1rem', ...style }}
    >
      {NEON_RESOURCES.map(({ id, label, Icon, color, glowFilter, haloColor, textGlow }, idx) => (
        <motion.div
          key={id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + idx * 0.08, duration: 0.45 }}
          className="relative flex items-center select-none"
          style={{ gap: '0.6rem' }}
        >
          {/* Soft neon halo directly behind icon (no border or box) */}
          <span className="relative inline-flex items-center justify-center">
            <motion.span
              className="absolute rounded-full pointer-events-none"
              style={{
                inset: -8,
                background: `radial-gradient(circle, ${haloColor} 0%, transparent 72%)`,
                filter: 'blur(6px)',
              }}
              animate={{
                scale: [0.85, 1.35, 0.85],
                opacity: [0.45, 0.95, 0.45],
              }}
              transition={{
                duration: 2.0,
                repeat: Infinity,
                delay: idx * 0.3,
                ease: 'easeInOut',
              }}
              aria-hidden="true"
            />

            {/* Glowing & shimmering neon icon */}
            <motion.span
              className="relative inline-flex items-center justify-center"
              animate={{
                scale: [1, 1.18, 1],
                opacity: [0.78, 1, 0.78],
                filter: [glowFilter, `${glowFilter} brightness(1.35)`, glowFilter],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                delay: idx * 0.28,
                ease: 'easeInOut',
              }}
              style={{ color }}
            >
              <Icon className="w-5 h-5" />
            </motion.span>
          </span>

          {/* Shimmering label */}
          <motion.span
            className="text-xs sm:text-sm font-medium tracking-wide"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: idx * 0.28,
              ease: 'easeInOut',
            }}
            style={{
              color: '#475569',
              textShadow: textGlow,
            }}
          >
            {label}
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Randomly scattered, unbordered neon Wind, Solar, Water, Energy, Waste, Heat,
 * and nature symbols glowing & shimmering across the full viewport.
 */
export function NeonAmbientSymbols() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Soft shimmering wind & energy light streaks across background */}
      <motion.svg
        viewBox="0 0 1200 700"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        style={{ opacity: 0.35 }}
      >
        <defs>
          <linearGradient id="wind-trail-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(56,189,248,0)" />
            <stop offset="50%" stopColor="rgba(56,189,248,0.45)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </linearGradient>
          <linearGradient id="wind-trail-amber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(250,204,21,0)" />
            <stop offset="50%" stopColor="rgba(250,204,21,0.4)" />
            <stop offset="100%" stopColor="rgba(250,204,21,0)" />
          </linearGradient>
        </defs>

        <motion.path
          d="M -60 170 Q 220 95, 480 185 T 1060 130"
          fill="none"
          stroke="url(#wind-trail-cyan)"
          strokeWidth="2"
          strokeDasharray="14 18"
          animate={{ strokeDashoffset: [0, -120], opacity: [0.25, 0.75, 0.25] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 110 560 Q 420 630, 740 535 T 1260 595"
          fill="none"
          stroke="url(#wind-trail-amber)"
          strokeWidth="2"
          strokeDasharray="12 20"
          animate={{ strokeDashoffset: [0, 140], opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
        />
      </motion.svg>

      {/* Scattered glowing & shimmering neon icons */}
      {SCATTERED_SYMBOLS.map(
        (
          {
            Icon,
            top,
            left,
            size,
            rotate,
            color,
            glow,
            halo,
            minOpacity,
            maxOpacity,
            duration,
            delay,
            driftX,
            driftY,
          },
          i
        ) => (
          <motion.div
            key={i}
            className="absolute flex items-center justify-center"
            style={{ top, left }}
            animate={{
              opacity: [minOpacity, maxOpacity, minOpacity],
              scale: [0.92, 1.15, 0.92],
              x: [0, driftX, 0],
              y: [0, driftY, 0],
              rotate: [rotate - 6, rotate + 6, rotate - 6],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: 'easeInOut',
            }}
          >
            <div
              className="absolute rounded-full"
              style={{
                inset: -12,
                background: `radial-gradient(circle, ${halo} 0%, transparent 72%)`,
                filter: 'blur(10px)',
              }}
            />
            <Icon
              style={{
                width: size,
                height: size,
                color,
                filter: glow,
              }}
            />
          </motion.div>
        )
      )}
    </div>
  );
}
