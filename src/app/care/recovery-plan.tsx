import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface Task {
  id: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  iconColor: string;
  iconBg: string;
  title: string;
  desc: string;
  done: boolean;
}

const watchItems = [
  { icon: 'device-thermostat' as const, label: 'Fever above 38°C' },
  { icon: 'water-drop' as const, label: 'Excessive redness / swelling' },
  { icon: 'sentiment-very-dissatisfied' as const, label: 'Sharp, worsening pain' },
];

export default function RecoveryPlanScreen() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      icon: 'medication',
      iconColor: colors.tertiary,
      iconBg: 'rgba(176, 201, 232, 0.15)',
      title: 'Amlodipine (5mg)',
      desc: 'Take one tablet each morning with breakfast to manage blood pressure.',
      done: false,
    },
    {
      id: '2',
      icon: 'healing',
      iconColor: colors.secondary,
      iconBg: 'rgba(137, 245, 227, 0.15)',
      title: 'Blood Pressure Check',
      desc: 'Record morning and evening readings using your home monitor.',
      done: false,
    },
    {
      id: '3',
      icon: 'directions-walk',
      iconColor: colors.primary,
      iconBg: 'rgba(218, 226, 255, 0.3)',
      title: 'Light Exercise',
      desc: 'Walk 15-20 minutes at a comfortable pace. Avoid strenuous activity.',
      done: false,
    },
  ]);

  const remainingCount = tasks.filter((t) => !t.done).length;

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recovery Plan</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Greeting */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingTitle}>Good morning, Amina.</Text>
          <Text style={styles.greetingSub}>
            Day 3 of your post-consultation recovery. You are making steady progress. Here is your personalized plan for today.
          </Text>
        </View>

        {/* Today's Protocol */}
        <View style={styles.card}>
          <View style={styles.protocolHeader}>
            <Text style={styles.protocolTitle}>Today's Protocol</Text>
            <View style={styles.remainingPill}>
              <Text style={styles.remainingText}>{remainingCount} Tasks Remaining</Text>
            </View>
          </View>

          {tasks.map((task) => (
            <View key={task.id} style={[styles.taskRow, task.done && styles.taskDone]}>
              <View style={[styles.taskIconWrap, { backgroundColor: task.iconBg }]}>
                <MaterialIcons name={task.icon} size={22} color={task.iconColor} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.taskTitle, task.done && styles.taskTitleDone]}>{task.title}</Text>
                <Text style={styles.taskDesc}>{task.desc}</Text>
              </View>
              <TouchableOpacity
                style={[styles.markBtn, task.done && styles.markBtnDone]}
                onPress={() => toggleTask(task.id)}
              >
                <Text style={[styles.markBtnText, task.done && styles.markBtnTextDone]}>
                  {task.done ? 'Done ✓' : 'Mark Done'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Guidance Bento Row */}
        <View style={styles.bentoRow}>
          {/* Mobility */}
          <View style={[styles.bentoCard, { flex: 1 }]}>
            <View style={styles.bentoHeader}>
              <MaterialIcons name="directions-walk" size={20} color={colors.secondary} />
              <Text style={styles.bentoTitle}>Mobility</Text>
            </View>
            <Text style={styles.bentoText}>
              Short, slow walks around the house (5-10 minutes). Avoid lifting objects heavier than 2kg.
            </Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '25%' }]} />
            </View>
            <Text style={styles.progressLabel}>Goal: 20 mins total</Text>
          </View>

          {/* Nutrition */}
          <View style={[styles.bentoCard, { flex: 1 }]}>
            <View style={styles.bentoHeader}>
              <MaterialIcons name="restaurant" size={20} color={colors.tertiary} />
              <Text style={styles.bentoTitle}>Nutrition</Text>
            </View>
            <View style={styles.nutritionList}>
              <View style={styles.nutritionItem}>
                <View style={[styles.bulletDot, { backgroundColor: colors.tertiary }]} />
                <Text style={styles.nutritionText}>Low sodium diet</Text>
              </View>
              <View style={styles.nutritionItem}>
                <View style={[styles.bulletDot, { backgroundColor: colors.tertiary }]} />
                <Text style={styles.nutritionText}>2.5L Water minimum</Text>
              </View>
              <View style={styles.nutritionItem}>
                <View style={[styles.bulletDot, { backgroundColor: colors.error }]} />
                <Text style={styles.nutritionText}>Avoid spicy/heavy meals</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Daily Check-in Hero */}
        <View style={styles.checkInCard}>
          <View style={styles.checkInGradient}>
            <Text style={styles.checkInTitle}>How are you feeling?</Text>
            <Text style={styles.checkInDesc}>Your daily check-in helps us track your recovery.</Text>
            <TouchableOpacity
              style={styles.checkInBtn}
              onPress={() => Alert.alert('Daily Check-in', 'Check-in form launched (simulated)')}
            >
              <MaterialIcons name="assignment" size={18} color={colors.white} />
              <Text style={styles.checkInBtnText}>Start Check-in</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Watch For */}
        <View style={styles.card}>
          <Text style={styles.protocolTitle}>Watch For</Text>
          <View style={{ gap: spacing.md, marginTop: spacing.md }}>
            {watchItems.map((item, idx) => (
              <View key={idx} style={styles.watchRow}>
                <MaterialIcons name={item.icon} size={22} color={colors.error} />
                <Text style={styles.watchText}>{item.label}</Text>
              </View>
            ))}
          </View>
          <View style={styles.watchDivider} />
          <TouchableOpacity
            style={styles.contactBtn}
            onPress={() => router.push('/messages' as any)}
          >
            <MaterialIcons name="support-agent" size={20} color={colors.onSurface} />
            <Text style={styles.contactBtnText}>Contact Care Team</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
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
  backBtn: { padding: spacing.xs },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  greetingSection: {
    marginBottom: spacing.sm,
  },
  greetingTitle: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  greetingSub: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    lineHeight: 24,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  protocolHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  protocolTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  remainingPill: {
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  remainingText: {
    ...typography.labelSm,
    color: colors.onPrimaryContainer,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.background,
    marginBottom: spacing.sm,
  },
  taskDone: {
    opacity: 0.5,
  },
  taskIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskTitle: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  taskTitleDone: {
    textDecorationLine: 'line-through',
  },
  taskDesc: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  markBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  markBtnDone: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  markBtnText: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
  },
  markBtnTextDone: {
    color: colors.white,
  },
  bentoRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  bentoCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  bentoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  bentoTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontSize: 16,
  },
  bentoText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.md,
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: colors.surfaceVariant,
    borderRadius: radii.full,
  },
  progressFill: {
    height: 6,
    backgroundColor: colors.secondary,
    borderRadius: radii.full,
  },
  progressLabel: {
    ...typography.labelSm,
    color: colors.outline,
    textAlign: 'right',
    marginTop: spacing.xxs,
  },
  nutritionList: {
    gap: spacing.sm,
  },
  nutritionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  nutritionText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  checkInCard: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.primaryContainer,
    ...shadows.md,
  },
  checkInGradient: {
    padding: spacing.lg,
    gap: spacing.xs,
  },
  checkInTitle: {
    ...typography.titleLg,
    color: colors.white,
  },
  checkInDesc: {
    ...typography.bodySm,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.md,
  },
  checkInBtn: {
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  checkInBtnText: {
    ...typography.labelMd,
    color: colors.white,
    fontWeight: '700',
  },
  watchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  watchText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  watchDivider: {
    height: 1,
    backgroundColor: colors.outlineVariant,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
    opacity: 0.4,
  },
  contactBtn: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  contactBtnText: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '700',
  },
});
