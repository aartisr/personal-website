import React, { useState } from 'react';
import { DimensionScore } from '../types';
import { 
  HeartHandshake, 
  Cpu, 
  ShieldCheck, 
  BookOpen, 
  Bot, 
  Layout, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  TrendingUp, 
  Info 
} from 'lucide-react';

interface ScorecardMatrixProps {
  dimensions: DimensionScore[];
}

export const ScorecardMatrix: React.FC<ScorecardMatrixProps> = ({ dimensions }) => {
  const [expandedId, setExpandedId] = useState<string | null>(dimensions[0]?.id || null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5 text-rose-600" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-blue-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-indigo-600" />;
      case 'Bot': return <Bot className="w-5 h-5 text-amber-600" />;
      case 'Layout': return <Layout className="w-5 h-5 text-purple-600" />;
      default: return <Cpu className="w-5 h-5 text-indigo-600" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 9.5) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (score >= 9.0) return 'text-indigo-700 bg-indigo-50 border-indigo-200';
    if (score >= 8.5) return 'text-blue-700 bg-blue-50 border-blue-200';
    return 'text-amber-700 bg-amber-50 border-amber-200';
  };

  return (
    <section id="matrix" className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-2">
            Multi-Dimensional Review Breakdown
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            The 6 Pillars of ai-aarti.com Evaluation
          </h2>
          <p className="mt-1 text-sm text-slate-700 max-w-2xl">
            Each category is evaluated against a transparent rubric covering research practice, civic impact, software architecture, accessibility, and ethical safeguards.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs bg-white border border-slate-200 rounded-lg p-2.5 shadow-2xs">
          <div className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-indigo-600 mr-1.5" />
            <span className="text-slate-700 font-medium">ai-aarti.com Score</span>
          </div>
          <div className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-slate-300 mr-1.5" />
            <span className="text-slate-700 font-medium">Reference benchmark</span>
          </div>
        </div>
      </div>

      {/* Grid of Dimension Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dimensions.map((dim) => {
          const isExpanded = expandedId === dim.id;
          const delta = dim.score - dim.benchmarkAverage;

          return (
            <div
              key={dim.id}
              className={`bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between overflow-hidden ${
                isExpanded
                  ? 'border-indigo-500 shadow-md ring-1 ring-indigo-500/20'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              {/* Card Header */}
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                      {getIcon(dim.iconName)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {dim.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                        Weight: {dim.weight}% of Total
                      </span>
                    </div>
                  </div>

                  {/* Score Pill */}
                  <div className={`px-2.5 py-1 rounded-lg text-sm font-bold border ${getScoreColor(dim.score)}`}>
                    {dim.score.toFixed(1)} <span className="text-[10px] font-normal text-slate-700">/ 10</span>
                  </div>
                </div>

                {/* Highlight Tagline */}
                <p className="mt-3 text-xs font-medium text-slate-700 line-clamp-2">
                  {dim.highlight}
                </p>

                {/* Comparative Progress Bar */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-[11px] text-slate-700">
                    <span>Performance Progress</span>
                    <span className="font-semibold text-slate-900">{dim.score * 10}%</span>
                  </div>

                  {/* Visual Bar Stack */}
                  <div className="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    {/* Benchmark Marker Line */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-slate-400 z-10"
                      style={{ left: `${dim.benchmarkAverage * 10}%` }}
                      title={`National Student Average: ${dim.benchmarkAverage}`}
                    />
                    {/* Active Bar */}
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${dim.score * 10}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[10px] text-slate-700 pt-0.5">
                    <span>Avg: {dim.benchmarkAverage.toFixed(1)}/10</span>
                    <span className="text-emerald-800 font-semibold">
                      +{delta.toFixed(1)} pts above benchmark
                    </span>
                  </div>
                </div>

                {/* Collapsible Details */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider block">
                    Evidence & Analysis
                    </span>
                    <ul className="space-y-1.5">
                      {dim.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start text-xs text-slate-700 leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Card Footer Toggle */}
              <div className="px-6 py-2.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setExpandedId(isExpanded ? null : dim.id)}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center transition-colors"
                >
                  {isExpanded ? (
                    <>
                      <span>Hide Specific Evidence</span>
                      <ChevronUp className="w-3.5 h-3.5 ml-1" />
                    </>
                  ) : (
                    <>
                      <span>View Specific Evidence</span>
                      <ChevronDown className="w-3.5 h-3.5 ml-1" />
                    </>
                  )}
                </button>

                <span className="text-[10px] text-slate-700">
                  {dim.details.length} Audit Points
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
