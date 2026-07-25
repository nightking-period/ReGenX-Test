import { motion } from 'motion/react';
import { Droplet, Zap, Flame, Recycle, TrendingUp, TrendingDown, Award, Info } from 'lucide-react';
import { Card } from './ui/card';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type DashboardOverviewProps = {
  userName?: string;
};

export default function DashboardOverview({ userName = 'User' }: DashboardOverviewProps) {
  // Mock data for demonstration
  const resourceData = {
    water: {
      current: 450,
      unit: 'L',
      trend: 'up',
      change: 12,
      color: 'from-blue-400 to-blue-600',
      icon: Droplet,
    },
    electricity: {
      current: 280,
      unit: 'kWh',
      trend: 'down',
      change: 8,
      color: 'from-yellow-400 to-amber-500',
      icon: Zap,
    },
    heat: {
      current: 150,
      unit: 'kWh',
      trend: 'up',
      change: 5,
      color: 'from-orange-400 to-red-500',
      icon: Flame,
    },
    waste: {
      current: 85,
      unit: 'kg',
      trend: 'down',
      change: 15,
      color: 'from-green-400 to-emerald-600',
      icon: Recycle,
    },
  };

  const chartData = [
    { month: 'Jan', value: 420 },
    { month: 'Feb', value: 380 },
    { month: 'Mar', value: 450 },
    { month: 'Apr', value: 400 },
    { month: 'May', value: 470 },
    { month: 'Jun', value: 450 },
  ];

  const regenCredits = 2450;

  return (
    <div className="p-8 space-y-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl text-slate-800 mb-2">
          Welcome back, <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">{userName}</span>!
        </h1>
        <p className="text-slate-600">Here's your resource overview for today</p>
      </motion.div>

      {/* ReGenCredits Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        <Card className="bg-gradient-to-r from-yellow-500 via-amber-500 to-amber-600 border-0 text-white p-8 relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <Award className="w-8 h-8" />
                </motion.div>
                <div>
                  <p className="text-sm opacity-90">Total ReGenCredits</p>
                  <h2 className="text-4xl">{regenCredits.toLocaleString()}</h2>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Redeemable</p>
                <p className="text-2xl">{(regenCredits * 0.8).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <div className="flex-1 bg-white/20 rounded-lg p-3">
                <p className="text-xs opacity-90">This Month</p>
                <p className="text-xl">+385</p>
              </div>
              <div className="flex-1 bg-white/20 rounded-lg p-3">
                <p className="text-xs opacity-90">Last Transaction</p>
                <p className="text-xl">+45</p>
              </div>
            </div>
          </div>
          
          {/* Glow effect */}
          <motion.div
            className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </Card>
      </motion.div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(resourceData).map(([key, data], index) => (
          <ResourceCard
            key={key}
            title={key.charAt(0).toUpperCase() + key.slice(1)}
            value={data.current}
            unit={data.unit}
            trend={data.trend as 'up' | 'down'}
            change={data.change}
            color={data.color}
            icon={data.icon}
            delay={0.2 + index * 0.1}
          />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Water Usage Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <h3 className="text-slate-800 mb-4">Water Usage Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="waterGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f59e0b20" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid #fbbf24',
                    borderRadius: '8px',
                  }}
                />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#waterGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Electricity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
            <h3 className="text-slate-800 mb-4">Electricity Generated vs Used</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f59e0b20" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid #fbbf24',
                    borderRadius: '8px',
                  }}
                />
                <Line type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6">
          <h3 className="text-slate-800 mb-4">Quick Stats</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg border border-amber-200">
              <p className="text-sm text-slate-600">Total Savings</p>
              <p className="text-2xl text-slate-800">₹12,450</p>
              <p className="text-xs text-green-600 mt-1">+18% this month</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
              <p className="text-sm text-slate-600">Resources Shared</p>
              <p className="text-2xl text-slate-800">1,247 kWh</p>
              <p className="text-xs text-blue-600 mt-1">Across 15 buildings</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <p className="text-sm text-slate-600">CO₂ Reduced</p>
              <p className="text-2xl text-slate-800">384 kg</p>
              <p className="text-xs text-green-600 mt-1">Equivalent to 19 trees</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

function ResourceCard({
  title,
  value,
  unit,
  trend,
  change,
  color,
  icon: Icon,
  delay,
}: {
  title: string;
  value: number;
  unit: string;
  trend: 'up' | 'down';
  change: number;
  color: string;
  icon: any;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.05, y: -5 }}
    >
      <Card className="bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl p-6 hover:shadow-2xl transition-all relative overflow-hidden">
        {/* Background Icon */}
        <div className="absolute top-0 right-0 opacity-5">
          <Icon className="w-32 h-32" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center text-white shadow-lg`}>
              <Icon className="w-6 h-6" />
            </div>
            {trend === 'up' ? (
              <TrendingUp className="w-5 h-5 text-red-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-green-500" />
            )}
          </div>
          
          <p className="text-sm text-slate-600 mb-1">{title}</p>
          <p className="text-3xl text-slate-800">
            {value}
            <span className="text-lg text-slate-600 ml-1">{unit}</span>
          </p>
          
          <div className="mt-3 flex items-center gap-1">
            <span className={`text-sm ${trend === 'up' ? 'text-red-600' : 'text-green-600'}`}>
              {trend === 'up' ? '+' : '-'}{change}%
            </span>
            <span className="text-xs text-slate-500">vs last month</span>
          </div>

          {/* Mini sparkline placeholder */}
          <div className="mt-3 h-8 flex items-end gap-1">
            {[40, 55, 35, 70, 50, 65, 45].map((height, i) => (
              <div
                key={i}
                className={`flex-1 bg-gradient-to-t ${color} rounded-sm opacity-30`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}