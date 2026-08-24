import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

const MainApp = () => {
  const { isAuthenticated, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('login');

  useEffect(() => {
    if (isAuthenticated) {
      setActiveTab('dashboard');
    } else if (activeTab === 'dashboard') {
      setActiveTab('login');
    }
  }, [isAuthenticated]);

  if (loading) {
    return (
      <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '3px', margin: '0 auto 1rem' }} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Verifying Authentication Session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {isAuthenticated ? (
          <Dashboard />
        ) : (
          <>
            {activeTab === 'register' ? (
              <Register onSwitchToLogin={() => setActiveTab('login')} />
            ) : (
              <Login onSwitchToRegister={() => setActiveTab('register')} />
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>Maincrafts Technology Internship — Task 4: MERN Stack Authentication System (JWT & bcrypt)</p>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
};

export default App;
