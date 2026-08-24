import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { useAuthStore } from '../../store/authStore';
import { useAppTheme } from '../../hooks/useAppTheme';
import { typography, spacing, radii, shadows } from '../../theme';
import { Button } from '../../components/ui/Button';
import { MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function OTPScreen() {
  const router = useRouter();
  const { target } = useLocalSearchParams<{ method: string; target: string }>();
  const { t } = useLocalization();
  const { signIn } = useAuthStore();
  const { colors } = useAppTheme();

  const [otpCode, setOTPCode] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const hiddenInputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [secondsLeft]);

  const handleBack = () => {
    if (Platform.OS === 'ios') Haptics.selectionAsync();
    router.back();
  };

  const handleClose = () => {
    if (Platform.OS === 'ios') Haptics.selectionAsync();
    router.replace('/welcome');
  };

  const handleResend = () => {
    if (Platform.OS === 'ios') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSecondsLeft(30);
    setError('');
    setOTPCode('');
  };

  const handleVerify = async () => {
    if (otpCode.length !== 6) {
      if (Platform.OS === 'ios') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setError('Please enter all 6 digits of the code');
      return;
    }

    setLoading(true);
    setError('');

    setTimeout(async () => {
      const success = await signIn(target || '', otpCode);
      setLoading(false);

      if (success) {
        if (Platform.OS === 'ios') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      } else {
        if (Platform.OS === 'ios') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setError('Verification failed. Please check the code and try again.');
      }
    }, 1500);
  };

  const renderDigitBoxes = () => {
    const digits = otpCode.padEnd(6, '').split('');
    return (
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => hiddenInputRef.current?.focus()}
        style={styles.digitRow}
      >
        {digits.map((digit, index) => {
          const isFocused = otpCode.length === index || (otpCode.length === 6 && index === 5);
          return (
            <View
              key={index}
              style={[
                styles.digitBox,
                { backgroundColor: colors.surfaceContainerLow, borderColor: colors.outlineVariant },
                isFocused && { borderColor: colors.primaryContainer, backgroundColor: colors.surfaceContainerLowest },
                error.length > 0 && { borderColor: colors.error, backgroundColor: colors.errorContainer + '30' },
              ]}
            >
              <Text style={[styles.digitText, { color: colors.onSurface }]}>{digit}</Text>
            </View>
          );
        })}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      {/* Sleek Cool Top App Bar */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.outlineVariant }]}>
        <TouchableOpacity
          onPress={handleBack}
          style={[styles.headerIconBtn, { backgroundColor: colors.surfaceContainerLow }]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <MaterialIcons name="arrow-back" size={20} color={colors.onSurface} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <View style={[styles.stepChip, { backgroundColor: colors.primaryFixed }]}>
            <Text style={[styles.stepChipText, { color: colors.primaryContainer }]}>Security Verification</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleClose}
          style={[styles.headerIconBtn, { backgroundColor: colors.surfaceContainerLow }]}
          accessibilityRole="button"
          accessibilityLabel="Cancel verification"
        >
          <MaterialIcons name="close" size={20} color={colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets
      >
        <View style={[styles.card, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconContainer, { backgroundColor: colors.primaryFixed }]}>
              <MaterialIcons name="verified-user" size={32} color={colors.primaryContainer} />
            </View>
            <Text style={[styles.title, { color: colors.onSurface }]}>Enter Verification Code</Text>
            <Text style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>
              We sent a 6-digit confirmation code to{' '}
              <Text style={[styles.targetHighlight, { color: colors.primaryContainer }]}>{target || 'your phone'}</Text>
            </Text>
          </View>

          {/* Hidden text input for focus */}
          <TextInput
            ref={hiddenInputRef}
            value={otpCode}
            onChangeText={(text) => {
              setOTPCode(text.replace(/[^0-9]/g, ''));
              setError('');
            }}
            keyboardType="number-pad"
            maxLength={6}
            style={styles.hiddenInput}
            autoFocus
          />

          {/* Split Cool 6-Digit Display */}
          <View style={styles.inputSection}>
            {renderDigitBoxes()}
            {error.length > 0 && <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>}
          </View>

          {/* Resend Timer Text */}
          <View style={styles.timerContainer}>
            {secondsLeft > 0 ? (
              <View style={styles.timerBadge}>
                <MaterialIcons name="timer" size={16} color={colors.outline} />
                <Text style={[styles.timerText, { color: colors.outline }]}>
                  Resend code in {secondsLeft}s
                </Text>
              </View>
            ) : (
              <TouchableOpacity onPress={handleResend} style={styles.resendBtn}>
                <MaterialIcons name="refresh" size={18} color={colors.primaryContainer} />
                <Text style={[styles.resendActiveText, { color: colors.primaryContainer }]}>Resend Code</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Action button */}
          <View style={styles.actions}>
            <Button
              title="Verify & Continue"
              onPress={handleVerify}
              loading={loading}
              size="lg"
            />
          </View>
        </View>

        <View style={styles.securityFooter}>
          <MaterialIcons name="lock-outline" size={14} color={colors.secondary} />
          <Text style={[styles.securityFooterText, { color: colors.secondary }]}>256-bit Encrypted Session</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  stepChipText: {
    ...typography.labelSm,
    fontWeight: '700',
    fontSize: 11,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 560,
    borderRadius: radii.xxl,
    padding: spacing.xl,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(16, 42, 67, 0.04)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 20,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.headlineLgMobile,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySm,
    textAlign: 'center',
    lineHeight: 20,
  },
  targetHighlight: {
    fontWeight: 'bold',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  inputSection: {
    marginBottom: spacing.lg,
    alignItems: 'center',
  },
  digitRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    width: '100%',
  },
  digitBox: {
    width: 46,
    height: 56,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digitText: {
    ...typography.headlineMd,
    fontWeight: '700',
  },
  errorText: {
    ...typography.labelSm,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  timerText: {
    ...typography.bodySm,
  },
  resendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  resendActiveText: {
    ...typography.labelLg,
    fontWeight: '700',
  },
  actions: {
    width: '100%',
  },
  securityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.lg,
  },
  securityFooterText: {
    ...typography.labelSm,
  },
});
