import React, { useState } from 'react';
import { Send, CheckCircle2, Mail, MessageSquare, User, Building, ArrowRight } from 'lucide-react';

export const CollaborateSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    role: 'Academic Researcher / Faculty',
    email: '',
    message: '',
    timeline: 'Within 30 Days'
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Context */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
              <Mail className="w-3.5 h-3.5 mr-1 text-indigo-600" />
              Collaboration & Support Center
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
              Open to Thoughtful Academic & Technical Collaboration
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Useful collaborations begin with a clear research question, a realistic scope, and a shared standard for empirical evidence and youth well-being ethics.
            </p>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
              <span className="text-xs font-bold text-slate-900 block">Typical Reviewer Pathways:</span>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mr-2 mt-1.5 shrink-0" />
                  <span><strong>Admissions & Faculty:</strong> Institutional review, research depth questions, and academic recommendations.</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mr-2 mt-1.5 shrink-0" />
                  <span><strong>Civic Tech & Mentors:</strong> Transit data modeling, urban heat island datasets, and pilot deployments.</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mr-2 mt-1.5 shrink-0" />
                  <span><strong>School Counselors & Peers:</strong> Aether framework pilot implementations and feedback.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  Inquiry Dispatched to Aarti Sri Ravikumar
                </h3>
                <p className="text-xs text-slate-700 max-w-md mx-auto">
                  Thank you for reaching out with structured context. Aarti typically responds to academic and research collaboration inquiries within 48–72 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-base font-bold text-slate-900 font-display border-b border-slate-100 pb-3">
                  Initiate Research or Review Inquiry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-900 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-900 block mb-1">Institution / Organization</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. MIT Civic Data Design Lab"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-900 block mb-1">Your Role / Visitor Intent</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none bg-white"
                    >
                      <option>Academic Researcher / Faculty</option>
                      <option>Admissions Reviewer / Committee</option>
                      <option>Civic Tech Engineer / Data Scientist</option>
                      <option>School Counselor / Educator</option>
                      <option>Student / Peer Collaborator</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-900 block mb-1">Contact Email</label>
                    <input
                      type="email"
                      required
                      placeholder="name@university.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-900 block mb-1">
                    Collaboration Scope or Research Inquiry
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your research question, timeline, and requested materials or pilot participation..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs"
                  >
                    <span>Submit Inquiry</span>
                    <Send className="w-3.5 h-3.5 ml-2" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
