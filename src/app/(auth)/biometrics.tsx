import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { useAuthStore } from '../../store/authStore';
import { colors, typography, spacing, radii } from '../../theme';
import { Button } from '../../components/ui/Button';
import Svg, { Path } from 'react-native-svg';
import * as LocalAuthentication from 'expo-local-authentication';

export default function BiometricsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLocalization();
  const { signUp, setBiometricsEnabled } = useAuthStore();

  const handleBack = () => {
    router.back();
  };

  const finalizeRegistration = async (useBiometrics: boolean) => {
    // Collect all params and call sign up on authStore to save to state
    const patientData = {
      firstName: (params.firstName as string) || '',
      lastName: (params.lastName as string) || '',
      dateOfBirth: (params.dob as string) || '',
      gender: (params.gender as 'male' | 'female' | 'other') || 'male',
      phone: (params.emergencyPhone as string) || '',
    };

    if (useBiometrics) {
      await setBiometricsEnabled(true);
    }

    const success = await signUp(patientData);
    if (success) {
      // Navigate to Account Created screen
      router.push('/(auth)/account-created');
    }
  };

  const handleEnableBiometrics = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (hasHardware && isEnrolled) {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Authenticate to enable quick login',
          fallbackLabel: 'Use PIN',
        });

        if (result.success) {
          await finalizeRegistration(true);
        }
      } else {
        // Fallback if hardware not enrolled
        await finalizeRegistration(false);
      }
    } catch (e) {
      console.warn(e);
      await finalizeRegistration(false);
    }
  };

  const handleSkip = async () => {
    await finalizeRegistration(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* TopAppBar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path
              d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"
              fill={colors.onSurfaceVariant}
            />
          </Svg>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('biometric_title')}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <View style={styles.formHeader}>
            <View style={styles.iconContainer}>
              <Svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
                  fill={colors.primaryContainer}
                />
              </Svg>
            </View>
            <Text style={styles.title}>{t('biometric_title')}</Text>
            <Text style={styles.subtitle}>{t('biometric_sub')}</Text>
          </View>

          {/* Biometrics Graphic SVG */}
          <View style={styles.graphicContainer}>
            <Svg width="100" height="100" viewBox="0 0 24 24" fill="none">
              <Path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                fill={colors.primaryContainer}
                opacity="0.1"
              />
              <Path
                d="M12 17c.55 0 1-.45 1-1v-4c0-.55-.45-1-1-1s-1 .45-1 1v4c0 .55.45 1 1 1zm0-8c.55 0 1-.45 1-1V7c0-.55-.45-1-1-1s-1 .45-1 1v1c0 .55.45 1 1 1z"
                fill={colors.primaryContainer}
              />
            </Svg>
          </View>

          {/* Action buttons */}
          <View style={styles.actions}>
            <Button
              title={t('btn_enable_biometric')}
              onPress={handleEnableBiometrics}
              variant="primary"
            />
            <Button
              title={t('btn_skip_biometric')}
              onPress={handleSkip}
              variant="ghost"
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
  formHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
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
  graphicContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.xl,
  },
  actions: {
    width: '100%',
    gap: spacing.md,
  },
});
