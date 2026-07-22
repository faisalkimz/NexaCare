import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function ClinicianERxScreen() {
  const router = useRouter();
  const [patientName] = useState('Amina Ssentongo (ID: UG-9028)');
  const [medication, setMedication] = useState('Amoxicillin 500mg');
  const [dosage, setDosage] = useState('1 Capsule TID x 7 Days');

  const handleIssuePrescription = () => {
    Alert.alert(
      'e-Prescription Dispatched',
      `Signed digital prescription for ${medication} dispatched to NexaCare Pharmacy network with digital physician signature.`,
      [{ text: 'Done', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="close" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>e-Prescription Writer (eRx)</Text>
        <TouchableOpacity onPress={handleIssuePrescription} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Sign & Issue</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Physician Header */}
        <View style={styles.docBanner}>
          <FontAwesome5 name="file-medical-alt" size={28} color={colors.white} />
          <View style={{ flex: 1 }}>
            <Text style={styles.docName}>Dr. Daniel Okello, MD</Text>
            <Text style={styles.docLicense}>Medical License #: UG-PMC-883921</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Patient Name & Medical Record Number</Text>
          <Text style={styles.patientVal}>{patientName}</Text>

          <Text style={[styles.label, { marginTop: spacing.md }]}>Medication Name & Strength</Text>
          <TextInput style={styles.input} value={medication} onChangeText={setMedication} />

          <Text style={[styles.label, { marginTop: spacing.md }]}>Dosage Instructions & Frequency</Text>
          <TextInput style={styles.input} value={dosage} onChangeText={setDosage} />
        </View>

        {/* Drug Interaction Warnings */}
        <View style={styles.warningCard}>
          <Ionicons name="shield-checkmark" size={22} color={colors.success} />
          <Text style={styles.warningText}>No Drug-Drug Interactions or Allergy Contraindications Detected.</Text>
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleIssuePrescription}>
          <FontAwesome5 name="pen-fancy" size={18} color={colors.white} />
          <Text style={styles.submitBtnText}>Digitally Sign & Transmit eRx</Text>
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
  saveBtn: {
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  saveBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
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
  docBanner: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.sm,
  },
  docName: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
  },
  docLicense: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  label: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: 4,
  },
  patientVal: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.primaryContainer,
    marginBottom: spacing.xs,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    color: colors.onSurface,
    backgroundColor: colors.surfaceContainer,
  },
  warningCard: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  warningText: {
    flex: 1,
    ...typography.bodySm,
    color: colors.success,
    fontWeight: '700',
  },
  submitBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  submitBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
