import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { colors, typography, spacing, radii } from '../../theme';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import Svg, { Path } from 'react-native-svg';

export default function SignInScreen() {
  const router = useRouter();
  const { method: initialMethod } = useLocalSearchParams<{ method: 'phone' | 'email' | 'patient' }>();
  const { t } = useLocalization();

  const [activeTab, setActiveTab] = useState<'phone' | 'email' | 'patient'>(initialMethod || 'phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode] = useState('+256');
  const [emailAddress, setEmailAddress] = useState('');
  const [patientID, setPatientID] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleClose = () => {
    router.replace('/welcome');
  };

  const handleTabChange = (tab: 'phone' | 'email' | 'patient') => {
    setActiveTab(tab);
    setErrors({});
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};

    if (activeTab === 'phone') {
      if (!phoneNumber.trim()) {
        tempErrors.phone = 'Phone number is required';
      } else if (!/^[0-9]{9,10}$/.test(phoneNumber.trim().replace(/^0/, ''))) {
        tempErrors.phone = 'Please enter a valid 9 or 10 digit phone number';
      }
    } else if (activeTab === 'email') {
      if (!emailAddress.trim()) {
        tempErrors.email = 'Email address is required';
      } else if (!/\S+@\S+\.\S+/.test(emailAddress.trim())) {
        tempErrors.email = 'Please enter a valid email address';
      }
    } else if (activeTab === 'patient') {
      if (!patientID.trim()) {
        tempErrors.patient = 'Patient ID is required';
      } else if (!/^NX-\d+$/i.test(patientID.trim())) {
        tempErrors.patient = 'Format should be NX-XXXXXX (e.g., NX-204831)';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);

    // Simulate API call to send OTP
    setTimeout(async () => {
      setLoading(false);
      let targetValue = '';
      if (activeTab === 'phone') targetValue = `${countryCode}${phoneNumber.replace(/^0/, '')}`;
      else if (activeTab === 'email') targetValue = emailAddress;
      else targetValue = patientID;

      // Navigate to OTP screen
      router.push({
        pathname: '/(auth)/otp',
        params: { method: activeTab, target: targetValue },
      });
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* TopAppBar header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('appName')}</Text>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path
              d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"
              fill={colors.onSurfaceVariant}
            />
          </Svg>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets>
        {/* Form Box Card */}
        <View style={styles.card}>
          <View style={styles.formHeader}>
            <View style={styles.iconContainer}>
              <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                  fill={colors.primaryContainer}
                />
              </Svg>
            </View>
            <Text style={styles.title}>{t('appName')}</Text>
            <Text style={styles.subtitle}>
              {activeTab === 'phone'
                ? 'Enter your phone number to receive a secure confirmation code.'
                : activeTab === 'email'
                ? 'Enter your email address to receive a secure confirmation code.'
                : 'Enter your patient number to locate your clinical profile.'}
            </Text>
          </View>

          {/* Segmented Control Tabs */}
          <View style={styles.segmentedControl}>
            <TouchableOpacity
              onPress={() => handleTabChange('phone')}
              style={[styles.tab, activeTab === 'phone' && styles.activeTab]}>
              <Text style={[styles.tabText, activeTab === 'phone' && styles.activeTabText]}>Phone</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleTabChange('email')}
              style={[styles.tab, activeTab === 'email' && styles.activeTab]}>
              <Text style={[styles.tabText, activeTab === 'email' && styles.activeTabText]}>Email</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleTabChange('patient')}
              style={[styles.tab, activeTab === 'patient' && styles.activeTab]}>
              <Text style={[styles.tabText, activeTab === 'patient' && styles.activeTabText]}>Patient ID</Text>
            </TouchableOpacity>
          </View>

          {/* Inputs Section */}
          <View style={styles.inputContainer}>
            {activeTab === 'phone' && (
              <View style={styles.phoneInputGroup}>
                <View style={styles.countryCodeSelector}>
                  <Text style={styles.countryText}>🇺🇬 +256</Text>
                </View>
                <View style={styles.phoneInputField}>
                  <Input
                    label={t('label_phone')}
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    placeholder={t('placeholder_phone')}
                    keyboardType="phone-pad"
                    error={errors.phone}
                    maxLength={10}
                  />
                </View>
              </View>
            )}

            {activeTab === 'email' && (
              <Input
                label={t('label_email')}
                value={emailAddress}
                onChangeText={setEmailAddress}
                placeholder={t('placeholder_email')}
                keyboardType="email-address"
                error={errors.email}
              />
            )}

            {activeTab === 'patient' && (
              <Input
                label={t('label_patient_no')}
                value={patientID}
                onChangeText={setPatientID}
                placeholder={t('placeholder_patient_no')}
                error={errors.patient}
                autoCapitalize="characters"
              />
            )}
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <Button
              title={t('btn_continue')}
              onPress={handleSubmit}
              loading={loading}
            />

            <Button
              title={t('btn_help_reception')}
              onPress={() => {}}
              variant="secondary"
            />
          </View>
        </View>

        {/* Security Footer Details */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Your health data is encrypted and securely stored. By continuing, you agree to our Terms of Service.
          </Text>
          <View style={styles.securityBadge}>
            <Svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <Path
                d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
                fill={colors.secondary}
              />
            </Svg>
            <Text style={styles.securityText}>{t('security_label')}</Text>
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
    color: colors.primaryContainer,
    fontWeight: 'bold',
  },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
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
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.md,
    padding: 4,
    marginBottom: spacing.xl,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: radii.sm,
  },
  activeTab: {
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  tabText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  activeTabText: {
    color: colors.onSurface,
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: spacing.xl,
  },
  phoneInputGroup: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  countryCodeSelector: {
    width: 90,
    height: 48,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22, // Align with Input label offset
  },
  countryText: {
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  phoneInputField: {
    flex: 1,
  },
  actions: {
    gap: spacing.md,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.xxl,
    width: '100%',
    maxWidth: 560,
  },
  footerText: {
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    color: colors.outline,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  securityText: {
    ...typography.labelSm,
    color: colors.secondary,
  },
});
