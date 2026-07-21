import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const bodyAreas = [
  { id: 'head', label: 'Head & Neck', icon: 'face' as const },
  { id: 'chest', label: 'Chest & Heart', icon: 'favorite' as const },
  { id: 'abdomen', label: 'Abdomen & Gut', icon: 'restaurant' as const },
  { id: 'limbs', label: 'Arms & Legs', icon: 'accessibility-new' as const },
  { id: 'skin', label: 'Skin & Rash', icon: 'healing' as const },
  { id: 'general', label: 'General / Fatigue', icon: 'hotel' as const },
];

const symptomSuggestions: Record<string, string[]> = {
  head: ['Headache', 'Dizziness', 'Blurred vision', 'Jaw pain', 'Ear ache'],
  chest: ['Chest tightness', 'Shortness of breath', 'Palpitations', 'Cough'],
  abdomen: ['Nausea', 'Abdominal pain', 'Bloating', 'Loss of appetite'],
  limbs: ['Joint pain', 'Swelling', 'Numbness / tingling', 'Muscle cramps'],
  skin: ['Rash', 'Itching', 'Bruising', 'Wound that won&#39;t heal'],
  general: ['Fever', 'Fatigue', 'Night sweats', 'Unexplained weight loss'],
};

type Severity = 'mild' | 'moderate' | 'severe';

export default function SymptomCheckerScreen() {
  const router = useRouter();
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [severity, setSeverity] = useState<Severity>('mild');

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const handleSubmit = () => {
    if (selectedSymptoms.length === 0) {
      Alert.alert('Select Symptoms', 'Please choose at least one symptom to proceed.');
      return;
    }
    Alert.alert(
      'Guidance Ready',
      `Based on your ${selectedSymptoms.length} symptom(s) in the ${selectedArea} area with ${severity} severity, we recommend scheduling a telemedicine consultation.\n\nWould you like to book now?`,
      [
        { text: 'Book Consultation', onPress: () => router.push('/appointments/book' as any) },
        { text: 'View Care Options', onPress: () => router.push('/(tabs)/care' as any) },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Symptom Checker</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Step 1: Body Area */}
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>STEP 1</Text>
        </View>
        <Text style={styles.stepQuestion}>Where are you experiencing discomfort?</Text>

        <View style={styles.areaGrid}>
          {bodyAreas.map((area) => {
            const isSelected = selectedArea === area.id;
            return (
              <TouchableOpacity
                key={area.id}
                style={[styles.areaCard, isSelected && styles.areaCardSelected]}
                onPress={() => {
                  setSelectedArea(area.id);
                  setSelectedSymptoms([]);
                }}
              >
                <MaterialIcons name={area.icon} size={24} color={isSelected ? colors.primary : colors.onSurfaceVariant} />
                <Text style={[styles.areaLabel, isSelected && styles.areaLabelSelected]}>{area.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Step 2: Symptoms */}
        {selectedArea && (
          <>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>STEP 2</Text>
            </View>
            <Text style={styles.stepQuestion}>Select your symptoms</Text>
            <View style={styles.symptomsWrap}>
              {symptomSuggestions[selectedArea]?.map((s) => {
                const isSelected = selectedSymptoms.includes(s);
                return (
                  <TouchableOpacity
                    key={s}
                    style={[styles.symptomChip, isSelected && styles.symptomChipSelected]}
                    onPress={() => toggleSymptom(s)}
                  >
                    <MaterialIcons
                      name={isSelected ? 'check-circle' : 'radio-button-unchecked'}
                      size={16}
                      color={isSelected ? colors.primary : colors.outline}
                    />
                    <Text style={[styles.symptomText, isSelected && styles.symptomTextSelected]}>{s}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {/* Step 3: Severity */}
        {selectedSymptoms.length > 0 && (
          <>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>STEP 3</Text>
            </View>
            <Text style={styles.stepQuestion}>How severe are your symptoms?</Text>
            <View style={styles.severityRow}>
              {(['mild', 'moderate', 'severe'] as Severity[]).map((sev) => {
                const isActive = severity === sev;
                const sevColors: Record<Severity, string> = { mild: colors.secondary, moderate: colors.warning, severe: colors.error };
                return (
                  <TouchableOpacity
                    key={sev}
                    style={[styles.severityCard, isActive && { borderColor: sevColors[sev], borderWidth: 2 }]}
                    onPress={() => setSeverity(sev)}
                  >
                    <View style={[styles.sevDot, { backgroundColor: sevColors[sev] }]} />
                    <Text style={[styles.sevLabel, isActive && { color: sevColors[sev], fontWeight: '700' }]}>
                      {sev.charAt(0).toUpperCase() + sev.slice(1)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {/* Submit */}
        {selectedSymptoms.length > 0 && (
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitBtnText}>Get Care Guidance</Text>
            <MaterialIcons name="arrow-forward" size={18} color={colors.white} />
          </TouchableOpacity>
        )}

        {/* Disclaimer */}
        <View style={styles.disclaimerCard}>
          <MaterialIcons name="info-outline" size={18} color={colors.outline} />
          <Text style={styles.disclaimerText}>
            This tool provides guidance only and does not replace professional medical diagnosis. If you are experiencing a medical emergency, call emergency services immediately.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: {
    height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant,
  },
  backBtn: { padding: spacing.xs },
  headerTitle: { ...typography.titleLg, color: colors.onSurface },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  stepBadge: { backgroundColor: colors.primaryContainer, alignSelf: 'flex-start', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.xs },
  stepBadgeText: { ...typography.labelSm, color: colors.white, fontWeight: '700' },
  stepQuestion: { ...typography.headlineLgMobile, color: colors.onSurface, fontSize: 18 },
  areaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  areaCard: {
    width: '48%', height: 72, backgroundColor: colors.white, borderRadius: radii.lg, borderWidth: 1,
    borderColor: colors.outlineVariant, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, gap: spacing.sm, ...shadows.sm,
  },
  areaCardSelected: { borderWidth: 2, borderColor: colors.primary, backgroundColor: 'rgba(23, 92, 211, 0.04)' },
  areaLabel: { ...typography.labelMd, color: colors.onSurface, flex: 1 },
  areaLabelSelected: { color: colors.primary, fontWeight: '700' },
  symptomsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  symptomChip: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, backgroundColor: colors.white,
    paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radii.full,
    borderWidth: 1, borderColor: colors.outlineVariant,
  },
  symptomChipSelected: { borderColor: colors.primary, backgroundColor: 'rgba(23, 92, 211, 0.06)' },
  symptomText: { ...typography.labelSm, color: colors.onSurface },
  symptomTextSelected: { color: colors.primary, fontWeight: '700' },
  severityRow: { flexDirection: 'row', gap: spacing.md },
  severityCard: {
    flex: 1, height: 56, backgroundColor: colors.white, borderRadius: radii.md, borderWidth: 1,
    borderColor: colors.outlineVariant, alignItems: 'center', justifyContent: 'center', gap: spacing.xxs, ...shadows.sm,
  },
  sevDot: { width: 10, height: 10, borderRadius: 5 },
  sevLabel: { ...typography.labelSm, color: colors.onSurfaceVariant },
  submitBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.sm,
  },
  submitBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  disclaimerCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, backgroundColor: colors.surfaceContainerLow,
    padding: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: colors.outlineVariant,
  },
  disclaimerText: { ...typography.bodySm, color: colors.outline, flex: 1, lineHeight: 18 },
});
