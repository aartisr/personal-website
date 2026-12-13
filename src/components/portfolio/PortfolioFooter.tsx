import React from 'react';
import { AARTI_PROFILE } from '../../data/portfolioData';
import { ShieldCheck, ExternalLink, Github, FileText, Heart, Globe, Award } from 'lucide-react';

interface PortfolioFooterProps {
  onNavigateSection: (id: string) => void;
  onViewProjects: () => void;
  onViewAwards: () => void;
  onViewLabs: () => void;
  onOpenAudit: () => void;
}

export const PortfolioFooter: React.FC<PortfolioFooterProps> = ({ onNavigateSection, onViewProjects, onViewAwards, onViewLabs, onOpenAudit }) => {
  return (
    <footer className="site-footer py-16 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Identity Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm sm:h-11 sm:w-11">
                <img src="/ravi-aarti-infinity-logo.svg" alt="All Inclusive Aarti" width="200" height="200" loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </div>
              <div>
                <span className="text-white font-bold text-base font-display block">
                  Aarti Sri Ravikumar
                </span>
                <span className="text-xs text-indigo-300">
                  Founder & CEO, ai-aarti.com
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {AARTI_PROFILE.heroTagline}
            </p>

            <div className="text-xs text-slate-400 space-y-1">
              <div><strong>Institution:</strong> Pioneer Charter School of Science II (PCSS-II)</div>
              <div><strong>Location:</strong> Saugus, Massachusetts</div>
              <div><strong>Citation:</strong> {AARTI_PROFILE.citation}</div>
            </div>
          </div>

          {/* Nav Col 1 */}
          <div className="md:col-span-2 space-y-2.5">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              Exploration
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onViewProjects} className="hover:text-white transition-colors">
                  Full research index
                </button>
              </li>
              <li>
                <button onClick={onViewLabs} className="hover:text-white transition-colors">
                  Live Interactive Labs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('featured-research')} className="hover:text-white transition-colors">
                  Featured research
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('method')} className="hover:text-white transition-colors">
                  How the work is made
                </button>
              </li>
            </ul>
          </div>

          {/* Nav Col 2 */}
          <div className="md:col-span-2 space-y-2.5">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              Evidence & Honors
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onViewAwards} className="hover:text-white transition-colors">
                  Honors & Awards
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('research-portfolio')} className="hover:text-white transition-colors">
                  Research areas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('contact')} className="hover:text-white transition-colors">
                  Start a conversation
                </button>
              </li>
              <li>
                <button onClick={onOpenAudit} className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center">
                  <Award className="w-3.5 h-3.5 mr-1" />
                  <span>Site quality checks</span>
                </button>
              </li>
            </ul>
          </div>

          {/* External Links */}
          <div className="md:col-span-3 space-y-2.5">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              Verified Documents & Feeds
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="/aether-student-resiliency-framework-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center"
                >
                  <FileText className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  <span>2026 Aether Whitepaper PDF</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/aartisr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center"
                >
                  <Github className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  <span>GitHub (@aartisr)</span>
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center"
                >
                  <Globe className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  <span>Machine /llms.txt Endpoint</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 Aarti Sri Ravikumar. All public research models provided under open educational and civic standards.</p>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Non-clinical safeguards documented • Quality checks available for review</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
