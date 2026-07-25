import { motion } from 'motion/react';
import { Home, CreditCard, ShoppingCart, Settings, LogOut, LayoutDashboard } from 'lucide-react';
import { ReactNode } from 'react';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';

type DashboardPage = 'overview' | 'bills' | 'marketplace' | 'settings';

type DashboardLayoutProps = {
  children: ReactNode;
  currentPage: DashboardPage;
  onNavigate: (page: DashboardPage) => void;
  onLogout: () => void;
  userName?: string;
};

export default function DashboardLayout({
  children,
  currentPage,
  onNavigate,
  onLogout,
  userName = 'User',
}: DashboardLayoutProps) {
  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen flex">
      {/* Floating background shapes */}
      <FloatingShapes />
      
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-72 bg-white/80 backdrop-blur-xl border-r border-amber-200 shadow-xl fixed left-0 top-0 bottom-0 z-40 flex flex-col"
      >
        {/* Logo Header */}
        <div className="p-6 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shadow-lg">
              <img 
                src={logoImage} 
                alt="ReGenX Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
                ReGenX
              </h2>
              <p className="text-xs text-slate-600">Dashboard</p>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-amber-400 flex items-center justify-center text-white">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-slate-800">{userName}</p>
              <p className="text-xs text-slate-600">Grid Member</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <NavItem
            icon={<LayoutDashboard className="w-5 h-5" />}
            label="Overview"
            active={currentPage === 'overview'}
            onClick={() => onNavigate('overview')}
          />
          <NavItem
            icon={<CreditCard className="w-5 h-5" />}
            label="Bills & Payments"
            active={currentPage === 'bills'}
            onClick={() => onNavigate('bills')}
          />
          <NavItem
            icon={<ShoppingCart className="w-5 h-5" />}
            label="Marketplace"
            active={currentPage === 'marketplace'}
            onClick={() => onNavigate('marketplace')}
          />
          <NavItem
            icon={<Settings className="w-5 h-5" />}
            label="Settings"
            active={currentPage === 'settings'}
            onClick={() => onNavigate('settings')}
          />
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-amber-200">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </motion.button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 relative z-10">
        {children}
      </main>
    </div>
  );
}

function NavItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
        active
          ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-lg'
          : 'text-slate-700 hover:bg-yellow-50'
      }`}
    >
      {icon}
      <span>{label}</span>
    </motion.button>
  );
}

function FloatingShapes() {
  const shapes = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 20 + Math.random() * 10,
    size: 40 + Math.random() * 80,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full bg-gradient-to-br from-yellow-400/8 to-blue-400/8"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.1, 1],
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
