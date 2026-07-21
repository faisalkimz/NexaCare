import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import Svg, { Rect, Path, Circle, Text as SvgText } from 'react-native-svg';

export default function AmbulanceTrackerScreen() {
  const router = useRouter();
  const [eta] = useState(8);
  const [logs] = useState([
    { time: '01:05 PM', message: 'Ambulance is navigating Wandegeya traffic', active: true },
    { time: '01:03 PM', message: 'Ambulance departed Wandegeya dispatch station', active: false },
    { time: '01:02 PM', message: 'Emergency dispatch order confirmed', active: false },
  ]);

  const handleCallDriver = () => {
    Linking.openURL('tel:+256770123456').catch(() => {
      Alert.alert('Calling Driver', 'Simulating call to driver Stephen Ssewankambo at +256 770 123456');
    });
  };

  const handleCancelRequest = () => {
    Alert.alert(
      'Cancel Dispatch',
      'Are you sure you want to cancel the emergency ambulance dispatch request?',
      [
        { text: 'No, Keep Dispatch', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            router.back();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ambulance Dispatch</Text>
        <TouchableOpacity onPress={handleCallDriver} style={styles.backBtn}>
          <MaterialIcons name="phone" size={22} color={colors.secondary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Transit Status Header */}
        <View style={styles.statusHeaderCard}>
          <View style={styles.statusRow}>
            <View style={styles.dispatchPill}>
              <Text style={styles.dispatchPillText}>DISPATCHED</Text>
            </View>
            <Text style={styles.etaText}>ETA: {eta} MINS</Text>
          </View>
          <Text style={styles.statusSub}>Paramedics are en route to your registered location.</Text>
        </View>

        {/* Map Layout Mockup (Kampala Map simulation) */}
        <View style={styles.mapCard}>
          <Svg width="100%" height="240" viewBox="0 0 320 240">
            {/* Map terrain grid base */}
            <Rect x="0" y="0" width="320" height="240" rx="8" fill="#e2e8f0" />
            
            {/* Roads */}
            <Path d="M0,80 L320,80" stroke="#f8fafc" strokeWidth="16" fill="none" />
            <Path d="M120,0 L120,240" stroke="#f8fafc" strokeWidth="16" fill="none" />
            <Path d="M0,180 L320,100" stroke="#f8fafc" strokeWidth="10" fill="none" />

            {/* Wandegeya roundabout */}
            <Circle cx="120" cy="80" r="28" fill="#e2e8f0" stroke="#f8fafc" strokeWidth="6" />

            {/* Destination Marker (Patient Home) */}
            <Circle cx="40" cy="80" r="16" fill="none" stroke={colors.secondary} strokeWidth="2" />
            <Circle cx="40" cy="80" r="6" fill={colors.secondary} />
            <SvgText x="40" y="60" fontSize="10" fill={colors.onSurface} textAnchor="middle" fontWeight="bold">Amina (Home)</SvgText>

            {/* Start Marker (Hospital Dispatch) */}
            <Circle cx="240" cy="160" r="8" fill={colors.primaryContainer} />
            <SvgText x="240" y="150" fontSize="9" fill={colors.onSurface} textAnchor="middle" fontWeight="600">Hospital Depot</SvgText>

            {/* Route path line */}
            <Path
              d="M 240 160 L 120 120 L 120 80 L 40 80"
              fill="none"
              stroke={colors.primaryContainer}
              strokeWidth="4"
              strokeDasharray="5,3"
            />

            {/* Ambulance Car Pin */}
            <Circle cx="120" cy="100" r="12" fill={colors.error} />
            <SvgText x="120" y="103" fontSize="8" fill={colors.white} textAnchor="middle" fontWeight="bold">🚑</SvgText>
          </Svg>
          <View style={styles.mapMeta}>
            <MaterialIcons name="room" size={16} color={colors.secondary} />
            <Text style={styles.locationLabel}>Registered Address: Kampala, Uganda</Text>
          </View>
        </View>

        {/* Driver/Crew Profile Card */}
        <View style={styles.crewCard}>
          <Text style={styles.sectionTitle}>Ambulance Crew</Text>
          <View style={styles.crewHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>SS</Text>
            </View>
            <View style={styles.crewMeta}>
              <Text style={styles.driverName}>Stephen Ssewankambo</Text>
              <Text style={styles.vehiclePlate}>Toyota HiAce • UG-3849M</Text>
              <Text style={styles.crewNote}>Senior Nurse: Grace Achieng en route</Text>
            </View>
          </View>
          
          <View style={styles.crewActions}>
            <TouchableOpacity style={styles.actionBtnCall} onPress={handleCallDriver}>
              <MaterialIcons name="call" size={18} color={colors.white} />
              <Text style={styles.actionBtnCallText}>Call Driver</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtnCancel} onPress={handleCancelRequest}>
              <Text style={styles.actionBtnCancelText}>Cancel Request</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Live Dispatch Event Logs */}
        <View style={styles.logsCard}>
          <Text style={styles.sectionTitle}>Real-time Activity Logs</Text>
          {logs.map((log, idx) => (
            <View key={idx} style={styles.logItem}>
              <View style={styles.logIconCol}>
                <Circle cx="6" cy="6" r="4" fill={log.active ? colors.success : colors.outline} />
                {idx < logs.length - 1 && <View style={styles.logLine} />}
              </View>
              <View style={styles.logContentCol}>
                <Text style={[styles.logMessage, log.active && styles.logActiveText]}>
                  {log.message}
                </Text>
                <Text style={styles.logTime}>{log.time}</Text>
              </View>
            </View>
          ))}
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
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  statusHeaderCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  dispatchPill: {
    backgroundColor: 'rgba(217, 45, 32, 0.08)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  dispatchPillText: {
    ...typography.labelSm,
    color: colors.error,
    fontWeight: '700',
  },
  etaText: {
    ...typography.titleLg,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  statusSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 18,
  },
  mapCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  mapMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  locationLabel: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontWeight: '600',
  },
  crewCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  sectionTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  crewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
  },
  crewMeta: {
    marginLeft: spacing.md,
    flex: 1,
  },
  driverName: {
    ...typography.bodyLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  vehiclePlate: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginVertical: 1,
  },
  crewNote: {
    ...typography.labelSm,
    color: colors.secondary,
    fontWeight: '600',
  },
  crewActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionBtnCall: {
    flex: 1,
    height: 44,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  actionBtnCallText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
  actionBtnCancel: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  actionBtnCancelText: {
    ...typography.labelLg,
    color: colors.onSurfaceVariant,
    fontWeight: '700',
  },
  logsCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  logItem: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  logIconCol: {
    alignItems: 'center',
    width: 12,
  },
  logLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.outlineVariant,
    marginVertical: 4,
  },
  logContentCol: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  logMessage: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  logActiveText: {
    color: colors.onSurface,
    fontWeight: '600',
  },
  logTime: {
    ...typography.labelSm,
    color: colors.outline,
    marginTop: 2,
  },
});
