import React from 'react';
import StatusBadge from './StatusBadge';
import { fmtDate } from '../utils/utils';

/**
 * Renders a table of applications with edit/delete actions.
 * @param {{ apps: object[], onEdit: (app) => void, onDelete: (id) => void }} props
 */
export default function ApplicationTable({ apps, onEdit, onDelete }) {
  if (!apps.length) {
    return (
      <div className="table-wrap">
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <div className="empty-title">No results</div>
          <div className="empty-sub">Try changing your search or filter</div>
        </div>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <div className="table-header">
        <div className="th">Position</div>
        <div className="th">Company</div>
        <div className="th">Location</div>
        <div className="th">Date</div>
        <div className="th">Status</div>
        <div className="th" />
      </div>
      {apps.map((app) => (
        <div className="table-row" key={app.id}>
          <div>
            <div className="job-title">{app.title}</div>
          </div>
          <div className="cell-text">{app.company}</div>
          <div className="cell-text">{app.location || '—'}</div>
          <div className="cell-text">{fmtDate(app.date)}</div>
          <div>
            <StatusBadge status={app.status} />
          </div>
          <div className="row-actions">
            <button
              className="icon-btn"
              title="Edit"
              onClick={() => onEdit(app)}
            >
              ✎
            </button>
            <button
              className="icon-btn del"
              title="Delete"
              onClick={() => {
                if (window.confirm('Remove this application?')) onDelete(app.id);
              }}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
