import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  done: boolean;
}

export default function VisitPreparationScreen() {
  const router = useRouter();

  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: '1', label: 'Fasting Requirement', description: '12-hour fast before blood draw — no food after 8 PM', icon: 'no-food', done: true },
    { id: '2', label: 'Bring Insurance Card', description: 'Jubilee Health card or digital copy for claims', icon: 'credit-card', done: true },
    { id: '3', label: 'Current Medication List', description: 'Amlodipine 5mg and any OTC supplements', icon: 'medication', done: false },
    { id: '4', label: 'Previous Lab Reports', description: 'Upload or bring printed copies of June labs', icon: 'science', done: false },
    { id: '5', label: 'Symptom Diary', description: 'Log any episodes of chest tightness or dizziness since last visit', icon: 'edit-note', done: false },
    { id: '6', label: 'Questions for Doctor', description: 'Write down any questions or concerns to discuss', icon: 'help-outline', done: false },
  ]);

  const toggleItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const completedCount = checklist.filter((i) => i.done).length;
  const progressPct = Math.round((completedCount / checklist.length) * 100);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Visit Preparation</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Appointment Context */}
        <View style={styles.contextCard}>
          <View style={styles.contextRow}>
            <View style={styles.docAvatar}>
              <Text style={styles.docAvatarText}>DO</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.docName}>Cardiology Follow-Up</Text>
              <Text style={styles.docSpec}>Dr. Daniel Okello • July 22, 2026 at 10:30 AM</Text>
            </View>
          </View>
        </View>

        {/* Progress */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Preparation Progress</Text>
            <Text style={styles.progressPct}>{progressPct}%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
          </View>
          <Text style={styles.progressSub}>{completedCount} of {checklist.length} items completed</Text>
        </View>

        {/* Checklist */}
        <Text style={styles.sectionTitle}>PRE-VISIT CHECKLIST</Text>
        <View style={styles.card}>
          {checklist.map((item, idx) => (
            <View key={item.id}>
              <TouchableOpacity style={styles.checkRow} onPress={() => toggleItem(item.id)}>
                <MaterialIcons
                  name={item.done ? 'check-circle' : 'radio-button-unchecked'}
                  size={24}
                  color={item.done ? colors.secondary : colors.outline}
                />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.checkLabel, item.done && styles.checkLabelDone]}>{item.label}</Text>
                  <Text style={styles.checkDesc}>{item.description}</Text>
                </View>
                <MaterialIcons name={item.icon} size={20} color={colors.onSurfaceVariant} />
              </TouchableOpacity>
              {idx < checklist.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Smart Tips */}
        <View style={styles.tipCard}>
          <MaterialIcons name="lightbulb" size={22} color={colors.warning} />
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>Smart Tip</Text>
            <Text style={styles.tipText}>
              Arrive 15 minutes early for vital signs and triage. Use the QR Check-In at the main entrance for faster processing.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.checkinBtn}
          onPress={() => router.push('/records/check-in' as any)}
        >
          <MaterialIcons name="qr-code" size={20} color={colors.white} />
          <Text style={styles.checkinBtnText}>View Check-In QR Code</Text>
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
  contextCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  contextRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  docAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  docAvatarText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  docName: { ...typography.titleLg, color: colors.onSurface, fontSize: 16 },
  docSpec: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  progressCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  progressLabel: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  progressPct: { ...typography.titleLg, color: colors.primary, fontWeight: '700' },
  progressBar: { height: 6, backgroundColor: colors.surfaceVariant, borderRadius: radii.full },
  progressFill: { height: 6, backgroundColor: colors.primary, borderRadius: radii.full },
  progressSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: spacing.xs },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  checkLabel: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  checkLabelDone: { textDecorationLine: 'line-through', color: colors.outline },
  checkDesc: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.xs },
  tipCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, backgroundColor: 'rgba(247, 144, 9, 0.06)',
    padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: 'rgba(247, 144, 9, 0.15)',
  },
  tipTitle: { ...typography.labelMd, color: colors.warning, fontWeight: '700' },
  tipText: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2, lineHeight: 18 },
  checkinBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs,
  },
  checkinBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
