import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, ShoppingCart, Settings, LogOut, LayoutDashboard, Menu, X, Terminal } from 'lucide-react';
import type { ReactNode } from 'react';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';
import FloatingShapes from './shared/FloatingShapes';

type DashboardPage = 'overview' | 'bills' | 'marketplace' | 'settings' | 'command-center';

type DashboardLayoutProps = {
  children: ReactNode;
  currentPage: DashboardPage;
  onNavigate: (page: DashboardPage | string) => void;
  onLogout: () => void;
  userName?: string;
};

const NAV_ITEMS: Array<{ id: DashboardPage; icon: ReactNode; label: string; highlight?: boolean }> = [
  { id: 'command-center', icon: <Terminal          className="w-5 h-5" />, label: '⚡ Command Center', highlight: true },
  { id: 'overview',       icon: <LayoutDashboard  className="w-5 h-5" />, label: 'Overview' },
  { id: 'bills',          icon: <CreditCard        className="w-5 h-5" />, label: 'Bills & Payments' },
  { id: 'marketplace',    icon: <ShoppingCart      className="w-5 h-5" />, label: 'Marketplace' },
  { id: 'settings',       icon: <Settings          className="w-5 h-5" />, label: 'Settings' },
];

export default function DashboardLayout({
  children,
  currentPage,
  onNavigate,
  onLogout,
  userName = 'User',
}: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const avatarChar = userName.trim().charAt(0).toUpperCase() || '?';

  const handleNavigate = (page: DashboardPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-amber-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-lg">
            <img src={logoImage} alt="ReGenX Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent font-semibold text-lg leading-tight">
              ReGenX
            </h2>
            <p className="text-xs text-slate-500">Dashboard</p>
          </div>
        </div>
      </div>

      {/* User */}
      <div className="p-6 border-b border-amber-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-amber-400 flex items-center justify-center text-white font-semibold flex-shrink-0">
            {avatarChar}
          </div>
          <div className="min-w-0">
            <p className="text-slate-800 font-medium truncate">{userName}</p>
            <p className="text-xs text-slate-500">Grid Member</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto" aria-label="Dashboard navigation">
        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={currentPage === item.id}
            onClick={() => handleNavigate(item.id)}
          />
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-amber-200 flex-shrink-0">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onLogout}
          aria-label="Logout"
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </motion.button>
      </div>
    </>
  );

  return (
    /*
     * ROOT FLEX ROW
     * ─────────────
     * The outer div is a horizontal flex container that fills the full viewport.
     * The sidebar and the main-content-column are DIRECT FLEX SIBLINGS.
     * This guarantees the browser handles width allocation — no margin tricks needed.
     *
     *  ┌──────────┬──────────────────────────────────────┐
     *  │          │                                      │
     *  │ SIDEBAR  │   MAIN CONTENT (flex-1 min-w-0)      │
     *  │  w-72    │                                      │
     *  │ sticky   │                                      │
     *  │          │                                      │
     *  └──────────┴──────────────────────────────────────┘
     */
    <div className="flex min-h-screen bg-gradient-to-br from-white via-yellow-50 to-amber-50">
      <FloatingShapes count={8} intensity={0.6} />

      {/* ═══════════════════════════════════════════
          DESKTOP SIDEBAR
          • NOT position:fixed — it is a flex child.
          • w-72 + flex-shrink-0 = always exactly 288 px wide.
          • sticky top-0 h-screen = stays in view while main scrolls.
          • overflow-y-auto = sidebar scrolls independently if needed.
          • hidden md:flex = only on desktop.
         ═══════════════════════════════════════════ */}
      <motion.aside
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="hidden md:flex flex-col w-72 flex-shrink-0 sticky top-0 h-screen overflow-y-auto bg-white/80 backdrop-blur-xl border-r border-amber-200 shadow-xl z-40"
        aria-label="Sidebar"
      >
        {sidebarContent}
      </motion.aside>

      {/* ═══════════════════════════════════════════
          RIGHT COLUMN (mobile topbar + main content)
          • flex-1    = takes ALL space left after the sidebar.
          • min-w-0   = critical: prevents a flex child from
                        overflowing its own allocated space when
                        children have wide content.
          • flex-col  = stacks mobile topbar above main content.
         ═══════════════════════════════════════════ */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Mobile top bar — only visible below md breakpoint */}
        <div className="md:hidden sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-amber-200 shadow-sm flex items-center justify-between px-4 py-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
              <img src={logoImage} alt="ReGenX" className="w-full h-full object-cover" />
            </div>
            <span className="text-lg font-semibold bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
              ReGenX
            </span>
          </div>
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-amber-50 transition-colors"
          >
            <Menu className="w-6 h-6 text-slate-700" />
          </button>
        </div>

        {/* Page content — overflow-y-auto so each page scrolls inside the column */}
        <main id="main-content" className="flex-1 relative z-10 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* ═══════════════════════════════════════════
          MOBILE DRAWER (position:fixed overlay)
          Lives outside the flex row so it can cover the full viewport.
         ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
              aria-hidden="true"
            />
            {/* Drawer panel */}
            <motion.aside
              initial={{ x: -288 }}
              animate={{ x: 0 }}
              exit={{ x: -288 }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="md:hidden fixed left-0 top-0 bottom-0 w-72 bg-white/95 backdrop-blur-xl border-r border-amber-200 shadow-2xl z-[70] flex flex-col"
              aria-label="Mobile navigation"
            >
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors z-10"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────── */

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
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left ${
        active
          ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-lg'
          : 'text-slate-700 hover:bg-yellow-50'
      }`}
    >
      {icon}
      <span>{label}</span>
      {active && (
        <motion.div
          layoutId="nav-active-indicator"
          className="ml-auto w-2 h-2 rounded-full bg-white/80"
        />
      )}
    </motion.button>
  );
}
