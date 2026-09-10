import React from 'react';
import { ShieldCheck, HeartHandshake, FileText, CheckCircle2, AlertCircle, ExternalLink, ArrowRight, BookOpen, Users, Compass } from 'lucide-react';

interface AetherFrameworkSectionProps {
  onOpenLab: () => void;
}

export const AetherFrameworkSection: React.FC<AetherFrameworkSectionProps> = ({ onOpenLab }) => {
  return (
    <section id="aether" className="py-16 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
              <HeartHandshake className="w-3.5 h-3.5 mr-1 text-indigo-600" />
              Flagship Student Well-Being Initiative
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Aether Student Resiliency Framework (2026)
            </h2>
            <p className="text-base text-slate-700 leading-relaxed max-w-3xl">
              Every student encounters moments of academic and personal overwhelm. Aether transforms ambiguity into structured, human-supported next steps without making clinical or diagnostic claims.
            </p>

            {/* Proof Points */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <span className="text-2xl sm:text-3xl font-black text-indigo-600 font-display">3</span>
                <span className="text-xs text-slate-700 font-semibold block mt-0.5">Steps to a Clear Conversation</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <span className="text-2xl sm:text-3xl font-black text-emerald-600 font-display">1</span>
                <span className="text-xs text-slate-700 font-semibold block mt-0.5">Human-Supported Next Step</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <span className="text-2xl sm:text-3xl font-black text-slate-900 font-display">0</span>
                <span className="text-xs text-slate-700 font-semibold block mt-0.5">Clinical Claims (Safe by Design)</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={onOpenLab}
                className="inline-flex items-center px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-xs"
              >
                <span>Launch Interactive Resiliency Lab</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>

              <a
                href="/aether-student-resiliency-framework-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-2xs"
              >
                <FileText className="w-4 h-4 mr-1.5 text-slate-700" />
                <span>Read 2026 Framework PDF</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1.5 text-slate-700" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-indigo-900 text-white rounded-3xl p-6 sm:p-7 space-y-4 shadow-xl">
            <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Ethical Charter & Safeguards</span>
            </div>

            <h3 className="text-lg font-bold font-display leading-snug">
              Why Non-Clinical Boundaries Matter
            </h3>

            <p className="text-xs text-slate-200 leading-relaxed">
              Student software must never attempt automated psychological diagnosis. Aether operates purely as an educational scaffolding and habit-tracking bridge between students, guidance counselors, and parents.
            </p>

            <div className="space-y-2 pt-2 border-t border-indigo-800/80 text-xs text-slate-200">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Peer-tested habit scheduling</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Explicit crisis escalation referrals</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero telemetry selling or tracking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
