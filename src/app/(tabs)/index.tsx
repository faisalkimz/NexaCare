import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Pressable,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';
import { useAppTheme } from '../../hooks/useAppTheme';
import { typography, spacing, radii, shadows } from '../../theme';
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

interface EcosystemItem {
  id: string;
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  route: string;
  category: 'Clinical' | 'Records' | 'Pharmacy' | 'Account';
}

const ECOSYSTEM_SERVICES: EcosystemItem[] = [
  { id: '1', label: 'Check-In QR', icon: 'qr-code', route: 'modal:qr', category: 'Clinical' },
  { id: '2', label: 'Pharmacy', icon: 'local-pharmacy', route: '/pharmacy', category: 'Pharmacy' },
  { id: '3', label: 'Indoor Map', icon: 'directions', route: '/care/navigation', category: 'Clinical' },
  { id: '4', label: 'Imaging', icon: 'portrait', route: '/records/imaging', category: 'Records' },
  { id: '5', label: 'Ambulance', icon: 'local-shipping', route: '/care/ambulance-tracker', category: 'Clinical' },
  { id: '6', label: 'Family Hub', icon: 'people', route: '/family', category: 'Account' },
  { id: '7', label: 'Insurance', icon: 'security', route: '/billing/insurance', category: 'Account' },
  { id: '8', label: 'Reschedule', icon: 'edit-calendar', route: '/appointments/reschedule', category: 'Clinical' },
  { id: '9', label: 'Receipt', icon: 'receipt-long', route: '/billing/receipt', category: 'Records' },
  { id: '10', label: 'Notif Settings', icon: 'notifications-active', route: '/notifications/settings', category: 'Account' },
  { id: '11', label: 'Help & Support', icon: 'help-outline', route: '/help', category: 'Account' },
  { id: '12', label: 'Telehealth', icon: 'video-call', route: '/care/waiting-room', category: 'Clinical' },
  { id: '13', label: 'Timeline', icon: 'timeline', route: '/records/timeline', category: 'Records' },
  { id: '14', label: 'Lab Tracking', icon: 'biotech', route: '/records/sample-tracking', category: 'Records' },
  { id: '15', label: 'Home Draw', icon: 'home-work', route: '/records/home-sample-collection', category: 'Clinical' },
  { id: '16', label: 'Permissions', icon: 'admin-panel-settings', route: '/family/permissions', category: 'Account' },
  { id: '17', label: 'Daily Log', icon: 'assignment', route: '/care/recovery-check-in', category: 'Clinical' },
  { id: '18', label: 'Critical Alert', icon: 'warning', route: '/records/critical-alert', category: 'Records' },
  { id: '19', label: 'Ops Centre', icon: 'dashboard', route: '/care/command-centre', category: 'Clinical' },
  { id: '20', label: 'Invoice', icon: 'request-quote', route: '/billing/itemized-invoice', category: 'Records' },
  { id: '21', label: 'Med Info', icon: 'medication', route: '/medications/details', category: 'Pharmacy' },
  { id: '22', label: 'Visit Tracker', icon: 'route', route: '/care/hospital-journey', category: 'Clinical' },
  { id: '23', label: 'Health Card', icon: 'monitor-heart', route: '/records/health-summary', category: 'Records' },
  { id: '24', label: 'Rx Cart', icon: 'shopping-cart', route: '/pharmacy/cart', category: 'Pharmacy' },
  { id: '25', label: 'Symptom Check', icon: 'healing', route: '/care/symptom-checker', category: 'Clinical' },
  { id: '26', label: 'Visit Prep', icon: 'assignment-turned-in', route: '/appointments/visit-prep', category: 'Clinical' },
  { id: '27', label: 'Lab Reports', icon: 'science', route: '/records/lab-results', category: 'Records' },
  { id: '28', label: 'Rx Tracking', icon: 'local-shipping', route: '/pharmacy/order-tracking', category: 'Pharmacy' },
  { id: '29', label: 'Doctor Chat', icon: 'chat', route: '/care/consultation-chat', category: 'Clinical' },
  { id: '30', label: 'Pill Alarm', icon: 'alarm', route: '/medications/reminder', category: 'Pharmacy' },
  { id: '31', label: 'Nurse Station', icon: 'local-hospital', route: '/care/nurse-workspace', category: 'Clinical' },
  { id: '32', label: 'MD Station', icon: 'medical-services', route: '/care/doctor-workstation', category: 'Clinical' },
  { id: '33', label: 'Staff Portal', icon: 'badge', route: '/(auth)/clinician-signin', category: 'Account' },
  { id: '34', label: 'Vaccines', icon: 'vaccines', route: '/records/vaccination', category: 'Records' },
  { id: '35', label: 'Vitals Chart', icon: 'auto-graph', route: '/records/vitals-history', category: 'Records' },
  { id: '36', label: 'ICE ID Card', icon: 'contact-emergency', route: '/profile/emergency-id', category: 'Account' },
  { id: '37', label: 'Rx Stores', icon: 'store', route: '/pharmacy/locator', category: 'Pharmacy' },
  { id: '38', label: 'Nutrition', icon: 'restaurant', route: '/care/nutrition-plan', category: 'Clinical' },
  { id: '39', label: 'Accessibility', icon: 'accessibility-new', route: '/profile/accessibility', category: 'Account' },
];

const CATEGORIES = ['All', 'Clinical', 'Records', 'Pharmacy', 'Account'] as const;

export default function HomeScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const { isCompact, isTablet, dashboardMaxWidth } = useResponsiveLayout();
  const { colors, isDark } = useAppTheme();

  // Demo simulation states
  const [checkedIn, setCheckedIn] = useState(false);
  const [medTaken, setMedTaken] = useState(false);
  const [reminderSet, setReminderSet] = useState(false);
  const [activeProfile, setActiveProfile] = useState<'Amina' | 'Malik' | 'Sarah'>('Amina');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<typeof CATEGORIES[number]>('All');
  const [qrModalVisible, setQrModalVisible] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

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

  const handleEcosystemPress = (route: string) => {
    if (route === 'modal:qr') {
      setQrModalVisible(true);
    } else {
      router.push(route as any);
    }
  };

  const filteredServices = selectedCategory === 'All'
    ? ECOSYSTEM_SERVICES
    : ECOSYSTEM_SERVICES.filter(s => s.category === selectedCategory);

  const renderQuickAction = (label: string, actionKey: string, path: string) => {
    return (
      <TouchableOpacity
        onPress={() => handleQuickAction(actionKey)}
        style={[styles.actionButton, isTablet && styles.actionButtonTablet]}
        activeOpacity={0.7}
      >
        <View style={[styles.actionIconContainer, { backgroundColor: colors.surfaceContainerLow }]}>
          <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path d={path} fill={colors.primaryContainer} />
          </Svg>
        </View>
        <Text style={[styles.actionLabel, { color: colors.onSurfaceVariant }]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header with Avatar and notifications */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.outlineVariant }]}>
        <View style={styles.headerContent}>
          <View style={styles.profileSummary}>
            <View style={[styles.avatarPlaceholder, { backgroundColor: colors.primaryContainer }]}>
              <Text style={[styles.avatarText, { color: colors.onPrimary }]}>
                {activeProfile === 'Amina' ? 'AN' : activeProfile === 'Malik' ? 'MS' : 'SN'}
              </Text>
            </View>
            <View style={styles.headerTextBlock}>
              <Text style={[styles.headerTitle, { color: colors.primaryContainer }]}>{t('appName')} OS</Text>
              <Text style={[styles.patientID, { color: colors.outline }]} numberOfLines={1}>
                ID: {activeProfile === 'Amina' ? mockPatient.patientNumber : activeProfile === 'Malik' ? 'NX-778122' : 'NX-990812'}
              </Text>
            </View>
          </View>

          {!isCompact && (
            <View style={[styles.demoBadge, { backgroundColor: colors.warning }]}>
              <Text style={[styles.demoBadgeText, { color: colors.white }]}>Demo Mode</Text>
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

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primaryContainer}
            colors={[colors.primaryContainer]}
          />
        }
      >
        <View style={[styles.contentShell, { maxWidth: dashboardMaxWidth }]}>
          {/* Switch Profile bar */}
          <View style={styles.profileBar}>
            <Text style={[styles.sectionLabel, { color: colors.onSurfaceVariant }]}>Active Patient: </Text>
            <View style={styles.profileTabs}>
              {(['Amina', 'Malik', 'Sarah'] as const).map((name) => (
                <TouchableOpacity
                  key={name}
                  onPress={() => handleProfileSwitch(name)}
                  style={[
                    styles.profileTab,
                    { backgroundColor: colors.surfaceContainerLow },
                    activeProfile === name && { backgroundColor: colors.primaryContainer },
                  ]}
                >
                  <Text
                    style={[
                      styles.profileTabText,
                      { color: colors.onSurfaceVariant },
                      activeProfile === name && { color: colors.white },
                    ]}
                  >
                    {name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Hero Welcome text */}
          <View style={styles.heroSection}>
            <Text style={[styles.greeting, { color: colors.onSurface }]}>
              {t('greet_morning', { name: activeProfile })}
            </Text>
            <Text style={[styles.heroSub, { color: colors.onSurfaceVariant }]}>{t('next_visit_ready')}</Text>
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
                <Text style={[styles.appointmentDate, { color: colors.outline }]}>22 July 2026, 10:30 AM</Text>
              </View>

              <View style={styles.doctorInfoRow}>
                <View style={[styles.doctorAvatarPlaceholder, { backgroundColor: colors.primaryFixed }]}>
                  <Text style={[styles.doctorAvatarText, { color: colors.primaryContainer }]}>DO</Text>
                </View>
                <View>
                  <Text style={[styles.doctorName, { color: colors.onSurface }]}>{mockAppointment.doctor.name}</Text>
                  <Text style={[styles.doctorSpecialty, { color: colors.primaryContainer }]}>{mockAppointment.doctor.title}</Text>
                  <View style={styles.locationRow}>
                    <Svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill={colors.onSurfaceVariant} />
                    </Svg>
                    <Text style={[styles.locationText, { color: colors.onSurfaceVariant }]}>{mockAppointment.location}</Text>
                  </View>
                </View>
              </View>

              {activeProfile === 'Amina' && (
                <View style={[styles.cardActions, { borderTopColor: colors.outlineVariant }]}>
                  <Button
                    title="Check in"
                    onPress={() => setQrModalVisible(true)}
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
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>{t('quick_actions')}</Text>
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
                  <Text style={[styles.medHeaderTitle, { color: colors.onSurface }]}>{t('medication_today')}</Text>
                </View>

                <View style={styles.medBody}>
                  <Text style={[styles.medName, { color: colors.onSurface }]}>{mockMedication.name}</Text>
                  <Text style={[styles.medInstruction, { color: colors.onSurfaceVariant }]}>{mockMedication.instructions}</Text>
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

          {/* Expanded Health Overview Vitals */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Health Overview</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.md }}>
              <Card style={styles.vitalMiniCardHorizontal}>
                <MaterialIcons name="favorite" size={20} color={colors.critical} />
                <Text style={[styles.vitalLabel, { color: colors.outline }]}>Blood Pressure</Text>
                <Text style={[styles.vitalValue, { color: colors.onSurface }]}>
                  {mockVitals.bloodPressure.systolic}/{mockVitals.bloodPressure.diastolic}
                </Text>
                <Text style={[styles.vitalUnit, { color: colors.outline }]}>mmHg</Text>
              </Card>

              <Card style={styles.vitalMiniCardHorizontal}>
                <MaterialIcons name="monitor-heart" size={20} color={colors.primaryContainer} />
                <Text style={[styles.vitalLabel, { color: colors.outline }]}>Heart Rate</Text>
                <Text style={[styles.vitalValue, { color: colors.onSurface }]}>{mockVitals.heartRate}</Text>
                <Text style={[styles.vitalUnit, { color: colors.outline }]}>bpm</Text>
              </Card>

              <Card style={styles.vitalMiniCardHorizontal}>
                <MaterialIcons name="bloodtype" size={20} color={colors.warning} />
                <Text style={[styles.vitalLabel, { color: colors.outline }]}>Blood Glucose</Text>
                <Text style={[styles.vitalValue, { color: colors.onSurface }]}>{mockVitals.bloodGlucose}</Text>
                <Text style={[styles.vitalUnit, { color: colors.outline }]}>mmol/L</Text>
              </Card>

              <Card style={styles.vitalMiniCardHorizontal}>
                <MaterialIcons name="thermostat" size={20} color={colors.secondary} />
                <Text style={[styles.vitalLabel, { color: colors.outline }]}>Body Temp</Text>
                <Text style={[styles.vitalValue, { color: colors.onSurface }]}>{mockVitals.temperature}°C</Text>
                <Text style={[styles.vitalUnit, { color: colors.outline }]}>Normal</Text>
              </Card>

              <Card style={styles.vitalMiniCardHorizontal}>
                <MaterialIcons name="air" size={20} color={colors.primary} />
                <Text style={[styles.vitalLabel, { color: colors.outline }]}>SpO2</Text>
                <Text style={[styles.vitalValue, { color: colors.onSurface }]}>{mockVitals.oxygenSaturation}%</Text>
                <Text style={[styles.vitalUnit, { color: colors.outline }]}>Optimal</Text>
              </Card>
            </ScrollView>
          </View>

          {/* Recent Results Widget */}
          <View style={styles.section}>
            <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/records/lab-result/lab-001' as any)}>
              <Card style={styles.resultCard}>
                <View style={styles.resultHeader}>
                  <Text style={[styles.resultLabel, { color: colors.outline }]}>{t('recent_result')}</Text>
                  <View style={styles.resultStatusBadge}>
                    <Text style={styles.resultStatusText}>{t('result_range')}</Text>
                  </View>
                </View>
                <Text style={[styles.resultTitle, { color: colors.onSurface }]}>{mockNormalLabResult.testName}</Text>
                <Text style={[styles.resultSub, { color: colors.onSurfaceVariant }]}>Reviewed by {mockNormalLabResult.reviewedBy}</Text>
              </Card>
            </TouchableOpacity>
          </View>

          {/* Clean Categorized Ecosystem Services */}
          <View style={styles.section}>
            <View style={styles.ecosystemHeader}>
              <Text style={[styles.sectionTitle, { color: colors.onSurface, marginBottom: 0 }]}>Ecosystem Services</Text>
              <Text style={[styles.ecoCount, { color: colors.outline }]}>{filteredServices.length} items</Text>
            </View>

            {/* Category Filter Chips */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryChipsContainer}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={[
                    styles.categoryChip,
                    { backgroundColor: colors.surfaceContainerLow },
                    selectedCategory === cat && { backgroundColor: colors.primaryContainer },
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryChipText,
                      { color: colors.onSurfaceVariant },
                      selectedCategory === cat && { color: colors.white, fontWeight: '700' },
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Grid display */}
            <View style={styles.ecosystemGrid}>
              {filteredServices.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.ecoCardItem, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}
                  onPress={() => handleEcosystemPress(item.route)}
                >
                  <MaterialIcons name={item.icon} size={24} color={colors.primaryContainer} />
                  <Text style={[styles.ecoLabel, { color: colors.onSurfaceVariant }]} numberOfLines={1}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Quick Check-In QR Modal */}
      <Modal visible={qrModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.onSurface }]}>Self Check-In QR Code</Text>
              <TouchableOpacity onPress={() => setQrModalVisible(false)}>
                <MaterialIcons name="close" size={24} color={colors.onSurfaceVariant} />
              </TouchableOpacity>
            </View>
            <Text style={[styles.modalSub, { color: colors.onSurfaceVariant }]}>
              Scan this code at the clinic kiosk or reception counter upon arrival.
            </Text>

            <View style={styles.qrContainer}>
              <MaterialIcons name="qr-code-2" size={180} color={colors.primaryContainer} />
            </View>

            <View style={styles.qrInfo}>
              <Text style={[styles.qrPatientName, { color: colors.onSurface }]}>{activeProfile} Nansubuga</Text>
              <Text style={[styles.qrPatientId, { color: colors.outline }]}>ID: {mockPatient.patientNumber}</Text>
            </View>

            <Button
              title="Confirm Check-In"
              onPress={() => {
                setCheckedIn(true);
                setQrModalVisible(false);
              }}
              style={{ marginTop: spacing.md }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    height: 60,
    borderBottomWidth: 1,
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    ...typography.labelSm,
  },
  headerTitle: {
    ...typography.labelLg,
    fontWeight: 'bold',
  },
  patientID: {
    fontSize: 10,
  },
  demoBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.sm,
  },
  demoBadgeText: {
    ...typography.labelSm,
    fontSize: 9,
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
  },
  profileTabs: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  profileTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  profileTabText: {
    ...typography.labelSm,
  },
  heroSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.headlineLgMobile,
  },
  heroSub: {
    ...typography.bodyMd,
    marginTop: 2,
  },
  journeyCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.xl,
    backgroundColor: '#102A43',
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
    color: '#FFFFFF',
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
    color: '#FFFFFF',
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
    borderColor: '#12B76A',
    backgroundColor: '#12B76A',
  },
  dotCurrent: {
    borderColor: '#175CD3',
    backgroundColor: '#FFFFFF',
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#175CD3',
  },
  stepLine: {
    width: 2,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    position: 'absolute',
    top: 20,
  },
  lineCompleted: {
    backgroundColor: '#12B76A',
  },
  stepLabel: {
    ...typography.bodyMd,
    color: '#FFFFFF',
  },
  labelCurrent: {
    color: '#175CD3',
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
    color: '#12B76A',
    fontSize: 10,
  },
  appointmentDate: {
    ...typography.labelSm,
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  doctorAvatarText: {
    ...typography.titleMd,
  },
  doctorName: {
    ...typography.titleMd,
  },
  doctorSpecialty: {
    ...typography.bodySm,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  locationText: {
    ...typography.labelSm,
  },
  cardActions: {
    flexDirection: 'row',
    gap: spacing.md,
    borderTopWidth: 1,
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    ...typography.labelSm,
    fontSize: 11,
    textAlign: 'center',
  },
  medicationCard: {
    padding: spacing.lg,
  },
  medTakenCard: {
    opacity: 0.8,
  },
  medHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  medHeaderTitle: {
    ...typography.labelSm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  medBody: {
    marginBottom: spacing.md,
  },
  medName: {
    ...typography.titleLg,
  },
  medInstruction: {
    ...typography.bodyMd,
    marginTop: 2,
  },
  medTime: {
    ...typography.labelMd,
    color: '#175CD3',
    fontWeight: 'bold',
    marginTop: spacing.sm,
  },
  medTimeTaken: {
    color: '#12B76A',
  },
  medActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  medBtn: {
    flex: 1,
  },
  vitalMiniCardHorizontal: {
    width: 140,
    padding: spacing.md,
    alignItems: 'flex-start',
    gap: spacing.xxs,
  },
  vitalLabel: {
    ...typography.labelSm,
    marginTop: spacing.xs,
  },
  vitalValue: {
    ...typography.titleLg,
  },
  vitalUnit: {
    fontSize: 10,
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
  },
  resultStatusBadge: {
    backgroundColor: 'rgba(18, 183, 106, 0.1)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.full,
  },
  resultStatusText: {
    fontSize: 10,
    color: '#12B76A',
    fontWeight: 'bold',
  },
  resultTitle: {
    ...typography.titleMd,
  },
  resultSub: {
    ...typography.bodySm,
    marginTop: 2,
  },
  ecosystemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  ecoCount: {
    ...typography.labelSm,
  },
  categoryChipsContainer: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  categoryChipText: {
    ...typography.labelSm,
  },
  ecosystemGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  ecoCardItem: {
    width: '31%',
    height: 76,
    borderRadius: radii.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xs,
    gap: 4,
  },
  ecoLabel: {
    ...typography.labelSm,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },

  // Modal QR styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    padding: spacing.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  modalTitle: {
    ...typography.titleLg,
  },
  modalSub: {
    ...typography.bodySm,
    marginBottom: spacing.lg,
  },
  qrContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  qrInfo: {
    alignItems: 'center',
    marginVertical: spacing.sm,
  },
  qrPatientName: {
    ...typography.titleMd,
  },
  qrPatientId: {
    ...typography.labelSm,
  },
});
