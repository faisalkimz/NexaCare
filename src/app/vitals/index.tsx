import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function VitalsDashboardScreen() {
  const router = useRouter();

  const [vitals] = useState([
    {
      id: 'bp',
      name: 'Blood Pressure',
      value: '120/80',
      unit: 'mmHg',
      status: 'Normal',
      statusColor: colors.success,
      icon: 'heartbeat',
      time: '10 mins ago',
      trend: '-2% vs last week',
    },
    {
      id: 'hr',
      name: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      status: 'Normal',
      statusColor: colors.success,
      icon: 'heart',
      time: '15 mins ago',
      trend: 'Resting steady',
    },
    {
      id: 'spo2',
      name: 'Oxygen Saturation',
      value: '98',
      unit: '%',
      status: 'Optimal',
      statusColor: colors.success,
      icon: 'lungs',
      time: '1 hour ago',
      trend: '98-99% range',
    },
    {
      id: 'glucose',
      name: 'Blood Sugar',
      value: '105',
      unit: 'mg/dL',
      status: 'Elevated',
      statusColor: '#F59E0B',
      icon: 'tint',
      time: 'Fasting 8:00 AM',
      trend: '+5 mg/dL',
    },
    {
      id: 'temp',
      name: 'Body Temperature',
      value: '36.6',
      unit: '°C',
      status: 'Normal',
      statusColor: colors.success,
      icon: 'thermometer-half',
      time: '3 hours ago',
      trend: 'Afebril',
    },
  ]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vitals & Health Metrics</Text>
        <TouchableOpacity onPress={() => router.push('/vitals/add' as any)} style={styles.addBtn}>
          <MaterialIcons name="add" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Device Sync Status Banner */}
        <View style={styles.syncCard}>
          <View style={styles.syncRow}>
            <Ionicons name="bluetooth" size={22} color={colors.primaryContainer} />
            <View style={styles.syncMeta}>
              <Text style={styles.syncTitle}>Omron Smart BP & Apple Watch Connected</Text>
              <Text style={styles.syncSub}>Last auto-synced today at 10:14 AM</Text>
            </View>
          </View>
        </View>

        {/* Action Grid */}
        <View style={styles.quickNavRow}>
          <TouchableOpacity 
            style={styles.quickNavCard}
            onPress={() => router.push('/vitals/add' as any)}
          >
            <MaterialIcons name="note-add" size={24} color={colors.primaryContainer} />
            <Text style={styles.quickNavText}>Log Vitals</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickNavCard}
            onPress={() => router.push('/vitals/analytics' as any)}
          >
            <MaterialIcons name="insights" size={24} color={colors.secondary} />
            <Text style={styles.quickNavText}>Analytics & PDF</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Latest Biometric Readings</Text>

        {vitals.map((item) => (
          <View key={item.id} style={styles.vitalCard}>
            <View style={styles.vitalHeader}>
              <View style={styles.iconCircle}>
                <FontAwesome5 name={item.icon} size={18} color={colors.primaryContainer} />
              </View>
              <View style={styles.vitalMeta}>
                <Text style={styles.vitalName}>{item.name}</Text>
                <Text style={styles.vitalTime}>{item.time}</Text>
              </View>
              <View style={[styles.statusPill, { backgroundColor: `${item.statusColor}15` }]}>
                <Text style={[styles.statusText, { color: item.statusColor }]}>{item.status}</Text>
              </View>
            </View>

            <View style={styles.valueRow}>
              <Text style={styles.valueText}>{item.value}</Text>
              <Text style={styles.unitText}>{item.unit}</Text>
            </View>

            <View style={styles.trendRow}>
              <MaterialIcons name="show-chart" size={16} color={colors.onSurfaceVariant} />
              <Text style={styles.trendText}>{item.trend}</Text>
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
  addBtn: {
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
    paddingBottom: spacing.xxxl,
  },
  syncCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  syncMeta: {
    flex: 1,
  },
  syncTitle: {
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  syncSub: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  quickNavRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  quickNavCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  quickNavText: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  vitalCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  vitalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(14, 116, 144, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vitalMeta: {
    marginLeft: spacing.md,
    flex: 1,
  },
  vitalName: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  vitalTime: {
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
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  valueText: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.onSurface,
  },
  unitText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    fontWeight: '600',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  trendText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
});
