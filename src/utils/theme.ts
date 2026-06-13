export const theme = {
  colors: {
    primary: '#1F6F5B',
    primaryLight: '#2E8B67',
    secondary: '#D97706',
    accent: '#7BC6A4',
    background: {
      main: '#F4F7F2',
      surface: '#FFFFFF',
      elevated: '#FFFCF7',
    },
    text: {
      main: '#1F2933',
      secondary: '#5B6572',
      tertiary: '#8A94A3',
    },
    border: '#D8E1D6',
    status: {
      error: '#DC2626',
      success: '#16A34A',
      warning: '#D97706',
    },
  },
  fonts: {
    body: 'System',
    heading: 'serif',
  },
  layout: {
    radius: {
      sm: 12,
      md: 18,
      lg: 24,
      xl: 32,
    },
    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
    },
  },
  shadows: {
    card: {
      shadowColor: '#102A1D',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.08,
      shadowRadius: 24,
      elevation: 5,
    },
    button: {
      shadowColor: '#102A1D',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.18,
      shadowRadius: 18,
      elevation: 6,
    },
  },
} as const;

export type Theme = typeof theme;
