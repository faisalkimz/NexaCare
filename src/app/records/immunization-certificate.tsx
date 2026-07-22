import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Svg, { Rect, Path } from 'react-native-svg';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function ImmunizationCertificateScreen() {
  const router = useRouter();

  const [vaccines] = useState([
    { name: 'Yellow Fever International', date: 'March 14, 2024', batch: 'YF-8839-UG', status: 'Valid (Lifetime)' },
    { name: 'COVID-19 Pfizer Bivalent', date: 'Nov 02, 2023', batch: 'PZ-3902-BN', status: 'Up to Date' },
    { name: 'Hepatitis B Booster', date: 'Jan 15, 2022', batch: 'HEP-9920-X', status: 'Valid' },
  ]);

  const handleExportWallet = () => {
    Alert.alert('Add to Apple Wallet / Google Pay', 'Exporting digital WHO Smart Health QR Certificate to mobile wallet...');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vaccine Passport & QR</Text>
        <TouchableOpacity onPress={handleExportWallet} style={styles.backBtn}>
          <Ionicons name="wallet-outline" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Certificate Card with QR */}
        <View style={styles.certCard}>
          <View style={styles.certHeader}>
            <Ionicons name="shield-checkmark-sharp" size={28} color={colors.white} />
            <View style={{ flex: 1 }}>
              <Text style={styles.certTitle}>WHO Smart Health Certificate</Text>
              <Text style={styles.certSub}>Verified Ministry of Health Uganda</Text>
            </View>
          </View>

          {/* Simulated QR Code */}
          <View style={styles.qrContainer}>
            <Svg width="160" height="160" viewBox="0 0 100 100">
              <Rect x="0" y="0" width="100" height="100" fill="#ffffff" />
              {/* QR outer corners */}
              <Rect x="10" y="10" width="25" height="25" fill="#000000" />
              <Rect x="15" y="15" width="15" height="15" fill="#ffffff" />
              <Rect x="18" y="18" width="9" height="9" fill="#000000" />

              <Rect x="65" y="10" width="25" height="25" fill="#000000" />
              <Rect x="70" y="15" width="15" height="15" fill="#ffffff" />
              <Rect x="73" y="18" width="9" height="9" fill="#000000" />

              <Rect x="10" y="65" width="25" height="25" fill="#000000" />
              <Rect x="15" y="70" width="15" height="15" fill="#ffffff" />
              <Rect x="18" y="73" width="9" height="9" fill="#000000" />

              {/* Data matrix lines */}
              <Path d="M45,10 H55 V25 H45 Z M40,40 H60 V60 H40 Z M65,65 H85 V85 H65 Z" fill="#000000" />
            </Svg>
            <Text style={styles.qrCodeText}>ID: UG-VACC-2026-883910</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Vaccination History</Text>
        {vaccines.map((v, i) => (
          <View key={i} style={styles.vaxCard}>
            <View style={styles.vaxRow}>
              <Text style={styles.vaxName}>{v.name}</Text>
              <View style={styles.validPill}>
                <Text style={styles.validText}>{v.status}</Text>
              </View>
            </View>
            <Text style={styles.vaxMeta}>Administered: {v.date} • Batch: {v.batch}</Text>
          </View>
        ))}

        <TouchableOpacity style={styles.walletBtn} onPress={handleExportWallet}>
          <Ionicons name="add-circle" size={22} color={colors.white} />
          <Text style={styles.walletBtnText}>Add to Apple Wallet / Google Pay</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  certCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  certHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    width: '100%',
    marginBottom: spacing.lg,
  },
  certTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
  },
  certSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  qrContainer: {
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: radii.md,
    alignItems: 'center',
    gap: spacing.xs,
  },
  qrCodeText: {
    ...typography.labelSm,
    fontWeight: '700',
    color: colors.onSurface,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  vaxCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xxs,
  },
  vaxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vaxName: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
    flex: 1,
  },
  validPill: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  validText: {
    ...typography.labelSm,
    color: colors.success,
    fontWeight: '700',
  },
  vaxMeta: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  walletBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  walletBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
