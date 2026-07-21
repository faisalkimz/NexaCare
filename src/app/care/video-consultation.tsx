import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import Svg, { Rect, Circle, Line, Path } from 'react-native-svg';

export default function VideoConsultationScreen() {
  const router = useRouter();
  const [elapsed, setElapsed] = useState(14 * 60 + 32);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hrs = Math.floor(elapsed / 3600);
  const mins = Math.floor((elapsed % 3600) / 60);
  const secs = elapsed % 60;
  const timeStr = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const handleEndCall = () => {
    Alert.alert('End Consultation', 'Are you sure you want to end this consultation?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'End Call', style: 'destructive', onPress: () => router.replace('/care/consultation-summary' as any) },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <View style={styles.doctorInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DO</Text>
          </View>
          <View>
            <Text style={styles.doctorName}>Dr. Daniel Okello</Text>
            <Text style={styles.doctorMeta}>Cardiology Specialist • {timeStr}</Text>
          </View>
        </View>
        <View style={styles.topBarActions}>
          <View style={styles.connectionBadge}>
            <MaterialIcons name="signal-cellular-alt" size={16} color={colors.secondary} />
            <Text style={styles.connectionText}>Secure</Text>
          </View>
          <TouchableOpacity style={styles.chatBtn}>
            <MaterialIcons name="chat" size={20} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Video Canvas */}
      <View style={styles.videoCanvas}>
        {/* Main feed (doctor) - SVG placeholder */}
        <Svg width="100%" height="100%" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice">
          <Rect x="0" y="0" width="400" height="600" fill="#1e293b" />
          {/* Doctor silhouette */}
          <Circle cx="200" cy="180" r="60" fill="#334155" />
          <Rect x="130" y="240" width="140" height="120" rx="12" fill="#334155" />
          {/* Desk */}
          <Rect x="60" y="360" width="280" height="8" rx="4" fill="#475569" />
          {/* Background elements */}
          <Rect x="30" y="40" width="2" height="300" fill="#334155" />
          <Rect x="368" y="40" width="2" height="300" fill="#334155" />
          <Circle cx="50" cy="80" r="12" fill="#2d4a3e" opacity={0.5} />
        </Svg>

        {/* Self-view PiP */}
        <View style={styles.selfView}>
          <Svg width="100%" height="100%" viewBox="0 0 120 160">
            <Rect x="0" y="0" width="120" height="160" fill="#0f172a" rx="12" />
            <Circle cx="60" cy="50" r="18" fill="#475569" />
            <Rect x="36" y="68" width="48" height="40" rx="6" fill="#475569" />
          </Svg>
          <View style={styles.selfMicBadge}>
            <MaterialIcons name={micOn ? 'mic' : 'mic-off'} size={12} color={colors.white} />
          </View>
        </View>

        {/* Document overlay */}
        <View style={styles.docOverlay}>
          <View style={styles.docOverlayIcon}>
            <MaterialIcons name="description" size={18} color={colors.onPrimaryContainer} />
          </View>
          <View>
            <Text style={styles.docOverlayLabel}>Currently Viewing</Text>
            <Text style={styles.docOverlayFile}>ECG_Report_Q3.pdf</Text>
          </View>
        </View>

        {/* Bottom gradient */}
        <View style={styles.bottomGradient} />

        {/* Controls Bar */}
        <View style={styles.controlsBar}>
          <View style={styles.controlsInner}>
            <TouchableOpacity
              style={[styles.controlBtn, !micOn && styles.controlBtnOff]}
              onPress={() => setMicOn(!micOn)}
            >
              <MaterialIcons name={micOn ? 'mic' : 'mic-off'} size={24} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlBtn, !camOn && styles.controlBtnOff]}
              onPress={() => setCamOn(!camOn)}
            >
              <MaterialIcons name={camOn ? 'videocam' : 'videocam-off'} size={24} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn}>
              <MaterialIcons name="ios-share" size={24} color={colors.white} />
            </TouchableOpacity>
            <View style={styles.controlDivider} />
            <TouchableOpacity style={styles.controlBtn}>
              <MaterialIcons name="volume-up" size={24} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.endCallBtn} onPress={handleEndCall}>
              <MaterialIcons name="call-end" size={22} color={colors.white} />
              <Text style={styles.endCallText}>End</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLow,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radii.lg,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  doctorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.labelMd,
    color: colors.white,
    fontWeight: '700',
  },
  doctorName: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontSize: 16,
  },
  doctorMeta: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontWeight: '400',
  },
  topBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  connectionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    backgroundColor: colors.surfaceContainerHighest,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  connectionText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  chatBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoCanvas: {
    flex: 1,
    margin: spacing.md,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#1e293b',
    position: 'relative',
  },
  selfView: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 100,
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  selfMicBadge: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: 'rgba(25, 28, 30, 0.6)',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docOverlay: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
  },
  docOverlayIcon: {
    width: 32,
    height: 32,
    borderRadius: radii.sm,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docOverlayLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  docOverlayFile: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    // gradient simulated via backgroundColor
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  controlsBar: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.md,
    right: spacing.md,
    alignItems: 'center',
  },
  controlsInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: 'rgba(25, 28, 30, 0.7)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.full,
  },
  controlBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlBtnOff: {
    backgroundColor: colors.error,
  },
  controlDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  endCallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    height: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.full,
    backgroundColor: colors.error,
  },
  endCallText: {
    ...typography.labelMd,
    color: colors.white,
    fontWeight: '700',
  },
});
