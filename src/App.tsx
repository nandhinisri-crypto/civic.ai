import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { PublicRecordsPage } from './pages/PublicRecordsPage';
import { RequestsPage } from './pages/RequestsPage';
import { AISearchPage } from './pages/AISearchPage';
import { RedactionReviewPage } from './pages/RedactionReviewPage';
import { ResponseLettersPage } from './pages/ResponseLettersPage';

import { NewRequestModal } from './components/modals/NewRequestModal';
import { ViewDocumentModal } from './components/modals/ViewDocumentModal';
import { ViewRequestModal } from './components/modals/ViewRequestModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { HelpModal } from './components/modals/HelpModal';
import { UserProfileModal } from './components/modals/UserProfileModal';

const MainContent: React.FC = () => {
  const { isAuthenticated, activePage } = useApp();

  if (!isAuthenticated || activePage === 'login') {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'records':
        return <PublicRecordsPage />;
      case 'requests':
        return <RequestsPage />;
      case 'ai-search':
        return <AISearchPage />;
      case 'redaction':
        return <RedactionReviewPage />;
      case 'responses':
        return <ResponseLettersPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <AppLayout>
      {renderPage()}

      {/* Global Modals */}
      <NewRequestModal />
      <ViewDocumentModal />
      <ViewRequestModal />
      <SettingsModal />
      <HelpModal />
      <UserProfileModal />
    </AppLayout>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
