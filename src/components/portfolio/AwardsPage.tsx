import React, { useState, useMemo } from 'react';
import { HonorAward } from '../../types';
import { 
  Trophy, 
  Award, 
  Search, 
  Filter, 
  Plus, 
  ExternalLink, 
  ShieldCheck, 
  X, 
  ChevronRight, 
  CheckCircle, 
  Star, 
  Calendar, 
  Building2, 
  ScrollText,
  SlidersHorizontal
} from 'lucide-react';

interface AwardsPageProps {
  awards: HonorAward[];
  onAddAward: (newAward: HonorAward) => void;
  onNavigateHome: () => void;
  pageEyebrow?: string;
  pageTitle?: string;
  pageDescription?: string;
}

export const AwardsPage: React.FC<AwardsPageProps> = ({
  awards,
  onAddAward,
  onNavigateHome,
  pageEyebrow = 'Verified academic & civic distinction registry',
  pageTitle = 'Honors & Civic Leadership Registry',
  pageDescription = 'A documented, chronological record of recognitions with public evidence links and careful wording.',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedAwardDetail, setSelectedAwardDetail] = useState<HonorAward | null>(null);

  // New Award Form State
  const [newForm, setNewForm] = useState<Partial<HonorAward>>({
    title: '',
    organization: '',
    year: '2026',
    category: 'Innovation Award',
    level: 'National / Industry',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    description: '',
    criteria: '',
    citation: '',
    evidenceLink: '',
    featured: false
  });

  const levels = ['All', 'National / Industry', 'State / Regional', 'Institutional & School'];
  const categories = ['All', 'Innovation Award', 'Science & Engineering Fair', 'Academic Leadership', 'Civic Service', 'National & Industry Prize'];
  const years = ['All', '2025–2026', '2025', '2024–2025', '2024'];

  const filteredAwards = useMemo(() => {
    return awards.filter((a) => {
      const matchesSearch = 
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (a.citation && a.citation.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesLevel = selectedLevel === 'All' || a.level === selectedLevel;
      const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
      const matchesYear = selectedYear === 'All' || a.year.includes(selectedYear);

      return matchesSearch && matchesLevel && matchesCat && matchesYear;
    });
  }, [awards, searchQuery, selectedLevel, selectedCategory, selectedYear]);

  const handleCreateAward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.title || !newForm.organization || !newForm.description || !newForm.citation || !newForm.evidenceLink) return;

    const created: HonorAward = {
      id: newForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newForm.title || 'Untitled Award',
      organization: newForm.organization || 'Granting Organization',
      year: newForm.year || '2026',
      category: newForm.category as any || 'Innovation Award',
      level: newForm.level as any || 'National / Industry',
      badgeColor: newForm.badgeColor || 'bg-amber-100 text-amber-900 border-amber-300',
      description: newForm.description || '',
      criteria: newForm.criteria,
      evidenceLink: newForm.evidenceLink,
      evidenceLabel: 'Public evidence source',
      citation: newForm.citation,
      featured: newForm.featured
    };

    onAddAward(created);
    setIsAddModalOpen(false);
    setNewForm({
      title: '',
      organization: '',
      year: '2026',
      category: 'Innovation Award',
      level: 'National / Industry',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      description: '',
      criteria: '',
      citation: '',
      evidenceLink: ''
    });
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Breadcrumb & Header */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-semibold">
            <button onClick={onNavigateHome} className="hover:text-amber-700 transition-colors">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-bold">Honors, Awards & Recognitions</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 mb-2">
                <Trophy className="w-3.5 h-3.5 mr-1 text-amber-600" />
                {pageEyebrow}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
                {pageTitle}
              </h1>
              <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                {pageDescription}
              </p>
            </div>

            <div className="flex w-full items-center space-x-3 sm:w-auto sm:shrink-0">
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex w-full items-center justify-center px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-amber-700 rounded-xl transition-all shadow-2xs sm:w-auto"
              >
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                <span>Register New Honor / Award</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Honors</span>
              <Award className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-display mt-1">{awards.length}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Verified citations</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">National / Industry</span>
              <Star className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-display mt-1">
              {awards.filter((a) => a.level === 'National / Industry').length}
            </p>
            <p className="text-[11px] text-indigo-600 font-medium mt-0.5">Documented entries</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Science Fairs</span>
              <Trophy className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-display mt-1">
              {awards.filter((a) => a.category === 'Science & Engineering Fair').length}
            </p>
            <p className="text-[11px] text-emerald-600 font-medium mt-0.5">Fair records</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Academic Leadership</span>
              <ShieldCheck className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 font-display mt-1">
              {awards.filter((a) => a.category === 'Academic Leadership').length}
            </p>
            <p className="text-[11px] text-blue-600 font-medium mt-0.5">PCSS-II Mentorship</p>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by award title, organization, or keywords..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-hidden transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Year & Category Dropdowns */}
            <div className="flex items-center space-x-2 w-full md:w-auto justify-between md:justify-end">
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-slate-500 hidden sm:inline">Year:</span>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 outline-hidden"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>{y === 'All' ? 'All Years' : y}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-slate-500 hidden sm:inline">Category:</span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 outline-hidden"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Level Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
            {levels.map((lvl) => {
              const count = lvl === 'All' 
                ? awards.length 
                : awards.filter((a) => a.level === lvl).length;
              const isSelected = selectedLevel === lvl;

              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-2xs font-bold'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/60'
                  }`}
                >
                  <span>{lvl}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
          <span>Showing {filteredAwards.length} of {awards.length} verified honors</span>
          {(selectedLevel !== 'All' || selectedCategory !== 'All' || selectedYear !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedLevel('All');
                setSelectedCategory('All');
                setSelectedYear('All');
                setSearchQuery('');
              }}
              className="text-amber-700 hover:text-amber-900 font-bold"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Award Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAwards.map((award) => (
            <div
              key={award.id}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 flex flex-col justify-between hover:shadow-md hover:border-amber-400 transition-all group"
            >
              <div className="space-y-3">
                {/* Badges & Year */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-1.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${award.badgeColor}`}>
                      {award.category}
                    </span>
                    {award.level && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                        {award.level}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-bold text-slate-500">{award.year}</span>
                </div>

                {/* Title & Organization */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-display group-hover:text-amber-700 transition-colors">
                    {award.title}
                  </h3>
                  <p className="text-xs font-semibold text-indigo-700 mt-0.5 flex items-center">
                    <Building2 className="w-3.5 h-3.5 mr-1 inline" />
                    <span>{award.organization}</span>
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {award.description}
                </p>

                {/* Evaluation Criteria */}
                {award.criteria && (
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 text-[11px] text-slate-600">
                    <span className="font-bold text-slate-800 block text-[10px] uppercase tracking-wider mb-0.5">
                      Evaluation & Rigor Focus
                    </span>
                    {award.criteria}
                  </div>
                )}
                {award.evidenceLink && (
                  <a href={award.evidenceLink} target="_blank" rel="noopener noreferrer" className="inline-flex text-[11px] font-bold text-indigo-700 hover:text-indigo-900">
                    {award.evidenceLabel || 'Open public evidence'} ↗
                  </a>
                )}
              </div>

              {/* Official Citation Block */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-200/50 text-[11px] text-amber-950 italic flex items-start">
                  <ScrollText className="w-4 h-4 text-amber-600 mr-2 shrink-0 mt-0.5" />
                  <span>"{award.citation}"</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAwards.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <SlidersHorizontal className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 font-display">
              No matching awards found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search criteria or resetting filters.
            </p>
            <button
              onClick={() => {
                setSelectedLevel('All');
                setSelectedCategory('All');
                setSelectedYear('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Add Award Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="bg-white w-full max-w-xl rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-display">
                    Register New Honor or Award
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add new academic and civic recognitions directly into the registry.
                  </p>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateAward} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-900 block mb-1">Award Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Regeneron ISEF Grand Award Finalist"
                    value={newForm.title}
                    onChange={(e) => setNewForm({ ...newForm, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-900 block mb-1">Granting Organization *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Society for Science"
                      value={newForm.organization}
                      onChange={(e) => setNewForm({ ...newForm, organization: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-600 outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-900 block mb-1">Year / Period</label>
                    <input
                      type="text"
                      placeholder="2026"
                      value={newForm.year}
                      onChange={(e) => setNewForm({ ...newForm, year: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-600 outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-900 block mb-1">Category</label>
                    <select
                      value={newForm.category}
                      onChange={(e) => setNewForm({ ...newForm, category: e.target.value as any })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white outline-hidden"
                    >
                      {categories.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-slate-900 block mb-1">Scope / Level</label>
                    <select
                      value={newForm.level}
                      onChange={(e) => setNewForm({ ...newForm, level: e.target.value as any })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white outline-hidden"
                    >
                      {levels.filter((l) => l !== 'All').map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-900 block mb-1">Award Summary / Description *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Brief description of the computational project, research significance, and problem addressed..."
                    value={newForm.description}
                    onChange={(e) => setNewForm({ ...newForm, description: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-900 block mb-1">Evaluation Criteria & Judging Focus</label>
                  <input
                    type="text"
                    placeholder="e.g. Evaluated on empirical methodology, algorithmic rigor, and student agency."
                    value={newForm.criteria}
                    onChange={(e) => setNewForm({ ...newForm, criteria: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-900 block mb-1">Official Jury Citation *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Honored for exemplary algorithmic rigor and ethical software engineering."
                    value={newForm.citation}
                    onChange={(e) => setNewForm({ ...newForm, citation: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-900 block mb-1">Public Evidence URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://official-organizer-or-school-source.example/"
                    value={newForm.evidenceLink}
                    onChange={(e) => setNewForm({ ...newForm, evidenceLink: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-600 outline-hidden"
                  />
                  <p className="mt-1 text-[11px] text-slate-500">Only add an honor when the exact title, issuer, and result can be checked publicly.</p>
                </div>

                <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 font-bold text-slate-600 hover:text-slate-900 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-xs"
                  >
                    Save Award to Registry
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
