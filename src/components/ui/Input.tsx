import React from 'react';
import { StyleSheet, Text, TextInput, View, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { colors, typography, spacing, radii } from '../../theme';

interface InputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'number-pad' | 'decimal-pad' | 'numeric' | 'email-address' | 'phone-pad';
  error?: string;
  helperText?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  maxLength?: number;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  editable?: boolean;
}

export function Input({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  error,
  helperText,
  prefix,
  suffix,
  style,
  inputStyle,
  maxLength,
  autoCapitalize = 'none',
  editable = true,
}: InputProps) {
  const [focused, setFocused] = React.useState(false);

  return (
    <View style={[styles.container, style as any]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputWrapper,
          focused && styles.focusedWrapper,
          error && styles.errorWrapper,
          !editable && styles.disabledWrapper,
        ]}
      >
        {prefix && <View style={styles.prefixContainer}>{prefix}</View>}
        <TextInput
          accessibilityLabel={label || placeholder || 'Text input'}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.outline}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          maxLength={maxLength}
          autoCapitalize={autoCapitalize}
          editable={editable}
          style={[styles.input, inputStyle as any]}
        />
        {suffix && <View style={styles.suffixContainer}>{suffix}</View>}
      </View>
      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: spacing.md,
  },
  label: {
    ...typography.labelMd,
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: spacing.md,
  },
  focusedWrapper: {
    borderColor: colors.primaryContainer,
    backgroundColor: colors.white,
  },
  errorWrapper: {
    borderColor: colors.error,
    backgroundColor: colors.errorContainer,
  },
  disabledWrapper: {
    opacity: 0.6,
  },
  prefixContainer: {
    marginRight: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  suffixContainer: {
    marginLeft: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    ...typography.bodyMd,
    color: colors.onSurface,
    padding: 0, // Reset default Android padding
  },
  errorText: {
    ...typography.labelSm,
    color: colors.error,
    marginTop: spacing.xs,
  },
  helperText: {
    ...typography.labelSm,
    color: colors.outline,
    marginTop: spacing.xs,
  },
});
