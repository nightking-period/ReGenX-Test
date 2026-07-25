import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import Navbar from './Navbar';
import Footer from './sections/Footer';
import { Droplet, Zap, Flame, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { signUp } from '../src/lib/auth';


type JoinPageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function JoinPage({ onNavigate }: JoinPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    organization: '',
    resourceType: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      // Create user with Supabase Auth
      const { user, error: signUpError } = await signUp({
        email: formData.email,
        password: formData.password,
        fullName: formData.name,
      });

      if (signUpError) {
        setError(signUpError.message || 'Signup failed. Please try again.');
        setLoading(false);
        return;
      }

      if (user) {
        // Removed Supabase demo seed.

        setSubmitted(true);
        setLoading(false);
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError('An unexpected error occurred. Please try again.');
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen">
        <Navbar onNavigate={onNavigate} />
        <SuccessMessage onNavigate={onNavigate} />
        <Footer onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen">
      <Navbar onNavigate={onNavigate} />

      <div className="pt-24 pb-16 px-4">
        <NetworkBackground />

        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl text-slate-800 mb-4">
              Connect. Contribute.{' '}
              <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
                ReGenerate.
              </span>
            </h1>
            <p className="text-xl text-slate-600">
              Join thousands of homes and businesses creating Hyderabad's first resource-sharing network.
            </p>
          </motion.div>

          {/* Resource Type Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            <ResourceTypeCard
              icon={Droplet}
              label="Water"
              color="from-blue-500 to-cyan-500"
              isSelected={formData.resourceType === 'water'}
              onClick={() => setFormData({ ...formData, resourceType: 'water' })}
            />
            <ResourceTypeCard
              icon={Zap}
              label="Electricity"
              color="from-yellow-500 to-orange-500"
              isSelected={formData.resourceType === 'electricity'}
              onClick={() => setFormData({ ...formData, resourceType: 'electricity' })}
            />
            <ResourceTypeCard
              icon={Flame}
              label="Heat"
              color="from-orange-500 to-red-500"
              isSelected={formData.resourceType === 'heat'}
              onClick={() => setFormData({ ...formData, resourceType: 'heat' })}
            />
            <ResourceTypeCard
              icon={Trash2}
              label="Waste"
              color="from-green-500 to-emerald-500"
              isSelected={formData.resourceType === 'waste'}
              onClick={() => setFormData({ ...formData, resourceType: 'waste' })}
            />
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-slate-700">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-slate-700">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="password" className="text-slate-700">Password *</Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                    placeholder="Enter your password"
                  />
                </div>

                <div>
                  <Label htmlFor="confirmPassword" className="text-slate-700">Confirm Password *</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                    placeholder="Re-enter your password"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="organization" className="text-slate-700">Organization / Building Name</Label>
                <Input
                  id="organization"
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                  placeholder="Company or residential complex"
                />
              </div>

              <div>
                <Label htmlFor="resource-select" className="text-slate-700">Resource Type *</Label>
                <Select
                  value={formData.resourceType}
                  onValueChange={(value) => setFormData({ ...formData, resourceType: value })}
                  required
                >
                  <SelectTrigger className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500">
                    <SelectValue placeholder="Select resource type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="water">💧 Water</SelectItem>
                    <SelectItem value="electricity">⚡ Electricity</SelectItem>
                    <SelectItem value="heat">🔥 Heat</SelectItem>
                    <SelectItem value="waste">🗑️ Waste</SelectItem>
                    <SelectItem value="all">All Resources</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message" className="text-slate-700">Additional Information</Label>
                <Textarea
                  id="message"
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500 min-h-24"
                  placeholder="Tell us about your resource usage or any questions..."
                />
              </div>

              {error && (
                <div className="text-red-500 text-sm mb-4">
                  <AlertCircle className="inline-block mr-2" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full py-6 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white text-lg shadow-lg hover:shadow-xl transition-all"
                disabled={loading}
              >
                <span className="relative z-10">Join the Grid</span>
              </Button>
            </form>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          >
            <BenefitCard
              title="Save Money"
              description="Reduce utility costs by up to 40%"
              gradient="from-green-500 to-emerald-500"
            />
            <BenefitCard
              title="Reduce Carbon"
              description="Lower your environmental footprint"
              gradient="from-blue-500 to-cyan-500"
            />
            <BenefitCard
              title="Earn Rewards"
              description="Get credits for sharing resources"
              gradient="from-orange-500 to-pink-500"
            />
          </motion.div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function ResourceTypeCard({
  icon: Icon,
  label,
  color,
  isSelected,
  onClick,
}: {
  icon: any;
  label: string;
  color: string;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`p-6 rounded-2xl border-2 transition-all ${isSelected
          ? 'border-amber-500 bg-yellow-50'
          : 'border-slate-200 bg-white hover:border-amber-300'
        }`}
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-3 shadow-sm`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-slate-800">{label}</p>
    </motion.button>
  );
}

function BenefitCard({
  title,
  description,
  gradient,
}: {
  title: string;
  description: string;
  gradient: string;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:border-amber-300 hover:shadow-lg transition-all">
      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${gradient} flex items-center justify-center mx-auto mb-4 shadow-sm`}>
        <CheckCircle2 className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm">{description}</p>
    </div>
  );
}

function SuccessMessage({ onNavigate }: { onNavigate: (page: 'home') => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl"
      >
        <motion.div
          className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <CheckCircle2 className="w-12 h-12 text-white" />
        </motion.div>

        <h2 className="text-4xl md:text-5xl text-slate-800 mb-4">
          Welcome to the Grid!
        </h2>
        <p className="text-xl text-slate-600 mb-8">
          You're now powering the future. Our team will reach out to you within 24 hours to complete your setup.
        </p>

        <Button
          onClick={() => onNavigate('home')}
          className="px-8 py-6 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 shadow-lg"
        >
          Return to Home
        </Button>
      </motion.div>
    </div>
  );
}

function NetworkBackground() {
  const nodes = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none opacity-[0.08] overflow-hidden">
      <svg className="w-full h-full">
        {nodes.map((node, i) => (
          <motion.circle
            key={node.id}
            cx={`${node.x}%`}
            cy={`${node.y}%`}
            r="2"
            fill="rgb(59, 130, 246)"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}

        {nodes.slice(0, 15).map((node, i) => {
          const target = nodes[Math.floor(Math.random() * nodes.length)];
          return (
            <motion.line
              key={`line-${i}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${target.x}%`}
              y2={`${target.y}%`}
              stroke="rgb(99, 102, 241)"
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}