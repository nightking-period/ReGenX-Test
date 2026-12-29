import { useMemo } from 'react';
import { motion } from 'motion/react';

interface FloatingShapesProps {
  count?: number;
  /** Controls opacity and scale intensity. 0 = subtle, 1 = vivid */
  intensity?: number;
}

/**
 * Ambient animated background shapes.
 * Positions are memoized to prevent recalculation on parent re-renders.
 */
export default function FloatingShapes({ count = 12, intensity = 1 }: FloatingShapesProps) {
  const shapes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: (i * 73 + 17) % 100,
        y: (i * 43 + 29) % 100,
        delay: (i * 1.3) % 5,
        duration: 15 + (i * 7) % 20,
        size: 20 + (i * 11) % 60,
      })),
    [count]
  );

  const maxOpacity = 0.1 * intensity;
  const maxScale = 0.1 * intensity + 1.1;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full bg-gradient-to-br from-yellow-400/10 to-blue-400/10"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 25, 0],
            opacity: [maxOpacity * 0.5, maxOpacity, maxOpacity * 0.5],
            scale: [1, maxScale, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
