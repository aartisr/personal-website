import React from 'react';
import { METHODOLOGY_STEPS } from '../../data/portfolioData';
import { ShieldAlert, Compass, Lightbulb, Code2, FileCheck, ArrowRight } from 'lucide-react';

export const MethodologySection: React.FC = () => {
  return (
    <section id="method" className="py-16 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-2">
              <Compass className="w-3.5 h-3.5 mr-1 text-indigo-600" />
              Research & Engineering Method
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
              How Aarti Turns Community Challenges into Action
            </h2>
            <p className="mt-1 text-sm text-slate-700 max-w-2xl">
              A structured 4-phase discipline linking real human friction directly to responsible, evidence-led computational tools.
            </p>
          </div>

          <div className="text-xs text-slate-700 font-semibold bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-2xs self-start md:self-auto">
            Ethical Governance Protocol Active
          </div>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {METHODOLOGY_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-indigo-600 font-display">
                    {step.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-indigo-500 opacity-60 group-hover:scale-150 transition-transform" />
                </div>
                <h3 className="text-base font-bold text-slate-900 font-display leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-700 mt-2.5 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-[11px] font-bold text-indigo-600 group-hover:text-indigo-800">
                <span>Phase Rigor Checked</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
