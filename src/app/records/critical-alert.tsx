import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function CriticalAlertScreen() {
  const router = useRouter();

  const handleCallDoctor = () => {
    Linking.openURL('tel:+256770123456').catch(() => {
      Alert.alert('Calling Doctor', 'Calling Dr. Daniel Okello at +256 770 123456');
    });
  };

  const handleCallEmergency = () => {
    router.push('/care/ambulance-tracker' as any);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Critical Alert</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Urgent Alert Banner */}
        <View style={styles.alertBanner}>
          <View style={styles.alertHeader}>
            <View style={styles.alertIconBg}>
              <MaterialIcons name="warning" size={28} color={colors.white} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.alertBadge}>URGENT CLINICAL NOTICE</Text>
              <Text style={styles.alertTitle}>Critical Result Flagged</Text>
            </View>
          </View>
          <Text style={styles.alertMessage}>
            A vital diagnostic result requires immediate medical attention. Your attending physician has been automatically notified.
          </Text>
        </View>

        {/* Flagged Result Details */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>TEST DETAILS</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Test Name</Text>
            <Text style={styles.metaValue}>Serum Potassium (K+)</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Observed Value</Text>
            <Text style={[styles.metaValue, { color: colors.error, fontWeight: '700' }]}>6.2 mmol/L (HIGH)</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Normal Reference Range</Text>
            <Text style={styles.metaValue}>3.5 – 5.1 mmol/L</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Sample Date & Time</Text>
            <Text style={styles.metaValue}>Today, 11:20 AM</Text>
          </View>
        </View>

        {/* Physician Direct Contact */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>ATTENDING PHYSICIAN</Text>
          <View style={styles.docRow}>
            <View style={styles.docAvatar}>
              <Text style={styles.docAvatarText}>DO</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.docName}>Dr. Daniel Okello</Text>
              <Text style={styles.docSpec}>Cardiologist • NexaCare Main Campus</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.callDoctorBtn} onPress={handleCallDoctor}>
            <MaterialIcons name="call" size={20} color={colors.white} />
            <Text style={styles.callDoctorText}>Call Dr. Okello Now</Text>
          </TouchableOpacity>
        </View>

        {/* Emergency Escalation Button */}
        <TouchableOpacity style={styles.emergencyBtn} onPress={handleCallEmergency}>
          <MaterialIcons name="local-shipping" size={22} color={colors.white} />
          <Text style={styles.emergencyBtnText}>Dispatch Emergency Ambulance</Text>
        </TouchableOpacity>

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <MaterialIcons name="info" size={20} color={colors.primary} />
          <Text style={styles.instructionText}>
            If you experience muscle weakness, chest pain, or fluttering heartbeats, do not wait for a callback. Seek immediate emergency care.
          </Text>
        </View>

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
  alertBanner: {
    backgroundColor: colors.error, borderRadius: radii.lg, padding: spacing.lg, gap: spacing.md, ...shadows.md,
  },
  alertHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  alertIconBg: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  alertBadge: { ...typography.labelSm, color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase', letterSpacing: 1 },
  alertTitle: { ...typography.headlineLgMobile, color: colors.white, fontSize: 20 },
  alertMessage: { ...typography.bodyMd, color: colors.white, lineHeight: 22 },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  sectionHeader: { ...typography.labelSm, color: colors.outline, textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.md },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  metaLabel: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  metaValue: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.xs },
  docRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md },
  docAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  docAvatarText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  docName: { ...typography.titleLg, color: colors.onSurface, fontSize: 16 },
  docSpec: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 1 },
  callDoctorBtn: {
    height: 48, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs,
  },
  callDoctorText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  emergencyBtn: {
    height: 52, backgroundColor: colors.error, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, ...shadows.sm,
  },
  emergencyBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  instructionsCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: 'rgba(23, 92, 211, 0.08)',
    padding: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: 'rgba(23, 92, 211, 0.2)',
  },
  instructionText: { ...typography.bodySm, color: colors.onSurface, flex: 1, lineHeight: 20 },
});
