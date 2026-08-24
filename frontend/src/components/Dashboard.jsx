import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Mail, ShieldCheck, Key, Copy, Check, Clock, Sparkles } from 'lucide-react';

const Dashboard = () => {
  const { user, token, logout } = useAuth();
  const [copied, setCopied] = useState(false);

  const handleCopyToken = () => {
    if (token) {
      navigator.clipboard.writeText(token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="dashboard-card">
      <div className="dashboard-header">
        <div>
          <h2 style={{ fontSize: '1.9rem', marginBottom: '0.25rem' }}>
            Welcome, {user?.name || 'User'}! 👋
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Protected Dashboard accessed via JWT Authentication
          </p>
        </div>
        <div className="user-badge">
          <span className="user-badge-dot"></span>
          JWT Authenticated
        </div>
      </div>

      <div className="code-preview-banner">
        <Sparkles size={18} />
        <span>You are viewing user details returned from the protected backend route <strong>GET /profile</strong></span>
      </div>

      <div className="profile-grid">
        <div className="info-box">
          <div className="info-icon">
            <User size={22} />
          </div>
          <div className="info-details">
            <label>Full Name</label>
            <p>{user?.name || 'N/A'}</p>
          </div>
        </div>

        <div className="info-box">
          <div className="info-icon">
            <Mail size={22} />
          </div>
          <div className="info-details">
            <label>Email Address</label>
            <p>{user?.email || 'N/A'}</p>
          </div>
        </div>

        <div className="info-box">
          <div className="info-icon">
            <Clock size={22} />
          </div>
          <div className="info-details">
            <label>Account Created</label>
            <p>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' }) : 'Just Now'}</p>
          </div>
        </div>

        <div className="info-box">
          <div className="info-icon">
            <ShieldCheck size={22} />
          </div>
          <div className="info-details">
            <label>Token Status</label>
            <p style={{ color: '#6ee7b7' }}>Active in LocalStorage</p>
          </div>
        </div>
      </div>

      {/* Active JWT Token Storage Box */}
      <div className="token-container">
        <div className="token-header">
          <span>
            <Key size={16} /> Current LocalStorage Token
          </span>
          <button
            onClick={handleCopyToken}
            className="btn-secondary"
            style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
          >
            {copied ? (
              <>
                <Check size={14} style={{ color: '#6ee7b7' }} /> Copied!
              </>
            ) : (
              <>
                <Copy size={14} /> Copy Token
              </>
            )}
          </button>
        </div>
        <div className="token-box">{token || 'No active token found'}</div>
      </div>

      <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn-primary" onClick={logout} style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', boxShadow: '0 4px 14px rgba(239, 68, 68, 0.35)' }}>
          <LogOut size={18} />
          Logout & Clear Token
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
