import React from 'react';
import { STATUS_META } from '../utils/utils';

/**
 * Renders a colored status badge pill.
 * @param {{ status: string }} props
 */
export default function StatusBadge({ status }) {
  const meta = STATUS_META[status] || STATUS_META.saved;
  return (
    <span className={`badge ${meta.cls}`}>
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: meta.dot,
          display: 'inline-block',
        }}
      />
      {meta.label}
    </span>
  );
}
