import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const timeSlots = [
  { time: '09:00 AM', available: true },
  { time: '09:30 AM', available: false },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: true },
  { time: '02:00 PM', available: true },
  { time: '02:30 PM', available: true },
];

const calendarDays = [
  { day: 0, disabled: true }, { day: 0, disabled: true }, // placeholders
  { day: 1, disabled: false }, { day: 2, disabled: false },
  { day: 3, disabled: false }, { day: 4, disabled: false },
  { day: 5, disabled: true }, { day: 6, disabled: false },
  { day: 7, disabled: false }, { day: 8, disabled: false },
  { day: 9, disabled: false, dot: true }, { day: 10, disabled: false, dot: true },
  { day: 11, disabled: false }, { day: 12, disabled: true },
  { day: 13, disabled: false, dot: true }, { day: 14, disabled: false, dot: true },
  { day: 15, disabled: false }, { day: 16, disabled: false },
  { day: 17, disabled: false }, { day: 18, disabled: false },
  { day: 19, disabled: true }, { day: 20, disabled: false },
  { day: 21, disabled: false },
];

const weekDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export default function RescheduleAppointmentScreen() {
  const router = useRouter();
  const [selectedDay, setSelectedDay] = useState(8);
  const [selectedSlot, setSelectedSlot] = useState('10:00 AM');

  const handleConfirm = () => {
    Alert.alert(
      'Appointment Rescheduled',
      `Your appointment with Dr. Daniel Okello has been rescheduled to Aug ${selectedDay} at ${selectedSlot}.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reschedule</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Current Appointment Context */}
        <Text style={styles.sectionLabel}>CURRENT APPOINTMENT</Text>
        <View style={styles.card}>
          <View style={styles.currentRow}>
            <View style={styles.docAvatar}>
              <Text style={styles.docAvatarText}>DO</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.docName}>Dr. Daniel Okello</Text>
              <Text style={styles.docSpec}>Cardiology Consultation</Text>
              <View style={styles.dateRow}>
                <MaterialIcons name="event" size={16} color={colors.primary} />
                <Text style={styles.dateText}>July 22, 2026 • 10:30 AM</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Date Selection */}
        <View style={styles.calendarHeaderRow}>
          <Text style={styles.sectionLabel}>SELECT NEW DATE</Text>
          <View style={styles.monthNav}>
            <TouchableOpacity><MaterialIcons name="chevron-left" size={22} color={colors.onSurfaceVariant} /></TouchableOpacity>
            <Text style={styles.monthText}>August 2026</Text>
            <TouchableOpacity><MaterialIcons name="chevron-right" size={22} color={colors.onSurfaceVariant} /></TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          {/* Week day headers */}
          <View style={styles.weekRow}>
            {weekDays.map((d) => (
              <Text key={d} style={styles.weekDayLabel}>{d}</Text>
            ))}
          </View>
          {/* Calendar grid */}
          <View style={styles.calendarGrid}>
            {calendarDays.map((item, idx) => (
              <TouchableOpacity
                key={idx}
                disabled={item.disabled || item.day === 0}
                style={[
                  styles.dayCell,
                  item.day === selectedDay && styles.dayCellSelected,
                  (item.disabled || item.day === 0) && styles.dayCellDisabled,
                ]}
                onPress={() => item.day > 0 && setSelectedDay(item.day)}
              >
                {item.day > 0 && (
                  <>
                    <Text style={[
                      styles.dayText,
                      item.day === selectedDay && styles.dayTextSelected,
                      item.disabled && styles.dayTextDisabled,
                    ]}>
                      {item.day}
                    </Text>
                    {item.dot && item.day !== selectedDay && (
                      <View style={styles.availDot} />
                    )}
                  </>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Time Slots */}
        <Text style={styles.sectionLabel}>AVAILABLE SLOTS FOR AUG {selectedDay}</Text>
        <View style={styles.slotsGrid}>
          {timeSlots.map((slot) => (
            <TouchableOpacity
              key={slot.time}
              disabled={!slot.available}
              style={[
                styles.slotBtn,
                slot.time === selectedSlot && styles.slotBtnSelected,
                !slot.available && styles.slotBtnDisabled,
              ]}
              onPress={() => setSelectedSlot(slot.time)}
            >
              <Text style={[
                styles.slotText,
                slot.time === selectedSlot && styles.slotTextSelected,
                !slot.available && styles.slotTextDisabled,
              ]}>
                {slot.time}
              </Text>
              {slot.time === selectedSlot && (
                <Text style={styles.selectedTag}>Selected</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Summary Card */}
        <View style={styles.card}>
          <Text style={styles.summaryTitle}>Reschedule Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>From</Text>
            <Text style={styles.summaryValue}>July 22, 2026{'\n'}10:30 AM</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>To</Text>
            <Text style={[styles.summaryValue, { color: colors.primary, fontWeight: '700' }]}>
              Aug {selectedDay}, 2026{'\n'}{selectedSlot}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Provider</Text>
            <Text style={styles.summaryValue}>Dr. Daniel Okello</Text>
          </View>
        </View>

        {/* Actions */}
        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
          <Text style={styles.confirmBtnText}>Confirm Reschedule</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
          <Text style={styles.cancelBtnText}>Keep Original</Text>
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
  sectionLabel: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1 },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  currentRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  docAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  docAvatarText: { ...typography.labelLg, color: colors.white, fontWeight: '700' },
  docName: { ...typography.headlineLgMobile, color: colors.onSurface, fontSize: 18 },
  docSpec: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, marginTop: spacing.xxs },
  dateText: { ...typography.labelMd, color: colors.primary },
  calendarHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  monthNav: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  monthText: { ...typography.labelMd, color: colors.onSurface },
  weekRow: { flexDirection: 'row', marginBottom: spacing.sm },
  weekDayLabel: { flex: 1, textAlign: 'center', ...typography.labelSm, color: colors.onSurfaceVariant },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.28%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  dayCellSelected: { backgroundColor: colors.primary, borderRadius: 20 },
  dayCellDisabled: { opacity: 0.35 },
  dayText: { ...typography.bodyMd, color: colors.onSurface },
  dayTextSelected: { color: colors.white, fontWeight: '700' },
  dayTextDisabled: { color: colors.onSurfaceVariant },
  availDot: { position: 'absolute', bottom: 4, width: 4, height: 4, borderRadius: 2, backgroundColor: colors.secondary },
  slotsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  slotBtn: {
    width: '48%', height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.outlineVariant,
    backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', ...shadows.sm,
  },
  slotBtnSelected: { borderWidth: 2, borderColor: colors.primary, backgroundColor: 'rgba(23, 92, 211, 0.05)' },
  slotBtnDisabled: { opacity: 0.4 },
  slotText: { ...typography.labelMd, color: colors.onSurface },
  slotTextSelected: { color: colors.primary, fontWeight: '700' },
  slotTextDisabled: { textDecorationLine: 'line-through' },
  selectedTag: { ...typography.labelSm, color: colors.primary, fontSize: 9, position: 'absolute', top: 4, right: 8 },
  summaryTitle: { ...typography.titleLg, color: colors.onSurface, marginBottom: spacing.md },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm },
  summaryLabel: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  summaryValue: { ...typography.labelMd, color: colors.onSurface, textAlign: 'right' },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.xxs },
  confirmBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm,
  },
  confirmBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  cancelBtn: {
    height: 48, borderWidth: 1, borderColor: colors.outlineVariant, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white,
  },
  cancelBtnText: { ...typography.labelMd, color: colors.onSurface },
});
