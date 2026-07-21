import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function ClinicianSigninScreen() {
  const router = useRouter();

  const [licenseId, setLicenseId] = useState('MED-2048-UG');
  const [password, setPassword] = useState('••••••••');
  const [facility, setFacility] = useState('NexaCare Main Campus (Kampala)');

  const handleLogin = () => {
    Alert.alert(
      'Authenticated',
      `Welcome, Dr. Okello! Signed in to ${facility}.`,
      [{ text: 'Open Workstation', onPress: () => router.replace('/care/doctor-workstation' as any) }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Clinician Portal</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.heroBanner}>
          <View style={styles.iconBg}>
            <MaterialIcons name="health-and-safety" size={32} color={colors.white} />
          </View>
          <Text style={styles.bannerTitle}>Provider Authentication</Text>
          <Text style={styles.bannerSub}>Secure access for doctors, nurses, and clinical staff.</Text>
        </View>

        {/* Form Card */}
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Medical License ID / Staff ID</Text>
          <View style={styles.inputBox}>
            <MaterialIcons name="badge" size={20} color={colors.primary} />
            <TextInput
              style={styles.input}
              value={licenseId}
              onChangeText={setLicenseId}
              placeholder="e.g. MED-2048-UG"
              placeholderTextColor={colors.outline}
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: spacing.md }]}>Password / Security PIN</Text>
          <View style={styles.inputBox}>
            <MaterialIcons name="lock" size={20} color={colors.primary} />
            <TextInput
              style={styles.input}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={colors.outline}
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: spacing.md }]}>Facility Assignment</Text>
          <View style={styles.inputBox}>
            <MaterialIcons name="local-hospital" size={20} color={colors.primary} />
            <TextInput
              style={styles.input}
              value={facility}
              onChangeText={setFacility}
              placeholder="Facility"
              placeholderTextColor={colors.outline}
            />
          </View>
        </View>

        {/* Biometric Quick Login */}
        <TouchableOpacity
          style={styles.bioBtn}
          onPress={() => Alert.alert('Face ID', 'Biometric clinician authentication verified.')}
        >
          <MaterialIcons name="fingerprint" size={24} color={colors.primary} />
          <Text style={styles.bioBtnText}>Sign In with Biometrics</Text>
        </TouchableOpacity>

        {/* Login CTA */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginBtnText}>Access Provider Workstation</Text>
          <MaterialIcons name="arrow-forward" size={18} color={colors.white} />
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
  heroBanner: { backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, alignItems: 'center', ...shadows.md },
  iconBg: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  bannerTitle: { ...typography.headlineLgMobile, color: colors.white, fontSize: 20 },
  bannerSub: { ...typography.bodySm, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginTop: 2 },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  fieldLabel: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '600', marginBottom: spacing.xs },
  inputBox: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderWidth: 1,
    borderColor: colors.outlineVariant, borderRadius: radii.sm, paddingHorizontal: spacing.md, height: 48,
  },
  input: { flex: 1, ...typography.bodyMd, color: colors.onSurface },
  bioBtn: {
    height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primary,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white,
  },
  bioBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
  loginBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.xs,
  },
  loginBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
