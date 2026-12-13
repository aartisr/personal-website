import React from 'react';
import { ArrowUpRight, BookOpenCheck, CheckCircle2, Layers3 } from 'lucide-react';
import { REPOSITORY_PORTFOLIO } from '../../data/repositoryPortfolio';

const featuredPlan = [
  { name: 'aether', lens: 'Human resilience', why: 'Flagship framework with explicit ethical boundaries, a live lab, and a public whitepaper.' },
  { name: 'urban-heat-democratization', lens: 'Climate adaptation', why: 'Connects geospatial evidence, heat equity, and accountable civic decision-making.' },
  { name: 'fractals-web', lens: 'Scientific computing', why: 'Makes mathematical exploration reproducible, visual, and teachable across audiences.' },
];

interface FeaturedResearchSectionProps {
  onViewAllProjects?: () => void;
}

export const FeaturedResearchSection: React.FC<FeaturedResearchSectionProps> = ({ onViewAllProjects }) => {
  const selected = featuredPlan.map((plan) => ({ ...plan, repository: REPOSITORY_PORTFOLIO.find((item) => item.name === plan.name) })).filter((item) => item.repository);

  return (
    <section id="featured-research" className="border-b border-slate-200/80 bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-800"><BookOpenCheck className="h-3.5 w-3.5" />Editorially selected research dossiers</div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">What deserves attention first—and why</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">These projects are featured because together they demonstrate breadth and depth: a concrete question, a discernible method, a public artifact, and a meaningful audience. The selection is intentionally broader than Aether.</p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-700 shadow-sm"><Layers3 className="h-4 w-4 text-indigo-600" />{selected.length} lenses across the practice</div>
        </div>

        <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 sm:grid-cols-3 sm:p-5">
          <div><strong className="block text-slate-950">1. Question</strong>Is there a real human, civic, scientific, or systems problem?</div>
          <div><strong className="block text-slate-950">2. Method</strong>Can a reviewer understand the model, architecture, or experimental logic?</div>
          <div><strong className="block text-slate-950">3. Evidence</strong>Is there a public artifact, documentation trail, demo, or reproducible surface?</div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {selected.map(({ repository, lens, why }) => repository && (
            <a key={repository.name} href={repository.url} target="_blank" rel="noopener noreferrer" className="group flex min-h-56 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-950/5">
              <div>
                <div className="mb-3 flex items-start justify-between gap-3"><span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-1 text-[10px] font-bold text-indigo-800">{lens}</span><ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-indigo-600" /></div>
                <h3 className="break-words font-mono text-sm font-bold text-slate-950">{repository.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{repository.description}</p>
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50/60 p-3 text-xs leading-relaxed text-emerald-900"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" /><span>{why}</span></div>
              </div>
              <div className="mt-4 border-t border-slate-100 pt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{repository.language || 'Public repository'} · Inspect source</div>
            </a>
          ))}
        </div>
        {onViewAllProjects ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs text-indigo-900">
            <span><strong>Want the complete record?</strong> Browse every public repository, category, and project detail.</span>
            <button type="button" onClick={onViewAllProjects} className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 font-bold text-white transition-colors hover:bg-indigo-700">Open full research index <ArrowUpRight className="h-3.5 w-3.5" /></button>
          </div>
        ) : null}
      </div>
    </section>
  );
};
