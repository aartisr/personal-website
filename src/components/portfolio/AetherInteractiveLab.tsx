import React, { useState } from 'react';
import { 
  HeartHandshake, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  AlertCircle, 
  Download, 
  BookOpen,
  Calendar,
  Smile,
  Meh,
  Frown,
  Activity
} from 'lucide-react';

export const AetherInteractiveLab: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [academicPressure, setAcademicPressure] = useState<number>(3); // 1-5
  const [sleepHours, setSleepHours] = useState<number>(7); // 4-10
  const [habitStability, setHabitStability] = useState<number>(3); // 1-5
  const [peerSupport, setPeerSupport] = useState<number>(4); // 1-5
  const [primaryFocus, setPrimaryFocus] = useState<string>('Exam Preparation & Coursework');

  // Compute tier based on inputs
  const computeTier = () => {
    const stressScore = academicPressure * 2 + (8 - sleepHours) + (6 - habitStability) + (6 - peerSupport);
    if (stressScore <= 8) return { tier: 1, name: 'Tier 1: Resilient Equilibrium', color: 'emerald', desc: 'Healthy learning habits with strong baseline equilibrium.' };
    if (stressScore <= 13) return { tier: 2, name: 'Tier 2: Mild Friction / Habit Strain', color: 'blue', desc: 'Emerging workload pressure; recommended habit micro-adjustments.' };
    if (stressScore <= 18) return { tier: 3, name: 'Tier 3: Structural Fatigue', color: 'amber', desc: 'Chronic fatigue or scheduling bottlenecks; structured adult/counselor support recommended.' };
    return { tier: 4, name: 'Tier 4: Acute Overwhelm', color: 'rose', desc: 'High distress; immediate human counselor conversation and academic de-escalation pathway prioritized.' };
  };

  const currentResult = computeTier();

  return (
    <div className="bg-white rounded-3xl border border-indigo-200/80 shadow-md p-6 sm:p-8 relative overflow-hidden">
      {/* Top Banner with Strict Disclaimer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">
              Interactive Lab • Aether Framework
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-amber-600" />
              Non-Clinical Guidance Tool
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-1.5">
            Aether Student Resiliency Simulator
          </h3>
          <p className="text-xs text-slate-700 mt-1 max-w-2xl">
            Test the 3-step reflection pathway that translates "something feels hard" into a clear, adult-supported next step.
          </p>
        </div>

        {/* Live Step Badge */}
        <div className="flex items-center space-x-1.5 bg-slate-50 border border-slate-200 p-1.5 rounded-xl shrink-0">
          <button
            onClick={() => setStep(1)}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              step === 1 ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            1. Check-In
          </button>
          <button
            onClick={() => setStep(2)}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              step === 2 ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            2. 4-Tier Pathway
          </button>
          <button
            onClick={() => setStep(3)}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              step === 3 ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            3. Action Plan
          </button>
        </div>
      </div>

      {/* Step 1: Student Check-in Inputs */}
      {step === 1 && (
        <div className="py-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Academic Workload */}
            <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-200/80">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900">Current Academic Load / Exam Stress</label>
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  Level {academicPressure} / 5
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={academicPressure}
                onChange={(e) => setAcademicPressure(parseInt(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-700 mt-1">
                <span>1 (Light)</span>
                <span>3 (Moderate)</span>
                <span>5 (Intense / Final Exams)</span>
              </div>
            </div>

            {/* Sleep Hours */}
            <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-200/80">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900">Average Nightly Sleep</label>
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  {sleepHours} Hours
                </span>
              </div>
              <input
                type="range"
                min="4"
                max="10"
                value={sleepHours}
                onChange={(e) => setSleepHours(parseInt(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-700 mt-1">
                <span>4 hrs (Deficit)</span>
                <span>7 hrs (Target)</span>
                <span>10 hrs (Restorative)</span>
              </div>
            </div>

            {/* Habit Stability */}
            <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-200/80">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900">Study Habit Consistency</label>
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  Score {habitStability} / 5
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={habitStability}
                onChange={(e) => setHabitStability(parseInt(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-700 mt-1">
                <span>1 (Irregular / Procrastination)</span>
                <span>5 (Predictable Routine)</span>
              </div>
            </div>

            {/* Peer & Mentor Support */}
            <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-200/80">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900">Adult / Peer Support Access</label>
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  Rating {peerSupport} / 5
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={peerSupport}
                onChange={(e) => setPeerSupport(parseInt(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-700 mt-1">
                <span>1 (Isolated)</span>
                <span>5 (Strong Counseling / Mentorship)</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center px-5 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-xs"
            >
              <span>Analyze Resiliency Tier</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: 4-Tier Assessment Result */}
      {step === 2 && (
        <div className="py-6 space-y-6">
          <div className="p-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider block">
                Simulated Pathway Outcome
              </span>
              <h4 className="text-xl font-bold text-slate-900 font-display mt-0.5">
                {currentResult.name}
              </h4>
              <p className="text-xs text-slate-700 mt-1 max-w-xl">
                {currentResult.desc}
              </p>
            </div>

            <div className="px-4 py-2.5 bg-white border border-indigo-200 rounded-xl text-center shrink-0">
              <span className="text-[10px] font-bold text-slate-700 uppercase block">Guidance Step</span>
              <span className="text-base font-bold text-indigo-700">Tier {currentResult.tier} Action</span>
            </div>
          </div>

          {/* 4-Tier Comparison Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((t) => (
              <div
                key={t}
                className={`p-3.5 rounded-xl border text-xs transition-all ${
                  currentResult.tier === t
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs ring-2 ring-indigo-500/30'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <div className="font-bold mb-1">Tier {t}</div>
                <div className="text-[11px] opacity-90 leading-tight">
                  {t === 1 && 'Equilibrium: Maintain healthy habits'}
                  {t === 2 && 'Mild Friction: Micro-scheduling adjustments'}
                  {t === 3 && 'Fatigue: Teacher & counselor conference'}
                  {t === 4 && 'Acute Overwhelm: Crisis de-escalation'}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => setStep(1)}
              className="text-xs font-semibold text-slate-700 hover:text-slate-900"
            >
              ← Re-adjust Inputs
            </button>
            <button
              onClick={() => setStep(3)}
              className="inline-flex items-center px-5 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-xs"
            >
              <span>View Generated Action Plan</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Personalized Action Plan */}
      {step === 3 && (
        <div className="py-6 space-y-6">
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
              <div>
                <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider block">
                  Student Reflection Dossier
                </span>
                <h4 className="text-base font-bold text-slate-900">
                  Customized Next-Step Framework (Tier {currentResult.tier})
                </h4>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                Verified Safe Guidance
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Daily Habit Scaffolding */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2">
                <span className="text-xs font-bold text-slate-900 block flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
                  Habit Scaffolding Action
                </span>
                <ul className="text-xs text-slate-700 space-y-1.5">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                    <span>Block 45-minute focused study sprints followed by 10-minute non-screen recovery.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                    <span>Anchor sleep window to target at least 7.5 hours nightly for cognitive consolidation.</span>
                  </li>
                </ul>
              </div>

              {/* Counselor / Adult Conversation Pathway */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2">
                <span className="text-xs font-bold text-slate-900 block flex items-center">
                  <HeartHandshake className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
                  Suggested Counselor Starter
                </span>
                <p className="text-xs text-slate-700 italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  "I completed the Aether self-reflection and noticed my academic pressure is at Level {academicPressure}. I would like to review my assignment timeline together."
                </p>
              </div>
            </div>

            {/* Non-clinical boundary notice */}
            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-[11px] text-amber-900 flex items-start">
              <AlertCircle className="w-4 h-4 text-amber-600 mr-2 shrink-0 mt-0.5" />
              <span>
                <strong>Safeguard Notice:</strong> Aether is an evidence-led educational habit framework. If experiencing emergency medical or psychological distress, always contact school counseling or professional health resources immediately.
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center text-xs font-semibold text-slate-700 hover:text-slate-900"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" />
              <span>Restart Simulator</span>
            </button>

            <a
              href="/aether-student-resiliency-framework-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-xl hover:bg-indigo-100 transition-colors"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              <span>Download Official 2026 Framework PDF</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
