/**
 * NexaCare Design System — Color Tokens
 * Extracted from Google Stitch export (Material Design 3 palette)
 */

export const colors = {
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

export type ColorToken = keyof typeof colors;
