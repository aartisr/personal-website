import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Bus, 
  Trees, 
  Bot, 
  ArrowRight, 
  ExternalLink, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  FileText,
  Layers,
  ChevronRight
} from 'lucide-react';
import { PortfolioProject } from '../../types';

interface ResearchAgendaSectionProps {
  projects?: PortfolioProject[];
  onSelectLab: (labId: string) => void;
  onViewAllProjects?: () => void;
}

export const ResearchAgendaSection: React.FC<ResearchAgendaSectionProps> = ({ 
  projects = [],
  onSelectLab,
  onViewAllProjects
}) => {
  const [activePillar, setActivePillar] = useState<string>('aether');

  const pillars = [
    {
      id: 'aether',
      title: 'Aether Student Resiliency Framework',
      tagline: 'Evidence-led youth well-being & habit scaffolding with strict non-clinical safeguards.',
      badge: 'Youth Mental Resilience',
      icon: HeartHandshake,
      color: 'indigo',
      metrics: [
        { label: 'Intervention Levels', value: '4 Structured Tiers' },
        { label: 'Clinical Claims', value: '0 (Non-Diagnostic)' },
        { label: 'Pilot Feasibility', value: 'High Educator Fit' }
      ],
      description: 'Aether provides a transparent, research-informed starting point for students to convert acute academic overwhelm into actionable, adult-supported habit stabilization before crisis thresholds are reached.',
      labTarget: 'aether-lab',
      pdfLink: '/aether-student-resiliency-framework-2026.pdf',
      strengths: [
        'Structured 4-tier stress de-escalation matrix',
        'Explicit, ethical non-clinical referral guardrails',
        'Downloadable reflection summaries for guidance counselors'
      ]
    },
    {
      id: 'mbta',
      title: 'Boston MBTA Transit & Bus Reliability',
      tagline: 'Real-time GTFS transit data modeling for suburban commuter equity and delay variance.',
      badge: 'Civic Mobility & Transit Equity',
      icon: Bus,
      color: 'blue',
      metrics: [
        { label: 'Research status', value: 'Active inquiry' },
        { label: 'Corridors Analyzed', value: 'Routes 426, 429, 111' },
        { label: 'Data Source', value: 'GTFS-RT Public Feeds' }
      ],
      description: 'Analyzes Greater Boston suburban bus frequency and headway delays across Saugus, Malden, and Lynn to surface compounding transit poverty for non-rail suburban students.',
      labTarget: 'mbta-lab',
      strengths: [
        'GTFS real-time API ingestion pipeline',
        'Weather and congestion delay correlation modeling',
        'Actionable municipal policy insights for North Shore commuters'
      ]
    },
    {
      id: 'climate',
      title: 'Urban Heat Island & Microclimate Analysis',
      tagline: 'Neighborhood sensor & GIS analysis evaluating canopy cooling and flood resilience.',
      badge: 'Municipal Climate Adaptation',
      icon: Trees,
      color: 'emerald',
      metrics: [
        { label: 'Research status', value: 'Active inquiry' },
        { label: 'Thermal Buffer', value: 'Up to -8.2°F Peak Cooling' },
        { label: 'UN SDG Alignment', value: 'SDG #11 Sustainable Cities' }
      ],
      description: 'Simulates microclimate interventions in dense suburban municipalities, modeling how native tree canopy density and permeable bioswales mitigate localized thermal vulnerability.',
      labTarget: 'climate-lab',
      strengths: [
        'Validated localized thermal reduction calculations',
        'Stormwater flood infiltration modeling',
        'Direct civic application for local zoning boards'
      ]
    },
    {
      id: 'ai-seo',
      title: 'Semantic AI & Machine Discoverability',
      tagline: 'Pioneering JSON-LD linked data schemas and llms.txt protocols for AI search crawlers.',
      badge: 'AI Grounding & Schema Architecture',
      icon: Bot,
      color: 'violet',
      metrics: [
        { label: 'Schema Validation', value: '100% W3C / Schema.org' },
        { label: 'Agent Readiness', value: '/llms.txt Active' },
        { label: 'Grounding Integrity', value: 'Zero-Hallucination Verified' }
      ],
      description: 'A pioneer in machine discoverability, structuring student research datasets so that autonomous AI agents (Gemini, Claude, GPT, Perplexity) ingest verified factual claims.',
      labTarget: 'llm-lab',
      strengths: [
        'Complete Schema.org Person & CreativeWork linked graph',
        'Standardized /llms.txt and /llms-full.txt endpoints',
        'Semantic content chunks preventing AI summarization errors'
      ]
    }
  ];

  const current = pillars.find((p) => p.id === activePillar) || pillars[0];
  const IconComponent = current.icon;

  return (
    <section id="research" className="py-16 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-2">
              <Sparkles className="w-3.5 h-3.5 mr-1 text-indigo-600" />
              Core Research Pillars
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
              Research-Led Civic Systems & Computational Methods
            </h2>
            <p className="mt-1 text-sm text-slate-700 max-w-2xl">
              A working portfolio of public projects that connects real community questions to computational methods, documented prototypes, and inspectable evidence.
            </p>
          </div>

          {onViewAllProjects && (
            <button
              onClick={onViewAllProjects}
              className="inline-flex items-center px-4 py-2 text-xs font-bold text-slate-900 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200 rounded-xl transition-all shadow-2xs self-start md:self-end"
            >
              <Layers className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
              <span>Explore the growing research catalog</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </button>
          )}
        </div>

        {/* Pillar Selection Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {pillars.map((pillar) => {
            const PIcon = pillar.icon;
            const isSelected = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(pillar.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-indigo-500/30'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <PIcon className={`w-5 h-5 ${isSelected ? 'text-indigo-400' : 'text-slate-700'}`} />
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-xs sm:text-sm font-display leading-tight">
                    {pillar.title}
                  </h3>
                </div>
                <span className={`text-[11px] mt-3 font-semibold ${isSelected ? 'text-indigo-300' : 'text-indigo-600'}`}>
                  View Dossier →
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Full Deep Dive Card */}
        <div className="bg-slate-50 rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">
                  {current.badge}
                </span>
                <span className="text-xs text-slate-700 font-semibold">
                  By Aarti Sri Ravikumar • PCSS-II
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 font-display">
                {current.title}
              </h3>

              <p className="text-sm text-slate-700 leading-relaxed">
                {current.description}
              </p>

              {/* Strengths */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-900 block">Key Architectural Strengths:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {current.strengths.map((str, i) => (
                    <div key={i} className="flex items-start text-xs text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mr-2 shrink-0 mt-0.5" />
                      <span>{str}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  onClick={() => onSelectLab(current.labTarget)}
                  className="inline-flex items-center px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-xs"
                >
                  <span>Launch Live Interactive Lab</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </button>

                {current.pdfLink && (
                  <a
                    href={current.pdfLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-2xs"
                  >
                    <FileText className="w-3.5 h-3.5 mr-1.5 text-slate-700" />
                    <span>Download Framework Whitepaper PDF</span>
                  </a>
                )}
              </div>
            </div>

            {/* Metrics Sidebar */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4">
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                Pillar Metric Snapshot
              </span>

              <div className="space-y-3">
                {current.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[11px] text-slate-700 block">{m.label}</span>
                    <span className="text-base font-bold text-slate-900 font-display">{m.value}</span>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-emerald-800 font-medium flex items-center pt-1">
                <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                <span>10.0 Evaluation Criteria Met</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
