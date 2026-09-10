import React, { useState } from 'react';
import { DimensionScore } from '../types';
import { Sliders, RotateCcw, Sparkles, Trophy, Award, SlidersHorizontal } from 'lucide-react';
import confetti from 'canvas-confetti';

interface InteractiveScoreCustomizerProps {
  dimensions: DimensionScore[];
  onScoresChange: (updated: DimensionScore[]) => void;
  onReset: () => void;
  calculatedScore: number;
}

export const InteractiveScoreCustomizer: React.FC<InteractiveScoreCustomizerProps> = ({
  dimensions,
  onScoresChange,
  onReset,
  calculatedScore,
}) => {
  const [activePreset, setActivePreset] = useState<string>('default');

  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#10b981', '#f59e0b', '#6366f1']
    });
  };

  const handleScoreSlider = (id: string, newScore: number) => {
    const updated = dimensions.map(d => d.id === id ? { ...d, score: newScore } : d);
    onScoresChange(updated);
    if (newScore >= 9.8) {
      triggerCelebration();
    }
  };

  const handleWeightSlider = (id: string, newWeight: number) => {
    const updated = dimensions.map(d => d.id === id ? { ...d, weight: newWeight } : d);
    onScoresChange(updated);
  };

  const applyPreset = (presetName: string) => {
    setActivePreset(presetName);
    let updated = [...dimensions];

    if (presetName === 'default') {
      onReset();
      return;
    }

    if (presetName === 'admissions') {
      // Prioritizes Civic Impact, Ethical Rigor, and Tech Writing
      updated = updated.map(d => {
        if (d.id === 'civic-impact') return { ...d, weight: 35, score: 9.6 };
        if (d.id === 'ethics-responsibility') return { ...d, weight: 25, score: 9.8 };
        if (d.id === 'documentation-clarity') return { ...d, weight: 20, score: 9.5 };
        if (d.id === 'technical-rigor') return { ...d, weight: 10, score: 9.2 };
        if (d.id === 'ai-seo-discoverability') return { ...d, weight: 5, score: 9.4 };
        if (d.id === 'design-ux') return { ...d, weight: 5, score: 9.0 };
        return d;
      });
    } else if (presetName === 'engineering') {
      // Prioritizes Systems Architecture & Discoverability
      updated = updated.map(d => {
        if (d.id === 'technical-rigor') return { ...d, weight: 35, score: 9.4 };
        if (d.id === 'ai-seo-discoverability') return { ...d, weight: 25, score: 9.6 };
        if (d.id === 'civic-impact') return { ...d, weight: 15, score: 9.5 };
        if (d.id === 'design-ux') return { ...d, weight: 15, score: 9.0 };
        if (d.id === 'ethics-responsibility') return { ...d, weight: 5, score: 9.6 };
        if (d.id === 'documentation-clarity') return { ...d, weight: 5, score: 9.3 };
        return d;
      });
    } else if (presetName === 'social-impact') {
      // Social impact and ethics priority
      updated = updated.map(d => {
        if (d.id === 'civic-impact') return { ...d, weight: 40, score: 9.8 };
        if (d.id === 'ethics-responsibility') return { ...d, weight: 30, score: 9.9 };
        if (d.id === 'documentation-clarity') return { ...d, weight: 15, score: 9.4 };
        if (d.id === 'technical-rigor') return { ...d, weight: 10, score: 9.0 };
        if (d.id === 'design-ux') return { ...d, weight: 5, score: 9.0 };
        return d;
      });
    }

    onScoresChange(updated);
    triggerCelebration();
  };

  const totalWeight = dimensions.reduce((acc, curr) => acc + curr.weight, 0);

  return (
    <section id="customizer" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        {/* Header with Title & Reset */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-indigo-700 uppercase tracking-wider mb-1">
              <Sliders className="w-4 h-4" />
              <span>Interactive Rubric Simulator</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
              Test Your Own Evaluation Weights & Scores
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Adjust individual category scores or change weighting criteria to simulate how different admissions boards or review panels evaluate ai-aarti.com.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                setActivePreset('default');
                onReset();
              }}
              className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Reset Rubric
            </button>

            {/* Recalculated Score Pill */}
            <div className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl text-white shadow-xs text-center">
              <span className="text-[10px] uppercase tracking-wider block font-medium opacity-90">
                Simulated Score
              </span>
              <span className="text-xl font-bold font-display">
                {calculatedScore.toFixed(2)} <span className="text-xs font-normal opacity-80">/ 10</span>
              </span>
            </div>
          </div>
        </div>

        {/* Preset Profiles */}
        <div className="py-4 border-b border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mr-2 flex items-center">
            <SlidersHorizontal className="w-3.5 h-3.5 mr-1 text-slate-700" />
            Evaluator Presets:
          </span>

          <button
            onClick={() => applyPreset('default')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activePreset === 'default'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Balanced Default (9.2 / 10)
          </button>

          <button
            onClick={() => applyPreset('admissions')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activePreset === 'admissions'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Ivy / Top Admissions Lens
          </button>

          <button
            onClick={() => applyPreset('engineering')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activePreset === 'engineering'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Staff Engineering & Systems Lens
          </button>

          <button
            onClick={() => applyPreset('social-impact')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activePreset === 'social-impact'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Civic & Youth Impact Lens
          </button>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          {dimensions.map((dim) => (
            <div
              key={dim.id}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-slate-900">{dim.name}</span>
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md font-mono">
                  {dim.score.toFixed(1)} / 10.0
                </span>
              </div>

              {/* Score Slider */}
              <div className="space-y-1 mt-3">
                <div className="flex justify-between text-[11px] text-slate-700 font-medium">
                  <span>Assigned Performance Grade:</span>
                  <span className="font-bold text-slate-900">{dim.score.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.1"
                  value={dim.score}
                  onChange={(e) => handleScoreSlider(dim.id, parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
                />
              </div>

              {/* Weight Slider */}
              <div className="space-y-1 mt-3 pt-2 border-t border-slate-200/60">
                <div className="flex justify-between text-[11px] text-slate-700">
                  <span>Category Weight:</span>
                  <span className="font-bold text-slate-900 font-mono">{dim.weight}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  value={dim.weight}
                  onChange={(e) => handleWeightSlider(dim.id, parseInt(e.target.value))}
                  className="w-full accent-slate-700 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                />
              </div>
            </div>
          ))}
        </div>

        {totalWeight !== 100 && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-center justify-between">
            <span>
              <strong>Note:</strong> Total weights currently sum to <strong>{totalWeight}%</strong>. Standard normalized weighted calculation is applied automatically.
            </span>
            <button
              onClick={() => applyPreset('default')}
              className="text-xs font-bold text-amber-900 underline hover:no-underline ml-2"
            >
              Normalize to 100%
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
