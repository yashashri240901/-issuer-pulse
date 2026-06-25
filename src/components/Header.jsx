import React from 'react';
import { TODAY } from '../data.js';

const TABS = [
  { key: 'command', label: 'Command Center' },
  { key: 'nudge', label: 'Nudge Engine' },
  { key: 'investor', label: 'Investor View' },
];

const TODAY_LABEL = TODAY.toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

export default function Header({ activeTab, onTabChange }) {
  return (
    <header className="border-b border-[#E5E7EB] bg-white sticky top-0 z-20">
      <div className="max-w-[1280px] mx-auto px-8 pt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="pulse-dot inline-block rounded-full"
              style={{ width: 8, height: 8, background: '#09825E' }}
            />
            <span className="text-[18px] font-semibold tracking-[-0.02em] text-ink-900">
              Issuer Pulse
            </span>
            <span className="ml-2 text-[12px] text-ink-500">Investor Success</span>
          </div>
          <span className="text-[12px] text-ink-400 tabular-nums">{TODAY_LABEL}</span>
        </div>
        <nav className="flex gap-1 mt-5">
          {TABS.map((tab) => {
            const active = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                onClick={() => onTabChange(tab.key)}
                className={`relative px-4 py-3 text-[14px] font-medium transition-colors ${
                  active ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
                }`}
              >
                {tab.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-px h-0.5"
                    style={{ background: '#09825E' }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
