import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { mockDoctors } from '../../mocks/data';
import { Doctor, AppointmentType } from '../../types';

// Generate date options for the next 7 days
function getAvailableDates() {
  const dates = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({
      fullDate: d.toISOString().split('T')[0],
      dayName: i === 0 ? 'Today' : days[d.getDay()],
      dayNum: d.getDate(),
      month: months[d.getMonth()],
    });
  }
  return dates;
}

const MORNING_SLOTS = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM'];
const AFTERNOON_SLOTS = ['02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'];

export default function BookAppointmentScreen() {
  const router = useRouter();
  const availableDates = getAvailableDates();

  const [selectedDoctor, setSelectedDoctor] = useState<Doctor>(mockDoctors[0]);
  const [appointmentType, setAppointmentType] = useState<AppointmentType>('in-person');
  const [selectedDate, setSelectedDate] = useState<string>(availableDates[0].fullDate);
  const [selectedTime, setSelectedTime] = useState<string>('10:00 AM');
  const [reason, setReason] = useState<string>('');

  const handleBook = () => {
    // Navigate to confirmation
    router.push('/appointments/confirmation');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Step 1: Select Doctor */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Specialist</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.doctorRow}>
            {mockDoctors.map((doc) => {
              const isSelected = selectedDoctor.id === doc.id;
              return (
                <TouchableOpacity
                  key={doc.id}
                  style={[styles.doctorCard, isSelected && styles.doctorCardSelected]}
                  onPress={() => setSelectedDoctor(doc)}
                  activeOpacity={0.8}
                >
                  <View style={styles.doctorAvatar}>
                    <Text style={styles.doctorInitials}>
                      {doc.name.split(' ').map((n) => n[0]).join('')}
                    </Text>
                  </View>
                  <Text style={styles.doctorName} numberOfLines={1}>{doc.name}</Text>
                  <Text style={styles.doctorSpecialty} numberOfLines={1}>{doc.specialty}</Text>
                  <View style={styles.doctorRatingRow}>
                    <MaterialIcons name="star" size={14} color="#F79009" />
                    <Text style={styles.doctorRating}>{doc.rating}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Step 2: Consultation Type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Consultation Type</Text>
          <View style={styles.typeRow}>
            <TouchableOpacity
              style={[styles.typeCard, appointmentType === 'in-person' && styles.typeCardSelected]}
              onPress={() => setAppointmentType('in-person')}
            >
              <View style={[styles.typeIconBg, appointmentType === 'in-person' && styles.typeIconBgSelected]}>
                <MaterialIcons
                  name="local-hospital"
                  size={20}
                  color={appointmentType === 'in-person' ? colors.white : colors.primaryContainer}
                />
              </View>
              <View style={styles.typeTextContainer}>
                <Text style={[styles.typeTitle, appointmentType === 'in-person' && styles.typeTitleSelected]}>
                  In-Person Visit
                </Text>
                <Text style={styles.typeSubtitle}>NexaCare Hospital, Level 2</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typeCard, appointmentType === 'telemedicine' && styles.typeCardSelected]}
              onPress={() => setAppointmentType('telemedicine')}
            >
              <View style={[styles.typeIconBg, appointmentType === 'telemedicine' && styles.typeIconBgSelected]}>
                <MaterialIcons
                  name="videocam"
                  size={20}
                  color={appointmentType === 'telemedicine' ? colors.white : colors.secondary}
                />
              </View>
              <View style={styles.typeTextContainer}>
                <Text style={[styles.typeTitle, appointmentType === 'telemedicine' && styles.typeTitleSelected]}>
                  Video Consultation
                </Text>
                <Text style={styles.typeSubtitle}>Connect online via app</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Step 3: Date Picker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateRow}>
            {availableDates.map((item) => {
              const isSelected = selectedDate === item.fullDate;
              return (
                <TouchableOpacity
                  key={item.fullDate}
                  style={[styles.dateCard, isSelected && styles.dateCardSelected]}
                  onPress={() => setSelectedDate(item.fullDate)}
                >
                  <Text style={[styles.dateDayName, isSelected && styles.dateTextSelected]}>{item.dayName}</Text>
                  <Text style={[styles.dateDayNum, isSelected && styles.dateTextSelected]}>{item.dayNum}</Text>
                  <Text style={[styles.dateMonth, isSelected && styles.dateTextSelected]}>{item.month}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Step 4: Time Slots */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Time Slots</Text>
          
          <Text style={styles.slotSubheading}>Morning</Text>
          <View style={styles.slotGrid}>
            {MORNING_SLOTS.map((slot) => {
              const isSelected = selectedTime === slot;
              return (
                <TouchableOpacity
                  key={slot}
                  style={[styles.slotChip, isSelected && styles.slotChipSelected]}
                  onPress={() => setSelectedTime(slot)}
                >
                  <Text style={[styles.slotText, isSelected && styles.slotTextSelected]}>{slot}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.slotSubheading, { marginTop: spacing.md }]}>Afternoon</Text>
          <View style={styles.slotGrid}>
            {AFTERNOON_SLOTS.map((slot) => {
              const isSelected = selectedTime === slot;
              return (
                <TouchableOpacity
                  key={slot}
                  style={[styles.slotChip, isSelected && styles.slotChipSelected]}
                  onPress={() => setSelectedTime(slot)}
                >
                  <Text style={[styles.slotText, isSelected && styles.slotTextSelected]}>{slot}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Step 5: Reason for Visit */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reason for Visit (Optional)</Text>
          <TextInput
            style={styles.reasonInput}
            placeholder="e.g. Routine hypertension checkup, persistent cough..."
            placeholderTextColor={colors.outline}
            value={reason}
            onChangeText={setReason}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Booking Summary Box */}
        <View style={styles.summaryBox}>
          <View style={styles.summaryRow}>
            <MaterialIcons name="person" size={18} color={colors.primaryContainer} />
            <Text style={styles.summaryText}>{selectedDoctor.name}</Text>
          </View>
          <View style={styles.summaryRow}>
            <MaterialIcons name="event" size={18} color={colors.primaryContainer} />
            <Text style={styles.summaryText}>{selectedDate} at {selectedTime}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleBook}>
          <Text style={styles.confirmButtonText}>Confirm & Book Appointment</Text>
          <MaterialIcons name="arrow-forward" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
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
  scrollContent: {
    paddingVertical: spacing.lg,
    gap: spacing.xl,
  },
  section: {
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    marginBottom: spacing.md,
  },
  doctorRow: {
    gap: spacing.md,
    paddingRight: spacing.lg,
  },
  doctorCard: {
    width: 140,
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    borderWidth: 1.5,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    ...shadows.sm,
  },
  doctorCardSelected: {
    borderColor: colors.primaryContainer,
    backgroundColor: '#F4F7FF',
  },
  doctorAvatar: {
    width: 52,
    height: 52,
    borderRadius: radii.full,
    backgroundColor: colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  doctorInitials: {
    ...typography.titleMd,
    color: colors.primaryContainer,
  },
  doctorName: {
    ...typography.labelMd,
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: 2,
  },
  doctorSpecialty: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  doctorRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  doctorRating: {
    ...typography.labelSm,
    fontSize: 12,
    color: colors.onSurface,
  },
  typeRow: {
    gap: spacing.md,
  },
  typeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.outlineVariant,
    gap: spacing.md,
  },
  typeCardSelected: {
    borderColor: colors.primaryContainer,
    backgroundColor: '#F4F7FF',
  },
  typeIconBg: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeIconBgSelected: {
    backgroundColor: colors.primaryContainer,
  },
  typeTextContainer: {
    flex: 1,
  },
  typeTitle: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  typeTitleSelected: {
    color: colors.primaryContainer,
  },
  typeSubtitle: {
    ...typography.bodySm,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  dateRow: {
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  dateCard: {
    width: 68,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
  },
  dateCardSelected: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  dateDayName: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSurfaceVariant,
    marginBottom: 2,
  },
  dateDayNum: {
    ...typography.headlineMd,
    fontSize: 20,
    color: colors.onSurface,
  },
  dateMonth: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  dateTextSelected: {
    color: colors.white,
  },
  slotSubheading: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.xs,
  },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  slotChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  slotChipSelected: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  slotText: {
    ...typography.labelMd,
    fontSize: 13,
    color: colors.onSurface,
  },
  slotTextSelected: {
    color: colors.white,
  },
  reasonInput: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: spacing.md,
    ...typography.bodyMd,
    color: colors.onSurface,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  summaryBox: {
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    backgroundColor: 'rgba(23, 92, 211, 0.08)',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(23, 92, 211, 0.2)',
    gap: spacing.xs,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  summaryText: {
    ...typography.labelMd,
    color: colors.primaryContainer,
  },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  confirmButton: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    ...shadows.md,
  },
  confirmButtonText: {
    ...typography.labelLg,
    color: colors.white,
  },
});
