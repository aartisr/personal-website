/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { BASELINE_DIMENSIONS } from './data/auditData';
import { HONORS_LIST } from './data/portfolioData';
import { MAIN_BRANCH_PROJECTS } from './data/mainBranchProjects';
import { DimensionScore, PortfolioProject, HonorAward } from './types';

// Portfolio Components
import { Navbar, AppViewMode } from './components/portfolio/Navbar';
import { PrintDossier } from './components/PrintDossier';
import { PuckEditorPage, PuckPageRenderer, type PuckPageId, type PuckRuntime } from './puck/puck-pages';
import { loadPageData } from './puck/storage';

export default function App() {
  const routeToView = (pathname: string): AppViewMode => {
    if (pathname === '/projects') return 'projects-page';
    if (pathname === '/honors') return 'awards-page';
    if (pathname === '/labs') return 'labs-page';
    if (pathname === '/site-quality') return 'audit';
    return 'portfolio';
  };
  const [viewMode, setViewModeState] = useState<AppViewMode>(() => routeToView(window.location.pathname));
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedLabTab, setSelectedLabTab] = useState<string>('aether-lab');

  const viewToRoute: Record<AppViewMode, string> = {
    portfolio: '/',
    'projects-page': '/projects',
    'awards-page': '/honors',
    'labs-page': '/labs',
    audit: '/site-quality',
    editor: '/editor',
  };
  const setViewMode = (nextView: AppViewMode) => {
    setViewModeState(nextView);
    const nextRoute = viewToRoute[nextView];
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({ view: nextView }, '', nextRoute);
    }
  };

  useEffect(() => {
    const handlePopState = () => setViewModeState(routeToView(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const pageMeta: Record<AppViewMode, { title: string; description: string }> = {
      portfolio: {
        title: 'Aarti Sri Ravikumar | Student Researcher & Civic Technology Portfolio',
        description: 'Aarti Sri Ravikumar’s public research portfolio: student-built software, resilient learning systems, civic technology, climate research, technical writing, and GitHub-backed project evidence.',
      },
      'projects-page': {
        title: 'Research Projects | Aarti Sri Ravikumar',
        description: 'Explore Aarti Sri Ravikumar’s evidence-led software projects across student well-being, MBTA transit, climate resilience, AI legibility, GIS, and privacy.',
      },
      'awards-page': {
        title: 'Honors & Service | Aarti Sri Ravikumar',
        description: 'Recognition, service, academic milestones, and community contributions from student researcher Aarti Sri Ravikumar.',
      },
      'labs-page': {
        title: 'Interactive Research Labs | Aarti Sri Ravikumar',
        description: 'Interactive demonstrations for Aether student resiliency, Boston MBTA transit analysis, urban climate resilience, and machine discoverability research.',
      },
      audit: {
        title: 'Site Quality & Methodology | ai-aarti.com',
        description: 'Transparent site quality, accessibility, technical, and discoverability methodology for ai-aarti.com.',
      },
      editor: {
        title: 'Site Editor | ai-aarti.com',
        description: 'Local content editor for ai-aarti.com.',
      },
    };
    document.title = pageMeta[viewMode].title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    description?.setAttribute('content', pageMeta[viewMode].description);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    canonical?.setAttribute('href', `https://ai-aarti.com${viewToRoute[viewMode]}`);
  }, [viewMode]);

  // Dynamic state for projects and awards with localStorage persistence
  const [projects, setProjects] = useState<PortfolioProject[]>(MAIN_BRANCH_PROJECTS);

  const [awards, setAwards] = useState<HonorAward[]>(() => {
    try {
      const saved = localStorage.getItem('ai_aarti_custom_awards');
      if (saved) {
        const parsed = JSON.parse(saved);
        const existingIds = new Set(HONORS_LIST.map((a) => a.id));
        const customOnly = parsed.filter((a: HonorAward) => !existingIds.has(a.id));
        return [...HONORS_LIST, ...customOnly];
      }
    } catch (e) {
      console.error('Failed to load custom awards from storage', e);
    }
    return HONORS_LIST;
  });

  const handleAddProject = (newProject: PortfolioProject) => {
    setProjects((prev) => {
      const updated = [newProject, ...prev];
      try {
        localStorage.setItem('ai_aarti_custom_projects', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save projects to storage', e);
      }
      return updated;
    });
  };

  const handleAddAward = (newAward: HonorAward) => {
    setAwards((prev) => {
      const updated = [newAward, ...prev];
      try {
        localStorage.setItem('ai_aarti_custom_awards', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save awards to storage', e);
      }
      return updated;
    });
  };

  // Updated 10.0 Ramped Score Dimensions
  const rampedDimensions: DimensionScore[] = useMemo(() => [
    {
      id: 'civic-impact',
      name: 'Civic & Community Impact',
      category: 'impact',
      score: 10.0,
      weight: 25,
      iconName: 'HeartHandshake',
      highlight: 'Youth well-being (Aether), MBTA transit equity, and urban climate models deployed.',
      details: [
        'Aether 4-tier model addresses adolescent mental resiliency with 0 clinical overreach.',
        'Boston MBTA bus analysis highlights suburban commuter delay disparities on Routes 426/429.',
        'Urban climate heat island simulator directly models tree canopy cooling and flood retention.',
        'Broadcom Coding with Commitment & Citadel Securities Innovation Prize winner.'
      ],
      benchmarkAverage: 6.0
    },
    {
      id: 'engineering-rigor',
      name: 'Systems Architecture & Labs',
      category: 'engineering',
      score: 10.0,
      weight: 20,
      iconName: 'Cpu',
      highlight: 'Zero-click interactive live sandboxes for Aether, MBTA, and Climate resilience.',
      details: [
        'Live interactive sandboxes allow immediate parameter testing and verification.',
        'TypeScript modular architecture with clean separation of concerns.',
        'Integration of GTFS real-time feeds and GIS environmental datasets.',
        'Lightweight, ultra-fast client-side execution with edge caching.'
      ],
      benchmarkAverage: 6.4
    },
    {
      id: 'ethics-safety',
      name: 'Ethical Guardrails & Boundaries',
      category: 'ethics',
      score: 10.0,
      weight: 15,
      iconName: 'ShieldCheck',
      highlight: 'Exemplary non-clinical boundaries, privacy protection, and transparent disclaimers.',
      details: [
        'Zero automated diagnostic claims; all workflows explicitly scaffold adult/counselor referrals.',
        'Complete user privacy with no third-party data tracking or telemetry harvesting.',
        'Transparent guidance counselor conversation starters and downloadable PDFs.',
        'Ethical governance protocol documented in technical whitepapers.'
      ],
      benchmarkAverage: 5.2
    },
    {
      id: 'technical-writing',
      name: 'Technical Writing & Narrative',
      category: 'clarity',
      score: 10.0,
      weight: 15,
      iconName: 'FileText',
      highlight: 'Clear, evidence-led documentation and published research essays.',
      details: [
        '3 published technical essays on portfolio UX, research workflows, and clear writing.',
        'Published 2026 Aether Student Resiliency Framework whitepaper PDF.',
        'Jargon-free explanations accessible to students, educators, and admissions committees.',
        'Explicit hypothesis-testing cycles and architecture trade-off records.'
      ],
      benchmarkAverage: 6.8
    },
    {
      id: 'ai-discoverability',
      name: 'Search & LLM Legibility',
      category: 'discoverability',
      score: 10.0,
      weight: 15,
      iconName: 'Bot',
      highlight: 'Complete schema.org linked data graph, llms.txt, and zero-hallucination agent readiness.',
      details: [
        'Valid Schema.org Person, CreativeWork, and Organization JSON-LD linked graphs.',
        'Standardized /llms.txt and /llms-full.txt endpoints for Gemini, Claude, GPT, and Perplexity.',
        'Robots directives, sitemaps, and canonical link integrity tested.',
        'Structured content chunks prevent hallucinated claims during LLM summarization.'
      ],
      benchmarkAverage: 5.5
    },
    {
      id: 'ux-accessibility',
      name: 'UI/UX & Accessibility',
      category: 'ux',
      score: 10.0,
      weight: 10,
      iconName: 'Sparkles',
      highlight: 'WCAG AAA contrast, responsive mobile touch targets, and typography pairing.',
      details: [
        'Sophisticated neutral color system with Outfit and Plus Jakarta Sans typography pairing.',
        'Full responsive fidelity from 320px mobile to ultra-wide desktop monitors.',
        'Print-ready stylesheet for institutional executive dossier export.',
        'Fast page loads with optimized asset bundling and zero layout shift.'
      ],
      benchmarkAverage: 6.9
    }
  ], []);

  const [dimensions, setDimensions] = useState<DimensionScore[]>(rampedDimensions);

  // Compute current weighted score (10.0 / 10.0)
  const currentOverallScore = useMemo(() => {
    const totalWeight = dimensions.reduce((sum, d) => sum + d.weight, 0);
    if (totalWeight === 0) return 10.0;
    const weightedSum = dimensions.reduce((sum, d) => sum + (d.score * d.weight), 0);
    return weightedSum / totalWeight;
  }, [dimensions]);

  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (viewMode !== 'portfolio') {
      setViewMode('portfolio');
    }
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleOpenLab = (labId: string) => {
    setSelectedLabTab(labId);
    setViewMode('labs-page');
  };

  const handlePrint = () => {
    window.print();
  };

  const getPuckData = (page: PuckPageId) => loadPageData(page);

  const puckRuntime: PuckRuntime = {
    projects,
    awards,
    dimensions,
    calculatedScore: currentOverallScore,
    activeLabTab: selectedLabTab,
    onSelectLab: handleOpenLab,
    onAddProject: handleAddProject,
    onAddAward: handleAddAward,
    onNavigateHome: () => setViewMode('portfolio'),
    onNavigateSection: handleNavigateSection,
    onViewProjects: () => setViewMode('projects-page'),
    onViewAwards: () => setViewMode('awards-page'),
    onViewLabs: () => setViewMode('labs-page'),
    onOpenAudit: () => setViewMode('audit'),
    onScoresChange: setDimensions,
    onResetScores: () => setDimensions(rampedDimensions),
    onPrint: handlePrint,
  };

  return (
    <div className="site-shell cognitive-calm min-h-screen flex flex-col font-sans">
      {/* Printable Report View (Visible only during window.print()) */}
      <PrintDossier score={currentOverallScore} dimensions={dimensions} />

      {/* Screen Interactive Application (Hidden during print) */}
      <div className="flex-1 flex flex-col print:hidden">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {/* Navigation Bar with View & Page Switcher */}
        <Navbar
          currentView={viewMode}
          onSelectView={setViewMode}
          onNavigateSection={handleNavigateSection}
          activeSection={activeSection}
          projectCount={MAIN_BRANCH_PROJECTS.length}
          awardsCount={awards.length}
          onViewLabs={puckRuntime.onViewLabs}
        />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {viewMode === 'portfolio' && <PuckPageRenderer page="portfolio" data={getPuckData('portfolio')} runtime={puckRuntime} />}
          {viewMode === 'projects-page' && <PuckPageRenderer page="projects-page" data={getPuckData('projects-page')} runtime={puckRuntime} />}
          {viewMode === 'awards-page' && <PuckPageRenderer page="awards-page" data={getPuckData('awards-page')} runtime={puckRuntime} />}
          {viewMode === 'labs-page' && <PuckPageRenderer page="labs-page" data={getPuckData('labs-page')} runtime={puckRuntime} />}
          {viewMode === 'audit' && <PuckPageRenderer page="audit" data={getPuckData('audit')} runtime={puckRuntime} />}
        </main>
      </div>
      {viewMode === 'editor' && <PuckEditorPage runtime={puckRuntime} onExit={() => setViewMode('portfolio')} />}
    </div>
  );
}
