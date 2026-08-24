import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import * as Haptics from 'expo-haptics';

export default function EmergencyServicesHubScreen() {
  const router = useRouter();
  const [isDispatched, setIsDispatched] = useState<boolean>(false);
  const [eta, setEta] = useState<number>(8);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Pulse animation for SOS button ring
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.25,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  // ETA countdown simulation
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isDispatched && eta > 1) {
      timer = setInterval(() => {
        setEta((prev) => prev - 1);
      }, 60000); // Reduce every minute
    }
    return () => clearInterval(timer);
  }, [isDispatched, eta]);

  const handleRequestAmbulance = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setIsDispatched(true);
  };

  const handleCallHotline = (number: string, name: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const phoneUrl = `tel:${number.replace(/\s+/g, '')}`;
    Linking.canOpenURL(phoneUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(phoneUrl);
        } else {
          Alert.alert('Calling Emergency Hotline', `Dialing ${name}: ${number}`);
        }
      })
      .catch(() => {
        Alert.alert('Calling Emergency Hotline', `Dialing ${name}: ${number}`);
      });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency Services</Text>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => handleCallHotline('+256800111999', 'NexaCare ER Desk')}
        >
          <MaterialIcons name="phone-in-talk" size={22} color={colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Urgent Alert Banner */}
        <View style={styles.alertBanner}>
          <MaterialIcons name="emergency" size={28} color={colors.white} />
          <View style={styles.alertTextContainer}>
            <Text style={styles.alertTitle}>NexaCare 24/7 ER Response</Text>
            <Text style={styles.alertSub}>Immediate paramedic dispatch and priority ER triage.</Text>
          </View>
        </View>

        {/* SOS Pulse Trigger Circle */}
        <View style={styles.sosContainer}>
          <Animated.View
            style={[
              styles.sosOuterRing,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          />
          <TouchableOpacity
            style={styles.sosButton}
            onPress={handleRequestAmbulance}
            activeOpacity={0.85}
          >
            <MaterialIcons name="local-hospital" size={48} color={colors.white} />
            <Text style={styles.sosText}>{isDispatched ? 'DISPATCHED' : 'TAP FOR SOS'}</Text>
          </TouchableOpacity>
          <Text style={styles.locationText}>📍 Current Location: Kampala, Uganda (GPS Active)</Text>
        </View>

        {/* Live Ambulance Dispatch Tracker (When Triggered) */}
        {isDispatched && (
          <View style={styles.dispatchCard}>
            <View style={styles.dispatchHeader}>
              <View style={styles.dispatchIconBg}>
                <MaterialIcons name="airport-shuttle" size={24} color={colors.critical} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.dispatchTitle}>Ambulance En Route</Text>
                <Text style={styles.dispatchSub}>Unit #04 • Vehicle UBE 481X</Text>
              </View>
              <View style={styles.etaBadge}>
                <Text style={styles.etaText}>{eta} MIN ETA</Text>
              </View>
            </View>

            <View style={styles.paramedicRow}>
              <MaterialIcons name="person" size={20} color={colors.onSurfaceVariant} />
              <Text style={styles.paramedicText}>Lead Paramedic: Nurse Grace Achieng</Text>
            </View>

            <TouchableOpacity
              style={styles.callDriverBtn}
              onPress={() => handleCallHotline('+256770000111', 'Ambulance Driver')}
            >
              <MaterialIcons name="call" size={18} color={colors.white} />
              <Text style={styles.callDriverText}>Call Ambulance Driver</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick Emergency Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Direct Hotlines</Text>

          <TouchableOpacity
            style={styles.hotlineCard}
            onPress={() => handleCallHotline('+256800111999', 'NexaCare ER Desk')}
          >
            <View style={[styles.hotlineIconBg, { backgroundColor: 'rgba(217, 45, 32, 0.12)' }]}>
              <MaterialIcons name="phone" size={24} color={colors.critical} />
            </View>
            <View style={styles.hotlineInfo}>
              <Text style={styles.hotlineName}>NexaCare ER Desk</Text>
              <Text style={styles.hotlineNum}>+256 800 111 999 (Toll Free)</Text>
            </View>
            <MaterialIcons name="arrow-forward" size={20} color={colors.critical} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.hotlineCard}
            onPress={() => handleCallHotline('+256800222888', 'Poison & Trauma Hotline')}
          >
            <View style={[styles.hotlineIconBg, { backgroundColor: 'rgba(247, 144, 9, 0.12)' }]}>
              <MaterialIcons name="medical-services" size={24} color={colors.warning} />
            </View>
            <View style={styles.hotlineInfo}>
              <Text style={styles.hotlineName}>Poison & Trauma Hotline</Text>
              <Text style={styles.hotlineNum}>+256 800 222 888</Text>
            </View>
            <MaterialIcons name="arrow-forward" size={20} color={colors.warning} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.hotlineCard}
            onPress={() => router.push('/care/symptoms' as any)}
          >
            <View style={[styles.hotlineIconBg, { backgroundColor: 'rgba(23, 92, 211, 0.12)' }]}>
              <MaterialIcons name="health-and-safety" size={24} color={colors.primaryContainer} />
            </View>
            <View style={styles.hotlineInfo}>
              <Text style={styles.hotlineName}>Symptom Triage Checker</Text>
              <Text style={styles.hotlineNum}>Evaluate urgency level online</Text>
            </View>
            <MaterialIcons name="arrow-forward" size={20} color={colors.primaryContainer} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#041329', // Deep emergency navy
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.white,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.critical,
    padding: spacing.md,
    borderRadius: radii.xl,
    gap: spacing.md,
    ...shadows.md,
  },
  alertTextContainer: {
    flex: 1,
  },
  alertTitle: {
    ...typography.titleMd,
    color: colors.white,
  },
  alertSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
  },
  sosContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  sosOuterRing: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(217, 45, 32, 0.25)',
  },
  sosButton: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.critical,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    ...shadows.lg,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  sosText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '800',
    fontSize: 13,
  },
  locationText: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginTop: spacing.lg,
  },
  dispatchCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.md,
  },
  dispatchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dispatchIconBg: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: 'rgba(217, 45, 32, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dispatchTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  dispatchSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  etaBadge: {
    backgroundColor: colors.critical,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  etaText: {
    ...typography.labelSm,
    color: colors.white,
    fontSize: 11,
    fontWeight: '800',
  },
  paramedicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerLow,
  },
  paramedicText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  callDriverBtn: {
    height: 44,
    backgroundColor: colors.critical,
    borderRadius: radii.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  callDriverText: {
    ...typography.labelMd,
    color: colors.white,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    ...typography.titleMd,
    color: colors.white,
  },
  hotlineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: radii.xl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    gap: spacing.md,
  },
  hotlineIconBg: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hotlineInfo: {
    flex: 1,
  },
  hotlineName: {
    ...typography.titleMd,
    fontSize: 15,
    color: colors.white,
  },
  hotlineNum: {
    ...typography.bodySm,
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
});
