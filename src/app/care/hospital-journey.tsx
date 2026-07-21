import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const journeyStages = [
  { id: '1', title: 'Arrival & QR Check-In', subtitle: 'Main Entrance Desk', status: 'completed', time: '10:15 AM' },
  { id: '2', title: 'Vital Signs & Triage', subtitle: 'Nurse Station 2B', status: 'completed', time: '10:22 AM' },
  { id: '3', title: 'Physician Consultation', subtitle: 'Dr. Okello • Room 204', status: 'current', time: '10:30 AM' },
  { id: '4', title: 'Lab Sample Collection', subtitle: 'Diagnostic Room 112', status: 'upcoming', time: 'Est. 11:15 AM' },
  { id: '5', title: 'Pharmacy Rx Pickup', subtitle: 'Central Dispensing Desk', status: 'upcoming', time: 'Est. 11:45 AM' },
  { id: '6', title: 'Checkout & Follow-up', subtitle: 'Billing & Departure', status: 'upcoming', time: 'Est. 12:15 PM' },
];

export default function HospitalJourneyTrackerScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Live Clinic Journey</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Journey Card Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroHeader}>
            <View>
              <Text style={styles.patientName}>Amina Nansubuga</Text>
              <Text style={styles.visitType}>Cardiology Follow-Up Visit</Text>
            </View>
            <View style={styles.stageBadge}>
              <View style={styles.pulseDot} />
              <Text style={styles.stageBadgeText}>In Consult</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaLabel}>Queue Number</Text>
              <Text style={styles.metaValue}># 4</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Est. Total Time</Text>
              <Text style={[styles.metaValue, { color: colors.primary }]}>~45 min left</Text>
            </View>
          </View>
        </View>

        {/* Step-by-Step Vertical Journey */}
        <Text style={styles.sectionHeader}>VISIT PROGRESS</Text>
        <View style={styles.card}>
          {journeyStages.map((stage, idx) => {
            const isCompleted = stage.status === 'completed';
            const isCurrent = stage.status === 'current';
            return (
              <View key={stage.id} style={styles.stageRow}>
                <View style={styles.stageIndicatorCol}>
                  <View
                    style={[
                      styles.stageCircle,
                      isCompleted && styles.stageCircleCompleted,
                      isCurrent && styles.stageCircleCurrent,
                    ]}
                  >
                    {isCompleted && <MaterialIcons name="check" size={14} color={colors.white} />}
                    {isCurrent && <View style={styles.currentInnerDot} />}
                  </View>
                  {idx < journeyStages.length - 1 && (
                    <View style={[styles.stageLine, isCompleted && styles.stageLineCompleted]} />
                  )}
                </View>

                <View style={styles.stageContentCol}>
                  <View style={styles.stageTitleRow}>
                    <Text style={[
                      styles.stageTitle,
                      isCurrent && styles.stageTitleCurrent,
                      !isCompleted && !isCurrent && styles.stageTitleUpcoming,
                    ]}>
                      {stage.title}
                    </Text>
                    <Text style={styles.stageTime}>{stage.time}</Text>
                  </View>
                  <Text style={styles.stageSubtitle}>{stage.subtitle}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Navigation Quick Link */}
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push('/care/navigation' as any)}>
          <MaterialIcons name="directions" size={20} color={colors.primary} />
          <Text style={styles.navBtnText}>Open Clinic Indoor Navigation</Text>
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
  heroCard: { backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, ...shadows.md },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  patientName: { ...typography.headlineLgMobile, color: colors.white, fontSize: 20 },
  visitType: { ...typography.bodySm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  stageBadge: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs, borderRadius: radii.full },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.secondary },
  stageBadgeText: { ...typography.labelSm, color: colors.white, fontWeight: '700' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginVertical: spacing.md },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metaLabel: { ...typography.labelSm, color: 'rgba(255,255,255,0.7)' },
  metaValue: { ...typography.titleLg, color: colors.white, fontWeight: '700', marginTop: 2 },
  sectionHeader: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  stageRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  stageIndicatorCol: { alignItems: 'center', width: 24 },
  stageCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.surfaceContainerHigh, alignItems: 'center', justifyContent: 'center' },
  stageCircleCompleted: { backgroundColor: colors.secondary },
  stageCircleCurrent: { backgroundColor: colors.primary, borderWidth: 3, borderColor: 'rgba(23, 92, 211, 0.2)' },
  currentInnerDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.white },
  stageLine: { width: 2, flex: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: 4 },
  stageLineCompleted: { backgroundColor: colors.secondary },
  stageContentCol: { flex: 1 },
  stageTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stageTitle: { ...typography.labelMd, color: colors.onSurface },
  stageTitleCurrent: { color: colors.primary, fontWeight: '700' },
  stageTitleUpcoming: { color: colors.outline },
  stageTime: { ...typography.labelSm, color: colors.outline },
  stageSubtitle: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  navBtn: { height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white },
  navBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
});
