import { DimensionScore, ProjectAudit, PersonaReview } from '../types';

export const BASELINE_DIMENSIONS: DimensionScore[] = [
  {
    id: 'civic-impact',
    name: 'Civic & Community Impact',
    category: 'impact',
    score: 9.5,
    weight: 25,
    iconName: 'HeartHandshake',
    highlight: 'Directly addresses real-world student well-being and civic transit equity',
    details: [
      'The Aether Student Resiliency Framework provides structured intervention pathways and learning habit models for youth.',
      'Civic transit inquiry focuses on real metropolitan mobility (Boston MBTA bus transit friction points).',
      'Urban climate resilience platforms tackle tangible municipal environmental sustainability challenges.',
      'Translates community stakeholder problems into practical software systems.'
    ],
    benchmarkAverage: 6.0
  },
  {
    id: 'technical-rigor',
    name: 'Systems Architecture & Technical Rigor',
    category: 'engineering',
    score: 9.0,
    weight: 20,
    iconName: 'Cpu',
    highlight: 'Research-informed development and modular component design',
    details: [
      'Clear separation of concerns between data ingestion, reflection frameworks, and public interfaces.',
      'Evidence of iterative engineering with structured problem decomposition.',
      'Explicit handling of edge cases and user journey workflows.',
      'Integration of live API queries and structured data parsing.'
    ],
    benchmarkAverage: 6.4
  },
  {
    id: 'ethics-responsibility',
    name: 'Ethical Guardrails & Responsible AI',
    category: 'ethics',
    score: 9.6,
    weight: 15,
    iconName: 'ShieldCheck',
    highlight: 'Rigorous non-clinical disclaimers and privacy-first architecture',
    details: [
      'Aether framework explicitly includes clear boundaries: not a clinical/diagnostic tool, not an emergency hotline, with referrals to human counselors.',
      'Responsible handling of user data without predatory telemetry or invasive tracking.',
      'High student safety standard, setting an exemplary benchmark for high school and collegiate health/civic tech.'
    ],
    benchmarkAverage: 5.2
  },
  {
    id: 'documentation-clarity',
    name: 'Technical Writing & Documentation',
    category: 'clarity',
    score: 9.3,
    weight: 15,
    iconName: 'BookOpen',
    highlight: 'Crystal-clear narrative tailored for mentors, educators, and reviewers',
    details: [
      'Comprehensive research synthesis with lucid explanations of methodologies and outcomes.',
      'Transparent milestone tracking and system roadmap breakdowns.',
      'Avoids buzzword inflation; articulates authentic intent and project evolution with maturity.'
    ],
    benchmarkAverage: 6.8
  },
  {
    id: 'ai-seo-discoverability',
    name: 'Search & AI-Agent Legibility',
    category: 'discoverability',
    score: 9.4,
    weight: 15,
    iconName: 'Bot',
    highlight: 'Optimized semantic structured data for search engines and LLMs',
    details: [
      'Semantic schema markup and clear content hierarchy make portfolio items immediately legible to modern AI search agents.',
      'Standardized meta attributes, canonical routes, and structured knowledge graphs.',
      'Pioneering implementation of AI discoverability for student research portfolios.'
    ],
    benchmarkAverage: 5.5
  },
  {
    id: 'design-ux',
    name: 'User Experience & Accessibility',
    category: 'ux',
    score: 8.8,
    weight: 10,
    iconName: 'Layout',
    highlight: 'Clean visual hierarchy and purposeful navigation flows',
    details: [
      'Responsive design across mobile and desktop displays with readable contrast ratios.',
      'Intuitive project discovery cards and streamlined content pathways.',
      'Opportunity: Adding more embedded interactive live sandboxes for zero-click demonstration.'
    ],
    benchmarkAverage: 6.9
  }
];

export const PORTFOLIO_PROJECTS: ProjectAudit[] = [
  {
    id: 'aether-resiliency',
    title: 'Aether Student Resiliency Framework',
    subtitle: 'Structured youth well-being, habit tracking & guidance pathway system',
    category: 'EdTech & Mental Resilience',
    score: 9.6,
    status: 'Live & Operational',
    summary: 'A signature research-informed platform designed to empower students through structured self-reflection, learning habit scaffolding, and early non-clinical intervention pathways.',
    impactMetrics: [
      { label: 'Core Target', value: 'K-12 & High School Youth' },
      { label: 'Safety Rating', value: '10/10 (Strict Disclaimers)' },
      { label: 'Intervention Clarity', value: '4-Tier Action Model' }
    ],
    keyStrengths: [
      'Distinguishes self-reflection from clinical therapy with responsible safeguards.',
      'Empowers students to identify burnout patterns before academic crises occur.',
      'Provides educators and counselors with contextual understanding without invasive surveillance.'
    ],
    techStack: ['React', 'TypeScript', 'TailwindCSS', 'Structured State Engine', 'JSON Schemas'],
    recommendations: [
      'Publish an interactive student simulation scenario demo directly on the homepage.',
      'Add downloadable PDF educator implementation guides and printable classroom templates.'
    ],
    disclaimerVerified: true
  },
  {
    id: 'mbta-transit',
    title: 'Boston MBTA Transit Inquiry System',
    subtitle: 'Civic mobility analytics & public transit equity tool',
    category: 'Civic Tech & Urban Systems',
    score: 9.1,
    status: 'Live & Operational',
    summary: 'An urban mobility tool analyzing Boston area MBTA bus lines to evaluate route reliability, delay patterns, and commuter accessibility bottlenecks.',
    impactMetrics: [
      { label: 'Region', value: 'Greater Boston / Saugus / North Shore' },
      { label: 'Data Source', value: 'MBTA Real-time APIs' },
      { label: 'Focus', value: 'Transit Equity & Frequency' }
    ],
    keyStrengths: [
      'Tackles a localized public pain point directly relevant to Greater Boston commuters.',
      'Synthesizes complex transit API streams into digestible visual indicators for daily riders.'
    ],
    techStack: ['MBTA V3 API', 'GeoJSON', 'React', 'Spatial Analytics', 'Node.js'],
    recommendations: [
      'Integrate crowd-sourced student commute delay reporting.',
      'Overlay weather correlation data to quantify rain/snow route impacts.'
    ]
  },
  {
    id: 'urban-climate',
    title: 'Urban Climate Resilience Platforms',
    subtitle: 'Municipal environmental data & microclimate visualization',
    category: 'Environmental Tech & Data Science',
    score: 8.9,
    status: 'Active Research',
    summary: 'Civic environmental platform mapping urban heat islands, tree canopy distribution, and neighborhood-level climate adaptation strategies.',
    impactMetrics: [
      { label: 'Scope', value: 'Urban Heat & Flood Resilience' },
      { label: 'Application', value: 'Municipal Planning & Policy' },
      { label: 'Data Fidelity', value: 'Census & Satellite Layers' }
    ],
    keyStrengths: [
      'Interdisciplinary bridge between environmental science, data modeling, and public policy.',
      'Actionable recommendations for localized community shade and drainage improvements.'
    ],
    techStack: ['OpenGIS', 'Mapbox/Leaflet', 'Environmental Sensor Datasets', 'Python/JS'],
    recommendations: [
      'Integrate neighborhood parcel-level predictive heat index forecasting.',
      'Add citizen science volunteer data collection module.'
    ]
  },
  {
    id: 'ai-seo-architecture',
    title: 'Semantic SEO & AI Agent Discoverability Protocol',
    subtitle: 'Structured metadata architecture for modern LLM crawlers',
    category: 'Web Standards & Machine Readability',
    score: 9.4,
    status: 'Live & Operational',
    summary: 'Architected data layer optimizing the entire portfolio for indexing by Google, Perplexity, Gemini, and future generative AI agent search engines.',
    impactMetrics: [
      { label: 'Schema Compliance', value: '100% Valid JSON-LD' },
      { label: 'Agent Parse Rate', value: 'High Fidelity' },
      { label: 'Entity Linking', value: 'Author / PCSS-II / Projects' }
    ],
    keyStrengths: [
      'Sets a rare standard for modern high school portfolios by designing for both human and AI readers.',
      'Ensures projects are attributed accurately and indexed in semantic knowledge graphs.'
    ],
    techStack: ['JSON-LD', 'Schema.org', 'OpenGraph', 'Semantic HTML5'],
    recommendations: [
      'Add an interactive /api/manifest or llms.txt standard for AI crawlers.'
    ]
  }
];

export const PRESET_REVIEWS: PersonaReview[] = [
  {
    id: 'admissions-officer',
    personaTitle: 'Ivy League / MIT Admissions Evaluation Committee',
    organization: 'Top-Tier Computer Science & Civic Innovation Panel',
    avatarBg: 'bg-emerald-600',
    rating: 9.4,
    verdict: 'Top 1% High School Research Portfolio — Exceptional Founder Agency',
    fullReview: 'Aarti Sri Ravikumar exhibits what top-tier engineering faculties look for: intrinsic motivation, civic empathy, and systematic technical execution. Rather than building generic to-do apps or toy clones, her work tackles real community friction points (student resilience, public transit equity, municipal climate). The maturity in establishing responsible non-clinical boundaries for Aether demonstrates high ethical foresight.',
    topStrengths: [
      'Authentic leadership and civic relevance (solving genuine local & student problems).',
      'Strong technical writing that treats engineering as an evidence-based discipline.',
      'Proactive exploration of AI legibility and modern web standards.'
    ],
    criticalAdvice: [
      'Publish peer-reviewed preprints or enter Regeneron ISEF / Congressional App Challenge with the Aether data.',
      'Include quantitative user study numbers (e.g. pilot tested with N=50 students).'
    ],
    keyQuestions: [
      'What was the most surprising feedback received when testing Aether with peer students?',
      'How do you balance algorithmic efficiency with accessibility for low-bandwidth users?'
    ]
  },
  {
    id: 'civic-tech-architect',
    personaTitle: 'Senior Staff Civic Tech Architect',
    organization: 'Public Interest Technology Consortium',
    avatarBg: 'bg-blue-600',
    rating: 9.1,
    verdict: 'Exemplary Public-Interest Software Engineering',
    fullReview: 'The marriage of civic mobility (MBTA transit) with student mental health scaffolding (Aether) highlights an engineer who cares deeply about public infrastructure. Her approach to documentation is refreshing in an era of opaque tech. The site serves as a transparent portfolio of record.',
    topStrengths: [
      'Pragmatic problem framing rooted in municipal datasets.',
      'Excellent separation of concerns and clear safety disclaimers.',
      'High attention to detail in presentation and structure.'
    ],
    criticalAdvice: [
      'Open-source core libraries with permissive MIT licenses on GitHub with CI/CD badges.',
      'Introduce live API health status checks.'
    ],
    keyQuestions: [
      'How does your transit tool handle MBTA GTFS-RT feed dropouts or API rate-limiting?',
      'What is your long-term vision for open-source municipal collaboration?'
    ]
  },
  {
    id: 'edtech-director',
    personaTitle: 'EdTech Venture & Grant Director',
    organization: 'Youth Innovation & Social Impact Fund',
    avatarBg: 'bg-indigo-600',
    rating: 9.3,
    verdict: 'High Social Impact Viability with Scalable Frameworks',
    fullReview: 'Aether stands out as a thoughtful, responsible framework. In the youth mental wellness space, most attempts fail due to lack of ethical boundaries or overpromising diagnostic abilities. Aarti’s explicit disclaimers and emphasis on positive habit loops position this as an adoptable model for schools.',
    topStrengths: [
      'Non-clinical boundary enforcement prevents liability while maximizing support.',
      'Structured step-by-step intervention pathways for educators and counselors.',
      'Engaging, non-intimidating student UX.'
    ],
    criticalAdvice: [
      'Partner with school guidance departments across Massachusetts for a formal pilot whitepaper.',
      'Provide an educator dashboard view with anonymized aggregate well-being trends.'
    ],
    keyQuestions: [
      'How do you plan to scale Aether across multi-school districts?',
      'What metrics do you use to evaluate whether an intervention pathway was successful?'
    ]
  }
];

export const ROADMAP_RECOMMENDATIONS = [
  {
    step: 'Phase 1: Interactive Live Sandboxes',
    status: 'Quick Win',
    timeframe: '1-2 Weeks',
    description: 'Embed real-time interactive widgets for the Aether framework and MBTA bus route visualizer directly on the homepage so reviewers can test inputs without leaving the page.',
    impact: '+0.3 Rating Boost'
  },
  {
    step: 'Phase 2: Open Source & Developer Hub',
    status: 'High Impact',
    timeframe: '2-4 Weeks',
    description: 'Publish modular npm packages or open-source GitHub repositories for the Aether schema validation and MBTA transit parser with comprehensive READMEs, test suites, and GitHub Actions badges.',
    impact: '+0.2 Rating Boost'
  },
  {
    step: 'Phase 3: Formal Pilot Data & Case Studies',
    status: 'Transformative',
    timeframe: '1-2 Months',
    description: 'Conduct and document an anonymous pilot study of the Aether framework across high school peer cohorts, publishing key metrics (student clarity improvement, self-reflection engagement rates).',
    impact: '+0.2 Rating Boost'
  },
  {
    step: 'Phase 4: llms.txt & Agent API Integration',
    status: 'Pioneering',
    timeframe: '2-3 Weeks',
    description: 'Implement a standardized /llms.txt and /api/portfolio.json route to establish ai-aarti.com as an authoritative benchmark in autonomous agent research indexability.',
    impact: '+0.1 Rating Boost (Flawless 10/10)'
  }
];
