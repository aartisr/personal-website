import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const faqs = [
    {
      q: 'What is the overarching purpose of this portfolio and research ecosystem?',
      a: 'ai-aarti.com presents Aarti Sri Ravikumar’s direction, research-informed civic software projects, technical writing, and collaborative pathways in one evidence-led, peer-reviewed public record.'
    },
    {
      q: 'Where should a faculty reviewer or admissions committee start?',
      a: 'Start with the Research Agenda and the Live Interactive Labs (Aether Resiliency Lab, MBTA Transit Explorer, and Urban Climate Simulator) to directly test the computational models and non-clinical safeguards.'
    },
    {
      q: 'What is the Aether Student Resiliency Framework?',
      a: 'Aether is an evidence-led educational habit scaffolding framework designed to turn "something feels hard" into a clearer, adult-supported next step. It contains strict non-clinical safeguards, 0 medical diagnosis claims, and formal 4-tier intervention referral protocols.'
    },
    {
      q: 'How is this website optimized for autonomous AI search and LLM discovery?',
      a: 'The site implements schema.org JSON-LD linked data graphs, full robots directives, sitemaps, /llms.txt, and /llms-full.txt endpoints ensuring accurate, grounded summarization by Gemini, Claude, ChatGPT, and Perplexity without hallucinations.'
    },
    {
      q: 'How can an institution or mentor initiate collaboration?',
      a: 'Use the Collaboration & Support Center form on this page, including the research question, proposed scope, expected timeline, and institutional context.'
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-white border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-2">
            <HelpCircle className="w-3.5 h-3.5 mr-1 text-indigo-600" />
            Reviewer & Visitor Clarifications
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            Frequently Answered Reviewer Questions
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-700">
            Clear, transparent answers for mentors, academic evaluators, teachers, and search crawlers.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between font-bold text-slate-900 text-xs sm:text-sm font-display"
              >
                <span>{faq.q}</span>
                {openIndex === idx ? (
                  <ChevronUp className="w-4 h-4 text-indigo-600 shrink-0 ml-2" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-700 shrink-0 ml-2" />
                )}
              </button>

              {openIndex === idx && (
                <div className="px-4 sm:px-5 pb-5 text-xs text-slate-700 leading-relaxed border-t border-slate-200/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
