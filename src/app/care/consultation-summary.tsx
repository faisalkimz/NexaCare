import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const carePlan = [
  {
    step: 1,
    title: 'Rest & Hydration',
    desc: 'Ensure you get at least 8 hours of sleep and drink plenty of warm fluids (water, herbal tea) throughout the day.',
  },
  {
    step: 2,
    title: 'Medication Routine',
    desc: 'Take the prescribed Amlodipine 5mg daily in the morning. Monitor blood pressure readings twice daily.',
  },
  {
    step: 3,
    title: 'Follow-up Blood Panel',
    desc: 'Complete the routine blood panel at the NexaCare lab before your next visit on Aug 5.',
  },
];

const warningSignals = [
  'Difficulty breathing or shortness of breath',
  'Persistent chest pain or pressure',
  'Dizziness, fainting, or sudden weakness',
  'Severe swelling in legs or ankles',
];

export default function ConsultationSummaryScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Success Header */}
        <View style={styles.successHeader}>
          <View style={styles.successIcon}>
            <MaterialIcons name="check-circle" size={32} color={colors.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.successTitle}>Consultation Complete</Text>
            <Text style={styles.successDesc}>
              Your visit summary is ready. Dr. Okello has outlined your care plan below.
            </Text>
          </View>
        </View>

        {/* Doctor's Summary */}
        <View style={styles.card}>
          <View style={styles.doctorRow}>
            <View style={styles.docAvatar}>
              <Text style={styles.docAvatarText}>DO</Text>
            </View>
            <View>
              <Text style={styles.docName}>Dr. Daniel Okello</Text>
              <Text style={styles.docMeta}>Cardiologist • July 21, 2026</Text>
            </View>
          </View>
          <View style={styles.cardDivider} />

          <Text style={styles.sectionLabel}>VISIT SUMMARY</Text>
          <Text style={styles.summaryText}>
            It was good to see you today, Amina. Based on your symptoms and the follow-up echocardiogram, your cardiac function is stable. Blood pressure is well-controlled on current medication. We will continue monitoring with quarterly check-ups.
          </Text>

          <View style={styles.diagnosisBox}>
            <MaterialIcons name="assignment-turned-in" size={22} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.diagnosisTitle}>Primary Diagnosis</Text>
              <Text style={styles.diagnosisValue}>Essential Hypertension — Controlled</Text>
            </View>
          </View>
        </View>

        {/* Care Plan */}
        <View style={styles.card}>
          <View style={styles.sectionHeaderRow}>
            <MaterialIcons name="healing" size={22} color={colors.secondary} />
            <Text style={styles.sectionHeaderText}>Your Care Plan</Text>
          </View>

          {carePlan.map((item) => (
            <View key={item.step} style={styles.carePlanItem}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepBadgeText}>{item.step}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.carePlanTitle}>{item.title}</Text>
                <Text style={styles.carePlanDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Warning Signs */}
        <View style={[styles.card, styles.warningCard]}>
          <View style={styles.warningHeader}>
            <MaterialIcons name="warning" size={22} color={colors.error} />
            <View style={{ flex: 1 }}>
              <Text style={styles.warningTitle}>When to seek immediate care</Text>
              <Text style={styles.warningDesc}>
                Please contact the clinic or go to the nearest emergency room if you experience:
              </Text>
            </View>
          </View>
          {warningSignals.map((signal, idx) => (
            <View key={idx} style={styles.warningItem}>
              <Text style={styles.warningBullet}>•</Text>
              <Text style={styles.warningItemText}>{signal}</Text>
            </View>
          ))}
        </View>

        {/* Next Steps - Prescriptions & Lab Orders */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>NEXT STEPS</Text>

          <TouchableOpacity
            style={styles.nextStepRow}
            onPress={() => router.push('/pharmacy' as any)}
          >
            <View style={[styles.nextStepIcon, { backgroundColor: 'rgba(23, 92, 211, 0.08)' }]}>
              <MaterialIcons name="medication" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nextStepTitle}>Prescriptions</Text>
              <Text style={styles.nextStepSub}>1 Medication sent to pharmacy</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={colors.outline} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nextStepRow}
            onPress={() => router.push('/records' as any)}
          >
            <View style={[styles.nextStepIcon, { backgroundColor: 'rgba(78, 101, 129, 0.08)' }]}>
              <MaterialIcons name="science" size={22} color={colors.tertiary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nextStepTitle}>Lab Orders</Text>
              <Text style={styles.nextStepSub}>Routine Blood Panel</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={colors.outline} />
          </TouchableOpacity>
        </View>

        {/* Follow-up Appointment */}
        <View style={[styles.card, styles.followUpCard]}>
          <MaterialIcons name="event" size={36} color={colors.secondary} />
          <Text style={styles.followUpTitle}>Follow-up Appointment</Text>
          <Text style={styles.followUpDate}>Scheduled for Tuesday, Aug 5 at 10:00 AM</Text>
          <TouchableOpacity
            style={styles.rescheduleBtn}
            onPress={() => Alert.alert('Reschedule', 'Rescheduling flow (simulated)')}
          >
            <Text style={styles.rescheduleBtnText}>Reschedule</Text>
          </TouchableOpacity>
        </View>

        {/* Have Questions */}
        <View style={[styles.card, { backgroundColor: colors.surfaceContainer, borderWidth: 0 }]}>
          <Text style={styles.questionsTitle}>Have questions?</Text>
          <Text style={styles.questionsDesc}>Our care team is available 24/7 to support you.</Text>
          <TouchableOpacity
            style={styles.messageBtn}
            onPress={() => router.push('/messages' as any)}
          >
            <MaterialIcons name="chat" size={18} color={colors.white} />
            <Text style={styles.messageBtnText}>Message Care Team</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  successHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  successIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: {
    ...typography.headlineLgMobile,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  successDesc: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  doctorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  docAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docAvatarText: {
    ...typography.labelMd,
    color: colors.white,
    fontWeight: '700',
  },
  docName: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontSize: 18,
  },
  docMeta: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
    fontWeight: '400',
  },
  cardDivider: {
    height: 1,
    backgroundColor: colors.outlineVariant,
    marginBottom: spacing.md,
    opacity: 0.4,
  },
  sectionLabel: {
    ...typography.labelSm,
    color: colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  summaryText: {
    ...typography.bodyMd,
    color: colors.onSurface,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  diagnosisBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.md,
    borderRadius: radii.md,
  },
  diagnosisTitle: {
    ...typography.titleLg,
    color: colors.primary,
    fontSize: 16,
    marginBottom: 2,
  },
  diagnosisValue: {
    ...typography.bodyMd,
    color: colors.onSurface,
    fontWeight: '500',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  sectionHeaderText: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    fontSize: 20,
  },
  carePlanItem: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  stepBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: {
    ...typography.labelMd,
    color: colors.onPrimaryContainer,
    fontWeight: '700',
  },
  carePlanTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontSize: 16,
    marginBottom: 2,
  },
  carePlanDesc: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  warningCard: {
    backgroundColor: 'rgba(186, 26, 26, 0.03)',
    borderColor: 'rgba(186, 26, 26, 0.15)',
  },
  warningHeader: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  warningTitle: {
    ...typography.titleLg,
    color: colors.error,
    fontSize: 16,
    marginBottom: 2,
  },
  warningDesc: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  warningItem: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingLeft: spacing.xxl,
    marginBottom: spacing.xs,
  },
  warningBullet: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  warningItemText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    flex: 1,
  },
  nextStepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    marginBottom: spacing.sm,
  },
  nextStepIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextStepTitle: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '700',
  },
  nextStepSub: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontWeight: '400',
  },
  followUpCard: {
    backgroundColor: 'rgba(0, 107, 95, 0.03)',
    borderColor: 'rgba(0, 107, 95, 0.15)',
    alignItems: 'center',
    gap: spacing.xs,
  },
  followUpTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  followUpDate: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.md,
  },
  rescheduleBtn: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: colors.secondary,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rescheduleBtnText: {
    ...typography.labelMd,
    color: colors.secondary,
    fontWeight: '700',
  },
  questionsTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    textAlign: 'center',
    fontSize: 18,
    marginBottom: spacing.xs,
  },
  questionsDesc: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  messageBtn: {
    width: '100%',
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  messageBtnText: {
    ...typography.labelMd,
    color: colors.white,
    fontWeight: '700',
  },
});
