import { motion } from 'motion/react';
import Navbar from './Navbar';
import StatisticsSection from './sections/StatisticsSection';
import SolutionSection from './sections/SolutionSection';
import TechStackSection from './sections/TechStackSection';
import ImpactSection from './sections/ImpactSection';
import JoinSection from './sections/JoinSection';
import Footer from './sections/Footer';

type PlatformPageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function PlatformPage({ onNavigate }: PlatformPageProps) {
  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen relative overflow-hidden">
      {/* Subtle animated background */}
      <FloatingShapes />
      
      <Navbar onNavigate={onNavigate} />
      
      {/* Hero Header */}
      <section className="relative pt-32 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <GridPattern />
        </div>
        
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.h1
              className="text-5xl md:text-7xl text-slate-800 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              ReGenX —{' '}
              <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
                The Smart Grid
              </span>
              <br />
              of Urban Sustainability
            </motion.h1>

            <motion.p
              className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              AI, IoT, and Blockchain working together to reuse every watt, drop, and degree.
            </motion.p>
          </motion.div>

          {/* Floating data elements */}
          <FloatingDataElements />
        </div>
      </section>
      
      <StatisticsSection />
      <SolutionSection />
      <TechStackSection />
      <ImpactSection />
      <JoinSection onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function FloatingShapes() {
  const shapes = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 20 + Math.random() * 20,
    size: 30 + Math.random() * 70,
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
            y: [0, -60, 0],
            x: [0, 30, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.3, 1],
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
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="platform-grid-light" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="rgb(51, 65, 85)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#platform-grid-light)" />
    </svg>
  );
}

function FloatingDataElements() {
  const elements = [
    { icon: '💧', x: '10%', y: '20%', delay: 0 },
    { icon: '⚡', x: '85%', y: '30%', delay: 1 },
    { icon: '🔥', x: '15%', y: '70%', delay: 2 },
    { icon: '♻️', x: '80%', y: '75%', delay: 3 },
  ];

  return (
    <>
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl opacity-40"
          style={{ left: el.x, top: el.y }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: el.delay,
            ease: 'easeInOut',
          }}
        >
          {el.icon}
        </motion.div>
      ))}
    </>
  );
}