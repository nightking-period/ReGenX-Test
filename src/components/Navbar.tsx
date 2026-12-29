import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';

type Page = 'home' | 'login' | 'about' | 'join' | 'platform';

type NavbarProps = {
  onNavigate: (page: Page) => void;
  currentPage?: Page;
};

const NAV_LINKS: Array<{ page: Page; label: string }> = [
  { page: 'home', label: 'Home' },
  { page: 'platform', label: 'Platform' },
  { page: 'about', label: 'About' },
  { page: 'join', label: 'Join' },
];

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-amber-200 shadow-sm"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.button
              onClick={() => handleNavigate('home')}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg"
              aria-label="ReGenX — Go to home"
            >
              <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
                <img src={logoImage} alt="ReGenX Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
                ReGenX
              </span>
            </motion.button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(({ page, label }) => (
                <NavLink
                  key={page}
                  onClick={() => handleNavigate(page)}
                  active={currentPage === page}
                >
                  {label}
                </NavLink>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavigate('login')}
                className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 rounded-lg text-white shadow-md hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                Login
              </motion.button>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-amber-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 text-slate-700"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
              aria-hidden="true"
            />
            {/* Drawer panel */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 right-0 z-[70] bg-white/95 backdrop-blur-xl border-b border-amber-200 shadow-2xl px-4 pt-4 pb-6"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg overflow-hidden">
                    <img src={logoImage} alt="ReGenX" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-lg font-semibold bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
                    ReGenX
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>

              {/* Mobile links */}
              <nav className="space-y-1" aria-label="Mobile navigation">
                {NAV_LINKS.map(({ page, label }) => (
                  <motion.button
                    key={page}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigate(page)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium ${
                      currentPage === page
                        ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-md'
                        : 'text-slate-700 hover:bg-yellow-50'
                    }`}
                    aria-current={currentPage === page ? 'page' : undefined}
                  >
                    {label}
                  </motion.button>
                ))}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNavigate('login')}
                  className="w-full text-left px-4 py-3 rounded-lg bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white font-medium shadow-md mt-2"
                >
                  Login
                </motion.button>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({
  onClick,
  children,
  active,
}: {
  onClick: () => void;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      className={`transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded px-1 py-0.5 ${
        active ? 'text-amber-600 font-medium' : 'text-slate-700 hover:text-yellow-600'
      }`}
      aria-current={active ? 'page' : undefined}
    >
      {children}
    </motion.button>
  );
}