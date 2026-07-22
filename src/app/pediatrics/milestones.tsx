import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function DevelopmentalMilestonesScreen() {
  const router = useRouter();

  const [milestones, setMilestones] = useState([
    { title: 'Gross Motor: Runs smoothly & kicks ball', achieved: true, category: 'Physical' },
    { title: 'Language: Uses 4-5 word sentences', achieved: true, category: 'Cognitive' },
    { title: 'Social: Dresses self with supervision', achieved: true, category: 'Social' },
    { title: 'Fine Motor: Copies a circle shape', achieved: false, category: 'Physical' },
  ]);

  const toggleMilestone = (idx: number) => {
    const updated = [...milestones];
    updated[idx].achieved = !updated[idx].achieved;
    setMilestones(updated);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Developmental Milestones</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <FontAwesome5 name="baby-carriage" size={28} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>CDC & AAP Guidelines</Text>
            <Text style={styles.bannerSub}>Track physical, cognitive, and social speech milestones for early intervention awareness.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Child Growth Milestones</Text>

        {milestones.map((m, idx) => (
          <TouchableOpacity key={idx} style={styles.mCard} onPress={() => toggleMilestone(idx)}>
            <Ionicons
              name={m.achieved ? 'checkmark-circle' : 'ellipse-outline'}
              size={24}
              color={m.achieved ? colors.success : colors.outline}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.mCat}>{m.category}</Text>
              <Text style={[styles.mTitle, m.achieved && styles.mTitleDone]}>{m.title}</Text>
            </View>
          </TouchableOpacity>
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
  bannerCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  bannerMeta: {
    flex: 1,
  },
  bannerTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  bannerSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  mCard: {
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
  mCat: {
    ...typography.labelSm,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  mTitle: {
    ...typography.bodyMd,
    fontWeight: '600',
    color: colors.onSurface,
  },
  mTitleDone: {
    textDecorationLine: 'line-through',
    color: colors.onSurfaceVariant,
  },
});
