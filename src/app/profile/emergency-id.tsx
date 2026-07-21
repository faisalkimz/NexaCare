import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const emergencyData = {
  name: 'Amina Nansubuga',
  dob: 'March 14, 1992 (Age 34)',
  bloodGroup: 'O+',
  organDonor: 'Yes (Registered)',
  allergies: ['Penicillin (Anaphylaxis)', 'Peanuts (Mild)'],
  conditions: ['Essential Hypertension'],
  primaryContact: { name: 'Sarah Kind (Mother)', phone: '+256 770 987654' },
  physician: { name: 'Dr. Daniel Okello', phone: '+256 770 123456' },
};

export default function EmergencyIdScreen() {
  const router = useRouter();

  const handleCall = (phone: string, label: string) => {
    Linking.openURL(`tel:${phone}`).catch(() => {
      Alert.alert('Calling Contact', `Calling ${label} at ${phone}`);
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency Medical ID</Text>
        <TouchableOpacity onPress={() => router.push('/care/ambulance-tracker' as any)} style={styles.backBtn}>
          <MaterialIcons name="local-hospital" size={22} color={colors.error} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ICE Hero Badge */}
        <View style={styles.iceCard}>
          <View style={styles.iceHeader}>
            <View style={styles.iceIconBg}>
              <MaterialIcons name="medical-services" size={28} color={colors.white} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.iceBadge}>FIRST RESPONDER DATA</Text>
              <Text style={styles.iceName}>{emergencyData.name}</Text>
              <Text style={styles.iceSub}>{emergencyData.dob}</Text>
            </View>
          </View>
        </View>

        {/* Critical Information */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>CRITICAL INFO</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Blood Group</Text>
            <Text style={[styles.infoVal, { color: colors.error }]}>{emergencyData.bloodGroup}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Organ Donor</Text>
            <Text style={styles.infoVal}>{emergencyData.organDonor}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Allergies</Text>
            <Text style={[styles.infoVal, { color: colors.error }]}>{emergencyData.allergies.join(', ')}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Medical Conditions</Text>
            <Text style={styles.infoVal}>{emergencyData.conditions.join(', ')}</Text>
          </View>
        </View>

        {/* Emergency Contacts */}
        <Text style={styles.sectionTitle}>PRIMARY EMERGENCY CONTACTS</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.contactRow}
            onPress={() => handleCall(emergencyData.primaryContact.phone, emergencyData.primaryContact.name)}
          >
            <View style={styles.contactIconBg}>
              <MaterialIcons name="call" size={20} color={colors.secondary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactName}>{emergencyData.primaryContact.name}</Text>
              <Text style={styles.contactPhone}>{emergencyData.primaryContact.phone}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color={colors.outline} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.contactRow}
            onPress={() => handleCall(emergencyData.physician.phone, emergencyData.physician.name)}
          >
            <View style={styles.contactIconBg}>
              <MaterialIcons name="health-and-safety" size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactName}>{emergencyData.physician.name}</Text>
              <Text style={styles.contactPhone}>{emergencyData.physician.phone}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color={colors.outline} />
          </TouchableOpacity>
        </View>

        {/* Lockscreen Note */}
        <View style={styles.lockNote}>
          <MaterialIcons name="lock" size={18} color={colors.primary} />
          <Text style={styles.lockText}>
            This Medical ID is accessible from the lockscreen to assist emergency first responders.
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
  iceCard: { backgroundColor: colors.error, borderRadius: radii.lg, padding: spacing.lg, ...shadows.md },
  iceHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iceIconBg: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  iceBadge: { ...typography.labelSm, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: 1 },
  iceName: { ...typography.headlineLgMobile, color: colors.white, fontSize: 20 },
  iceSub: { ...typography.bodySm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  infoLabel: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  infoVal: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700', flex: 1, textAlign: 'right', marginLeft: spacing.md },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.xs },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  contactIconBg: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surfaceContainerLow, alignItems: 'center', justifyContent: 'center' },
  contactName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  contactPhone: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  lockNote: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: 'rgba(23, 92, 211, 0.06)',
    padding: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: 'rgba(23, 92, 211, 0.15)',
  },
  lockText: { ...typography.bodySm, color: colors.onSurface, flex: 1, lineHeight: 18 },
});
