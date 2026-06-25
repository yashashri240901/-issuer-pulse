import { TODAY } from './data.js';

export function getStatus(lastUpdate, raiseDate) {
  const lastComm = lastUpdate ? new Date(lastUpdate) : new Date(raiseDate);
  const daysSilent = Math.floor((TODAY - lastComm) / (1000 * 60 * 60 * 24));
  if (daysSilent <= 90) return { key: 'healthy', label: 'Healthy', color: '#059669', bg: '#ECFDF5', daysSilent };
  if (daysSilent <= 180) return { key: 'warning', label: 'Warning', color: '#D97706', bg: '#FFFBEB', daysSilent };
  if (daysSilent <= 365) return { key: 'critical', label: 'Critical', color: '#DC2626', bg: '#FEF2F2', daysSilent };
  return { key: 'dark', label: 'Dark', color: '#1F2937', bg: '#F3F4F6', daysSilent };
}

export function formatMoney(n) {
  if (n >= 1_000_000) {
    const v = n / 1_000_000;
    return `$${v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)}M`;
  }
  if (n >= 1_000) {
    return `$${Math.round(n / 1000)}K`;
  }
  return `$${n}`;
}

export function formatNumber(n) {
  return n.toLocaleString('en-US');
}

export function relativeDate(dateStr) {
  if (!dateStr) return 'Never';
  const d = new Date(dateStr);
  const days = Math.floor((TODAY - d) / (1000 * 60 * 60 * 24));
  if (days < 1) return 'Today';
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
  if (days < 365) {
    const months = Math.floor(days / 30);
    return `${months} month${months === 1 ? '' : 's'} ago`;
  }
  const years = Math.floor(days / 365);
  const remMonths = Math.floor((days % 365) / 30);
  if (remMonths === 0) return `${years} year${years === 1 ? '' : 's'} ago`;
  return `${years}y ${remMonths}mo ago`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', d: 'numeric', year: 'numeric' });
}

export function addDays(dateStr, n) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}
