import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function PregnancyTrackerScreen() {
  const router = useRouter();
  const [currentWeek] = useState(24);
  const [dueDate] = useState('November 14, 2026');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pregnancy & Maternity</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Progress Card */}
        <View style={styles.heroCard}>
          <FontAwesome5 name="baby" size={32} color={colors.white} />
          <Text style={styles.weekText}>Week {currentWeek} of 40</Text>
          <Text style={styles.sizeText}>Baby is the size of an Cantaloupe 🍈</Text>
          <Text style={styles.dueText}>Estimated Due Date: {dueDate}</Text>
        </View>

        <Text style={styles.sectionTitle}>Trimester 2 Highlights</Text>
        <View style={styles.card}>
          <Text style={styles.itemTitle}>• Fetal Hearing Developed</Text>
          <Text style={styles.itemSub}>Your baby can now hear your voice and heartbeat clearly.</Text>

          <Text style={[styles.itemTitle, { marginTop: spacing.md }]}>• Next Obstetrician Appointment</Text>
          <Text style={styles.itemSub}>Dr. Grace Nansubuga (OB-GYN) • Ultrasound Scan at Week 26.</Text>
        </View>

        {/* Quick Nav */}
        <TouchableOpacity style={styles.navCard} onPress={() => router.push('/women/kick-counter' as any)}>
          <FontAwesome5 name="stopwatch" size={20} color={colors.primaryContainer} />
          <Text style={styles.navText}>Open Fetal Kick Counter & Contraction Timer</Text>
          <MaterialIcons name="chevron-right" size={22} color={colors.onSurfaceVariant} />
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
  weekText: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.white,
    marginTop: spacing.xs,
  },
  sizeText: {
    ...typography.bodyLg,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  dueText: {
    ...typography.labelSm,
    color: colors.white,
    marginTop: spacing.xs,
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
  },
  itemTitle: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  itemSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  navCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  navText: {
    flex: 1,
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
});
