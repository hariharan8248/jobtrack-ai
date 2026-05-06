import React, { useMemo } from 'react';
import '../styles/insights.css';

const STATUS_COLORS = {
  applied:   '#1d4b8a',
  interview: '#b8621a',
  offer:     '#2d5a3d',
  rejected:  '#a33030',
  saved:     '#9e9890',
};
const STATUS_LABELS = {
  applied: 'Applied', interview: 'Interview', offer: 'Offer',
  rejected: 'Rejected', saved: 'Saved',
};

/**
 * Visual analytics: status breakdown, top companies, weekly timeline.
 */
export default function InsightsPage({ apps }) {
  const statusCounts = useMemo(() => {
    const counts = {};
    Object.keys(STATUS_LABELS).forEach((s) => { counts[s] = 0; });
    apps.forEach((a) => { if (counts[a.status] !== undefined) counts[a.status]++; });
    return counts;
  }, [apps]);

  const maxStatus = Math.max(...Object.values(statusCounts), 1);

  const topCompanies = useMemo(() => {
    const map = {};
    apps.forEach((a) => { if (a.company) map[a.company] = (map[a.company] || 0) + 1; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [apps]);

  const maxCompany = Math.max(...topCompanies.map((c) => c[1]), 1);

  const weeks = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const end = new Date();
      end.setDate(end.getDate() - (7 - i) * 7);
      const start = new Date(end);
      start.setDate(start.getDate() - 7);
      const label = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const count = apps.filter((a) => {
        const d = new Date(a.date);
        return d >= start && d < end;
      }).length;
      return { label, count };
    });
  }, [apps]);

  const maxWeek = Math.max(...weeks.map((w) => w.count), 1);

  return (
    <div className="content">
      <div className="insights-grid">
        {/* Status breakdown */}
        <div className="insight-card">
          <div className="insight-card-title">Status breakdown</div>
          {Object.keys(STATUS_LABELS).map((s) => (
            <div className="bar-row" key={s}>
              <div className="bar-label">{STATUS_LABELS[s]}</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${(statusCounts[s] / maxStatus) * 100}%`,
                    background: STATUS_COLORS[s],
                  }}
                />
              </div>
              <div className="bar-val">{statusCounts[s]}</div>
            </div>
          ))}
        </div>

        {/* Top companies */}
        <div className="insight-card">
          <div className="insight-card-title">Top companies applied</div>
          {topCompanies.length === 0 ? (
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>No data yet</div>
          ) : (
            topCompanies.map(([company, count]) => (
              <div className="bar-row" key={company}>
                <div className="bar-label" style={{ fontSize: 11, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {company}
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(count / maxCompany) * 100}%`, background: 'var(--accent)' }} />
                </div>
                <div className="bar-val">{count}</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="insight-card">
        <div className="insight-card-title">Application timeline (last 8 weeks)</div>
        <div className="timeline-chart">
          {weeks.map((w, i) => (
            <div key={i} className="timeline-col">
              <div className="timeline-count">{w.count || ''}</div>
              <div
                className="timeline-bar"
                style={{
                  background: w.count ? 'var(--accent)' : 'var(--surface2)',
                  height: Math.max((w.count / maxWeek) * 64, 4),
                }}
              />
              <div className="timeline-label">{w.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
