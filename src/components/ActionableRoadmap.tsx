import React from 'react';
import { ROADMAP_RECOMMENDATIONS } from '../data/auditData';
import { Target, CheckCircle2, ArrowRight, Sparkles, Flag, Rocket } from 'lucide-react';

export const ActionableRoadmap: React.FC = () => {
  return (
    <section id="roadmap" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 mb-2">
          <Target className="w-3.5 h-3.5 mr-1" />
          The Path to Perfection
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
          How ai-aarti.com Can Achieve a Flawless 10.0 / 10.0
        </h2>
        <p className="mt-1 text-sm text-slate-700 max-w-3xl">
          Actionable, high-leverage enhancements designed for Aarti Sri Ravikumar to elevate her platform from outstanding (9.2) to nationally definitive (10.0).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ROADMAP_RECOMMENDATIONS.map((rec, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-indigo-300 hover:shadow-md transition-all relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/50 rounded-bl-full -z-0 pointer-events-none group-hover:bg-indigo-100/50 transition-colors" />

            <div>
              <div className="flex items-center justify-between mb-3 z-10 relative">
                <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center font-display">
                  {index + 1}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {rec.impact}
                </span>
              </div>

              <div className="flex items-center space-x-2 text-[11px] font-semibold text-slate-700 mb-1">
                <span className="text-emerald-800">{rec.status}</span>
                <span>•</span>
                <span>{rec.timeframe}</span>
              </div>

              <h3 className="text-base font-bold text-slate-900 leading-snug font-display mt-1">
                {rec.step}
              </h3>

              <p className="text-xs text-slate-700 mt-2.5 leading-relaxed">
                {rec.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-indigo-600 group-hover:text-indigo-800 transition-colors">
              <span>Read Implementation Blueprint</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Summary Banner */}
      <div className="mt-8 p-6 bg-gradient-to-r from-indigo-900 to-slate-900 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-white/10 rounded-2xl shrink-0">
            <Rocket className="w-6 h-6 text-indigo-300" />
          </div>
          <div>
            <h4 className="text-base font-bold font-display">
              Ready to Export Official Audit Dossier?
            </h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Print or download the formatted executive summary for college admissions, scholarship juries, or mentor reviews.
            </p>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 bg-white text-slate-900 text-xs font-bold rounded-xl hover:bg-slate-100 transition-colors shrink-0 shadow-sm"
        >
          Print / Save PDF Dossier
        </button>
      </div>
    </section>
  );
};
