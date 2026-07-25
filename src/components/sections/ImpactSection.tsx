import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ImpactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    {
      label: 'Energy Reused',
      value: 2847500,
      unit: 'kWh',
      color: 'from-amber-500 to-orange-500',
    },
    {
      label: 'Water Saved',
      value: 15680000,
      unit: 'Liters',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'CO₂ Reduced',
      value: 1240000,
      unit: 'kg',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Cost Savings',
      value: 3450,
      unit: '₹/Month',
      color: 'from-violet-500 to-purple-500',
    },
  ];

  return (
    <section ref={ref} className="relative py-24 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 mb-4">
            ReGenX Impact So Far
          </h2>
          <p className="text-xl text-slate-600">
            Real results from our connected grid
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <ImpactCard key={index} {...stat} index={index} isInView={isInView} />
          ))}
        </div>

        {/* Performance Chart */}
        <PerformanceChart isInView={isInView} />
      </div>
    </section>
  );
}

function ImpactCard({
  label,
  value,
  unit,
  color,
  index,
  isInView,
}: {
  label: string;
  value: number;
  unit: string;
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
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative"
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center hover:border-blue-300 hover:shadow-lg transition-all">
        <div className={`text-4xl md:text-5xl bg-gradient-to-r ${color} bg-clip-text text-transparent mb-2`}>
          {formatValue(displayValue)}
        </div>
        <div className="text-sm text-slate-600 mb-1">{unit}</div>
        <div className="text-lg text-slate-800">{label}</div>

        {/* Progress bar */}
        <motion.div
          className="mt-4 h-1 bg-slate-200 rounded-full overflow-hidden"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
        >
          <div className={`h-full bg-gradient-to-r ${color} rounded-full`} />
        </motion.div>
      </div>
    </motion.div>
  );
}

function PerformanceChart({ isInView }: { isInView: boolean }) {
  const data = [
    { month: 'Jan', savings: 1200 },
    { month: 'Feb', savings: 1800 },
    { month: 'Mar', savings: 2100 },
    { month: 'Apr', savings: 2400 },
    { month: 'May', savings: 2850 },
    { month: 'Jun', savings: 3450 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg"
    >
      <h3 className="text-2xl text-slate-800 mb-6">Monthly Cost Savings Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis dataKey="month" stroke="#64748B" />
          <YAxis stroke="#64748B" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              color: '#1E293B',
            }}
          />
          <Line
            type="monotone"
            dataKey="savings"
            stroke="url(#colorGradient)"
            strokeWidth={3}
            dot={{ fill: '#3B82F6', r: 5 }}
            activeDot={{ r: 7 }}
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
