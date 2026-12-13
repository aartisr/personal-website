export interface DimensionScore {
  id: string;
  name: string;
  category: 'impact' | 'engineering' | 'clarity' | 'discoverability' | 'ux' | 'ethics';
  score: number; // 0-10
  weight: number; // percentage
  iconName: string;
  highlight: string;
  details: string[];
  benchmarkAverage: number;
}

export interface ProjectAudit {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  score: number;
  status: 'Live & Operational' | 'Active Research' | 'Framework Spec';
  summary: string;
  impactMetrics: { label: string; value: string }[];
  keyStrengths: string[];
  techStack: string[];
  recommendations: string[];
  disclaimerVerified?: boolean;
}

export interface PersonaReview {
  id: string;
  personaTitle: string;
  organization: string;
  avatarBg: string;
  rating: number;
  verdict: string;
  fullReview: string;
  topStrengths: string[];
  criticalAdvice: string[];
  keyQuestions: string[];
}

export interface SiteAuditMetrics {
  url: string;
  reachable: boolean;
  statusCode: number;
  responseTimeMs: number;
  sslSecured: boolean;
  checkedAt: string;
  auditMetrics: {
    securityScore: number;
    performanceScore: number;
    seoScore: number;
    accessibilityScore: number;
    mobileScore: number;
  };
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'Civic Tech & Transit' | 'Youth Well-Being & EdTech' | 'Urban Climate & GIS' | 'Machine Legibility & AI' | 'Academic & Mentorship' | 'Open Source Tools';
  status: 'Live & Operational' | 'Active Research' | 'Repository Evidence' | 'Framework Spec' | 'Completed';
  year: string;
  summary: string;
  problemStatement?: string;
  solutionArchitecture?: string;
  impactMetrics: { label: string; value: string }[];
  keyStrengths: string[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  labTarget?: string;
  whitepaperUrl?: string;
  awardReceived?: string;
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
  coverImage: string;
  body: string[];
  keyTakeaways: string[];
}

export interface HonorAward {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: 'Innovation Award' | 'Science & Engineering Fair' | 'Academic Leadership' | 'Civic Service' | 'National & Industry Prize';
  level: 'National / Industry' | 'State / Regional' | 'Institutional & School';
  badgeColor: string;
  description: string;
  criteria?: string;
  evidenceLink?: string;
  evidenceLabel?: string;
  citation: string;
  featured?: boolean;
}

export interface JourneyMilestone {
  period: string;
  title: string;
  role: string;
  institution: string;
  description: string;
  artifacts: string[];
  type: 'research' | 'code' | 'service' | 'academic';
}
