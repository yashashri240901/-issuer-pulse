import React from 'react';

export default function StatusBadge({ status, size = 'md' }) {
  const pad = size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-[12px]';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${pad}`}
      style={{ background: status.bg, color: status.color }}
    >
      <span
        className="inline-block rounded-full"
        style={{ width: 6, height: 6, background: status.color }}
      />
      {status.label}
    </span>
  );
}
