import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function PediatricVaccineScheduleScreen() {
  const router = useRouter();

  const [schedule] = useState([
    { age: 'At Birth', vaccine: 'BCG & Oral Polio (OPV 0)', status: 'Completed', color: colors.success },
    { age: '6 Weeks', vaccine: 'Penta 1 + Rotavirus 1 + PCV 1', status: 'Completed', color: colors.success },
    { age: '10 Weeks', vaccine: 'Penta 2 + Rotavirus 2 + PCV 2', status: 'Completed', color: colors.success },
    { age: '14 Weeks', vaccine: 'Penta 3 + IPV + PCV 3', status: 'Completed', color: colors.success },
    { age: '9 Months', vaccine: 'Measles-Rubella 1 + Yellow Fever', status: 'Upcoming (Aug 2026)', color: '#F59E0B' },
  ]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pediatric Vaccine Schedule</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>National EPI Immunization Timeline</Text>
          <Text style={styles.cardSub}>Malik Ssentongo Jr. • Registered at Mulago Pediatrics</Text>
        </View>

        {schedule.map((s, idx) => (
          <View key={idx} style={styles.vaxItem}>
            <View style={styles.ageCol}>
              <Text style={styles.ageText}>{s.age}</Text>
            </View>
            <View style={styles.infoCol}>
              <Text style={styles.vaxName}>{s.vaccine}</Text>
              <View style={[styles.statusPill, { backgroundColor: `${s.color}15` }]}>
                <Text style={[styles.statusText, { color: s.color }]}>{s.status}</Text>
              </View>
            </View>
          </View>
        ))}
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
  card: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    ...shadows.sm,
  },
  cardTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
  },
  cardSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  vaxItem: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    alignItems: 'center',
  },
  ageCol: {
    width: 80,
    paddingVertical: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceContainer,
    borderRadius: radii.sm,
  },
  ageText: {
    ...typography.labelLg,
    fontWeight: '800',
    color: colors.onSurface,
  },
  infoCol: {
    flex: 1,
    gap: 4,
  },
  vaxName: {
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  statusPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  statusText: {
    ...typography.labelSm,
    fontWeight: '700',
  },
});
