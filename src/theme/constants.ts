export const STORAGE_KEY = 'theme';

export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export const VALID_MODES: ThemeMode[] = ['system', 'light', 'dark'];

export const palette = {
  light: {
    particle: 'rgba(120, 80, 220, 0.55)',
    gradientFrom: '#f5f3ff',
    gradientVia: '#ede9fe',
    gradientTo: '#e0e7ff',
    text: '#0f172a',
    textMuted: '#475569',
  },
  dark: {
    particle: 'rgba(192, 132, 252, 0.65)',
    gradientFrom: '#0b0a14',
    gradientVia: '#13112a',
    gradientTo: '#0a1430',
    text: '#f8fafc',
    textMuted: '#94a3b8',
  },
} as const;
