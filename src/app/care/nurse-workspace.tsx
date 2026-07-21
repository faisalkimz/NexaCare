import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface BedPatient {
  bed: string;
  patientName: string;
  age: number;
  condition: string;
  dripStatus: string;
  nextMeds: string;
  triage: 'stable' | 'watch' | 'critical';
}

const bedList: BedPatient[] = [
  { bed: 'Bed 3B-01', patientName: 'Amina Nansubuga', age: 34, condition: 'Post-Op Cardiology', dripStatus: 'Saline 0.9% (80 ml/hr)', nextMeds: 'Amlodipine 5mg @ 14:00', triage: 'stable' },
  { bed: 'Bed 3B-02', patientName: 'Kato Mukasa', age: 62, condition: 'Severe Pneumonia', dripStatus: 'Ceftriaxone IV (100 ml/hr)', nextMeds: 'Nebulizer @ 13:30', triage: 'watch' },
  { bed: 'Bed 3B-03', patientName: 'Sarah Kind', age: 68, condition: 'Hypertensive Crisis', dripStatus: 'Labetalol IV Drip', nextMeds: 'BP Check @ 13:15', triage: 'critical' },
  { bed: 'Bed 3B-04', patientName: 'David Ochieng', age: 45, condition: 'Fracture Reduction', dripStatus: 'Ringers Lactate', nextMeds: 'Paracetamol IV @ 15:00', triage: 'stable' },
];

export default function NurseWorkspaceScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<'all' | 'critical' | 'watch'>('all');

  const filtered = bedList.filter((b) => {
    if (activeFilter === 'critical') return b.triage === 'critical';
    if (activeFilter === 'watch') return b.triage === 'watch' || b.triage === 'critical';
    return true;
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Nurse Workspace</Text>
          <Text style={styles.headerSub}>Ward 3B — Inpatient Unit</Text>
        </View>
        <TouchableOpacity onPress={() => Alert.alert('Shift Handoff', 'Nurse shift report generated.')} style={styles.backBtn}>
          <MaterialIcons name="assignment-turned-in" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Unit Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNum}>4 / 4</Text>
            <Text style={styles.summaryLabel}>Beds Occupied</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNum, { color: colors.error }]}>1</Text>
            <Text style={styles.summaryLabel}>Critical Care</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNum, { color: colors.secondary }]}>2</Text>
            <Text style={styles.summaryLabel}>Discharge Today</Text>
          </View>
        </View>

        {/* Filter Pills */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterBtn, activeFilter === 'all' && styles.filterBtnActive]}
            onPress={() => setActiveFilter('all')}
          >
            <Text style={[styles.filterText, activeFilter === 'all' && styles.filterTextActive]}>All Beds</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterBtn, activeFilter === 'watch' && styles.filterBtnActive]}
            onPress={() => setActiveFilter('watch')}
          >
            <Text style={[styles.filterText, activeFilter === 'watch' && styles.filterTextActive]}>High Monitor</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterBtn, activeFilter === 'critical' && styles.filterBtnActive]}
            onPress={() => setActiveFilter('critical')}
          >
            <Text style={[styles.filterText, activeFilter === 'critical' && styles.filterTextActive]}>Critical Only</Text>
          </TouchableOpacity>
        </View>

        {/* Bed Cards */}
        {filtered.map((patient) => (
          <View key={patient.bed} style={styles.bedCard}>
            <View style={styles.bedHeader}>
              <Text style={styles.bedTitle}>{patient.bed}</Text>
              <View style={[
                styles.triagePill,
                patient.triage === 'critical' ? styles.triageCritical : patient.triage === 'watch' ? styles.triageWatch : styles.triageStable
              ]}>
                <Text style={[
                  styles.triageText,
                  patient.triage === 'critical' ? styles.textCritical : patient.triage === 'watch' ? styles.textWatch : styles.textStable
                ]}>
                  {patient.triage.toUpperCase()}
                </Text>
              </View>
            </View>

            <Text style={styles.patientName}>{patient.patientName}, {patient.age}y</Text>
            <Text style={styles.conditionText}>{patient.condition}</Text>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <MaterialIcons name="invert-colors" size={18} color={colors.primary} />
              <Text style={styles.infoText}>IV: {patient.dripStatus}</Text>
            </View>

            <View style={styles.infoRow}>
              <MaterialIcons name="schedule" size={18} color={colors.secondary} />
              <Text style={styles.infoText}>Meds: {patient.nextMeds}</Text>
            </View>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => router.push('/care/hospital-journey' as any)}
            >
              <Text style={styles.actionBtnText}>Log Vitals & Charting</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: {
    height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant,
  },
  backBtn: { padding: spacing.xs },
  headerTitleContainer: { alignItems: 'center' },
  headerTitle: { ...typography.titleLg, color: colors.onSurface },
  headerSub: { ...typography.labelSm, color: colors.onSurfaceVariant, fontSize: 11 },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  summaryCard: {
    flexDirection: 'row', backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md,
    borderWidth: 1, borderColor: colors.outlineVariant, alignItems: 'center', justifyContent: 'space-around', ...shadows.sm,
  },
  summaryItem: { alignItems: 'center' },
  summaryNum: { ...typography.headlineLgMobile, color: colors.onSurface, fontSize: 20 },
  summaryLabel: { ...typography.labelSm, color: colors.onSurfaceVariant, marginTop: 2 },
  summaryDivider: { width: 1, height: 32, backgroundColor: colors.outlineVariant },
  filterRow: { flexDirection: 'row', gap: spacing.xs },
  filterBtn: {
    flex: 1, height: 38, borderRadius: radii.full, borderWidth: 1, borderColor: colors.outlineVariant,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white,
  },
  filterBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText: { ...typography.labelSm, color: colors.onSurfaceVariant },
  filterTextActive: { color: colors.white, fontWeight: '700' },
  bedCard: {
    backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg,
    borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  bedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  bedTitle: { ...typography.labelSm, color: colors.outline, textTransform: 'uppercase', letterSpacing: 0.5 },
  triagePill: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.xs },
  triageCritical: { backgroundColor: 'rgba(186, 26, 26, 0.1)' },
  triageWatch: { backgroundColor: 'rgba(247, 144, 9, 0.1)' },
  triageStable: { backgroundColor: 'rgba(0, 107, 95, 0.1)' },
  triageText: { ...typography.labelSm, fontWeight: '700', fontSize: 10 },
  textCritical: { color: colors.error },
  textWatch: { color: colors.warning },
  textStable: { color: colors.secondary },
  patientName: { ...typography.titleLg, color: colors.onSurface, fontSize: 18 },
  conditionText: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 1 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.md },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xs },
  infoText: { ...typography.bodySm, color: colors.onSurface },
  actionBtn: {
    height: 40, backgroundColor: 'rgba(23, 92, 211, 0.08)', borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm,
  },
  actionBtnText: { ...typography.labelSm, color: colors.primary, fontWeight: '700' },
});
