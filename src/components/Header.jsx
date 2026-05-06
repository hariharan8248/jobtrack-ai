import React from 'react';
import '../styles/header.css';

const VIEW_META = {
  dashboard:    ['Dashboard',    'Overview of your job search'],
  applications: ['Applications', 'All tracked positions'],
  insights:     ['Insights',     'Visual analytics'],
  ai:           ['AI Analysis',  'Powered by Claude • Job Search Insights'],
};

/**
 * Top header bar with title and action buttons.
 * @param {{ currentView: string, onAddClick: () => void, onExport: () => void }} props
 */
export default function Header({ currentView, onAddClick, onExport }) {
  const [title, sub] = VIEW_META[currentView] || ['—', ''];
  return (
    <div className="header">
      <div>
        <div className="header-title">{title}</div>
        <div className="header-sub">{sub}</div>
      </div>
      <div className="header-actions">
        <button className="btn btn-ghost btn-sm" onClick={onExport}>↓ Export</button>
        <button className="btn btn-primary btn-sm" onClick={onAddClick}>+ Add Application</button>
      </div>
    </div>
  );
}
