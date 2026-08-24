import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { useAppTheme } from '../../hooks/useAppTheme';
import { radii, shadows, spacing, typography } from '../../theme';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

const settings = [
  { id: 'details', title: 'Personal details', subtitle: 'Identity, contacts and emergency information', icon: 'badge' },
  { id: 'insurance', title: 'Insurance & billing', subtitle: 'Coverage, payment methods and receipts', icon: 'health-and-safety' },
  { id: 'privacy', title: 'Privacy & security', subtitle: 'PIN, biometrics, HIPAA & connected devices', icon: 'shield' },
  { id: 'language', title: 'Language & accessibility', subtitle: 'English, Luganda, Swahili · Text options', icon: 'language' },
  { id: 'devices', title: 'Connected health devices', subtitle: 'Apple Watch, Omron BP & Wearables', icon: 'watch' },
  { id: 'emergency', title: 'Digital Emergency ID', subtitle: 'Medical ID badge & responder access', icon: 'contact-emergency' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { colors, themeMode, setThemeMode, isDark } = useAppTheme();
  const { activePatient, signOut } = useAuthStore();
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const name = activePatient?.fullName || 'Amina Nansubuga';
  const initials = name.split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase();

  const handlePickAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant photo library access to change your profile picture.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]?.uri) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleSettingPress = (id: string) => {
    if (id === 'details') router.push('/profile/edit' as any);
    if (id === 'insurance') router.push('/billing' as any);
    if (id === 'privacy') router.push('/profile/privacy-settings' as any);
    if (id === 'language') router.push('/profile/language' as any);
    if (id === 'devices') router.push('/profile/connected-devices' as any);
    if (id === 'emergency') router.push('/profile/emergency-id' as any);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.heading}>
            <Text style={[styles.eyebrow, { color: colors.primaryContainer }]}>MY NEXACARE</Text>
            <Text style={[styles.title, { color: colors.onSurface }]}>Patient profile</Text>
            <Text style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>Manage your identity, coverage and app preferences.</Text>
          </View>

          <View style={[styles.profileCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}>
            <TouchableOpacity style={styles.avatarWrapper} onPress={handlePickAvatar} activeOpacity={0.8}>
              {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.avatarImage} />
              ) : (
                <View style={[styles.avatar, { backgroundColor: colors.primaryContainer }]}>
                  <Text style={[styles.avatarText, { color: colors.white }]}>{initials || 'AN'}</Text>
                </View>
              )}
              <View style={[styles.cameraBadge, { backgroundColor: colors.surface, borderColor: colors.outlineVariant }]}>
                <MaterialIcons name="photo-camera" size={14} color={colors.primaryContainer} />
              </View>
            </TouchableOpacity>

            <View style={styles.profileText}>
              <Text style={[styles.name, { color: colors.onSurface }]}>{name}</Text>
              <Text style={[styles.patientNumber, { color: colors.onSurfaceVariant }]}>
                {activePatient?.patientNumber || 'NX-204831'}
              </Text>
              <View style={styles.verifiedBadge}>
                <MaterialIcons name="verified" size={15} color={colors.secondary} />
                <Text style={[styles.verifiedText, { color: colors.secondary }]}>Verified patient</Text>
              </View>
            </View>
            <TouchableOpacity 
              accessibilityRole="button" 
              accessibilityLabel="Edit profile" 
              style={[styles.editButton, { backgroundColor: colors.primaryFixed }]}
              onPress={() => router.push('/profile/edit' as any)}
            >
              <MaterialIcons name="edit" size={20} color={colors.primaryContainer} />
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <TouchableOpacity 
              style={[styles.statCard, { backgroundColor: colors.surfaceContainerLow, borderColor: colors.outlineVariant }]}
              onPress={() => router.push('/family' as any)}
            >
              <Text style={[styles.statValue, { color: colors.primaryContainer }]}>3</Text>
              <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>Linked profiles</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.statCard, { backgroundColor: colors.surfaceContainerLow, borderColor: colors.outlineVariant }]}
              onPress={() => router.push('/(tabs)/records' as any)}
            >
              <Text style={[styles.statValue, { color: colors.primaryContainer }]}>12</Text>
              <Text style={[styles.statLabel, { color: colors.onSurfaceVariant }]}>Health records</Text>
            </TouchableOpacity>
          </View>

          {/* Explicit Light / Dark Mode Theme Toggle Card */}
          <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>App Appearance</Text>
          <View style={[styles.themeToggleCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}>
            <View style={styles.themeHeader}>
              <MaterialIcons name={isDark ? "dark-mode" : "light-mode"} size={22} color={colors.primaryContainer} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.themeTitle, { color: colors.onSurface }]}>Theme Mode</Text>
                <Text style={[styles.themeSubtitle, { color: colors.onSurfaceVariant }]}>
                  {themeMode === 'light' ? 'Light Mode active' : themeMode === 'dark' ? 'Dark Mode active' : 'Syncing with System Settings'}
                </Text>
              </View>
            </View>

            <View style={[styles.themeSegmentedControl, { backgroundColor: colors.surfaceContainerLow }]}>
              <TouchableOpacity
                onPress={() => setThemeMode('light')}
                style={[
                  styles.themeTab,
                  themeMode === 'light' && [styles.themeTabActive, { backgroundColor: colors.surface }],
                ]}
              >
                <MaterialIcons name="wb-sunny" size={16} color={themeMode === 'light' ? colors.primaryContainer : colors.onSurfaceVariant} />
                <Text style={[styles.themeTabText, { color: colors.onSurfaceVariant }, themeMode === 'light' && { color: colors.onSurface, fontWeight: '700' }]}>Light</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setThemeMode('dark')}
                style={[
                  styles.themeTab,
                  themeMode === 'dark' && [styles.themeTabActive, { backgroundColor: colors.surface }],
                ]}
              >
                <MaterialIcons name="nightlight-round" size={16} color={themeMode === 'dark' ? colors.primaryContainer : colors.onSurfaceVariant} />
                <Text style={[styles.themeTabText, { color: colors.onSurfaceVariant }, themeMode === 'dark' && { color: colors.onSurface, fontWeight: '700' }]}>Dark</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setThemeMode('system')}
                style={[
                  styles.themeTab,
                  themeMode === 'system' && [styles.themeTabActive, { backgroundColor: colors.surface }],
                ]}
              >
                <MaterialIcons name="settings-brightness" size={16} color={themeMode === 'system' ? colors.primaryContainer : colors.onSurfaceVariant} />
                <Text style={[styles.themeTabText, { color: colors.onSurfaceVariant }, themeMode === 'system' && { color: colors.onSurface, fontWeight: '700' }]}>System</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Account settings</Text>
          <View style={[styles.settingsCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}>
            {settings.map((item, index) => (
              <TouchableOpacity
                accessibilityRole="button"
                key={item.id}
                onPress={() => handleSettingPress(item.id)}
                activeOpacity={0.7}
                style={[
                  styles.settingRow,
                  index < settings.length - 1 && [styles.settingDivider, { borderBottomColor: colors.surfaceContainerHigh }],
                ]}
              >
                <View style={[styles.settingIcon, { backgroundColor: colors.primaryFixed }]}>
                  <MaterialIcons name={item.icon as any} size={22} color={colors.primaryContainer} />
                </View>
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, { color: colors.onSurface }]}>{item.title}</Text>
                  <Text style={[styles.settingSubtitle, { color: colors.onSurfaceVariant }]}>{item.subtitle}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color={colors.outline} />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.signOutWrapper}>
            <Button
              title="Sign out of NexaCare"
              onPress={() => void signOut()}
              variant="ghost"
              textStyle={{ color: colors.error }}
            />
          </View>
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { alignItems: 'center', padding: spacing.lg },
  content: { width: '100%', maxWidth: 760 },
  heading: { marginBottom: spacing.xl },
  eyebrow: { ...typography.labelSm, letterSpacing: 1.4 },
  title: { ...typography.headlineLg, fontSize: 30, marginTop: spacing.xs },
  subtitle: { ...typography.bodyMd, marginTop: spacing.xs },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radii.xxl, borderWidth: 1, ...shadows.sm },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: { width: 64, height: 64, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  avatarImage: { width: 64, height: 64, borderRadius: 32 },
  avatarText: { ...typography.titleLg },
  cameraBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: { flex: 1, minWidth: 0 },
  name: { ...typography.titleLg },
  patientNumber: { ...typography.bodySm, marginTop: 2 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.sm },
  verifiedText: { ...typography.labelSm },
  editButton: { width: 44, height: 44, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginVertical: spacing.xl },
  statCard: { flex: 1, padding: spacing.lg, alignItems: 'center', borderRadius: radii.xl, borderWidth: 1 },
  statValue: { ...typography.headlineMd },
  statLabel: { ...typography.labelSm, textAlign: 'center', marginTop: spacing.xs },
  themeToggleCard: {
    borderRadius: radii.xxl,
    borderWidth: 1,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
    ...shadows.sm,
  },
  themeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  themeTitle: {
    ...typography.labelLg,
  },
  themeSubtitle: {
    ...typography.bodySm,
    marginTop: 2,
  },
  themeSegmentedControl: {
    flexDirection: 'row',
    borderRadius: radii.lg,
    padding: 4,
    gap: 4,
  },
  themeTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    gap: spacing.xs,
  },
  themeTabActive: {
    ...shadows.sm,
  },
  themeTabText: {
    ...typography.labelMd,
  },
  sectionTitle: { ...typography.titleLg, marginBottom: spacing.md },
  settingsCard: { borderRadius: radii.xxl, borderWidth: 1, overflow: 'hidden', ...shadows.sm },
  settingRow: { minHeight: 76, flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.md },
  settingDivider: { borderBottomWidth: 1 },
  settingIcon: { width: 42, height: 42, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  settingText: { flex: 1 },
  settingTitle: { ...typography.labelLg },
  settingSubtitle: { ...typography.bodySm, marginTop: 2 },
  signOutWrapper: { marginTop: spacing.xl, alignItems: 'center' },
  bottomSpacer: { height: 88 },
});
