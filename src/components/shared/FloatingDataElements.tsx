import { motion } from 'motion/react';

interface FloatingDataElementsProps {
  /** Override default positions/icons if needed */
  elements?: Array<{ icon: string; x: string; y: string; delay: number }>;
  opacity?: number;
}

const DEFAULT_ELEMENTS = [
  { icon: '💧', x: '10%', y: '20%', delay: 0 },
  { icon: '⚡', x: '85%', y: '30%', delay: 1 },
  { icon: '🔥', x: '15%', y: '70%', delay: 2 },
  { icon: '♻️', x: '80%', y: '75%', delay: 3 },
];

/**
 * Floating emoji elements used as ambient decorations on public pages.
 * Shared between HeroSection and PlatformPage hero.
 */
export default function FloatingDataElements({
  elements = DEFAULT_ELEMENTS,
  opacity = 0.4,
}: FloatingDataElementsProps) {
  return (
    <>
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl pointer-events-none"
          style={{ left: el.x, top: el.y, opacity }}
          animate={{
            y: [0, -20, 0],
            opacity: [opacity * 0.5, opacity, opacity * 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: el.delay,
            ease: 'easeInOut',
          }}
          aria-hidden="true"
        >
          {el.icon}
        </motion.div>
      ))}
    </>
  );
}
