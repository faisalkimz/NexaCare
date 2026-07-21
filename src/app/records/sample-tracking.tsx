import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const trackingSteps = [
  { title: 'Sample Collected', desc: 'Blood draw at Kampala Central Clinic', time: '08:30 AM', done: true },
  { title: 'In Transit', desc: 'Dispatched to Central Reference Lab via courier', time: '09:15 AM', done: true },
  { title: 'Received & Barcoded', desc: 'Central Lab Accessioning Desk #3', time: '10:05 AM', done: true },
  { title: 'Analysis in Progress', desc: 'Hematology Analyzer System #B-4', time: '10:40 AM', done: true, current: true },
  { title: 'Pathologist Review', desc: 'Review by Dr. Grace Namatovu', time: 'Est. 12:30 PM', done: false },
  { title: 'Results Published', desc: 'Available in NexaCare App', time: 'Est. 01:00 PM', done: false },
];

export default function SampleTrackingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sample Tracking</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Sample Overview Card */}
        <View style={styles.card}>
          <View style={styles.sampleHeader}>
            <View>
              <Text style={styles.sampleId}>LAB-9482-NX</Text>
              <Text style={styles.sampleName}>Full Blood Count & Lipid Profile</Text>
            </View>
            <View style={styles.liveBadge}>
              <View style={styles.pulseDot} />
              <Text style={styles.liveBadgeText}>Processing</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaLabel}>Patient</Text>
              <Text style={styles.metaValue}>Amina Nansubuga</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Est. Completion</Text>
              <Text style={[styles.metaValue, { color: colors.primary }]}>Today, 1:00 PM</Text>
            </View>
          </View>
        </View>

        {/* Live Stepper */}
        <Text style={styles.sectionTitle}>Lab Journey Timeline</Text>
        <View style={styles.card}>
          {trackingSteps.map((step, idx) => (
            <View key={idx} style={styles.stepRow}>
              <View style={styles.stepIndicatorCol}>
                <View
                  style={[
                    styles.stepCircle,
                    step.done && styles.stepCircleDone,
                    step.current && styles.stepCircleCurrent,
                  ]}
                >
                  <MaterialIcons
                    name={step.done ? 'check' : 'hourglass-empty'}
                    size={14}
                    color={step.done ? colors.white : colors.outline}
                  />
                </View>
                {idx < trackingSteps.length - 1 && (
                  <View style={[styles.stepLine, step.done && styles.stepLineDone]} />
                )}
              </View>

              <View style={styles.stepContentCol}>
                <View style={styles.stepTitleRow}>
                  <Text style={[styles.stepTitle, step.current && styles.stepTitleCurrent]}>
                    {step.title}
                  </Text>
                  <Text style={styles.stepTime}>{step.time}</Text>
                </View>
                <Text style={styles.stepDesc}>{step.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.supportBtn} onPress={() => router.push('/help' as any)}>
          <MaterialIcons name="help-outline" size={20} color={colors.primary} />
          <Text style={styles.supportBtnText}>Inquire About Sample Status</Text>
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
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  sampleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
  sampleId: { ...typography.labelSm, color: colors.outline, textTransform: 'uppercase', letterSpacing: 0.5 },
  sampleName: { ...typography.titleLg, color: colors.onSurface, fontSize: 18, marginTop: 2 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, backgroundColor: 'rgba(23, 92, 211, 0.08)', paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs, borderRadius: radii.full },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },
  liveBadgeText: { ...typography.labelSm, color: colors.primary, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.md },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metaLabel: { ...typography.labelSm, color: colors.onSurfaceVariant },
  metaValue: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600', marginTop: 2 },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  stepRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  stepIndicatorCol: { alignItems: 'center', width: 24 },
  stepCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.surfaceContainerHigh, alignItems: 'center', justifyContent: 'center' },
  stepCircleDone: { backgroundColor: colors.secondary },
  stepCircleCurrent: { backgroundColor: colors.primary, borderWidth: 3, borderColor: 'rgba(23, 92, 211, 0.2)' },
  stepLine: { width: 2, flex: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: 4 },
  stepLineDone: { backgroundColor: colors.secondary },
  stepContentCol: { flex: 1 },
  stepTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stepTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, fontWeight: '600' },
  stepTitleCurrent: { color: colors.primary, fontWeight: '700' },
  stepTime: { ...typography.labelSm, color: colors.outline },
  stepDesc: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  supportBtn: { height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white },
  supportBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
});
