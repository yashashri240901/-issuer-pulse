import React, { useState } from 'react';
import Header from './components/Header.jsx';
import CommandCenter from './components/CommandCenter.jsx';
import NudgeEngine from './components/NudgeEngine.jsx';
import InvestorPreview from './components/InvestorPreview.jsx';
import { sampleCompanies, TODAY } from './data.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('command');
  const [companies, setCompanies] = useState(sampleCompanies);
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);

  const handleSelectCompany = (id) => {
    setSelectedCompanyId(id);
    setActiveTab('nudge');
  };

  const handleMarkSent = (companyId, stage) => {
    const todayStr = TODAY.toISOString().slice(0, 10);
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== companyId) return c;
        const existing = c.nudges.find((n) => n.stage === stage);
        if (existing) return c;
        return {
          ...c,
          nudges: [...c.nudges, { stage, sentDate: todayStr, response: false }].sort(
            (a, b) => a.stage - b.stage
          ),
        };
      })
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-[1280px] mx-auto px-8 py-8">
        {activeTab === 'command' && (
          <CommandCenter companies={companies} onSelectCompany={handleSelectCompany} />
        )}
        {activeTab === 'nudge' && (
          <NudgeEngine
            companies={companies}
            selectedId={selectedCompanyId}
            onSelectCompany={setSelectedCompanyId}
            onMarkSent={handleMarkSent}
          />
        )}
        {activeTab === 'investor' && <InvestorPreview companies={companies} />}
      </main>
    </div>
  );
}
