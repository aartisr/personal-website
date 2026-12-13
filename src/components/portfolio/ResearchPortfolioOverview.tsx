import React from 'react';
import { ArrowUpRight, GitBranch, Layers3, ShieldCheck, Sparkles } from 'lucide-react';
import { REPOSITORY_CATEGORIES, REPOSITORY_PORTFOLIO } from '../../data/repositoryPortfolio';

interface ResearchPortfolioOverviewProps {
  onViewAllProjects: () => void;
}

const categoryHighlights = [
  { label: 'Climate & civic systems', description: 'Heat equity, urban adaptation, transit, governance, and city-scale tooling.', icon: Layers3, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  { label: 'Health & resilience', description: 'Aether, Buddhi Align, medical systems, fractal analysis, and responsible boundaries.', icon: ShieldCheck, color: 'text-rose-700 bg-rose-50 border-rose-200' },
  { label: 'Education & productivity', description: 'Study systems, tutoring, robotics communities, assessment, and learning tools.', icon: Sparkles, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  { label: 'Robotics, space & autonomy', description: 'Swarm simulation, computer vision, CubeSat systems, sensing, and autonomy.', icon: GitBranch, color: 'text-violet-700 bg-violet-50 border-violet-200' },
];

export const ResearchPortfolioOverview: React.FC<ResearchPortfolioOverviewProps> = ({ onViewAllProjects }) => (
  <section id="research-portfolio" className="border-b border-slate-200/80 bg-slate-950 py-16 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.5fr] lg:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 text-xs font-bold text-indigo-200">
            <GitBranch className="h-3.5 w-3.5" />
            Research portfolio map
          </div>
          <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">Aether is one chapter in a growing research practice.</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">
            Aarti’s public repositories show a consistent pattern: she begins with meaningful questions and develops them into working prototypes, documented methods, and tools that others can explore and extend. Her work spans multiple domains, while remaining grounded in transparency, reproducibility, and a clear account of what each project can—and cannot—claim.
          </p>
          <button type="button" onClick={onViewAllProjects} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-slate-950 transition-colors hover:bg-indigo-100">
            Explore the full repository index <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {categoryHighlights.map(({ label, description, icon: Icon, color }) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-colors hover:bg-white/[0.1]">
              <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl border ${color}`}><Icon className="h-4 w-4" /></div>
              <h3 className="text-sm font-bold text-white">{label}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-xs font-semibold text-slate-400">
        <span><strong className="text-white">{REPOSITORY_PORTFOLIO.length}+</strong> public repositories</span>
        <span><strong className="text-white">{REPOSITORY_CATEGORIES.length}</strong> research clusters</span>
        <span>Open source record · GitHub-linked</span>
      </div>
    </div>
  </section>
);
