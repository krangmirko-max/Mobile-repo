export const theme = {
  colors: {
    background: '#0f172a',
    surface: '#1e293b',
    surfaceMuted: '#334155',
    primary: '#6366f1',
    primaryText: '#ffffff',
    text: '#f1f5f9',
    textMuted: '#94a3b8',
    success: '#22c55e',
    danger: '#f43f5e',
    border: '#334155',
  },
  radius: {
    sm: 8,
    md: 14,
    lg: 22,
  },
  spacing: (n: number) => n * 4,
} as const;
