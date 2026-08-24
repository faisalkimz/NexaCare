import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { radii, spacing, shadows } from '../../theme';
import { useAppTheme } from '../../hooks/useAppTheme';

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
  const { colors } = useAppTheme();

  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'surface':
        return {
          backgroundColor: colors.surfaceContainerLowest,
          borderWidth: 1,
          borderColor: colors.outlineVariant,
          ...shadows.sm,
        };
      case 'glass':
        return {
          backgroundColor: colors.glassBackground,
          borderWidth: 1,
          borderColor: colors.glassBorder,
          ...shadows.md,
        };
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.outlineVariant,
        };
      case 'elevated':
        return {
          backgroundColor: colors.surfaceContainerLowest,
          ...shadows.lg,
        };
      default:
        return {};
    }
  };

  const getPaddingStyle = (): ViewStyle => {
    switch (padding) {
      case 'sm':
        return { padding: spacing.sm };
      case 'md':
        return { padding: spacing.lg };
      case 'lg':
        return { padding: spacing.xxl };
      default:
        return {};
    }
  };

  return (
    <View style={[styles.base, getPaddingStyle(), getVariantStyle(), style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.xxl,
    overflow: 'hidden',
  },
});
