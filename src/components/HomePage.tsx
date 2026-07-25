import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';

type HomePageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Subtle animated background */}
      <FloatingShapes />
      <GridPattern />
      
      {/* Subtle gradient overlays */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Logo Icon */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <motion.div
              className="relative inline-block"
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

              {/* Logo Image with Subtle Animation */}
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
          </motion.div>

          {/* Main Title */}
          <motion.h1
            className="text-6xl md:text-8xl text-slate-800 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
              ReGenX
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="text-2xl md:text-3xl text-slate-700 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Turning Waste into Worth
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-slate-600 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            AI + IoT + Blockchain for Urban Sustainability
          </motion.p>

          {/* Navigation Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="w-full sm:w-auto"
            >
              <Button
                onClick={() => onNavigate('platform')}
                className="w-full sm:w-auto px-8 py-6 text-lg bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white shadow-lg hover:shadow-xl transition-all group"
              >
                Explore Platform
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="w-full sm:w-auto"
            >
              <Button
                onClick={() => onNavigate('join')}
                className="w-full sm:w-auto px-8 py-6 text-lg bg-white border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-50 shadow-lg hover:shadow-xl transition-all group"
              >
                Join the Grid
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Additional Links */}
          <motion.div
            className="flex gap-6 justify-center items-center mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            <button
              onClick={() => onNavigate('about')}
              className="text-slate-600 hover:text-yellow-600 transition-colors"
            >
              About Us
            </button>
            <span className="text-slate-400">•</span>
            <button
              onClick={() => onNavigate('login')}
              className="text-slate-600 hover:text-yellow-600 transition-colors"
            >
              Login
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function FloatingShapes() {
  const shapes = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 15 + Math.random() * 15,
    size: 20 + Math.random() * 60,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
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
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1],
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

function GridPattern() {
  return (
    <div className="absolute inset-0 opacity-[0.03]">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-light" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgb(51, 65, 85)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-light)" />
      </svg>
    </div>
  );
}