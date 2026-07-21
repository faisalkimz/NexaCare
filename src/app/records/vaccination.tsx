import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const vaxList = [
  { name: 'Yellow Fever Vaccine', date: 'Aug 05, 2023', issuer: 'Ministry of Health Uganda', validUntil: 'Lifetime', status: 'Valid' },
  { name: 'COVID-19 Booster (Pfizer-BioNTech)', date: 'Nov 10, 2025', issuer: 'NexaCare Main Campus', validUntil: 'Dec 2026', status: 'Valid' },
  { name: 'Influenza Annual Vaccine', date: 'May 14, 2026', issuer: 'Kampala Central Clinic', validUntil: 'May 2027', status: 'Valid' },
  { name: 'Tetanus Toxoid (TT)', date: 'Mar 12, 2022', issuer: 'Mulago Hospital', validUntil: 'Mar 2032', status: 'Valid' },
];

export default function VaccinationRecordsScreen() {
  const router = useRouter();

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'NexaCare International Vaccination Passport\nHolder: Amina Nansubuga (NX-204831)\nStatus: Verified Complete',
      });
    } catch {
      Alert.alert('Share Certificate', 'Certificate generated.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vaccination Passport</Text>
        <TouchableOpacity onPress={handleShare} style={styles.backBtn}>
          <MaterialIcons name="share" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Certificate Hero Badge */}
        <View style={styles.certCard}>
          <View style={styles.certHeader}>
            <MaterialIcons name="verified-user" size={28} color={colors.secondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.certBadge}>WHO COMPLIANT PASSPORT</Text>
              <Text style={styles.certName}>Amina Nansubuga</Text>
            </View>
          </View>
          <View style={styles.dividerLight} />
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaLabel}>Passport ID</Text>
              <Text style={styles.metaVal}>VAX-2026-NX84</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Status</Text>
              <Text style={[styles.metaVal, { color: colors.secondary }]}>Fully Verified</Text>
            </View>
          </View>
        </View>

        {/* Immunization History */}
        <Text style={styles.sectionTitle}>IMMUNIZATION RECORDS</Text>
        <View style={styles.card}>
          {vaxList.map((vax, idx) => (
            <View key={vax.name}>
              <View style={styles.vaxRow}>
                <View style={styles.vaxIconBg}>
                  <MaterialIcons name="vaccines" size={20} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.vaxTitle}>{vax.name}</Text>
                  <Text style={styles.vaxSub}>Date: {vax.date} • {vax.issuer}</Text>
                </View>
                <View style={styles.validPill}>
                  <Text style={styles.validText}>{vax.status}</Text>
                </View>
              </View>
              {idx < vaxList.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Download Action */}
        <TouchableOpacity style={styles.downloadBtn} onPress={handleShare}>
          <MaterialIcons name="file-download" size={20} color={colors.primary} />
          <Text style={styles.downloadBtnText}>Export Official Vaccine Certificate (PDF)</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: {
    height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant,
  },
  backBtn: { padding: spacing.xs },
  headerTitle: { ...typography.titleLg, color: colors.onSurface },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  certCard: { backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, ...shadows.md },
  certHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  certBadge: { ...typography.labelSm, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: 1 },
  certName: { ...typography.headlineLgMobile, color: colors.white, fontSize: 20 },
  dividerLight: { height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginVertical: spacing.md },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metaLabel: { ...typography.labelSm, color: 'rgba(255,255,255,0.7)' },
  metaVal: { ...typography.labelMd, color: colors.white, fontWeight: '700', marginTop: 2 },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  vaxRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  vaxIconBg: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(23, 92, 211, 0.08)', alignItems: 'center', justifyContent: 'center' },
  vaxTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  vaxSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  validPill: { backgroundColor: 'rgba(0, 107, 95, 0.08)', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.full },
  validText: { ...typography.labelSm, color: colors.secondary, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.sm },
  downloadBtn: {
    height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primary,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white,
  },
  downloadBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
});
