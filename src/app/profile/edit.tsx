import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/authStore';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function EditProfileScreen() {
  const router = useRouter();
  const { activePatient } = useAuthStore();

  const [fullName, setFullName] = useState(activePatient?.fullName || 'Amina Nansubuga');
  const [phone, setPhone] = useState('+256 770 123456');
  const [email, setEmail] = useState('amina.nansubuga@nexacare.health');
  const [dob, setDob] = useState('14 / 08 / 1992');
  const [bloodGroup, setBloodGroup] = useState('O Positive (O+)');
  const [address, setAddress] = useState('Plot 45, Acacia Avenue, Kololo, Kampala');
  const [emergencyContact, setEmergencyContact] = useState('Malik Ssentongo (Husband) - +256 772 987654');

  const handleSave = () => {
    Alert.alert('Profile Updated', 'Your personal medical profile details have been saved.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Personal Profile</Text>
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Avatar Card */}
        <View style={styles.avatarCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {fullName.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()}
            </Text>
          </View>
          <TouchableOpacity style={styles.changePhotoBtn} onPress={() => Alert.alert('Update Photo', 'Opening camera to capture profile picture...')}>
            <MaterialIcons name="photo-camera" size={16} color={colors.primaryContainer} />
            <Text style={styles.changePhotoText}>Change Profile Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Identity & Details Form */}
        <View style={styles.formCard}>
          <Text style={styles.inputLabel}>Full Legal Name</Text>
          <TextInput style={styles.input} value={fullName} onChangeText={setFullName} />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Phone Number</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Email Address</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Date of Birth</Text>
          <TextInput style={styles.input} value={dob} onChangeText={setDob} />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Blood Group & Type</Text>
          <TextInput style={styles.input} value={bloodGroup} onChangeText={setBloodGroup} />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Home Address</Text>
          <TextInput style={styles.input} value={address} onChangeText={setAddress} />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Emergency Contact Person</Text>
          <TextInput style={styles.input} value={emergencyContact} onChangeText={setEmergencyContact} />
        </View>

        <TouchableOpacity style={styles.saveActionBtn} onPress={handleSave}>
          <MaterialIcons name="check-circle" size={20} color={colors.white} />
          <Text style={styles.saveActionText}>Save Changes</Text>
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
  avatarCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.white,
  },
  changePhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  changePhotoText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  inputLabel: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.onSurface,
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
  saveActionBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  saveActionText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
