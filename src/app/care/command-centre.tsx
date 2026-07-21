import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const operationalStats = [
  { label: 'ICU Occupancy', value: '84%', sub: '21 / 25 Beds', color: colors.warning },
  { label: 'ER Queue Time', value: '14 min', sub: 'Low Wait', color: colors.secondary },
  { label: 'Active Ambulances', value: '6 / 8', sub: '2 Available', color: colors.primary },
  { label: 'Operating Rooms', value: '4 Active', sub: '1 Standby', color: colors.tertiary },
];

const liveUnits = [
  { unit: 'Cardiology Ward (Level 2)', status: 'Optimal', occupancy: '90%', nurseRatio: '1:3' },
  { unit: 'Emergency Dept (Level 1)', status: 'High Traffic', occupancy: '95%', nurseRatio: '1:2' },
  { unit: 'Surgical ICU (Level 3)', status: 'Stable', occupancy: '80%', nurseRatio: '1:1' },
  { unit: 'Pediatric Unit (Level 4)', status: 'Optimal', occupancy: '65%', nurseRatio: '1:4' },
];

export default function CommandCentreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Command Centre</Text>
        <View style={styles.liveIndicator}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>NexaCare OS Operations</Text>
          <Text style={styles.bannerSub}>Real-time campus telemetry & resource allocation dashboard.</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {operationalStats.map((stat, idx) => (
            <View key={idx} style={styles.statCard}>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statSub}>{stat.sub}</Text>
            </View>
          ))}
        </View>

        {/* Unit Status */}
        <Text style={styles.sectionHeader}>CAMPUS UNITS STATUS</Text>
        <View style={styles.card}>
          {liveUnits.map((item, idx) => (
            <View key={idx}>
              <View style={styles.unitRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.unitTitle}>{item.unit}</Text>
                  <Text style={styles.unitMeta}>Nurse Ratio: {item.nurseRatio}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.unitOccupancy}>{item.occupancy}</Text>
                  <View style={[
                    styles.statusPill,
                    item.status === 'Optimal' ? styles.optimalPill : styles.warningPill
                  ]}>
                    <Text style={[
                      styles.statusText,
                      item.status === 'Optimal' ? styles.optimalText : styles.warningText
                    ]}>{item.status}</Text>
                  </View>
                </View>
              </View>
              {idx < liveUnits.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => router.push('/care/ambulance-tracker' as any)}>
            <MaterialIcons name="local-shipping" size={20} color={colors.white} />
            <Text style={styles.actionBtnText}>Ambulance Dispatch</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtnSecondary} onPress={() => router.push('/care/navigation' as any)}>
            <MaterialIcons name="map" size={20} color={colors.primary} />
            <Text style={styles.actionBtnSecondaryText}>Campus Map</Text>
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
    height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant,
  },
  backBtn: { padding: spacing.xs },
  headerTitle: { ...typography.titleLg, color: colors.onSurface },
  liveIndicator: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, backgroundColor: 'rgba(0, 107, 95, 0.1)',
    paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs, borderRadius: radii.full,
  },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.secondary },
  liveText: { ...typography.labelSm, color: colors.secondary, fontWeight: '700' },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  banner: { backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, ...shadows.sm },
  bannerTitle: { ...typography.titleLg, color: colors.white },
  bannerSub: { ...typography.bodySm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  statCard: {
    width: '48%', backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md,
    borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  statLabel: { ...typography.labelSm, color: colors.onSurfaceVariant },
  statValue: { ...typography.headlineLgMobile, fontSize: 24, marginVertical: 4 },
  statSub: { ...typography.bodySm, color: colors.outline },
  sectionHeader: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  unitRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  unitTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  unitMeta: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 1 },
  unitOccupancy: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700', textAlign: 'right' },
  statusPill: { paddingHorizontal: spacing.xs, paddingVertical: 1, borderRadius: radii.xs, marginTop: 2 },
  optimalPill: { backgroundColor: 'rgba(0, 107, 95, 0.08)' },
  warningPill: { backgroundColor: 'rgba(247, 144, 9, 0.08)' },
  statusText: { ...typography.labelSm, fontWeight: '700' },
  optimalText: { color: colors.secondary },
  warningText: { color: colors.warning },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.xs },
  actionRow: { flexDirection: 'row', gap: spacing.md },
  actionBtn: {
    flex: 1, height: 48, backgroundColor: colors.primary, borderRadius: radii.md,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs,
  },
  actionBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  actionBtnSecondary: {
    flex: 1, height: 48, borderWidth: 1, borderColor: colors.primary, borderRadius: radii.md,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white,
  },
  actionBtnSecondaryText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
});
