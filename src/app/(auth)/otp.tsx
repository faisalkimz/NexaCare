import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { useAuthStore } from '../../store/authStore';
import { colors, typography, spacing, radii } from '../../theme';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import Svg, { Path } from 'react-native-svg';

export default function OTPScreen() {
  const router = useRouter();
  const { target } = useLocalSearchParams<{ method: string; target: string }>();
  const { t } = useLocalization();
  const { signIn } = useAuthStore();

  const [otpCode, setOTPCode] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Countdown timer for code resending
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [secondsLeft]);

  const handleBack = () => {
    router.back();
  };

  const handleResend = () => {
    setSecondsLeft(30);
    setError('');
    setOTPCode('');
    // Mock resending code success feedback
  };

  const handleVerify = async () => {
    if (otpCode.length !== 6) {
      setError('Please enter a 6-digit verification code');
      return;
    }

    setLoading(true);
    setError('');

    // Mock validation - accepts any 6-digit code or specific 123456
    setTimeout(async () => {
      const success = await signIn(target || '', otpCode);
      setLoading(false);

      if (success) {
        // Successful login, router state gateway automatically redirects to tab group
        router.replace('/(tabs)');
      } else {
        setError('Verification failed. Please check the code and try again.');
      }
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* TopAppBar with Back and Title */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path
              d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"
              fill={colors.onSurfaceVariant}
            />
          </Svg>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('otp_title')}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconContainer}>
              <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
                  fill={colors.primaryContainer}
                />
              </Svg>
            </View>
            <Text style={styles.title}>{t('otp_title')}</Text>
            <Text style={styles.subtitle}>
              We sent a 6-digit confirmation code to{' '}
              <Text style={styles.targetHighlight}>{target}</Text>
            </Text>
          </View>

          {/* Code Input Field */}
          <View style={styles.inputContainer}>
            <Input
              value={otpCode}
              onChangeText={(text) => {
                setOTPCode(text.replace(/[^0-9]/g, ''));
                setError('');
              }}
              placeholder="0 0 0 0 0 0"
              keyboardType="number-pad"
              maxLength={6}
              error={error}
              inputStyle={styles.codeInput}
            />
          </View>

          {/* Resend Timer Text */}
          <View style={styles.timerContainer}>
            {secondsLeft > 0 ? (
              <Text style={styles.timerText}>
                {t('otp_resend', { seconds: secondsLeft })}
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendActiveText}>{t('otp_resend_active')}</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Action button */}
          <View style={styles.actions}>
            <Button
              title={t('btn_verify')}
              onPress={handleVerify}
              loading={loading}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
    backgroundColor: colors.white,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: 'bold',
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSpacer: { width: 44 },
  scrollContainer: {
    flexGrow: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 560,
    backgroundColor: colors.white,
    borderRadius: radii.xxl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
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
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryFixed,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 20,
  },
  targetHighlight: {
    color: colors.primaryContainer,
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  codeInput: {
    textAlign: 'center',
    ...typography.headlineLg,
    letterSpacing: 6,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  timerText: {
    ...typography.bodySm,
    color: colors.outline,
  },
  resendActiveText: {
    ...typography.labelMd,
    color: colors.primaryContainer,
    textDecorationLine: 'underline',
  },
  actions: {
    width: '100%',
  },
});
