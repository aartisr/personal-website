import React from 'react';
import { ExternalLink, Printer, Globe, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentScore: number;
  onPrint: () => void;
  activeSection: string;
  onSelectSection: (section: string) => void;
  brandLabel?: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentScore,
  onPrint,
  activeSection,
  onSelectSection,
  brandLabel = 'ai-aarti.com Evaluation',
  subtitle = 'Aarti Sri Ravikumar • Pioneer Charter School of Science II',
}) => {
  const navItems = [
    { id: 'overview', label: 'Quality overview' },
    { id: 'matrix', label: 'Review dimensions' },
    { id: 'projects', label: 'Project reviews' },
    { id: 'customizer', label: 'Review simulator' },
    { id: 'ai-review', label: 'AI Reviewer' },
    { id: 'health', label: 'Site Health' },
    { id: 'roadmap', label: 'Roadmap' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3 sm:flex-nowrap sm:py-0">
          {/* Logo & Identity */}
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white shadow-2xs sm:h-10 sm:w-10">
              <img src="/ravi-aarti-infinity-logo-small.svg" alt="All Inclusive Aarti" width="64" height="64" loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-contain" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <span className="truncate font-bold text-slate-900 text-sm tracking-tight font-display">
                  {brandLabel}
                </span>
                <span className="hidden items-center rounded-full border border-emerald-200/60 bg-emerald-50 px-2 py-0.2 text-[10px] font-semibold text-emerald-700 sm:inline-flex">
                  Site quality checks
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                {subtitle}
              </p>
            </div>
          </div>

          {/* Quick Score Badge & Actions */}
          <div className="ml-auto flex items-center space-x-2 sm:space-x-2.5">
            {/* Live Score Pill */}
            <div className="flex items-center bg-slate-50 border border-slate-200 px-3 py-1 rounded-xl shadow-2xs">
              <span className="text-[10px] font-bold text-slate-500 mr-2 uppercase tracking-wider">Reference score</span>
              <span className="text-xs font-bold text-indigo-700 font-display">
                {currentScore.toFixed(1)} <span className="text-[10px] text-slate-500">/ 10</span>
              </span>
            </div>

            {/* Visit Real Website */}
            <a
              href="https://ai-aarti.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-2xs"
              title="Visit the live ai-aarti.com website"
            >
              <Globe className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
              <span>ai-aarti.com</span>
              <ExternalLink className="w-3 h-3 ml-1 text-slate-400" />
            </a>

            {/* Print/Export Button */}
            <button
              onClick={onPrint}
              className="inline-flex items-center px-3.5 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-2xs"
            >
              <Printer className="w-3.5 h-3.5 mr-1.5" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex space-x-1 overflow-x-auto py-2 border-t border-slate-100 scrollbar-none no-print">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectSection(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                activeSection === item.id
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
