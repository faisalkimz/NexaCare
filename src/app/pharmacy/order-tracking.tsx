import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface TrackingStep {
  title: string;
  desc: string;
  time: string;
  done: boolean;
  current?: boolean;
}

const trackingSteps: TrackingStep[] = [
  { title: 'Order Confirmed', desc: 'Amlodipine 5mg (90-day) verified by pharmacist', time: '09:15 AM', done: true },
  { title: 'Packaging', desc: 'Central Pharmacy Dispensing Desk', time: '09:40 AM', done: true },
  { title: 'Quality Review', desc: 'Pharmacist cross-check with prescription', time: '10:05 AM', done: true, current: true },
  { title: 'Ready for Pickup', desc: 'NexaCare Main Pharmacy — Counter #2', time: 'Est. 10:30 AM', done: false },
];

export default function MedicineOrderTrackingScreen() {
  const router = useRouter();
  const [deliveryMode, setDeliveryMode] = useState<'pickup' | 'delivery'>('pickup');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Tracking</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Order Summary */}
        <View style={styles.card}>
          <View style={styles.orderHeader}>
            <View>
              <Text style={styles.orderId}>ORD-NX-7291</Text>
              <Text style={styles.orderDate}>Placed: July 21, 2026</Text>
            </View>
            <View style={styles.statusPill}>
              <View style={styles.pulseDot} />
              <Text style={styles.statusText}>In Progress</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.medRow}>
            <View style={styles.pillIcon}>
              <MaterialIcons name="medication" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.medName}>Amlodipine Besylate 5mg</Text>
              <Text style={styles.medMeta}>90-day supply • Prescribed by Dr. Okello</Text>
            </View>
          </View>
        </View>

        {/* Delivery Toggle */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, deliveryMode === 'pickup' && styles.toggleBtnActive]}
            onPress={() => setDeliveryMode('pickup')}
          >
            <MaterialIcons name="storefront" size={18} color={deliveryMode === 'pickup' ? colors.white : colors.onSurfaceVariant} />
            <Text style={[styles.toggleText, deliveryMode === 'pickup' && styles.toggleTextActive]}>Pickup</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, deliveryMode === 'delivery' && styles.toggleBtnActive]}
            onPress={() => setDeliveryMode('delivery')}
          >
            <MaterialIcons name="local-shipping" size={18} color={deliveryMode === 'delivery' ? colors.white : colors.onSurfaceVariant} />
            <Text style={[styles.toggleText, deliveryMode === 'delivery' && styles.toggleTextActive]}>Delivery</Text>
          </TouchableOpacity>
        </View>

        {/* Live Tracking Timeline */}
        <Text style={styles.sectionTitle}>ORDER PROGRESS</Text>
        <View style={styles.card}>
          {trackingSteps.map((step, idx) => (
            <View key={idx} style={styles.stepRow}>
              <View style={styles.stepCol}>
                <View style={[
                  styles.stepCircle,
                  step.done && styles.stepDone,
                  step.current && styles.stepCurrent,
                ]}>
                  {step.done && <MaterialIcons name="check" size={14} color={colors.white} />}
                </View>
                {idx < trackingSteps.length - 1 && (
                  <View style={[styles.stepLine, step.done && styles.stepLineDone]} />
                )}
              </View>
              <View style={styles.stepContent}>
                <View style={styles.stepTitleRow}>
                  <Text style={[styles.stepTitle, step.current && styles.stepTitleCurrent]}>
                    {step.title}
                  </Text>
                  <Text style={styles.stepTime}>{step.time}</Text>
                </View>
                <Text style={styles.stepDesc}>{step.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Location Info */}
        {deliveryMode === 'pickup' ? (
          <View style={styles.locationCard}>
            <MaterialIcons name="location-on" size={22} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.locTitle}>Pickup Location</Text>
              <Text style={styles.locText}>NexaCare Main Pharmacy, Counter #2, Ground Floor</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/care/navigation' as any)}>
              <MaterialIcons name="directions" size={22} color={colors.primary} />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.locationCard}>
            <MaterialIcons name="home" size={22} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.locTitle}>Delivery Address</Text>
              <Text style={styles.locText}>Plot 14, Acacia Avenue, Kololo, Kampala</Text>
            </View>
          </View>
        )}

        <TouchableOpacity
          style={styles.supportBtn}
          onPress={() => Alert.alert('Pharmacy Support', 'Connecting to NexaCare Pharmacy helpline...')}
        >
          <MaterialIcons name="support-agent" size={20} color={colors.primary} />
          <Text style={styles.supportBtnText}>Contact Pharmacy Support</Text>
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
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  orderId: { ...typography.titleLg, color: colors.onSurface, fontWeight: '700' },
  orderDate: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  statusPill: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, backgroundColor: 'rgba(23, 92, 211, 0.08)', paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs, borderRadius: radii.full },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },
  statusText: { ...typography.labelSm, color: colors.primary, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.md },
  medRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  pillIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(23, 92, 211, 0.08)', alignItems: 'center', justifyContent: 'center' },
  medName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  medMeta: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  toggleRow: { flexDirection: 'row', gap: spacing.sm },
  toggleBtn: {
    flex: 1, height: 44, borderRadius: radii.md, borderWidth: 1, borderColor: colors.outlineVariant,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white,
  },
  toggleBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  toggleText: { ...typography.labelMd, color: colors.onSurfaceVariant },
  toggleTextActive: { color: colors.white, fontWeight: '700' },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  stepRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  stepCol: { alignItems: 'center', width: 24 },
  stepCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.surfaceContainerHigh, alignItems: 'center', justifyContent: 'center' },
  stepDone: { backgroundColor: colors.secondary },
  stepCurrent: { backgroundColor: colors.primary, borderWidth: 3, borderColor: 'rgba(23, 92, 211, 0.2)' },
  stepLine: { width: 2, flex: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: 4 },
  stepLineDone: { backgroundColor: colors.secondary },
  stepContent: { flex: 1 },
  stepTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stepTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, fontWeight: '600' },
  stepTitleCurrent: { color: colors.primary, fontWeight: '700' },
  stepTime: { ...typography.labelSm, color: colors.outline },
  stepDesc: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  locationCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.white,
    padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  locTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  locText: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  supportBtn: {
    height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primary, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white,
  },
  supportBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
});
