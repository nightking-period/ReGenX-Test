import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import Navbar from './Navbar';
import Footer from './sections/Footer';
import { Droplet, Zap, Flame, Trash2, CheckCircle2, AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';
import { signUp } from '../lib/auth';
import type { ResourceType } from '../src/constants/resources';

type JoinPageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function JoinPage({ onNavigate }: JoinPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    organization: '',
    resourceType: 'water' as ResourceType,
    additionalInfo: '',
  });

  // Calculate password strength (0 to 4)
  const getPasswordStrength = (pass: string) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score;
  };

  const strength = getPasswordStrength(formData.password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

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
        <Navbar onNavigate={onNavigate} currentPage="join" />
        <SuccessMessage onNavigate={onNavigate} />
        <Footer onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen">
      <Navbar onNavigate={onNavigate} currentPage="join" />

      <div className="pt-24 pb-16 px-4">
        <NetworkBackground />

        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-3">
              Connect. Contribute.{' '}
              <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
                ReGenerate.
              </span>
            </h1>
            <p className="text-slate-600 text-lg">
              Join thousands of homes and businesses creating Hyderabad's first resource-sharing network.
            </p>
          </motion.div>

          {/* Resource Type Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <label className="text-sm font-medium text-slate-700 block mb-3 text-center">
              Select Primary Resource Type
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/90 backdrop-blur-xl border border-amber-200 rounded-2xl p-8 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-slate-700 font-medium">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-slate-700 font-medium">Email Address *</Label>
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
                  <Label htmlFor="password" className="text-slate-700 font-medium">Password *</Label>
                  <div className="relative mt-1.5">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500 pr-10"
                      placeholder="Min. 6 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {/* Password strength meter */}
                  {formData.password.length > 0 && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden flex gap-1">
                        <div className={`h-full flex-1 transition-all ${strength >= 1 ? (strength === 1 ? 'bg-red-500' : strength === 2 ? 'bg-amber-500' : 'bg-emerald-500') : 'bg-transparent'}`} />
                        <div className={`h-full flex-1 transition-all ${strength >= 2 ? (strength === 2 ? 'bg-amber-500' : 'bg-emerald-500') : 'bg-transparent'}`} />
                        <div className={`h-full flex-1 transition-all ${strength >= 3 ? 'bg-emerald-500' : 'bg-transparent'}`} />
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium capitalize">
                        {strength <= 1 ? 'Weak' : strength === 2 ? 'Medium' : 'Strong'}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="confirmPassword" className="text-slate-700 font-medium">Confirm Password *</Label>
                  <div className="relative mt-1.5">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500 pr-10"
                      placeholder="Re-enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="organization" className="text-slate-700 font-medium">Organization / Building Name</Label>
                <Input
                  id="organization"
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                  placeholder="e.g. Sunrise Towers or Individual Residence"
                />
              </div>

              <div>
                <Label htmlFor="additionalInfo" className="text-slate-700 font-medium">Additional Information (Optional)</Label>
                <Textarea
                  id="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                  className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500 min-h-20 text-xs"
                  placeholder="Share details about your solar capacity, rainwater storage, or questions..."
                  maxLength={500}
                />
                <p className="text-[10px] text-slate-400 text-right mt-1">{formData.additionalInfo.length}/500</p>
              </div>

              {/* Error message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button
                type="submit"
                disabled={loading}
                className="w-full py-6 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Creating Your Account...
                  </span>
                ) : (
                  'Join the Grid'
                )}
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
  icon: React.FC<{ className?: string }>;
  label: string;
  color: string;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`p-5 rounded-2xl border-2 transition-all text-center ${
        isSelected
          ? 'border-amber-500 bg-amber-50/80 shadow-md ring-2 ring-amber-500/20'
          : 'border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/20'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-2 shadow-sm text-white`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <p className="text-slate-800 text-sm font-semibold">{label}</p>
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
      <h3 className="text-slate-800 font-semibold mb-1">{title}</h3>
      <p className="text-slate-600 text-sm">{description}</p>
    </div>
  );
}

function SuccessMessage({ onNavigate }: { onNavigate: (page: 'login') => void }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-lg bg-white border border-amber-200 rounded-3xl p-8 shadow-2xl"
      >
        <motion.div
          className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg text-white"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <CheckCircle2 className="w-10 h-10" />
        </motion.div>

        <h2 className="text-3xl font-bold text-slate-800 mb-3">
          Welcome to ReGenX!
        </h2>
        <p className="text-slate-600 text-sm mb-6">
          Your account has been created successfully. You can now log in to access your resource dashboard.
        </p>

        <Button
          onClick={() => onNavigate('login')}
          className="w-full py-5 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white font-semibold shadow-lg"
        >
          Proceed to Login
        </Button>
      </motion.div>
    </div>
  );
}

function NetworkBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none opacity-[0.05] overflow-hidden" aria-hidden="true">
      <svg className="w-full h-full">
        {Array.from({ length: 20 }).map((_, i) => (
          <circle key={i} cx={`${(i * 37) % 100}%`} cy={`${(i * 53) % 100}%`} r="3" fill="#f59e0b" />
        ))}
      </svg>
    </div>
  );
}