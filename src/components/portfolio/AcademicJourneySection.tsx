import React from 'react';
import { JOURNEY_MILESTONES } from '../../data/portfolioData';
import { Milestone, Calendar, MapPin, CheckCircle2, GitCommit, FileText } from 'lucide-react';

export const AcademicJourneySection: React.FC = () => {
  return (
    <section id="journey" className="py-16 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-2">
            <Milestone className="w-3.5 h-3.5 mr-1 text-indigo-600" />
            Milestone Timeline
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            Academic Journey & Research Progress Signals
          </h2>
          <p className="mt-1 text-sm text-slate-700 max-w-2xl">
            Trace the evolution of research questions, computational artifacts, and student leadership from 2024 to present.
          </p>
        </div>

        <div className="relative border-l-2 border-indigo-200 ml-4 sm:ml-6 space-y-10 pl-6 sm:pl-8">
          {JOURNEY_MILESTONES.map((m, idx) => (
            <div key={idx} className="relative group">
              {/* Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-indigo-600 group-hover:scale-125 transition-transform" />

              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-2xs hover:border-indigo-300 hover:shadow-sm transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {m.period}
                  </span>
                  <span className="text-xs text-slate-700 flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-slate-700" />
                    {m.institution}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 font-display">
                  {m.title}
                </h3>
                <span className="text-xs font-semibold text-indigo-700 block mt-0.5">
                  {m.role}
                </span>

                <p className="text-xs text-slate-700 mt-2.5 leading-relaxed">
                  {m.description}
                </p>

                {/* Key Artifact Badges */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-700 uppercase">Shipped Artifacts:</span>
                  {m.artifacts.map((art, aIdx) => (
                    <span
                      key={aIdx}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {art}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
