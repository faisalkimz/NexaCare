import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function OrganDonorCardScreen() {
  const router = useRouter();
  const [isDonorRegistered, setIsDonorRegistered] = useState(true);
  const [allowEmergencyAccess, setAllowEmergencyAccess] = useState(true);

  const [donations] = useState([
    { name: 'Kidneys', consented: true },
    { name: 'Corneal / Eye Tissue', consented: true },
    { name: 'Heart & Valves', consented: true },
    { name: 'Liver & Pancreas', consented: true },
    { name: 'Skin & Bone Tissue', consented: false },
  ]);

  const handleUpdateConsent = () => {
    Alert.alert('Registry Updated', 'Your official Organ & Tissue Donor registry preferences have been saved to the National Health Registry.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Digital Donor Registry Card</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Digital Donor Pass Card */}
        <View style={styles.donorCard}>
          <View style={styles.donorHeader}>
            <FontAwesome5 name="hand-holding-heart" size={32} color={colors.white} />
            <View>
              <Text style={styles.donorBadge}>OFFICIAL ORGAN DONOR</Text>
              <Text style={styles.donorId}>REG: UG-DONOR-88291</Text>
            </View>
          </View>

          <Text style={styles.donorName}>MALIK SSENTONGO</Text>
          <Text style={styles.donorBlood}>Blood Type: O Positive (O+)</Text>

          <View style={styles.donorFooter}>
            <Text style={styles.footerNote}>Verified by National Organ Transplant Council</Text>
          </View>
        </View>

        {/* Access Settings Card */}
        <View style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>Emergency Access Settings</Text>

          <View style={styles.switchRow}>
            <View style={styles.switchMeta}>
              <Text style={styles.switchTitle}>Emergency Paramedic Access</Text>
              <Text style={styles.switchSub}>Allow ER first responders to scan QR for donor status.</Text>
            </View>
            <Switch
              value={allowEmergencyAccess}
              onValueChange={setAllowEmergencyAccess}
              trackColor={{ true: colors.primaryContainer }}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Specific Tissue Consent</Text>
        <View style={styles.consentList}>
          {donations.map((d, i) => (
            <View key={i} style={styles.consentRow}>
              <Text style={styles.consentName}>{d.name}</Text>
              <Ionicons
                name={d.consented ? 'checkmark-circle' : 'close-circle'}
                size={22}
                color={d.consented ? colors.success : colors.outline}
              />
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleUpdateConsent}>
          <Text style={styles.saveBtnText}>Save Registry Preferences</Text>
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
  donorCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    ...shadows.sm,
    gap: spacing.sm,
  },
  donorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  donorBadge: {
    ...typography.labelSm,
    color: colors.white,
    fontWeight: '800',
    letterSpacing: 1,
  },
  donorId: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  donorName: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.white,
    marginTop: spacing.xs,
  },
  donorBlood: {
    ...typography.bodyLg,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  donorFooter: {
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  footerNote: {
    ...typography.labelSm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  settingsCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchMeta: {
    flex: 1,
    paddingRight: spacing.md,
  },
  switchTitle: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  switchSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  consentList: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    overflow: 'hidden',
  },
  consentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  consentName: {
    ...typography.bodyMd,
    fontWeight: '600',
    color: colors.onSurface,
  },
  saveBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  saveBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
