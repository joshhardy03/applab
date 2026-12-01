export const theme = {
  color: {
    bg: '#0C0C1E',
    surface: '#13132B',
    card: '#181830',
    cardHover: '#20204A',
    border: '#252550',
    borderBright: '#3A3A70',
    text: '#E4E4F4',
    textMuted: '#7070A8',
    textDim: '#404070',
    accent: '#7C3AED',
    accentLight: '#A47CF8',
    accentBg: 'rgba(124,58,237,0.15)',
    found: '#10B981',
    foundBg: 'rgba(16,185,129,0.15)',
    foundText: '#34D399',
    danger: '#EF4444',
    dangerBg: 'rgba(239,68,68,0.15)',
    warning: '#F59E0B',
    warningBg: 'rgba(245,158,11,0.15)',
  },
  radius: { sm: 6, md: 10, lg: 14, xl: 20 },
  space: (n: number) => n * 4,
} as const;

export type Theme = typeof theme;
