import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { Droplet, Zap, Flame, Trash2 } from 'lucide-react';

export default function StatisticsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    {
      icon: Droplet,
      label: 'Water Wasted Daily',
      value: 58000000,
      suffix: 'L',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Zap,
      label: 'Rooftop Energy Unused',
      value: 22,
      suffix: '%',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: Flame,
      label: 'Heat Lost Daily',
      value: 45000,
      suffix: 'kWh',
      color: 'from-rose-500 to-pink-600',
    },
    {
      icon: Trash2,
      label: 'Waste Dumped Daily',
      value: 900,
      suffix: 'tons',
      color: 'from-emerald-500 to-teal-600',
    },
  ];

  return (
    <section ref={ref} className="relative py-24 px-4 bg-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 mb-4">
            Cities Waste What They Create
          </h2>
          <p className="text-xl text-slate-600">
            Every day, urban areas lose valuable resources
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  color,
  index,
  isInView,
}: {
  icon: any;
  label: string;
  value: number;
  suffix: string;
  color: string;
  index: number;
  isInView: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  const formatValue = (val: number) => {
    if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
    if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
    return val.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="relative group"
    >
      <div className="relative bg-slate-50 border border-slate-200 rounded-2xl p-6 overflow-hidden hover:border-slate-300 hover:shadow-lg transition-all">
        {/* Gradient background on hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
        />

        {/* Icon */}
        <div className="relative mb-4">
          <motion.div
            className={`w-16 h-16 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}
            whileHover={{ rotate: 5, scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <Icon className="w-8 h-8 text-white" />
          </motion.div>
        </div>

        {/* Value */}
        <div className="relative">
          <div className={`text-4xl bg-gradient-to-r ${color} bg-clip-text text-transparent mb-2`}>
            {formatValue(displayValue)}
            {suffix}
          </div>
          <p className="text-slate-600">{label}</p>
        </div>

        {/* Decorative circle */}
        <svg className="absolute -right-8 -bottom-8 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity">
          <circle
            cx="64"
            cy="64"
            r="50"
            fill="none"
            stroke="currentColor"
            className="text-slate-400"
            strokeWidth="8"
          />
        </svg>
      </div>
    </motion.div>
  );
}
