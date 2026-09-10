import React, { useState } from 'react';
import { BLOG_POSTS } from '../../data/portfolioData';
import { BlogPost } from '../../types';
import { BookOpen, Calendar, Clock, ArrowRight, X, CheckCircle2, Share2, Tag } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="writing" className="py-16 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-2">
              <BookOpen className="w-3.5 h-3.5 mr-1 text-indigo-600" />
              Technical Writing & Engineering Notes
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
              Research Notes & Software Reflections
            </h2>
            <p className="mt-1 text-sm text-slate-700 max-w-2xl">
              Transparent essays by Aarti Sri Ravikumar on software architecture, student research design, and why clear writing is quality control.
            </p>
          </div>

          <div className="text-xs text-slate-700 font-semibold bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 self-start md:self-auto">
            3 Published Research Essays
          </div>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-2xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between group cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <div>
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-slate-800 shadow-2xs backdrop-blur-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-3 text-slate-700 text-xs mb-2">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 font-display group-hover:text-indigo-600 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-700 mt-2 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                <span>Read Full Essay</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>

        {/* Reading Modal */}
        {selectedPost && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative p-6 sm:p-8">
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedPost.tags.map((t, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {t}
                    </span>
                  ))}
                </div>

                <h2 className="text-2xl font-bold text-slate-900 font-display leading-tight pr-8">
                  {selectedPost.title}
                </h2>

                <div className="flex items-center space-x-3 text-xs text-slate-700 pb-3 border-b border-slate-100">
                  <span>By <strong>{selectedPost.author}</strong></span>
                  <span>•</span>
                  <span>{selectedPost.date}</span>
                  <span>•</span>
                  <span>{selectedPost.readTime}</span>
                </div>

                <div className="space-y-4 text-sm text-slate-700 leading-relaxed pt-2">
                  {selectedPost.body.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {/* Key takeaways box */}
                <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100 space-y-2 mt-6">
                  <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider block">
                    Core Engineering Takeaways
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {selectedPost.keyTakeaways.map((takeaway, tIdx) => (
                      <li key={tIdx} className="flex items-start">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 mr-2 shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="px-5 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                  >
                    Close Reading View
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
