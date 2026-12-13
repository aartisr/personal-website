import React from 'react';
import { AARTI_PROFILE } from '../../data/portfolioData';
import { ArrowRight, ShieldCheck, Heart, Sparkles, BookOpen, FileText, CheckCircle2, Award, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onNavigateSection: (id: string) => void;
  onViewAllProjects?: () => void;
  recognitionLabel?: string;
  safetyLabel?: string;
  headline?: string;
  highlightedHeadline?: string;
  description?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateSection,
  onViewAllProjects,
  recognitionLabel = '2026 recognition record with public evidence',
  safetyLabel = 'Evidence-Led & Non-Clinical',
  headline = 'Turning Community Challenges Into',
  highlightedHeadline = 'Resilient Systems.',
  description = 'I am Aarti Sri Ravikumar, a student developer and researcher at Pioneer Charter School of Science II (PCSS-II) in Saugus, MA. Across an evolving body of projects, I explore how software, data, and computational systems can support learning, human resilience, civic life, climate adaptation, robotics, and responsible AI—with practical usefulness, transparency, and clear boundaries around what each project can claim.',
}) => {
  return (
    <section id="hero" className="site-hero relative overflow-hidden py-14 sm:py-20 border-b border-slate-200/80">
      {/* Subtle background decorative shapes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-100/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Main Copy */}
          <div className="lg:col-span-8 space-y-6">
            {/* Top Identity Tag */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">
                <Award className="w-3.5 h-3.5 mr-1 text-indigo-600" />
                {recognitionLabel}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                {safetyLabel}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] font-display">
                {headline}{' '}
                <span className="site-gradient-text">
                  {highlightedHeadline}
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
                {description}
              </p>
            </div>

            {/* 3 Core Pillars Pill Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs">
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider block">Aether Framework</span>
                <p className="text-xs text-slate-700 mt-1">3-step structured student well-being & habit scaffolding with 0 clinical claims.</p>
              </div>

              <div className="p-3.5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block">MBTA Transit Analytics</span>
                <p className="text-xs text-slate-700 mt-1">Real-time Greater Boston bus frequency & commuter delay equity tracking.</p>
              </div>

              <div className="p-3.5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">AI & SEO Legibility</span>
                <p className="text-xs text-slate-700 mt-1">Semantic knowledge graph & llms.txt protocol built for human and AI reviewers.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onViewAllProjects ? onViewAllProjects() : onNavigateSection('featured-research')}
                className="inline-flex items-center px-5 py-3 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-xs"
              >
                <span>Explore the research index</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>

              <button
                onClick={() => onNavigateSection('featured-research')}
                className="inline-flex items-center px-4 py-3 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-2xs"
              >
                <BookOpen className="w-4 h-4 mr-2 text-indigo-600" />
                <span>See featured research</span>
              </button>

              <a
                href="/aether-student-resiliency-framework-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-3 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                <FileText className="w-4 h-4 mr-1.5 text-slate-700" />
                <span>2026 Whitepaper PDF</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1.5 text-slate-700" />
              </a>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-5 relative overflow-hidden">
              <div className="flex items-center space-x-3.5">
                <div className="relative">
                  <img
                    src="https://avatars.githubusercontent.com/u/166765628?v=4"
                    alt="Aarti Sri Ravikumar"
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-600 shadow-2xs"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" title="Active Student Researcher" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">Aarti Sri Ravikumar</h3>
                  <p className="text-xs text-indigo-600 font-semibold">Founder & CEO, ai-aarti.com</p>
                  <p className="text-[11px] text-slate-700">PCSS-II • Saugus, MA</p>
                </div>
              </div>

              {/* Verified Proof Metrics Box */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2.5 text-xs">
                <span className="font-bold text-slate-900 uppercase tracking-wider text-[10px] block">
                  Authenticity & Proof Signals
                </span>
                <div className="flex flex-col gap-1 text-slate-700 sm:flex-row sm:items-center sm:justify-between">
                  <span>Student Resiliency Model:</span>
                  <span className="font-bold text-emerald-800 sm:text-right">4-Tier Action Framework</span>
                </div>
                <div className="flex flex-col gap-1 text-slate-700 sm:flex-row sm:items-center sm:justify-between">
                  <span>Clinical Disclaimer:</span>
                  <span className="font-bold text-indigo-600 sm:text-right">Strict Non-Diagnostic</span>
                </div>
                <div className="flex flex-col gap-1 text-slate-700 sm:flex-row sm:items-center sm:justify-between">
                  <span>LLM / SEO Compliance:</span>
                  <span className="font-bold text-slate-900 sm:text-right">100% Valid JSON-LD</span>
                </div>
                <div className="flex flex-col gap-1 text-slate-700 sm:flex-row sm:items-center sm:justify-between">
                  <span>Open Source Records:</span>
                  <span className="break-all font-bold text-slate-900 sm:text-right">github.com/aartisr</span>
                </div>
              </div>

              {/* Status Pill */}
              <div className="flex items-center text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-600 shrink-0" />
                <span>Open for 2026 Academic & Research Collaborations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
