import React, { useCallback } from 'react';
import {
  StyleSheet,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
  StyleProp,
  Platform,
  Pressable,
  PressableStateCallbackType,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { typography, spacing, radii, touchTarget } from '../../theme';
import { useAppTheme } from '../../hooks/useAppTheme';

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
  /** Suppress haptic feedback (e.g. for ghost/secondary low-importance actions) */
  noHaptic?: boolean;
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
  noHaptic = false,
}: ButtonProps) {
  const { colors } = useAppTheme();

  const handlePress = useCallback(() => {
    if (disabled || loading) return;
    if (Platform.OS === 'ios' && !noHaptic) {
      if (variant === 'destructive') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      } else if (variant === 'primary') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
    onPress();
  }, [disabled, loading, noHaptic, onPress, variant]);

  const getContainerVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'primary':
        return { backgroundColor: colors.primaryContainer };
      case 'secondary':
        return {
          backgroundColor: colors.surfaceContainer,
          borderWidth: 1,
          borderColor: colors.outlineVariant,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.primaryContainer,
        };
      case 'ghost':
        return { backgroundColor: 'transparent' };
      case 'destructive':
        return { backgroundColor: colors.critical };
      default:
        return {};
    }
  };

  const getTextVariantStyle = (): TextStyle => {
    switch (variant) {
      case 'primary':
        return { color: colors.white };
      case 'secondary':
        return { color: colors.onSurface };
      case 'outline':
        return { color: colors.primaryContainer };
      case 'ghost':
        return { color: colors.primaryContainer };
      case 'destructive':
        return { color: colors.white };
      default:
        return {};
    }
  };

  const getSizeStyle = (): ViewStyle => {
    switch (size) {
      case 'sm':
        return { height: 36, paddingHorizontal: spacing.md };
      case 'md':
        return { height: touchTarget.button, paddingHorizontal: spacing.lg };
      case 'lg':
        return { height: 56, paddingHorizontal: spacing.xl };
      default:
        return {};
    }
  };

  const getTextSizeStyle = (): TextStyle => {
    switch (size) {
      case 'sm':
        return typography.labelSm;
      case 'md':
        return typography.labelMd;
      case 'lg':
        return typography.labelLg;
      default:
        return {};
    }
  };

  const getRippleColor = () => {
    switch (variant) {
      case 'primary':
      case 'destructive':
        return 'rgba(255,255,255,0.25)';
      case 'secondary':
      case 'outline':
        return 'rgba(23,92,211,0.1)';
      case 'ghost':
        return 'rgba(23,92,211,0.08)';
      default:
        return 'rgba(0,0,0,0.1)';
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      onPress={handlePress}
      disabled={disabled || loading}
      android_ripple={{
        color: getRippleColor(),
        borderless: false,
      }}
      style={({ pressed }: PressableStateCallbackType) => [
        styles.base,
        getSizeStyle(),
        getContainerVariantStyle(),
        (disabled || loading) && styles.disabled,
        pressed && Platform.OS === 'ios' && styles.pressed,
        style as ViewStyle,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' || variant === 'destructive' ? colors.white : colors.primaryContainer}
        />
      ) : (
        <View style={styles.content}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={[styles.textBase, getTextSizeStyle(), getTextVariantStyle(), textStyle as TextStyle]}>
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    overflow: 'hidden',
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
  disabled: { opacity: 0.6 },
  pressed: { opacity: 0.85 },
});
