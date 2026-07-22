import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function HypertensionDASHScreen() {
  const router = useRouter();
  const [dailySodium] = useState(1450); // mg (Target <2000mg)

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hypertension & DASH Diet</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.sodiumCard}>
          <FontAwesome5 name="heartbeat" size={28} color={colors.primaryContainer} />
          <View style={styles.sodiumMeta}>
            <Text style={styles.sodiumTitle}>Daily Sodium Intake: {dailySodium} mg</Text>
            <Text style={styles.sodiumSub}>Goal: Under 2,000 mg / day for optimal BP management</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>DASH Diet Meal Recommendations</Text>
        <View style={styles.card}>
          <Text style={styles.itemTitle}>✓ High Potassium Foods</Text>
          <Text style={styles.itemSub}>Bananas, spinach, avocados, and sweet potatoes help flush excess sodium.</Text>

          <Text style={[styles.itemTitle, { marginTop: spacing.md }]}>✓ Magnesium & Calcium Boost</Text>
          <Text style={styles.itemSub}>Low-fat dairy, almonds, and whole grains relax vascular smooth muscle.</Text>
        </View>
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
  sodiumCard: {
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
  sodiumMeta: {
    flex: 1,
  },
  sodiumTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  sodiumSub: {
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
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  itemTitle: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.success,
  },
  itemSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 18,
  },
});
