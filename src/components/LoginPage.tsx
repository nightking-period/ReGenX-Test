import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import {
  ArrowLeft,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  KeyRound,
  Mail,
  Lock,
  X,
} from 'lucide-react';
import { signIn, resetPassword } from '../lib/auth';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';
import FloatingShapes from './shared/FloatingShapes';
import { toast } from 'sonner';

type LoginPageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
  onLogin?: (userName: string) => void;
};

export default function LoginPage({ onNavigate, onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Forgot password flow
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);

  const emailInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { user, error: authError } = await signIn(email, password);

      if (authError) {
        setError(authError.message || 'Invalid email or password');
        setLoading(false);
        setTimeout(() => emailInputRef.current?.focus(), 100);
        return;
      }

      if (user) {
        const userName = user.displayName || user.email?.split('@')[0] || 'User';
        toast.success(`Welcome back, ${userName}!`);
        if (onLogin) {
          onLogin(userName);
        }
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An unexpected error occurred. Please try again.');
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) {
      toast.error('Please enter your email address');
      return;
    }
    setResetLoading(true);
    try {
      const { error: resetErr } = await resetPassword(resetEmail);
      if (resetErr) {
        toast.error('Reset Failed', { description: resetErr.message });
      } else {
        toast.success('Password reset email sent!', {
          description: 'Check your inbox for further instructions.',
        });
        setShowResetModal(false);
        setResetEmail('');
      }
    } catch (err) {
      toast.error('Error sending reset email');
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div
      className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ paddingBlock: '4.5rem', paddingInline: '1rem' }}
    >
      {/* Shared animated background */}
      <FloatingShapes count={8} intensity={0.6} />

      {/* Soft page-matched ambient glows */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '15%',
          left: '20%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(254, 240, 138, 0.35) 0%, transparent 70%)',
          filter: 'blur(24px)',
        }}
      />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '15%',
          right: '20%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(191, 219, 254, 0.35) 0%, transparent 70%)',
          filter: 'blur(24px)',
        }}
      />

      {/* Back button */}
      <motion.button
        onClick={() => onNavigate('home')}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl text-slate-700 hover:text-amber-600 hover:border-amber-400 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Back to home"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Back</span>
      </motion.button>

      <div className="w-full max-w-md relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="bg-white/90 backdrop-blur-xl border border-amber-200"
          style={{
            borderRadius: '24px',
            padding: '2.25rem',
            boxShadow:
              '0 20px 50px rgba(245, 158, 11, 0.12), 0 8px 24px rgba(15, 23, 42, 0.06)',
          }}
        >
          {/* Glowing Blue ReGenX Logo */}
          <div className="flex justify-center" style={{ marginBottom: '1.25rem' }}>
            <div className="relative inline-flex items-center justify-center">
              <div
                className="absolute rounded-2xl pointer-events-none"
                style={{
                  inset: -8,
                  background:
                    'radial-gradient(circle, rgba(250, 204, 21, 0.35) 0%, rgba(59, 130, 246, 0.25) 65%, transparent 80%)',
                  filter: 'blur(10px)',
                }}
              />
              <motion.div
                className="relative overflow-hidden shadow-lg"
                style={{ width: 68, height: 68, borderRadius: '18px' }}
                animate={{ scale: [0.97, 1.05, 0.97] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src={logoImage}
                  alt="ReGenX Logo"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* Header */}
          <div className="text-center" style={{ marginBottom: '1.75rem' }}>
            <h2
              className="text-3xl font-bold bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent"
              style={{ marginBottom: '0.4rem' }}
            >
              Welcome Back
            </h2>
            <p className="text-slate-600 text-sm">
              Sign in to access your ReGenX smart grid dashboard
            </p>
          </div>

          {/* Form with guaranteed even spacing */}
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            <div>
              <Label htmlFor="email" className="text-slate-700 font-medium text-sm">
                Email Address
              </Label>
              <div className="relative" style={{ marginTop: '0.45rem' }}>
                <Mail
                  className="w-4 h-4 text-slate-400 pointer-events-none"
                  style={{
                    position: 'absolute',
                    left: '0.875rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                />
                <Input
                  id="email"
                  type="email"
                  ref={emailInputRef}
                  placeholder="you@example.com"
                  required
                  className="bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                  style={{
                    height: '44px',
                    paddingLeft: '2.5rem',
                    borderRadius: '12px',
                  }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-slate-700 font-medium text-sm">
                Password
              </Label>
              <div className="relative" style={{ marginTop: '0.45rem' }}>
                <Lock
                  className="w-4 h-4 text-slate-400 pointer-events-none"
                  style={{
                    position: 'absolute',
                    left: '0.875rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                  className="bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                  style={{
                    height: '44px',
                    paddingLeft: '2.5rem',
                    paddingRight: '2.5rem',
                    borderRadius: '12px',
                  }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                  style={{
                    position: 'absolute',
                    right: '0.875rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between" style={{ paddingBlock: '0.15rem' }}>
              <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <label htmlFor="remember" className="text-xs text-slate-600 cursor-pointer">
                  Remember me
                </label>
              </div>
              <button
                type="button"
                onClick={() => {
                  setResetEmail(email);
                  setShowResetModal(true);
                }}
                className="text-xs text-amber-600 hover:text-amber-700 font-medium hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {/* Error Message ABOVE Submit Button */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
              style={{
                height: '46px',
                borderRadius: '12px',
                marginTop: '0.25rem',
              }}
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing In...
                </span>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          {/* Footer Divider */}
          <div
            className="text-center"
            style={{
              marginTop: '1.5rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid #fef3c7',
            }}
          >
            <p className="text-xs text-slate-600">
              Don&apos;t have an account?{' '}
              <button
                onClick={() => onNavigate('join')}
                className="text-amber-600 hover:text-amber-700 font-semibold hover:underline"
              >
                Join the Grid
              </button>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showResetModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResetModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-sm bg-white rounded-2xl p-6 shadow-2xl border border-amber-200"
            >
              <div className="flex items-center justify-between" style={{ marginBottom: '0.85rem' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Reset Password</h3>
                </div>
                <button
                  onClick={() => setShowResetModal(false)}
                  className="text-slate-400 hover:text-slate-600"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600" style={{ marginBottom: '1.1rem' }}>
                Enter your email address and we&apos;ll send you a link to reset your password.
              </p>
              <form
                onSubmit={handleResetPassword}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                <div>
                  <Label htmlFor="reset-email" className="text-xs text-slate-700 font-medium">
                    Email Address
                  </Label>
                  <Input
                    id="reset-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="bg-white border-amber-300"
                    style={{
                      marginTop: '0.4rem',
                      height: '40px',
                      borderRadius: '10px',
                      fontSize: '0.8rem',
                    }}
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowResetModal(false)}
                    className="flex-1 text-xs"
                    style={{ height: '38px', borderRadius: '10px' }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={resetLoading}
                    className="flex-1 text-xs bg-gradient-to-r from-yellow-500 to-amber-500 text-white"
                    style={{ height: '38px', borderRadius: '10px' }}
                  >
                    {resetLoading ? (
                      <Loader2 className="w-3 h-3 animate-spin mx-auto" />
                    ) : (
                      'Send Reset Link'
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
