import React from 'react';
import ApplicationTable from '../components/ApplicationTable';
import '../styles/dashboard.css';

/**
 * Dashboard page showing summary stats and the 5 most recent applications.
 */
export default function DashboardPage({ apps, onEdit, onDelete, onViewAll }) {
  const total      = apps.length;
  const interviews = apps.filter((a) => a.status === 'interview').length;
  const offers     = apps.filter((a) => a.status === 'offer').length;
  const rate       = total > 0 ? Math.round(((interviews + offers) / total) * 100) : 0;

  const recent = [...apps]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="content">
      {/* Stats */}
      <div className="stats">
        <StatCard label="Total Applied"    value={total}         sub="all time" />
        <StatCard label="Interviews"       value={interviews}    sub="scheduled"       color="var(--amber)"  dot="var(--amber)" />
        <StatCard label="Offers"           value={offers}        sub="received"        color="var(--accent)" dot="var(--accent)" />
        <StatCard label="Response Rate"    value={`${rate}%`}    sub="interview conversion" color="var(--blue)" />
      </div>

      {/* Recent */}
      <div className="section-header">
        <span>Recent Applications</span>
        <button className="btn btn-ghost btn-sm" onClick={onViewAll}>View all →</button>
      </div>

      {recent.length === 0 ? (
        <div className="table-wrap">
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <div className="empty-title">No applications yet</div>
            <div className="empty-sub">Click "Add Application" to get started</div>
          </div>
        </div>
      ) : (
        <ApplicationTable apps={recent} onEdit={onEdit} onDelete={onDelete} />
      )}
    </div>
  );
}

function StatCard({ label, value, sub, color, dot }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={color ? { color } : {}}>
        {value}
      </div>
      <div className="stat-sub">
        {dot && (
          <span
            className="stat-dot"
            style={{ background: dot, display: 'inline-block', width: 7, height: 7, borderRadius: '50%', marginRight: 5 }}
          />
        )}
        {sub}
      </div>
    </div>
  );
}
