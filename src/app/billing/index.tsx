import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { mockBill, mockInsurance } from '../../mocks/data';
import { PaymentMethod } from '../../types';

export default function BillingScreen() {
  const router = useRouter();
  const [bill, setBill] = useState(mockBill);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('mtn-momo');
  const [momoNumber, setMomoNumber] = useState<string>('+256 770 123456');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isPaid, setIsPaid] = useState<boolean>(bill.status === 'paid');

  const handlePayNow = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsPaid(true);
      setBill((prev) => ({ ...prev, status: 'paid' }));
    }, 1500);
  };

  const formatUGX = (amount: number) => {
    return `UGX ${amount.toLocaleString()}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bills & Payments</Text>
        <TouchableOpacity style={styles.backButton}>
          <MaterialIcons name="receipt-long" size={22} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Bill Summary Banner */}
        <View style={[styles.summaryCard, isPaid && styles.summaryCardPaid]}>
          <View style={styles.summaryTopRow}>
            <Text style={styles.summaryLabel}>Total Patient Payable</Text>
            <View style={[styles.statusBadge, isPaid ? styles.badgePaid : styles.badgeUnpaid]}>
              <Text style={[styles.statusText, isPaid ? styles.statusTextPaid : styles.statusTextUnpaid]}>
                {isPaid ? 'PAID' : 'UNPAID'}
              </Text>
            </View>
          </View>

          <Text style={styles.amountDisplay}>{formatUGX(bill.patientAmount)}</Text>
          <Text style={styles.invoiceMeta}>Invoice #{bill.id} • Issued {bill.date}</Text>

          <View style={styles.splitRow}>
            <View style={styles.splitItem}>
              <Text style={styles.splitLabel}>Total Bill</Text>
              <Text style={styles.splitValue}>{formatUGX(bill.totalAmount)}</Text>
            </View>

            <View style={styles.dividerVertical} />

            <View style={styles.splitItem}>
              <Text style={styles.splitLabel}>Insurance Covered</Text>
              <Text style={[styles.splitValue, { color: colors.secondary }]}>
                -{formatUGX(bill.insuranceContribution)}
              </Text>
            </View>
          </View>
        </View>

        {/* Insurance Coverage Verification Card */}
        <View style={styles.insuranceCard}>
          <View style={styles.insuranceHeader}>
            <MaterialIcons name="verified-user" size={22} color={colors.secondary} />
            <Text style={styles.insuranceTitle}>{mockInsurance.provider}</Text>
          </View>
          <Text style={styles.insuranceMeta}>Member No: {mockInsurance.memberNumber}</Text>
          <View style={styles.coverageBadge}>
            <Text style={styles.coverageText}>{mockInsurance.coverageType} Coverage Active</Text>
          </View>
        </View>

        {/* Itemized Invoice Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Itemized Invoice Breakdown</Text>
          <View style={styles.invoiceCard}>
            {bill.items.map((item, index) => (
              <View key={index} style={styles.itemRow}>
                <View style={styles.itemMain}>
                  <Text style={styles.itemDesc}>{item.description}</Text>
                  <Text style={styles.itemCategory}>{item.category}</Text>
                </View>
                <Text style={styles.itemAmount}>{formatUGX(item.amount)}</Text>
              </View>
            ))}

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Gross Total</Text>
              <Text style={styles.totalValue}>{formatUGX(bill.totalAmount)}</Text>
            </View>
          </View>
        </View>

        {/* Payment Method Selection (Only if unpaid) */}
        {!isPaid && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Payment Method</Text>

            <View style={styles.methodGrid}>
              <TouchableOpacity
                style={[styles.methodCard, selectedMethod === 'mtn-momo' && styles.methodCardSelected]}
                onPress={() => setSelectedMethod('mtn-momo')}
              >
                <MaterialIcons
                  name="smartphone"
                  size={24}
                  color={selectedMethod === 'mtn-momo' ? colors.primaryContainer : colors.onSurfaceVariant}
                />
                <Text style={styles.methodName}>MTN MoMo</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.methodCard, selectedMethod === 'airtel-money' && styles.methodCardSelected]}
                onPress={() => setSelectedMethod('airtel-money')}
              >
                <MaterialIcons
                  name="phonelink-ring"
                  size={24}
                  color={selectedMethod === 'airtel-money' ? colors.primaryContainer : colors.onSurfaceVariant}
                />
                <Text style={styles.methodName}>Airtel Money</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.methodCard, selectedMethod === 'card' && styles.methodCardSelected]}
                onPress={() => setSelectedMethod('card')}
              >
                <MaterialIcons
                  name="credit-card"
                  size={24}
                  color={selectedMethod === 'card' ? colors.primaryContainer : colors.onSurfaceVariant}
                />
                <Text style={styles.methodName}>Credit/Debit</Text>
              </TouchableOpacity>
            </View>

            {/* MoMo Input */}
            {(selectedMethod === 'mtn-momo' || selectedMethod === 'airtel-money') && (
              <View style={styles.momoInputContainer}>
                <Text style={styles.inputLabel}>Mobile Money Number</Text>
                <View style={styles.inputWrapper}>
                  <MaterialIcons name="phone" size={20} color={colors.outline} />
                  <TextInput
                    style={styles.textInput}
                    value={momoNumber}
                    onChangeText={setMomoNumber}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        {isPaid ? (
          <TouchableOpacity style={styles.receiptButton}>
            <MaterialIcons name="download" size={20} color={colors.white} />
            <Text style={styles.payButtonText}>Download Payment Receipt</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.payButton, isProcessing && { opacity: 0.7 }]}
            onPress={handlePayNow}
            disabled={isProcessing}
          >
            <Text style={styles.payButtonText}>
              {isProcessing ? 'Prompting Phone...' : `Pay ${formatUGX(bill.patientAmount)}`}
            </Text>
            <MaterialIcons name="lock" size={18} color={colors.white} />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  summaryCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.xl,
    padding: spacing.lg,
    gap: spacing.xs,
    ...shadows.md,
  },
  summaryCardPaid: {
    backgroundColor: colors.secondary,
  },
  summaryTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    ...typography.labelSm,
    color: colors.onPrimaryContainer,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  badgeUnpaid: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  badgePaid: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  statusText: {
    ...typography.labelSm,
    fontSize: 11,
    fontWeight: '800',
  },
  statusTextUnpaid: {
    color: colors.white,
  },
  statusTextPaid: {
    color: colors.white,
  },
  amountDisplay: {
    ...typography.displayLgMobile,
    fontSize: 32,
    color: colors.white,
    marginTop: 4,
  },
  invoiceMeta: {
    ...typography.bodySm,
    fontSize: 12,
    color: colors.onPrimaryContainer,
    marginBottom: spacing.md,
  },
  splitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: radii.lg,
    padding: spacing.md,
  },
  splitItem: {
    flex: 1,
  },
  splitLabel: {
    ...typography.labelSm,
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  splitValue: {
    ...typography.titleMd,
    fontSize: 15,
    color: colors.white,
    marginTop: 2,
  },
  dividerVertical: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: spacing.md,
  },
  insuranceCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: 4,
    ...shadows.sm,
  },
  insuranceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  insuranceTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  insuranceMeta: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginLeft: 28,
  },
  coverageBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 107, 95, 0.1)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.sm,
    marginTop: spacing.xs,
    marginLeft: 28,
  },
  coverageText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.secondary,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  invoiceCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: spacing.md,
    ...shadows.sm,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemMain: {
    flex: 1,
  },
  itemDesc: {
    ...typography.titleMd,
    fontSize: 14,
    color: colors.onSurface,
  },
  itemCategory: {
    ...typography.bodySm,
    fontSize: 12,
    color: colors.outline,
  },
  itemAmount: {
    ...typography.titleMd,
    fontSize: 14,
    color: colors.onSurface,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerLow,
    paddingTop: spacing.md,
    marginTop: spacing.xs,
  },
  totalLabel: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  totalValue: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  methodGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  methodCard: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    gap: spacing.xs,
  },
  methodCardSelected: {
    borderColor: colors.primaryContainer,
    backgroundColor: '#F4F7FF',
  },
  methodName: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSurface,
  },
  momoInputContainer: {
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  inputLabel: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    paddingHorizontal: spacing.md,
    height: 48,
    gap: spacing.sm,
  },
  textInput: {
    flex: 1,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  payButton: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    ...shadows.md,
  },
  receiptButton: {
    height: 52,
    backgroundColor: colors.secondary,
    borderRadius: radii.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    ...shadows.md,
  },
  payButtonText: {
    ...typography.labelLg,
    color: colors.white,
  },
});
