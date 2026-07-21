import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { mockPatient, mockAppointment } from '../../mocks/data';
import Svg, { Path } from 'react-native-svg';

export default function DigitalCheckInScreen() {
  const router = useRouter();
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const handleShareCheckIn = async () => {
    try {
      await Share.share({
        message: `NexaCare Digital Check-In: Patient ${mockPatient.fullName} (${mockPatient.patientNumber}) is pre-registered for appointment on ${mockAppointment.date} at ${mockAppointment.time}.`,
      });
    } catch (error) {
      console.log('Error sharing check-in details:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Digital Check-In</Text>
        <TouchableOpacity onPress={handleShareCheckIn} style={styles.backBtn}>
          <MaterialIcons name="share" size={22} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Patient card info */}
        <View style={styles.patientInfoCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>AN</Text>
          </View>
          <View style={styles.patientMeta}>
            <Text style={styles.patientName}>{mockPatient.fullName}</Text>
            <Text style={styles.patientNumber}>Member ID: {mockPatient.patientNumber}</Text>
          </View>
          <View style={[styles.statusBadge, isCheckedIn ? styles.badgeCheckedIn : styles.badgePreReg]}>
            <Text style={[styles.statusBadgeText, isCheckedIn ? styles.textCheckedIn : styles.textPreReg]}>
              {isCheckedIn ? 'ARRIVED' : 'READY TO SCAN'}
            </Text>
          </View>
        </View>

        {/* QR Code Scan Container */}
        <View style={styles.qrContainerCard}>
          <Text style={styles.qrTitle}>Arrival QR Code</Text>
          <Text style={styles.qrSubtitle}>Hold this QR code in front of the NexaCare terminal scanner at the reception desk.</Text>

          {/* Styled SVG QR Code Mock */}
          <View style={styles.qrCodeWrapper}>
            <Svg width="180" height="180" viewBox="0 0 29 29" fill="none">
              <Path
                d="M1 1h7v7H1V1zm1 1v5h5V2H2zm3 2h1v1H5V4zM1 10h7v7H1v-7zm1 1v5h5v-5H2zm3 2h1v1H5v-1zM10 1h7v7h-7V1zm1 1v5h5V2h-5zm3 2h1v1h-1V4zM21 1h7v7h-7V1zm1 1v5h5V2h-5zm3 2h1v1h-1V4zM10 10h3v2h-3v-2zm5 0h2v1h-2v-1zm2 2h3v1h-3v-1zm4-2h3v1h-3v-1zm0 3h2v2h-2v-2zm-3-1h2v3h-2v-3zm7 0h1v4h-1v-4zm-14 6h2v3h-2v-3zm3 1h2v2h-2v-2zm3-1h2v1h-2v-1zm2 1h1v1h-1v-1zm2-1h2v3h-2v-3zm2 2h2v1h-2v-1zm-9 3h3v1h-3v-1zm4-1h3v2h-3v-2zm4 1h3v1h-3v-1zm-12 3h7v7h-7v-7zm1 1v5h5v-5H11zm3 2h1v1h-1v-1zm7-3h7v7h-7v-7zm1 1v5h5v-5h-5zm3 2h1v1h-1v-1zm-7 1h3v3h-3v-3z"
                fill={colors.primaryContainer}
              />
            </Svg>
            {/* Holographic scanning effect line */}
            <View style={styles.scannerLine} />
          </View>

          <TouchableOpacity
            style={[styles.checkInActionBtn, isCheckedIn && styles.checkInActionBtnActive]}
            onPress={() => setIsCheckedIn(!isCheckedIn)}
          >
            <MaterialIcons
              name={isCheckedIn ? 'check-circle' : 'qr-code-scanner'}
              size={20}
              color={colors.white}
              style={{ marginRight: spacing.xs }}
            />
            <Text style={styles.checkInActionBtnText}>
              {isCheckedIn ? 'Cancel Arrival Status' : 'Simulate Scanner Check-in'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Appointment Details Summary */}
        <View style={styles.appointmentCard}>
          <Text style={styles.cardHeaderTitle}>Upcoming Consultation</Text>
          <View style={styles.doctorHeader}>
            <View style={styles.doctorAvatar}>
              <Text style={styles.doctorAvatarText}>DO</Text>
            </View>
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{mockAppointment.doctor.name}</Text>
              <Text style={styles.doctorDept}>{mockAppointment.doctor.title}</Text>
            </View>
          </View>
          <View style={styles.apptTimeGrid}>
            <View style={styles.timeItem}>
              <MaterialIcons name="event" size={16} color={colors.primaryContainer} />
              <Text style={styles.apptDetailsText}>{mockAppointment.date}</Text>
            </View>
            <View style={styles.timeItem}>
              <MaterialIcons name="schedule" size={16} color={colors.primaryContainer} />
              <Text style={styles.apptDetailsText}>{mockAppointment.time}</Text>
            </View>
            <View style={styles.timeItem}>
              <MaterialIcons name="room" size={16} color={colors.primaryContainer} />
              <Text style={styles.apptDetailsText}>{mockAppointment.floor}, Cardiology</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.navLinkBtn}
            onPress={() => router.push('/care/navigation' as any)}
          >
            <MaterialIcons name="near-me" size={16} color={colors.primaryContainer} />
            <Text style={styles.navLinkText}>Get Indoor Directions</Text>
          </TouchableOpacity>
        </View>

        {/* Preparing Checklist */}
        <View style={styles.checklistCard}>
          <Text style={styles.cardHeaderTitle}>Visit Checklist</Text>
          <View style={styles.checklistItem}>
            <MaterialIcons name="check-box" size={20} color={colors.success} />
            <Text style={styles.checklistText}>Insurance card pre-approved (Jubilee Health)</Text>
          </View>
          <View style={styles.checklistItem}>
            <MaterialIcons name="check-box" size={20} color={colors.success} />
            <Text style={styles.checklistText}>Completed pre-consultation symptom diary</Text>
          </View>
          <View style={styles.checklistItem}>
            <MaterialIcons name="check-box-outline-blank" size={20} color={colors.outline} />
            <Text style={styles.checklistText}>Bring current prescription pill bottles</Text>
          </View>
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
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  patientInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.labelLg,
    color: colors.onPrimaryFixed,
  },
  patientMeta: {
    flex: 1,
    marginLeft: spacing.md,
  },
  patientName: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontWeight: '700',
  },
  patientNumber: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  badgeCheckedIn: {
    backgroundColor: 'rgba(18, 183, 106, 0.12)',
  },
  badgePreReg: {
    backgroundColor: 'rgba(23, 92, 211, 0.08)',
  },
  statusBadgeText: {
    ...typography.labelSm,
    fontWeight: '700',
  },
  textCheckedIn: {
    color: colors.success,
  },
  textPreReg: {
    color: colors.primaryContainer,
  },
  qrContainerCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  qrTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  qrSubtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.xl,
  },
  qrCodeWrapper: {
    position: 'relative',
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    marginBottom: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scannerLine: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    top: '50%',
    height: 2,
    backgroundColor: colors.secondary,
    opacity: 0.7,
  },
  checkInActionBtn: {
    width: '100%',
    height: 48,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkInActionBtnActive: {
    backgroundColor: colors.secondary,
  },
  checkInActionBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '600',
  },
  appointmentCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  cardHeaderTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  doctorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorAvatarText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
  },
  doctorInfo: {
    marginLeft: spacing.sm,
  },
  doctorName: {
    ...typography.bodyLg,
    color: colors.onSurface,
    fontWeight: '600',
  },
  doctorDept: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  apptTimeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.outlineVariant,
    marginBottom: spacing.md,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  apptDetailsText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  navLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  navLinkText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
    fontWeight: '600',
  },
  checklistCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    marginBottom: spacing.xl,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginVertical: spacing.xs,
  },
  checklistText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
});
