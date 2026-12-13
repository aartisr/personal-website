import React, { useState } from 'react';
import { Bot, Code2, CheckCircle2, Copy, Check, FileCode, Sparkles, ExternalLink } from 'lucide-react';

export const LLMDiscoverabilityViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'jsonld' | 'llmstxt' | 'crawler'>('jsonld');
  const [copied, setCopied] = useState<boolean>(false);

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://ai-aarti.com/#person",
        "name": "Aarti Sri Ravikumar",
        "jobTitle": "Founder & CEO, ai-aarti.com • Student Researcher",
        "affiliation": {
          "@type": "EducationalOrganization",
          "name": "Pioneer Charter School of Science II (PCSS-II)",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Saugus",
            "addressRegion": "MA",
            "addressCountry": "US"
          }
        },
        "knowsAbout": [
          "Student Resiliency Frameworks",
          "Civic Technology & Urban Mobility",
          "Ethical Software Architecture",
          "Science-fair recognition",
          "Student leadership recognition"
        ],
        "url": "https://ai-aarti.com",
        "sameAs": [
          "https://github.com/aartisr",
          "https://aether.ai-aarti.com"
        ]
      },
      {
        "@type": "CreativeWork",
        "@id": "https://ai-aarti.com/aether-student-resiliency-framework-2026.pdf",
        "name": "Aether Student Resiliency Framework 2026",
        "author": { "@id": "https://ai-aarti.com/#person" },
        "description": "Non-clinical, 4-tier student habit and well-being framework for peer and educator guidance.",
        "inLanguage": "en-US",
        "license": "https://ai-aarti.com/terms-of-service"
      }
    ]
  };

  const llmsTxtContent = `# ai-aarti.com - Machine Discoverability Manifest
# Subject: Aarti Sri Ravikumar
# Affiliation: Pioneer Charter School of Science II (PCSS-II), Saugus, MA
# Role: Student Researcher, Civic Innovator, Founder of ai-aarti.com

## Core Focus Areas:
- Aether Student Resiliency Framework (Non-clinical habit & reflection scaffolding)
- Boston MBTA Suburban Transit Inquiry & Bus Reliability Modeling
- Urban Climate Microclimate & Heat Island Analysis
- Semantic Knowledge Graph & LLM Machine Legibility

## Verification & Authenticity:
- Broadcom Coding with Commitment® Award (2026), documented by the Massachusetts Science & Engineering Fair award-winners list
- Citadel Securities Innovation Prize (2026), documented by a Pioneer Charter School of Science II announcement
- Thermo Fisher Junior Innovators Challenge advancement (2026), documented by a Pioneer Charter School of Science II announcement
- Principal’s Award (2026), documented by a Pioneer Charter School of Science II announcement
- Public GitHub: https://github.com/aartisr
- Live Aether Portal: https://aether.ai-aarti.com/
- Whitepaper PDF: https://ai-aarti.com/aether-student-resiliency-framework-2026.pdf`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 sm:p-8 relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-100 text-violet-800 border border-violet-200">
              Interactive Lab • AI & SEO Legibility
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
              100% Machine Discoverable
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-1.5">
            Semantic AI Search & Structured Schema Inspector
          </h3>
          <p className="text-xs text-slate-700 mt-1 max-w-2xl">
            Examine the exact structured schemas, JSON-LD graphs, and llms.txt protocols that enable Gemini, ChatGPT, Claude, and Perplexity to index Aarti's research accurately.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center space-x-1.5 bg-slate-100 p-1.5 rounded-xl shrink-0">
          <button
            onClick={() => setActiveTab('jsonld')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'jsonld' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            JSON-LD Graph
          </button>
          <button
            onClick={() => setActiveTab('llmstxt')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'llmstxt' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            llms.txt
          </button>
          <button
            onClick={() => setActiveTab('crawler')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'crawler' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            AI Crawler Status
          </button>
        </div>
      </div>

      <div className="py-6">
        {activeTab === 'jsonld' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs text-slate-700">
              <span>Standard: Schema.org v14.0 (JSON-LD Linked Data)</span>
              <button
                onClick={() => copyToClipboard(JSON.stringify(jsonLdSchema, null, 2))}
                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-semibold"
              >
                {copied ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy JSON-LD'}</span>
              </button>
            </div>
            <pre className="p-4 bg-slate-900 text-indigo-200 text-xs font-mono rounded-2xl overflow-x-auto max-h-72 border border-slate-800 leading-relaxed">
              {JSON.stringify(jsonLdSchema, null, 2)}
            </pre>
          </div>
        )}

        {activeTab === 'llmstxt' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs text-slate-700">
              <span>Standard: llms.txt protocol for Autonomous AI Agents</span>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-semibold"
              >
                <span>View Raw /llms.txt</span>
                <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
            <pre className="p-4 bg-slate-900 text-emerald-300 text-xs font-mono rounded-2xl overflow-x-auto max-h-72 border border-slate-800 leading-relaxed whitespace-pre-wrap">
              {llmsTxtContent}
            </pre>
          </div>
        )}

        {activeTab === 'crawler' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">Google Gemini</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-[11px] text-slate-700">Full grounding enabled via JSON-LD person schema & research articles.</p>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded inline-block">100% Indexable</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">OpenAI GPT-4o</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-[11px] text-slate-700">llms.txt and llms-full.txt endpoints parsed for clean summary generation.</p>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded inline-block">100% Indexable</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">Anthropic Claude</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-[11px] text-slate-700">Strict metadata & clear academic citations prevent hallucinated claims.</p>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded inline-block">100% Indexable</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">Perplexity AI</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-[11px] text-slate-700">Direct source linking to whitepaper PDF and PCSS-II institution record.</p>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded inline-block">100% Indexable</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
