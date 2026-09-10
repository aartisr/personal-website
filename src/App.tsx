/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { BASELINE_DIMENSIONS } from './data/auditData';
import { PORTFOLIO_PROJECTS_LIST, HONORS_LIST } from './data/portfolioData';
import { DimensionScore, PortfolioProject, HonorAward } from './types';

// Portfolio Components
import { Navbar, AppViewMode } from './components/portfolio/Navbar';
import { HeroSection } from './components/portfolio/HeroSection';
import { ResearchAgendaSection } from './components/portfolio/ResearchAgendaSection';
import { InteractiveLabsHub } from './components/portfolio/InteractiveLabsHub';
import { AetherFrameworkSection } from './components/portfolio/AetherFrameworkSection';
import { MethodologySection } from './components/portfolio/MethodologySection';
import { HonorsServiceSection } from './components/portfolio/HonorsServiceSection';
import { AcademicJourneySection } from './components/portfolio/AcademicJourneySection';
import { BlogSection } from './components/portfolio/BlogSection';
import { Web3ProofSection } from './components/portfolio/Web3ProofSection';
import { CollaborateSection } from './components/portfolio/CollaborateSection';
import { FAQSection } from './components/portfolio/FAQSection';
import { PortfolioFooter } from './components/portfolio/PortfolioFooter';

// Dedicated New Pages
import { ProjectsPage } from './components/portfolio/ProjectsPage';
import { AwardsPage } from './components/portfolio/AwardsPage';

// Audit Dossier Components
import { Header as AuditHeader } from './components/Header';
import { RatingHero } from './components/RatingHero';
import { ScorecardMatrix } from './components/ScorecardMatrix';
import { ProjectDeepDive } from './components/ProjectDeepDive';
import { InteractiveScoreCustomizer } from './components/InteractiveScoreCustomizer';
import { AIReviewGenerator } from './components/AIReviewGenerator';
import { SiteHealthAudit } from './components/SiteHealthAudit';
import { ActionableRoadmap } from './components/ActionableRoadmap';
import { Footer as AuditFooter } from './components/Footer';
import { PrintDossier } from './components/PrintDossier';

export default function App() {
  const [viewMode, setViewMode] = useState<AppViewMode>('portfolio');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedLabTab, setSelectedLabTab] = useState<string>('aether-lab');

  // Dynamic state for projects and awards with localStorage persistence
  const [projects, setProjects] = useState<PortfolioProject[]>(() => {
    try {
      const saved = localStorage.getItem('ai_aarti_custom_projects');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with default list avoiding duplicates
        const existingIds = new Set(PORTFOLIO_PROJECTS_LIST.map((p) => p.id));
        const customOnly = parsed.filter((p: PortfolioProject) => !existingIds.has(p.id));
        return [...PORTFOLIO_PROJECTS_LIST, ...customOnly];
      }
    } catch (e) {
      console.error('Failed to load custom projects from storage', e);
    }
    return PORTFOLIO_PROJECTS_LIST;
  });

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
    setViewMode('portfolio');
    handleNavigateSection('interactive-labs');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white font-sans">
      {/* Printable Report View (Visible only during window.print()) */}
      <PrintDossier score={currentOverallScore} dimensions={dimensions} />

      {/* Screen Interactive Application (Hidden during print) */}
      <div className="flex-1 flex flex-col print:hidden">
        {/* Navigation Bar with View & Page Switcher */}
        <Navbar
          currentView={viewMode}
          onSelectView={setViewMode}
          onNavigateSection={handleNavigateSection}
          activeSection={activeSection}
          projectCount={projects.length}
          awardsCount={awards.length}
        />

        <main className="flex-1">
          {viewMode === 'portfolio' && (
            /* ================= 10/10 CURATED HOME PORTFOLIO ================= */
            <div className="animate-in fade-in duration-200">
              {/* Hero Section */}
              <HeroSection onNavigateSection={handleNavigateSection} />

              {/* Research Agenda & Core Pillars */}
              <ResearchAgendaSection 
                projects={projects}
                onSelectLab={handleOpenLab}
                onViewAllProjects={() => setViewMode('projects-page')}
              />

              {/* Live Interactive Labs Hub (4 Sandboxes) */}
              <InteractiveLabsHub
                activeLabTab={selectedLabTab}
                onTabChange={setSelectedLabTab}
              />

              {/* Aether Framework Deep Dive */}
              <AetherFrameworkSection onOpenLab={() => handleOpenLab('aether-lab')} />

              {/* 4-Phase Research & Engineering Methodology */}
              <MethodologySection />

              {/* Verified Honors & Awards */}
              <HonorsServiceSection 
                awards={awards}
                onViewAllAwards={() => setViewMode('awards-page')}
              />

              {/* Academic Journey Timeline */}
              <AcademicJourneySection />

              {/* Research Notes & Technical Writing (Blog) */}
              <BlogSection />

              {/* Web3 Provenance & Authenticity Hub */}
              <Web3ProofSection />

              {/* Reviewer & Collaboration Center */}
              <CollaborateSection />

              {/* Reviewer & Mentor FAQs */}
              <FAQSection />

              {/* Portfolio Footer */}
              <PortfolioFooter
                onNavigateSection={handleNavigateSection}
                onOpenAudit={() => setViewMode('audit')}
              />
            </div>
          )}

          {viewMode === 'projects-page' && (
            /* ================= DEDICATED ALL PROJECTS & SYSTEMS PAGE ================= */
            <div className="animate-in fade-in duration-200">
              <ProjectsPage
                projects={projects}
                onAddProject={handleAddProject}
                onOpenLab={handleOpenLab}
                onNavigateHome={() => setViewMode('portfolio')}
              />
              <PortfolioFooter
                onNavigateSection={handleNavigateSection}
                onOpenAudit={() => setViewMode('audit')}
              />
            </div>
          )}

          {viewMode === 'awards-page' && (
            /* ================= DEDICATED HONORS & AWARDS REGISTRY PAGE ================= */
            <div className="animate-in fade-in duration-200">
              <AwardsPage
                awards={awards}
                onAddAward={handleAddAward}
                onNavigateHome={() => setViewMode('portfolio')}
              />
              <PortfolioFooter
                onNavigateSection={handleNavigateSection}
                onOpenAudit={() => setViewMode('audit')}
              />
            </div>
          )}

          {viewMode === 'audit' && (
            /* ================= FORMAL 10/10 AUDIT & RATING DOSSIER ================= */
            <div className="animate-in fade-in duration-200">
              <AuditHeader
                currentScore={currentOverallScore}
                onPrint={handlePrint}
                activeSection={activeSection}
                onSelectSection={handleNavigateSection}
              />

              {/* Rating Hero Header */}
              <div id="overview">
                <RatingHero
                  score={currentOverallScore}
                  onNavigateToMatrix={() => handleNavigateSection('matrix')}
                  onNavigateToCustomizer={() => handleNavigateSection('customizer')}
                />
              </div>

              {/* Multi-Dimensional 6-Pillar Scorecard Matrix */}
              <ScorecardMatrix dimensions={dimensions} />

              {/* Granular Project Deep Dives */}
              <ProjectDeepDive />

              {/* Interactive Score Simulator */}
              <InteractiveScoreCustomizer
                dimensions={dimensions}
                onScoresChange={setDimensions}
                onReset={() => setDimensions(rampedDimensions)}
                calculatedScore={currentOverallScore}
              />

              {/* AI Persona Review Generator */}
              <AIReviewGenerator />

              {/* Site Health & Telemetry Audit */}
              <SiteHealthAudit />

              {/* 10.0 Actionable Strategic Roadmap */}
              <ActionableRoadmap />

              {/* Audit Footer */}
              <AuditFooter />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
