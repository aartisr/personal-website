import React from 'react';
import { DimensionScore } from '../types';
import { PORTFOLIO_PROJECTS, ROADMAP_RECOMMENDATIONS } from '../data/auditData';

interface PrintDossierProps {
  score: number;
  dimensions: DimensionScore[];
}

export const PrintDossier: React.FC<PrintDossierProps> = ({ score, dimensions }) => {
  return (
    <div className="hidden print:block p-8 bg-white text-black max-w-4xl mx-auto font-sans">
      {/* Header */}
      <div className="border-b-2 border-black pb-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-tight">
              Site Quality Notes & Evidence Summary
            </h1>
            <p className="text-sm font-semibold text-gray-700">
              Subject: ai-aarti.com (Founder: Aarti Sri Ravikumar)
            </p>
            <p className="text-xs text-gray-500">
              Affiliation: Pioneer Charter School of Science II (PCSS-II), Saugus, MA
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs uppercase font-bold text-gray-500 block">Reference score</span>
            <span className="text-3xl font-black">{score.toFixed(1)} / 10</span>
            <span className="text-xs font-semibold block text-green-700">Reviewed dimensions</span>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">
          1. Executive Summary & Scope
        </h2>
        <p className="text-xs leading-relaxed text-gray-800">
          ai-aarti.com serves as a premier student-led research and civic engineering portfolio. Founded by Aarti Sri Ravikumar, the platform excels by tackling real-world societal friction points—including youth mental resiliency (Aether Framework), public transit equity (Boston MBTA analytics), and municipal climate adaptation. Crucially, the platform demonstrates high ethical maturity with explicit non-clinical safety disclaimers, clear technical writing, and cutting-edge semantic AI discoverability.
        </p>
      </div>

      {/* Dimension Breakdown Table */}
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">
          2. Multi-Dimensional Review Breakdown
        </h2>
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-400 bg-gray-100">
              <th className="p-1.5 font-bold">Evaluation Pillar</th>
              <th className="p-1.5 font-bold text-center">Score (0-10)</th>
              <th className="p-1.5 font-bold text-center">Weight</th>
              <th className="p-1.5 font-bold text-center">Benchmark (Avg)</th>
              <th className="p-1.5 font-bold">Key Evidence</th>
            </tr>
          </thead>
          <tbody>
            {dimensions.map((dim) => (
              <tr key={dim.id} className="border-b border-gray-200">
                <td className="p-1.5 font-semibold">{dim.name}</td>
                <td className="p-1.5 text-center font-bold">{dim.score.toFixed(1)}</td>
                <td className="p-1.5 text-center">{dim.weight}%</td>
                <td className="p-1.5 text-center text-gray-600">{dim.benchmarkAverage.toFixed(1)}</td>
                <td className="p-1.5 text-gray-700">{dim.highlight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Flagship Projects */}
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">
          3. Selected Initiatives Reviewed
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {PORTFOLIO_PROJECTS.map((proj) => (
            <div key={proj.id} className="border border-gray-300 p-2.5 rounded">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-xs">{proj.title}</span>
                <span className="font-bold text-xs">{proj.score.toFixed(1)}/10</span>
              </div>
              <p className="text-[11px] text-gray-600 mb-1">{proj.summary}</p>
              <div className="text-[10px] text-gray-500">
                <strong>Tech:</strong> {proj.techStack.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">
          4. Recommended Next Steps
        </h2>
        <ul className="text-xs space-y-1 list-disc pl-4 text-gray-800">
          {ROADMAP_RECOMMENDATIONS.map((rec, i) => (
            <li key={i}>
              <strong>{rec.step} ({rec.impact}):</strong> {rec.description}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-3 border-t border-gray-400 text-[10px] text-gray-500 text-center">
        Report generated from the ai-aarti.com quality review tools • Scores are indicative, not independent certification
      </div>
    </div>
  );
};
