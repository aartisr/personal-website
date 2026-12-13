import React from 'react';
import type { Config } from '@puckeditor/core';
import { HeroSection } from '../components/portfolio/HeroSection';
import { ResearchAgendaSection } from '../components/portfolio/ResearchAgendaSection';
import { InteractiveLabsHub } from '../components/portfolio/InteractiveLabsHub';
import { AetherFrameworkSection } from '../components/portfolio/AetherFrameworkSection';
import { MethodologySection } from '../components/portfolio/MethodologySection';
import { HonorsServiceSection } from '../components/portfolio/HonorsServiceSection';
import { AcademicJourneySection } from '../components/portfolio/AcademicJourneySection';
import { BlogSection } from '../components/portfolio/BlogSection';
import { Web3ProofSection } from '../components/portfolio/Web3ProofSection';
import { CollaborateSection } from '../components/portfolio/CollaborateSection';
import { FAQSection } from '../components/portfolio/FAQSection';
import { PortfolioFooter } from '../components/portfolio/PortfolioFooter';
import { ResearchPortfolioOverview } from '../components/portfolio/ResearchPortfolioOverview';
import { RepositoryPortfolioSection } from '../components/portfolio/RepositoryPortfolioSection';
import { FeaturedResearchSection } from '../components/portfolio/FeaturedResearchSection';
import { ProjectsPage } from '../components/portfolio/ProjectsPage';
import { AwardsPage } from '../components/portfolio/AwardsPage';
import { Header as AuditHeader } from '../components/Header';
import { RatingHero } from '../components/RatingHero';
import { ScorecardMatrix } from '../components/ScorecardMatrix';
import { ProjectDeepDive } from '../components/ProjectDeepDive';
import { InteractiveScoreCustomizer } from '../components/InteractiveScoreCustomizer';
import { AIReviewGenerator } from '../components/AIReviewGenerator';
import { SiteHealthAudit } from '../components/SiteHealthAudit';
import { ActionableRoadmap } from '../components/ActionableRoadmap';
import { Footer as AuditFooter } from '../components/Footer';
import { createSectionComponent, EditableTextSection } from './sections';
import type { PuckRuntime } from './types';

export function createPuckConfig(runtime: PuckRuntime): Config {
  const section = (label: string, render: () => React.ReactNode) => createSectionComponent(label, render);

  return {
    components: {
      EditableTextSection,
      HeroSection: section('Hero', () => <HeroSection onNavigateSection={runtime.onNavigateSection} onViewAllProjects={runtime.onViewProjects} />),
      ResearchAgendaSection: section('Research agenda', () => <ResearchAgendaSection projects={runtime.projects} onSelectLab={runtime.onSelectLab} onViewAllProjects={runtime.onViewProjects} />),
      ResearchPortfolioOverview: section('Research portfolio overview', () => <ResearchPortfolioOverview onViewAllProjects={runtime.onViewProjects} />),
      RepositoryPortfolioSection: section('Full repository portfolio', () => <RepositoryPortfolioSection />),
      FeaturedResearchSection: section('Featured research dossiers', () => <FeaturedResearchSection onViewAllProjects={runtime.onViewProjects} />),
      InteractiveLabsHub: section('Interactive labs', () => <InteractiveLabsHub activeLabTab={runtime.activeLabTab} onTabChange={runtime.onSelectLab} />),
      AetherFrameworkSection: section('Aether framework', () => <AetherFrameworkSection onOpenLab={() => runtime.onSelectLab('aether-lab')} />),
      MethodologySection: section('Methodology', () => <MethodologySection />),
      HonorsServiceSection: section('Honors and awards', () => <HonorsServiceSection awards={runtime.awards} onViewAllAwards={runtime.onViewAwards} />),
      AcademicJourneySection: section('Academic journey', () => <AcademicJourneySection />),
      BlogSection: section('Research notes', () => <BlogSection />),
      Web3ProofSection: section('Web3 provenance', () => <Web3ProofSection />),
      CollaborateSection: section('Collaboration', () => <CollaborateSection />),
      FAQSection: section('FAQ', () => <FAQSection />),
      PortfolioFooter: section('Portfolio footer', () => <PortfolioFooter onNavigateSection={runtime.onNavigateSection} onViewProjects={runtime.onViewProjects} onViewAwards={runtime.onViewAwards} onViewLabs={runtime.onViewLabs} onOpenAudit={runtime.onOpenAudit} />),
      ProjectsPage: section('Projects directory', () => <ProjectsPage projects={runtime.projects} onAddProject={runtime.onAddProject} onOpenLab={runtime.onSelectLab} onNavigateHome={runtime.onNavigateHome} />),
      AwardsPage: section('Awards registry', () => <AwardsPage awards={runtime.awards} onAddAward={runtime.onAddAward} onNavigateHome={runtime.onNavigateHome} />),
      AuditHeader: section('Audit header', () => <AuditHeader currentScore={runtime.calculatedScore} onPrint={runtime.onPrint} activeSection="overview" onSelectSection={runtime.onNavigateSection} />),
      RatingHero: section('Rating overview', () => <RatingHero score={runtime.calculatedScore} onNavigateToMatrix={() => runtime.onNavigateSection('matrix')} onNavigateToCustomizer={() => runtime.onNavigateSection('customizer')} />),
      ScorecardMatrix: section('Scorecard matrix', () => <ScorecardMatrix dimensions={runtime.dimensions} />),
      ProjectDeepDive: section('Project deep dives', () => <ProjectDeepDive />),
      InteractiveScoreCustomizer: section('Score simulator', () => <InteractiveScoreCustomizer dimensions={runtime.dimensions} onScoresChange={runtime.onScoresChange} onReset={runtime.onResetScores} calculatedScore={runtime.calculatedScore} />),
      AIReviewGenerator: section('AI review generator', () => <AIReviewGenerator />),
      SiteHealthAudit: section('Site health audit', () => <SiteHealthAudit />),
      ActionableRoadmap: section('Actionable roadmap', () => <ActionableRoadmap />),
      AuditFooter: section('Audit footer', () => <AuditFooter />),
    },
  } as unknown as Config;
}
