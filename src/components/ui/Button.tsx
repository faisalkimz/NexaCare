import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ActivityIndicator, ViewStyle, TextStyle, View, StyleProp } from 'react-native';
import { colors, typography, spacing, radii, touchTarget } from '../../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  icon?: React.ReactNode;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
  icon,
}: ButtonProps) {
  const getContainerStyles = () => {
    const base: ViewStyle[] = [styles.base];

    // Variants
    if (variant === 'primary') {
      base.push(styles.primary);
    } else if (variant === 'secondary') {
      base.push(styles.secondary);
    } else if (variant === 'outline') {
      base.push(styles.outline);
    } else if (variant === 'ghost') {
      base.push(styles.ghost);
    } else if (variant === 'destructive') {
      base.push(styles.destructive);
    }

    // Sizes
    if (size === 'sm') {
      base.push(styles.sm);
    } else if (size === 'md') {
      base.push(styles.md);
    } else if (size === 'lg') {
      base.push(styles.lg);
    }

    // States
    if (disabled || loading) {
      base.push(styles.disabled);
    }

    return base;
  };

  const getTextStyles = () => {
    const base: TextStyle[] = [styles.textBase];

    // Variants
    if (variant === 'primary') {
      base.push(styles.textPrimary);
    } else if (variant === 'secondary') {
      base.push(styles.textSecondary);
    } else if (variant === 'outline') {
      base.push(styles.textOutline);
    } else if (variant === 'ghost') {
      base.push(styles.textGhost);
    } else if (variant === 'destructive') {
      base.push(styles.textDestructive);
    }

    // Sizes
    if (size === 'sm') {
      base.push(styles.textSm);
    } else if (size === 'md') {
      base.push(styles.textMd);
    } else if (size === 'lg') {
      base.push(styles.textLg);
    }

    return base;
  };

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[getContainerStyles(), style as any]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' || variant === 'destructive' ? colors.white : colors.primary}
        />
      ) : (
        <View style={styles.content}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={[getTextStyles(), textStyle as any]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
  },
  iconContainer: {
    marginRight: spacing.sm,
  },
  textBase: {
    ...typography.labelLg,
    textAlign: 'center',
    flexShrink: 1,
  },
  // Variants
  primary: {
    backgroundColor: colors.primaryContainer,
  },
  secondary: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primaryContainer,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  destructive: {
    backgroundColor: colors.critical,
  },
  // Sizes
  sm: {
    height: 36,
    paddingHorizontal: spacing.md,
  },
  md: {
    height: touchTarget.button,
    paddingHorizontal: spacing.lg,
  },
  lg: {
    height: 56,
    paddingHorizontal: spacing.xl,
  },
  // Text Colors
  textPrimary: {
    color: colors.white,
  },
  textSecondary: {
    color: colors.onSurface,
  },
  textOutline: {
    color: colors.primaryContainer,
  },
  textGhost: {
    color: colors.primaryContainer,
  },
  textDestructive: {
    color: colors.white,
  },
  // Text Sizes
  textSm: {
    ...typography.labelSm,
  },
  textMd: {
    ...typography.labelMd,
  },
  textLg: {
    ...typography.labelLg,
  },
  // Disabled
  disabled: {
    opacity: 0.6,
  },
});
