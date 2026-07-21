import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { colors, typography, spacing, radii } from '../../theme';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import Svg, { Path } from 'react-native-svg';

export default function RegisterScreen() {
  const router = useRouter();
  const { t } = useLocalization();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other' | null>(null);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleBack = () => {
    router.back();
  };

  const handleGenderSelect = (val: 'male' | 'female' | 'other') => {
    setGender(val);
    if (errors.gender) {
      const newErrors = { ...errors };
      delete newErrors.gender;
      setErrors(newErrors);
    }
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};

    if (!firstName.trim()) {
      tempErrors.firstName = 'First name is required';
    }
    if (!lastName.trim()) {
      tempErrors.lastName = 'Last name is required';
    }
    if (!dob.trim()) {
      tempErrors.dob = 'Date of birth is required';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(dob.trim())) {
      tempErrors.dob = 'Use format YYYY-MM-DD (e.g. 1990-03-15)';
    }
    if (!gender) {
      tempErrors.gender = 'Please select your gender';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validate()) return;

    // Navigate to Emergency Contact details setup screen
    router.push({
      pathname: '/(auth)/emergency-contact',
      params: {
        firstName,
        lastName,
        dob,
        gender: gender || 'male',
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* TopAppBar with Back */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path
              d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"
              fill={colors.onSurfaceVariant}
            />
          </Svg>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('reg_title')}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets>
        <View style={styles.card}>
          <View style={styles.formHeader}>
            <Text style={styles.title}>{t('reg_title')}</Text>
            <Text style={styles.subtitle}>{t('reg_sub')}</Text>
          </View>

          {/* Form Fields */}
          <View style={styles.form}>
            <Input
              label={t('label_first_name')}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="e.g. Amina"
              error={errors.firstName}
              autoCapitalize="words"
            />

            <Input
              label={t('label_last_name')}
              value={lastName}
              onChangeText={setLastName}
              placeholder="e.g. Nansubuga"
              error={errors.lastName}
              autoCapitalize="words"
            />

            <Input
              label={t('label_dob')}
              value={dob}
              onChangeText={setDob}
              placeholder="YYYY-MM-DD (e.g. 1990-03-15)"
              error={errors.dob}
              keyboardType="numeric"
            />

            {/* Gender Selection */}
            <View style={styles.genderContainer}>
              <Text style={styles.genderLabel}>{t('label_gender')}</Text>
              <View style={styles.genderRow}>
                <TouchableOpacity
                  onPress={() => handleGenderSelect('male')}
                  style={[styles.genderBtn, gender === 'male' && styles.genderBtnActive]}
                >
                  <Text style={[styles.genderBtnText, gender === 'male' && styles.genderBtnTextActive]}>
                    {t('gender_male')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleGenderSelect('female')}
                  style={[styles.genderBtn, gender === 'female' && styles.genderBtnActive]}
                >
                  <Text style={[styles.genderBtnText, gender === 'female' && styles.genderBtnTextActive]}>
                    {t('gender_female')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleGenderSelect('other')}
                  style={[styles.genderBtn, gender === 'other' && styles.genderBtnActive]}
                >
                  <Text style={[styles.genderBtnText, gender === 'other' && styles.genderBtnTextActive]}>
                    {t('gender_other')}
                  </Text>
                </TouchableOpacity>
              </View>
              {errors.gender && <Text style={styles.errorText}>{errors.gender}</Text>}
            </View>
          </View>

          {/* Actions */}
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
  },
  form: {
    marginBottom: spacing.xl,
  },
  genderContainer: {
    marginBottom: spacing.md,
  },
  genderLabel: {
    ...typography.labelMd,
    color: colors.onSurface,
    marginBottom: spacing.sm,
  },
  genderRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  genderBtn: {
    flex: 1,
    minHeight: 44,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  genderBtnActive: {
    backgroundColor: colors.primaryFixed,
    borderColor: colors.primaryContainer,
  },
  genderBtnText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  genderBtnTextActive: {
    color: colors.primaryContainer,
    fontWeight: 'bold',
  },
  errorText: {
    ...typography.labelSm,
    color: colors.error,
    marginTop: spacing.xs,
  },
  actions: {
    width: '100%',
  },
});
