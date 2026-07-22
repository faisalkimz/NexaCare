import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function PrivacySettingsScreen() {
  const router = useRouter();

  const [shareLabData, setShareLabData] = useState(true);
  const [researchDataOptIn, setResearchDataOptIn] = useState(false);
  const [biometricsLock, setBiometricsLock] = useState(true);
  const [emergencyIDAccess, setEmergencyIDAccess] = useState(true);

  const handleAuditLogs = () => {
    Alert.alert('HIPAA Access Logs', 'Viewing full audit trails of clinicians who accessed your medical records in the past 30 days.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy & Data Security</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.hipaaCard}>
          <FontAwesome5 name="shield-alt" size={28} color={colors.white} />
          <View style={styles.hipaaMeta}>
            <Text style={styles.hipaaTitle}>HIPAA & GDPR Compliant</Text>
            <Text style={styles.hipaaSub}>256-bit AES encryption end-to-end for all personal health information (PHI).</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Data Sharing Controls</Text>

        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchMeta}>
              <Text style={styles.switchTitle}>Share EHR Records with Primary Doctor</Text>
              <Text style={styles.switchSub}>Allow Dr. Daniel Okello to view updated vitals & lab results.</Text>
            </View>
            <Switch value={shareLabData} onValueChange={setShareLabData} trackColor={{ true: colors.primaryContainer }} />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchMeta}>
              <Text style={styles.switchTitle}>Anonymous Clinical Research Opt-in</Text>
              <Text style={styles.switchSub}>Contribute de-identified data to medical research studies.</Text>
            </View>
            <Switch value={researchDataOptIn} onValueChange={setResearchDataOptIn} trackColor={{ true: colors.primaryContainer }} />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchMeta}>
              <Text style={styles.switchTitle}>Emergency Lock-screen Access</Text>
              <Text style={styles.switchSub}>Allow ER paramedics to scan Blood Type & Allergies from lock screen.</Text>
            </View>
            <Switch value={emergencyIDAccess} onValueChange={setEmergencyIDAccess} trackColor={{ true: colors.primaryContainer }} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>App Security</Text>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchMeta}>
              <Text style={styles.switchTitle}>Require FaceID / Fingerprint on Launch</Text>
              <Text style={styles.switchSub}>Prompt biometric authorization every time app opens.</Text>
            </View>
            <Switch value={biometricsLock} onValueChange={setBiometricsLock} trackColor={{ true: colors.primaryContainer }} />
          </View>
        </View>

        <TouchableOpacity style={styles.auditBtn} onPress={handleAuditLogs}>
          <Ionicons name="document-text" size={20} color={colors.primaryContainer} />
          <Text style={styles.auditBtnText}>View Medical Record Access Audit Log</Text>
        </TouchableOpacity>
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
    fontWeight: '700',
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  hipaaCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.sm,
  },
  hipaaMeta: {
    flex: 1,
  },
  hipaaTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
  },
  hipaaSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  switchMeta: {
    flex: 1,
    paddingRight: spacing.md,
  },
  switchTitle: {
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  switchSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.outlineVariant,
    marginVertical: spacing.xs,
  },
  auditBtn: {
    height: 52,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    ...shadows.sm,
  },
  auditBtnText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
});
