import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#0078D7',
    secondary: '#00BCF2',
    surface: '#1a1a1a',
    background: '#0d1117',
    surfaceVariant: '#2d2d2d',
    onSurface: '#ffffff',
    onBackground: '#ffffff',
    outline: '#444444',
    error: '#ff6b6b',
    success: '#51cf66',
    warning: '#ffd43b',
  },
  roundness: 8,
};

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0078D7',
    secondary: '#00BCF2',
    surface: '#ffffff',
    background: '#f8f9fa',
    surfaceVariant: '#f1f3f4',
    onSurface: '#1a1a1a',
    onBackground: '#1a1a1a',
    outline: '#e0e0e0',
    error: '#ff6b6b',
    success: '#51cf66',
    warning: '#ffd43b',
  },
  roundness: 8,
};


