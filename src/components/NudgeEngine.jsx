import React, { useMemo, useState } from 'react';
import { Check, Mail, MessageSquare, AlertTriangle, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import { getStatus, formatMoney, formatNumber, formatDate, addDays } from '../utils.js';

function TimelineGap({ company }) {
  const raise = new Date(company.raiseDate);
  const last = company.lastUpdate ? new Date(company.lastUpdate) : raise;
  const today = new Date('2026-06-25');
  const totalSpan = today - raise;
  const silenceStart = (last - raise) / totalSpan;
  const status = getStatus(company.lastUpdate, company.raiseDate);

  return (
    <div className="mt-4">
      <div className="relative h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden">
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: `${silenceStart * 100}%`,
            right: 0,
            background: status.color,
            opacity: 0.85,
          }}
        />
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: 0,
            width: `${silenceStart * 100}%`,
            background: '#09825E',
            opacity: 0.5,
          }}
        />
      </div>
      <div className="flex justify-between mt-2 text-[11px] text-ink-500 tabular-nums">
        <span>Raise · {formatDate(company.raiseDate)}</span>
        <span>{company.lastUpdate ? `Last update · ${formatDate(company.lastUpdate)}` : 'No updates posted'}</span>
        <span>Today · Jun 25, 2026</span>
      </div>
    </div>
  );
}

function NudgeStage({ stage, company, sentNudge, isActive, onMarkSent }) {
  const stageMeta = {
    1: {
      title: 'Friendly Check-in',
      threshold: '90 days',
      tone: 'Warm and easy — make posting effortless',
      icon: Mail,
      accent: '#059669',
    },
    2: {
      title: 'Supportive Follow-up',
      threshold: '180 days',
      tone: 'Direct, but framed around the founder’s interest',
      icon: MessageSquare,
      accent: '#D97706',
    },
    3: {
      title: 'Transparency Notice',
      threshold: '365 days',
      tone: 'Honest about what happens next — not a threat',
      icon: AlertTriangle,
      accent: '#DC2626',
    },
  }[stage];

  const Icon = stageMeta.icon;
  const sent = !!sentNudge;
  const dimmed = !isActive && !sent;

  const subject = {
    1: `A quick update would mean a lot to your investors at ${company.name}`,
    2: `Your community at ${company.name} would still love to hear from you`,
    3: `A quick note from ${company.name} would help everyone`,
  }[stage];

  const body = {
    1: `Hi [Founder Name],

Hope you're well. Quick note — your ${formatNumber(company.investors)} investors on Wefunder haven't heard from you in about 90 days, and a short update from you would go a long way. Founders who keep their community in the loop tend to see stronger word-of-mouth, easier follow-on rounds, and more referrals when it's time to hire.

It really doesn't have to be long. Two or three sentences is plenty, and we've pre-filled a template you can post in under two minutes.

Post your update → [direct link]

Template (just swap in the brackets):
"Hey everyone — quick update from ${company.name}. Over the past few months, we've [one thing you shipped or learned]. We're currently focused on [one priority]. Thanks for backing us."

Anything we can help with on our side, just reply.

[Team Member Name]
Wefunder Investor Success`,
    2: `Hi [Founder Name],

Six months ago, ${formatNumber(company.investors)} investors put ${formatMoney(company.amountRaised)} behind your vision for ${company.name}. They believed in what you're building, and they'd still love to hear what you're working on.

We get it — building is all-consuming, and updates can feel low-priority when there's a fire to put out. But your community is one of your biggest long-term assets. Founders who keep their investors in the loop — even with rough news — build the kind of trust that helps when it's time to raise again, hire from your network, or ask for an intro.

A short update, even if things are hard, lands far better than silence. Investors respect honesty.

Post your update → [direct link]

Template if it helps:
"Hey everyone — it's been a while. Here's where ${company.name} stands today: [one sentence on current state]. What we're heads-down on right now: [one priority]. What's been hard: [optional — one sentence of honesty]. Thanks for sticking with us."

Anything we can do to make this easier, just reply.

[Team Member Name]
Wefunder Investor Success`,
    3: `Hi [Founder Name],

It's been over a year since your ${formatNumber(company.investors)} Wefunder investors heard from ${company.name}. They've started reaching out to us asking for an update, and honestly we don't have answers for them either.

We want to be upfront about what's next. Starting ${formatDate(addDays('2026-06-25', 30))}, your Wefunder profile will display the date of your last investor update alongside the rest of your company info. This isn't a penalty — it's context. Investor communication on Wefunder is between you and the people who backed you, and we want investors to see clearly where that line sits. It also protects your reputation: when investors can see when you last posted, they direct questions to the right place.

Posting a quick update removes this entirely. Two sentences is enough.

Post an update → [direct link]

If something is going on that's keeping you from communicating — a transition, a pivot, anything — please reply. We'd rather work with you than guess.

[Team Member Name]
Wefunder Investor Success`,
  }[stage];

  return (
    <div
      className={`bg-white border rounded-card overflow-hidden transition-all ${dimmed ? 'opacity-50' : ''}`}
      style={{ borderColor: '#E5E7EB' }}
    >
      <div className="flex items-center justify-between p-5 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: `${stageMeta.accent}15`, color: stageMeta.accent }}
          >
            <Icon size={16} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="caption text-ink-500">Stage {stage}</span>
              <span className="text-[12px] text-ink-400">· {stageMeta.threshold}</span>
            </div>
            <div className="text-[15px] font-semibold text-ink-900 mt-0.5">{stageMeta.title}</div>
          </div>
        </div>
        <div className="text-right">
          {sent ? (
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-status-healthy">
              <Check size={14} /> Sent {formatDate(sentNudge.sentDate)}
            </div>
          ) : isActive ? (
            <span className="text-[12px] text-ink-500">Ready to send</span>
          ) : (
            <span className="text-[12px] text-ink-400">Not yet triggered</span>
          )}
        </div>
      </div>
      <div className="px-5 py-4 bg-[#FAFBFC] border-b border-[#E5E7EB]">
        <div className="text-[11px] caption mb-2">Subject</div>
        <div className="text-[13px] font-medium text-ink-900">{subject}</div>
      </div>
      <div className="p-5">
        <pre className="text-[13px] text-ink-700 whitespace-pre-wrap font-sans leading-[1.65]">{body}</pre>
      </div>
      <div className="p-5 pt-0 flex items-center justify-between">
        <div className="text-[12px] text-ink-500">{stageMeta.tone}</div>
        {sent ? (
          <button
            disabled
            className="px-4 py-2 text-[13px] font-medium rounded-lg text-ink-500 bg-[#F3F4F6] cursor-not-allowed"
          >
            <span className="inline-flex items-center gap-1.5">
              <Check size={13} /> Sent on {formatDate(sentNudge.sentDate)}
            </span>
          </button>
        ) : (
          <button
            disabled={!isActive}
            onClick={() => isActive && onMarkSent(stage)}
            className={`px-4 py-2 text-[13px] font-medium rounded-lg transition-all ${
              isActive
                ? 'text-white bg-brand hover:bg-brand-dark'
                : 'text-ink-400 bg-[#F3F4F6] cursor-not-allowed'
            }`}
          >
            Mark as Sent
          </button>
        )}
      </div>
    </div>
  );
}

function CompanyListItem({ company, selected, onClick }) {
  const status = getStatus(company.lastUpdate, company.raiseDate);
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 border-b border-[#E5E7EB] transition-colors ${
        selected ? 'bg-brand-light/40' : 'hover:bg-[#F9FAFB]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-[14px] text-ink-900 truncate">{company.name}</div>
          <div className="text-[12px] text-ink-500 truncate mt-0.5">{company.sector}</div>
        </div>
        <StatusBadge status={status} size="sm" />
      </div>
      <div className="mt-2 flex items-center justify-between text-[12px] text-ink-500 tabular-nums">
        <span>{formatMoney(company.amountRaised)} · {formatNumber(company.investors)} investors</span>
        <span className={`${status.daysSilent > 180 ? 'font-semibold text-ink-900' : ''}`}>
          {formatNumber(status.daysSilent)}d silent
        </span>
      </div>
    </button>
  );
}

export default function NudgeEngine({ companies, selectedId, onSelectCompany, onMarkSent }) {
  const candidateCompanies = useMemo(() => {
    return companies
      .map((c) => ({ ...c, status: getStatus(c.lastUpdate, c.raiseDate) }))
      .filter((c) => c.status.key !== 'healthy')
      .sort((a, b) => b.status.daysSilent - a.status.daysSilent);
  }, [companies]);

  const selected = useMemo(
    () => companies.find((c) => c.id === selectedId) || candidateCompanies[0],
    [companies, selectedId, candidateCompanies]
  );

  if (!selected) {
    return (
      <div className="bg-white border border-[#E5E7EB] rounded-card p-12 text-center text-ink-500">
        No companies require outreach at this time.
      </div>
    );
  }

  const selectedStatus = getStatus(selected.lastUpdate, selected.raiseDate);
  const daysSilent = selectedStatus.daysSilent;

  const stage1 = selected.nudges.find((n) => n.stage === 1);
  const stage2 = selected.nudges.find((n) => n.stage === 2);
  const stage3 = selected.nudges.find((n) => n.stage === 3);

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-[28px] font-semibold tracking-tighter2 text-ink-900">Nudge Engine</h1>
        <span className="text-[12px] text-ink-500 tabular-nums">
          {candidateCompanies.length} companies need outreach
        </span>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left: company list */}
        <div className="col-span-12 lg:col-span-5 bg-white border border-[#E5E7EB] rounded-card overflow-hidden">
          <div className="px-4 py-3 border-b border-[#E5E7EB] flex items-center justify-between">
            <span className="caption">Needs Outreach</span>
            <span className="text-[12px] text-ink-500">{candidateCompanies.length}</span>
          </div>
          <div className="max-h-[720px] overflow-y-auto">
            {candidateCompanies.map((c) => (
              <CompanyListItem
                key={c.id}
                company={c}
                selected={c.id === selected.id}
                onClick={() => onSelectCompany(c.id)}
              />
            ))}
          </div>
        </div>

        {/* Right: detail */}
        <div className="col-span-12 lg:col-span-7 space-y-4">
          <div className="bg-white border border-[#E5E7EB] rounded-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <h2 className="text-[22px] font-semibold tracking-tighter2 text-ink-900">{selected.name}</h2>
                  <StatusBadge status={selectedStatus} />
                </div>
                <p className="text-[14px] text-ink-500 mt-1">{selected.tagline}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-[13px] text-ink-700">
                  <span><span className="text-ink-500">Sector · </span>{selected.sector}</span>
                  <span className="tabular-nums"><span className="text-ink-500">Raised · </span>{formatMoney(selected.amountRaised)}</span>
                  <span className="tabular-nums"><span className="text-ink-500">Investors · </span>{formatNumber(selected.investors)}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div
                  className="text-[36px] font-semibold leading-none tabular-nums"
                  style={{ color: selectedStatus.color }}
                >
                  {formatNumber(daysSilent)}
                </div>
                <div className="text-[11px] caption mt-1">days silent</div>
              </div>
            </div>
            <TimelineGap company={selected} />
          </div>

          {/* Communication Timeline */}
          <div className="bg-white border border-[#E5E7EB] rounded-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={14} className="text-ink-500" />
              <span className="caption">Communication Timeline</span>
            </div>
            <div className="relative pl-6">
              <div className="absolute left-[7px] top-1 bottom-1 w-px bg-[#E5E7EB]" />
              <TimelineEntry
                date={selected.raiseDate}
                title="Raise Completed"
                detail={`${formatMoney(selected.amountRaised)} from ${formatNumber(selected.investors)} investors`}
                color="#09825E"
              />
              {selected.lastUpdate && (
                <TimelineEntry
                  date={selected.lastUpdate}
                  title="Update Posted"
                  detail="Founder posted an investor update"
                  color="#059669"
                />
              )}
              {selected.nudges.map((n) => (
                <TimelineEntry
                  key={n.stage}
                  date={n.sentDate}
                  title={`Stage ${n.stage} ${['Check-in', 'Follow-up', 'Escalation'][n.stage - 1]} Sent`}
                  detail={n.response ? 'Company Responded' : 'No Response'}
                  color={['#059669', '#D97706', '#DC2626'][n.stage - 1]}
                />
              ))}
            </div>
          </div>

          {/* Stages */}
          <div className="space-y-4">
            <NudgeStage
              stage={1}
              company={selected}
              sentNudge={stage1}
              isActive={daysSilent >= 90}
              onMarkSent={(s) => onMarkSent(selected.id, s)}
            />
            <NudgeStage
              stage={2}
              company={selected}
              sentNudge={stage2}
              isActive={daysSilent >= 180 && !!stage1}
              onMarkSent={(s) => onMarkSent(selected.id, s)}
            />
            <NudgeStage
              stage={3}
              company={selected}
              sentNudge={stage3}
              isActive={daysSilent >= 365 && !!stage2}
              onMarkSent={(s) => onMarkSent(selected.id, s)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineEntry({ date, title, detail, color }) {
  return (
    <div className="relative mb-4 last:mb-0">
      <span
        className="absolute -left-6 top-1.5 inline-block rounded-full ring-4 ring-white"
        style={{ width: 8, height: 8, background: color }}
      />
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-[13px] font-medium text-ink-900">{title}</div>
        <div className="text-[12px] text-ink-500 tabular-nums shrink-0">{formatDate(date)}</div>
      </div>
      <div className="text-[12px] text-ink-500 mt-0.5">{detail}</div>
    </div>
  );
}
