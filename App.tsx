import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import LoginPage from './components/LoginPage';
import DashboardPage from './pages/DashboardPage';
import CRMPage from './pages/CRMPage';
import AccountingPage from './pages/AccountingPage';
import MarketingPage from './pages/MarketingPage';
import SalesPage from './pages/SalesPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Bell } from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const user = localStorage.getItem('odoo_user');
    setIsAuthenticated(!!user);
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('odoo_user');
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-caramel border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardPage onNavigate={setActiveTab} />;
      case 'crm': return <CRMPage />;
      case 'accounting': return <AccountingPage />;
      case 'marketing': return <MarketingPage />;
      case 'sales': return <SalesPage />;
      case 'tasks': return <NotificationsPage />;
      case 'settings': return <SettingsPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className="flex bg-cream-50 min-h-screen font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar active={activeTab} setActive={setActiveTab} onLogout={handleLogout} />
      </div>

      {/* Mobile Top Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#3D2B1F] z-[60] flex items-center justify-between px-6 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-caramel rounded-lg flex items-center justify-center font-bold text-white shadow-lg text-sm">
            VC
          </div>
          <span className="text-white font-bold text-sm uppercase tracking-widest">Velo Cocoa</span>
        </div>
        <div className="flex items-center gap-4">
           <Bell className="w-5 h-5 text-cocoa-500" />
           <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
             {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
           </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed inset-0 bg-[#3D2B1F] z-[55] pt-20 px-6 pb-6 overflow-y-auto"
          >
            <div className="space-y-2">
              {['dashboard', 'crm', 'marketing', 'sales', 'accounting', 'tasks'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "w-full text-left p-4 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all text-white/70",
                    activeTab === tab ? "bg-caramel text-white scale-[1.02] shadow-xl" : "hover:text-white"
                  )}
                >
                  {tab}
                </button>
              ))}
              <hr className="border-white/10 my-4" />
              <button 
                onClick={handleLogout}
                className="w-full text-left p-4 rounded-2xl font-bold uppercase tracking-widest text-sm text-red-400"
              >
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 p-4 lg:p-8 pt-20 lg:pt-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
          
          <footer className="mt-12 pb-8 border-t border-cocoa-100 pt-8 flex flex-col md:flex-row justify-between items-center text-[9px] font-bold text-cocoa-500 uppercase tracking-widest gap-4">
            <p>© 2026 PT. Velo Cocoa Manufacturing Group</p>
            <div className="flex gap-6">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                Odoo ERP Multi-Node Active
              </span>
              <span>v.2.4.0-Premium Enterprise</span>
            </div>
          </footer>
        </div>
      </main>

      {/* Mobile Bottom Navigation (Quick Actions) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-cocoa-100 z-50 flex items-center justify-around px-4">
        {['dashboard', 'crm', 'accounting'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex flex-col items-center gap-1 transition-all"
          >
            <div className={cn(
              "w-10 h-1 rounded-full mb-1 transition-all",
              activeTab === tab ? "bg-caramel" : "bg-transparent"
            )} />
            <span className={cn(
              "text-[9px] font-bold uppercase tracking-tighter",
              activeTab === tab ? "text-caramel" : "text-cocoa-400"
            )}>{tab}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
