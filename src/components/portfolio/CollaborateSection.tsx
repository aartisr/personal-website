import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock3, Mail, Send, ShieldCheck } from 'lucide-react';

type ContactForm = { name: string; email: string; organization: string; inquiryType: string; project: string; timeline: string; message: string; website: string };
const initialForm: ContactForm = { name: '', email: '', organization: '', inquiryType: 'Research collaboration', project: '', timeline: 'Exploring / no fixed date', message: '', website: '' };
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjyrwolp';

export const CollaborateSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactForm>(initialForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const update = (field: keyof ContactForm, value: string) => setFormData((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault(); setStatus('sending'); setError('');
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          organization: formData.organization,
          inquiryType: formData.inquiryType,
          project: formData.project,
          timeline: formData.timeline,
          message: formData.message,
          _gotcha: formData.website,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok === false || result.success === false) throw new Error(result.error || 'The message could not be sent.');
      setStatus('sent');
    } catch (submissionError) {
      setStatus('error'); setError(submissionError instanceof Error ? submissionError.message : 'The message could not be sent.');
    }
  };

  const directEmail = `mailto:ceo@ai-aarti.com?subject=${encodeURIComponent(`[ai-aarti.com] ${formData.inquiryType}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization}\nProject or area: ${formData.project}\nTimeline: ${formData.timeline}\n\n${formData.message}`)}`;
  return (
    <section id="contact" className="site-light-section border-b border-slate-200/80 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-5 lg:col-span-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700"><Mail className="h-3.5 w-3.5" aria-hidden="true" /> Start a conversation</div>
          <div><h1 className="font-display text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Bring a real question.</h1><p className="mt-3 max-w-xl text-base leading-7 text-slate-700">Tell Aarti what you are exploring, what you need to understand, or where a project could be useful. A short, honest brief is enough to begin.</p></div>
          <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">Good first messages include</p><ul className="space-y-3 text-sm leading-6 text-slate-700"><li><strong className="text-slate-950">The question:</strong> what are you trying to learn, build, review, or improve?</li><li><strong className="text-slate-950">The context:</strong> who you are and which project, lab, or research area is relevant.</li><li><strong className="text-slate-950">The next step:</strong> feedback, a research conversation, a pilot, or a possible collaboration.</li></ul></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"><div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4"><Clock3 className="h-4 w-4 text-emerald-700" aria-hidden="true" /><p className="mt-2 text-xs font-bold text-emerald-900">Expected response</p><p className="mt-1 text-xs leading-5 text-emerald-800">Typically within 48–72 hours.</p></div><div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><ShieldCheck className="h-4 w-4 text-slate-700" aria-hidden="true" /><p className="mt-2 text-xs font-bold text-slate-900">Clear boundaries</p><p className="mt-1 text-xs leading-5 text-slate-700">No sensitive personal or clinical information is needed.</p></div></div>
        </div>
        <div className="lg:col-span-7"><div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
          {status === 'sent' ? <div className="flex min-h-[28rem] flex-col items-center justify-center space-y-4 text-center"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><CheckCircle2 className="h-7 w-7" aria-hidden="true" /></div><h2 className="font-display text-2xl font-black text-slate-950">Your conversation is on its way.</h2><p className="max-w-md text-sm leading-6 text-slate-700">Your message was sent to ceo@ai-aarti.com, and an acknowledgement was emailed to you. A reply typically follows within 48–72 hours.</p><button type="button" onClick={() => { setFormData(initialForm); setStatus('idle'); }} className="mt-2 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700">Send another message <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></button></div> : <form onSubmit={handleSubmit} className="space-y-5" aria-describedby="contact-form-note">
            <div className="border-b border-slate-100 pb-4"><p className="text-xs font-black uppercase tracking-[0.16em] text-indigo-700">A useful first reply starts here</p><h2 className="mt-1 font-display text-xl font-black text-slate-950">What would you like to talk about?</h2></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-slate-800">Your name *<input required value={formData.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" className="contact-input" placeholder="Your name" /></label>
              <label className="text-xs font-bold text-slate-800">Email for the acknowledgement *<input required type="email" value={formData.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" className="contact-input" placeholder="you@example.com" /></label>
              <label className="text-xs font-bold text-slate-800">Organization or school <span className="font-normal text-slate-500">(optional)</span><input value={formData.organization} onChange={(event) => update('organization', event.target.value)} autoComplete="organization" className="contact-input" placeholder="Where you work or learn" /></label>
              <label className="text-xs font-bold text-slate-800">Conversation type<select value={formData.inquiryType} onChange={(event) => update('inquiryType', event.target.value)} className="contact-input"><option>Research collaboration</option><option>Project or prototype feedback</option><option>Academic or admissions question</option><option>Education or civic technology</option><option>Media or speaking request</option><option>Something else</option></select></label>
              <label className="text-xs font-bold text-slate-800">Project or area <span className="font-normal text-slate-500">(optional)</span><input value={formData.project} onChange={(event) => update('project', event.target.value)} className="contact-input" placeholder="e.g. MBTA, Aether, climate, AI" /></label>
              <label className="text-xs font-bold text-slate-800">Timing<select value={formData.timeline} onChange={(event) => update('timeline', event.target.value)} className="contact-input"><option>Exploring / no fixed date</option><option>This month</option><option>Next 1–3 months</option><option>Time-sensitive</option></select></label>
            </div>
            <label className="block text-xs font-bold text-slate-800">Your question or idea *<textarea required minLength={20} rows={6} value={formData.message} onChange={(event) => update('message', event.target.value)} className="contact-input resize-y leading-6" placeholder="What are you working on, what would be useful, and what would you like to happen next?" /></label>
            <label className="sr-only">Leave this field blank<input tabIndex={-1} autoComplete="off" value={formData.website} onChange={(event) => update('website', event.target.value)} /></label>
            <p id="contact-form-note" className="text-xs leading-5 text-slate-500">Your message is sent to ceo@ai-aarti.com. We use your email only to respond to this inquiry. Please do not include passwords, medical details, or other sensitive information.</p>
            {status === 'error' && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs leading-5 text-rose-800">{error} <a href={directEmail} className="font-bold underline">Email ceo@ai-aarti.com directly</a>.</div>}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><span className="text-[11px] text-slate-500">No account or calendar booking required.</span><button type="submit" disabled={status === 'sending'} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-black text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60"><span>{status === 'sending' ? 'Sending…' : 'Send my message'}</span><Send className="h-3.5 w-3.5" aria-hidden="true" /></button></div>
          </form>}
        </div></div>
      </div>
    </section>
  );
};
