import React, { useState, useMemo } from 'react';
import { PortfolioProject } from '../../types';
import { 
  Search, 
  Filter, 
  ExternalLink, 
  Github, 
  FileText, 
  Sparkles, 
  LayoutGrid, 
  Table, 
  Plus, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  X, 
  Terminal, 
  ChevronRight,
  SlidersHorizontal,
  Award,
  Layers,
  FlaskConical,
  BookOpen
} from 'lucide-react';

interface ProjectsPageProps {
  projects: PortfolioProject[];
  onAddProject: (newProject: PortfolioProject) => void;
  onOpenLab: (labId: string) => void;
  onNavigateHome: () => void;
  pageEyebrow?: string;
  pageTitle?: string;
  pageDescription?: string;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  projects,
  onAddProject,
  onOpenLab,
  onNavigateHome,
  pageEyebrow = 'Evidence-led research & engineering index',
  pageTitle = 'Projects & Computational Systems',
  pageDescription = 'A growing catalog of public repositories, active research, and documented project scope by Aarti Sri Ravikumar.',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [showAll, setShowAll] = useState(false);
  const [activeProjectModal, setActiveProjectModal] = useState<PortfolioProject | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Project Form State
  const [newForm, setNewForm] = useState<Partial<PortfolioProject>>({
    title: '',
    subtitle: '',
    category: 'Civic Tech & Transit',
    status: 'Active Research',
    year: '2026',
    summary: '',
    problemStatement: '',
    solutionArchitecture: '',
    techStack: [],
    impactMetrics: [{ label: 'Evidence state', value: 'Repository evidence' }],
    keyStrengths: [],
    githubUrl: '',
    liveDemoUrl: '',
    featured: false
  });
  const [techInput, setTechInput] = useState('');
  const [strengthInput, setStrengthInput] = useState('');
  const [showJsonExport, setShowJsonExport] = useState(false);

  const categories = [
    'All',
    'Civic Tech & Transit',
    'Youth Well-Being & EdTech',
    'Urban Climate & GIS',
    'Machine Legibility & AI',
    'Academic & Mentorship',
    'Open Source Tools'
  ];

  const statuses = ['All', 'Live & Operational', 'Active Research', 'Repository Evidence', 'Framework Spec', 'Completed'];

  // Filtered project list
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch = 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesStat = selectedStatus === 'All' || p.status === selectedStatus;

      return matchesSearch && matchesCat && matchesStat;
    });
  }, [projects, searchQuery, selectedCategory, selectedStatus]);

  const visibleProjects = showAll || searchQuery.trim() || selectedCategory !== 'All' || selectedStatus !== 'All'
    ? filteredProjects
    : filteredProjects.slice(0, 12);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.title || !newForm.summary || !newForm.githubUrl) return;

    const created: PortfolioProject = {
      id: newForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newForm.title || 'Untitled Project',
      subtitle: newForm.subtitle || 'Research and engineering project',
      category: newForm.category as any || 'Civic Tech & Transit',
      status: newForm.status as any || 'Live & Operational',
      year: newForm.year || '2026',
      summary: newForm.summary || '',
      problemStatement: newForm.problemStatement,
      solutionArchitecture: newForm.solutionArchitecture,
      techStack: newForm.techStack && newForm.techStack.length > 0 ? newForm.techStack : ['TypeScript', 'React'],
      impactMetrics: newForm.impactMetrics || [{ label: 'Evidence state', value: 'Repository evidence' }],
      keyStrengths: newForm.keyStrengths && newForm.keyStrengths.length > 0 ? newForm.keyStrengths : ['Public repository linked'],
      githubUrl: newForm.githubUrl,
      liveDemoUrl: newForm.liveDemoUrl,
      featured: newForm.featured
    };

    onAddProject(created);
    setIsAddModalOpen(false);
    // Reset form
    setNewForm({
      title: '',
      subtitle: '',
      category: 'Civic Tech & Transit',
      status: 'Live & Operational',
      year: '2026',
      summary: '',
      problemStatement: '',
      solutionArchitecture: '',
      techStack: [],
      impactMetrics: [{ label: 'Evidence state', value: 'Repository evidence' }],
      keyStrengths: []
    });
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Breadcrumb & Hero Header */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-semibold">
            <button onClick={onNavigateHome} className="hover:text-indigo-600 transition-colors">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-bold">Projects & Systems Directory</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-2">
                <Layers className="w-3.5 h-3.5 mr-1 text-indigo-600" />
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
                className="inline-flex w-full items-center justify-center px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-indigo-600 rounded-xl transition-all shadow-2xs sm:w-auto"
              >
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                <span>Add New Project / Proposal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by keyword, tech stack, or problem..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-hidden transition-all"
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

            {/* Status & View Mode Toggles */}
            <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-slate-500 hidden sm:inline">Status:</span>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 outline-hidden"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>
                  ))}
                </select>
              </div>

              {/* Grid vs Table View Mode */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'grid' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'table' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                  }`}
                  title="Dense Table View"
                >
                  <Table className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const count = cat === 'All' 
                ? projects.length 
                : projects.filter((p) => p.category === cat).length;
              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-2xs font-bold'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/60'
                  }`}
                >
                  <span>{cat}</span>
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
          <span>Showing {visibleProjects.length} of {filteredProjects.length} matching repositories</span>
          {!searchQuery.trim() && selectedCategory === 'All' && selectedStatus === 'All' && (
            <button type="button" onClick={() => setShowAll((current) => !current)} className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-700">
              {showAll ? 'Show focused view' : `Show all ${projects.length} repositories`}
            </button>
          )}
          {(selectedCategory !== 'All' || selectedStatus !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All');
                setSearchQuery('');
              }}
              className="text-indigo-600 hover:text-indigo-800 font-bold"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* View Mode: Grid View */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-6 flex flex-col justify-between hover:shadow-md hover:border-indigo-300 transition-all group"
              >
                <div className="space-y-3">
                  {/* Category & Status */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {project.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      project.status === 'Live & Operational' 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : project.status === 'Active Research'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 font-display group-hover:text-indigo-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Award or Special Badge */}
                  {project.awardReceived && (
                    <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-amber-50 border border-amber-200/80 rounded-xl text-[11px] font-bold text-amber-900">
                      <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="truncate">{project.awardReceived}</span>
                    </div>
                  )}

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-slate-50 border border-slate-200 text-slate-600 rounded-md text-[10px] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setActiveProjectModal(project)}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </button>

                  <div className="flex items-center space-x-1.5">
                    {project.labTarget && (
                      <button
                        onClick={() => onOpenLab(project.labTarget!)}
                        className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
                        title="Open Live Interactive Lab"
                      >
                        <FlaskConical className="w-4 h-4" />
                      </button>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.whitepaperUrl && (
                      <a
                        href={project.whitepaperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                        title="Read Whitepaper PDF"
                      >
                        <FileText className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* View Mode: Dense Reviewer Table */
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Project Title & Scope</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Year</th>
                    <th className="py-3 px-4">Tech Stack</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 font-display text-sm">
                          {project.title}
                        </div>
                        <div className="text-slate-500 text-[11px] line-clamp-1">{project.subtitle}</div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                          {project.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          project.status === 'Live & Operational'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {project.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-600 whitespace-nowrap">
                        {project.year}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {project.techStack.slice(0, 3).map((t) => (
                            <span key={t} className="px-1.5 py-0.2 bg-slate-50 border border-slate-200 text-[10px] rounded text-slate-600">
                              {t}
                            </span>
                          ))}
                          {project.techStack.length > 3 && (
                            <span className="text-[10px] text-slate-400">+{project.techStack.length - 3}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => setActiveProjectModal(project)}
                          className="px-3 py-1 bg-slate-900 hover:bg-indigo-600 text-white font-bold text-[11px] rounded-lg transition-colors mr-2"
                        >
                          Case Study
                        </button>
                        {project.labTarget && (
                          <button
                            onClick={() => onOpenLab(project.labTarget!)}
                            className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[11px] rounded-lg transition-colors"
                          >
                            Lab
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <SlidersHorizontal className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 font-display">
              No matching projects found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your keyword query or resetting the category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Project Detail Modal / Deep Dive Drawer */}
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="bg-white w-full max-w-2xl rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {activeProjectModal.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {activeProjectModal.year} • {activeProjectModal.status}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 font-display">
                    {activeProjectModal.title}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {activeProjectModal.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="p-2 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Problem & Solution Breakdown */}
              <div className="space-y-4 text-xs leading-relaxed text-slate-700">
                {activeProjectModal.problemStatement && (
                  <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200/60 space-y-1">
                    <span className="font-bold text-amber-900 block uppercase tracking-wider text-[10px]">
                      The Friction / Problem Statement
                    </span>
                    <p className="text-slate-800">{activeProjectModal.problemStatement}</p>
                  </div>
                )}

                {activeProjectModal.solutionArchitecture && (
                  <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-200/60 space-y-1">
                    <span className="font-bold text-indigo-900 block uppercase tracking-wider text-[10px]">
                      Engineered Solution & Methodology
                    </span>
                    <p className="text-slate-800">{activeProjectModal.solutionArchitecture}</p>
                  </div>
                )}

                {/* Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {activeProjectModal.impactMetrics.map((m, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                      <span className="text-[10px] text-slate-500 font-medium block">{m.label}</span>
                      <span className="text-sm font-bold text-slate-900 font-display mt-0.5 block">{m.value}</span>
                    </div>
                  ))}
                </div>

                {/* Key Architectural Strengths */}
                <div className="space-y-2 pt-2">
                  <span className="font-bold text-slate-900 block text-xs">Key Verified Strengths:</span>
                  <div className="space-y-1.5">
                    {activeProjectModal.keyStrengths.map((str, i) => (
                      <div key={i} className="flex items-start text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mr-2 shrink-0 mt-0.5" />
                        <span>{str}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="pt-2">
                  <span className="font-bold text-slate-900 block text-xs mb-1.5">Technologies & Standards:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProjectModal.techStack.map((t) => (
                      <span key={t} className="px-2.5 py-1 bg-slate-100 text-slate-800 rounded-lg text-xs font-semibold border border-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  {activeProjectModal.githubUrl && (
                    <a
                      href={activeProjectModal.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 mr-1.5" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                  {activeProjectModal.whitepaperUrl && (
                    <a
                      href={activeProjectModal.whitepaperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 mr-1.5" />
                      <span>Whitepaper PDF</span>
                    </a>
                  )}
                </div>

                {activeProjectModal.labTarget && (
                  <button
                    onClick={() => {
                      onOpenLab(activeProjectModal.labTarget!);
                      setActiveProjectModal(null);
                    }}
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                  >
                    <span>Launch Interactive Lab</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Add Project / Proposal Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="bg-white w-full max-w-xl rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-display">
                    Add New Project or Research Proposal
                  </h3>
                  <p className="text-xs text-slate-500">
                    Instantly add new research items into the portfolio directory.
                  </p>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-900 block mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. EcoTransit Headway Planner"
                    value={newForm.title}
                    onChange={(e) => setNewForm({ ...newForm, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-hidden"
                  />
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
                    <label className="font-bold text-slate-900 block mb-1">Status</label>
                    <select
                      value={newForm.status}
                      onChange={(e) => setNewForm({ ...newForm, status: e.target.value as any })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white outline-hidden"
                    >
                      {statuses.filter((s) => s !== 'All').map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-900 block mb-1">Subtitle / One-Line Hook</label>
                  <input
                    type="text"
                    placeholder="e.g. Multi-modal carbon optimization model for suburban commuters"
                    value={newForm.subtitle}
                    onChange={(e) => setNewForm({ ...newForm, subtitle: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-900 block mb-1">Executive Summary *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Brief description of the research question, data sources, and civic outcomes..."
                    value={newForm.summary}
                    onChange={(e) => setNewForm({ ...newForm, summary: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-900 block mb-1">GitHub Repo URL *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://github.com/aartisr/..."
                      value={newForm.githubUrl}
                      onChange={(e) => setNewForm({ ...newForm, githubUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-900 block mb-1">Year</label>
                    <input
                      type="text"
                      placeholder="2026"
                      value={newForm.year}
                      onChange={(e) => setNewForm({ ...newForm, year: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 outline-hidden"
                    />
                  </div>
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
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs"
                  >
                    Save Project to Catalog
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
