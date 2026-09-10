import React from 'react';
import { HonorAward } from '../../types';
import { Award, Trophy, Star, ArrowRight, Building2, ScrollText, CheckCircle2 } from 'lucide-react';

interface HonorsServiceSectionProps {
  awards: HonorAward[];
  onViewAllAwards: () => void;
}

export const HonorsServiceSection: React.FC<HonorsServiceSectionProps> = ({
  awards,
  onViewAllAwards,
}) => {
  // Show top featured awards on home page
  const featuredHonors = awards.filter((h) => h.featured).slice(0, 4);

  return (
    <section id="honors" className="py-16 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 mb-2">
              <Trophy className="w-3.5 h-3.5 mr-1 text-amber-600" />
              Verified Honors & Civic Service
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
              Recognition, Awards & Community Leadership
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-2xl">
              A transparent record of student research recognition, computer science honors, and academic leadership by Aarti Sri Ravikumar.
            </p>
          </div>

          <button
            onClick={onViewAllAwards}
            className="inline-flex items-center px-4 py-2 text-xs font-bold text-slate-900 bg-slate-100 hover:bg-amber-100 hover:text-amber-900 border border-slate-200 rounded-xl transition-all shadow-2xs self-start md:self-end"
          >
            <span>View Full Honors Registry ({awards.length})</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredHonors.map((honor) => (
            <div
              key={honor.id}
              className="bg-slate-50/70 rounded-3xl border border-slate-200/90 p-6 flex flex-col justify-between hover:bg-white hover:border-amber-300 hover:shadow-sm transition-all group"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center space-x-1.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${honor.badgeColor}`}>
                      {honor.category}
                    </span>
                    {honor.level && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white text-slate-600 border border-slate-200">
                        {honor.level}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{honor.year}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 font-display group-hover:text-amber-800 transition-colors">
                  {honor.title}
                </h3>
                <p className="text-xs font-semibold text-indigo-700 mt-0.5 flex items-center">
                  <Building2 className="w-3.5 h-3.5 mr-1" />
                  <span>{honor.organization}</span>
                </p>

                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  {honor.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 bg-white/80 p-3 rounded-xl text-slate-700 text-[11px] italic flex items-start">
                <ScrollText className="w-3.5 h-3.5 text-amber-600 mr-2 shrink-0 mt-0.5" />
                <span>"{honor.citation}"</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Explorer Banner */}
        <div className="mt-8 p-4 bg-amber-50/50 rounded-2xl border border-amber-200/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2.5">
            <Award className="w-5 h-5 text-amber-600 shrink-0" />
            <span className="text-slate-700">
              Need to verify judging rubrics, citations, or add new recognitions?
            </span>
          </div>
          <button
            onClick={onViewAllAwards}
            className="font-bold text-amber-900 hover:text-amber-700 flex items-center shrink-0"
          >
            <span>Open Dedicated Honors & Citations Registry</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
