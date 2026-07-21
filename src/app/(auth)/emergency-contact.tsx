import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { colors, typography, spacing, radii } from '../../theme';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import Svg, { Path } from 'react-native-svg';

export default function EmergencyContactScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLocalization();

  const [contactName, setContactName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleBack = () => {
    router.back();
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};

    if (!contactName.trim()) {
      tempErrors.name = 'Contact name is required';
    }
    if (!relationship.trim()) {
      tempErrors.relationship = 'Relationship is required';
    }
    if (!contactPhone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{9,10}$/.test(contactPhone.trim().replace(/^0/, ''))) {
      tempErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validate()) return;

    // Navigate to Consent & Privacy options screen
    router.push({
      pathname: '/(auth)/consent',
      params: {
        ...params,
        emergencyName: contactName,
        emergencyRelationship: relationship,
        emergencyPhone: contactPhone,
      },
    });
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
        <Text style={styles.headerTitle}>{t('emergency_contact_title')}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets>
        <View style={styles.card}>
          <View style={styles.formHeader}>
            <View style={styles.iconContainer}>
              <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                  fill={colors.critical}
                />
              </Svg>
            </View>
            <Text style={styles.title}>{t('emergency_contact_title')}</Text>
            <Text style={styles.subtitle}>{t('emergency_contact_sub')}</Text>
          </View>

          <View style={styles.form}>
            <Input
              label={t('label_contact_name')}
              value={contactName}
              onChangeText={setContactName}
              placeholder="e.g. David Nansubuga"
              error={errors.name}
              autoCapitalize="words"
            />

            <Input
              label={t('label_relationship')}
              value={relationship}
              onChangeText={setRelationship}
              placeholder="e.g. Spouse, Brother, Mother"
              error={errors.relationship}
              autoCapitalize="words"
            />

            <View style={styles.phoneInputGroup}>
              <View style={styles.countryCode}>
                <Text style={styles.countryText}>🇺🇬 +256</Text>
              </View>
              <View style={styles.phoneField}>
                <Input
                  label={t('label_contact_phone')}
                  value={contactPhone}
                  onChangeText={setContactPhone}
                  placeholder="7XX XXX XXX"
                  keyboardType="phone-pad"
                  error={errors.phone}
                  maxLength={10}
                />
              </View>
            </View>
          </View>

          <View style={styles.actions}>
            <Button title={t('btn_continue')} onPress={handleContinue} />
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
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.errorContainer,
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
  form: {
    marginBottom: spacing.xl,
  },
  phoneInputGroup: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  countryCode: {
    width: 90,
    height: 48,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  countryText: {
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  phoneField: {
    flex: 1,
  },
  actions: {
    width: '100%',
  },
});
