import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, LogOut, UserPlus, LogIn, LayoutDashboard } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="nav-brand" onClick={() => setActiveTab(isAuthenticated ? 'dashboard' : 'login')}>
        <div className="nav-brand-icon">
          <ShieldCheck size={22} />
        </div>
        <span>Maincrafts Auth</span>
      </div>

      <nav className="nav-links">
        {isAuthenticated ? (
          <>
            <button
              className={`btn-nav ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              Dashboard
            </button>
            <button className="btn-secondary" onClick={logout}>
              <LogOut size={16} />
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              className={`btn-nav ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => setActiveTab('login')}
            >
              <LogIn size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              Login
            </button>
            <button
              className={`btn-primary ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => setActiveTab('register')}
            >
              <UserPlus size={16} />
              Register
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
