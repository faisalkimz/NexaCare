import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Switch, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { colors, typography, spacing, radii } from '../../theme';
import { Button } from '../../components/ui/Button';
import Svg, { Path } from 'react-native-svg';

export default function ConsentScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLocalization();

  const [shareRecords, setShareRecords] = useState(true);
  const [shareResearch, setShareResearch] = useState(false);
  const [marketingNotifications, setMarketingNotifications] = useState(false);

  const handleBack = () => {
    router.back();
  };

  const handleAgree = () => {
    // Navigate to biometric security setup screen
    router.push({
      pathname: '/(auth)/biometrics',
      params: {
        ...params,
        shareRecords: String(shareRecords),
        shareResearch: String(shareResearch),
        marketingNotifications: String(marketingNotifications),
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
        <Text style={styles.headerTitle}>{t('consent_title')}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <View style={styles.formHeader}>
            <View style={styles.iconContainer}>
              <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                  fill={colors.secondary}
                />
              </Svg>
            </View>
            <Text style={styles.title}>{t('consent_title')}</Text>
            <Text style={styles.subtitle}>{t('consent_sub')}</Text>
          </View>

          {/* Consent Body text */}
          <View style={styles.consentBox}>
            <Text style={styles.consentBodyText}>{t('consent_body')}</Text>
          </View>

          {/* Toggle Switches list */}
          <View style={styles.switchContainer}>
            <View style={styles.switchRow}>
              <View style={styles.switchLabelArea}>
                <Text style={styles.switchTitle}>Access Care Circle</Text>
                <Text style={styles.switchDescription}>Allow your doctors & nurses to coordinate care plans.</Text>
              </View>
              <Switch
                value={shareRecords}
                onValueChange={setShareRecords}
                trackColor={{ false: colors.outlineVariant, true: colors.primaryFixedDim }}
                thumbColor={shareRecords ? colors.primaryContainer : colors.outline}
              />
            </View>

            <View style={styles.switchRow}>
              <View style={styles.switchLabelArea}>
                <Text style={styles.switchTitle}>Clinical Research Contribution</Text>
                <Text style={styles.switchDescription}>Contribute anonymous metrics to advance medical research.</Text>
              </View>
              <Switch
                value={shareResearch}
                onValueChange={setShareResearch}
                trackColor={{ false: colors.outlineVariant, true: colors.primaryFixedDim }}
                thumbColor={shareResearch ? colors.primaryContainer : colors.outline}
              />
            </View>

            <View style={styles.switchRow}>
              <View style={styles.switchLabelArea}>
                <Text style={styles.switchTitle}>Care Advisories & Updates</Text>
                <Text style={styles.switchDescription}>Receive relevant medical advice and center status alerts.</Text>
              </View>
              <Switch
                value={marketingNotifications}
                onValueChange={setMarketingNotifications}
                trackColor={{ false: colors.outlineVariant, true: colors.primaryFixedDim }}
                thumbColor={marketingNotifications ? colors.primaryContainer : colors.outline}
              />
            </View>
          </View>

          {/* Action */}
          <View style={styles.actions}>
            <Button title={t('btn_agree_consent')} onPress={handleAgree} />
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
    backgroundColor: colors.secondaryContainer,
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
  consentBox: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.lg,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  consentBodyText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
  },
  switchContainer: {
    marginBottom: spacing.xl,
    gap: spacing.lg,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  switchLabelArea: {
    flex: 1,
  },
  switchTitle: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  switchDescription: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 2,
  },
  actions: {
    width: '100%',
  },
});
