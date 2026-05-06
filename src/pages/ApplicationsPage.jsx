import React, { useState, useMemo } from 'react';
import ApplicationTable from '../components/ApplicationTable';
import '../styles/applications.css';

/**
 * Full applications list with search, status filter, and sort.
 */
export default function ApplicationsPage({ apps, onEdit, onDelete }) {
  const [query,  setQuery]  = useState('');
  const [status, setStatus] = useState('');
  const [sort,   setSort]   = useState('date-desc');

  const filtered = useMemo(() => {
    let list = apps.filter((a) => {
      const q = query.toLowerCase();
      const matchText   = !q || (a.title + a.company + a.location + a.notes).toLowerCase().includes(q);
      const matchStatus = !status || a.status === status;
      return matchText && matchStatus;
    });

    if (sort === 'date-desc') list = [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
    if (sort === 'date-asc')  list = [...list].sort((a, b) => new Date(a.date) - new Date(b.date));
    if (sort === 'company')   list = [...list].sort((a, b) => a.company.localeCompare(b.company));
    if (sort === 'title')     list = [...list].sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [apps, query, status, sort]);

  return (
    <div className="content">
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search jobs, companies…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <select className="filter-select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="saved">Saved</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>

        <select className="filter-select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="company">Company A–Z</option>
          <option value="title">Title A–Z</option>
        </select>

        <span className="result-count">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <ApplicationTable apps={filtered} onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}
