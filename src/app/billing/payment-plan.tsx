import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function PaymentPlanScreen() {
  const router = useRouter();
  const [months, setMonths] = useState<3 | 6 | 12>(6);
  const totalAmount = 1200; // $1200 hospital invoice

  const monthlyInstallment = (totalAmount / months).toFixed(2);

  const handleActivatePlan = () => {
    Alert.alert(
      'Payment Plan Activated',
      `Your 0% interest installment plan of $${monthlyInstallment}/month for ${months} months has been activated!`,
      [{ text: 'View Invoices', onPress: () => router.push('/billing' as any) }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medical Payment Plan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Medical Bill Balance</Text>
          <Text style={styles.summaryAmount}>${totalAmount}.00</Text>
          <Text style={styles.summarySub}>Invoice #INV-2026-8839 • Surgery & Inpatient Stay</Text>
        </View>

        <Text style={styles.sectionTitle}>Choose Installment Term</Text>
        <View style={styles.termsRow}>
          {([3, 6, 12] as const).map((m) => {
            const active = months === m;
            return (
              <TouchableOpacity
                key={m}
                style={[styles.termCard, active && styles.termCardActive]}
                onPress={() => setMonths(m)}
              >
                <Text style={[styles.termTitle, active && styles.termTitleActive]}>{m} Months</Text>
                <Text style={[styles.termSub, active && styles.termSubActive]}>0% APR</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Plan Breakdown Card */}
        <View style={styles.breakdownCard}>
          <Text style={styles.breakdownTitle}>Monthly Payment Breakdown</Text>

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Monthly Installment</Text>
            <Text style={styles.rowValue}>${monthlyInstallment} / mo</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>First Payment Due Today</Text>
            <Text style={styles.rowValue}>${monthlyInstallment}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Interest Rate</Text>
            <Text style={[styles.rowValue, { color: colors.success }]}>0.0% APR (NexaCare Financial Care)</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total Payable</Text>
            <Text style={styles.totalValue}>${totalAmount}.00</Text>
          </View>
        </View>

        {/* Benefits notice */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={22} color={colors.secondary} />
          <Text style={styles.infoText}>
            No hidden fees. Automated monthly deductions from your linked MTN Mobile Money or Credit Card.
          </Text>
        </View>

        <TouchableOpacity style={styles.activateBtn} onPress={handleActivatePlan}>
          <Text style={styles.activateBtnText}>Activate {months}-Month Plan</Text>
        </TouchableOpacity>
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
  summaryCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  summaryLabel: {
    ...typography.labelLg,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  summaryAmount: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.white,
    marginVertical: spacing.xxs,
  },
  summarySub: {
    ...typography.labelSm,
    color: colors.white,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  termsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  termCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  termCardActive: {
    borderColor: colors.primaryContainer,
    backgroundColor: 'rgba(14, 116, 144, 0.05)',
  },
  termTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.onSurface,
  },
  termTitleActive: {
    color: colors.primaryContainer,
  },
  termSub: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  termSubActive: {
    color: colors.success,
    fontWeight: '700',
  },
  breakdownCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  breakdownTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowLabel: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  rowValue: {
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  divider: {
    height: 1,
    backgroundColor: colors.outlineVariant,
    marginVertical: spacing.xs,
  },
  totalLabel: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.onSurface,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primaryContainer,
  },
  infoCard: {
    backgroundColor: 'rgba(14, 116, 144, 0.08)',
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 18,
  },
  activateBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  activateBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
