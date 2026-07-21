import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const pendingTasks = [
  { id: '1', title: 'Lab Review Required', desc: 'Amina Nansubuga — Serum Potassium High', urgency: 'high', route: '/records/critical-alert' },
  { id: '2', title: 'Unsigned Rx Refill', desc: 'Amlodipine 5mg x 90 days for Amina Nansubuga', urgency: 'normal', route: '/pharmacy/refill-request' },
  { id: '3', title: 'Inpatient Rounding', desc: 'Ward 3B — 4 patients scheduled for review', urgency: 'normal', route: '/care/nurse-workspace' },
];

export default function DoctorWorkstationScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Physician Workstation</Text>
          <Text style={styles.headerSub}>Dr. Daniel Okello (Senior Cardiologist)</Text>
        </View>
        <TouchableOpacity onPress={() => Alert.alert('EHR Sync', 'Patient charts synced with central EHR.')} style={styles.backBtn}>
          <MaterialIcons name="sync" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Physician Banner */}
        <View style={styles.heroCard}>
          <View style={styles.heroRow}>
            <View style={styles.docAvatar}>
              <Text style={styles.docAvatarText}>DO</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroTitle}>Dr. Daniel Okello</Text>
              <Text style={styles.heroSub}>Cardiology Dept • Main Campus</Text>
            </View>
          </View>
          <View style={styles.metricsRow}>
            <View style={styles.metricBox}>
              <Text style={styles.metricVal}>12</Text>
              <Text style={styles.metricLab}>Consults Today</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={[styles.metricVal, { color: colors.warning }]}>3</Text>
              <Text style={styles.metricLab}>Pending Labs</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={[styles.metricVal, { color: colors.secondary }]}>4</Text>
              <Text style={styles.metricLab}>Inpatients</Text>
            </View>
          </View>
        </View>

        {/* Priority Actions */}
        <Text style={styles.sectionTitle}>PRIORITY EHR TASKS</Text>
        <View style={styles.card}>
          {pendingTasks.map((task, idx) => (
            <View key={task.id}>
              <TouchableOpacity style={styles.taskRow} onPress={() => router.push(task.route as any)}>
                <View style={[styles.taskIconBg, task.urgency === 'high' ? styles.iconHigh : styles.iconNormal]}>
                  <MaterialIcons
                    name={task.urgency === 'high' ? 'priority-high' : 'assignment'}
                    size={20}
                    color={task.urgency === 'high' ? colors.error : colors.primary}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={styles.taskDesc}>{task.desc}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={22} color={colors.outline} />
              </TouchableOpacity>
              {idx < pendingTasks.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Quick Launchers Grid */}
        <Text style={styles.sectionTitle}>CLINICAL TOOLS</Text>
        <View style={styles.toolsGrid}>
          <TouchableOpacity style={styles.toolCard} onPress={() => router.push('/care/waiting-room' as any)}>
            <MaterialIcons name="video-call" size={24} color={colors.primary} />
            <Text style={styles.toolTitle}>Virtual Telehealth</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toolCard} onPress={() => router.push('/care/command-centre' as any)}>
            <MaterialIcons name="dashboard" size={24} color={colors.secondary} />
            <Text style={styles.toolTitle}>Command Centre</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toolCard} onPress={() => router.push('/care/consultation-chat' as any)}>
            <MaterialIcons name="chat" size={24} color={colors.tertiary} />
            <Text style={styles.toolTitle}>Patient Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toolCard} onPress={() => router.push('/records/lab-results' as any)}>
            <MaterialIcons name="science" size={24} color={colors.primary} />
            <Text style={styles.toolTitle}>Lab Catalog</Text>
          </TouchableOpacity>
        </View>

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
  heroCard: { backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, ...shadows.md },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md },
  docAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  docAvatarText: { ...typography.headlineLgMobile, color: colors.primaryContainer, fontSize: 18, fontWeight: '800' },
  heroTitle: { ...typography.titleLg, color: colors.white, fontSize: 20 },
  heroSub: { ...typography.bodySm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  metricsRow: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: radii.md, padding: spacing.md },
  metricBox: { flex: 1, alignItems: 'center' },
  metricVal: { ...typography.headlineLgMobile, color: colors.white, fontSize: 22, fontWeight: '800' },
  metricLab: { ...typography.labelSm, color: 'rgba(255,255,255,0.8)', marginTop: 2, fontSize: 11 },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  taskIconBg: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  iconHigh: { backgroundColor: 'rgba(186, 26, 26, 0.1)' },
  iconNormal: { backgroundColor: 'rgba(23, 92, 211, 0.1)' },
  taskTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  taskDesc: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.sm },
  toolsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  toolCard: {
    width: '48%', height: 84, backgroundColor: colors.white, borderRadius: radii.lg, borderWidth: 1,
    borderColor: colors.outlineVariant, alignItems: 'center', justifyContent: 'center', gap: spacing.xs, ...shadows.sm,
  },
  toolTitle: { ...typography.labelSm, color: colors.onSurface, fontWeight: '700' },
});
