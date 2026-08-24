import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useLocalization } from '../hooks/useLocalization';
import { useAppTheme } from '../hooks/useAppTheme';
import { typography, spacing } from '../theme';
import { Button } from '../components/ui/Button';
import Svg, { Path } from 'react-native-svg';

export default function WelcomeScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const { colors } = useAppTheme();

  const handleSignIn = (method: 'phone' | 'email' | 'patient') => {
    router.push({
      pathname: '/(auth)/signin',
      params: { method },
    });
  };

  const handleRegister = () => {
    router.push('/(auth)/register');
  };

  const handleCaregiver = () => {
    router.push({
      pathname: '/(auth)/signin',
      params: { method: 'patient', role: 'caregiver' },
    });
  };

  const handleConnectRecord = () => {
    router.push('/(auth)/connect-record');
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Branding header */}
        <View style={styles.header}>
          <Text style={[styles.brandText, { color: colors.primaryContainer }]}>{t('appName')}</Text>
        </View>

        {/* Content Body */}
        <View style={styles.body}>
          {/* Welcome Message */}
          <Text style={[styles.title, { color: colors.onSurface }]}>{t('welcome_message')}</Text>
          <Text style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>{t('welcome_sub')}</Text>

          {/* Primary Actions (Sign In Buttons) */}
          <View style={styles.buttonStack}>
            <Button
              title={t('btn_sign_phone')}
              onPress={() => handleSignIn('phone')}
              variant="primary"
              icon={
                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm5-4H7V6h10v10z"
                    fill="white"
                  />
                </Svg>
              }
            />

            <Button
              title={t('btn_sign_email')}
              onPress={() => handleSignIn('email')}
              variant="secondary"
              icon={
                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
                    fill={colors.onSurface}
                  />
                </Svg>
              }
            />

            <Button
              title={t('btn_sign_patient')}
              onPress={() => handleSignIn('patient')}
              variant="secondary"
              icon={
                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 12H6v-1.5c0-2.5 5-3.5 6-3.5s6 1 6 3.5V18z"
                    fill={colors.onSurface}
                  />
                </Svg>
              }
            />
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={[styles.dividerLine, { backgroundColor: colors.outlineVariant }]} />
            <Text style={[styles.dividerText, { color: colors.outline }]}>{t('divider_or')}</Text>
            <View style={[styles.dividerLine, { backgroundColor: colors.outlineVariant }]} />
          </View>

          {/* Secondary Actions */}
          <View style={styles.secondaryContainer}>
            <Button
              title={t('btn_create_account')}
              onPress={handleRegister}
              variant="outline"
            />

            {/* Caregiver and existing record links */}
            <View style={styles.linksContainer}>
              <TouchableOpacity onPress={handleCaregiver} style={styles.linkTouch}>
                <View style={styles.linkContent}>
                  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"
                      fill={colors.primaryContainer}
                    />
                  </Svg>
                  <Text style={[styles.linkText, { color: colors.primaryContainer }]}>{t('link_caregiver')}</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleConnectRecord} style={styles.linkTouch}>
                <View style={styles.linkContent}>
                  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"
                      fill={colors.onSurfaceVariant}
                    />
                  </Svg>
                  <Text style={[styles.linkText, { color: colors.onSurfaceVariant }]}>
                    {t('link_existing_record')}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Legal/Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.outline }]}>{t('legal_footer')}</Text>
          <View style={styles.securityBadge}>
            <Svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <Path
                d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
                fill={colors.secondary}
              />
            </Svg>
            <Text style={[styles.securityText, { color: colors.secondary }]}>{t('security_label')}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginTop: spacing.md,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  brandText: {
    ...typography.headlineMd,
    fontWeight: 'bold',
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    marginVertical: spacing.xl,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  title: {
    ...typography.headlineLgMobile,
    textAlign: 'center',
    marginBottom: spacing.md,
    lineHeight: 32,
  },
  subtitle: {
    ...typography.bodyMd,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: spacing.xxl,
  },
  buttonStack: {
    gap: spacing.md,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    opacity: 0.5,
  },
  dividerText: {
    ...typography.labelSm,
    paddingHorizontal: spacing.md,
  },
  secondaryContainer: {
    gap: spacing.xl,
  },
  linksContainer: {
    alignItems: 'center',
    gap: spacing.md,
  },
  linkTouch: {
    paddingVertical: spacing.xs,
  },
  linkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  linkText: {
    ...typography.labelMd,
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: spacing.lg,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  footerText: {
    fontSize: 10,
    lineHeight: 14,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  securityText: {
    ...typography.labelSm,
  },
});
