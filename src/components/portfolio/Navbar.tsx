import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Award, 
  Menu, 
  X, 
  ArrowUpRight, 
  FlaskConical, 
  BookOpen, 
  Layers, 
  MessageSquare, 
  ChevronRight,
  Home,
  Trophy
} from 'lucide-react';

export type AppViewMode = 'portfolio' | 'projects-page' | 'awards-page' | 'audit';

interface NavbarProps {
  currentView: AppViewMode;
  onSelectView: (view: AppViewMode) => void;
  onNavigateSection: (sectionId: string) => void;
  activeSection: string;
  projectCount?: number;
  awardsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSelectView,
  onNavigateSection,
  activeSection,
  projectCount = 8,
  awardsCount = 7,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll position for subtle top hairline progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Top-level navigation items
  const navLinks = [
    { 
      id: 'home', 
      label: 'Overview', 
      icon: Home,
      action: () => {
        onSelectView('portfolio');
        onNavigateSection('hero');
      },
      isActive: currentView === 'portfolio' && (activeSection === 'hero' || activeSection === 'research')
    },
    { 
      id: 'projects-page', 
      label: 'Projects', 
      badge: `${projectCount}`,
      icon: Layers,
      action: () => onSelectView('projects-page'),
      isActive: currentView === 'projects-page'
    },
    { 
      id: 'awards-page', 
      label: 'Honors & Awards', 
      badge: `${awardsCount}`,
      icon: Trophy,
      action: () => onSelectView('awards-page'),
      isActive: currentView === 'awards-page'
    },
    { 
      id: 'interactive-labs', 
      label: 'Live Labs', 
      badge: 'Interactive', 
      icon: FlaskConical,
      action: () => {
        onSelectView('portfolio');
        onNavigateSection('interactive-labs');
      },
      isActive: currentView === 'portfolio' && activeSection === 'interactive-labs'
    },
    { 
      id: 'aether', 
      label: 'Aether Framework', 
      icon: BookOpen,
      action: () => {
        onSelectView('portfolio');
        onNavigateSection('aether');
      },
      isActive: currentView === 'portfolio' && activeSection === 'aether'
    },
    { 
      id: 'writing', 
      label: 'Notes', 
      icon: MessageSquare,
      action: () => {
        onSelectView('portfolio');
        onNavigateSection('writing');
      },
      isActive: currentView === 'portfolio' && activeSection === 'writing'
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 transition-all">
      {/* Dynamic Scroll Progress Hairline */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 transition-all duration-150 ease-out z-50"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Identity */}
          <button
            onClick={() => {
              onSelectView('portfolio');
              onNavigateSection('hero');
            }}
            className="group flex items-center space-x-3 text-left focus:outline-hidden"
          >
            <div className="relative h-9 w-9 rounded-xl bg-slate-900 border border-slate-800 text-white flex items-center justify-center font-bold font-display text-sm shadow-2xs group-hover:scale-105 group-hover:bg-indigo-950 transition-all overflow-hidden">
              <span className="tracking-tighter">AR</span>
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent pointer-events-none" />
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 text-sm tracking-tight font-display group-hover:text-indigo-600 transition-colors">
                  Aarti Sri Ravikumar
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200/60">
                  PCSS-II
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden md:flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Founder & CEO • Research Systems</span>
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1 bg-slate-50/80 p-1 rounded-xl border border-slate-200/60">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={link.action}
                className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 ${
                  link.isActive
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-bold ${
                    link.isActive 
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/50' 
                      : 'bg-slate-200/80 text-slate-600'
                  }`}>
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Right Utilities: View Mode Switcher & Contact */}
          <div className="flex items-center space-x-2.5">
            {/* View Mode Toggle: Clean Floating Pill */}
            <div className="flex items-center bg-slate-100/90 p-0.5 rounded-xl border border-slate-200/80 shadow-2xs">
              <button
                onClick={() => onSelectView('portfolio')}
                className={`flex items-center space-x-1 px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  currentView === 'portfolio' || currentView === 'projects-page' || currentView === 'awards-page'
                    ? 'bg-white text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="View live portfolio website"
              >
                <Sparkles className="w-3 h-3 text-indigo-600" />
                <span className="hidden sm:inline">Portfolio</span>
              </button>

              <button
                onClick={() => onSelectView('audit')}
                className={`flex items-center space-x-1 px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  currentView === 'audit'
                    ? 'bg-white text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="View formal 10.0 evaluation dossier"
              >
                <Award className="w-3 h-3 text-indigo-600" />
                <span className="hidden sm:inline">Audit Dossier</span>
              </button>
            </div>

            {/* Quick Collaboration Trigger */}
            <button
              onClick={() => {
                onSelectView('portfolio');
                onNavigateSection('contact');
              }}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-indigo-600 rounded-xl transition-all shadow-2xs active:scale-95"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 text-slate-400 group-hover:text-white" />
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-slate-200/80 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      link.action();
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-colors ${
                      link.isActive ? 'bg-indigo-50 text-indigo-900 font-bold' : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className="w-4 h-4 text-indigo-600" />
                      <span>{link.label}</span>
                    </div>
                    {link.badge ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700 border border-indigo-200">
                        {link.badge}
                      </span>
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between px-2">
              <button
                onClick={() => {
                  onSelectView('portfolio');
                  onNavigateSection('contact');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs rounded-xl transition-colors text-center"
              >
                Initiate Collaboration
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
