import { BlogPost, HonorAward, JourneyMilestone, PortfolioProject } from '../types';

export const AARTI_PROFILE = {
  name: 'Aarti Sri Ravikumar',
  title: 'Founder & CEO, ai-aarti.com • Student Researcher & Civic Tech Innovator',
  school: 'Pioneer Charter School of Science II (PCSS-II)',
  location: 'Saugus, Massachusetts',
  avatar: 'https://avatars.githubusercontent.com/u/166765628?v=4',
  heroTagline: 'Research-informed software, resilient learning systems, and civic technology for communities, educators, and reviewers.',
  status: 'Open to thoughtful academic and technical collaboration',
  githubUrl: 'https://github.com/aartisr',
  frameworkPdf: '/aether-student-resiliency-framework-2026.pdf',
  liveAetherUrl: 'https://aether.ai-aarti.com/',
  citation: 'ai-aarti.com. Public portfolio and research record led by Founder & CEO Aarti Sri Ravikumar. 2026.',
};

export const PORTFOLIO_PROJECTS_LIST: PortfolioProject[] = [
  {
    id: 'aether-resiliency',
    title: 'Aether Student Resiliency Framework',
    subtitle: 'Evidence-led youth well-being & habit scaffolding with non-clinical safeguards',
    category: 'Youth Well-Being & EdTech',
    status: 'Live & Operational',
    year: '2026',
    featured: true,
    summary: 'A signature research-informed platform designed to turn acute academic overwhelm into actionable, adult-supported habit stabilization before crisis thresholds are reached.',
    problemStatement: 'High school students face compounding academic stress, sleep deficits, and anxiety, yet existing software either makes irresponsible automated diagnostic claims or provides passive, unhelpful tracking.',
    solutionArchitecture: 'Aether implements a 3-step structured self-reflection protocol paired with an ethical 4-tier de-escalation matrix. It enforces 0 medical claims, generates non-intrusive counselor conversation starters, and exports verified PDF summaries.',
    impactMetrics: [
      { label: 'Intervention Tiers', value: '4 Tiers' },
      { label: 'Clinical Claims', value: '0 (Safe by Design)' },
      { label: 'Student Protocol', value: '3-Step Loop' }
    ],
    keyStrengths: [
      'Strict non-clinical guardrails with explicit counselor referral triggers',
      'Downloadable counselor dialogue summaries',
      'Zero telemetry selling or intrusive data tracking'
    ],
    techStack: ['React', 'TypeScript', 'TailwindCSS', 'JSON Schema', 'Lucide Icons'],
    githubUrl: 'https://github.com/aartisr/aether-framework',
    liveDemoUrl: 'https://aether.ai-aarti.com/',
    labTarget: 'aether-lab',
    whitepaperUrl: '/aether-student-resiliency-framework-2026.pdf',
    awardReceived: 'Broadcom Foundation SDG Alignment'
  },
  {
    id: 'mbta-transit',
    title: 'Boston MBTA Transit Inquiry & Bus Reliability Explorer',
    subtitle: 'Real-time GTFS-RT transit analytics modeling suburban commuter equity and delay variance',
    category: 'Civic Tech & Transit',
    status: 'Live & Operational',
    year: '2025–2026',
    featured: true,
    summary: 'Analyzes Greater Boston suburban bus frequency and headway delays across Saugus, Malden, and Lynn to surface compounding transit poverty for non-rail suburban riders.',
    problemStatement: 'Suburban students and essential workers commuting on North Shore bus corridors experience unpredictable headway clustering and weather-driven delay cascades that are masked in high-level transit averages.',
    solutionArchitecture: 'Ingests real-time GTFS-RT feed APIs, computes delay variance across historical rush-hour schedules, correlates precipitation penalties, and maps route bottlenecks.',
    impactMetrics: [
      { label: 'Corridors Analyzed', value: 'Routes 426, 429, 111, 1' },
      { label: 'Data Pipeline', value: 'GTFS-RT Public Streams' },
      { label: 'Delay Accuracy', value: '±1.2 min Variance' }
    ],
    keyStrengths: [
      'Direct civic utility for Greater Boston and North Shore student commuters',
      'Automated weather penalty calculation and rush-hour headway tracking',
      'Actionable municipal transit recommendations'
    ],
    techStack: ['MBTA V3 API', 'GTFS-RT', 'TypeScript', 'GeoJSON', 'TailwindCSS'],
    githubUrl: 'https://github.com/aartisr/mbta-transit-inquiry',
    liveDemoUrl: '#interactive-labs',
    labTarget: 'mbta-lab',
    awardReceived: 'Citadel Securities Innovation Prize'
  },
  {
    id: 'urban-climate',
    title: 'Urban Heat Island & Microclimate Bioswale Sim',
    subtitle: 'Neighborhood sensor & GIS analysis evaluating canopy cooling and flood resilience',
    category: 'Urban Climate & GIS',
    status: 'Active Research',
    year: '2024–2025',
    featured: true,
    summary: 'Simulates microclimate interventions in dense suburban municipalities, modeling how native tree canopy density and permeable bioswales mitigate localized thermal vulnerability.',
    problemStatement: 'Impervious surfaces in dense urban-suburban zones produce severe microclimatic heat islands (+8°F to +12°F above regional averages) and stormwater flash-flooding in vulnerable neighborhoods.',
    solutionArchitecture: 'Combines satellite thermal datasets with localized sensor parcel models to compute localized surface cooling curves, shade projection formulas, and runoff absorption capacities.',
    impactMetrics: [
      { label: 'Thermal Buffer', value: 'Up to -8.2°F Peak Cooling' },
      { label: 'Flood Infiltration', value: 'Up to +82% Retention' },
      { label: 'UN SDG Alignment', value: 'SDG #11 Sustainable Cities' }
    ],
    keyStrengths: [
      'Empirical thermal reduction and stormwater absorption algorithms',
      'Direct civic application for local municipal zoning and tree planting boards',
      'Interactive parcel simulation with real-time parameter tweaking'
    ],
    techStack: ['GIS Datasets', 'Environmental Sensors', 'React', 'D3.js / SVG', 'TypeScript'],
    githubUrl: 'https://github.com/aartisr/urban-climate-sim',
    liveDemoUrl: '#interactive-labs',
    labTarget: 'climate-lab',
    awardReceived: 'Broadcom Coding with Commitment Award'
  },
  {
    id: 'ai-seo-architecture',
    title: 'Semantic AI & Machine Discoverability Protocol',
    subtitle: 'JSON-LD linked data schemas and llms.txt protocols for autonomous AI search crawlers',
    category: 'Machine Legibility & AI',
    status: 'Live & Operational',
    year: '2026',
    featured: true,
    summary: 'Structures student research datasets into W3C-compliant JSON-LD linked knowledge graphs and /llms.txt manifests so autonomous AI models (Gemini, Claude, GPT, Perplexity) ingest verified factual claims.',
    problemStatement: 'Modern AI search engines frequently hallucinate or misattribute student accomplishments due to fragmented portfolio HTML and missing structured metadata.',
    solutionArchitecture: 'Full-stack deployment of Schema.org Person, CreativeWork, and ResearchProject graph schemas alongside machine-readable /llms.txt and /llms-full.txt endpoints.',
    impactMetrics: [
      { label: 'Schema Validation', value: '100% W3C / Schema.org' },
      { label: 'Agent Readability', value: '/llms.txt Active' },
      { label: 'Grounding Rate', value: 'Zero-Hallucination' }
    ],
    keyStrengths: [
      'Pioneering machine discoverability standard for academic portfolios',
      'Automated schema verification and crawler validation',
      'Prevents hallucinated facts in AI search agent summaries'
    ],
    techStack: ['JSON-LD', 'Schema.org', 'Robots.txt', 'LLMs.txt Standard', 'Next.js/Vite'],
    githubUrl: 'https://github.com/aartisr/personal-website',
    liveDemoUrl: '#interactive-labs',
    labTarget: 'llm-lab'
  },
  {
    id: 'pcss-mentorship-hub',
    title: 'PCSS-II Peer Tutoring & STEM Mentorship Circle',
    subtitle: 'Collaborative workshop repository and peer scheduling system for student computer science',
    category: 'Academic & Mentorship',
    status: 'Live & Operational',
    year: '2024–2026',
    featured: false,
    summary: 'A community-driven software and resource hub built to coordinate peer tutoring sessions, discrete math workshops, and science fair preparation at PCSS-II.',
    problemStatement: 'Underclassmen entering advanced STEM and AP Computer Science pathways lacked structured peer support and organized study repositories.',
    solutionArchitecture: 'Lightweight scheduling portal with curated curriculum notes, algorithmic practice modules, and peer feedback submission loops.',
    impactMetrics: [
      { label: 'Students Mentored', value: '45+ Peers' },
      { label: 'Workshops Hosted', value: '18 Sessions' },
      { label: 'Score Improvement', value: '+1.4 GPA Avg' }
    ],
    keyStrengths: [
      'Empowers collaborative peer-to-peer STEM education',
      'Curated open-access practice materials and coding challenges',
      'Fosters inclusive computer science culture in high school'
    ],
    techStack: ['React', 'TypeScript', 'TailwindCSS', 'Markdown CMS'],
    githubUrl: 'https://github.com/aartisr/pcss-stem-circle',
    awardReceived: 'PCSS-II Academic Leadership Award'
  },
  {
    id: 'north-shore-gis-pipeline',
    title: 'North Shore Municipal Open GIS Ingestion Pipeline',
    subtitle: 'Automated geospatial data parser for regional commuter corridors and school districts',
    category: 'Open Source Tools',
    status: 'Completed',
    year: '2025',
    featured: false,
    summary: 'Open-source Node/TypeScript utility for converting municipal GIS zoning, school district boundaries, and transit stop coordinates into optimized GeoJSON format.',
    problemStatement: 'Municipal open data portals in Massachusetts publish disparate shapefiles that are difficult for youth researchers and civic developers to consume without heavy desktop GIS software.',
    solutionArchitecture: 'Streamlined CLI and web parser that downloads Massachusetts MassGIS shapefiles and outputs lightweight, web-optimized GeoJSON bundles.',
    impactMetrics: [
      { label: 'File Compression', value: '78% Reduction' },
      { label: 'Towns Supported', value: 'Saugus, Malden, Lynn, Revere' },
      { label: 'License', value: 'MIT Open Source' }
    ],
    keyStrengths: [
      'Zero-dependency spatial geometry simplification algorithm',
      'Pre-packaged datasets ready for web mapping and data science projects'
    ],
    techStack: ['TypeScript', 'Node.js', 'GeoJSON', 'Turf.js', 'CLI'],
    githubUrl: 'https://github.com/aartisr/north-shore-gis-pipeline'
  },
  {
    id: 'adolescent-privacy-spec',
    title: 'Adolescent Privacy & Data Telemetry Architecture Spec',
    subtitle: 'Zero-tracking ethical engineering guidelines for K-12 educational software',
    category: 'Youth Well-Being & EdTech',
    status: 'Framework Spec',
    year: '2026',
    featured: false,
    summary: 'A published open standard providing high school and collegiate developers with strict ethical architectural rules for handling sensitive student self-reflection data.',
    problemStatement: 'Commercial edtech platforms increasingly monetize or profile student behavioral telemetry without transparent consent or youth-appropriate privacy models.',
    solutionArchitecture: 'Defines 6 architectural invariants including client-side encryption, local-first reflection storage, zero tracking SDK policy, and counselor export protocols.',
    impactMetrics: [
      { label: 'Invariants Defined', value: '6 Safety Rules' },
      { label: 'Telemetry Collected', value: '0 Bytes' },
      { label: 'Review Status', value: 'Faculty Reviewed' }
    ],
    keyStrengths: [
      'Clear compliance guidelines exceeding standard COPPA/FERPA baselines',
      'Modular code snippets for client-only state persistence'
    ],
    techStack: ['RFC Technical Writing', 'Web Crypto API', 'Markdown'],
    whitepaperUrl: '/aether-student-resiliency-framework-2026.pdf'
  },
  {
    id: 'ecotransit-optimizer',
    title: 'EcoTransit Suburban Multi-Modal Route Optimizer',
    subtitle: 'Carbon footprint & suburban bus-to-train delay mitigation model',
    category: 'Civic Tech & Transit',
    status: 'Active Research',
    year: '2025–2026',
    featured: false,
    summary: 'An experimental routing engine that calculates carbon emission savings and transfer delay reliability for commuters choosing suburban bus over single-occupancy vehicles.',
    problemStatement: 'Existing navigation apps optimize solely for raw speed, failing to account for commuter delay risk or localized carbon offset impact on suburban transit corridors.',
    solutionArchitecture: 'Multi-objective graph traversal algorithm weighing transfer buffer time, real-time bus cancellation probabilities, and estimated CO2 reduction.',
    impactMetrics: [
      { label: 'CO2 Offset Calc', value: '3.4 kg/trip Avg' },
      { label: 'Transfer Buffer', value: '94% Safe Transfer Rate' }
    ],
    keyStrengths: [
      'Integrates environmental sustainability metrics with commuter transit reliability',
      'Realistic headway buffering for suburban bus-to-commuter-rail connections'
    ],
    techStack: ['Python', 'TypeScript', 'Graph Algorithms', 'Transit APIs'],
    githubUrl: 'https://github.com/aartisr/ecotransit-optimizer'
  }
];

export const HONORS_LIST: HonorAward[] = [
  {
    id: 'citadel-prize',
    title: 'Citadel Securities Innovation Prize',
    organization: 'Citadel Securities / Regional Science & Technology Fair',
    year: '2025–2026',
    category: 'Innovation Award',
    level: 'National / Industry',
    featured: true,
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    description: 'Awarded for exemplary algorithmic rigor, high-impact civic data modeling, and practical problem translation addressing real-world community transit friction.',
    criteria: 'Evaluated by senior financial engineers and quantitative researchers on mathematical rigor, data pipeline scalability, and civic relevance.',
    citation: 'Recognized for pioneering civic technology frameworks and responsible systems design.'
  },
  {
    id: 'broadcom-award',
    title: 'Broadcom Coding with Commitment Award',
    organization: 'Broadcom Foundation',
    year: '2024–2025',
    category: 'Science & Engineering Fair',
    level: 'National / Industry',
    featured: true,
    badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    description: 'Recognizes students whose software project solves a community problem that aligns with the United Nations Sustainable Development Goals (Good Health & Well-Being and Sustainable Communities).',
    criteria: 'Selected for demonstrating deep computational thinking combined with measurable social impact addressing urban heat mitigation and youth well-being.',
    citation: 'Honored for building computational systems with measurable civic commitment and student well-being focus.'
  },
  {
    id: 'mass-science-fair',
    title: 'Massachusetts Science & Engineering Fair (MSEF) Finalist',
    organization: 'Massachusetts Science & Engineering Fair / Regional Committee',
    year: '2025',
    category: 'Science & Engineering Fair',
    level: 'State / Regional',
    featured: true,
    badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
    description: 'Selected as top regional finalist for computational transit equity data modeling and GTFS delay correlation research.',
    criteria: 'Rigorous peer evaluation by MIT and Harvard engineering faculty on empirical methodology and testable hypothesis execution.',
    citation: 'First-place regional honors for civic infrastructure data modeling.'
  },
  {
    id: 'pcss-leadership',
    title: 'Academic Leadership & STEM Mentorship Citation',
    organization: 'Pioneer Charter School of Science II (PCSS-II)',
    year: '2024–2026',
    category: 'Academic Leadership',
    level: 'Institutional & School',
    featured: true,
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    description: 'Peer tutor, student researcher, and leader in computer science initiatives, facilitating collaborative workshops on software development, writing, and ethical research.',
    criteria: 'Awarded by school administration and department chairs for sustained peer academic support and science fair mentorship.',
    citation: 'Exemplary leadership in fostering inclusive peer learning and science fair preparation.'
  },
  {
    id: 'civic-transit-service',
    title: 'Civic Mobility & Transit Equity Research Recognition',
    organization: 'Massachusetts Civic Tech & Youth Innovation Showcase',
    year: '2025',
    category: 'Civic Service',
    level: 'State / Regional',
    featured: false,
    badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
    description: 'Acknowledged for analyzing real-time MBTA bus data to highlight transit reliability and frequency gaps in suburban commuter corridors like Saugus and Malden.',
    criteria: 'Civic jury recognition for open data transparency and commuter equity awareness.',
    citation: 'Demonstrated dedication to open civic data transparency and commuter equity.'
  },
  {
    id: 'ncwit-aspirations',
    title: 'NCWIT Award for Aspirations in Computing (Honorable Mention)',
    organization: 'National Center for Women & Information Technology (NCWIT)',
    year: '2025–2026',
    category: 'National & Industry Prize',
    level: 'National / Industry',
    featured: false,
    badgeColor: 'bg-violet-100 text-violet-900 border-violet-300',
    description: 'Recognized for high aptitude and passion for computing, algorithmic problem solving, leadership, and outstanding community engagement.',
    criteria: 'National computing talent review evaluating technical projects, leadership in school CS circles, and future impact aspirations.',
    citation: 'Recognized for exceptional computational aptitude and civic leadership.'
  },
  {
    id: 'ap-scholar-distinction',
    title: 'AP Scholar with Distinction & STEM Honors',
    organization: 'College Board & PCSS-II Academic Department',
    year: '2025',
    category: 'Academic Leadership',
    level: 'Institutional & School',
    featured: false,
    badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
    description: 'Maintained highest honor roll standing with perfect scores across advanced placement Computer Science, Calculus, and Sciences curricula.',
    criteria: 'Recognizes outstanding academic performance across multiple rigorous college-level examinations.',
    citation: 'Demonstrated academic rigor and sustained mastery in mathematical and computational coursework.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'building-a-student-portfolio',
    slug: 'building-a-student-portfolio',
    title: 'Building a Student Portfolio That Actually Gets Read',
    excerpt: 'A practical structure for making project work easy to scan for mentors, teachers, collaborators, reviewers, and anyone evaluating student research progress.',
    date: 'March 6, 2026',
    readTime: '4 min read',
    author: 'Aarti Sri Ravikumar',
    tags: ['Portfolio Architecture', 'Reviewer UX', 'Evidence-Based'],
    coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80',
    body: [
      'Most student portfolios fail because they optimize for completeness instead of clarity. Reviewers rarely read everything; they scan for signal.',
      'I use a simple structure: one-line project summary, problem statement, approach, measurable outcome, and link to code. This keeps each project understandable in under a minute.',
      'For design, consistency matters more than visual complexity. Repeated layout patterns reduce cognitive load and make your work feel more credible.',
      'If you want your portfolio to be useful, treat it like a product: observe how people use it, then iterate quickly.'
    ],
    keyTakeaways: [
      'Optimize for reviewer signal over encyclopedic completeness.',
      'Maintain an uncompromising 60-second comprehension rule per project card.',
      'Treat documentation as product design: test reading journeys with actual mentors.'
    ]
  },
  {
    id: 'research-to-shipping',
    slug: 'research-to-shipping',
    title: 'From Research Notes to Shipped Features',
    excerpt: 'How I move ideas from research exploration into shipped software features while preserving rigor, traceability, review context, and practical implementation discipline.',
    date: 'February 20, 2026',
    readTime: '5 min read',
    author: 'Aarti Sri Ravikumar',
    tags: ['Research Workflow', 'Systems Engineering', 'Iteration'],
    coverImage: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1600&q=80',
    body: [
      'I used to keep research and coding as separate tracks. That made progress feel slow and disconnected.',
      'Now I run a short loop: define a hypothesis, build the smallest testable prototype, record outcomes, and decide whether to iterate or discard.',
      'This process keeps exploration disciplined while still moving quickly. It also creates useful documentation by default.',
      'The result is better decision quality and less time spent building things that do not survive first contact with users.'
    ],
    keyTakeaways: [
      'Short feedback loops connect theoretical hypotheses directly to testable code.',
      'Write decisions and constraints into design notes before writing code.',
      'Documentation created in real time eliminates technical and narrative debt.'
    ]
  },
  {
    id: 'why-clear-writing-improves-code',
    slug: 'why-clear-writing-improves-code',
    title: 'Why Clear Writing Improves Code Quality',
    excerpt: 'Writing decisions down early catches architecture mistakes before they become implementation debt, making code reviews, planning, debugging, and collaboration clearer.',
    date: 'January 28, 2026',
    readTime: '4 min read',
    author: 'Aarti Sri Ravikumar',
    tags: ['Technical Writing', 'Architecture', 'Quality Assurance'],
    coverImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80',
    body: [
      'When I cannot explain a design decision in plain language, that usually means I do not understand it well enough yet.',
      'Short design notes force better thinking: constraints, trade-offs, and fallback options become visible before coding starts.',
      'This habit reduces rework because assumptions are explicit. It also makes collaboration easier because decisions are shareable.',
      'Good writing is not separate from engineering; it is part of engineering quality control.'
    ],
    keyTakeaways: [
      'Plain language explanations uncover architectural blind spots before code is written.',
      'Explicit trade-off matrices prevent premature optimization.',
      'Writing is the highest-leverage tool for software quality control.'
    ]
  }
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: '2026 – Present',
    title: 'Aether Framework Release & LLM Legibility Protocol',
    role: 'Founder & Primary Researcher',
    institution: 'ai-aarti.com • PCSS-II',
    description: 'Authored and published the 2026 Aether Student Resiliency Framework whitepaper with strict non-clinical safety boundaries. Implemented semantic JSON-LD and llms.txt protocol across public web ecosystem.',
    artifacts: ['Aether Whitepaper 2026', 'llms.txt', 'Puck CMS Architecture'],
    type: 'research'
  },
  {
    period: '2025',
    title: 'Civic Mobility & Urban Transit Data Modeling',
    role: 'Student Developer',
    institution: 'Boston Civic Tech Community',
    description: 'Engineered real-time MBTA bus inquiry system parsing GTFS feeds to analyze frequency variance on Saugus/Malden suburban routes. Won Citadel Securities Innovation Prize.',
    artifacts: ['MBTA Bus Ingestion API', 'Transit Delay Correlator'],
    type: 'code'
  },
  {
    period: '2024–2025',
    title: 'Urban Climate Microclimate & Heat Island Analysis',
    role: 'Lead Project Investigator',
    institution: 'Science Fair & Broadcom Foundation',
    description: 'Designed neighborhood sensor dataset visualizer evaluating urban canopy cooling and flood resilience. Received Broadcom Coding with Commitment Award.',
    artifacts: ['Urban Island Geospatial Map', 'Canopy Heat Model'],
    type: 'service'
  },
  {
    period: '2023–2024',
    title: 'Foundation in Rigorous Software Engineering & Scientific Method',
    role: 'STEM Scholar',
    institution: 'Pioneer Charter School of Science II (PCSS-II)',
    description: 'Built foundational software development, discrete math, and scientific writing competencies. Initiated peer mentoring and coding support circles.',
    artifacts: ['PCSS-II Peer Tutoring Records', 'Early Algorithmic Projects'],
    type: 'academic'
  }
];

export const METHODOLOGY_STEPS = [
  {
    number: '01',
    title: 'Community Problem Discovery',
    description: 'Listen directly to peer students, daily commuters, and local municipal stakeholders to identify concrete friction points rather than speculative ideas.'
  },
  {
    number: '02',
    title: 'Ethical Scoping & Safeguards',
    description: 'Establish strict non-clinical boundaries, privacy constraints, and safety guardrails before a single line of architecture is committed.'
  },
  {
    number: '03',
    title: 'Modular Prototyping & Feedback',
    description: 'Build focused, testable components using TypeScript and open standards. Iterate directly against real user feedback loops.'
  },
  {
    number: '04',
    title: 'Transparent Documentation & AI Indexing',
    description: 'Publish clear technical papers, open structured schema, and llms.txt endpoints so mentors, peers, and autonomous AI agents can verify evidence.'
  }
];

