import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { mockMedications } from '../../mocks/data';
import { Medication } from '../../types';

export default function MedicationTrackerScreen() {
  const router = useRouter();
  const [medications, setMedications] = useState<Medication[]>(mockMedications);
  const [activeTab, setActiveTab] = useState<'all' | 'due' | 'taken'>('all');

  const toggleTakeMedication = (id: string) => {
    setMedications((prev) =>
      prev.map((med) => {
        if (med.id === id) {
          const newStatus = med.status === 'taken' ? 'due' : 'taken';
          return { ...med, status: newStatus };
        }
        return med;
      })
    );
  };

  const takenCount = medications.filter((m) => m.status === 'taken').length;
  const totalCount = medications.length;
  const progressPercent = totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 0;

  const filteredMeds = medications.filter((m) => {
    if (activeTab === 'due') return m.status === 'due' || m.status === 'upcoming';
    if (activeTab === 'taken') return m.status === 'taken';
    return true;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medication Schedule</Text>
        <TouchableOpacity style={styles.headerIcon}>
          <MaterialIcons name="add" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressTitle}>Daily Adherence</Text>
            <Text style={styles.progressSubtitle}>
              {takenCount} of {totalCount} medications taken
            </Text>
          </View>
          <View style={styles.progressRing}>
            <Text style={styles.progressPercentText}>{progressPercent}%</Text>
          </View>
        </View>

        {/* Filter Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'all' && styles.tabActive]}
            onPress={() => setActiveTab('all')}
          >
            <Text style={[styles.tabText, activeTab === 'all' && styles.tabTextActive]}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'due' && styles.tabActive]}
            onPress={() => setActiveTab('due')}
          >
            <Text style={[styles.tabText, activeTab === 'due' && styles.tabTextActive]}>Due</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'taken' && styles.tabActive]}
            onPress={() => setActiveTab('taken')}
          >
            <Text style={[styles.tabText, activeTab === 'taken' && styles.tabTextActive]}>Taken</Text>
          </TouchableOpacity>
        </View>

        {/* List of Medications */}
        <View style={styles.listSection}>
          {filteredMeds.map((med) => {
            const isTaken = med.status === 'taken';

            return (
              <View key={med.id} style={[styles.medCard, isTaken && styles.medCardTaken]}>
                <View style={styles.medHeaderRow}>
                  <View style={[styles.pillIconBg, isTaken && styles.pillIconBgTaken]}>
                    <MaterialIcons
                      name="medication"
                      size={24}
                      color={isTaken ? colors.secondary : colors.primaryContainer}
                    />
                  </View>

                  <View style={styles.medTitleContainer}>
                    <Text style={[styles.medName, isTaken && styles.textStrikethrough]}>{med.name}</Text>
                    <Text style={styles.medDosage}>{med.dosage} • {med.frequency}</Text>
                  </View>

                  <TouchableOpacity
                    style={[styles.checkBtn, isTaken && styles.checkBtnTaken]}
                    onPress={() => toggleTakeMedication(med.id)}
                  >
                    <MaterialIcons
                      name={isTaken ? 'check-circle' : 'radio-button-unchecked'}
                      size={28}
                      color={isTaken ? colors.secondary : colors.outlineVariant}
                    />
                  </TouchableOpacity>
                </View>

                {/* Info Details Grid */}
                <View style={styles.medDetailsGrid}>
                  <View style={styles.detailItem}>
                    <MaterialIcons name="schedule" size={16} color={colors.outline} />
                    <Text style={styles.detailText}>Due {med.dueTime}</Text>
                  </View>

                  <View style={styles.detailItem}>
                    <MaterialIcons name="person" size={16} color={colors.outline} />
                    <Text style={styles.detailText}>{med.prescribedBy}</Text>
                  </View>

                  {med.refillsRemaining !== undefined && (
                    <View style={styles.detailItem}>
                      <MaterialIcons name="autorenew" size={16} color={colors.outline} />
                      <Text style={styles.detailText}>{med.refillsRemaining} refills left</Text>
                    </View>
                  )}
                </View>

                {/* Instructions Alert Banner */}
                {med.instructions && (
                  <View style={styles.instructionsBox}>
                    <MaterialIcons name="info-outline" size={16} color={colors.primaryContainer} />
                    <Text style={styles.instructionsText}>{med.instructions}</Text>
                  </View>
                )}
              </View>
            );
          })}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  headerIcon: {
    padding: spacing.xs,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.xl,
    padding: spacing.lg,
    ...shadows.md,
  },
  progressTextContainer: {
    flex: 1,
  },
  progressTitle: {
    ...typography.titleLg,
    color: colors.white,
    marginBottom: spacing.xxs,
  },
  progressSubtitle: {
    ...typography.bodySm,
    color: colors.onPrimaryContainer,
  },
  progressRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
  progressPercentText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '800',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.full,
    padding: spacing.xxs,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: radii.full,
  },
  tabActive: {
    backgroundColor: colors.white,
    ...shadows.sm,
  },
  tabText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  tabTextActive: {
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  listSection: {
    gap: spacing.md,
  },
  medCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: spacing.md,
    ...shadows.sm,
  },
  medCardTaken: {
    backgroundColor: '#F7FAF9',
    borderColor: colors.secondaryContainer,
  },
  medHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  pillIconBg: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: 'rgba(23, 92, 211, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillIconBgTaken: {
    backgroundColor: 'rgba(0, 107, 95, 0.1)',
  },
  medTitleContainer: {
    flex: 1,
  },
  medName: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  textStrikethrough: {
    textDecorationLine: 'line-through',
    color: colors.outline,
  },
  medDosage: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontSize: 13,
  },
  checkBtn: {
    padding: spacing.xs,
  },
  checkBtnTaken: {},
  medDetailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerLow,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  detailText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  instructionsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(23, 92, 211, 0.06)',
    padding: spacing.sm,
    borderRadius: radii.md,
  },
  instructionsText: {
    ...typography.bodySm,
    fontSize: 12,
    color: colors.primaryContainer,
    flex: 1,
  },
});
