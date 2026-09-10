import React from 'react';
import { ExternalLink, ShieldCheck, Heart, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          {/* Col 1 */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center space-x-2 text-white font-bold text-lg font-display">
              <Award className="h-5 w-5 text-indigo-400" />
              <span>ai-aarti.com Evaluation & Rating Suite</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              An independent, multi-dimensional technical and civic evaluation of the public student research ecosystem created by Aarti Sri Ravikumar (Founder & CEO, Pioneer Charter School of Science II).
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Safety & Non-Clinical Guardrails Evaluated</span>
            </div>
          </div>

          {/* Col 2 */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              Core Audited Systems
            </span>
            <ul className="space-y-1.5 text-xs">
              <li className="hover:text-white transition-colors">• Aether Resiliency Framework</li>
              <li className="hover:text-white transition-colors">• Boston MBTA Transit Inquiry</li>
              <li className="hover:text-white transition-colors">• Urban Climate Resilience Platforms</li>
              <li className="hover:text-white transition-colors">• Semantic AI / SEO Architecture</li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              Verification & Links
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://ai-aarti.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:text-indigo-300 flex items-center"
                >
                  <span>ai-aarti.com Live Portal</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <span className="text-slate-400 block text-[11px]">
                  Subject: Aarti Sri Ravikumar
                </span>
                <span className="text-slate-400 block text-[11px]">
                  Institution: PCSS-II (Saugus, MA)
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© 2026 Evaluation Suite for ai-aarti.com. All audits based on verified public architecture and research benchmarks.</p>
          <div className="flex items-center space-x-1">
            <span>Overall Verdict Rating:</span>
            <span className="font-bold text-emerald-400 font-display">9.2 / 10 (Outstanding)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
