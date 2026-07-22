import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function TelehealthTriageScreen() {
  const router = useRouter();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Fever']);
  const [severity, setSeverity] = useState<'Mild' | 'Moderate' | 'Severe'>('Moderate');

  const symptomsList = [
    'Fever & Chills',
    'Persistent Cough',
    'Chest Tightness',
    'Shortness of Breath',
    'Severe Headache',
    'Abdominal Pain',
    'Dizziness',
    'Skin Rash',
  ];

  const toggleSymptom = (sym: string) => {
    if (selectedSymptoms.includes(sym)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, sym]);
    }
  };

  const handleEvaluate = () => {
    if (severity === 'Severe' || selectedSymptoms.includes('Chest Tightness')) {
      Alert.alert(
        'High Urgency Triage Warning',
        'Your selected symptoms indicate a potential high-priority condition. We recommend immediate ER care or pressing SOS.',
        [
          { text: 'Call Emergency SOS', onPress: () => router.push('/care/emergency' as any) },
          { text: 'Proceed to Doctor Chat', onPress: () => router.push('/care/consultation-chat' as any) },
        ]
      );
    } else {
      router.push('/telehealth/waiting-room-interactive' as any);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Symptom Triage</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <FontAwesome5 name="robot" size={28} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>NexaCare Smart Triage</Text>
            <Text style={styles.bannerSub}>
              Answer a few questions so we can route you to the right specialist or emergency channel.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>What symptoms are you experiencing?</Text>
        <View style={styles.symptomsGrid}>
          {symptomsList.map((sym) => {
            const active = selectedSymptoms.includes(sym);
            return (
              <TouchableOpacity
                key={sym}
                style={[styles.symChip, active && styles.symChipActive]}
                onPress={() => toggleSymptom(sym)}
              >
                <MaterialIcons
                  name={active ? 'check-circle' : 'add-circle-outline'}
                  size={18}
                  color={active ? colors.white : colors.onSurfaceVariant}
                />
                <Text style={[styles.symText, active && styles.symTextActive]}>{sym}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Symptom Severity Level</Text>
        <View style={styles.severityRow}>
          {(['Mild', 'Moderate', 'Severe'] as const).map((lvl) => {
            const active = severity === lvl;
            const lvlColor = lvl === 'Mild' ? colors.success : lvl === 'Moderate' ? '#F59E0B' : colors.error;
            return (
              <TouchableOpacity
                key={lvl}
                style={[
                  styles.sevCard,
                  active && { borderColor: lvlColor, backgroundColor: `${lvlColor}10` },
                ]}
                onPress={() => setSeverity(lvl)}
              >
                <Text style={[styles.sevTitle, active && { color: lvlColor }]}>{lvl}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity style={styles.evalBtn} onPress={handleEvaluate}>
          <Text style={styles.evalBtnText}>Evaluate & Connect Doctor</Text>
          <MaterialIcons name="arrow-forward" size={20} color={colors.white} />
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
  symptomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  symChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  symChipActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  symText: {
    ...typography.bodySm,
    color: colors.onSurface,
    fontWeight: '600',
  },
  symTextActive: {
    color: colors.white,
  },
  severityRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  sevCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  sevTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  evalBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  evalBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
