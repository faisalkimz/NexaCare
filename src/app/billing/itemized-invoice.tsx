import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const invoiceData = {
  id: 'INV-2026-9042',
  date: 'July 21, 2026',
  dueDate: 'August 04, 2026',
  patient: 'Amina Nansubuga (NX-204831)',
  facility: 'NexaCare Medical Centre — Main Campus',
  insurance: 'Jubilee Health (Plan #JHI-204831-NX)',
};

const items = [
  { code: 'CON-01', desc: 'Cardiology Specialist Consultation (Dr. Okello)', Qty: 1, rate: '120,000', total: '120,000' },
  { code: 'DIAG-04', desc: '12-Lead Electrocardiogram (ECG)', Qty: 1, rate: '80,000', total: '80,000' },
  { code: 'LAB-12', desc: 'Lipid Profile & Serum Electrolytes', Qty: 1, rate: '65,000', total: '65,000' },
  { code: 'PHARM-08', desc: 'Amlodipine 5mg Tablets (30-day supply)', Qty: 1, rate: '15,000', total: '15,000' },
];

export default function ItemizedInvoiceScreen() {
  const router = useRouter();

  const handlePay = () => {
    router.push('/billing/receipt' as any);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `NexaCare Itemized Invoice ${invoiceData.id}\nPatient: ${invoiceData.patient}\nTotal Due: UGX 28,000`,
      });
    } catch {
      Alert.alert('Share', 'Unable to share invoice');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Itemized Invoice</Text>
        <TouchableOpacity onPress={handleShare} style={styles.backBtn}>
          <MaterialIcons name="share" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Invoice Top Card */}
        <View style={styles.card}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.invNumber}>{invoiceData.id}</Text>
              <Text style={styles.invDate}>Issued: {invoiceData.date}</Text>
            </View>
            <View style={styles.unpaidBadge}>
              <Text style={styles.unpaidBadgeText}>Pending Co-Pay</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <Text style={styles.facilityText}>{invoiceData.facility}</Text>
          <Text style={styles.patientText}>Patient: {invoiceData.patient}</Text>
          <Text style={styles.insuranceText}>Coverage: {invoiceData.insurance}</Text>
        </View>

        {/* Itemized Table */}
        <Text style={styles.sectionHeader}>BILLING BREAKDOWN</Text>
        <View style={styles.card}>
          {items.map((item, idx) => (
            <View key={item.code}>
              <View style={styles.itemRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemDesc}>{item.desc}</Text>
                  <Text style={styles.itemCode}>Code: {item.code} • Qty: {item.Qty}</Text>
                </View>
                <Text style={styles.itemTotal}>UGX {item.total}</Text>
              </View>
              {idx < items.length - 1 && <View style={styles.divider} />}
            </View>
          ))}

          <View style={styles.thickDivider} />

          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>Gross Total</Text>
            <Text style={styles.calcValue}>UGX 280,000</Text>
          </View>
          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>Jubilee Insurance Coverage (90%)</Text>
            <Text style={[styles.calcValue, { color: colors.secondary }]}>- UGX 252,000</Text>
          </View>

          <View style={styles.thickDivider} />

          <View style={styles.calcRow}>
            <Text style={styles.dueLabel}>Patient Co-Pay Due</Text>
            <Text style={styles.dueValue}>UGX 28,000</Text>
          </View>
        </View>

        {/* Payment CTA */}
        <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
          <Text style={styles.payBtnText}>Pay UGX 28,000 Now</Text>
          <MaterialIcons name="arrow-forward" size={18} color={colors.white} />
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
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  invNumber: { ...typography.titleLg, color: colors.onSurface, fontWeight: '700' },
  invDate: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  unpaidBadge: { backgroundColor: 'rgba(247, 144, 9, 0.1)', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.full },
  unpaidBadgeText: { ...typography.labelSm, color: colors.warning, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.md },
  thickDivider: { height: 2, backgroundColor: colors.outlineVariant, marginVertical: spacing.md, opacity: 0.5 },
  facilityText: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  patientText: { ...typography.bodyMd, color: colors.onSurfaceVariant, marginTop: 2 },
  insuranceText: { ...typography.bodySm, color: colors.primary, marginTop: 2 },
  sectionHeader: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingVertical: spacing.xs },
  itemDesc: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  itemCode: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  itemTotal: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  calcRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs },
  calcLabel: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  calcValue: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  dueLabel: { ...typography.titleLg, color: colors.onSurface, fontSize: 16 },
  dueValue: { ...typography.titleLg, color: colors.primary, fontWeight: '700' },
  payBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.sm,
  },
  payBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
