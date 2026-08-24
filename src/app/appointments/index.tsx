import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, shadows, radii } from '../../theme';

export default function AppointmentsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Upcoming');

  const tabs = ['Upcoming', 'Past', 'Cancelled'];

  const upcomingAppointments = [
    {
      id: '1',
      doctor: 'Dr. Samuel Musoke',
      specialty: 'Cardiologist • Heart Institute',
      status: 'Confirmed',
      date: 'October 26, 2023',
      time: '10:30 AM - 11:15 AM',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-R1Y1EY2xqOjAdnQLfhUU6_ZYcfOpy8L94Y_OZqHPLW8pyOzEB-Qv46ACeLguoRNqrEIYNNTSB80UN3rDBxlxT7_hEEwCYwg7Btf2TMIH2tWTrLWP6WfmmjlvWZGvpLMx3L8xlAtoAP2N4sjwolRRsmRslNc2o75Qv_aV77JcxTLB2y5gTnlUeSR6PHWDUwJjp78739VrvdtzySL9ozIsaK5Lb9VPXPqMWT9nnDpVOpJQp6fNuCsSkRMaPPe2O7IBOXipdOlk7Sy4',
    },
  ];

  const pendingAppointments = [
    {
      id: '2',
      doctor: 'Dr. Evelyn Namusisi',
      specialty: 'General Practice',
      status: 'Pending Confirmation',
      date: 'Nov 02',
      time: '09:00 AM',
      initials: 'EN',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
            <MaterialIcons name="arrow-back" size={24} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
          <Text style={styles.title}>Appointments</Text>
        </View>
        <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/care/search' as any)}>
          <MaterialIcons name="search" size={24} color={colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tab, isActive ? styles.tabActive : styles.tabInactive]}
              >
                <Text style={[styles.tabText, isActive ? styles.tabTextActive : styles.tabTextInactive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {activeTab === 'Upcoming' && upcomingAppointments.map((apt) => (
          <View key={apt.id} style={styles.card}>
            <View style={styles.cardBody}>
              <View style={styles.cardHeader}>
                <View style={styles.statusBadge}>
                  <View style={[styles.statusDot, { backgroundColor: colors.secondary }]} />
                  <Text style={styles.statusText}>{apt.status}</Text>
                </View>
                <TouchableOpacity onPress={() => router.push(`/appointments/${apt.id}` as any)}>
                  <MaterialIcons name="more-horiz" size={24} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
              </View>

              <View style={styles.doctorInfo}>
                <View style={styles.avatar}>
                  <Text style={styles.appointmentInitials}>SM</Text>
                </View>
                <View style={styles.doctorText}>
                  <Text style={styles.doctorName}>{apt.doctor}</Text>
                  <Text style={styles.specialty}>{apt.specialty}</Text>
                </View>
              </View>

              <View style={styles.dateTimeContainer}>
                <View style={styles.dateTimeRow}>
                  <View style={styles.iconCircle}>
                    <MaterialIcons name="calendar-today" size={20} color={colors.primary} />
                  </View>
                  <View>
                    <Text style={styles.dateTimeLabel}>Date</Text>
                    <Text style={styles.dateTimeValue}>{apt.date}</Text>
                  </View>
                </View>
                <View style={styles.dateTimeRow}>
                  <View style={styles.iconCircle}>
                    <MaterialIcons name="schedule" size={20} color={colors.primary} />
                  </View>
                  <View>
                    <Text style={styles.dateTimeLabel}>Time</Text>
                    <Text style={styles.dateTimeValue}>{apt.time}</Text>
                  </View>
                </View>
              </View>
            </View>
            
            <View style={styles.cardFooter}>
              <TouchableOpacity style={styles.footerButtonOutline} onPress={() => router.push('/appointments/reschedule' as any)}>
                <Text style={styles.footerButtonOutlineText}>Reschedule</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.footerButtonPrimary} onPress={() => router.push(`/appointments/${apt.id}` as any)}>
                <Text style={styles.footerButtonPrimaryText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {(activeTab === 'Upcoming' || activeTab === 'Past') && pendingAppointments.map((apt) => (
          <View key={apt.id} style={[styles.card, { opacity: 0.9 }]}>
            <View style={styles.cardBody}>
              <View style={styles.cardHeader}>
                <View style={[styles.statusBadge, { backgroundColor: 'rgba(224, 227, 229, 0.5)' }]}>
                  <View style={[styles.statusDot, { backgroundColor: colors.outline }]} />
                  <Text style={[styles.statusText, { color: colors.onSurfaceVariant }]}>{apt.status}</Text>
                </View>
              </View>

              <View style={styles.doctorInfo}>
                <View style={styles.avatarInitials}>
                  <Text style={styles.initialsText}>{apt.initials}</Text>
                </View>
                <View style={styles.doctorText}>
                  <Text style={styles.doctorName}>{apt.doctor}</Text>
                  <Text style={styles.specialty}>{apt.specialty}</Text>
                </View>
              </View>

              <View style={styles.condensedDateTime}>
                <View>
                  <Text style={styles.condensedDateLabel}>{apt.date}</Text>
                  <Text style={styles.condensedTimeValue}>{apt.time}</Text>
                </View>
                <TouchableOpacity style={styles.condensedButton}>
                  <Text style={styles.condensedButtonText}>Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.marginMobile,
    height: 64,
    backgroundColor: colors.surface,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.headlineMd, color: colors.onBackground },
  tabsContainer: { paddingVertical: spacing.base },
  tabsScroll: { paddingHorizontal: spacing.marginMobile, gap: 8 },
  tab: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: radii.full,
  },
  tabActive: { backgroundColor: colors.primary },
  tabInactive: { backgroundColor: colors.surfaceContainerHighest },
  tabText: { ...typography.labelMd },
  tabTextActive: { color: colors.onPrimary },
  tabTextInactive: { color: colors.onSurfaceVariant },
  content: { flex: 1 },
  contentContainer: {
    padding: spacing.marginMobile,
    paddingBottom: spacing.gutter,
    gap: spacing.marginMobile,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radii['2xl'],
    borderWidth: 1,
    borderColor: 'rgba(195, 198, 214, 0.3)',
    ...shadows.sm,
    overflow: 'hidden',
  },
  cardBody: { padding: 20, gap: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: 'rgba(137, 245, 227, 0.2)',
    borderRadius: radii.full,
  },
  statusDot: { width: 8, height: 8, borderRadius: radii.full },
  statusText: { ...typography.labelSm, color: colors.onSecondaryContainer },
  doctorInfo: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 56, height: 56, borderRadius: radii.full, backgroundColor: colors.primaryFixed, alignItems: 'center', justifyContent: 'center' },
  appointmentInitials: { ...typography.labelLg, color: colors.primary },
  avatarInitials: {
    width: 56, height: 56, borderRadius: radii.full,
    backgroundColor: colors.tertiaryContainer,
    alignItems: 'center', justifyContent: 'center',
  },
  initialsText: { ...typography.titleLg, color: colors.onTertiaryContainer },
  doctorText: { flex: 1 },
  doctorName: { ...typography.titleLg, color: colors.onSurface },
  specialty: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  dateTimeContainer: { gap: 12, marginTop: 8 },
  dateTimeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconCircle: {
    width: 40, height: 40, borderRadius: radii.full,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center', justifyContent: 'center',
  },
  dateTimeLabel: { ...typography.labelMd, color: colors.onSurfaceVariant },
  dateTimeValue: { ...typography.bodyMd, color: colors.onSurface, fontWeight: '500' },
  cardFooter: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: 'rgba(195, 198, 214, 0.2)',
    padding: 16,
    flexDirection: 'row',
    gap: 12,
  },
  footerButtonOutline: {
    flex: 1, height: 48, borderRadius: radii.full,
    borderWidth: 1, borderColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  footerButtonOutlineText: { ...typography.labelMd, color: colors.primary },
  footerButtonPrimary: {
    flex: 1, height: 48, borderRadius: radii.full,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  footerButtonPrimaryText: { ...typography.labelMd, color: colors.onPrimary },
  condensedDateTime: {
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1, borderColor: 'rgba(195, 198, 214, 0.3)',
    borderRadius: radii.xl,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  condensedDateLabel: { ...typography.labelSm, color: colors.onSurfaceVariant },
  condensedTimeValue: { ...typography.bodyMd, color: colors.onSurface, fontWeight: '500' },
  condensedButton: {
    height: 40, paddingHorizontal: 16, borderRadius: radii.full,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center', justifyContent: 'center',
  },
  condensedButtonText: { ...typography.labelMd, color: colors.onSurfaceVariant },
});
