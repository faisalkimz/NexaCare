import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function CycleTrackerScreen() {
  const router = useRouter();
  const [currentDay] = useState(14);
  const [cycleLength] = useState(28);

  const handleLogSymptom = () => {
    Alert.alert('Log Cycle Symptom', 'Saved cramping & temperature log to health history.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ovulation & Cycle Tracker</Text>
        <TouchableOpacity onPress={handleLogSymptom} style={styles.backBtn}>
          <MaterialIcons name="add" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Ionicons name="sparkles" size={32} color={colors.white} />
          <Text style={styles.phaseTag}>PEAK FERTILITY WINDOW</Text>
          <Text style={styles.dayText}>Day {currentDay} of {cycleLength} Day Cycle</Text>
          <Text style={styles.subText}>Estimated Ovulation: Today</Text>
        </View>

        <Text style={styles.sectionTitle}>Logged Health Signals</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Basal Body Temp</Text>
            <Text style={styles.val}>36.7 °C</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Cervical Mucus</Text>
            <Text style={styles.val}>Egg-white (High Fertility)</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logBtn} onPress={handleLogSymptom}>
          <FontAwesome5 name="plus" size={16} color={colors.white} />
          <Text style={styles.logBtnText}>Log Daily Symptoms</Text>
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
  phaseTag: {
    ...typography.labelSm,
    color: colors.white,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: spacing.xs,
  },
  dayText: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.white,
  },
  subText: {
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
    ...typography.bodyMd,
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  logBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
