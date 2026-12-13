import React, { useMemo, useState } from 'react';
import { ArrowUpRight, GitBranch, Plus, Search, Sparkles, X } from 'lucide-react';
import { REPOSITORY_PORTFOLIO, REPOSITORY_STORAGE_KEY, type RepositoryCategory, type RepositoryPortfolioItem } from '../../data/repositoryPortfolio';

const categoryAccent: Record<string, string> = {
  'Climate & civic systems': 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'Health & human resilience': 'border-rose-200 bg-rose-50 text-rose-800',
  'Education & productivity': 'border-indigo-200 bg-indigo-50 text-indigo-800',
  'Robotics, space & autonomy': 'border-violet-200 bg-violet-50 text-violet-800',
  'AI, security & infrastructure': 'border-amber-200 bg-amber-50 text-amber-900',
  'Products, community & practice': 'border-cyan-200 bg-cyan-50 text-cyan-800',
  'Research tooling & prototypes': 'border-slate-200 bg-slate-100 text-slate-800',
};

export const RepositoryPortfolioSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [customRepositories, setCustomRepositories] = useState<RepositoryPortfolioItem[]>(() => {
    try {
      const saved = localStorage.getItem(REPOSITORY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [newRepository, setNewRepository] = useState({ name: '', category: 'Research tooling & prototypes', description: '', language: 'TypeScript', url: '' });

  const repositories = useMemo(() => [...REPOSITORY_PORTFOLIO, ...customRepositories], [customRepositories]);
  const categories = useMemo(() => Array.from(new Set(repositories.map((repository) => repository.category))), [repositories]);

  const filteredRepositories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return repositories.filter((repository) => {
      const matchesCategory = selectedCategory === 'All' || repository.category === selectedCategory;
      const matchesQuery = !normalizedQuery || [repository.name, repository.category, repository.description, repository.language]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, repositories, selectedCategory]);

  const visibleRepositories = showAll || query.trim() || selectedCategory !== 'All'
    ? filteredRepositories
    : filteredRepositories.slice(0, 12);

  const handleAddRepository = (event: React.FormEvent) => {
    event.preventDefault();
    const name = newRepository.name.trim();
    if (!name) return;
    const item: RepositoryPortfolioItem = {
      name,
      category: newRepository.category as RepositoryCategory,
      description: newRepository.description.trim() || 'New research or engineering project in the growing public portfolio.',
      language: newRepository.language.trim() || undefined,
      url: newRepository.url.trim() || `https://github.com/aartisr/${name}`,
    };
    const updated = [...customRepositories, item];
    setCustomRepositories(updated);
    localStorage.setItem(REPOSITORY_STORAGE_KEY, JSON.stringify(updated));
    setNewRepository({ name: '', category: 'Research tooling & prototypes', description: '', language: 'TypeScript', url: '' });
    setIsAddOpen(false);
  };

  return (
    <section id="repository-portfolio" className="border-b border-slate-200/80 bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-800"><GitBranch className="h-3.5 w-3.5" />{repositories.length}+ public repositories · one growing research practice</div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">The broader body of work behind the flagship projects</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">Aether is one thread in a larger record spanning climate adaptation, civic systems, health, education, robotics, AI infrastructure, and product design. This index makes the breadth legible without turning repository count into a substitute for evidence.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setIsAddOpen(true)} className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"><Plus className="h-3.5 w-3.5" /> Add project to index</button>
            <a href="https://github.com/aartisr?tab=repositories" target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 shadow-sm transition-colors hover:border-indigo-300 hover:text-indigo-700">Open GitHub list <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>

        <div className="mb-6 rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white shadow-xl shadow-slate-950/10 sm:p-6">
          <div className="grid gap-5 md:grid-cols-[1.2fr_2fr] md:items-center">
            <div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-indigo-200"><Sparkles className="h-4 w-4 text-cyan-300" />Research portfolio map</div><p className="mt-2 text-sm leading-relaxed text-slate-300">The strongest signal is not volume alone: it is repeated movement from question → prototype → documentation → public artifact.</p></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3"><strong className="block text-2xl font-black">{repositories.length}+</strong><span className="text-[11px] text-slate-400">public repos</span></div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3"><strong className="block text-2xl font-black">{categories.length}</strong><span className="text-[11px] text-slate-400">research clusters</span></div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3"><strong className="block text-2xl font-black">2</strong><span className="text-[11px] text-slate-400">primary languages</span></div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3"><strong className="block text-2xl font-black">2024–26</strong><span className="text-[11px] text-slate-400">visible arc</span></div>
            </div>
          </div>
        </div>

        <div className="mb-6 space-y-3">
          <div className="relative"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search repositories, themes, or languages…" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-10 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15" /></div>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button type="button" onClick={() => setSelectedCategory('All')} className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${selectedCategory === 'All' ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'}`}>All · {repositories.length}</button>
            {categories.map((category) => { const count = repositories.filter((repository) => repository.category === category).length; return <button key={category} type="button" onClick={() => setSelectedCategory(category)} className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${selectedCategory === category ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'}`}>{category} · {count}</button>; })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-slate-500">Showing {visibleRepositories.length} of {filteredRepositories.length} matching repositories</p>
            {!query.trim() && selectedCategory === 'All' && (
              <button type="button" onClick={() => setShowAll((current) => !current)} className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-700">
                {showAll ? 'Show focused view' : `Show all ${repositories.length} repositories`}
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleRepositories.map((repository) => <a key={repository.name} href={repository.url || `https://github.com/aartisr/${repository.name}`} target="_blank" rel="noopener noreferrer" className="group flex min-h-44 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-lg hover:shadow-indigo-950/5"><div><div className="mb-3 flex items-start justify-between gap-3"><span className={`rounded-full border px-2 py-1 text-[10px] font-bold ${categoryAccent[repository.category] || 'border-slate-200 bg-slate-100 text-slate-700'}`}>{repository.category}</span><ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-indigo-600" /></div><h3 className="break-words font-mono text-sm font-bold text-slate-950">{repository.name}</h3><p className="mt-2 text-xs leading-relaxed text-slate-600">{repository.description || 'Public project repository; inspect the source, history, and documentation for the complete record.'}</p></div><div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400"><span>{repository.language || 'Repository'}</span>{repository.stars ? <span>★ {repository.stars}</span> : <span>Public source</span>}</div></a>)}
        </div>

        {isAddOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"><form onSubmit={handleAddRepository} className="w-full max-w-lg space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Growing catalog</p><h3 className="mt-1 font-display text-xl font-bold text-slate-950">Add a research project</h3><p className="mt-1 text-xs text-slate-500">Saved locally so the catalog can grow without a code change.</p></div><button type="button" onClick={() => setIsAddOpen(false)} className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900" aria-label="Close add project dialog"><X className="h-5 w-5" /></button></div><div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold text-slate-700 sm:col-span-2">Repository or project name<input required value={newRepository.name} onChange={(event) => setNewRepository({ ...newRepository, name: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15" placeholder="e.g. coastal-resilience-lab" /></label><label className="text-xs font-bold text-slate-700">Research cluster<input required value={newRepository.category} onChange={(event) => setNewRepository({ ...newRepository, category: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15" placeholder="Climate & civic systems" /></label><label className="text-xs font-bold text-slate-700">Language<input value={newRepository.language} onChange={(event) => setNewRepository({ ...newRepository, language: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15" placeholder="TypeScript" /></label><label className="text-xs font-bold text-slate-700 sm:col-span-2">Short evidence-led description<textarea value={newRepository.description} onChange={(event) => setNewRepository({ ...newRepository, description: event.target.value })} className="mt-1 min-h-24 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15" placeholder="What question, method, or public need does this project address?" /></label><label className="text-xs font-bold text-slate-700 sm:col-span-2">Project URL<input type="url" value={newRepository.url} onChange={(event) => setNewRepository({ ...newRepository, url: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15" placeholder="https://github.com/aartisr/..." /></label></div><button type="submit" className="w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700">Add to research index</button></form></div>}
      </div>
    </section>
  );
};
