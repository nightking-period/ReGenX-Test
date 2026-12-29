import { motion } from 'motion/react';
import Navbar from './Navbar';
import StatisticsSection from './sections/StatisticsSection';
import SolutionSection from './sections/SolutionSection';
import TechStackSection from './sections/TechStackSection';
import ImpactSection from './sections/ImpactSection';
import JoinSection from './sections/JoinSection';
import Footer from './sections/Footer';
import FloatingShapes from './shared/FloatingShapes';
import FloatingDataElements from './shared/FloatingDataElements';
import GridPattern from './shared/GridPattern';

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
          <GridPattern id="platform-grid" />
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
