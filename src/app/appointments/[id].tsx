import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { mockAppointment, mockDoctor } from '../../mocks/data';

export default function AppointmentDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [showQrModal, setShowQrModal] = useState<boolean>(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Appointment Details</Text>
        <TouchableOpacity style={styles.backBtn}>
          <MaterialIcons name="share" size={22} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Doctor Identity Banner Card */}
        <View style={styles.doctorCard}>
          <View style={styles.doctorTopRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>DO</Text>
            </View>

            <View style={styles.doctorMeta}>
              <Text style={styles.doctorName}>{mockDoctor.name}</Text>
              <Text style={styles.doctorTitle}>{mockDoctor.title}</Text>
              <View style={styles.departmentTag}>
                <Text style={styles.departmentTagText}>{mockAppointment.department}</Text>
              </View>
            </View>

            <View style={styles.confirmedPill}>
              <Text style={styles.confirmedText}>CONFIRMED</Text>
            </View>
          </View>
        </View>

        {/* Date, Time & Location Box */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.iconBg}>
              <MaterialIcons name="event" size={20} color={colors.primaryContainer} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Date & Time</Text>
              <Text style={styles.infoValue}>{mockAppointment.date} at {mockAppointment.time}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.iconBg}>
              <MaterialIcons name="location-on" size={20} color={colors.secondary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Location & Room</Text>
              <Text style={styles.infoValue}>NexaCare Main Campus • Level 2, Room 204</Text>
            </View>
          </View>
        </View>

        {/* Digital Arrival Pass / QR Code Card */}
        <TouchableOpacity
          style={styles.qrCard}
          onPress={() => setShowQrModal(true)}
          activeOpacity={0.8}
        >
          <View style={styles.qrIconBg}>
            <MaterialIcons name="qr-code-scanner" size={28} color={colors.primaryContainer} />
          </View>
          <View style={styles.qrTextContainer}>
            <Text style={styles.qrTitle}>Digital Arrival Pass</Text>
            <Text style={styles.qrSub}>Show QR code at kiosk or reception to check in</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>

        {/* Visit Preparation Checklist */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Visit Preparation Checklist</Text>
          <View style={styles.checklistCard}>
            <View style={styles.checkItem}>
              <MaterialIcons name="check-box" size={20} color={colors.primaryContainer} />
              <Text style={styles.checkText}>Bring valid National ID or Passport</Text>
            </View>

            <View style={styles.checkItem}>
              <MaterialIcons name="check-box" size={20} color={colors.primaryContainer} />
              <Text style={styles.checkText}>Bring active Jubilee Insurance Card (JHI-984201)</Text>
            </View>

            <View style={styles.checkItem}>
              <MaterialIcons name="check-box" size={20} color={colors.primaryContainer} />
              <Text style={styles.checkText}>Bring current prescription pill bottles</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.rescheduleBtn}>
            <MaterialIcons name="edit-calendar" size={18} color={colors.primaryContainer} />
            <Text style={styles.rescheduleBtnText}>Reschedule Visit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn}>
            <MaterialIcons name="event-busy" size={18} color={colors.critical} />
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Arrival QR Code Modal */}
      <Modal visible={showQrModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setShowQrModal(false)}>
              <MaterialIcons name="close" size={24} color={colors.onSurface} />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Hospital Arrival Pass</Text>
            <Text style={styles.modalSub}>Scan at NexaCare Self Check-in Kiosk</Text>

            <View style={styles.qrBox}>
              <MaterialIcons name="qr-code-2" size={180} color={colors.onSurface} />
              <Text style={styles.patientNumText}>NX-204831 • AMINA NANSUB UGA</Text>
            </View>

            <TouchableOpacity style={styles.modalDoneBtn} onPress={() => setShowQrModal(false)}>
              <Text style={styles.modalDoneText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  doctorCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  doctorTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: radii.full,
    backgroundColor: colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.titleLg,
    color: colors.primaryContainer,
  },
  doctorMeta: {
    flex: 1,
  },
  doctorName: {
    ...typography.titleLg,
    fontSize: 18,
    color: colors.onSurface,
  },
  doctorTitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  departmentTag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceContainerHigh,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.xs,
    marginTop: 4,
  },
  departmentTagText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.onSurfaceVariant,
  },
  confirmedPill: {
    backgroundColor: 'rgba(18, 183, 106, 0.12)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  confirmedText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.success,
    fontWeight: '800',
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: spacing.md,
    ...shadows.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    ...typography.labelSm,
    color: colors.outline,
  },
  infoValue: {
    ...typography.titleMd,
    fontSize: 15,
    color: colors.onSurface,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.surfaceContainerLow,
  },
  qrCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F7FF',
    borderRadius: radii.xl,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.primaryContainer,
    gap: spacing.md,
  },
  qrIconBg: {
    width: 48,
    height: 48,
    borderRadius: radii.lg,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrTextContainer: {
    flex: 1,
  },
  qrTitle: {
    ...typography.titleMd,
    color: colors.primaryContainer,
  },
  qrSub: {
    ...typography.bodySm,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  checklistCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: spacing.md,
    ...shadows.sm,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  checkText: {
    ...typography.bodyMd,
    fontSize: 14,
    color: colors.onSurface,
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rescheduleBtn: {
    flex: 2,
    height: 48,
    borderRadius: radii.full,
    borderWidth: 1.5,
    borderColor: colors.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  rescheduleBtnText: {
    ...typography.labelMd,
    color: colors.primaryContainer,
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: radii.full,
    borderWidth: 1.5,
    borderColor: colors.critical,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  cancelBtnText: {
    ...typography.labelMd,
    color: colors.critical,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: colors.white,
    borderRadius: radii.xxl,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
  },
  closeBtn: {
    alignSelf: 'flex-end',
  },
  modalTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
  },
  modalSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  qrBox: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.xl,
    gap: spacing.sm,
  },
  patientNumText: {
    ...typography.labelSm,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.onSurface,
  },
  modalDoneBtn: {
    width: '100%',
    height: 48,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  modalDoneText: {
    ...typography.labelLg,
    color: colors.white,
  },
});
