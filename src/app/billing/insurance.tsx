import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const insurancePlan = {
  name: 'Jubilee Health Insurance',
  planType: 'Gold Family Plan',
  memberId: 'JHI-204831-NX',
  validUntil: 'Dec 31, 2026',
  status: 'Active',
};

const coverageLimits = [
  { category: 'Inpatient', limit: 'UGX 50,000,000', used: '12%', usedPct: 0.12 },
  { category: 'Outpatient', limit: 'UGX 5,000,000', used: '34%', usedPct: 0.34 },
  { category: 'Dental', limit: 'UGX 2,000,000', used: '0%', usedPct: 0 },
  { category: 'Optical', limit: 'UGX 1,500,000', used: '0%', usedPct: 0 },
  { category: 'Maternity', limit: 'UGX 8,000,000', used: 'N/A', usedPct: 0 },
];

const recentClaims = [
  { id: 'CLM-4821', date: 'Jul 15, 2026', desc: 'Cardiology Consultation', amount: 'UGX 120,000', status: 'Approved' },
  { id: 'CLM-4792', date: 'Jun 28, 2026', desc: 'Lab: Full Blood Count', amount: 'UGX 85,000', status: 'Approved' },
  { id: 'CLM-4756', date: 'Jun 10, 2026', desc: 'Pharmacy: Amlodipine (90d)', amount: 'UGX 45,000', status: 'Processing' },
];

export default function InsuranceHomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'claims'>('overview');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Insurance</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Insurance Card */}
        <View style={styles.insuranceCard}>
          <View style={styles.insuranceTopRow}>
            <View>
              <Text style={styles.insuranceProvider}>{insurancePlan.name}</Text>
              <Text style={styles.planType}>{insurancePlan.planType}</Text>
            </View>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>{insurancePlan.status}</Text>
            </View>
          </View>
          <View style={styles.insuranceMetaRow}>
            <View>
              <Text style={styles.metaLabel}>Member ID</Text>
              <Text style={styles.metaValue}>{insurancePlan.memberId}</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Valid Until</Text>
              <Text style={styles.metaValue}>{insurancePlan.validUntil}</Text>
            </View>
          </View>
          <View style={styles.insuranceActions}>
            <TouchableOpacity style={styles.insuranceActionBtn}>
              <MaterialIcons name="credit-card" size={16} color={colors.onPrimaryContainer} />
              <Text style={styles.insuranceActionText}>View Card</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.insuranceActionBtn}>
              <MaterialIcons name="file-download" size={16} color={colors.onPrimaryContainer} />
              <Text style={styles.insuranceActionText}>Download</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'overview' && styles.tabActive]}
            onPress={() => setActiveTab('overview')}
          >
            <Text style={[styles.tabText, activeTab === 'overview' && styles.tabTextActive]}>Coverage</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'claims' && styles.tabActive]}
            onPress={() => setActiveTab('claims')}
          >
            <Text style={[styles.tabText, activeTab === 'claims' && styles.tabTextActive]}>Claims</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'overview' ? (
          /* Coverage Limits */
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Coverage Limits</Text>
            {coverageLimits.map((item, idx) => (
              <View key={idx} style={styles.coverageRow}>
                <View style={styles.coverageTop}>
                  <Text style={styles.coverageCategory}>{item.category}</Text>
                  <Text style={styles.coverageUsed}>{item.used} used</Text>
                </View>
                <Text style={styles.coverageLimit}>{item.limit}</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${item.usedPct * 100}%` }]} />
                </View>
                {idx < coverageLimits.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        ) : (
          /* Recent Claims */
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Recent Claims</Text>
            {recentClaims.map((claim, idx) => (
              <View key={claim.id}>
                <View style={styles.claimRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.claimDesc}>{claim.desc}</Text>
                    <Text style={styles.claimMeta}>{claim.id} • {claim.date}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.claimAmount}>{claim.amount}</Text>
                    <View style={[styles.claimStatusPill,
                      claim.status === 'Approved' ? styles.approvedPill : styles.processingPill
                    ]}>
                      <Text style={[styles.claimStatusText,
                        claim.status === 'Approved' ? styles.approvedText : styles.processingText
                      ]}>{claim.status}</Text>
                    </View>
                  </View>
                </View>
                {idx < recentClaims.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.quickRow}>
          <TouchableOpacity style={styles.quickCard}>
            <MaterialIcons name="add-circle-outline" size={24} color={colors.primary} />
            <Text style={styles.quickLabel}>New Claim</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickCard}>
            <MaterialIcons name="receipt-long" size={24} color={colors.secondary} />
            <Text style={styles.quickLabel}>Pre-auth</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickCard}>
            <MaterialIcons name="support-agent" size={24} color={colors.tertiary} />
            <Text style={styles.quickLabel}>Support</Text>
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
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.lg },
  insuranceCard: {
    backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, ...shadows.md,
  },
  insuranceTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.lg },
  insuranceProvider: { ...typography.titleLg, color: colors.white, fontWeight: '700' },
  planType: { ...typography.bodySm, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  statusPill: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xxs,
    backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs, borderRadius: radii.full,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.secondary },
  statusText: { ...typography.labelSm, color: colors.white },
  insuranceMetaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.lg },
  metaLabel: { ...typography.labelSm, color: 'rgba(255,255,255,0.6)' },
  metaValue: { ...typography.labelMd, color: colors.white, fontWeight: '600' },
  insuranceActions: { flexDirection: 'row', gap: spacing.sm },
  insuranceActionBtn: {
    flex: 1, height: 40, borderRadius: radii.md, backgroundColor: 'rgba(255,255,255,0.15)',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xxs,
  },
  insuranceActionText: { ...typography.labelSm, color: colors.onPrimaryContainer },
  tabRow: { flexDirection: 'row', gap: spacing.sm },
  tab: {
    flex: 1, height: 44, borderRadius: radii.md, borderWidth: 1, borderColor: colors.outlineVariant,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white,
  },
  tabActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tabText: { ...typography.labelMd, color: colors.onSurfaceVariant },
  tabTextActive: { color: colors.white, fontWeight: '700' },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  sectionTitle: { ...typography.titleLg, color: colors.onSurface, marginBottom: spacing.md },
  coverageRow: { marginBottom: spacing.sm },
  coverageTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  coverageCategory: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  coverageUsed: { ...typography.labelSm, color: colors.onSurfaceVariant },
  coverageLimit: { ...typography.bodySm, color: colors.onSurfaceVariant, marginBottom: spacing.xxs },
  progressBar: { height: 4, backgroundColor: colors.surfaceVariant, borderRadius: radii.full, marginBottom: spacing.xs },
  progressFill: { height: 4, backgroundColor: colors.primary, borderRadius: radii.full },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.sm },
  claimRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm },
  claimDesc: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  claimMeta: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '400', marginTop: 2 },
  claimAmount: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  claimStatusPill: { paddingHorizontal: spacing.sm, paddingVertical: 1, borderRadius: radii.full, marginTop: 2 },
  approvedPill: { backgroundColor: 'rgba(0, 107, 95, 0.08)' },
  processingPill: { backgroundColor: 'rgba(9, 87, 206, 0.08)' },
  claimStatusText: { ...typography.labelSm, fontWeight: '700' },
  approvedText: { color: colors.secondary },
  processingText: { color: colors.primary },
  quickRow: { flexDirection: 'row', gap: spacing.md },
  quickCard: {
    flex: 1, height: 80, backgroundColor: colors.white, borderRadius: radii.md, borderWidth: 1,
    borderColor: colors.outlineVariant, alignItems: 'center', justifyContent: 'center', gap: spacing.xs, ...shadows.sm,
  },
  quickLabel: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '700' },
});
