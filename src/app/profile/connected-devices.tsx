import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function ConnectedDevicesScreen() {
  const router = useRouter();

  const [devices] = useState([
    {
      name: 'Omron Evolv BP Monitor',
      category: 'Blood Pressure Monitor',
      status: 'Connected',
      battery: '88%',
      lastSync: '10 mins ago',
      icon: 'heartbeat',
      connected: true,
    },
    {
      name: 'Apple Watch Series 9',
      category: 'Heart Rate & ECG Wearable',
      status: 'Connected',
      battery: '94%',
      lastSync: 'Live Background Sync',
      icon: 'apple',
      connected: true,
    },
    {
      name: 'Dexcom G7 CGM',
      category: 'Continuous Glucose Monitor',
      status: 'Disconnected',
      battery: '12%',
      lastSync: '2 days ago',
      icon: 'tint',
      connected: false,
    },
  ]);

  const handlePairNewDevice = () => {
    Alert.alert('Pair New Health IoT Device', 'Scanning for nearby Bluetooth Low Energy (BLE) medical monitors...');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Connected Health Devices</Text>
        <TouchableOpacity onPress={handlePairNewDevice} style={styles.backBtn}>
          <MaterialIcons name="bluetooth-searching" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <Ionicons name="bluetooth" size={28} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>Wearables & Smart Sensors</Text>
            <Text style={styles.bannerSub}>Automatically sync continuous vitals telemetry with your electronic health record.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Linked Medical Monitors</Text>

        {devices.map((d, i) => (
          <View key={i} style={styles.deviceCard}>
            <View style={styles.deviceHeader}>
              <View style={styles.iconBox}>
                <FontAwesome5 name={d.icon} size={20} color={colors.primaryContainer} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.deviceName}>{d.name}</Text>
                <Text style={styles.deviceCat}>{d.category}</Text>
              </View>
              <View style={[styles.statusPill, { backgroundColor: d.connected ? 'rgba(16, 185, 129, 0.15)' : colors.surfaceContainer }]}>
                <Text style={[styles.statusText, { color: d.connected ? colors.success : colors.onSurfaceVariant }]}>{d.status}</Text>
              </View>
            </View>

            <View style={styles.deviceFooter}>
              <Text style={styles.metaText}>Battery: {d.battery}</Text>
              <Text style={styles.metaText}>{d.lastSync}</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.pairBtn} onPress={handlePairNewDevice}>
          <Ionicons name="add-circle" size={22} color={colors.white} />
          <Text style={styles.pairBtnText}>Pair New Bluetooth Device</Text>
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
  deviceCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(14, 116, 144, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceName: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  deviceCat: {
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
  deviceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  metaText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  pairBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  pairBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
