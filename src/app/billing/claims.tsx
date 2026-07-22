import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function InsuranceClaimsScreen() {
  const router = useRouter();

  const [claims] = useState([
    {
      id: 'CLM-9038',
      provider: 'Jubilee Health Insurance',
      policyNo: 'UG-HEALTH-88392',
      service: 'Outpatient Teleconsultation & Blood Panel',
      amount: '$140.00',
      status: 'Approved',
      statusColor: colors.success,
      date: 'July 18, 2026',
    },
    {
      id: 'CLM-8812',
      provider: 'UAP Old Mutual',
      policyNo: 'UG-HEALTH-88392',
      service: 'MRI Brain & Cervical Spine Scan',
      amount: '$480.00',
      status: 'Under Review',
      statusColor: '#F59E0B',
      date: 'July 10, 2026',
    },
    {
      id: 'CLM-7621',
      provider: 'Prudential Uganda',
      policyNo: 'UG-HEALTH-88392',
      service: 'Pharmacy Medication Dispensing',
      amount: '$65.00',
      status: 'Disbursed',
      statusColor: colors.primaryContainer,
      date: 'June 29, 2026',
    },
  ]);

  const handleFileNewClaim = () => {
    Alert.alert('Submit New Claim', 'Opening insurance pre-authorization and receipt upload portal...');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Insurance Claims</Text>
        <TouchableOpacity onPress={handleFileNewClaim} style={styles.backBtn}>
          <MaterialIcons name="post-add" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Insurance Policy Banner */}
        <View style={styles.policyCard}>
          <View style={styles.policyHeader}>
            <Ionicons name="shield-checkmark" size={26} color={colors.white} />
            <Text style={styles.policyName}>Jubilee Health Corporate Plan</Text>
          </View>
          <Text style={styles.policyNo}>Policy #: UG-HEALTH-88392-A</Text>
          <View style={styles.policyMetaRow}>
            <Text style={styles.policyMetaText}>Annual Cap: $10,000</Text>
            <Text style={styles.policyMetaText}>Remaining: $7,840</Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <Text style={styles.sectionTitle}>Claims Tracker</Text>
          <TouchableOpacity onPress={handleFileNewClaim} style={styles.newClaimBtn}>
            <MaterialIcons name="add" size={18} color={colors.white} />
            <Text style={styles.newClaimBtnText}>File Claim</Text>
          </TouchableOpacity>
        </View>

        {claims.map((c) => (
          <View key={c.id} style={styles.claimCard}>
            <View style={styles.claimHeader}>
              <View>
                <Text style={styles.claimId}>{c.id}</Text>
                <Text style={styles.claimProvider}>{c.provider}</Text>
              </View>
              <View style={[styles.statusPill, { backgroundColor: `${c.statusColor}15` }]}>
                <Text style={[styles.statusText, { color: c.statusColor }]}>{c.status}</Text>
              </View>
            </View>

            <Text style={styles.serviceTitle}>{c.service}</Text>
            
            <View style={styles.claimFooter}>
              <Text style={styles.dateText}>{c.date}</Text>
              <Text style={styles.amountText}>{c.amount}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  policyCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    ...shadows.sm,
  },
  policyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  policyName: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.white,
  },
  policyNo: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  policyMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  policyMetaText: {
    ...typography.labelSm,
    color: colors.white,
    fontWeight: '600',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  newClaimBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  newClaimBtnText: {
    ...typography.labelSm,
    color: colors.white,
    fontWeight: '700',
  },
  claimCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xs,
  },
  claimHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  claimId: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.onSurface,
  },
  claimProvider: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  statusPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  statusText: {
    ...typography.labelSm,
    fontWeight: '700',
  },
  serviceTitle: {
    ...typography.bodyMd,
    color: colors.onSurface,
    fontWeight: '600',
    marginVertical: spacing.xxs,
  },
  claimFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  dateText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  amountText: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.onSurface,
  },
});
