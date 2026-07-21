import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const moodOptions = [
  { level: 1, label: 'Great', icon: 'sentiment-very-satisfied' as const, color: colors.secondary },
  { level: 2, label: 'Good', icon: 'sentiment-satisfied' as const, color: colors.primary },
  { level: 3, label: 'Okay', icon: 'sentiment-neutral' as const, color: colors.warning },
  { level: 4, label: 'Unwell', icon: 'sentiment-dissatisfied' as const, color: colors.error },
];

export default function DailyRecoveryCheckInScreen() {
  const router = useRouter();

  const [selectedMood, setSelectedMood] = useState(2);
  const [painLevel, setPainLevel] = useState(2);
  const [systolic, setSystolic] = useState('120');
  const [diastolic, setDiastolic] = useState('80');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    Alert.alert(
      'Check-In Recorded',
      `Thank you, Amina! Your daily check-in (BP: ${systolic}/${diastolic} mmHg, Pain: ${painLevel}/10) has been logged and shared with Dr. Okello.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daily Check-In</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerDay}>Day 3 Recovery Protocol</Text>
          <Text style={styles.bannerSub}>Daily symptoms and vitals reporting for Amina Nansubuga.</Text>
        </View>

        {/* Mood/Overall Feeling */}
        <Text style={styles.sectionTitle}>How are you feeling overall today?</Text>
        <View style={styles.moodRow}>
          {moodOptions.map((item) => {
            const isSelected = selectedMood === item.level;
            return (
              <TouchableOpacity
                key={item.level}
                style={[
                  styles.moodCard,
                  isSelected && { borderColor: item.color, borderWidth: 2, backgroundColor: 'rgba(23, 92, 211, 0.04)' },
                ]}
                onPress={() => setSelectedMood(item.level)}
              >
                <MaterialIcons name={item.icon} size={32} color={item.color} />
                <Text style={[styles.moodLabel, isSelected && { color: item.color, fontWeight: '700' }]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Pain Level Bar */}
        <Text style={styles.sectionTitle}>Pain Level (0 = None, 10 = Severe)</Text>
        <View style={styles.card}>
          <View style={styles.painRow}>
            <Text style={styles.painValue}>Level {painLevel}</Text>
            <Text style={styles.painLabel}>{painLevel === 0 ? 'No Pain' : painLevel <= 3 ? 'Mild' : 'Moderate'}</Text>
          </View>
          <View style={styles.sliderBar}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <TouchableOpacity
                key={num}
                style={[styles.sliderDot, num === painLevel && styles.sliderDotSelected]}
                onPress={() => setPainLevel(num)}
              >
                <Text style={[styles.sliderNum, num === painLevel && styles.sliderNumSelected]}>{num}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Blood Pressure Log */}
        <Text style={styles.sectionTitle}>Today&#39;s Vitals (Blood Pressure)</Text>
        <View style={styles.card}>
          <View style={styles.bpRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.bpLabel}>Systolic (mmHg)</Text>
              <TextInput style={styles.bpInput} keyboardType="numeric" value={systolic} onChangeText={setSystolic} />
            </View>
            <Text style={styles.slash}>/</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.bpLabel}>Diastolic (mmHg)</Text>
              <TextInput style={styles.bpInput} keyboardType="numeric" value={diastolic} onChangeText={setDiastolic} />
            </View>
          </View>
        </View>

        {/* Notes */}
        <Text style={styles.sectionTitle}>Additional Notes for Care Team</Text>
        <View style={styles.card}>
          <TextInput
            style={styles.notesInput}
            multiline
            numberOfLines={3}
            placeholder="Any symptoms, discomfort, or questions..."
            placeholderTextColor={colors.outline}
            value={notes}
            onChangeText={setNotes}
          />
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>Submit Daily Log</Text>
        </TouchableOpacity>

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
  banner: { backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, ...shadows.sm },
  bannerDay: { ...typography.titleLg, color: colors.white },
  bannerSub: { ...typography.bodySm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  moodRow: { flexDirection: 'row', gap: spacing.sm },
  moodCard: {
    flex: 1, backgroundColor: colors.white, borderRadius: radii.md, borderWidth: 1,
    borderColor: colors.outlineVariant, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.md, gap: spacing.xs, ...shadows.sm,
  },
  moodLabel: { ...typography.labelSm, color: colors.onSurfaceVariant },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  painRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  painValue: { ...typography.titleLg, color: colors.onSurface, fontWeight: '700' },
  painLabel: { ...typography.labelMd, color: colors.secondary, fontWeight: '600' },
  sliderBar: { flexDirection: 'row', justifyContent: 'space-between' },
  sliderDot: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.surfaceContainerLow, alignItems: 'center', justifyContent: 'center' },
  sliderDotSelected: { backgroundColor: colors.primary },
  sliderNum: { ...typography.labelSm, color: colors.onSurfaceVariant },
  sliderNumSelected: { color: colors.white, fontWeight: '700' },
  bpRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bpLabel: { ...typography.labelSm, color: colors.onSurfaceVariant, marginBottom: spacing.xxs },
  bpInput: {
    height: 44, borderRadius: radii.sm, borderWidth: 1, borderColor: colors.outlineVariant,
    paddingHorizontal: spacing.md, ...typography.titleLg, color: colors.onSurface, textAlign: 'center',
  },
  slash: { ...typography.headlineLgMobile, color: colors.outline, marginTop: 16 },
  notesInput: { ...typography.bodyMd, color: colors.onSurface, textAlignVertical: 'top', minHeight: 70 },
  submitBtn: { height: 52, backgroundColor: colors.primary, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm },
  submitBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
