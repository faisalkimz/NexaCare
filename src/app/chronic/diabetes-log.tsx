import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function DiabetesLogScreen() {
  const router = useRouter();
  const [bgValue] = useState('108'); // mg/dL
  const [carbs] = useState('45'); // grams
  const [estInsulin] = useState('4.5 Units');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Diabetes & Insulin Log</Text>
        <TouchableOpacity onPress={() => Alert.alert('Log Entry Saved', 'Glucose reading & bolus entry recorded.')} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <FontAwesome5 name="tint" size={32} color={colors.white} />
          <Text style={styles.bgVal}>{bgValue} mg/dL</Text>
          <Text style={styles.bgSub}>Pre-Meal Target: 80 - 130 mg/dL (Normal)</Text>
        </View>

        <Text style={styles.sectionTitle}>Bolus Insulin Calculator</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Carbohydrate Intake</Text>
            <Text style={styles.val}>{carbs} g</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Calculated Rapid-Acting Bolus</Text>
            <Text style={[styles.val, { color: colors.primaryContainer }]}>{estInsulin}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logBtn} onPress={() => Alert.alert('Insulin Dose Logged', 'Logged 4.5U Humalog injection.')}>
          <Text style={styles.logBtnText}>Log Bolus Dose Injection</Text>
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
  heroCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.sm,
    gap: spacing.xs,
  },
  bgVal: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.white,
    marginTop: spacing.xs,
  },
  bgSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  val: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  divider: {
    height: 1,
    backgroundColor: colors.outlineVariant,
  },
  logBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  logBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
