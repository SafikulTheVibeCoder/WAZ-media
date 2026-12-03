import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { CaptionsView } from './components/CaptionsView';
import { PosterStudioView } from './components/PosterStudioView';
import { BrandManagerView } from './components/BrandManagerView';
import { SavedDesignsView } from './components/SavedDesignsView';
import { LandingPageView } from './components/LandingPageView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { BulkPlannerView } from './components/BulkPlannerView';
import { RetroPhoneStudioView } from './components/RetroPhoneStudioView';
import { LegalPagesView } from './components/LegalPagesView';
import { ContactSupportModal } from './components/ContactSupportModal';
import { Toast } from './components/Toast';
import { AuthModal } from './components/AuthModal';
import { AccessDeniedModal } from './components/AccessDeniedModal';
import { PricingUpgradeModal } from './components/PricingUpgradeModal';

const LEGAL_VIEWS = new Set(['about', 'terms', 'privacy', 'refund']);

const MainContent: React.FC = () => {
  const { currentView } = useApp();
  const isLanding = currentView === 'landing' || currentView === 'pricing';

  if (LEGAL_VIEWS.has(currentView)) {
    return (
      <main className="flex-1 w-full">
        <LegalPagesView page={currentView as 'about' | 'terms' | 'privacy' | 'refund'} />
      </main>
    );
  }

  if (isLanding) {
    return (
      <main className="flex-1 w-full">
        <LandingPageView />
      </main>
    );
  }

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-10">
      {currentView === 'dashboard' && <DashboardView />}
      {currentView === 'captions' && <CaptionsView />}
      {currentView === 'planner' && <BulkPlannerView />}
      {currentView === 'poster' && <PosterStudioView />}
      {currentView === 'retro-phone' && <RetroPhoneStudioView />}
      {currentView === 'brand' && <BrandManagerView />}
      {currentView === 'saved' && <SavedDesignsView />}
      {currentView === 'admin' && <AdminDashboardView />}
    </main>
  );
};

const AppShell: React.FC = () => {
  const { currentView } = useApp();
  const isStandalone = currentView === 'landing' || currentView === 'pricing' || LEGAL_VIEWS.has(currentView);

  return (
    <div className="min-h-screen bg-[#0b0b0e] text-[#f5f3ee] flex flex-col md:flex-row font-bengali antialiased">
      {!isStandalone && <Sidebar />}
      <MainContent />
      <Toast />
      <AuthModal />
      <AccessDeniedModal />
      <PricingUpgradeModal />
      <ContactSupportModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
