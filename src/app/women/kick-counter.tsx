import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function KickCounterScreen() {
  const router = useRouter();
  const [kickCount, setKickCount] = useState(7);

  const handleRecordKick = () => {
    setKickCount(kickCount + 1);
  };

  const handleResetSession = () => {
    Alert.alert('Session Saved', `Recorded ${kickCount} kicks in 32 minutes. Added to OB-GYN chart log.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Fetal Kick Counter</Text>
        <TouchableOpacity onPress={handleResetSession} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Finish</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.counterCard}>
          <Text style={styles.counterLabel}>Session Kicks Counted</Text>
          <Text style={styles.counterVal}>{kickCount}</Text>
          <Text style={styles.counterSub}>Target: 10 movements in 2 hours</Text>

          <TouchableOpacity style={styles.kickBtn} onPress={handleRecordKick}>
            <FontAwesome5 name="hand-holding-heart" size={28} color={colors.white} />
            <Text style={styles.kickBtnText}>+ TAP WHEN BABY MOVES</Text>
          </TouchableOpacity>
        </View>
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
  saveBtn: {
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  saveBtnText: {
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
  counterCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xs,
  },
  counterLabel: {
    ...typography.titleMd,
    color: colors.onSurfaceVariant,
  },
  counterVal: {
    fontSize: 64,
    fontWeight: '800',
    color: colors.primaryContainer,
  },
  counterSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.lg,
  },
  kickBtn: {
    width: '100%',
    height: 60,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  kickBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '800',
  },
});
