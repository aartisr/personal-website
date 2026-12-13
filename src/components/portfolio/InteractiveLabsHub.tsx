import React, { useState } from 'react';
import { AetherInteractiveLab } from './AetherInteractiveLab';
import { MBTAInteractiveExplorer } from './MBTAInteractiveExplorer';
import { ClimateResilienceLab } from './ClimateResilienceLab';
import { LLMDiscoverabilityViewer } from './LLMDiscoverabilityViewer';
import { Sparkles, HeartHandshake, Bus, Trees, Bot, Award, Play } from 'lucide-react';

interface InteractiveLabsHubProps {
  activeLabTab?: string;
  onTabChange?: (tab: string) => void;
  pageEyebrow?: string;
  pageTitle?: string;
  pageDescription?: string;
}

export const InteractiveLabsHub: React.FC<InteractiveLabsHubProps> = ({
  activeLabTab = 'aether-lab',
  onTabChange,
  pageEyebrow = 'Interactive research sandboxes',
  pageTitle = 'Live Research Sandboxes & Interactive Simulators',
  pageDescription = "Interact with the models, guardrails, and data workflows behind Aarti Sri Ravikumar's public research projects.",
}) => {
  const [internalTab, setInternalTab] = useState<string>(activeLabTab);

  const currentTab = onTabChange ? activeLabTab : internalTab;
  const setTab = onTabChange || setInternalTab;

  const labs = [
    {
      id: 'aether-lab',
      label: 'Aether Resiliency Lab',
      badge: 'Mental Wellness Scaffolding',
      icon: HeartHandshake,
      description: '3-step student habit reflection & non-clinical action planner.'
    },
    {
      id: 'mbta-lab',
      label: 'MBTA Transit Explorer',
      badge: 'Transit research',
      icon: Bus,
      description: 'Real-time Boston bus headway & commuter delay simulator.'
    },
    {
      id: 'climate-lab',
      label: 'Urban Climate Lab',
      badge: 'Climate research',
      icon: Trees,
      description: 'Canopy density, thermal cooling & stormwater flood model.'
    },
    {
      id: 'llm-lab',
      label: 'Semantic AI & Schema',
      badge: 'LLM Legibility Protocol',
      icon: Bot,
      description: 'Live JSON-LD schema & llms.txt autonomous agent inspector.'
    }
  ];

  return (
    <section id="interactive-labs" className="site-light-section py-16 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300 mb-2">
              <Play className="w-3.5 h-3.5 mr-1 text-emerald-600 fill-emerald-600" />
              {pageEyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
              {pageTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-700 max-w-2xl">
              {pageDescription}
            </p>
          </div>

          <div className="flex w-fit max-w-full items-center space-x-1.5 text-xs text-indigo-700 font-bold bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-xl">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span className="truncate">Interactive Sandbox Mode Active</span>
          </div>
        </div>

        {/* Labs Tab Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {labs.map((lab) => {
            const Icon = lab.icon;
            const isSelected = currentTab === lab.id;
            return (
              <button
                key={lab.id}
                onClick={() => setTab(lab.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-indigo-500/30'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-indigo-400' : 'text-slate-700'}`} />
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {lab.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-xs sm:text-sm font-display">
                    {lab.label}
                  </h3>
                </div>
                <p className={`text-[11px] mt-2 line-clamp-2 ${isSelected ? 'text-slate-300' : 'text-slate-700'}`}>
                  {lab.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Render Active Lab */}
        <div className="transition-all duration-300">
          {currentTab === 'aether-lab' && <AetherInteractiveLab />}
          {currentTab === 'mbta-lab' && <MBTAInteractiveExplorer />}
          {currentTab === 'climate-lab' && <ClimateResilienceLab />}
          {currentTab === 'llm-lab' && <LLMDiscoverabilityViewer />}
        </div>
      </div>
    </section>
  );
};
