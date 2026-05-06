import React from 'react';
import '../styles/sidebar.css';

const NAV_ITEMS = [
  { id: 'dashboard',    icon: '◫', label: 'Dashboard' },
  { id: 'applications', icon: '≡', label: 'Applications', badge: true },
  { id: 'insights',     icon: '⌁', label: 'Insights' },
  { id: 'ai',           icon: '✦', label: 'AI Analysis' },
];

/**
 * Left sidebar with navigation links.
 * @param {{ currentView: string, onNavigate: (view: string) => void, appCount: number }} props
 */
export default function Sidebar({ currentView, onNavigate, appCount }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-title">⬡ JobTrack</div>
        <div className="logo-sub">v1.0 · application os</div>
      </div>

      <nav>
        {NAV_ITEMS.map(({ id, icon, label, badge }) => (
          <button
            key={id}
            className={`nav-item${currentView === id ? ' active' : ''}`}
            onClick={() => onNavigate(id)}
          >
            <span className="nav-icon">{icon}</span>
            {label}
            {badge && (
              <span className="nav-badge">{appCount}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">SQLite · FastAPI · React</div>
    </aside>
  );
}
