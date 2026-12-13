import type { PuckPageId } from './types';

export interface PuckPageDefinition { label: string; blocks: string[]; }

export const PAGE_DEFINITIONS: Record<PuckPageId, PuckPageDefinition> = {
  portfolio: {
    label: 'Portfolio',
    blocks: ['HeroSection', 'FeaturedResearchSection', 'MethodologySection', 'ResearchPortfolioOverview', 'PortfolioFooter'],
  },
  'projects-page': { label: 'Projects', blocks: ['ProjectsPage', 'PortfolioFooter'] },
  'awards-page': { label: 'Awards', blocks: ['AwardsPage', 'PortfolioFooter'] },
  'labs-page': { label: 'Live labs', blocks: ['InteractiveLabsHub', 'PortfolioFooter'] },
  'contact-page': { label: 'Start a conversation', blocks: ['CollaborateSection', 'PortfolioFooter'] },
  audit: { label: 'Site quality', blocks: ['AuditHeader', 'RatingHero', 'ScorecardMatrix', 'ProjectDeepDive', 'InteractiveScoreCustomizer', 'AIReviewGenerator', 'SiteHealthAudit', 'ActionableRoadmap', 'AuditFooter'] },
};

export const PUCK_PAGE_IDS = Object.keys(PAGE_DEFINITIONS) as PuckPageId[];
