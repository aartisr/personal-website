export type ThemeTokenMap = Record<string, string>;

export const THEME_TOKENS: Record<'aarti' | 'editorial' | 'observatory', ThemeTokenMap> = {
  aarti: {
    '--theme-page': '#eef2f7', '--theme-surface': '#f8fafc', '--theme-surface-muted': '#e2e8f0', '--theme-surface-strong': '#0f172a',
    '--theme-text': '#0f172a', '--theme-text-muted': '#475569', '--theme-text-on-strong': '#ffffff', '--theme-text-muted-on-strong': '#cbd5e1', '--theme-border': '#e2e8f0', '--theme-accent': '#4f46e5',
    '--theme-accent-hover': '#3730a3', '--theme-accent-soft': '#e0e7ff', '--theme-text-on-accent': '#ffffff', '--theme-accent-on-dark': '#a5b4fc',
    '--theme-positive': '#047857', '--theme-positive-soft': '#ecfdf5', '--theme-warning': '#a16207', '--theme-warning-soft': '#fefce8',
    '--theme-info': '#1d4ed8', '--theme-info-soft': '#eff6ff', '--theme-violet': '#6d28d9', '--theme-violet-soft': '#f5f3ff',
    '--theme-danger': '#be123c', '--theme-danger-soft': '#fff1f2', '--theme-focus': '#6366f1', '--theme-footer': '#0f172a',
    '--theme-footer-text': '#94a3b8', '--theme-footer-positive': '#34d399', '--theme-positive-on-dark': '#6ee7b7', '--theme-warning-on-dark': '#fcd34d',
    '--theme-info-on-dark': '#93c5fd', '--theme-violet-on-dark': '#c4b5fd', '--theme-danger-on-dark': '#fda4af',
    '--theme-heading-font': "'Outfit', sans-serif", '--theme-body-font': "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", '--theme-body-leading': '1.6', '--theme-heading-leading': '1.12', '--theme-content-measure': '70ch',
  },
  editorial: {
    '--theme-page': '#fbf7f0', '--theme-surface': '#fffdf9', '--theme-surface-muted': '#f4ede3', '--theme-surface-strong': '#3f2d26',
    '--theme-text': '#292421', '--theme-text-muted': '#665b54', '--theme-text-on-strong': '#fffaf4', '--theme-text-muted-on-strong': '#eadfd4', '--theme-border': '#e6d8c8', '--theme-accent': '#b4533c',
    '--theme-accent-hover': '#923d2d', '--theme-accent-soft': '#f8e7df', '--theme-text-on-accent': '#ffffff', '--theme-accent-on-dark': '#fdbaaa',
    '--theme-positive': '#166534', '--theme-positive-soft': '#f0fdf4', '--theme-warning': '#92400e', '--theme-warning-soft': '#fffbeb',
    '--theme-info': '#1d4ed8', '--theme-info-soft': '#eff6ff', '--theme-violet': '#6d28d9', '--theme-violet-soft': '#f5f3ff',
    '--theme-danger': '#9f1239', '--theme-danger-soft': '#fff1f2', '--theme-focus': '#b4533c', '--theme-footer': '#292421',
    '--theme-footer-text': '#d9c9b8', '--theme-footer-positive': '#86efac', '--theme-positive-on-dark': '#86efac', '--theme-warning-on-dark': '#fcd34d',
    '--theme-info-on-dark': '#93c5fd', '--theme-violet-on-dark': '#c4b5fd', '--theme-danger-on-dark': '#fda4af',
    '--theme-heading-font': "Georgia, 'Times New Roman', serif", '--theme-body-font': "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", '--theme-body-leading': '1.65', '--theme-heading-leading': '1.12', '--theme-content-measure': '70ch',
  },
  observatory: {
    '--theme-page': '#08111f', '--theme-surface': '#0f2233', '--theme-surface-muted': '#17364b', '--theme-surface-strong': '#082033',
    '--theme-text': '#f8fbff', '--theme-text-muted': '#c9d8e3', '--theme-text-on-strong': '#f8fbff', '--theme-text-muted-on-strong': '#d7e5ee', '--theme-border': '#46647b', '--theme-accent': '#7dd3fc',
    '--theme-accent-hover': '#bae6fd', '--theme-accent-soft': '#153f59', '--theme-text-on-accent': '#052033', '--theme-accent-on-dark': '#bae6fd',
    '--theme-positive': '#6ee7b7', '--theme-positive-soft': '#123b37', '--theme-warning': '#fcd34d', '--theme-warning-soft': '#463515',
    '--theme-info': '#93c5fd', '--theme-info-soft': '#183452', '--theme-violet': '#c4b5fd', '--theme-violet-soft': '#30275b',
    '--theme-danger': '#fda4af', '--theme-danger-soft': '#4b2535', '--theme-focus': '#67e8f9', '--theme-footer': '#030914',
    '--theme-footer-text': '#c4d2df', '--theme-footer-positive': '#6ee7b7', '--theme-positive-on-dark': '#6ee7b7', '--theme-warning-on-dark': '#fde68a',
    '--theme-info-on-dark': '#bfdbfe', '--theme-violet-on-dark': '#ddd6fe', '--theme-danger-on-dark': '#fecdd3',
    '--theme-heading-font': "'Outfit', sans-serif", '--theme-body-font': "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", '--theme-body-leading': '1.65', '--theme-heading-leading': '1.12', '--theme-content-measure': '70ch',
  },
};

function luminance(hex: string) {
  const channels = hex.replace('#', '').match(/.{2}/g)?.map((channel) => parseInt(channel, 16) / 255) ?? [];
  const linear = channels.map((channel) => channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * (linear[0] ?? 0) + 0.7152 * (linear[1] ?? 0) + 0.0722 * (linear[2] ?? 0);
}

export function contrastRatio(foreground: string, background: string) {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

export function validateThemeContrast(theme: keyof typeof THEME_TOKENS) {
  const tokens = THEME_TOKENS[theme];
  const pairs = [
    ['--theme-text', '--theme-page'], ['--theme-text', '--theme-surface'], ['--theme-text-muted', '--theme-surface'], ['--theme-text-on-strong', '--theme-surface-strong'], ['--theme-text-muted-on-strong', '--theme-surface-strong'],
    ['--theme-accent', '--theme-surface'], ['--theme-text-on-accent', '--theme-accent'], ['--theme-accent-on-dark', '--theme-surface-strong'],
    ['--theme-positive', '--theme-positive-soft'], ['--theme-warning', '--theme-warning-soft'], ['--theme-info', '--theme-info-soft'],
    ['--theme-violet', '--theme-violet-soft'], ['--theme-danger', '--theme-danger-soft'], ['--theme-footer-text', '--theme-footer'],
  ] as const;

  return pairs.map(([foreground, background]) => ({
    foreground,
    background,
    ratio: contrastRatio(tokens[foreground], tokens[background]),
    passes: contrastRatio(tokens[foreground], tokens[background]) >= 4.5,
  }));
}
