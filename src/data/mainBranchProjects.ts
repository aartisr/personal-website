import { PortfolioProject } from '../types';
import { REPOSITORY_PORTFOLIO, RepositoryCategory } from './repositoryPortfolio';

const categoryMap: Record<RepositoryCategory, PortfolioProject['category']> = {
  'Climate & civic systems': 'Urban Climate & GIS',
  'Health & human resilience': 'Youth Well-Being & EdTech',
  'Education & productivity': 'Academic & Mentorship',
  'Robotics, space & autonomy': 'Open Source Tools',
  'AI, security & infrastructure': 'Machine Legibility & AI',
  'Products, community & practice': 'Academic & Mentorship',
  'Research tooling & prototypes': 'Open Source Tools',
};

/**
 * The canonical project count is the 55-repository main-branch index.
 * Repository presence is stated conservatively; it does not imply deployment,
 * validation, adoption, or real-world impact.
 */
export const MAIN_BRANCH_PROJECTS: PortfolioProject[] = REPOSITORY_PORTFOLIO.map((repository, index) => ({
  id: repository.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  title: repository.name,
  subtitle: 'Public repository record',
  category: categoryMap[repository.category],
  status: 'Repository Evidence',
  year: 'Main branch repository index',
  featured: index < 4,
  summary: repository.description || 'Public repository in the main-branch project index.',
  problemStatement: 'Repository scope is described by the public repository record.',
  solutionArchitecture: repository.description || 'Implementation details are available in the linked repository.',
  impactMetrics: [{ label: 'Evidence state', value: 'Repository evidence' }],
  keyStrengths: ['Public GitHub repository', 'Conservative project description', 'Canonical source link available'],
  techStack: repository.language ? [repository.language] : ['Public GitHub repository'],
  githubUrl: repository.url,
  liveDemoUrl: repository.homepage,
})) satisfies PortfolioProject[];
