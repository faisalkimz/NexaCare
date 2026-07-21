import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import Svg, { Circle, Rect, Line } from 'react-native-svg';

export default function WaitingRoomScreen() {
  const router = useRouter();
  const [totalSeconds, setTotalSeconds] = useState(4 * 60 + 42);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTotalSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const countdownLabel = totalSeconds > 0
    ? `Consultation starts in ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    : 'Connecting to Dr. Okello...';

  const systemChecks = [
    { label: 'Connection', detail: 'Stable · 45ms ping', icon: 'wifi' as const, ok: true },
    { label: 'Microphone', detail: 'Default Input Audio', icon: 'mic' as const, ok: true },
    { label: 'Camera', detail: 'Front Camera', icon: 'videocam' as const, ok: camOn },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Waiting Room</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Countdown Hero */}
        <View style={styles.countdownSection}>
          <View style={styles.countdownPill}>
            <MaterialIcons name="schedule" size={16} color={colors.secondary} />
            <Text style={styles.countdownText}>{countdownLabel}</Text>
          </View>
          <Text style={styles.heroTitle}>Waiting for Dr. Okello...</Text>
          <Text style={styles.heroSub}>
            Please ensure your camera and microphone are working correctly while you wait. The session will begin automatically.
          </Text>
        </View>

        {/* Camera Preview Card */}
        <View style={styles.previewCard}>
          {/* SVG simulated camera feed */}
          <View style={styles.cameraPreview}>
            <Svg width="100%" height="200" viewBox="0 0 360 200">
              <Rect x="0" y="0" width="360" height="200" fill="#1e293b" rx="12" />
              {/* Simulated person silhouette */}
              <Circle cx="180" cy="70" r="30" fill="#475569" />
              <Rect x="140" y="100" width="80" height="60" rx="8" fill="#475569" />
              {/* Grid lines for "camera" effect */}
              <Line x1="0" y1="100" x2="360" y2="100" stroke="#334155" strokeWidth="0.5" />
              <Line x1="180" y1="0" x2="180" y2="200" stroke="#334155" strokeWidth="0.5" />
            </Svg>
            {/* Live badge */}
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>Live Preview</Text>
            </View>
          </View>

          {/* Media Controls */}
          <View style={styles.mediaControls}>
            <TouchableOpacity
              style={[styles.mediaBtn, !micOn && styles.mediaBtnOff]}
              onPress={() => setMicOn(!micOn)}
            >
              <MaterialIcons name={micOn ? 'mic' : 'mic-off'} size={24} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.mediaBtn, !camOn && styles.mediaBtnOff]}
              onPress={() => setCamOn(!camOn)}
            >
              <MaterialIcons name={camOn ? 'videocam' : 'videocam-off'} size={24} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingsBtn}>
              <MaterialIcons name="settings" size={24} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>
        </View>

        {/* System Readiness */}
        <View style={styles.readinessCard}>
          <View style={styles.readinessHeader}>
            <MaterialIcons name="tune" size={20} color={colors.primary} />
            <Text style={styles.readinessTitle}>System Readiness</Text>
          </View>
          {systemChecks.map((check, idx) => (
            <View key={idx}>
              <View style={styles.checkRow}>
                <View style={styles.checkIconWrap}>
                  <MaterialIcons name={check.icon} size={22} color={colors.secondary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.checkLabel}>{check.label}</Text>
                  <Text style={styles.checkDetail}>{check.detail}</Text>
                </View>
                <MaterialIcons
                  name={check.ok ? 'check-circle' : 'error'}
                  size={22}
                  color={check.ok ? colors.secondary : colors.error}
                />
              </View>
              {idx < systemChecks.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Add Caregiver Card */}
        <View style={styles.caregiverCard}>
          <View style={styles.caregiverHeader}>
            <MaterialIcons name="group-add" size={22} color={colors.primary} />
            <Text style={styles.caregiverTitle}>Add Caregiver</Text>
          </View>
          <Text style={styles.caregiverDesc}>
            Need someone else on the call? Invite a family member or caretaker securely.
          </Text>
          <TouchableOpacity
            style={styles.inviteBtn}
            onPress={() => Alert.alert('Invite Link', 'Invite link copied to clipboard (simulated)')}
          >
            <MaterialIcons name="add-link" size={18} color={colors.primary} />
            <Text style={styles.inviteBtnText}>Copy Invite Link</Text>
          </TouchableOpacity>
        </View>

        {/* Privacy Footer */}
        <View style={styles.privacyFooter}>
          <View style={styles.lockIcon}>
            <MaterialIcons name="lock" size={20} color={colors.outline} />
          </View>
          <Text style={styles.privacyText}>
            This consultation is end-to-end encrypted. NexaCare OS adheres strictly to global healthcare data privacy standards.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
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
  backBtn: { padding: spacing.xs },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  countdownSection: {
    alignItems: 'center',
    gap: spacing.md,
  },
  countdownPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  countdownText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  heroTitle: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    textAlign: 'center',
  },
  heroSub: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    maxWidth: 320,
  },
  previewCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  cameraPreview: {
    position: 'relative',
  },
  liveBadge: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    backgroundColor: 'rgba(45, 49, 51, 0.9)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.secondary,
  },
  liveText: {
    ...typography.labelSm,
    color: colors.white,
  },
  mediaControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  mediaBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(45, 49, 51, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaBtnOff: {
    backgroundColor: colors.error,
  },
  settingsBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  readinessCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  readinessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  readinessTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  checkIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(137, 245, 227, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkLabel: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  checkDetail: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontWeight: '400',
  },
  divider: {
    height: 1,
    backgroundColor: colors.surfaceContainer,
    marginVertical: spacing.xxs,
  },
  caregiverCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  caregiverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  caregiverTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  caregiverDesc: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.md,
  },
  inviteBtn: {
    height: 48,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  inviteBtnText: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  privacyFooter: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  lockIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privacyText: {
    ...typography.labelSm,
    color: colors.outline,
    textAlign: 'center',
    maxWidth: 340,
    lineHeight: 18,
  },
});
