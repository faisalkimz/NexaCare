/**
 * NexaCare Design System — Color Tokens
 * Extracted from Google Stitch export (Material Design 3 palette)
 * Supports light and dark mode.
 */
import { useThemeStore } from '../store/themeStore';
import { Appearance } from 'react-native';

export const lightColors = {
  // Primary
  primary: '#0045A9',
  primaryContainer: '#175CD3',
  primaryFixed: '#DAE2FF',
  primaryFixedDim: '#B1C5FF',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#D7E0FF',
  onPrimaryFixed: '#001847',
  onPrimaryFixedVariant: '#0040A0',

  // Secondary (Healing Teal)
  secondary: '#006B5F',
  secondaryContainer: '#89F5E3',
  secondaryFixed: '#89F5E3',
  secondaryFixedDim: '#6CD8C7',
  onSecondary: '#FFFFFF',
  onSecondaryContainer: '#007165',
  onSecondaryFixed: '#00201C',
  onSecondaryFixedVariant: '#005047',

  // Tertiary
  tertiary: '#364D68',
  tertiaryContainer: '#4E6581',
  tertiaryFixed: '#D1E4FF',
  tertiaryFixedDim: '#B0C9E8',
  onTertiary: '#FFFFFF',
  onTertiaryContainer: '#CDE2FF',
  onTertiaryFixed: '#011D35',
  onTertiaryFixedVariant: '#314863',

  // Error
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
  onError: '#FFFFFF',
  onErrorContainer: '#93000A',

  // Surface
  surface: '#FFFFFF',
  surfaceBright: '#FFFFFF',
  surfaceDim: '#D8DADC',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F2F4F6',
  surfaceContainer: '#ECEEF0',
  surfaceContainerHigh: '#E6E8EA',
  surfaceContainerHighest: '#E0E3E5',
  surfaceVariant: '#E0E3E5',
  surfaceTint: '#0957CE',

  // On-Surface
  onSurface: '#191C1E',
  onSurfaceVariant: '#424654',
  onBackground: '#191C1E',

  // Outline
  outline: '#737785',
  outlineVariant: '#C3C6D6',

  // Inverse
  inverseSurface: '#2D3133',
  inverseOnSurface: '#EFF1F3',
  inversePrimary: '#B1C5FF',

  // Background
  background: '#FFFFFF',

  // Semantic - Healthcare
  success: '#12B76A',
  warning: '#F79009',
  critical: '#D92D20',
  lavender: '#7F56D9',

  // Splash Screen
  splashBackground: '#FFFFFF',
  splashSurface: '#FFFFFF',
  splashAccent: '#175CD3',
  splashTextPrimary: '#424654',
  splashTextSecondary: '#737785',

  // Nexa Brand Colors (from spec)
  nexaBlue: '#175CD3',
  healingTeal: '#0E9384',
  midnightNavy: '#102A43',
  mainBackground: '#FFFFFF',

  // Utility
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Glass effect
  glassBackground: 'rgba(255, 255, 255, 0.85)',
  glassBorder: 'rgba(226, 232, 240, 0.8)',
} as const;

export const darkColors = {
  // Primary
  primary: '#B1C5FF',
  primaryContainer: '#2D6FE8',
  primaryFixed: '#1A3A6E',
  primaryFixedDim: '#2356B0',
  onPrimary: '#001847',
  onPrimaryContainer: '#DAE2FF',
  onPrimaryFixed: '#DAE2FF',
  onPrimaryFixedVariant: '#B1C5FF',

  // Secondary (Healing Teal)
  secondary: '#6CD8C7',
  secondaryContainer: '#005049',
  secondaryFixed: '#005049',
  secondaryFixedDim: '#006B5F',
  onSecondary: '#00201C',
  onSecondaryContainer: '#89F5E3',
  onSecondaryFixed: '#89F5E3',
  onSecondaryFixedVariant: '#6CD8C7',

  // Tertiary
  tertiary: '#B0C9E8',
  tertiaryContainer: '#314863',
  tertiaryFixed: '#1B3250',
  tertiaryFixedDim: '#314863',
  onTertiary: '#011D35',
  onTertiaryContainer: '#D1E4FF',
  onTertiaryFixed: '#D1E4FF',
  onTertiaryFixedVariant: '#B0C9E8',

  // Error
  error: '#FFB4AB',
  errorContainer: '#8C1D18',
  onError: '#690005',
  onErrorContainer: '#FFDAD6',

  // Surface
  surface: '#111418',
  surfaceBright: '#37393B',
  surfaceDim: '#111418',
  surfaceContainerLowest: '#16191D',
  surfaceContainerLow: '#191C1E',
  surfaceContainer: '#1D2022',
  surfaceContainerHigh: '#282A2C',
  surfaceContainerHighest: '#323537',
  surfaceVariant: '#42474E',
  surfaceTint: '#B1C5FF',

  // On-Surface
  onSurface: '#E2E2E6',
  onSurfaceVariant: '#C3C6D4',
  onBackground: '#E2E2E6',

  // Outline
  outline: '#8C8F9E',
  outlineVariant: '#42474E',

  // Inverse
  inverseSurface: '#E2E2E6',
  inverseOnSurface: '#2D3133',
  inversePrimary: '#175CD3',

  // Background
  background: '#111418',

  // Semantic - Healthcare
  success: '#34D399',
  warning: '#FBBF24',
  critical: '#F87171',
  lavender: '#A78BFA',

  // Splash Screen
  splashBackground: '#111418',
  splashSurface: '#191C1E',
  splashAccent: '#2D6FE8',
  splashTextPrimary: '#C3C6D4',
  splashTextSecondary: '#8C8F9E',

  // Nexa Brand Colors (dark variants)
  nexaBlue: '#2D6FE8',
  healingTeal: '#34D3C0',
  midnightNavy: '#0A1929',
  mainBackground: '#111418',

  // Utility
  white: '#1D2022', // Theme-aware card white replacement
  black: '#FFFFFF',
  transparent: 'transparent',

  // Glass effect
  glassBackground: 'rgba(17, 20, 24, 0.85)',
  glassBorder: 'rgba(66, 71, 78, 0.8)',
} as const;

// Dynamic proxy so any file referencing `colors.X` during render gets active theme colors automatically
export const colors = new Proxy(lightColors, {
  get(_target, prop: keyof typeof lightColors) {
    try {
      const mode = useThemeStore.getState().themeMode;
      const isDark =
        mode === 'dark' ||
        (mode === 'system' && Appearance.getColorScheme() === 'dark');
      return isDark ? darkColors[prop] : lightColors[prop];
    } catch {
      return lightColors[prop];
    }
  },
});

export type ColorToken = keyof typeof lightColors;
export type Colors = typeof lightColors;
