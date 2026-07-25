import { motion } from 'motion/react';
import { Menu } from 'lucide-react';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';

type NavbarProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function Navbar({ onNavigate }: NavbarProps) {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-amber-200 shadow-sm"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => onNavigate('home')}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
              <img 
                src={logoImage} 
                alt="ReGenX Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
              ReGenX
            </span>
          </motion.button>

          <div className="hidden md:flex items-center gap-8">
            <NavLink onClick={() => onNavigate('home')}>Home</NavLink>
            <NavLink onClick={() => onNavigate('platform')}>Platform</NavLink>
            <NavLink onClick={() => onNavigate('about')}>About</NavLink>
            <NavLink onClick={() => onNavigate('join')}>Join</NavLink>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('login')}
              className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 rounded-lg text-white shadow-md hover:shadow-lg transition-all"
            >
              Login
            </motion.button>
          </div>

          <button className="md:hidden text-slate-700">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      className="text-slate-700 hover:text-yellow-600 transition-colors"
    >
      {children}
    </motion.button>
  );
}