import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function ClinicalTrialsScreen() {
  const router = useRouter();

  const [trials] = useState([
    {
      id: 'NCT-049182',
      title: 'Phase III Trial: mRNA Therapeutic Vaccine for Type 2 Diabetes Management',
      sponsor: 'Mulago National Referral & WHO Africa',
      phase: 'Phase III Clinical Trial',
      eligibility: 'Adults 25-60 with HbA1c > 7.5%',
      location: 'Kampala Research Hospital',
      status: 'Actively Recruiting',
      statusColor: colors.success,
    },
    {
      id: 'NCT-038291',
      title: 'Novel SGLT2 Inhibitor Study for Hypertension & Cardioprotection',
      sponsor: 'Novartis Global Research',
      phase: 'Phase II Study',
      eligibility: 'Patients with Mild-to-Moderate BP elevation',
      location: 'NexaCare Medical Center',
      status: 'Recruiting',
      statusColor: colors.success,
    },
  ]);

  const handleApplyTrial = (title: string) => {
    Alert.alert('Prescreening Application Sent', `Submitted initial medical screening for "${title}". A clinical coordinator will contact you.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Clinical Trials & Research</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <FontAwesome5 name="microscope" size={28} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>Advanced Medical Studies</Text>
            <Text style={styles.bannerSub}>Gain early access to innovative therapies, groundbreaking experimental treatments, and cutting-edge care.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Matching Clinical Trials ({trials.length})</Text>

        {trials.map((t) => (
          <View key={t.id} style={styles.trialCard}>
            <View style={styles.trialHeader}>
              <Text style={styles.trialId}>{t.id}</Text>
              <View style={[styles.statusPill, { backgroundColor: `${t.statusColor}15` }]}>
                <Text style={[styles.statusText, { color: t.statusColor }]}>{t.status}</Text>
              </View>
            </View>

            <Text style={styles.trialTitle}>{t.title}</Text>
            <Text style={styles.sponsorText}>Sponsor: {t.sponsor}</Text>

            <View style={styles.metaBox}>
              <View style={styles.metaRow}>
                <Ionicons name="flask" size={16} color={colors.primaryContainer} />
                <Text style={styles.metaText}>{t.phase}</Text>
              </View>
              <View style={styles.metaRow}>
                <Ionicons name="location" size={16} color={colors.secondary} />
                <Text style={styles.metaText}>{t.location}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.applyBtn} onPress={() => handleApplyTrial(t.title)}>
              <Text style={styles.applyBtnText}>Apply for Prescreening</Text>
            </TouchableOpacity>
          </View>
        ))}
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
  bannerCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  bannerMeta: {
    flex: 1,
  },
  bannerTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  bannerSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  trialCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xs,
  },
  trialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trialId: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.primaryContainer,
  },
  statusPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  statusText: {
    ...typography.labelSm,
    fontWeight: '700',
  },
  trialTitle: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
    marginVertical: 4,
  },
  sponsorText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  metaBox: {
    backgroundColor: colors.surfaceContainer,
    borderRadius: radii.sm,
    padding: spacing.sm,
    gap: spacing.xs,
    marginVertical: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaText: {
    ...typography.bodySm,
    color: colors.onSurface,
    fontWeight: '600',
  },
  applyBtn: {
    height: 44,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  applyBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
