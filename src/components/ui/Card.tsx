import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { colors, radii, spacing, shadows } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  variant?: 'surface' | 'glass' | 'outlined' | 'elevated';
  style?: StyleProp<ViewStyle>;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Card({
  children,
  variant = 'surface',
  style,
  padding = 'md',
}: CardProps) {
  const getContainerStyles = () => {
    const base: ViewStyle[] = [styles.base];

    // Padding
    if (padding === 'sm') {
      base.push(styles.paddingSm);
    } else if (padding === 'md') {
      base.push(styles.paddingMd);
    } else if (padding === 'lg') {
      base.push(styles.paddingLg);
    }

    // Variants
    if (variant === 'surface') {
      base.push(styles.surface);
    } else if (variant === 'glass') {
      base.push(styles.glass);
    } else if (variant === 'outlined') {
      base.push(styles.outlined);
    } else if (variant === 'elevated') {
      base.push(styles.elevated);
    }

    return base;
  };

  return <View style={[getContainerStyles(), style]}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.xxl,
    overflow: 'hidden',
  },
  // Paddings
  paddingSm: {
    padding: spacing.sm,
  },
  paddingMd: {
    padding: spacing.lg, // 16px
  },
  paddingLg: {
    padding: spacing.xxl, // 24px
  },
  // Variants
  surface: {
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  glass: {
    backgroundColor: colors.glassBackground,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.md,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  elevated: {
    backgroundColor: colors.surfaceContainerLowest,
    ...shadows.lg,
  },
});
