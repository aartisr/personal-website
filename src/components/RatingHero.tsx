import React from 'react';
import { Award, ShieldAlert, Sparkles, TrendingUp, CheckCircle, Star, ArrowUpRight, School, BookCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface RatingHeroProps {
  score: number;
  onNavigateToMatrix: () => void;
  onNavigateToCustomizer: () => void;
}

export const RatingHero: React.FC<RatingHeroProps> = ({
  score,
  onNavigateToMatrix,
  onNavigateToCustomizer,
}) => {
  // Determine verdict based on score
  const getRatingBadge = (val: number) => {
    if (val >= 9.0) return { label: 'Strong across reviewed dimensions', color: 'bg-emerald-50 text-emerald-800 border-emerald-300' };
    if (val >= 8.0) return { label: 'Well-developed foundation', color: 'bg-blue-50 text-blue-800 border-blue-300' };
    if (val >= 7.0) return { label: 'Developing foundation', color: 'bg-amber-50 text-amber-800 border-amber-300' };
    return { label: 'Areas for further development', color: 'bg-slate-50 text-slate-800 border-slate-300' };
  };

  const badge = getRatingBadge(score);
  const percentage = (score / 10) * 100;
  const strokeDashoffset = 283 - (283 * percentage) / 100;

  return (
    <div className="site-light-section border-b border-slate-200/80 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Breadcrumb / Subject Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex max-w-full items-center space-x-2 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            <School className="w-3.5 h-3.5" />
            <span className="truncate">Pioneer Charter School of Science II (PCSS-II) • Saugus, MA</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-700 font-medium">Evaluation Date:</span>
            <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-md">
              September 2026 quality review
            </span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Big Score Visualizer */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm relative overflow-hidden">
            {/* Background ambient glow */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Track */}
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="text-slate-100"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                />
                {/* Benchmark Indicator Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="text-amber-300/40"
                  strokeWidth="8"
                  strokeDasharray="283"
                  strokeDashoffset={283 - (283 * 62) / 100}
                  stroke="currentColor"
                  fill="transparent"
                  strokeLinecap="round"
                />
                {/* Active Dynamic Score Ring */}
                <motion.circle
                  initial={{ strokeDashoffset: 283 }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  cx="50"
                  cy="50"
                  r="42"
                  className="text-indigo-600"
                  strokeWidth="8"
                  strokeDasharray="283"
                  stroke="currentColor"
                  fill="transparent"
                  strokeLinecap="round"
                />
              </svg>

              {/* Center Content */}
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-extrabold text-slate-900 tracking-tight font-display">
                  {score.toFixed(1)}
                </span>
                <span className="text-xs font-semibold text-slate-700 tracking-wider uppercase mt-0.5">
                  out of 10.0
                </span>
                <div className="flex items-center text-amber-500 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(score / 2)
                          ? 'fill-amber-400 text-amber-400'
                          : i < score / 2
                          ? 'fill-amber-200 text-amber-400'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Verdict Chip */}
            <div className={`mt-4 px-3.5 py-1 rounded-full text-xs font-bold border ${badge.color}`}>
              {badge.label}
            </div>

            {/* Benchmark vs Standard High School Portfolios */}
            <div className="w-full mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="text-slate-700">
                <span className="block text-[11px] font-medium text-slate-700">Student Avg:</span>
                <span className="font-semibold text-slate-700">6.2 / 10</span>
              </div>
              <div className="text-right">
                <span className="block text-[11px] font-medium text-emerald-800">Delta Advantage:</span>
                <span className="font-bold text-emerald-800">
                  +{(score - 6.2).toFixed(1)} pts (+{(((score - 6.2) / 6.2) * 100).toFixed(0)}%)
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Deep Assessment Executive Summary */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">
                  Evidence-led self-assessment
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-900 text-white">
                  Reviewed site: ai-aarti.com
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-100 text-indigo-800">
                  Founder & CEO: Aarti Sri Ravikumar
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800">
                  Civic Tech & Resiliency Systems
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Comprehensive Rating: <span className="text-indigo-600">{score.toFixed(1)} / 10</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                <strong className="text-slate-900 font-semibold">ai-aarti.com</strong> is rated at{' '}
                <strong className="text-indigo-700 font-semibold">{score.toFixed(1)} / 10</strong> against the published rubric below.
                Founded by student developer Aarti Sri Ravikumar,
                the platform demonstrates rare maturity by addressing real systemic challenges—specifically the{' '}
                <strong className="text-slate-900">Aether Student Resiliency Framework</strong>, urban transit equity (Boston MBTA bus routes),
                and municipal climate resilience—backed by transparent technical writing and strict non-clinical safety disclaimers.
              </p>
            </div>

            {/* 4 Standout Pillar Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center text-xs font-semibold text-slate-700 mb-1">
                  <HeartHandshakeIcon className="w-3.5 h-3.5 mr-1 text-rose-500" />
                  <span>Civic Impact</span>
                </div>
                <div className="text-lg font-bold text-slate-900 font-display">9.5 <span className="text-xs text-slate-700 font-normal">/ 10</span></div>
                <p className="text-[11px] text-slate-700 truncate">Real youth resiliency</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center text-xs font-semibold text-slate-700 mb-1">
                  <ShieldCheckIcon className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  <span>Ethics & Safety</span>
                </div>
                <div className="text-lg font-bold text-slate-900 font-display">9.6 <span className="text-xs text-slate-700 font-normal">/ 10</span></div>
                <p className="text-[11px] text-slate-700 truncate">Non-clinical guardrails</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center text-xs font-semibold text-slate-700 mb-1">
                  <BookCheck className="w-3.5 h-3.5 mr-1 text-indigo-500" />
                  <span>Tech Writing</span>
                </div>
                <div className="text-lg font-bold text-slate-900 font-display">9.3 <span className="text-xs text-slate-700 font-normal">/ 10</span></div>
                <p className="text-[11px] text-slate-700 truncate">Evidence-based record</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center text-xs font-semibold text-slate-700 mb-1">
                  <Sparkles className="w-3.5 h-3.5 mr-1 text-amber-500" />
                  <span>AI Legibility</span>
                </div>
                <div className="text-lg font-bold text-slate-900 font-display">9.4 <span className="text-xs text-slate-700 font-normal">/ 10</span></div>
                <p className="text-[11px] text-slate-700 truncate">LLM crawler ready</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onNavigateToMatrix}
                className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-xs"
              >
                Inspect 6-Dimension Matrix
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </button>

              <button
                onClick={onNavigateToCustomizer}
                className="inline-flex items-center px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors shadow-2xs"
              >
                Customize Evaluator Weights
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function HeartHandshakeIcon(props: any) {
  return <Award {...props} />;
}

function ShieldCheckIcon(props: any) {
  return <CheckCircle {...props} />;
}
