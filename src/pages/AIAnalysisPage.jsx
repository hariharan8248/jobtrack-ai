import React, { useMemo, useState } from 'react';
import '../styles/ai.css';

/**
 * AI Analysis page with insights powered by Claude.
 */
export default function AIAnalysisPage({ apps }) {
  const [selectedApp, setSelectedApp] = useState(null);

  const stats = useMemo(() => {
    const total = apps.length;
    const applied = apps.filter(a => a.status === 'applied').length;
    const interviews = apps.filter(a => a.status === 'interview').length;
    const offers = apps.filter(a => a.status === 'offer').length;
    const rejected = apps.filter(a => a.status === 'rejected').length;
    const saved = apps.filter(a => a.status === 'saved').length;

    return { total, applied, interviews, offers, rejected, saved };
  }, [apps]);

  const topCompanies = useMemo(() => {
    const map = {};
    apps.forEach(a => {
      if (a.company) map[a.company] = (map[a.company] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [apps]);

  const getInsight = () => {
    const { total, interviews, offers } = stats;
    if (total === 0) {
      return 'Start tracking applications to get AI insights!';
    }
    const rate = Math.round(((interviews + offers) / total) * 100);
    if (rate > 50) {
      return `Great job! Your ${rate}% interview conversion rate is excellent. Keep refining your applications.`;
    }
    if (rate > 30) {
      return `Your ${rate}% conversion rate is solid. Consider tailoring your cover letters more to match job requirements.`;
    }
    return `Your ${rate}% conversion rate could improve. Try personalizing applications and researching companies more.`;
  };

  return (
    <div className="content">
      <div className="ai-header">
        <div className="ai-icon">✦</div>
        <div>
          <div className="ai-title">AI Analysis</div>
          <div className="ai-sub">Powered by Claude • Job Search Insights</div>
        </div>
      </div>

      {/* Main Insight */}
      <div className="ai-insight">
        <div className="insight-label">💡 Key Insight</div>
        <div className="insight-text">{getInsight()}</div>
      </div>

      {/* Stats Grid */}
      <div className="ai-stats">
        <div className="ai-stat-card">
          <div className="ai-stat-value">{stats.total}</div>
          <div className="ai-stat-label">Total Applications</div>
        </div>
        <div className="ai-stat-card">
          <div className="ai-stat-value">{stats.interviews}</div>
          <div className="ai-stat-label">Interviews Scheduled</div>
        </div>
        <div className="ai-stat-card">
          <div className="ai-stat-value">{stats.offers}</div>
          <div className="ai-stat-label">Offers Received</div>
        </div>
        <div className="ai-stat-card">
          <div className="ai-stat-value">
            {stats.total > 0 ? Math.round(((stats.interviews + stats.offers) / stats.total) * 100) : 0}%
          </div>
          <div className="ai-stat-label">Success Rate</div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="ai-section">
        <div className="ai-section-title">📊 Status Breakdown</div>
        <div className="ai-breakdown">
          <div className="breakdown-item">
            <div className="breakdown-label">Applied</div>
            <div className="breakdown-value">{stats.applied}</div>
          </div>
          <div className="breakdown-item">
            <div className="breakdown-label">In Review</div>
            <div className="breakdown-value">{stats.interviews}</div>
          </div>
          <div className="breakdown-item">
            <div className="breakdown-label">Offers</div>
            <div className="breakdown-value">{stats.offers}</div>
          </div>
          <div className="breakdown-item">
            <div className="breakdown-label">Rejected</div>
            <div className="breakdown-value">{stats.rejected}</div>
          </div>
          <div className="breakdown-item">
            <div className="breakdown-label">Saved</div>
            <div className="breakdown-value">{stats.saved}</div>
          </div>
        </div>
      </div>

      {/* Top Companies */}
      {topCompanies.length > 0 && (
        <div className="ai-section">
          <div className="ai-section-title">🏢 Top Companies Applied To</div>
          <div className="ai-companies">
            {topCompanies.map(([company, count]) => (
              <div key={company} className="company-item">
                <div className="company-name">{company}</div>
                <div className="company-count">{count} application{count !== 1 ? 's' : ''}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="ai-section">
        <div className="ai-section-title">🎯 Recommendations</div>
        <div className="ai-recommendations">
          <div className="rec-item">
            <div className="rec-number">1</div>
            <div className="rec-text">
              Follow up on applications after 2 weeks if you haven't heard back
            </div>
          </div>
          <div className="rec-item">
            <div className="rec-number">2</div>
            <div className="rec-text">
              Customize your resume for each job description to improve screening
            </div>
          </div>
          <div className="rec-item">
            <div className="rec-number">3</div>
            <div className="rec-text">
              Practice common interview questions before your scheduled interviews
            </div>
          </div>
          <div className="rec-item">
            <div className="rec-number">4</div>
            <div className="rec-text">
              Track your interview feedback to identify areas for improvement
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
