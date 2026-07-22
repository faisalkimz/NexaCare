import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function AsthmaActionPlanScreen() {
  const router = useRouter();
  const [pefValue] = useState(480); // L/min

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Asthma Action Plan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Current Zone Card */}
        <View style={[styles.zoneCard, { backgroundColor: colors.success }]}>
          <FontAwesome5 name="lungs" size={32} color={colors.white} />
          <Text style={styles.zoneTitle}>GREEN ZONE: GOOD CONTROL</Text>
          <Text style={styles.zoneSub}>Peak Flow: {pefValue} L/min (Over 80% Personal Best)</Text>
          <Text style={styles.zoneAction}>Take daily controller inhaler (Fluticasone 100mcg 2 puffs AM/PM).</Text>
        </View>

        <Text style={styles.sectionTitle}>Emergency Rescue Guidance</Text>

        <View style={styles.card}>
          <View style={styles.zoneHeaderRow}>
            <View style={[styles.dot, { backgroundColor: '#F59E0B' }]} />
            <Text style={styles.zoneHeaderTitle}>Yellow Zone (Caution: 50-80%)</Text>
          </View>
          <Text style={styles.zoneText}>Take 2-4 puffs Ventolin (Albuterol) rescue inhaler every 20 mins for up to 1 hour.</Text>

          <View style={styles.divider} />

          <View style={styles.zoneHeaderRow}>
            <View style={[styles.dot, { backgroundColor: colors.error }]} />
            <Text style={styles.zoneHeaderTitle}>Red Zone (Medical Alert: Under 50%)</Text>
          </View>
          <Text style={styles.zoneText}>Take 4 puffs rescue inhaler immediately and call NexaCare ER Hotline.</Text>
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
  zoneCard: {
    borderRadius: radii.md,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.sm,
    gap: spacing.xs,
  },
  zoneTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
    marginTop: spacing.xs,
  },
  zoneSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  zoneAction: {
    ...typography.labelSm,
    color: colors.white,
    marginTop: spacing.xs,
    textAlign: 'center',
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
    gap: spacing.xs,
  },
  zoneHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  zoneHeaderTitle: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  zoneText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 18,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.outlineVariant,
    marginVertical: spacing.sm,
  },
});
