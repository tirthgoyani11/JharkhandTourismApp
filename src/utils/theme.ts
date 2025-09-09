// Jharkhand-inspired color theme
export const theme = {
  colors: {
    primary: '#2E7D32',      // Jungle Green
    secondary: '#8D6E63',     // Terracotta Brown  
    accent: '#FBC02D',        // Warm Yellow
    background: '#F5F5F5',    // Light Gray
    surface: '#FFFFFF',       // White
    text: '#212121',          // Dark Gray
    textSecondary: '#757575', // Medium Gray
    error: '#D32F2F',         // Red
    success: '#388E3C',       // Green
    warning: '#F57C00',       // Orange
    info: '#1976D2',          // Blue
    border: '#E0E0E0',        // Light Border
    shadow: '#000000',        // Black Shadow
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold' as const,
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold' as const,
      lineHeight: 32,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 28,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal' as const,
      lineHeight: 24,
    },
    caption: {
      fontSize: 12,
      fontWeight: 'normal' as const,
      lineHeight: 16,
    },
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
  },
};
