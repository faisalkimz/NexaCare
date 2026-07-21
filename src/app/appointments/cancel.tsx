import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const cancellationReasons = [
  'Scheduling conflict / change of plans',
  'No longer experiencing symptoms',
  'Financial / insurance coverage reasons',
  'Distance / transportation difficulties',
  'Booked in error',
  'Other reason (please specify)',
];

export default function CancelAppointmentScreen() {
  const router = useRouter();
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [otherText, setOtherText] = useState('');

  const handleCancelSubmit = () => {
    if (!selectedReason) {
      Alert.alert('Selection Required', 'Please select a reason for cancellation.');
      return;
    }
    const finalReason = selectedReason.includes('Other') ? otherText : selectedReason;
    Alert.alert(
      'Appointment Cancelled',
      `Your appointment with Dr. Daniel Okello has been successfully cancelled.\n\nReason: ${finalReason || 'Not specified'}`,
      [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cancel Appointment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Current appointment info */}
        <View style={styles.appointmentInfoCard}>
          <View style={styles.docAvatar}>
            <Text style={styles.docAvatarText}>DO</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.docName}>Dr. Daniel Okello</Text>
            <Text style={styles.docSpec}>Cardiology Consultation</Text>
            <Text style={styles.dateText}>July 22, 2026 • 10:30 AM</Text>
          </View>
        </View>

        {/* Reschedule Alternative CTA */}
        <View style={styles.rescheduleCTA}>
          <MaterialIcons name="event-note" size={24} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.rescheduleCTATitle}>Need to change date or time?</Text>
            <Text style={styles.rescheduleCTADesc}>You can easily reschedule this appointment without fee penalties.</Text>
            <TouchableOpacity
              style={styles.rescheduleBtn}
              onPress={() => router.replace('/appointments/reschedule' as any)}
            >
              <Text style={styles.rescheduleBtnText}>Reschedule Instead</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Reason Selector */}
        <Text style={styles.sectionTitle}>REASON FOR CANCELLATION</Text>
        <View style={styles.card}>
          {cancellationReasons.map((reason, idx) => {
            const isSelected = selectedReason === reason;
            return (
              <View key={reason}>
                <TouchableOpacity style={styles.reasonRow} onPress={() => setSelectedReason(reason)}>
                  <MaterialIcons
                    name={isSelected ? 'radio-button-checked' : 'radio-button-unchecked'}
                    size={22}
                    color={isSelected ? colors.primary : colors.outline}
                  />
                  <Text style={styles.reasonText}>{reason}</Text>
                </TouchableOpacity>
                {idx < cancellationReasons.length - 1 && <View style={styles.divider} />}
              </View>
            );
          })}

          {selectedReason.includes('Other') && (
            <TextInput
              style={styles.otherInput}
              placeholder="Please describe your reason..."
              placeholderTextColor={colors.outline}
              multiline
              numberOfLines={3}
              value={otherText}
              onChangeText={setOtherText}
            />
          )}
        </View>

        {/* Submit Actions */}
        <View style={styles.actionsBlock}>
          <TouchableOpacity style={styles.cancelSubmitBtn} onPress={handleCancelSubmit}>
            <Text style={styles.cancelSubmitBtnText}>Confirm Cancellation</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.keepBtn} onPress={() => router.back()}>
            <Text style={styles.keepBtnText}>Keep My Appointment</Text>
          </TouchableOpacity>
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
  appointmentInfoCard: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.white,
    padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  docAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  docAvatarText: { ...typography.labelLg, color: colors.white, fontWeight: '700' },
  docName: { ...typography.headlineLgMobile, color: colors.onSurface, fontSize: 18 },
  docSpec: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  dateText: { ...typography.labelMd, color: colors.primary, marginTop: 2 },
  rescheduleCTA: {
    flexDirection: 'row', gap: spacing.md, backgroundColor: 'rgba(23, 92, 211, 0.08)',
    padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: 'rgba(23, 92, 211, 0.2)',
  },
  rescheduleCTATitle: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
  rescheduleCTADesc: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2, lineHeight: 18 },
  rescheduleBtn: {
    marginTop: spacing.md, alignSelf: 'flex-start', paddingHorizontal: spacing.md, height: 36,
    borderRadius: radii.sm, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
  },
  rescheduleBtnText: { ...typography.labelSm, color: colors.white, fontWeight: '700' },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  reasonRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  reasonText: { ...typography.bodyMd, color: colors.onSurface },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh },
  otherInput: {
    borderWidth: 1, borderColor: colors.outlineVariant, borderRadius: radii.sm,
    padding: spacing.md, ...typography.bodyMd, color: colors.onSurface,
    textAlignVertical: 'top', marginTop: spacing.sm, minHeight: 80,
  },
  actionsBlock: { gap: spacing.sm, marginTop: spacing.sm },
  cancelSubmitBtn: {
    height: 52, backgroundColor: colors.error, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
  },
  cancelSubmitBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  keepBtn: {
    height: 48, borderWidth: 1, borderColor: colors.outline, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white,
  },
  keepBtnText: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
});
