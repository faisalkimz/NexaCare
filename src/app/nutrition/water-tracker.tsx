import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function WaterTrackerScreen() {
  const router = useRouter();
  const [intake, setIntake] = useState(1750); // ml
  const goal = 2500; // ml

  const handleAddGlass = () => {
    setIntake(intake + 250);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hydration & Kidney Health</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Ionicons name="water" size={40} color={colors.white} />
          <Text style={styles.valText}>{intake} / {goal} ml</Text>
          <Text style={styles.subText}>{Math.round((intake / goal) * 100)}% of daily hydration target</Text>

          <TouchableOpacity style={styles.addBtn} onPress={handleAddGlass}>
            <FontAwesome5 name="plus" size={16} color={colors.primaryContainer} />
            <Text style={styles.addBtnText}>+ Add 250ml Glass</Text>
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
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.sm,
    gap: spacing.xs,
  },
  valText: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.white,
    marginTop: spacing.xs,
  },
  subText: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.85)',
    marginBottom: spacing.md,
  },
  addBtn: {
    paddingHorizontal: spacing.xl,
    height: 48,
    borderRadius: radii.full,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  addBtnText: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.primaryContainer,
  },
});
