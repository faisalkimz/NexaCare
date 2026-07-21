/**
 * NexaCare Design System — Typography
 * Font: Manrope (from Google Stitch export)
 */
import { TextStyle } from 'react-native';

export const fontFamily = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
} as const;

// Fallback for when custom fonts haven't loaded
const getFontFamily = (weight: keyof typeof fontFamily): string => {
  return fontFamily[weight] || 'System';
};

export const typography = {
  displayLg: {
    fontFamily: getFontFamily('bold'),
    fontSize: 48,
    lineHeight: 60,
    letterSpacing: -0.96,
    fontWeight: '700',
  } as TextStyle,

  displayLgMobile: {
    fontFamily: getFontFamily('extraBold'),
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: -1.2,
    fontWeight: '800',
  } as TextStyle,

  headlineLg: {
    fontFamily: getFontFamily('semiBold'),
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.32,
    fontWeight: '600',
  } as TextStyle,

  headlineLgMobile: {
    fontFamily: getFontFamily('semiBold'),
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600',
  } as TextStyle,

  headlineMd: {
    fontFamily: getFontFamily('semiBold'),
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600',
  } as TextStyle,

  titleLg: {
    fontFamily: getFontFamily('semiBold'),
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
  } as TextStyle,

  titleMd: {
    fontFamily: getFontFamily('semiBold'),
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
  } as TextStyle,

  bodyLg: {
    fontFamily: getFontFamily('regular'),
    fontSize: 18,
    lineHeight: 28,
    fontWeight: '400',
  } as TextStyle,

  bodyMd: {
    fontFamily: getFontFamily('regular'),
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
  } as TextStyle,

  bodySm: {
    fontFamily: getFontFamily('regular'),
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  } as TextStyle,

  labelLg: {
    fontFamily: getFontFamily('semiBold'),
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
  } as TextStyle,

  labelMd: {
    fontFamily: getFontFamily('medium'),
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  } as TextStyle,

  labelSm: {
    fontFamily: getFontFamily('semiBold'),
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  } as TextStyle,
} as const;

export type TypographyToken = keyof typeof typography;
