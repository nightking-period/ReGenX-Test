import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import FloatingShapes from './shared/FloatingShapes';
import GlowingReGenXLogo from './shared/GlowingReGenXLogo';
import { NeonAmbientSymbols, NeonResourceBar } from './shared/NeonResourceSymbols';

type HomePageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Subtle ambient background */}
      <FloatingShapes count={6} intensity={0.45} />
      <NeonAmbientSymbols />

      {/* Soft radial gradient highlights */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-yellow-200/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-200/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10" style={{ paddingBlock: '3rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Blue ReGenX Logo — glowing & zooming in and out */}
          <GlowingReGenXLogo size={124} />

          {/* Main Title */}
          <motion.h1
            className="text-5xl md:text-7xl font-medium tracking-tight"
            style={{ marginBottom: '1rem' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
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
            className="text-lg md:text-2xl text-slate-600"
            style={{ marginBottom: '2.25rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            Connecting Communities, Regenerating Resources
          </motion.p>

          {/* Unbordered neon glowing & shimmering Water, Energy, Waste, Heat symbols */}
          <NeonResourceBar style={{ marginBottom: '3rem' }} />

          {/* Navigation Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row justify-center items-center max-w-2xl mx-auto"
            style={{ gap: '1.5rem' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.45 }}
              className="w-full sm:w-auto"
            >
              <Button
                onClick={() => onNavigate('platform')}
                className="w-full sm:w-auto text-base font-medium bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white shadow-lg hover:shadow-xl transition-all group"
                style={{
                  height: '52px',
                  paddingInline: '2rem',
                  minWidth: '210px',
                  borderRadius: '14px',
                }}
              >
                Explore Platform
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.45 }}
              className="w-full sm:w-auto"
            >
              <Button
                onClick={() => onNavigate('join')}
                className="w-full sm:w-auto text-base font-medium bg-white border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-50 shadow-lg hover:shadow-xl transition-all group"
                style={{
                  height: '52px',
                  paddingInline: '2rem',
                  minWidth: '210px',
                  borderRadius: '14px',
                }}
              >
                Join the Grid
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Additional Links */}
          <motion.div
            className="flex justify-center items-center"
            style={{ marginTop: '2.5rem', gap: '1.5rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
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
