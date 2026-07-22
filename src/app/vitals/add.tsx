import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function LogVitalsScreen() {
  const router = useRouter();
  const [metricType, setMetricType] = useState('Blood Pressure');
  const [systolic, setSystolic] = useState('120');
  const [diastolic, setDiastolic] = useState('80');
  const [value, setValue] = useState('72');
  const [notes, setNotes] = useState('Logged post morning walk.');

  const metrics = [
    'Blood Pressure',
    'Heart Rate',
    'Oxygen Saturation',
    'Blood Sugar',
    'Body Temperature',
  ];

  const handleSave = () => {
    Alert.alert('Vitals Logged', `Successfully saved ${metricType} entry into your NexaCare health timeline.`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="close" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Log New Vitals</Text>
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Select Metric Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsScroll}>
          {metrics.map((m) => {
            const isSelected = metricType === m;
            return (
              <TouchableOpacity
                key={m}
                style={[styles.pill, isSelected && styles.pillSelected]}
                onPress={() => setMetricType(m)}
              >
                <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>{m}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.formCard}>
          <Text style={styles.inputLabel}>{metricType} Input</Text>

          {metricType === 'Blood Pressure' ? (
            <View style={styles.bpRow}>
              <View style={styles.bpField}>
                <Text style={styles.subLabel}>Systolic (mmHg)</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={systolic}
                  onChangeText={setSystolic}
                  placeholder="120"
                />
              </View>
              <Text style={styles.slash}>/</Text>
              <View style={styles.bpField}>
                <Text style={styles.subLabel}>Diastolic (mmHg)</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={diastolic}
                  onChangeText={setDiastolic}
                  placeholder="80"
                />
              </View>
            </View>
          ) : (
            <View style={styles.singleField}>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={value}
                onChangeText={setValue}
              />
            </View>
          )}

          <Text style={[styles.inputLabel, { marginTop: spacing.lg }]}>Notes & Context (Optional)</Text>
          <TextInput
            style={[styles.input, styles.multilineInput]}
            multiline
            numberOfLines={3}
            value={notes}
            onChangeText={setNotes}
            placeholder="e.g. Taken after resting 5 minutes"
          />
        </View>

        {/* Bluetooth Sync Helper */}
        <TouchableOpacity style={styles.deviceSyncBtn} onPress={() => Alert.alert('Bluetooth Scan', 'Searching for connected Omron BP or Dexcom CGM monitor...')}>
          <Ionicons name="bluetooth" size={20} color={colors.primaryContainer} />
          <Text style={styles.deviceSyncText}>Auto-fetch from Bluetooth Device</Text>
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
  pillsScroll: {
    gap: spacing.xs,
    paddingBottom: spacing.xs,
  },
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  pillSelected: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  pillText: {
    ...typography.bodySm,
    fontWeight: '600',
    color: colors.onSurface,
  },
  pillTextSelected: {
    color: colors.white,
  },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  inputLabel: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  subLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginBottom: 4,
  },
  bpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  bpField: {
    flex: 1,
  },
  slash: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.onSurfaceVariant,
    marginTop: 16,
  },
  singleField: {
    marginTop: spacing.xs,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    color: colors.onSurface,
    backgroundColor: colors.surfaceContainer,
  },
  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
    paddingTop: spacing.sm,
  },
  deviceSyncBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  deviceSyncText: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.primaryContainer,
  },
});
