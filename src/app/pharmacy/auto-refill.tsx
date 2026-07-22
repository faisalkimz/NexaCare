import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function PrescriptionAutoRefillScreen() {
  const router = useRouter();

  const [subscriptions, setSubscriptions] = useState([
    {
      id: '1',
      medication: 'Metformin 500mg (60 Tablets)',
      frequency: 'Every 30 Days',
      nextDelivery: 'August 1, 2026',
      enabled: true,
      address: 'Plot 45, Acacia Avenue, Kololo',
    },
    {
      id: '2',
      medication: 'Atorvastatin 20mg (30 Tablets)',
      frequency: 'Every 30 Days',
      nextDelivery: 'August 14, 2026',
      enabled: true,
      address: 'Plot 45, Acacia Avenue, Kololo',
    },
    {
      id: '3',
      medication: 'Ventolin Inhaler (100mcg)',
      frequency: 'Every 60 Days',
      nextDelivery: 'September 10, 2026',
      enabled: false,
      address: 'Plot 45, Acacia Avenue, Kololo',
    },
  ]);

  const toggleSubscription = (id: string) => {
    setSubscriptions(
      subscriptions.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const handleAddNewAutoRefill = () => {
    Alert.alert('Add Prescription to Auto-Refill', 'Selecting active prescription from NexaCare pharmacy records...');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Prescription Auto-Refill</Text>
        <TouchableOpacity onPress={handleAddNewAutoRefill} style={styles.backBtn}>
          <MaterialIcons name="add" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <FontAwesome5 name="shipping-fast" size={26} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>Never Run Out of Medication</Text>
            <Text style={styles.bannerSub}>Automated home dispatch 5 days before your current supply runs out.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Active Delivery Subscriptions</Text>

        {subscriptions.map((sub) => (
          <View key={sub.id} style={styles.subCard}>
            <View style={styles.subHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.medTitle}>{sub.medication}</Text>
                <Text style={styles.freqText}>{sub.frequency} • Next: {sub.nextDelivery}</Text>
              </View>
              <Switch
                value={sub.enabled}
                onValueChange={() => toggleSubscription(sub.id)}
                trackColor={{ true: colors.primaryContainer }}
              />
            </View>

            <View style={styles.addressRow}>
              <Ionicons name="location" size={16} color={colors.secondary} />
              <Text style={styles.addressText}>{sub.address}</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.addBtn} onPress={handleAddNewAutoRefill}>
          <MaterialIcons name="add-circle" size={20} color={colors.white} />
          <Text style={styles.addBtnText}>Setup New Auto-Refill</Text>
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
  bannerCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  bannerMeta: {
    flex: 1,
  },
  bannerTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  bannerSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  subCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  medTitle: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  freqText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  addressText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  addBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  addBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
