import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/auditData';
import { ProjectAudit } from '../types';
import { 
  ShieldCheck, 
  Sparkles, 
  Code, 
  ExternalLink, 
  Compass, 
  Layers, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';

export const ProjectDeepDive: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PORTFOLIO_PROJECTS[0].id);

  const selectedProject = PORTFOLIO_PROJECTS.find(p => p.id === selectedProjectId) || PORTFOLIO_PROJECTS[0];

  return (
    <section id="projects" className="py-12 bg-slate-50 border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 mb-2">
            Flagship Project Deep Dives
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            In-Depth Reviews of ai-aarti.com Initiatives
          </h2>
          <p className="mt-1 text-sm text-slate-700 max-w-3xl">
            A granular examination of the architectural decisions, civic value, safety guardrails, and upgrade roadmaps for each featured platform.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {PORTFOLIO_PROJECTS.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setSelectedProjectId(proj.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedProjectId === proj.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{proj.title}</span>
              <span className={`px-2 py-0.5 rounded-md text-[10px] ${
                selectedProjectId === proj.id ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-700'
              }`}>
                {proj.score.toFixed(1)}/10
              </span>
            </button>
          ))}
        </div>

        {/* Selected Project Detailed Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {selectedProject.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5" />
                  {selectedProject.status}
                </span>
                {selectedProject.disclaimerVerified && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 flex items-center">
                    <ShieldCheck className="w-3 h-3 mr-1 text-amber-600" />
                    Non-Clinical Safety Verified
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 font-display">
                {selectedProject.title}
              </h3>
              <p className="text-sm font-medium text-slate-700 mt-1">
                {selectedProject.subtitle}
              </p>
              <p className="text-sm text-slate-700 mt-3 leading-relaxed max-w-3xl">
                {selectedProject.summary}
              </p>
            </div>

            {/* Score Box */}
            <div className="flex w-full min-w-0 shrink-0 items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center lg:w-auto lg:min-w-[160px] lg:flex-col lg:justify-center">
              <div>
                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                  Project Grade
                </span>
                <span className="text-3xl font-black text-indigo-600 font-display">
                  {selectedProject.score.toFixed(1)}
                </span>
                <span className="text-xs text-slate-700 font-semibold block">out of 10.0</span>
              </div>
              <div className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md mt-2">
                Exemplary Scope
              </div>
            </div>
          </div>

          {/* Key Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-b border-slate-100">
            {selectedProject.impactMetrics.map((metric, i) => (
              <div key={i} className="p-4 bg-slate-50/70 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-700 font-medium block">{metric.label}</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">{metric.value}</span>
              </div>
            ))}
          </div>

          {/* Strengths & Roadmap */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            {/* Left: Key Architectural Strengths */}
            <div>
              <div className="flex items-center space-x-2 text-sm font-bold text-slate-900 mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Core Engineering & Design Strengths</span>
              </div>
              <ul className="space-y-2.5">
                {selectedProject.keyStrengths.map((str, idx) => (
                  <li key={idx} className="flex items-start text-xs text-slate-700 leading-relaxed bg-slate-50/50 p-2.5 rounded-lg border border-slate-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-2.5 shrink-0" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Pills */}
              <div className="mt-5">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Observed Tech Stack & Protocols
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

              {/* Right: Next improvements */}
            <div className="bg-indigo-50/40 rounded-2xl p-5 border border-indigo-100">
              <div className="flex items-center space-x-2 text-sm font-bold text-indigo-950 mb-2">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Next-Level Enhancements (Path to 10.0)</span>
              </div>
              <p className="text-xs text-indigo-900/80 mb-4">
                Recommended actionable upgrades to elevate this initiative into nationally published research:
              </p>

              <ul className="space-y-3">
                {selectedProject.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-indigo-100/80 shadow-2xs">
                    <ArrowRight className="w-3.5 h-3.5 text-indigo-600 mr-2 shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
