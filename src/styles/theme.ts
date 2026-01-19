// Angaza Center Brand Theme
// Colors inspired by education, growth, and connection

export const theme = {
  colors: {
    // Primary brand colors - representing growth and knowledge
    primary: '#2E7D32', // Deep green - growth and learning
    primaryLight: '#4CAF50', // Light green - progress
    primaryDark: '#1B5E20', // Dark green - foundation
    
    // Secondary colors - representing connection and collaboration
    secondary: '#1976D2', // Blue - connection and trust
    secondaryLight: '#42A5F5', // Light blue - communication
    secondaryDark: '#0D47A1', // Dark blue - stability
    
    // Accent colors
    accent: '#FF9800', // Orange - energy and action
    accentLight: '#FFB74D', // Light orange
    accentDark: '#F57C00', // Dark orange
    
    // Status colors
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#2196F3',
    
    // Neutral colors
    background: '#F5F7FA',
    surface: '#FFFFFF',
    text: '#212121',
    textSecondary: '#757575',
    border: '#E0E0E0',
    divider: '#BDBDBD',
    
    // Training session colors
    sessionScheduled: '#2196F3',
    sessionCompleted: '#4CAF50',
    sessionCanceled: '#F44336',
  },
  
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
  },
  
  shadows: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.12)',
    md: '0 4px 6px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 20px rgba(0, 0, 0, 0.15)',
  },
  
  breakpoints: {
    xs: '0px',
    sm: '600px',
    md: '960px',
    lg: '1280px',
    xl: '1920px',
  },
};

export type Theme = typeof theme;
