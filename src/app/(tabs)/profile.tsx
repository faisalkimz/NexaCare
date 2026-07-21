import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { colors, radii, shadows, spacing, typography } from '../../theme';

import { useRouter } from 'expo-router';

const settings = [
  { id: 'details', title: 'Personal details', subtitle: 'Identity, contacts and emergency information', icon: 'badge' },
  { id: 'insurance', title: 'Insurance & billing', subtitle: 'Coverage, payment methods and receipts', icon: 'health-and-safety' },
  { id: 'privacy', title: 'Privacy & security', subtitle: 'PIN, biometrics and connected devices', icon: 'shield' },
  { id: 'language', title: 'Language & accessibility', subtitle: 'English · Standard text size', icon: 'language' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { activePatient, signOut } = useAuthStore();
  const name = activePatient?.fullName || 'Amina Nansubuga';
  const initials = name.split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase();

  const handleSettingPress = (id: string) => {
    if (id === 'insurance') router.push('/billing' as any);
    if (id === 'privacy') router.push('/(auth)/biometrics' as any);
    if (id === 'details') router.push('/(auth)/emergency-contact' as any);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.heading}>
            <Text style={styles.eyebrow}>MY NEXACARE</Text>
            <Text style={styles.title}>Patient profile</Text>
            <Text style={styles.subtitle}>Manage your identity, coverage and app preferences.</Text>
          </View>

          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials || 'AN'}</Text>
            </View>
            <View style={styles.profileText}>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.patientNumber}>{activePatient?.patientNumber || 'NX-204831'}</Text>
              <View style={styles.verifiedBadge}>
                <MaterialIcons name="verified" size={15} color={colors.secondary} />
                <Text style={styles.verifiedText}>Verified patient</Text>
              </View>
            </View>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Edit profile" style={styles.editButton}>
              <MaterialIcons name="edit" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>Linked profiles</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Health records</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Account settings</Text>
          <View style={styles.settingsCard}>
            {settings.map((item, index) => (
              <TouchableOpacity
                accessibilityRole="button"
                key={item.id}
                onPress={() => handleSettingPress(item.id)}
                activeOpacity={0.7}
                style={[styles.settingRow, index < settings.length - 1 && styles.settingDivider]}>
                <View style={styles.settingIcon}>
                  <MaterialIcons name={item.icon as any} size={22} color={colors.primary} />
                </View>
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color={colors.outline} />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.signOutCard}>
            <View style={styles.signOutCopy}>
              <Text style={styles.signOutTitle}>Finished for now?</Text>
              <Text style={styles.signOutDescription}>Signing out keeps your local health information protected.</Text>
            </View>
            <Button title="Sign out" onPress={() => void signOut()} variant="destructive" style={styles.signOutButton} />
          </View>
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: { alignItems: 'center', padding: spacing.lg },
  content: { width: '100%', maxWidth: 760 },
  heading: { marginBottom: spacing.xl },
  eyebrow: { ...typography.labelSm, color: colors.primary, letterSpacing: 1.4 },
  title: { ...typography.headlineLg, fontSize: 30, color: colors.onSurface, marginTop: spacing.xs },
  subtitle: { ...typography.bodyMd, color: colors.onSurfaceVariant, marginTop: spacing.xs },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radii.xxl, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  avatar: { width: 64, height: 64, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  avatarText: { ...typography.titleLg, color: colors.white },
  profileText: { flex: 1, minWidth: 0 },
  name: { ...typography.titleLg, color: colors.onSurface },
  patientNumber: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.sm },
  verifiedText: { ...typography.labelSm, color: colors.secondary },
  editButton: { width: 44, height: 44, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryFixed },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginVertical: spacing.xl },
  statCard: { flex: 1, padding: spacing.lg, alignItems: 'center', borderRadius: radii.xl, backgroundColor: colors.surfaceContainerLow, borderWidth: 1, borderColor: colors.outlineVariant },
  statValue: { ...typography.headlineMd, color: colors.primary },
  statLabel: { ...typography.labelSm, color: colors.onSurfaceVariant, textAlign: 'center', marginTop: spacing.xs },
  sectionTitle: { ...typography.titleLg, color: colors.onSurface, marginBottom: spacing.md },
  settingsCard: { borderRadius: radii.xxl, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.outlineVariant, overflow: 'hidden', ...shadows.sm },
  settingRow: { minHeight: 76, flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.md },
  settingDivider: { borderBottomWidth: 1, borderBottomColor: colors.surfaceContainerHigh },
  settingIcon: { width: 42, height: 42, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryFixed },
  settingText: { flex: 1 },
  settingTitle: { ...typography.labelLg, color: colors.onSurface },
  settingSubtitle: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  signOutCard: { marginTop: spacing.xl, padding: spacing.lg, borderRadius: radii.xl, backgroundColor: colors.errorContainer, borderWidth: 1, borderColor: 'rgba(186, 26, 26, 0.2)' },
  signOutCopy: { marginBottom: spacing.md },
  signOutTitle: { ...typography.labelLg, color: colors.onErrorContainer },
  signOutDescription: { ...typography.bodySm, color: colors.onErrorContainer, opacity: 0.8, marginTop: spacing.xs },
  signOutButton: { width: '100%' },
  bottomSpacer: { height: 88 },
});
