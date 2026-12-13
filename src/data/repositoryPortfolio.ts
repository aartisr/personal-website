export type RepositoryCategory =
  | 'Climate & civic systems'
  | 'Health & human resilience'
  | 'Education & productivity'
  | 'Robotics, space & autonomy'
  | 'AI, security & infrastructure'
  | 'Products, community & practice'
  | 'Research tooling & prototypes';

export interface RepositoryPortfolioItem {
  name: string;
  category: RepositoryCategory;
  description?: string;
  language?: string;
  stars?: number;
  url?: string;
  homepage?: string;
}

const repo = (
  name: string,
  category: RepositoryCategory,
  description?: string,
  language?: string,
  stars = 0,
): RepositoryPortfolioItem => ({ name, category, description, language, stars, url: `https://github.com/aartisr/${name}` });

export const REPOSITORY_STORAGE_KEY = 'aarti-repository-portfolio-v1';

/**
 * Public repository snapshot reviewed from github.com/aartisr on 2026-12-13.
 * Descriptions are intentionally conservative: repository names are evidence;
 * they are not treated as proof of deployment, publication, or validation.
 */
export const REPOSITORY_PORTFOLIO: RepositoryPortfolioItem[] = [
  repo('urban-heat-democratization', 'Climate & civic systems', 'Research-informed tools for urban heat evidence, cooling access, and accountable climate adaptation.', 'HTML'),
  repo('heat-fire-democratization', 'Climate & civic systems', 'Equitable spectral graph intelligence for extreme heat and wildfires.', 'TypeScript'),
  repo('kwin-city-portal', 'Climate & civic systems', 'A civic-facing city information and systems portal.', 'TypeScript'),
  repo('swift-city-portal', 'Climate & civic systems', 'A city-portal prototype for civic information and service discovery.', 'TypeScript'),
  repo('symbiocen-rudt', 'Climate & civic systems', 'Multi-agent generative AI and digital-twin framework for regenerative urban symbiosis.', 'TypeScript'),
  repo('governance-app', 'Climate & civic systems', 'A prototype for participatory governance workflows.', 'TypeScript'),
  repo('capitol', 'Climate & civic systems', 'A civic and public-systems prototype.', ''),
  repo('spectral_urbanism_boston', 'Climate & civic systems', 'Boston-focused spectral urbanism research workspace.', 'Python'),
  repo('spectral-urbanism', 'Climate & civic systems', 'PCSS-II science project exploring spectral urbanism.', 'Python', 1),
  repo('win-material-intelligence-cloud', 'Climate & civic systems', 'A material-intelligence cloud prototype for environmental systems.', 'TypeScript'),

  repo('aether', 'Health & human resilience', 'Multi-modal, research-driven architectural framework for student mental-health resilience.', 'TypeScript', 1),
  repo('buddhi-align-app', 'Health & human resilience', 'Personal clarity and vasana-reduction companion designed around reflection, care, and purposeful action.', 'TypeScript'),
  repo('biodigital-cmr', 'Health & human resilience', 'Bio-digital closed-loop myocardial regeneration concept.', 'TypeScript'),
  repo('salus-pramana-medical', 'Health & human resilience', 'Evidence-first comparison of medical traditions without pretending all evidence is equivalent.', 'TypeScript'),
  repo('medical-iot', 'Health & human resilience', 'Medical Internet-of-Things prototype.', 'TypeScript'),
  repo('fractals', 'Health & human resilience', 'Science project connecting fractal mathematics, image analysis, and medical-imaging exploration.', 'Python', 1),
  repo('fractals-web', 'Health & human resilience', 'Modular research and learning environment for exploring fractals, comparing visual evidence, documenting methods, and sharing results.', 'TypeScript'),

  repo('student-productivity-hub', 'Education & productivity', 'Student-centric, research-oriented, mobile-first study operating system.', 'TypeScript'),
  repo('task-laureate', 'Education & productivity', 'Calm, private, local-first task workspace for turning an overwhelming list into one feasible next action.', 'TypeScript', 1),
  repo('dmv-question-bank', 'Education & productivity', 'Interactive question-bank and study workflow prototype.', 'TypeScript'),
  repo('psat-master', 'Education & productivity', 'PSAT study and practice platform.', 'TypeScript'),
  repo('psat-master-etl', 'Education & productivity', 'ETL and data preparation layer for PSAT study content.', 'TypeScript'),
  repo('psat-databridge', 'Education & productivity', 'Data bridge for educational assessment workflows.', 'TypeScript'),
  repo('Polyglot-Arcade-Tutor', 'Education & productivity', 'Interactive retro-game development lessons in JavaScript, Python, and Java.', 'TypeScript'),
  repo('quadratic-polypad', 'Education & productivity', 'Interactive quadratic-math learning prototype.', 'TypeScript'),
  repo('pcss-clubs', 'Education & productivity', 'School-club discovery and coordination platform.', 'TypeScript'),
  repo('pcss-robotics', 'Education & productivity', 'Robotics program platform and project workspace.', 'TypeScript'),
  repo('pcssiirobotics', 'Education & productivity', 'School robotics community and contribution workspace.', 'TypeScript'),
  repo('clubsync', 'Education & productivity', 'School-wide robotics club and inter-club collaboration framework.', 'TypeScript'),
  repo('hackclub-neon-pulsar', 'Education & productivity', 'Student hack-club project workspace.', 'TypeScript'),

  repo('autonomous-swarm-simulator', 'Robotics, space & autonomy', 'Autonomous multi-agent swarm simulation prototype.', 'TypeScript'),
  repo('computer-vision-target-tracking', 'Robotics, space & autonomy', 'Computer-vision target-tracking prototype.', 'TypeScript'),
  repo('high-throughput-sat-engine', 'Robotics, space & autonomy', 'High-throughput satellite systems prototype.', 'TypeScript'),
  repo('cubesat-simulator', 'Robotics, space & autonomy', 'CubeSat simulation and mission-systems prototype.', 'TypeScript'),
  repo('sentinelav', 'Robotics, space & autonomy', 'Autonomous-vehicle and sensing prototype.', 'TypeScript'),
  repo('heimdall-electra', 'Robotics, space & autonomy', 'Reproducible research foundation for testing a high-risk hypothesis involving passive electromagnetic sensing and orbital debris.', 'Python'),
  repo('half-life-hardware', 'Robotics, space & autonomy', 'Hardware log and experiment workspace.'),

  repo('zero-trust-mesh-networking', 'AI, security & infrastructure', 'Zero-trust mesh-networking prototype.', 'TypeScript'),
  repo('apex-eval', 'AI, security & infrastructure', 'Evaluation and benchmarking workspace.', 'TypeScript'),
  repo('search-visibility-engine', 'AI, security & infrastructure', 'Search visibility and discoverability tooling.', 'JavaScript'),
  repo('spec-kit', 'AI, security & infrastructure', 'Spec-Kit Visual Studio workspace.', 'TypeScript'),
  repo('hackathon-code-optimizer', 'AI, security & infrastructure', 'Hackathon code-optimization prototype.', 'JavaScript'),
  repo('hackathon-streamlit', 'AI, security & infrastructure', 'Hackathon Python optimizer workspace.', 'Python'),
  repo('smart-insurance', 'AI, security & infrastructure', 'Smart-insurance product and decision-support prototype.', 'TypeScript'),
  repo('mbta-tracker', 'AI, security & infrastructure', 'Transit tracking and data workflow prototype.', 'TypeScript'),

  repo('autograph-exchange', 'Products, community & practice', 'Standalone product and reusable platform module for asking, giving, and preserving written autographs.', 'TypeScript'),
  repo('charitable-foundation', 'Products, community & practice', 'Harmony Hope Foundation charitable website.', 'TypeScript'),
  repo('baja-associates-app', 'Products, community & practice', 'Organization and service platform prototype.', 'TypeScript'),
  repo('forever_lotus', 'Products, community & practice', 'Community and practice-oriented product workspace.', 'TypeScript'),
  repo('artiliadin', 'Products, community & practice', 'Product prototype and experimental interface.', 'TypeScript'),
  repo('crm-ui-mock', 'Products, community & practice', 'CRM interface mock and collaboration workspace.'),
  repo('crm-mock', 'Products, community & practice', 'CRM functionality prototype.'),

  repo('personal-website', 'Research tooling & prototypes', 'Portfolio, research narrative, and evidence index.'),
  repo('publications', 'Research tooling & prototypes', 'Publications and research-record presentation workspace.', 'TypeScript'),
  repo('aartisr', 'Research tooling & prototypes', 'GitHub profile configuration and public project index.'),
];

export const REPOSITORY_CATEGORIES = Array.from(
  new Set(REPOSITORY_PORTFOLIO.map((repository) => repository.category)),
);
