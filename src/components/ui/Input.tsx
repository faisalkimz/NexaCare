import React from 'react';
import { StyleSheet, Text, TextInput, View, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { typography, spacing, radii } from '../../theme';
import { useAppTheme } from '../../hooks/useAppTheme';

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
  const { colors } = useAppTheme();
  const [focused, setFocused] = React.useState(false);

  return (
    <View style={[styles.container, style as any]}>
      {label && <Text style={[styles.label, { color: colors.onSurface }]}>{label}</Text>}
      <View
        style={[
          styles.inputWrapper,
          { backgroundColor: colors.surfaceContainerLow, borderColor: 'transparent' },
          focused && { borderColor: colors.primaryContainer, backgroundColor: colors.surfaceContainerLowest },
          error && { borderColor: colors.error, backgroundColor: colors.errorContainer },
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
          style={[styles.input, { color: colors.onSurface }, inputStyle as any]}
        />
        {suffix && <View style={styles.suffixContainer}>{suffix}</View>}
      </View>
      {error ? (
        <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
      ) : helperText ? (
        <Text style={[styles.helperText, { color: colors.outline }]}>{helperText}</Text>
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
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.lg,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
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
    padding: 0,
  },
  errorText: {
    ...typography.labelSm,
    marginTop: spacing.xs,
  },
  helperText: {
    ...typography.labelSm,
    marginTop: spacing.xs,
  },
});
