import React from 'react';
import { useLocation } from 'react-router-dom';
import useSocket from '../../hooks/useSocket';
import { useDarkMode } from '../../hooks/useDarkMode';

const PAGE_TITLES = {
  '/':             { title: 'Dashboard', subtitle: 'System overview & analytics' },
  '/transactions': { title: 'Transactions', subtitle: 'Live transaction feed' },
  '/cases':        { title: 'Fraud Cases', subtitle: 'Case review & management' },
  '/users':        { title: 'User Management', subtitle: 'Accounts & access control' },
};

const Topbar = ({ onMenuClick }) => {
  const location = useLocation();
  const { isConnected, fraudAlerts } = useSocket();
  const [isDarkMode, setIsDarkMode] = useDarkMode();

  const { title, subtitle } = PAGE_TITLES[location.pathname] || {
    title: 'SecureFlow',
    subtitle: '',
  };

  const newAlertCount = fraudAlerts.length;

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-white/5 bg-surface-800/50 backdrop-blur-sm">
      {/* Left: hamburger + page title */}
      <div className="flex items-center gap-4">
        <button
          id="topbar-menu-btn"
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-xl hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div>
          <h1 className="text-lg font-semibold text-white leading-tight">{title}</h1>
          {subtitle && <p className="text-xs text-white/40">{subtitle}</p>}
        </div>
      </div>

      {/* Right: socket status + alert count + theme toggle */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded-xl bg-surface-700/50 hover:bg-surface-600 border border-surface-500 text-white/60 hover:text-white transition-colors"
          title="Toggle Dark Mode"
        >
          {isDarkMode ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
        {/* Alert badge */}
        {newAlertCount > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/15 border border-red-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            <span className="text-xs text-red-400 font-medium">
              {newAlertCount} alert{newAlertCount !== 1 ? 's' : ''}
            </span>
          </div>
        )}

        {/* Socket connection status */}
        <div
          id="topbar-socket-status"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium
            ${isConnected
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'
            }`}
          title={isConnected ? 'Real-time connected' : 'Disconnected'}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'
            }`}
          />
          <span className="hidden sm:inline">
            {isConnected ? 'Live' : 'Offline'}
          </span>
        </div>

        {/* Current time */}
        <div className="hidden lg:block text-xs text-white/30 tabular-nums">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
