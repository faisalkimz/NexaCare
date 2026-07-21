import { useWindowDimensions } from 'react-native';
import { layout, spacing } from '../theme';

/** Shared responsive values so native phones, tablets, rotation, and web agree. */
export function useResponsiveLayout() {
  const { width, height, fontScale } = useWindowDimensions();
  const isCompact = width < layout.compactBreakpoint;
  const isTablet = width >= layout.tabletBreakpoint;
  const isDesktop = width >= layout.desktopBreakpoint;
  const isShort = height < 680;

  return {
    width,
    height,
    fontScale,
    isCompact,
    isTablet,
    isDesktop,
    isShort,
    pagePadding: isCompact ? spacing.md : isTablet ? spacing.xxl : spacing.lg,
    cardPadding: isCompact ? spacing.lg : spacing.xl,
    contentMaxWidth: layout.contentMaxWidth,
    dashboardMaxWidth: layout.dashboardMaxWidth,
    readingMaxWidth: layout.readingMaxWidth,
    formMaxWidth: layout.formMaxWidth,
  };
}
