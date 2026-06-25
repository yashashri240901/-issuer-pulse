import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ChevronRight, Search, LayoutGrid } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import { getStatus, formatMoney, formatNumber, relativeDate } from '../utils.js';

function MetricCard({ label, value, sub, dotColor, accent, sparkline }) {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-card p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="caption">{label}</span>
        {dotColor ? (
          <span
            className="inline-block rounded-full"
            style={{ width: 8, height: 8, background: dotColor }}
          />
        ) : (
          <LayoutGrid size={14} className="text-ink-400" />
        )}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="metric-num text-[32px] leading-none text-ink-900">{value}</span>
        {sub && <span className="text-[13px] text-ink-500">{sub}</span>}
      </div>
      <Sparkline color={accent || '#09825E'} variant={sparkline} />
    </div>
  );
}

function Sparkline({ color, variant = 'line' }) {
  if (variant === 'bars') {
    const heights = [10, 14, 8, 16, 12, 18, 11, 15];
    return (
      <div className="flex items-end gap-1 h-6 mt-1">
        {heights.map((h, i) => (
          <div
            key={i}
            className="w-1.5 rounded-sm"
            style={{ height: h, background: color, opacity: 0.6 + (i / heights.length) * 0.4 }}
          />
        ))}
      </div>
    );
  }
  const pts = '0,16 12,12 24,14 36,9 48,11 60,6 72,8 84,4 96,5';
  return (
    <svg viewBox="0 0 96 20" className="w-full h-6 mt-1" preserveAspectRatio="none">
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DistributionBar({ counts, total }) {
  const segments = [
    { key: 'healthy', label: 'Healthy', color: '#059669' },
    { key: 'warning', label: 'Warning', color: '#D97706' },
    { key: 'critical', label: 'Critical', color: '#DC2626' },
    { key: 'dark', label: 'Dark', color: '#1F2937' },
  ];
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-card p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="caption">Distribution</span>
        <span className="text-[12px] text-ink-500">{total} companies tracked</span>
      </div>
      <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-[#F3F4F6]">
        {segments.map((s) => {
          const pct = total > 0 ? (counts[s.key] / total) * 100 : 0;
          return (
            <div
              key={s.key}
              style={{ width: `${pct}%`, background: s.color }}
              title={`${s.label}: ${counts[s.key]}`}
            />
          );
        })}
      </div>
      <div className="flex flex-wrap gap-6 mt-4">
        {segments.map((s) => (
          <div key={s.key} className="flex items-center gap-2">
            <span
              className="inline-block rounded-full"
              style={{ width: 8, height: 8, background: s.color }}
            />
            <span className="text-[13px] text-ink-700">
              {s.label}{' '}
              <span className="text-ink-500">
                · {counts[s.key]} ({total > 0 ? Math.round((counts[s.key] / total) * 100) : 0}%)
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const COLUMNS = [
  { key: 'name', label: 'Company', sortable: true, align: 'left' },
  { key: 'sector', label: 'Sector', sortable: true, align: 'left' },
  { key: 'amountRaised', label: 'Amount Raised', sortable: true, align: 'right' },
  { key: 'investors', label: 'Investors', sortable: true, align: 'right' },
  { key: 'lastUpdate', label: 'Last Update', sortable: true, align: 'left' },
  { key: 'daysSilent', label: 'Days Silent', sortable: true, align: 'right' },
  { key: 'status', label: 'Status', sortable: true, align: 'left' },
  { key: 'actions', label: '', sortable: false, align: 'right' },
];

export default function CommandCenter({ companies, onSelectCompany }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sectorFilter, setSectorFilter] = useState('all');
  const [sortBy, setSortBy] = useState({ key: 'daysSilent', dir: 'desc' });

  const enriched = useMemo(
    () =>
      companies.map((c) => {
        const status = getStatus(c.lastUpdate, c.raiseDate);
        return { ...c, status, daysSilent: status.daysSilent };
      }),
    [companies]
  );

  const counts = useMemo(() => {
    const c = { healthy: 0, warning: 0, critical: 0, dark: 0 };
    enriched.forEach((co) => {
      c[co.status.key]++;
    });
    return c;
  }, [enriched]);

  const total = enriched.length;
  const pct = (n) => (total ? Math.round((n / total) * 100) : 0);

  const sectors = useMemo(() => {
    const s = new Set();
    companies.forEach((c) => s.add(c.sector));
    return Array.from(s).sort();
  }, [companies]);

  const filtered = useMemo(() => {
    return enriched.filter((c) => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (statusFilter !== 'all' && c.status.key !== statusFilter) return false;
      if (sectorFilter !== 'all' && c.sector !== sectorFilter) return false;
      return true;
    });
  }, [enriched, search, statusFilter, sectorFilter]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    const dir = sortBy.dir === 'asc' ? 1 : -1;
    arr.sort((a, b) => {
      let av, bv;
      switch (sortBy.key) {
        case 'name':
        case 'sector':
          av = a[sortBy.key].toLowerCase();
          bv = b[sortBy.key].toLowerCase();
          break;
        case 'amountRaised':
        case 'investors':
        case 'daysSilent':
          av = a[sortBy.key];
          bv = b[sortBy.key];
          break;
        case 'lastUpdate':
          av = a.lastUpdate ? new Date(a.lastUpdate).getTime() : 0;
          bv = b.lastUpdate ? new Date(b.lastUpdate).getTime() : 0;
          break;
        case 'status':
          av = ['healthy', 'warning', 'critical', 'dark'].indexOf(a.status.key);
          bv = ['healthy', 'warning', 'critical', 'dark'].indexOf(b.status.key);
          break;
        default:
          return 0;
      }
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });
    return arr;
  }, [filtered, sortBy]);

  const onSort = (key) => {
    setSortBy((prev) => {
      if (prev.key === key) return { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' };
      return { key, dir: key === 'name' || key === 'sector' ? 'asc' : 'desc' };
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-[28px] font-semibold tracking-tighter2 text-ink-900">Command Center</h1>
        <span className="text-[12px] text-ink-500 tabular-nums">{formatNumber(total)} companies</span>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Tracked"
          value={formatNumber(total)}
          sub="companies"
          accent="#09825E"
          sparkline="bars"
        />
        <MetricCard
          label="Healthy"
          value={formatNumber(counts.healthy)}
          sub={`${pct(counts.healthy)}%`}
          dotColor="#059669"
          accent="#059669"
        />
        <MetricCard
          label="Warning"
          value={formatNumber(counts.warning)}
          sub={`${pct(counts.warning)}%`}
          dotColor="#D97706"
          accent="#D97706"
        />
        <MetricCard
          label="Critical + Dark"
          value={formatNumber(counts.critical + counts.dark)}
          sub={`${pct(counts.critical + counts.dark)}%`}
          dotColor="#DC2626"
          accent="#DC2626"
        />
      </div>

      {/* Distribution */}
      <DistributionBar counts={counts} total={total} />

      {/* Table */}
      <div className="bg-white border border-[#E5E7EB] rounded-card">
        <div className="p-4 border-b border-[#E5E7EB] flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
            />
            <input
              type="text"
              placeholder="Search companies…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-[14px] border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-[14px] border border-[#E5E7EB] rounded-lg bg-white focus:outline-none focus:border-brand transition-all"
            >
              <option value="all">All statuses</option>
              <option value="healthy">Healthy</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
              <option value="dark">Dark</option>
            </select>
            <select
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value)}
              className="px-3 py-2 text-[14px] border border-[#E5E7EB] rounded-lg bg-white focus:outline-none focus:border-brand transition-all"
            >
              <option value="all">All sectors</option>
              {sectors.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                {COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    className={`caption px-4 py-3 ${col.align === 'right' ? 'text-right' : 'text-left'} ${col.sortable ? 'cursor-pointer hover:text-ink-900' : ''}`}
                    onClick={() => col.sortable && onSort(col.key)}
                  >
                    <span className="inline-flex items-center gap-1">
                      {col.label}
                      {col.sortable && sortBy.key === col.key && (
                        sortBy.dir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((c) => (
                <tr
                  key={c.id}
                  className="border-t border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
                  onClick={() => onSelectCompany(c.id)}
                >
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-[14px] text-ink-900">{c.name}</div>
                    <div className="text-[12px] text-ink-500 mt-0.5 max-w-[280px] truncate">{c.tagline}</div>
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-ink-500">{c.sector}</td>
                  <td className="px-4 py-3.5 text-[14px] text-right tabular-nums text-ink-900">{formatMoney(c.amountRaised)}</td>
                  <td className="px-4 py-3.5 text-[14px] text-right tabular-nums text-ink-700">{formatNumber(c.investors)}</td>
                  <td className="px-4 py-3.5 text-[13px] text-ink-700">{relativeDate(c.lastUpdate)}</td>
                  <td className={`px-4 py-3.5 text-[14px] text-right tabular-nums ${c.daysSilent > 180 ? 'font-semibold text-ink-900' : 'text-ink-700'}`}>
                    {formatNumber(c.daysSilent)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-700 hover:text-brand transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCompany(c.id);
                      }}
                    >
                      View <ChevronRight size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {sorted.length === 0 && (
                <tr>
                  <td colSpan={COLUMNS.length} className="px-4 py-12 text-center text-[14px] text-ink-500">
                    No companies match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
