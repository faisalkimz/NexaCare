import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const daysOfWeek = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export default function MedicationReminderScreen() {
  const router = useRouter();

  const [medName, setMedName] = useState('Amlodipine Besylate');
  const [dosage, setDosage] = useState('5mg');
  const [time, setTime] = useState('08:00 AM');
  const [selectedDays, setSelectedDays] = useState<string[]>(['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']);
  const [enableSound, setEnableSound] = useState(true);
  const [vibrate, setVibrate] = useState(true);
  const [refillReminder, setRefillReminder] = useState(true);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = () => {
    if (!medName.trim() || !dosage.trim() || !time.trim()) {
      Alert.alert('Validation Error', 'Please fill out medication name, dosage, and time.');
      return;
    }
    Alert.alert(
      'Reminder Scheduled',
      `Medication reminder saved successfully for ${medName} ${dosage} at ${time}.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="close" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Reminder</Text>
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Medication Name */}
        <Text style={styles.sectionTitle}>MEDICATION INFO</Text>
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Medication Name</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="medication" size={20} color={colors.primary} />
            <TextInput
              style={styles.input}
              value={medName}
              onChangeText={setMedName}
              placeholder="e.g. Amlodipine"
              placeholderTextColor={colors.outline}
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: spacing.md }]}>Dosage Strength</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="fitness-center" size={20} color={colors.primary} />
            <TextInput
              style={styles.input}
              value={dosage}
              onChangeText={setDosage}
              placeholder="e.g. 5mg or 1 Tablet"
              placeholderTextColor={colors.outline}
            />
          </View>
        </View>

        {/* Schedule & Time */}
        <Text style={styles.sectionTitle}>SCHEDULE</Text>
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Reminder Time</Text>
          <TouchableOpacity
            style={styles.timeContainer}
            onPress={() => {
              Alert.alert('Time Picker', 'Time selection dialog (simulated)');
              setTime(time === '08:00 AM' ? '09:00 AM' : '08:00 AM');
            }}
          >
            <MaterialIcons name="schedule" size={20} color={colors.primary} />
            <Text style={styles.timeText}>{time}</Text>
            <MaterialIcons name="arrow-drop-down" size={24} color={colors.onSurfaceVariant} />
          </TouchableOpacity>

          <Text style={[styles.fieldLabel, { marginTop: spacing.md }]}>Repeat Days</Text>
          <View style={styles.daysRow}>
            {daysOfWeek.map((day) => {
              const isSelected = selectedDays.includes(day);
              return (
                <TouchableOpacity
                  key={day}
                  style={[styles.dayCircle, isSelected && styles.dayCircleSelected]}
                  onPress={() => toggleDay(day)}
                >
                  <Text style={[styles.dayText, isSelected && styles.dayTextSelected]}>{day}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Alerts & Sounds */}
        <Text style={styles.sectionTitle}>ALERT SETTINGS</Text>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchTextContainer}>
              <Text style={styles.switchTitle}>Enable Alarm Sound</Text>
              <Text style={styles.switchSub}>Chime alerts when doses are due</Text>
            </View>
            <Switch
              value={enableSound}
              onValueChange={setEnableSound}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchTextContainer}>
              <Text style={styles.switchTitle}>Vibrate</Text>
              <Text style={styles.switchSub}>Haptic alerts on time</Text>
            </View>
            <Switch
              value={vibrate}
              onValueChange={setVibrate}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchTextContainer}>
              <Text style={styles.switchTitle}>Refill Reminders</Text>
              <Text style={styles.switchSub}>Notify when supply reaches 5 days left</Text>
            </View>
            <Switch
              value={refillReminder}
              onValueChange={setRefillReminder}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Save CTA */}
        <TouchableOpacity style={styles.saveBtnBottom} onPress={handleSave}>
          <Text style={styles.saveBtnTextBottom}>Create Reminder Alert</Text>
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
  saveBtn: { padding: spacing.xs },
  saveBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  fieldLabel: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '600', marginBottom: spacing.xs },
  inputContainer: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderWidth: 1,
    borderColor: colors.outlineVariant, borderRadius: radii.sm, paddingHorizontal: spacing.md, height: 48,
  },
  input: { flex: 1, ...typography.bodyMd, color: colors.onSurface },
  timeContainer: {
    flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch', borderWidth: 1,
    borderColor: colors.outlineVariant, borderRadius: radii.sm, paddingHorizontal: spacing.md, height: 48,
  },
  timeText: { flex: 1, ...typography.titleLg, color: colors.onSurface, fontSize: 16, marginLeft: spacing.sm },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs },
  dayCircle: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.outlineVariant,
  },
  dayCircleSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  dayText: { ...typography.labelSm, color: colors.onSurfaceVariant },
  dayTextSelected: { color: colors.white, fontWeight: '700' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.xs },
  switchTextContainer: { flex: 1, paddingRight: spacing.md },
  switchTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  switchSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.sm },
  saveBtnBottom: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm,
  },
  saveBtnTextBottom: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
