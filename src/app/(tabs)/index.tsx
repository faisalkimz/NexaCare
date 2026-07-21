import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import Svg, { Path } from 'react-native-svg';
import { MaterialIcons } from '@expo/vector-icons';
import {
  mockPatient,
  mockAppointment,
  mockMedication,
  mockVitals,
  mockNormalLabResult,
  mockJourneyStages,
} from '../../mocks/data';

export default function HomeScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const { isCompact, isTablet, dashboardMaxWidth } = useResponsiveLayout();

  // Demo simulation states
  const [checkedIn, setCheckedIn] = useState(false);
  const [medTaken, setMedTaken] = useState(false);
  const [reminderSet, setReminderSet] = useState(false);
  const [activeProfile, setActiveProfile] = useState<'Amina' | 'Malik' | 'Sarah'>('Amina');

  // Handle mock profile switching
  const handleProfileSwitch = (name: 'Amina' | 'Malik' | 'Sarah') => {
    setActiveProfile(name);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'book':
        router.push('/appointments/book' as any);
        break;
      case 'consult':
        router.push('/care/search');
        break;
      case 'meds':
        router.push('/medications' as any);
        break;
      case 'lab':
        router.push('/records/lab-result/lab-001' as any);
        break;
      case 'records':
        router.push('/(tabs)/records');
        break;
      case 'pay':
        router.push('/billing' as any);
        break;
    }
  };

  // Helper for quick action cards
  const renderQuickAction = (label: string, actionKey: string, path: string) => {
    return (
      <TouchableOpacity
        onPress={() => handleQuickAction(actionKey)}
        style={[styles.actionButton, isTablet && styles.actionButtonTablet]}
        activeOpacity={0.7}
      >
        <View style={styles.actionIconContainer}>
          <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path d={path} fill={colors.primaryContainer} />
          </Svg>
        </View>
        <Text style={styles.actionLabel}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Header with Avatar and notifications */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.profileSummary}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {activeProfile === 'Amina' ? 'AN' : activeProfile === 'Malik' ? 'MS' : 'SN'}
              </Text>
            </View>
            <View style={styles.headerTextBlock}>
              <Text style={styles.headerTitle}>{t('appName')} OS</Text>
              <Text style={styles.patientID} numberOfLines={1}>
                ID: {activeProfile === 'Amina' ? mockPatient.patientNumber : activeProfile === 'Malik' ? 'NX-778122' : 'NX-990812'}
              </Text>
            </View>
          </View>

          {!isCompact && (
            <View style={styles.demoBadge}>
              <Text style={styles.demoBadgeText}>Demo Mode</Text>
            </View>
          )}

          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Open notifications"
            onPress={() => router.push('/notifications' as any)}
            style={styles.notificationButton}>
            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <Path
                d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1-1.5-1s-1.5.17-1.5 1v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"
                fill={colors.onSurfaceVariant}
              />
            </Svg>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={[styles.contentShell, { maxWidth: dashboardMaxWidth }]}>
        {/* Switch Profile bar */}
        <View style={styles.profileBar}>
          <Text style={styles.sectionLabel}>Active Patient: </Text>
          <View style={styles.profileTabs}>
            <TouchableOpacity
              onPress={() => handleProfileSwitch('Amina')}
              style={[styles.profileTab, activeProfile === 'Amina' && styles.activeProfileTab]}
            >
              <Text style={[styles.profileTabText, activeProfile === 'Amina' && styles.activeProfileTabText]}>Amina</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleProfileSwitch('Malik')}
              style={[styles.profileTab, activeProfile === 'Malik' && styles.activeProfileTab]}
            >
              <Text style={[styles.profileTabText, activeProfile === 'Malik' && styles.activeProfileTabText]}>Malik</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleProfileSwitch('Sarah')}
              style={[styles.profileTab, activeProfile === 'Sarah' && styles.activeProfileTab]}
            >
              <Text style={[styles.profileTabText, activeProfile === 'Sarah' && styles.activeProfileTabText]}>Sarah</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Welcome text */}
        <View style={styles.heroSection}>
          <Text style={styles.greeting}>
            {t('greet_morning', { name: activeProfile === 'Amina' ? 'Amina' : activeProfile === 'Malik' ? 'Malik' : 'Sarah' })}
          </Text>
          <Text style={styles.heroSub}>{t('next_visit_ready')}</Text>
        </View>

        {/* Checked In / Live journey flow simulator */}
        {checkedIn && activeProfile === 'Amina' && (
          <Card variant="glass" style={styles.journeyCard}>
            <View style={styles.journeyHeader}>
              <View style={styles.journeyIcon}>
                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <Path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" fill="white" />
                </Svg>
              </View>
              <View>
                <Text style={styles.journeyTitle}>{t('waiting_header')}</Text>
                <Text style={styles.journeySub}>Cardiology, Level 2</Text>
              </View>
            </View>

            <View style={styles.journeyStats}>
              <View>
                <Text style={styles.statLabel}>{t('queue_status')}</Text>
                <Text style={styles.statValue}>Number 4</Text>
              </View>
              <View>
                <Text style={styles.statLabel}>{t('est_wait')}</Text>
                <Text style={styles.statValue}>~18 min</Text>
              </View>
            </View>

            {/* Vertical journey progress */}
            <View style={styles.progressContainer}>
              {mockJourneyStages.map((stage, idx) => {
                const isCompleted = stage.status === 'completed';
                const isCurrent = stage.status === 'current';
                return (
                  <View key={stage.id} style={styles.progressStep}>
                    <View style={styles.stepIndicator}>
                      <View
                        style={[
                          styles.stepDot,
                          isCompleted && styles.dotCompleted,
                          isCurrent && styles.dotCurrent,
                        ]}
                      >
                        {isCompleted && (
                          <Svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <Path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="white" />
                          </Svg>
                        )}
                        {isCurrent && <View style={styles.pulseDot} />}
                      </View>
                      {idx < mockJourneyStages.length - 1 && (
                        <View style={[styles.stepLine, isCompleted && styles.lineCompleted]} />
                      )}
                    </View>
                    <Text
                      style={[
                        styles.stepLabel,
                        isCurrent && styles.labelCurrent,
                        !isCompleted && !isCurrent && styles.labelUpcoming,
                      ]}
                    >
                      {stage.name}
                    </Text>
                  </View>
                );
              })}
            </View>
            
            <Button
              title="Reset Live Status"
              onPress={() => setCheckedIn(false)}
              variant="outline"
              textStyle={{ color: colors.white }}
              style={{ borderColor: colors.white, marginTop: spacing.md }}
            />
          </Card>
        )}

        {/* Regular Upcoming Appointment Card */}
        {(!checkedIn || activeProfile !== 'Amina') && (
          <Card variant="surface" style={styles.appointmentCard}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>Confirmed</Text>
              </View>
              <Text style={styles.appointmentDate}>22 July 2026, 10:30 AM</Text>
            </View>

            <View style={styles.doctorInfoRow}>
              <View style={styles.doctorAvatarPlaceholder}>
                <Text style={styles.doctorAvatarText}>DO</Text>
              </View>
              <View>
                <Text style={styles.doctorName}>{mockAppointment.doctor.name}</Text>
                <Text style={styles.doctorSpecialty}>{mockAppointment.doctor.title}</Text>
                <View style={styles.locationRow}>
                  <Svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill={colors.onSurfaceVariant} />
                  </Svg>
                  <Text style={styles.locationText}>{mockAppointment.location}</Text>
                </View>
              </View>
            </View>

            {activeProfile === 'Amina' && (
              <View style={styles.cardActions}>
                <Button
                  title="Check in"
                  onPress={() => router.push('/records/check-in' as any)}
                  style={styles.cardBtn}
                />
                <Button
                  title="View appointment"
                  onPress={() => router.push('/appointments' as any)}
                  variant="outline"
                  style={styles.cardBtn}
                />
              </View>
            )}
          </Card>
        )}

        {/* Quick Actions Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('quick_actions')}</Text>
          <View style={styles.actionsGrid}>
            {renderQuickAction(t('action_book'), 'book', 'M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm-5-7H7v2h7v-2z')}
            {renderQuickAction(t('action_consult'), 'consult', 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4zM14 13h-3v3H9v-3H6v-2h3V8h2v3h3v2z')}
            {renderQuickAction(t('action_order'), 'meds', 'M6 3h12v2H6zm0 14h12v2H6zm0-7h12v2H6z')}
            {renderQuickAction(t('action_lab'), 'lab', 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z')}
            {renderQuickAction(t('action_records'), 'records', 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z')}
            {renderQuickAction(t('action_pay'), 'pay', 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z')}
          </View>
        </View>

        {/* Today's Medication Widget */}
        {activeProfile === 'Amina' && (
          <View style={styles.section}>
            <Card variant="surface" style={[styles.medicationCard, medTaken && styles.medTakenCard]}>
              <View style={styles.medHeader}>
                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <Path d="M6 3h12v2H6zm0 14h12v2H6zm0-7h12v2H6z" fill={colors.primaryContainer} />
                </Svg>
                <Text style={styles.medHeaderTitle}>{t('medication_today')}</Text>
              </View>

              <View style={styles.medBody}>
                <Text style={styles.medName}>{mockMedication.name}</Text>
                <Text style={styles.medInstruction}>{mockMedication.instructions}</Text>
                <Text style={[styles.medTime, medTaken && styles.medTimeTaken]}>
                  {medTaken ? 'Marked as taken' : t('med_due', { time: mockMedication.dueTime })}
                </Text>
              </View>

              <View style={styles.medActions}>
                {!medTaken ? (
                  <>
                    <Button
                      title={t('med_taken')}
                      onPress={() => setMedTaken(true)}
                      size="sm"
                      style={styles.medBtn}
                    />
                    <Button
                      title={reminderSet ? 'Reminder set' : t('med_remind')}
                      onPress={() => setReminderSet(true)}
                      variant="outline"
                      size="sm"
                      disabled={reminderSet}
                      style={styles.medBtn}
                    />
                  </>
                ) : (
                  <Button
                    title="Undo Taken Mark"
                    onPress={() => setMedTaken(false)}
                    variant="ghost"
                    size="sm"
                    style={{ flex: 1 }}
                  />
                )}
              </View>
            </Card>
          </View>
        )}

        {/* Health Overview Vitals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Overview</Text>
          <View style={styles.vitalsRow}>
            <Card style={styles.vitalMiniCard}>
              <Text style={styles.vitalLabel}>BP</Text>
              <Text style={styles.vitalValue}>
                {mockVitals.bloodPressure.systolic}/{mockVitals.bloodPressure.diastolic}
              </Text>
              <Text style={styles.vitalUnit}>mmHg</Text>
            </Card>

            <Card style={styles.vitalMiniCard}>
              <Text style={styles.vitalLabel}>Heart Rate</Text>
              <Text style={styles.vitalValue}>{mockVitals.heartRate}</Text>
              <Text style={styles.vitalUnit}>bpm</Text>
            </Card>
          </View>
        </View>

        {/* Recent Results Widget */}
        <View style={styles.section}>
          <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/records/lab-result/lab-001' as any)}>
            <Card style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <Text style={styles.resultLabel}>{t('recent_result')}</Text>
                <View style={styles.resultStatusBadge}>
                  <Text style={styles.resultStatusText}>{t('result_range')}</Text>
                </View>
              </View>
              <Text style={styles.resultTitle}>{mockNormalLabResult.testName}</Text>
              <Text style={styles.resultSub}>Reviewed by {mockNormalLabResult.reviewedBy}</Text>
            </Card>
          </TouchableOpacity>
        </View>

        {/* Ecosystem Services Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ecosystem Services</Text>
          <View style={styles.ecosystemRow}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/check-in' as any)}>
              <MaterialIcons name="qr-code" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Check-In QR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/pharmacy' as any)}>
              <MaterialIcons name="local-pharmacy" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Pharmacy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/navigation' as any)}>
              <MaterialIcons name="directions" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Indoor Map</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/imaging' as any)}>
              <MaterialIcons name="portrait" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Imaging</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/ambulance-tracker' as any)}>
              <MaterialIcons name="local-shipping" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Ambulance</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/family' as any)}>
              <MaterialIcons name="people" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Family Hub</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/billing/insurance' as any)}>
              <MaterialIcons name="security" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Insurance</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/appointments/reschedule' as any)}>
              <MaterialIcons name="edit-calendar" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Reschedule</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/billing/receipt' as any)}>
              <MaterialIcons name="receipt-long" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Receipt</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/notifications/settings' as any)}>
              <MaterialIcons name="notifications-active" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Notif Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/help' as any)}>
              <MaterialIcons name="help-outline" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Help & Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/waiting-room' as any)}>
              <MaterialIcons name="video-call" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Telehealth</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/timeline' as any)}>
              <MaterialIcons name="timeline" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Timeline</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/sample-tracking' as any)}>
              <MaterialIcons name="biotech" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Lab Tracking</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/home-sample-collection' as any)}>
              <MaterialIcons name="home-work" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Home Draw</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/family/permissions' as any)}>
              <MaterialIcons name="admin-panel-settings" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Permissions</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/recovery-check-in' as any)}>
              <MaterialIcons name="assignment" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Daily Log</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/critical-alert' as any)}>
              <MaterialIcons name="warning" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Critical Alert</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/command-centre' as any)}>
              <MaterialIcons name="dashboard" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Ops Centre</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/billing/itemized-invoice' as any)}>
              <MaterialIcons name="request-quote" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Invoice</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/medications/details' as any)}>
              <MaterialIcons name="medication" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Med Info</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/hospital-journey' as any)}>
              <MaterialIcons name="route" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Visit Tracker</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/health-summary' as any)}>
              <MaterialIcons name="monitor-heart" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Health Card</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/pharmacy/cart' as any)}>
              <MaterialIcons name="shopping-cart" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Rx Cart</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/symptom-checker' as any)}>
              <MaterialIcons name="healing" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Symptom Check</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/appointments/visit-prep' as any)}>
              <MaterialIcons name="assignment-turned-in" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Visit Prep</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/lab-results' as any)}>
              <MaterialIcons name="science" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Lab Reports</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/pharmacy/order-tracking' as any)}>
              <MaterialIcons name="local-shipping" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Rx Tracking</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/consultation-chat' as any)}>
              <MaterialIcons name="chat" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Doctor Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/medications/reminder' as any)}>
              <MaterialIcons name="alarm" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Pill Alarm</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/nurse-workspace' as any)}>
              <MaterialIcons name="local-hospital" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Nurse Station</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/doctor-workstation' as any)}>
              <MaterialIcons name="medical-services" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>MD Station</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/(auth)/clinician-signin' as any)}>
              <MaterialIcons name="badge" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Staff Portal</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/vaccination' as any)}>
              <MaterialIcons name="vaccines" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Vaccines</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/records/vitals-history' as any)}>
              <MaterialIcons name="auto-graph" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Vitals Chart</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/profile/emergency-id' as any)}>
              <MaterialIcons name="contact-emergency" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>ICE ID Card</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.ecosystemRow, { marginTop: spacing.md }]}>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/pharmacy/locator' as any)}>
              <MaterialIcons name="store" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Rx Stores</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/care/nutrition-plan' as any)}>
              <MaterialIcons name="restaurant" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Nutrition</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ecoCard} onPress={() => router.push('/profile/accessibility' as any)}>
              <MaterialIcons name="accessibility-new" size={24} color={colors.primaryContainer} />
              <Text style={styles.ecoLabel}>Accessibility</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 60,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  headerContent: {
    flex: 1,
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  profileSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  headerTextBlock: { flexShrink: 1 },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    ...typography.labelSm,
    color: colors.white,
  },
  headerTitle: {
    ...typography.labelLg,
    color: colors.primaryContainer,
    fontWeight: 'bold',
  },
  patientID: {
    fontSize: 10,
    color: colors.outline,
  },
  demoBadge: {
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.sm,
  },
  demoBadgeText: {
    ...typography.labelSm,
    fontSize: 9,
    color: colors.white,
  },
  notificationButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContainer: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  contentShell: { width: '100%' },
  profileBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  profileTabs: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  profileTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceContainerLow,
  },
  activeProfileTab: {
    backgroundColor: colors.primaryContainer,
  },
  profileTabText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  activeProfileTabText: {
    color: colors.white,
  },
  heroSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
  },
  heroSub: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  journeyCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.xl,
    backgroundColor: colors.midnightNavy,
  },
  journeyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  journeyIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  journeyTitle: {
    ...typography.titleMd,
    color: colors.white,
  },
  journeySub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  journeyStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: radii.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statValue: {
    ...typography.titleLg,
    color: colors.white,
    marginTop: 2,
  },
  progressContainer: {
    gap: spacing.md,
  },
  progressStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stepIndicator: {
    alignItems: 'center',
    width: 24,
  },
  stepDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotCompleted: {
    borderColor: colors.success,
    backgroundColor: colors.success,
  },
  dotCurrent: {
    borderColor: colors.splashAccent,
    backgroundColor: colors.splashBackground,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.splashAccent,
  },
  stepLine: {
    width: 2,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    position: 'absolute',
    top: 20,
  },
  lineCompleted: {
    backgroundColor: colors.success,
  },
  stepLabel: {
    ...typography.bodyMd,
    color: colors.white,
  },
  labelCurrent: {
    color: colors.splashAccent,
    fontWeight: 'bold',
  },
  labelUpcoming: {
    color: 'rgba(255, 255, 255, 0.4)',
  },
  appointmentCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  statusBadge: {
    backgroundColor: 'rgba(18, 183, 106, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(18, 183, 106, 0.3)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  statusBadgeText: {
    ...typography.labelSm,
    color: colors.success,
    fontSize: 10,
  },
  appointmentDate: {
    ...typography.labelSm,
    color: colors.outline,
  },
  doctorInfoRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  doctorAvatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryFixed,
    justifyContent: 'center',
    alignItems: 'center',
  },
  doctorAvatarText: {
    ...typography.titleMd,
    color: colors.primaryContainer,
  },
  doctorName: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  doctorSpecialty: {
    ...typography.bodySm,
    color: colors.primaryContainer,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  locationText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  cardActions: {
    flexDirection: 'row',
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingTop: spacing.md,
  },
  cardBtn: {
    flex: 1,
  },
  section: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  actionButton: {
    width: '30%',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  actionButtonTablet: { width: '14.5%' },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: radii.xl,
    backgroundColor: colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    ...typography.labelSm,
    fontSize: 11,
    textAlign: 'center',
    color: colors.onSurfaceVariant,
  },
  medicationCard: {
    padding: spacing.lg,
  },
  medTakenCard: {
    backgroundColor: colors.surfaceContainerLow,
    borderColor: 'transparent',
  },
  medHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  medHeaderTitle: {
    ...typography.labelSm,
    color: colors.onSurface,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  medBody: {
    marginBottom: spacing.md,
  },
  medName: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  medInstruction: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  medTime: {
    ...typography.labelMd,
    color: colors.primaryContainer,
    fontWeight: 'bold',
    marginTop: spacing.sm,
  },
  medTimeTaken: {
    color: colors.success,
  },
  medActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  medBtn: {
    flex: 1,
  },
  vitalsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  vitalMiniCard: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
  },
  vitalLabel: {
    ...typography.labelSm,
    color: colors.outline,
  },
  vitalValue: {
    ...typography.headlineMd,
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  vitalUnit: {
    fontSize: 10,
    color: colors.outline,
  },
  resultCard: {
    padding: spacing.lg,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  resultLabel: {
    ...typography.labelSm,
    color: colors.outline,
  },
  resultStatusBadge: {
    backgroundColor: 'rgba(18, 183, 106, 0.1)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.full,
  },
  resultStatusText: {
    fontSize: 10,
    color: colors.success,
    fontWeight: 'bold',
  },
  resultTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  resultSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  ecosystemRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  ecoCard: {
    flex: 1,
    height: 80,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    ...shadows.sm,
  },
  ecoLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontWeight: '700',
  },
});
