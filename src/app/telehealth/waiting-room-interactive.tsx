import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function InteractiveWaitingRoomScreen() {
  const router = useRouter();
  const [queuePosition] = useState(2);
  const [estimatedWait] = useState(4); // minutes

  const handleJoinCall = () => {
    router.push('/care/video-consultation' as any);
  };

  const handleCancelCall = () => {
    Alert.alert('Leave Waiting Room', 'Are you sure you want to exit the consultation queue?', [
      { text: 'Stay in Queue', style: 'cancel' },
      { text: 'Exit', style: 'destructive', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancelCall} style={styles.backBtn}>
          <MaterialIcons name="close" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Virtual Waiting Room</Text>
        <TouchableOpacity onPress={handleJoinCall} style={styles.joinHeaderBtn}>
          <Text style={styles.joinHeaderBtnText}>Join Now</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Status Card */}
        <View style={styles.queueCard}>
          <View style={styles.pulseDotRow}>
            <View style={styles.pulseDot} />
            <Text style={styles.queueStatus}>DOCTOR PREPARING SESSION</Text>
          </View>
          
          <Text style={styles.queuePositionText}>Position #{queuePosition} in line</Text>
          <Text style={styles.etaText}>Estimated Wait: ~{estimatedWait} mins</Text>

          <View style={styles.docRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>DO</Text>
            </View>
            <View style={styles.docMeta}>
              <Text style={styles.docName}>Dr. Daniel Okello</Text>
              <Text style={styles.docSpec}>Senior Physician & Telehealth Director</Text>
            </View>
          </View>
        </View>

        {/* Pre-call checklist */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pre-Consultation Checklist</Text>
          <View style={styles.checkItem}>
            <MaterialIcons name="check-circle" size={20} color={colors.success} />
            <Text style={styles.checkText}>Camera & Microphone operational</Text>
          </View>
          <View style={styles.checkItem}>
            <MaterialIcons name="check-circle" size={20} color={colors.success} />
            <Text style={styles.checkText}>Medical history & vitals synced</Text>
          </View>
          <View style={styles.checkItem}>
            <MaterialIcons name="check-circle" size={20} color={colors.success} />
            <Text style={styles.checkText}>High-speed internet connection verified</Text>
          </View>
        </View>

        {/* While waiting health tip */}
        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={24} color={colors.secondary} />
          <View style={styles.tipMeta}>
            <Text style={styles.tipTitle}>While You Wait</Text>
            <Text style={styles.tipText}>
              Keep your medication packages nearby so you can review dosages directly with Dr. Okello.
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.joinCallBtn} onPress={handleJoinCall}>
          <Ionicons name="videocam" size={22} color={colors.white} />
          <Text style={styles.joinCallBtnText}>Enter Video Room Now</Text>
        </TouchableOpacity>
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
  joinHeaderBtn: {
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  joinHeaderBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  queueCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    alignItems: 'center',
  },
  pulseDotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  pulseDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.success,
  },
  queueStatus: {
    ...typography.labelSm,
    color: colors.success,
    fontWeight: '700',
  },
  queuePositionText: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  etaText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.lg,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  docMeta: {
    marginLeft: spacing.md,
    flex: 1,
  },
  docName: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  docSpec: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  cardTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  checkText: {
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  tipCard: {
    backgroundColor: 'rgba(14, 116, 144, 0.08)',
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  tipMeta: {
    flex: 1,
  },
  tipTitle: {
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.secondary,
  },
  tipText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  joinCallBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  joinCallBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
