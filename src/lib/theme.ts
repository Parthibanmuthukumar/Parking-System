/**
 * Theme configuration - Design tokens for consistent styling
 */

export const theme = {
  colors: {
    primary: '#2563eb',
    primaryDark: '#1d4ed8',
    primaryLight: '#3b82f6',
    primary50: '#eff6ff',
    primary100: '#dbeafe',
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    full: '9999px',
  },
  spacing: {
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
  },
  transitions: {
    fast: '150ms ease',
    normal: '200ms ease',
    slow: '300ms ease',
  },
};

export const lightTheme = {
  background: '#ffffff',
  foreground: '#0f172a',
  cardBg: '#ffffff',
  cardBorder: '#e2e8f0',
  muted: '#f8fafc',
  mutedForeground: '#64748b',
};

export const darkTheme = {
  background: '#0b0f17',
  foreground: '#f1f5f9',
  cardBg: '#111827',
  cardBorder: '#1e293b',
  muted: '#161f30',
  mutedForeground: '#94a3b8',
};

export type Theme = typeof theme;
