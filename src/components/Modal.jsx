import React, { useState, useEffect } from 'react';
import '../styles/modal.css';

const EMPTY_FORM = {
  title: '', company: '', location: '',
  date: new Date().toISOString().slice(0, 10),
  status: 'applied', salary: '', url: '', notes: '',
};

/**
 * Add / Edit application modal.
 * @param {{
 *   isOpen: boolean,
 *   editingApp: object|null,
 *   onSave: (data: object, id?: string) => void,
 *   onClose: () => void
 * }} props
 */
export default function Modal({ isOpen, editingApp, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);

  // Populate form when editing app changes
  useEffect(() => {
    if (editingApp) {
      setForm({
        title:    editingApp.title    || '',
        company:  editingApp.company  || '',
        location: editingApp.location || '',
        date:     editingApp.date     || '',
        status:   editingApp.status   || 'applied',
        salary:   editingApp.salary   || '',
        url:      editingApp.url      || '',
        notes:    editingApp.notes    || '',
      });
    } else {
      setForm({ ...EMPTY_FORM, date: new Date().toISOString().slice(0, 10) });
    }
  }, [editingApp, isOpen]);

  if (!isOpen) return null;

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSave() {
    if (!form.title.trim() || !form.company.trim()) {
      alert('Job title and company are required.');
      return;
    }
    onSave(form, editingApp?.id);
    onClose();
  }

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => { if (e.target.classList.contains('modal-backdrop')) onClose(); }}
    >
      <div className="modal">
        <div className="modal-head">
          <div className="modal-title">
            {editingApp ? 'Edit Application' : 'Add Application'}
          </div>
          <button className="icon-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="form-row-2">
            <div>
              <label>Job Title *</label>
              <input className="field" type="text" value={form.title} onChange={set('title')} placeholder="e.g. Senior Engineer" />
            </div>
            <div>
              <label>Company *</label>
              <input className="field" type="text" value={form.company} onChange={set('company')} placeholder="e.g. Anthropic" />
            </div>
          </div>

          <div className="form-row-2">
            <div>
              <label>Location</label>
              <input className="field" type="text" value={form.location} onChange={set('location')} placeholder="Remote / City" />
            </div>
            <div>
              <label>Date Applied</label>
              <input className="field" type="date" value={form.date} onChange={set('date')} />
            </div>
          </div>

          <div className="form-row-2">
            <div>
              <label>Status</label>
              <select className="field" value={form.status} onChange={set('status')}>
                <option value="saved">Saved</option>
                <option value="applied">Applied</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label>Salary Range</label>
              <input className="field" type="text" value={form.salary} onChange={set('salary')} placeholder="e.g. $80k–$100k" />
            </div>
          </div>

          <div className="form-row">
            <label>Job URL</label>
            <input className="field" type="text" value={form.url} onChange={set('url')} placeholder="https://…" />
          </div>

          <div className="form-row">
            <label>Notes</label>
            <textarea className="field" value={form.notes} onChange={set('notes')} placeholder="Interview prep, contact info, observations…" />
          </div>
        </div>

        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>Save Application</button>
        </div>
      </div>
    </div>
  );
}
