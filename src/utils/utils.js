/**
 * Generate a short unique ID.
 */
export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

/**
 * Format an ISO date string as "Jan 1, '25".
 */
export function fmtDate(d) {
  if (!d) return '—';
  try {
    return new Date(d).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: '2-digit',
    });
  } catch {
    return d;
  }
}

/**
 * Escape HTML special characters.
 */
export function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Status metadata (badge class, dot color, display label).
 */
export const STATUS_META = {
  saved:     { cls: 'badge-saved',     dot: '#9e9890', label: 'Saved' },
  applied:   { cls: 'badge-applied',   dot: '#1d4b8a', label: 'Applied' },
  interview: { cls: 'badge-interview', dot: '#b8621a', label: 'Interview' },
  offer:     { cls: 'badge-offer',     dot: '#2d5a3d', label: 'Offer' },
  rejected:  { cls: 'badge-rejected',  dot: '#a33030', label: 'Rejected' },
};

export const ALL_STATUSES = Object.keys(STATUS_META);
