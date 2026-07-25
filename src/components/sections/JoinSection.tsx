import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Button } from '../ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

type JoinSectionProps = {
  onNavigate: (page: 'join' | 'login' | 'platform') => void;
};

export default function JoinSection({ onNavigate }: JoinSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative py-32 px-4 overflow-hidden bg-gradient-to-br from-yellow-50 via-amber-50 to-white">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <SubtleGrid />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 border border-amber-300 rounded-full mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-amber-700">Join the Movement</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl text-slate-800 mb-6">
            Be Part of the{' '}
            <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
              ReGeneration
            </span>
          </h2>

          <p className="text-xl text-slate-600 mb-12">
            Connect your home or business to the grid and start saving resources, reducing carbon, and earning rewards today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('join')}
              className="px-10 py-7 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white text-lg group shadow-lg hover:shadow-xl transition-all"
            >
              <span className="flex items-center">
                Join the Grid
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>

            <Button
              onClick={() => onNavigate('login')}
              variant="outline"
              className="px-10 py-7 border-2 border-amber-300 text-amber-700 hover:bg-yellow-50 text-lg shadow-sm"
            >
              View Dashboard
            </Button>
          </div>

          {/* Stats preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto"
          >
            <StatPreview value="10K+" label="Active Users" />
            <StatPreview value="156" label="Connected Nodes" />
            <StatPreview value="98%" label="Satisfaction" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SubtleGrid() {
  return (
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="join-grid-light" width="60" height="60" patternUnits="userSpaceOnUse">
          <path
            d="M 60 0 L 0 0 0 60"
            fill="none"
            stroke="rgb(100, 116, 139)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#join-grid-light)" />
    </svg>
  );
}

function StatPreview({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent mb-1">
        {value}
      </div>
      <div className="text-sm text-slate-600">{label}</div>
    </div>
  );
}