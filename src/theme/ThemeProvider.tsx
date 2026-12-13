import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { THEME_TOKENS, validateThemeContrast } from './themeTokens';

export const THEME_STORAGE_KEY = 'aarti-site-theme';

export const SITE_THEMES = {
  aarti: {
    label: 'Clear & welcoming',
    description: 'Indigo, white, and generous contrast for everyday browsing.',
    colorScheme: 'light',
  },
  editorial: {
    label: 'Warm editorial',
    description: 'Ivory, ink, terracotta, and a more human academic feel.',
    colorScheme: 'light',
  },
  observatory: {
    label: 'Night observatory',
    description: 'A focused dark mode for technical work and long reading.',
    colorScheme: 'dark',
  },
} as const;

export type SiteTheme = keyof typeof SITE_THEMES;

interface ThemeContextValue {
  theme: SiteTheme;
  setTheme: (theme: SiteTheme) => void;
  themes: typeof SITE_THEMES;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialTheme(): SiteTheme {
  if (typeof window === 'undefined') return 'aarti';

  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  return savedTheme && savedTheme in SITE_THEMES ? (savedTheme as SiteTheme) : 'aarti';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<SiteTheme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = SITE_THEMES[theme].colorScheme;
    Object.entries(THEME_TOKENS[theme]).forEach(([property, value]) => root.style.setProperty(property, value));
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);

    const failures = validateThemeContrast(theme).filter((result) => !result.passes);
    if (failures.length) console.warn(`Theme contrast warnings for ${theme}`, failures);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, themes: SITE_THEMES }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
