import React, { useState } from 'react';
import TopStatusBar from './components/TopStatusBar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

import HomePage from './pages/HomePage';
import OverviewPage from './pages/OverviewPage';
import WasteDnaPage from './pages/WasteDnaPage';
import OpportunityPage from './pages/OpportunityPage';
import NetworkPage from './pages/NetworkPage';
import MarketIntelPage from './pages/MarketIntelPage';
import DigitalTwinPage from './pages/DigitalTwinPage';
import SimulatorPage from './pages/SimulatorPage';
import DatasetExplorerPage from './pages/DatasetExplorerPage';
import ModelPerformancePage from './pages/ModelPerformancePage';
import DocumentationPage from './pages/DocumentationPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [user, setUser] = useState({
    id: 'USR-001',
    name: 'Dr. Sarah Jenkins',
    email: 'executive@waste2wealth.io',
    role: 'Chief Sustainability Officer',
    organization: 'Circular Industrial Corridor Council',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  });

  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onOpenAuth={() => setIsAuthOpen(true)} />;
      case 'overview':
        return <OverviewPage onNavigate={handleNavigate} />;
      case 'waste-dna':
        return <WasteDnaPage />;
      case 'opportunity':
        return <OpportunityPage onNavigate={handleNavigate} />;
      case 'network':
        return <NetworkPage />;
      case 'market':
        return <MarketIntelPage />;
      case 'digital-twin':
        return <DigitalTwinPage />;
      case 'simulator':
        return <SimulatorPage />;
      case 'datasets':
        return <DatasetExplorerPage />;
      case 'ml-performance':
        return <ModelPerformancePage />;
      case 'documentation':
        return <DocumentationPage />;
      default:
        return <HomePage onNavigate={handleNavigate} onOpenAuth={() => setIsAuthOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#080D18] text-[#F1F5F9] flex font-sans antialiased selection:bg-[#10B981]/30 selection:text-[#10B981]">
      {/* Sidebar Navigation (Desktop Fixed / Mobile Drawer) */}
      <Sidebar 
        activeTab={activeTab} 
        onSelectTab={handleNavigate}
        isMobileOpen={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <TopStatusBar 
          user={user}
          onOpenAuth={() => setIsAuthOpen(true)}
          onLogout={() => setUser(null)}
          onToggleMobileSidebar={() => setIsMobileNavOpen(!isMobileNavOpen)}
        />

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {renderActivePage()}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(u) => setUser(u)}
      />
    </div>
  );
}