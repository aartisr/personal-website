import type { Data } from '@puckeditor/core';
import type { DimensionScore, HonorAward, PortfolioProject } from '../types';

export type PuckPageId = 'portfolio' | 'projects-page' | 'awards-page' | 'labs-page' | 'contact-page' | 'audit';

export interface PuckRuntime {
  projects: PortfolioProject[];
  awards: HonorAward[];
  dimensions: DimensionScore[];
  calculatedScore: number;
  activeLabTab: string;
  onSelectLab: (labId: string) => void;
  onAddProject: (project: PortfolioProject) => void;
  onAddAward: (award: HonorAward) => void;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onViewProjects: () => void;
  onViewAwards: () => void;
  onViewLabs: () => void;
  onOpenAudit: () => void;
  onScoresChange: (dimensions: DimensionScore[]) => void;
  onResetScores: () => void;
  onPrint: () => void;
}

export interface SectionProps {
  label: string;
  description: string;
  visible: boolean;
}

export interface EditableTextSectionProps extends SectionProps {
  eyebrow: string;
  title: string;
  body: string;
  tone: 'neutral' | 'indigo' | 'amber' | 'emerald';
  alignment: 'left' | 'center';
}

export type StoredPuckPages = Partial<Record<PuckPageId, Data>>;
