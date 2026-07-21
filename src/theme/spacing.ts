/**
 * NexaCare Design System — Spacing, Radii, Shadows
 */
import { ViewStyle } from 'react-native';

export const spacing = {
  /** 2px */
  xxs: 2,
  /** 4px - base unit */
  xs: 4,
  /** 8px */
  sm: 8,
  /** 12px */
  md: 12,
  /** 16px - mobile margin */
  lg: 16,
  /** 20px */
  xl: 20,
  /** 24px - gutter */
  xxl: 24,
  /** 32px */
  xxxl: 32,
  /** 40px */
  xxxxl: 40,
  /** 48px */
  xxxxxl: 48,

  // Backwards-compatible semantic aliases used throughout the app.
  base: 8,
  marginMobile: 16,
  gutter: 24,
  marginDesktop: 48,
  containerMax: 1080,

  // Named aliases
  pagePadding: 16,
  sectionGap: 24,
  cardPadding: 24,
  cardPaddingSm: 16,
  inputPadding: 16,
} as const;

export const radii = {
  /** 4px */
  xs: 4,
  /** 8px */
  sm: 8,
  /** 12px - buttons, chips */
  md: 12,
  /** 16px - inputs */
  lg: 16,
  /** 20px - small cards */
  xl: 20,
  /** 24px - premium cards */
  xxl: 24,
  /** Alias used by a few generated screens */
  '2xl': 24,
  /** Full circle */
  full: 9999,
} as const;

export const shadows = {
  none: {} as ViewStyle,

  sm: {
    shadowColor: 'rgba(16, 42, 67, 0.04)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 1,
  } as ViewStyle,

  md: {
    shadowColor: 'rgba(16, 42, 67, 0.04)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 3,
  } as ViewStyle,

  lg: {
    shadowColor: 'rgba(16, 42, 67, 0.06)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 30,
    elevation: 5,
  } as ViewStyle,

  navBar: {
    shadowColor: 'rgba(16, 42, 67, 0.04)',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 8,
  } as ViewStyle,
} as const;

export const touchTarget = {
  minimum: 44,
  button: 48,
  iconButton: 40,
  navItem: 48,
} as const;

export const layout = {
  contentMaxWidth: 1080,
  dashboardMaxWidth: 960,
  readingMaxWidth: 760,
  formMaxWidth: 560,
  compactBreakpoint: 380,
  tabletBreakpoint: 700,
  desktopBreakpoint: 1024,
} as const;
