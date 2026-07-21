import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const medication = {
  name: 'Amlodipine Besylate',
  dosage: '5mg',
  form: 'Oral Tablet',
  prescribedBy: 'Dr. Daniel Okello',
  startDate: 'June 10, 2026',
  refillsRemaining: 2,
  instructions: 'Take 1 tablet by mouth once daily in the morning with water.',
  purpose: 'Calcium channel blocker used to treat hypertension (high blood pressure) and prevent angina.',
  sideEffects: ['Dizziness', 'Swelling in ankles/feet', 'Flushing', 'Fatigue'],
  precautions: 'Avoid grapefruit products while taking this medication. Inform doctor if severe dizziness occurs.',
};

export default function MedicationDetailsScreen() {
  const router = useRouter();

  const handleRefill = () => {
    router.push('/pharmacy/refill-request' as any);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medication Details</Text>
        <TouchableOpacity onPress={handleRefill} style={styles.backBtn}>
          <MaterialIcons name="autorenew" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Pill Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.pillIconBg}>
            <MaterialIcons name="medication" size={32} color={colors.white} />
          </View>
          <Text style={styles.medName}>{medication.name}</Text>
          <Text style={styles.medDose}>{medication.dosage} • {medication.form}</Text>

          <View style={styles.badgeRow}>
            <View style={styles.activePill}>
              <Text style={styles.activePillText}>Active Prescription</Text>
            </View>
            <View style={styles.refillPill}>
              <Text style={styles.refillPillText}>{medication.refillsRemaining} Refills Left</Text>
            </View>
          </View>
        </View>

        {/* Dosage Instructions */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>DOSAGE & DIRECTIONS</Text>
          <View style={styles.instructionBox}>
            <MaterialIcons name="schedule" size={22} color={colors.primary} />
            <Text style={styles.instructionText}>{medication.instructions}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Prescribed By</Text>
            <Text style={styles.metaValue}>{medication.prescribedBy}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Start Date</Text>
            <Text style={styles.metaValue}>{medication.startDate}</Text>
          </View>
        </View>

        {/* Purpose */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>PURPOSE & USE</Text>
          <Text style={styles.bodyText}>{medication.purpose}</Text>
        </View>

        {/* Side Effects */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>COMMON SIDE EFFECTS</Text>
          <View style={styles.sideEffectsGrid}>
            {medication.sideEffects.map((effect, idx) => (
              <View key={idx} style={styles.effectTag}>
                <MaterialIcons name="info-outline" size={14} color={colors.tertiary} />
                <Text style={styles.effectText}>{effect}</Text>
              </View>
            ))}
          </View>
          <View style={styles.divider} />
          <Text style={styles.warningText}>{medication.precautions}</Text>
        </View>

        {/* Actions */}
        <TouchableOpacity style={styles.refillBtn} onPress={handleRefill}>
          <MaterialIcons name="autorenew" size={20} color={colors.white} />
          <Text style={styles.refillBtnText}>Request Rx Refill</Text>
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
  heroCard: {
    backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, alignItems: 'center',
    borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  pillIconBg: {
    width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primaryContainer,
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md,
  },
  medName: { ...typography.headlineLgMobile, color: colors.onSurface, textAlign: 'center' },
  medDose: { ...typography.bodyMd, color: colors.onSurfaceVariant, marginTop: 2 },
  badgeRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  activePill: { backgroundColor: 'rgba(0, 107, 95, 0.08)', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.full },
  activePillText: { ...typography.labelSm, color: colors.secondary, fontWeight: '700' },
  refillPill: { backgroundColor: 'rgba(23, 92, 211, 0.08)', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.full },
  refillPillText: { ...typography.labelSm, color: colors.primary, fontWeight: '700' },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  sectionHeader: { ...typography.labelSm, color: colors.outline, textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.md },
  instructionBox: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.surfaceContainerLow,
    padding: spacing.md, borderRadius: radii.md, marginBottom: spacing.xs,
  },
  instructionText: { ...typography.labelMd, color: colors.onSurface, flex: 1, lineHeight: 22 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.sm },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xxs },
  metaLabel: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  metaValue: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  bodyText: { ...typography.bodyMd, color: colors.onSurface, lineHeight: 22 },
  sideEffectsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  effectTag: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radii.full,
  },
  effectText: { ...typography.labelSm, color: colors.onSurface },
  warningText: { ...typography.bodySm, color: colors.error, fontStyle: 'italic', lineHeight: 20 },
  refillBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.sm,
  },
  refillBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
