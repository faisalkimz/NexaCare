import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

type DeliveryMethod = 'pickup' | 'delivery';

export default function RefillRequestScreen() {
  const router = useRouter();
  const [delivery, setDelivery] = useState<DeliveryMethod>('pickup');

  const handleSubmit = () => {
    Alert.alert(
      'Refill Submitted',
      `Your refill request for Amlodipine 5mg has been submitted.\n\nDelivery: ${delivery === 'pickup' ? 'In-Person Pickup' : 'Home Delivery'}\nEstimated: ${delivery === 'pickup' ? '2 hours' : 'Next day'}`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Refill Request</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Page Title */}
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Refill Request</Text>
          <Text style={styles.pageSubtitle}>A56 — Prescription Renewal</Text>
        </View>

        {/* Medicine Info Card */}
        <View style={styles.card}>
          <View style={styles.medRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.medName}>Amlodipine</Text>
              <Text style={styles.medDose}>5mg • Oral Tablet</Text>
            </View>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>Active Prescription</Text>
            </View>
          </View>

          <View style={styles.metaGrid}>
            <View style={styles.metaBox}>
              <Text style={styles.metaLabel}>Quantity Requested</Text>
              <Text style={styles.metaValue}>30 Days</Text>
            </View>
            <View style={styles.metaBox}>
              <Text style={styles.metaLabel}>Status</Text>
              <View style={styles.statusRow}>
                <MaterialIcons name="check-circle" size={14} color={colors.secondary} />
                <Text style={styles.statusText}>Ready for submission</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Cost Card */}
        <View style={[styles.card, styles.costCard]}>
          <Text style={styles.costTitle}>Estimated Cost</Text>
          <View style={styles.costRow}>
            <Text style={styles.currencyLabel}>UGX</Text>
            <Text style={styles.costAmount}>15,000</Text>
          </View>
          <Text style={styles.costNote}>Includes standard dispensing fees.</Text>
          <View style={styles.costIconWrap}>
            <MaterialIcons name="payments" size={36} color={colors.primary} />
          </View>
        </View>

        {/* Fulfillment Details */}
        <View style={styles.card}>
          <Text style={styles.fulfillTitle}>Fulfillment Details</Text>

          {/* Pharmacy */}
          <Text style={styles.fieldLabel}>Preferred Pharmacy</Text>
          <View style={styles.pharmacyBox}>
            <MaterialIcons name="local-pharmacy" size={22} color={colors.primary} />
            <View>
              <Text style={styles.pharmacyName}>NexaCare Main Pharmacy</Text>
              <Text style={styles.pharmacyAddr}>Ground Floor, Central Wing</Text>
            </View>
          </View>

          {/* Delivery Method */}
          <Text style={[styles.fieldLabel, { marginTop: spacing.lg }]}>Delivery Method</Text>
          <View style={styles.deliveryOptions}>
            <TouchableOpacity
              style={[
                styles.deliveryOption,
                delivery === 'pickup' && styles.deliveryOptionActive,
              ]}
              onPress={() => setDelivery('pickup')}
            >
              <View style={{ flex: 1 }}>
                <View style={styles.deliveryLabelRow}>
                  <MaterialIcons
                    name="storefront"
                    size={16}
                    color={delivery === 'pickup' ? colors.primary : colors.onSurfaceVariant}
                  />
                  <Text style={[styles.deliveryLabel, delivery === 'pickup' && styles.deliveryLabelActive]}>
                    In-Person Pickup
                  </Text>
                </View>
                <Text style={styles.deliveryDetail}>Usually ready in 2 hours</Text>
              </View>
              <MaterialIcons
                name={delivery === 'pickup' ? 'radio-button-checked' : 'radio-button-unchecked'}
                size={22}
                color={delivery === 'pickup' ? colors.primary : colors.outline}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.deliveryOption,
                delivery === 'delivery' && styles.deliveryOptionActive,
              ]}
              onPress={() => setDelivery('delivery')}
            >
              <View style={{ flex: 1 }}>
                <View style={styles.deliveryLabelRow}>
                  <MaterialIcons
                    name="local-shipping"
                    size={16}
                    color={delivery === 'delivery' ? colors.primary : colors.onSurfaceVariant}
                  />
                  <Text style={[styles.deliveryLabel, delivery === 'delivery' && styles.deliveryLabelActive]}>
                    Home Delivery
                  </Text>
                </View>
                <Text style={styles.deliveryDetail}>Next day delivery (+UGX 5,000)</Text>
              </View>
              <MaterialIcons
                name={delivery === 'delivery' ? 'radio-button-checked' : 'radio-button-unchecked'}
                size={22}
                color={delivery === 'delivery' ? colors.primary : colors.outline}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitBtnText}>Submit Refill Request</Text>
            <MaterialIcons name="send" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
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
  backBtn: { padding: spacing.xs },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  pageHeader: {
    marginBottom: spacing.sm,
  },
  pageTitle: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    marginBottom: spacing.xxs,
  },
  pageSubtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  medRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  medName: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    fontSize: 20,
  },
  medDose: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  activeBadge: {
    backgroundColor: 'rgba(137, 245, 227, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(0, 107, 95, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  activeBadgeText: {
    ...typography.labelSm,
    color: colors.secondary,
  },
  metaGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  metaBox: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.md,
    borderRadius: radii.sm,
  },
  metaLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.xxs,
  },
  metaValue: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontSize: 16,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  statusText: {
    ...typography.labelMd,
    color: colors.secondary,
    fontSize: 13,
  },
  costCard: {
    backgroundColor: 'rgba(177, 197, 255, 0.08)',
  },
  costTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    marginBottom: spacing.sm,
  },
  costRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.xs,
    marginBottom: spacing.xxs,
  },
  currencyLabel: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    paddingBottom: 4,
  },
  costAmount: {
    ...typography.headlineLgMobile,
    color: colors.primary,
    fontSize: 28,
    fontWeight: '700',
  },
  costNote: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  costIconWrap: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
    opacity: 0.15,
  },
  fulfillTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    marginBottom: spacing.lg,
  },
  fieldLabel: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.sm,
  },
  pharmacyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radii.sm,
    backgroundColor: colors.white,
  },
  pharmacyName: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  pharmacyAddr: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 1,
  },
  deliveryOptions: {
    gap: spacing.md,
  },
  deliveryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radii.sm,
    backgroundColor: colors.white,
  },
  deliveryOptionActive: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  deliveryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  deliveryLabel: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  deliveryLabelActive: {
    color: colors.primary,
  },
  deliveryDetail: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
    marginLeft: 24,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  cancelBtnText: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  submitBtn: {
    flex: 2,
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: radii.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  submitBtnText: {
    ...typography.labelMd,
    color: colors.white,
    fontWeight: '700',
  },
});
