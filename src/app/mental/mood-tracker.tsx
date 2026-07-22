import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function MoodTrackerScreen() {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState('Great');
  const [triggers, setTriggers] = useState<string[]>(['Work', 'Sleep']);

  const moods = [
    { label: 'Great', emoji: '😄', color: colors.success },
    { label: 'Calm', emoji: '😌', color: colors.primaryContainer },
    { label: 'Neutral', emoji: '😐', color: colors.secondary },
    { label: 'Anxious', emoji: '😰', color: '#F59E0B' },
    { label: 'Sad', emoji: '😢', color: colors.error },
  ];

  const triggerOptions = ['Work', 'Sleep', 'Exercise', 'Family', 'Nutrition', 'Weather'];

  const toggleTrigger = (t: string) => {
    if (triggers.includes(t)) {
      setTriggers(triggers.filter((item) => item !== t));
    } else {
      setTriggers([...triggers, t]);
    }
  };

  const handleSaveMood = () => {
    Alert.alert('Mood Logged', `Saved your mood as "${selectedMood}". Added to weekly mental wellness analytics.`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mood & Anxiety Tracker</Text>
        <TouchableOpacity onPress={handleSaveMood} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>How are you feeling right now?</Text>
        
        <View style={styles.moodGrid}>
          {moods.map((m) => {
            const active = selectedMood === m.label;
            return (
              <TouchableOpacity
                key={m.label}
                style={[styles.moodCard, active && { borderColor: m.color, backgroundColor: `${m.color}15` }]}
                onPress={() => setSelectedMood(m.label)}
              >
                <Text style={styles.emojiText}>{m.emoji}</Text>
                <Text style={[styles.moodLabel, active && { color: m.color }]}>{m.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>What factors influenced your mood?</Text>
        <View style={styles.chipsGrid}>
          {triggerOptions.map((t) => {
            const active = triggers.includes(t);
            return (
              <TouchableOpacity
                key={t}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => toggleTrigger(t)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{t}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity style={styles.saveActionBtn} onPress={handleSaveMood}>
          <Text style={styles.saveActionText}>Log Mood Entry</Text>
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
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  moodGrid: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  moodCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: 4,
  },
  emojiText: {
    fontSize: 28,
  },
  moodLabel: {
    ...typography.labelSm,
    fontWeight: '700',
    color: colors.onSurface,
  },
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  chipActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  chipText: {
    ...typography.bodySm,
    color: colors.onSurface,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.white,
  },
  saveActionBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  saveActionText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
