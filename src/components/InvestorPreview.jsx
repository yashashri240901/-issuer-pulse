import React from 'react';
import { Check, AlertCircle, X, Circle, Sparkles, MessageCircle } from 'lucide-react';
import { getStatus, formatMoney, formatNumber, relativeDate, formatDate } from '../utils.js';

const portfolioPicks = [
  { id: 16, invested: 500, value: 620 },
  { id: 25, invested: 1000, value: 1180 },
  { id: 23, invested: 250, value: 310 },
  { id: 6, invested: 500, value: 312 },
  { id: 1, invested: 250, value: 0 },
];

function HealthBadge({ status, lastUpdate, lastReachOut }) {
  const map = {
    healthy: {
      icon: Check,
      bg: '#ECFDF5',
      color: '#059669',
      text: `Active — Last update ${relativeDate(lastUpdate)}`,
    },
    warning: {
      icon: AlertCircle,
      bg: '#FFFBEB',
      color: '#D97706',
      text: `Quiet — Last update ${relativeDate(lastUpdate)}`,
    },
    critical: {
      icon: X,
      bg: '#FEF2F2',
      color: '#DC2626',
      text: `Silent — No update in ${relativeDate(lastUpdate).replace(' ago','')}. Outreach sent ${formatDate(lastReachOut)}.`,
    },
    dark: {
      icon: X,
      bg: '#F3F4F6',
      color: '#1F2937',
      text: `Unresponsive — No update in 2+ years. No response to our outreach.`,
    },
  };
  const cfg = map[status.key];
  const Icon = cfg.icon;
  return (
    <div
      className="flex items-start gap-2 px-3 py-2 rounded-lg"
      style={{ background: cfg.bg, color: cfg.color }}
    >
      <Icon size={14} className="mt-0.5 shrink-0" />
      <span className="text-[12px] font-medium leading-snug">{cfg.text}</span>
    </div>
  );
}

function PortfolioCard({ company, invested, value }) {
  const status = getStatus(company.lastUpdate, company.raiseDate);
  const lastReachOut = company.nudges[company.nudges.length - 1]?.sentDate;
  const ret = invested > 0 ? ((value - invested) / invested) * 100 : 0;
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-card p-5 flex flex-col gap-4">
      <div>
        <div className="text-[15px] font-semibold text-ink-900">{company.name}</div>
        <div className="text-[12px] text-ink-500 mt-0.5 line-clamp-2">{company.tagline}</div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className="caption text-[10px]">Invested</div>
          <div className="text-[16px] font-semibold text-ink-900 tabular-nums mt-0.5">
            ${formatNumber(invested)}
          </div>
        </div>
        <div className="text-right">
          <div className="caption text-[10px]">Est. Value</div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-[16px] font-semibold text-ink-900 tabular-nums">
              ${formatNumber(value)}
            </span>
            <span
              className="text-[11px] font-medium tabular-nums"
              style={{ color: ret >= 0 ? '#059669' : '#DC2626' }}
            >
              {ret >= 0 ? '+' : ''}{ret.toFixed(0)}%
            </span>
          </div>
        </div>
      </div>
      <HealthBadge status={status} lastUpdate={company.lastUpdate} lastReachOut={lastReachOut} />
    </div>
  );
}

function FiniPanel({ variant, question, answer }) {
  const isImproved = variant === 'improved';
  return (
    <div
      className={`rounded-card border p-6 flex flex-col gap-4 ${isImproved ? 'border-brand/30 bg-brand-light/30' : 'border-[#E5E7EB] bg-[#FAFBFC]'}`}
    >
      <div className="flex items-center gap-2">
        {isImproved ? (
          <Sparkles size={14} style={{ color: '#09825E' }} />
        ) : (
          <Circle size={10} className="text-ink-400" />
        )}
        <span
          className="caption"
          style={isImproved ? { color: '#065A42' } : { color: '#6B7280' }}
        >
          {isImproved ? 'Issuer Pulse Response' : 'Standard Response'}
        </span>
      </div>

      <div>
        <div className="flex items-center gap-1.5 mb-1.5">
          <MessageCircle size={11} className="text-ink-400" />
          <span className="text-[11px] font-medium text-ink-500">Investor</span>
        </div>
        <div className="text-[13px] text-ink-700 italic leading-relaxed">"{question}"</div>
      </div>

      <div className="border-t border-[#E5E7EB]/60 pt-4">
        <div className="flex items-center gap-1.5 mb-1.5">
          <div
            className="w-4 h-4 rounded-full flex items-center justify-center"
            style={{ background: isImproved ? '#09825E' : '#9CA3AF' }}
          >
            <span className="text-white text-[8px] font-bold">F</span>
          </div>
          <span className="text-[11px] font-medium text-ink-500">Fini</span>
        </div>
        <div className={`text-[13px] leading-relaxed ${isImproved ? 'text-ink-900' : 'text-ink-700'}`}>
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function InvestorPreview({ companies }) {
  const portfolio = portfolioPicks
    .map((p) => {
      const c = companies.find((co) => co.id === p.id);
      return c ? { company: c, invested: p.invested, value: p.value } : null;
    })
    .filter(Boolean);

  const totalInvested = portfolio.reduce((s, p) => s + p.invested, 0);
  const totalValue = portfolio.reduce((s, p) => s + p.value, 0);
  const overallRet = ((totalValue - totalInvested) / totalInvested) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-[28px] font-semibold tracking-tighter2 text-ink-900">Your Portfolio</h1>
        <span className="text-[12px] text-ink-500 tabular-nums">
          {portfolio.length} investments
        </span>
      </div>

      {/* Portfolio summary */}
      <div className="bg-white border border-[#E5E7EB] rounded-card p-6 flex items-center justify-between">
        <div>
          <div className="caption">Estimated Value</div>
          <div className="flex items-baseline gap-3 mt-2">
            <span className="text-[28px] font-semibold tabular-nums tracking-tighter2">
              ${formatNumber(totalValue)}
            </span>
            <span
              className="text-[14px] font-medium tabular-nums"
              style={{ color: overallRet >= 0 ? '#059669' : '#DC2626' }}
            >
              {overallRet >= 0 ? '+' : ''}{overallRet.toFixed(1)}%
            </span>
          </div>
          <div className="text-[12px] text-ink-500 mt-1">
            ${formatNumber(totalInvested)} invested · {portfolio.length} companies
          </div>
        </div>
      </div>

      {/* Portfolio cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {portfolio.map((p) => (
          <PortfolioCard
            key={p.company.id}
            company={p.company}
            invested={p.invested}
            value={p.value}
          />
        ))}
      </div>

      {/* Fini response modes */}
      <div className="pt-4">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-[18px] font-semibold tracking-tighter2 text-ink-900">Fini Support</h2>
          <span className="text-[12px] text-ink-500">Investor question · Beno, Inc.</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <FiniPanel
            variant="current"
            question="What's happening with Beno? I invested $500 in their electric bike and haven't heard anything in over two years."
            answer="Thank you for reaching out! Communications from companies to their investors are the responsibility of the company. We encourage you to reach out to Beno directly through their company page. Is there anything else I can help with?"
          />
          <FiniPanel
            variant="improved"
            question="What's happening with Beno? I invested $500 in their electric bike and haven't heard anything in over two years."
            answer={`Here's what we know about Beno, Inc. Beno raised $948,397 from 734 investors in April 2022. Investor updates on Wefunder are posted by the company directly, and Beno has not posted one since their funding announcement. Our Investor Success team reached out to Beno on August 1, 2022, January 15, 2023, and July 1, 2023; none of our outreach received a response. Beno's profile now shows the date of their last investor communication so that's visible at a glance. Would you like me to notify you if Beno posts an update?`}
          />
        </div>
      </div>
    </div>
  );
}
