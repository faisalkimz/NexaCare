import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function NotificationSettingsScreen() {
  const router = useRouter();

  const [appointmentReminders, setAppointmentReminders] = useState(true);
  const [medicationAlerts, setMedicationAlerts] = useState(true);
  const [labResults, setLabResults] = useState(true);
  const [careTeamMessages, setCareTeamMessages] = useState(true);
  const [billingUpdates, setBillingUpdates] = useState(false);
  const [promotions, setPromotions] = useState(false);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);

  const handleSave = () => {
    Alert.alert('Settings Saved', 'Your notification preferences have been updated successfully.');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification Settings</Text>
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Push Notifications Section */}
        <Text style={styles.sectionHeader}>PUSH NOTIFICATIONS</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Appointment Reminders</Text>
              <Text style={styles.settingSub}>Get alerts before your scheduled visits</Text>
            </View>
            <Switch
              value={appointmentReminders}
              onValueChange={setAppointmentReminders}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Medication Reminders</Text>
              <Text style={styles.settingSub}>Daily notifications for due dosages</Text>
            </View>
            <Switch
              value={medicationAlerts}
              onValueChange={setMedicationAlerts}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Lab & Imaging Results</Text>
              <Text style={styles.settingSub}>Instant alerts when diagnostic reports are published</Text>
            </View>
            <Switch
              value={labResults}
              onValueChange={setLabResults}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Care Team Messages</Text>
              <Text style={styles.settingSub}>Direct messages from doctors and nurses</Text>
            </View>
            <Switch
              value={careTeamMessages}
              onValueChange={setCareTeamMessages}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Other Channels Section */}
        <Text style={styles.sectionHeader}>DELIVERY CHANNELS</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>SMS Notifications</Text>
              <Text style={styles.settingSub}>Receive text alerts on +256 770 123456</Text>
            </View>
            <Switch
              value={smsNotifications}
              onValueChange={setSmsNotifications}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Weekly Email Digest</Text>
              <Text style={styles.settingSub}>Summary of upcoming events and health insights</Text>
            </View>
            <Switch
              value={emailDigest}
              onValueChange={setEmailDigest}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Billing & Marketing Section */}
        <Text style={styles.sectionHeader}>UPDATES & PROMOTIONS</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Billing & Insurance Alerts</Text>
              <Text style={styles.settingSub}>Invoices, claims status, and receipts</Text>
            </View>
            <Switch
              value={billingUpdates}
              onValueChange={setBillingUpdates}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Health Tips & Wellness</Text>
              <Text style={styles.settingSub}>Seasonal health advice and clinic news</Text>
            </View>
            <Switch
              value={promotions}
              onValueChange={setPromotions}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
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
  saveBtn: { padding: spacing.xs },
  saveBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  sectionHeader: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.md },
  settingTextContainer: { flex: 1, paddingRight: spacing.md },
  settingTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  settingSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh },
});
