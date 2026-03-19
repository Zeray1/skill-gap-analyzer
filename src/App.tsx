import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { Toaster } from 'sonner';

function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-center" richColors />
      {showDashboard ? (
        <Dashboard />
      ) : (
        <LandingPage onGetStarted={() => setShowDashboard(true)} />
      )}
    </div>
  );
}

export default App;