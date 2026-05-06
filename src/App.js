import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Modal from './components/Modal';
import ApplicationsPage from './pages/ApplicationsPage';
import DashboardPage from './pages/DashboardPage';
import InsightsPage from './pages/InsightsPage';
import AIAnalysisPage from './pages/AIAnalysisPage';
import { useApplications } from './hooks/useApplications';
import { useModal } from './hooks/useModal';
import './styles/globals.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { apps, addApp, updateApp, deleteApp } = useApplications();
  const { isOpen, editingApp, openAdd, openEdit, close } = useModal();

  const handleSaveApp = (data) => {
    if (editingApp) {
      updateApp(editingApp.id, data);
    } else {
      addApp(data);
    }
    close();
  };

  const renderPage = () => {
    switch (currentView) {
      case 'applications':
        return <ApplicationsPage apps={apps} onEdit={openEdit} onDelete={deleteApp} />;
      case 'insights':
        return <InsightsPage apps={apps} />;
      case 'ai':
        return <AIAnalysisPage apps={apps} />;
      case 'dashboard':
      default:
        return <DashboardPage apps={apps} onEdit={openEdit} onDelete={deleteApp} onViewAll={() => setCurrentView('applications')} />;
    }
  };

  return (
    <div className="app-container">
      <Header currentView={currentView} onAddClick={openAdd} onExport={() => {}} />
      <div className="main-content">
        <Sidebar currentView={currentView} onNavigate={setCurrentView} appCount={apps.length} />
        <div className="page-content">
          {renderPage()}
        </div>
      </div>
      {isOpen && <Modal isOpen={isOpen} editingApp={editingApp} onClose={close} onSave={handleSaveApp} />}
    </div>
  );
}

export default App;
