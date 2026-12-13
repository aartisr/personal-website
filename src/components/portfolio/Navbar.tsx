import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FlaskConical,
  Home,
  Layers,
  Menu,
  Palette,
  Pencil,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { useTheme } from '../../theme/ThemeProvider';

export type AppViewMode = 'portfolio' | 'projects-page' | 'awards-page' | 'labs-page' | 'contact-page' | 'audit' | 'editor';

interface NavbarProps {
  currentView: AppViewMode;
  onSelectView: (view: AppViewMode) => void;
  onNavigateSection: (sectionId: string) => void;
  activeSection: string;
  projectCount?: number;
  awardsCount?: number;
  onViewLabs: () => void;
}

type NavigationLink = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  action: () => void;
  isActive: boolean;
};

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSelectView,
  onNavigateSection,
  activeSection,
  projectCount = 55,
  awardsCount = 4,
  onViewLabs,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { theme, setTheme, themes } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalScroll > 0 ? Math.min(100, (window.scrollY / totalScroll) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToSection = (sectionId: string) => {
    if (sectionId === 'contact') {
      onSelectView('contact-page');
      setMobileMenuOpen(false);
      setMoreOpen(false);
      return;
    }
    onSelectView('portfolio');
    onNavigateSection(sectionId);
    setMobileMenuOpen(false);
    setMoreOpen(false);
  };

  const goToOverview = () => {
    onSelectView('portfolio');
    setMobileMenuOpen(false);
    setMoreOpen(false);
  };

  const primaryLinks = useMemo<NavigationLink[]>(() => [
    {
      id: 'home',
      label: 'Overview',
      icon: Home,
      action: goToOverview,
      isActive: currentView === 'portfolio' && (activeSection === 'hero' || activeSection === 'research'),
    },
    {
      id: 'projects-page',
      label: 'Projects',
      badge: `${projectCount}`,
      icon: Layers,
      action: () => { onSelectView('projects-page'); setMobileMenuOpen(false); },
      isActive: currentView === 'projects-page',
    },
    {
      id: 'awards-page',
      label: 'Honors',
      badge: `${awardsCount}`,
      icon: Trophy,
      action: () => { onSelectView('awards-page'); setMobileMenuOpen(false); },
      isActive: currentView === 'awards-page',
    },
  ], [activeSection, currentView, projectCount, awardsCount]);

  const sectionLinks = useMemo<NavigationLink[]>(() => [
    {
      id: 'featured-research',
      label: 'Featured work',
      icon: Layers,
      action: () => goToSection('featured-research'),
      isActive: currentView === 'portfolio' && activeSection === 'featured-research',
    },
    {
      id: 'projects-index',
      label: 'Full research index',
      icon: FlaskConical,
      action: () => { onSelectView('projects-page'); setMobileMenuOpen(false); },
      isActive: currentView === 'projects-page',
    },
    {
      id: 'labs-page',
      label: 'Live labs',
      icon: FlaskConical,
      action: () => { onViewLabs(); setMobileMenuOpen(false); },
      isActive: currentView === 'labs-page',
    },
    {
      id: 'method',
      label: 'Method',
      icon: BookOpen,
      action: () => goToSection('method'),
      isActive: currentView === 'portfolio' && activeSection === 'method',
    },
  ], [activeSection, currentView, onViewLabs]);

  const utilityLinks = useMemo<NavigationLink[]>(() => [
    {
      id: 'editor',
      label: 'Edit site',
      icon: Pencil,
      action: () => { onSelectView('editor'); setMobileMenuOpen(false); setMoreOpen(false); },
      isActive: currentView === 'editor',
    },
    {
      id: 'audit',
      label: 'Site quality',
      icon: ShieldCheck,
      action: () => { onSelectView('audit'); setMobileMenuOpen(false); setMoreOpen(false); },
      isActive: currentView === 'audit',
    },
  ], [currentView]);

  const renderLink = (link: NavigationLink, mobile = false) => {
    const Icon = link.icon;
    return (
      <button
        key={link.id}
        type="button"
        onClick={link.action}
        aria-current={link.isActive ? 'page' : undefined}
      className={mobile
          ? `site-nav-link group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-all ${link.isActive ? 'site-nav-link-active' : ''}`
          : `site-nav-link group relative flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition-all ${link.isActive ? 'site-nav-link-active' : ''}`}
      >
        <span className="flex items-center gap-2">
          <Icon className={`shrink-0 ${mobile ? 'h-4 w-4' : 'h-3.5 w-3.5'} ${link.isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-600'}`} />
          <span>{link.label}</span>
        </span>
        {link.badge && (
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide ${link.isActive ? (mobile ? 'bg-white/15 text-indigo-100' : 'bg-indigo-50 text-indigo-700') : 'bg-slate-200/70 text-slate-500'}`}>
            {link.badge}
          </span>
        )}
        {mobile && !link.badge && <ChevronRight className={`h-4 w-4 ${link.isActive ? 'text-white/50' : 'text-slate-400'}`} />}
      </button>
    );
  };

  return (
    <header className="site-header sticky top-0 z-50 border-b border-slate-200/70 bg-slate-50/90 backdrop-blur-2xl print:hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-200/50" aria-hidden="true">
        <div className="site-progress-gradient h-full transition-[width] duration-150" style={{ width: `${scrollProgress}%` }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[4.75rem] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => goToSection('hero')}
            className="group flex min-w-0 items-center gap-3 rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-4"
            aria-label="Aarti Sri Ravikumar — go to overview"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg shadow-indigo-950/15 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-11 sm:w-11">
              <img src="/ravi-aarti-infinity-logo-small.svg" alt="" width="64" height="64" loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-contain" />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="truncate font-display text-sm font-black tracking-tight text-slate-950 transition-colors group-hover:text-indigo-700 sm:text-base">Aarti Sri Ravikumar</span>
                <span className="hidden rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-indigo-700 sm:inline-flex">PCSS-II</span>
              </span>
              <span className="mt-0.5 hidden items-center gap-1.5 text-[10px] font-semibold text-slate-500 sm:flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Research systems · founder & CEO
              </span>
            </span>
          </button>

          <nav aria-label="Primary navigation" className="site-primary-nav hidden items-center gap-1 rounded-2xl border p-1.5 shadow-sm xl:flex">
            {primaryLinks.map((link) => renderLink(link))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative hidden xl:block">
              <label htmlFor="theme-picker" className="sr-only">Choose visual theme</label>
              <Palette className="pointer-events-none absolute left-2.5 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <select
                id="theme-picker"
                value={theme}
                onChange={(event) => setTheme(event.target.value as keyof typeof themes)}
                title="Choose visual theme"
                className="h-9 max-w-[8.5rem] appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-2 text-[10px] font-bold text-slate-700 shadow-sm outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
              >
                {Object.entries(themes).map(([value, option]) => (
                  <option key={value} value={value}>{option.label}</option>
                ))}
              </select>
            </div>
            <button type="button" onClick={() => goToSection('contact')} className="hidden items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2.5 text-xs font-black text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-indigo-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 xl:inline-flex">
              Start a conversation <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition-colors hover:border-indigo-200 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 xl:hidden" aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation">
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div className="hidden items-center justify-between gap-4 pb-3 xl:flex">
          <nav aria-label="Portfolio sections" className="site-section-nav flex min-w-0 items-center gap-1 overflow-x-auto rounded-xl p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="px-2 text-[9px] font-black uppercase tracking-[0.18em] text-slate-400">Explore</span>
            {sectionLinks.map((link) => renderLink(link))}
          </nav>
          <div className="relative shrink-0">
            <button type="button" onClick={() => setMoreOpen((open) => !open)} className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors ${moreOpen || utilityLinks.some((link) => link.isActive) ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white hover:text-slate-950'}`} aria-expanded={moreOpen} aria-haspopup="menu">
              More <ChevronDown className={`h-3.5 w-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-2 w-44 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10" role="menu">
                {utilityLinks.map((link) => <div key={link.id} role="menuitem">{renderLink(link)}</div>)}
              </div>
            )}
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-navigation" className="border-t border-slate-200/80 py-4 xl:hidden" role="dialog" aria-label="Navigation menu">
            <nav aria-label="Mobile navigation" className="space-y-1">
              <div className="mb-3 rounded-2xl border border-slate-200 bg-white/70 p-3">
                <label htmlFor="theme-picker-mobile" className="mb-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
                  <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                  Visual theme
                </label>
                <select
                  id="theme-picker-mobile"
                  value={theme}
                  onChange={(event) => setTheme(event.target.value as keyof typeof themes)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
                >
                  {Object.entries(themes).map(([value, option]) => (
                    <option key={value} value={value}>{option.label} — {option.description}</option>
                  ))}
                </select>
              </div>
              {primaryLinks.map((link) => renderLink(link, true))}
              <div className="my-3 border-t border-slate-200/80 pt-3">
                <p className="px-4 pb-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">Explore the work</p>
                {sectionLinks.map((link) => renderLink(link, true))}
                {utilityLinks.map((link) => renderLink(link, true))}
              </div>
              <button type="button" onClick={() => goToSection('contact')} className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-black text-white shadow-lg shadow-indigo-600/20">
                Start a conversation <ArrowUpRight className="h-4 w-4" />
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
