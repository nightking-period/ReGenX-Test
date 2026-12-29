import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Toaster } from 'sonner';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import AboutPage from './components/AboutPage';
import JoinPage from './components/JoinPage';
import PlatformPage from './components/PlatformPage';
import LoadingScreen from './components/LoadingScreen';
import FloatingButtons from './components/FloatingButtons';
import DashboardLayout from './components/DashboardLayout';
import DashboardOverview from './components/DashboardOverview';
import BillsPage from './components/BillsPage';
import MarketplacePage from './components/MarketplacePage';
import SettingsPage from './components/SettingsPage';
import ErrorBoundary from './components/ErrorBoundary';
import { onAuthStateChange, signOut as firebaseSignOut } from './lib/auth';
import { useSocket } from './hooks/useSocket';

// Lazy load Command Center — keeps initial bundle lean
const CommandCenter = lazy(() => import('./components/command-center/CommandCenter'));

type Page = 'home' | 'login' | 'about' | 'join' | 'platform' | 'dashboard';
type DashboardPage = 'overview' | 'bills' | 'marketplace' | 'settings' | 'command-center';

/** Dark-mode spinner shown while Command Center chunk downloads */
function CommandCenterFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="text-center">
        <div className="w-14 h-14 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-emerald-400 font-mono text-sm tracking-wider">INITIALISING COMMAND CENTER...</p>
      </div>
    </div>
  );
}

/** Dark-mode error UI shown when Command Center crashes */
function CommandCenterError({ error }: { error?: Error }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="bg-gray-900 border border-red-500/30 rounded-2xl p-8 max-w-lg w-full mx-4 text-center">
        <div className="w-14 h-14 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-red-400 text-2xl">⚠</span>
        </div>
        <h2 className="text-white text-xl font-bold mb-2">Command Center Error</h2>
        <p className="text-gray-400 text-sm mb-4">
          A component failed to render. This is likely a store or WebSocket initialisation issue.
        </p>
        {error && (
          <pre className="text-xs text-red-400 bg-gray-950 rounded p-3 text-left overflow-auto mb-4 max-h-32">
            {error.message}
          </pre>
        )}
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          Reload App
        </button>
      </div>
    </div>
  );
}

// Inner component so useSocket is called inside the React tree (after mount)
function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [dashboardPage, setDashboardPage] = useState<DashboardPage>('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('User');

  // Initialize real-time backend connection (singleton — safe to call multiple times)
  useSocket();

  // Use a ref to access the current page inside the auth callback
  const currentPageRef = useRef<Page>(currentPage);
  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    const unsubscribe = onAuthStateChange((user) => {
      if (user) {
        setIsLoggedIn(true);
        setUserName(user.displayName || user.email?.split('@')[0] || 'User');
        const page = currentPageRef.current;
        if (page === 'login' || page === 'join') {
          setCurrentPage('dashboard');
        }
      } else {
        setIsLoggedIn(false);
        setUserName('User');
      }
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <LoadingScreen />
      </>
    );
  }

  const handleLogin = (name: string) => {
    setIsLoggedIn(true);
    setUserName(name);
    setCurrentPage('dashboard');
  };

  const handleLogout = async () => {
    await firebaseSignOut();
    setIsLoggedIn(false);
    setCurrentPage('home');
    setDashboardPage('overview');
  };

  if (currentPage === 'dashboard' && isLoggedIn) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <DashboardLayout
          currentPage={dashboardPage}
          onNavigate={setDashboardPage}
          onLogout={handleLogout}
          userName={userName}
        >
          {dashboardPage === 'overview' && <DashboardOverview userName={userName} />}
          {dashboardPage === 'bills' && <BillsPage />}
          {dashboardPage === 'marketplace' && <MarketplacePage />}
          {dashboardPage === 'settings' && <SettingsPage />}
          {dashboardPage === 'command-center' && (
            <ErrorBoundary
              key="command-center"
              fallbackMessage="Command Center failed to load. Check the browser console for details."
            >
              <Suspense fallback={<CommandCenterFallback />}>
                <CommandCenter />
              </Suspense>
            </ErrorBoundary>
          )}
        </DashboardLayout>
      </>
    );
  }

  return (
    <>
      <Toaster position="top-right" richColors />
      <div className="relative" id="main-content">
        {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'platform' && <PlatformPage onNavigate={setCurrentPage} />}
        {currentPage === 'login' && <LoginPage onNavigate={setCurrentPage} onLogin={handleLogin} />}
        {currentPage === 'about' && <AboutPage onNavigate={setCurrentPage} />}
        {currentPage === 'join' && <JoinPage onNavigate={setCurrentPage} />}
        {currentPage !== 'home' && <FloatingButtons onNavigate={setCurrentPage} />}
      </div>
    </>
  );
}

export default function App() {
  return <AppContent />;
}
