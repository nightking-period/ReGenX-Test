import { useState, useEffect } from 'react';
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
import { onAuthStateChange, signOut as firebaseSignOut } from './src/lib/auth';

type Page = 'home' | 'login' | 'about' | 'join' | 'platform' | 'dashboard';
type DashboardPage = 'overview' | 'bills' | 'marketplace' | 'settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [dashboardPage, setDashboardPage] = useState<DashboardPage>('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    const unsubscribe = onAuthStateChange((user, session) => {
      if (user) {
        setIsLoggedIn(true);
        // Ensure you don't break if display name isn't set
        setUserName(user.displayName || 'Target User');
        if (currentPage === 'login' || currentPage === 'join') {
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
  }, [currentPage]);

  if (isLoading) {
    return <LoadingScreen />;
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
      </DashboardLayout>
    );
  }

  return (
    <div className="relative">
      {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
      {currentPage === 'platform' && <PlatformPage onNavigate={setCurrentPage} />}
      {currentPage === 'login' && <LoginPage onNavigate={setCurrentPage} onLogin={handleLogin} />}
      {currentPage === 'about' && <AboutPage onNavigate={setCurrentPage} />}
      {currentPage === 'join' && <JoinPage onNavigate={setCurrentPage} />}
      {currentPage !== 'home' && <FloatingButtons onNavigate={setCurrentPage} />}
    </div>
  );
}
