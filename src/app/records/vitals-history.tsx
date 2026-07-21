import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const bpHistory = [
  { date: 'Today, 08:00 AM', bp: '120/80', hr: '72 bpm', status: 'Optimal' },
  { date: 'Jul 20, 2026', bp: '124/82', hr: '75 bpm', status: 'Normal' },
  { date: 'Jul 19, 2026', bp: '118/79', hr: '70 bpm', status: 'Optimal' },
  { date: 'Jul 18, 2026', bp: '130/85', hr: '78 bpm', status: 'Elevated' },
  { date: 'Jul 17, 2026', bp: '122/80', hr: '74 bpm', status: 'Normal' },
];

export default function VitalsHistoryScreen() {
  const router = useRouter();
  const [selectedVital, setSelectedVital] = useState<'bp' | 'hr' | 'glucose'>('bp');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vitals Analytics</Text>
        <TouchableOpacity onPress={() => router.push('/care/recovery-check-in' as any)} style={styles.backBtn}>
          <MaterialIcons name="add" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Vital Selector Tabs */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, selectedVital === 'bp' && styles.tabActive]}
            onPress={() => setSelectedVital('bp')}
          >
            <Text style={[styles.tabText, selectedVital === 'bp' && styles.tabTextActive]}>Blood Pressure</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, selectedVital === 'hr' && styles.tabActive]}
            onPress={() => setSelectedVital('hr')}
          >
            <Text style={[styles.tabText, selectedVital === 'hr' && styles.tabTextActive]}>Heart Rate</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, selectedVital === 'glucose' && styles.tabActive]}
            onPress={() => setSelectedVital('glucose')}
          >
            <Text style={[styles.tabText, selectedVital === 'glucose' && styles.tabTextActive]}>Glucose</Text>
          </TouchableOpacity>
        </View>

        {/* 7-Day Average Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>7-DAY AVERAGE</Text>
          <Text style={styles.summaryVal}>121 / 81 <Text style={styles.summaryUnit}>mmHg</Text></Text>
          <View style={styles.trendRow}>
            <MaterialIcons name="trending-down" size={18} color={colors.secondary} />
            <Text style={styles.trendText}>2.4% lower than last week (Stable)</Text>
          </View>
        </View>

        {/* History Readings */}
        <Text style={styles.sectionTitle}>RECENT READINGS</Text>
        <View style={styles.card}>
          {bpHistory.map((item, idx) => (
            <View key={idx}>
              <View style={styles.readingRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.readingVal}>{item.bp}</Text>
                  <Text style={styles.readingDate}>{item.date} • Pulse: {item.hr}</Text>
                </View>
                <View style={[
                  styles.statusPill,
                  item.status === 'Optimal' ? styles.pillOptimal : item.status === 'Elevated' ? styles.pillElevated : styles.pillNormal
                ]}>
                  <Text style={[
                    styles.statusText,
                    item.status === 'Optimal' ? styles.textOptimal : item.status === 'Elevated' ? styles.textElevated : styles.textNormal
                  ]}>{item.status}</Text>
                </View>
              </View>
              {idx < bpHistory.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.logBtn} onPress={() => router.push('/care/recovery-check-in' as any)}>
          <MaterialIcons name="assignment-turned-in" size={20} color={colors.white} />
          <Text style={styles.logBtnText}>Log New Vitals</Text>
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
  tabRow: { flexDirection: 'row', gap: spacing.xs },
  tab: {
    flex: 1, height: 40, borderRadius: radii.md, borderWidth: 1, borderColor: colors.outlineVariant,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white,
  },
  tabActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tabText: { ...typography.labelSm, color: colors.onSurfaceVariant },
  tabTextActive: { color: colors.white, fontWeight: '700' },
  summaryCard: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  summaryLabel: { ...typography.labelSm, color: colors.outline, textTransform: 'uppercase', letterSpacing: 1 },
  summaryVal: { ...typography.headlineLgMobile, color: colors.onSurface, fontSize: 32, fontWeight: '800', marginTop: spacing.xs },
  summaryUnit: { ...typography.titleLg, color: colors.onSurfaceVariant, fontSize: 16, fontWeight: '400' },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, marginTop: spacing.xs },
  trendText: { ...typography.labelSm, color: colors.secondary, fontWeight: '600' },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  readingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  readingVal: { ...typography.titleLg, color: colors.onSurface, fontWeight: '700', fontSize: 18 },
  readingDate: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  statusPill: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.xs },
  pillOptimal: { backgroundColor: 'rgba(0, 107, 95, 0.08)' },
  pillNormal: { backgroundColor: 'rgba(23, 92, 211, 0.08)' },
  pillElevated: { backgroundColor: 'rgba(247, 144, 9, 0.08)' },
  statusText: { ...typography.labelSm, fontWeight: '700' },
  textOptimal: { color: colors.secondary },
  textNormal: { color: colors.primary },
  textElevated: { color: colors.warning },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.sm },
  logBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.xs,
  },
  logBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
