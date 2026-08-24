import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function SecondOpinionScreen() {
  const router = useRouter();

  const [specialty, setSpecialty] = useState('Neurology');
  const [description, setDescription] = useState('Seeking second review on cervical MRI scan interpretation.');
  const [files, setFiles] = useState([
    'MRI_Cervical_Spine_Jul2026.pdf',
    'Blood_Panel_Comprehensive.pdf',
  ]);

  const handleUploadFile = () => {
    Alert.alert('Select Document to Attach', 'Choose file from device storage:', [
      {
        text: 'Attach CT Scan DICOM',
        onPress: () => setFiles((prev) => [...prev, 'CT_Brain_Scan_Jul2026.dcm']),
      },
      {
        text: 'Attach Pathology Report PDF',
        onPress: () => setFiles((prev) => [...prev, 'Pathology_Biopsy_Report.pdf']),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleSubmit = () => {
    Alert.alert(
      'Request Submitted',
      'Your medical files have been securely transmitted to Johns Hopkins International Specialist Board for review. ETA: 48 hours.',
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Second Medical Opinion</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <FontAwesome5 name="user-md" size={32} color={colors.white} />
          <View style={styles.heroMeta}>
            <Text style={styles.heroTitle}>Global Specialist Opinion</Text>
            <Text style={styles.heroSub}>Consult top world-renowned department heads to validate diagnoses and treatment plans.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Medical Specialty Required</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Selected Specialty</Text>
          <TextInput style={styles.input} value={specialty} onChangeText={setSpecialty} />

          <Text style={[styles.label, { marginTop: spacing.md }]}>Case Overview & Reason for Opinion</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            value={description}
            onChangeText={setDescription}
          />
        </View>

        <Text style={styles.sectionTitle}>Attached Health Records ({files.length})</Text>
        <View style={styles.card}>
          {files.map((file, i) => (
            <View key={i} style={styles.fileRow}>
              <Ionicons name="document-text" size={22} color={colors.primaryContainer} />
              <Text style={styles.fileName}>{file}</Text>
              <MaterialIcons name="check" size={20} color={colors.success} />
            </View>
          ))}

          <TouchableOpacity style={styles.uploadBtn} onPress={handleUploadFile}>
            <MaterialIcons name="cloud-upload" size={20} color={colors.primaryContainer} />
            <Text style={styles.uploadText}>Attach Additional Scans / Lab Reports</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>Submit Case for Expert Opinion</Text>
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
  heroCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.sm,
  },
  heroMeta: {
    flex: 1,
  },
  heroTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
  },
  heroSub: {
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
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xs,
  },
  label: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.onSurface,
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
  textArea: {
    height: 90,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radii.md,
    padding: spacing.md,
    fontSize: 15,
    color: colors.onSurface,
    backgroundColor: colors.surfaceContainer,
    textAlignVertical: 'top',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  fileName: {
    flex: 1,
    ...typography.bodyMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primaryContainer,
    borderRadius: radii.md,
    marginTop: spacing.xs,
  },
  uploadText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  submitBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  submitBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
