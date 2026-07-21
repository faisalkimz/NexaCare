import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface LabOrder {
  id: string;
  name: string;
  date: string;
  orderedBy: string;
  status: 'released' | 'processing' | 'critical';
  summary: string;
}

const labOrders: LabOrder[] = [
  { id: 'lab-1', name: 'Full Blood Count (FBC)', date: 'Jul 15, 2026', orderedBy: 'Dr. Okello', status: 'released', summary: 'All values within normal range' },
  { id: 'lab-2', name: 'Lipid Profile Panel', date: 'Jul 15, 2026', orderedBy: 'Dr. Okello', status: 'released', summary: 'LDL slightly elevated at 3.1 mmol/L' },
  { id: 'lab-3', name: 'Serum Electrolytes', date: 'Jul 21, 2026', orderedBy: 'Dr. Okello', status: 'critical', summary: 'Potassium 6.2 mmol/L — CRITICAL' },
  { id: 'lab-4', name: 'HbA1c Diabetes Screen', date: 'Jul 21, 2026', orderedBy: 'Dr. Namatovu', status: 'processing', summary: 'Estimated completion: Today 1:00 PM' },
  { id: 'lab-5', name: 'Urinalysis', date: 'Jun 28, 2026', orderedBy: 'Dr. Okello', status: 'released', summary: 'Normal findings, no abnormalities' },
  { id: 'lab-6', name: 'Thyroid Function Panel', date: 'May 10, 2026', orderedBy: 'Dr. Namatovu', status: 'released', summary: 'TSH, Free T4 within range' },
];

const filterOptions = ['All', 'Released', 'Processing', 'Critical'];

export default function LabResultsListScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = labOrders.filter((o) => {
    if (activeFilter === 'All') return true;
    return o.status === activeFilter.toLowerCase();
  });

  const statusColor = (s: LabOrder['status']) => {
    if (s === 'released') return colors.secondary;
    if (s === 'processing') return colors.primary;
    return colors.error;
  };

  const statusBg = (s: LabOrder['status']) => {
    if (s === 'released') return 'rgba(0, 107, 95, 0.08)';
    if (s === 'processing') return 'rgba(23, 92, 211, 0.08)';
    return 'rgba(186, 26, 26, 0.08)';
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lab Results</Text>
        <TouchableOpacity onPress={() => router.push('/records/sample-tracking' as any)} style={styles.backBtn}>
          <MaterialIcons name="local-shipping" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {filterOptions.map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterPill, activeFilter === f && styles.filterPillActive]}
              onPress={() => setActiveFilter(f)}
            >
              <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Results List */}
        {filtered.map((lab) => (
          <TouchableOpacity
            key={lab.id}
            style={styles.resultCard}
            onPress={() => {
              if (lab.status === 'critical') {
                router.push('/records/critical-alert' as any);
              } else if (lab.status === 'processing') {
                router.push('/records/sample-tracking' as any);
              } else {
                router.push(`/records/lab-result/${lab.id}` as any);
              }
            }}
          >
            <View style={styles.resultTop}>
              <View style={styles.resultIconBg}>
                <MaterialIcons name="science" size={20} color={colors.tertiary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.resultName}>{lab.name}</Text>
                <Text style={styles.resultMeta}>{lab.date} • {lab.orderedBy}</Text>
              </View>
              <View style={[styles.statusPill, { backgroundColor: statusBg(lab.status) }]}>
                <Text style={[styles.statusText, { color: statusColor(lab.status) }]}>
                  {lab.status.charAt(0).toUpperCase() + lab.status.slice(1)}
                </Text>
              </View>
            </View>
            <Text style={styles.resultSummary}>{lab.summary}</Text>
          </TouchableOpacity>
        ))}

        {filtered.length === 0 && (
          <Text style={styles.emptyText}>No lab results match this filter.</Text>
        )}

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
  filterRow: { gap: spacing.xs, paddingBottom: spacing.xs },
  filterPill: {
    height: 36, paddingHorizontal: spacing.md, borderRadius: radii.full, backgroundColor: colors.white,
    borderWidth: 1, borderColor: colors.outlineVariant, justifyContent: 'center', alignItems: 'center',
  },
  filterPillActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText: { ...typography.labelMd, color: colors.onSurfaceVariant },
  filterTextActive: { color: colors.white, fontWeight: '700' },
  resultCard: {
    backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg,
    borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  resultTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.xs },
  resultIconBg: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(78, 101, 129, 0.12)', alignItems: 'center', justifyContent: 'center' },
  resultName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  resultMeta: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  statusPill: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.xs },
  statusText: { ...typography.labelSm, fontWeight: '700' },
  resultSummary: { ...typography.bodySm, color: colors.onSurfaceVariant, lineHeight: 18 },
  emptyText: { ...typography.bodyMd, color: colors.outline, textAlign: 'center', paddingVertical: spacing.xxl },
});
