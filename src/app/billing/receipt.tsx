import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const receipt = {
  id: 'RCP-20260721-4891',
  date: 'July 21, 2026',
  time: '10:48 AM',
  method: 'Jubilee Health Insurance',
  status: 'Paid',
};

const lineItems = [
  { desc: 'Cardiology Consultation — Dr. Daniel Okello', amount: 'UGX 120,000' },
  { desc: 'ECG (Electrocardiogram)', amount: 'UGX 80,000' },
  { desc: 'Lab: Lipid Profile Panel', amount: 'UGX 65,000' },
];

const totals = {
  subtotal: 'UGX 265,000',
  insuranceCover: '- UGX 238,500',
  coPayRate: '10%',
  coPay: 'UGX 26,500',
  amountDue: 'UGX 26,500',
};

export default function PaymentReceiptScreen() {
  const router = useRouter();

  const handleShare = async () => {
    try {
      await Share.share({
        message: `NexaCare Payment Receipt ${receipt.id}\nDate: ${receipt.date}\nTotal: ${totals.amountDue}\nStatus: ${receipt.status}`,
      });
    } catch {
      Alert.alert('Share', 'Unable to share receipt');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Receipt</Text>
        <TouchableOpacity onPress={handleShare} style={styles.backBtn}>
          <MaterialIcons name="share" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Success Badge */}
        <View style={styles.successSection}>
          <View style={styles.successIcon}>
            <MaterialIcons name="check" size={32} color={colors.white} />
          </View>
          <Text style={styles.successTitle}>Payment Successful</Text>
          <Text style={styles.successSub}>{receipt.date} at {receipt.time}</Text>
        </View>

        {/* Receipt Details */}
        <View style={styles.card}>
          <View style={styles.receiptMeta}>
            <View>
              <Text style={styles.metaLabel}>Receipt No.</Text>
              <Text style={styles.metaValue}>{receipt.id}</Text>
            </View>
            <View style={styles.paidBadge}>
              <Text style={styles.paidBadgeText}>{receipt.status}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Line Items */}
          {lineItems.map((item, idx) => (
            <View key={idx} style={styles.lineItem}>
              <Text style={styles.lineDesc}>{item.desc}</Text>
              <Text style={styles.lineAmount}>{item.amount}</Text>
            </View>
          ))}

          <View style={styles.thickDivider} />

          {/* Totals */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>{totals.subtotal}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Insurance Cover ({totals.coPayRate} co-pay)</Text>
            <Text style={[styles.totalValue, { color: colors.secondary }]}>{totals.insuranceCover}</Text>
          </View>

          <View style={styles.thickDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.grandTotalLabel}>Amount Paid</Text>
            <Text style={styles.grandTotalValue}>{totals.amountDue}</Text>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentMethodRow}>
            <View style={styles.paymentIcon}>
              <MaterialIcons name="account-balance" size={22} color={colors.primary} />
            </View>
            <View>
              <Text style={styles.paymentName}>{receipt.method}</Text>
              <Text style={styles.paymentSub}>Insurance claim auto-processed</Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <TouchableOpacity style={styles.downloadBtn}>
          <MaterialIcons name="file-download" size={20} color={colors.primary} />
          <Text style={styles.downloadBtnText}>Download PDF Receipt</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => router.push('/(tabs)' as any)}
        >
          <Text style={styles.homeBtnText}>Back to Home</Text>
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
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.lg },
  successSection: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
  successIcon: {
    width: 64, height: 64, borderRadius: 32, backgroundColor: colors.secondary,
    alignItems: 'center', justifyContent: 'center',
  },
  successTitle: { ...typography.headlineLgMobile, color: colors.onSurface },
  successSub: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  receiptMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  metaLabel: { ...typography.labelSm, color: colors.onSurfaceVariant },
  metaValue: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600', marginTop: 1 },
  paidBadge: {
    backgroundColor: 'rgba(0, 107, 95, 0.08)', paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs, borderRadius: radii.full,
  },
  paidBadgeText: { ...typography.labelSm, color: colors.secondary, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.md },
  thickDivider: { height: 2, backgroundColor: colors.outlineVariant, marginVertical: spacing.md, opacity: 0.5 },
  lineItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
  lineDesc: { ...typography.bodyMd, color: colors.onSurface, flex: 1, marginRight: spacing.md },
  lineAmount: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs },
  totalLabel: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  totalValue: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  grandTotalLabel: { ...typography.titleLg, color: colors.onSurface, fontSize: 16 },
  grandTotalValue: { ...typography.titleLg, color: colors.primary, fontWeight: '700' },
  sectionTitle: { ...typography.titleLg, color: colors.onSurface, fontSize: 16, marginBottom: spacing.md },
  paymentMethodRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  paymentIcon: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(23, 92, 211, 0.08)',
    alignItems: 'center', justifyContent: 'center',
  },
  paymentName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  paymentSub: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '400' },
  downloadBtn: {
    height: 48, borderWidth: 1, borderColor: colors.primary, borderRadius: radii.md,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white,
  },
  downloadBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
  homeBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
  },
  homeBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
