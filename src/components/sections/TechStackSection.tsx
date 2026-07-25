import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Cpu, Brain, ShieldCheck } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../ui/tooltip';

export default function TechStackSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const techs = [
    {
      icon: Cpu,
      title: 'IoT Data Collection',
      description: 'Real-time sensors across the city gather data on resource usage and availability',
      color: 'from-yellow-500 to-amber-500',
      details: [
        'Smart meters for electricity, water, and heat',
        'Environmental sensors for air quality',
        'Connected devices in homes and industries',
      ],
    },
    {
      icon: Brain,
      title: 'AI Optimization Engine',
      description: 'Machine learning algorithms predict demand and optimize resource distribution',
      color: 'from-amber-500 to-orange-500',
      details: [
        'Predictive analytics for resource planning',
        'Smart routing for energy distribution',
        'Automated balancing of supply and demand',
      ],
    },
    {
      icon: ShieldCheck,
      title: 'Blockchain Transparency',
      description: 'Decentralized ledger ensures trust and transparency in all transactions',
      color: 'from-blue-500 to-cyan-600',
      details: [
        'Immutable transaction records',
        'Smart contracts for automated agreements',
        'Transparent carbon credit tracking',
      ],
    },
  ];

  return (
    <section ref={ref} className="relative py-24 px-4 bg-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 mb-4">
            How ReGenX Works
          </h2>
          <p className="text-xl text-slate-600">
            Powered by cutting-edge technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {techs.map((tech, index) => (
            <TechCard key={index} {...tech} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TechCard({
  icon: Icon,
  title,
  description,
  color,
  details,
  index,
  isInView,
}: {
  icon: any;
  title: string;
  description: string;
  color: string;
  details: string[];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="group"
    >
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="relative bg-gradient-to-br from-slate-50 to-yellow-50 border border-amber-200 rounded-2xl p-8 hover:border-yellow-400 hover:shadow-xl transition-all cursor-pointer overflow-hidden">
              {/* Gradient hover effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity`}
              />

              {/* Icon */}
              <motion.div
                className={`w-16 h-16 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-6 shadow-md`}
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-2xl text-slate-800 mb-3">{title}</h3>
              <p className="text-slate-600">{description}</p>

              {/* Hover indicator */}
              <motion.div
                className="absolute bottom-4 right-4 text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ x: -10 }}
                whileHover={{ x: 0 }}
              >
                <span className="text-sm">Learn more →</span>
              </motion.div>
            </div>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="max-w-xs">
            <ul className="space-y-2">
              {details.map((detail, i) => (
                <li key={i} className="text-sm flex items-start gap-2">
                  <span className="text-amber-600">•</span>
                  {detail}
                </li>
              ))}
            </ul>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </motion.div>
  );
}