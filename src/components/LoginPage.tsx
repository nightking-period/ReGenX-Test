import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { signIn } from '../src/lib/auth';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';

type LoginPageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
  onLogin?: (userName: string) => void;
};

export default function LoginPage({ onNavigate, onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Check sign in
      const { user, error: authError } = await signIn(email, password);

      if (authError) {
        setError(authError.message || 'Invalid email or password');
        setLoading(false);
        return;
      }

      if (user) {
        // Get user's display name from metadata
        const userName = user.displayName || user.email?.split('@')[0] || 'User';

        // Trigger login callback to redirect to dashboard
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

  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Subtle background elements */}
      <FloatingShapes />

      {/* Back button */}
      <motion.button
        onClick={() => onNavigate('home')}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-amber-200 rounded-lg text-slate-700 hover:text-amber-600 hover:border-amber-400 transition-colors shadow-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </motion.button>

      <div className="w-full max-w-md px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-xl border border-amber-200 rounded-2xl shadow-xl p-8"
        >
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-xl overflow-hidden flex items-center justify-center shadow-lg">
              <img
                src={logoImage}
                alt="ReGenX Logo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h2 className="text-3xl text-center mb-2 bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <p className="text-center text-slate-600 mb-8">
            Login to access your ReGenX dashboard
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <Label htmlFor="email" className="text-slate-700">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-slate-700">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="mt-1.5 bg-white border-amber-300 text-slate-800 focus:border-yellow-500 focus:ring-yellow-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <label htmlFor="remember" className="text-sm text-slate-600">
                  Remember me
                </label>
              </div>
              <button type="button" className="text-sm text-amber-600 hover:text-amber-700">
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              className="w-full py-6 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white shadow-lg hover:shadow-xl transition-all"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>

          {error && (
            <div className="mt-4 text-center text-sm text-red-500 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              Don't have an account?{' '}
              <button
                onClick={() => onNavigate('join')}
                className="text-amber-600 hover:text-amber-700"
              >
                Join the Grid
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FloatingShapes() {
  const shapes = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 15 + Math.random() * 15,
    size: 30 + Math.random() * 80,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full bg-gradient-to-br from-yellow-400/10 to-amber-400/10"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}