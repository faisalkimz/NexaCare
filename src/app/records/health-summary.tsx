import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface VitalItem {
  name: string;
  value: string;
  unit: string;
  status: 'normal' | 'alert' | 'critical';
  icon: keyof typeof MaterialIcons.glyphMap;
  color: string;
  bg: string;
}

const vitalsList: VitalItem[] = [
  { name: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', icon: 'favorite', color: colors.secondary, bg: 'rgba(0, 107, 95, 0.1)' },
  { name: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', icon: 'favorite-border', color: colors.secondary, bg: 'rgba(0, 107, 95, 0.1)' },
  { name: 'Blood Glucose', value: '5.4', unit: 'mmol/L', status: 'normal', icon: 'opacity', color: colors.primary, bg: 'rgba(23, 92, 211, 0.1)' },
  { name: 'Temperature', value: '36.6', unit: '°C', status: 'normal', icon: 'device-thermostat', color: colors.primary, bg: 'rgba(23, 92, 211, 0.1)' },
  { name: 'Cholesterol (LDL)', value: '3.1', unit: 'mmol/L', status: 'alert', icon: 'trending-up', color: colors.warning, bg: 'rgba(247, 144, 9, 0.1)' },
];

const activeConditions = [
  { name: 'Essential Hypertension', diagnosed: 'Jan 2024', doctor: 'Dr. Daniel Okello', status: 'Managed' },
  { name: 'Seasonal Allergic Rhinitis', diagnosed: 'Sep 2021', doctor: 'Dr. Grace Namatovu', status: 'Mild' },
];

const immunizations = [
  { name: 'Influenza Vaccine', date: 'May 14, 2026', batch: 'FL-9428A' },
  { name: 'COVID-19 Booster (Pfizer)', date: 'Nov 10, 2025', batch: 'PF-4981B' },
  { name: 'Yellow Fever Vaccination', date: 'Aug 05, 2023', batch: 'YF-8392M' },
];

export default function HealthSummaryScreen() {
  const router = useRouter();

  const handleShare = () => {
    Alert.alert('Share Record', 'Secure health summary sharing initiated (PDF generated).');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Health Summary</Text>
        <TouchableOpacity onPress={handleShare} style={styles.backBtn}>
          <MaterialIcons name="share" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Patient Profile info */}
        <View style={styles.patientProfileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AN</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.patientName}>Amina Nansubuga</Text>
            <Text style={styles.patientId}>NX-204831 • 34 Years</Text>
          </View>
        </View>

        {/* Blood Group & Allergy Bento */}
        <View style={styles.bentoRow}>
          <View style={styles.bentoCard}>
            <MaterialIcons name="bloodtype" size={28} color={colors.error} style={{ marginBottom: 4 }} />
            <Text style={styles.bentoLabel}>Blood Group</Text>
            <Text style={styles.bentoValue}>O+</Text>
          </View>
          <View style={[styles.bentoCard, styles.allergyCard]}>
            <MaterialIcons name="warning" size={28} color={colors.error} style={{ marginBottom: 4 }} />
            <Text style={[styles.bentoLabel, { color: colors.error }]}>Allergies</Text>
            <Text style={[styles.bentoValue, { color: colors.error }]}>Penicillin</Text>
          </View>
        </View>

        {/* Current Vitals */}
        <Text style={styles.sectionHeader}>CURRENT VITALS</Text>
        <View style={styles.card}>
          {vitalsList.map((item, idx) => (
            <View key={item.name}>
              <View style={styles.vitalRow}>
                <View style={[styles.vitalIconWrap, { backgroundColor: item.bg }]}>
                  <MaterialIcons name={item.icon} size={20} color={item.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.vitalName}>{item.name}</Text>
                  <Text style={styles.vitalUnit}>{item.unit}</Text>
                </View>
                <View style={styles.vitalValWrap}>
                  <Text style={[styles.vitalValueText, item.status === 'alert' && { color: colors.warning }]}>
                    {item.value}
                  </Text>
                  <View style={[
                    styles.statusIndicator,
                    item.status === 'normal' ? styles.statusNormal : styles.statusAlert
                  ]} />
                </View>
              </View>
              {idx < vitalsList.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Active Medical Conditions */}
        <Text style={styles.sectionHeader}>ACTIVE CONDITIONS</Text>
        <View style={styles.card}>
          {activeConditions.map((cond, idx) => (
            <View key={cond.name}>
              <View style={styles.conditionRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.conditionName}>{cond.name}</Text>
                  <Text style={styles.conditionMeta}>Diagnosed: {cond.diagnosed} • {cond.doctor}</Text>
                </View>
                <View style={styles.conditionStatus}>
                  <Text style={styles.conditionStatusText}>{cond.status}</Text>
                </View>
              </View>
              {idx < activeConditions.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Immunization Log */}
        <Text style={styles.sectionHeader}>IMMUNIZATION LOG</Text>
        <View style={styles.card}>
          {immunizations.map((imm, idx) => (
            <View key={imm.name}>
              <View style={styles.immRow}>
                <View style={styles.immIconWrap}>
                  <MaterialIcons name="vaccines" size={20} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.immName}>{imm.name}</Text>
                  <Text style={styles.immMeta}>Date: {imm.date} • Batch: {imm.batch}</Text>
                </View>
              </View>
              {idx < immunizations.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Request Clinic Report */}
        <TouchableOpacity style={styles.reportBtn} onPress={() => Alert.alert('Report Request', 'Official health record summary request submitted to records administration.')}>
          <MaterialIcons name="assignment-ind" size={20} color={colors.primary} />
          <Text style={styles.reportBtnText}>Request Official Health Record</Text>
        </TouchableOpacity>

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
  patientProfileCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.white,
    padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.labelLg, color: colors.white, fontWeight: '700' },
  patientName: { ...typography.headlineLgMobile, color: colors.onSurface, fontSize: 18 },
  patientId: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  bentoRow: { flexDirection: 'row', gap: spacing.md },
  bentoCard: {
    flex: 1, backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md,
    borderWidth: 1, borderColor: colors.outlineVariant, alignItems: 'center', justifyContent: 'center', ...shadows.sm,
  },
  allergyCard: { backgroundColor: 'rgba(186, 26, 26, 0.03)', borderColor: 'rgba(186, 26, 26, 0.15)' },
  bentoLabel: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '600', marginTop: 2 },
  bentoValue: { ...typography.headlineLgMobile, color: colors.onSurface, fontSize: 22, marginTop: 2, fontWeight: '800' },
  sectionHeader: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  vitalRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  vitalIconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  vitalName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  vitalUnit: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 1 },
  vitalValWrap: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  vitalValueText: { ...typography.titleLg, color: colors.onSurface, fontWeight: '700', fontSize: 18 },
  statusIndicator: { width: 8, height: 8, borderRadius: 4 },
  statusNormal: { backgroundColor: colors.secondary },
  statusAlert: { backgroundColor: colors.warning },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.sm },
  conditionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  conditionName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  conditionMeta: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  conditionStatus: { backgroundColor: 'rgba(23, 92, 211, 0.08)', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.xs },
  conditionStatusText: { ...typography.labelSm, color: colors.primary, fontWeight: '700' },
  immRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  immIconWrap: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surfaceContainerLow, alignItems: 'center', justifyContent: 'center' },
  immName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  immMeta: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  reportBtn: {
    height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primary,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white,
  },
  reportBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
});
