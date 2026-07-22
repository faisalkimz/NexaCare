import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function AddFamilyMemberScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('Malik Ssentongo Jr.');
  const [relationship, setRelationship] = useState('Son (Dependent)');
  const [dob, setDob] = useState('12 / 04 / 2018');
  const [nin, setNin] = useState('CM18049182390A');

  const handleAdd = () => {
    Alert.alert('Dependent Linked', `Successfully added ${fullName} (${relationship}) to your NexaCare Family Account.`, [
      { text: 'View Family Profiles', onPress: () => router.push('/family' as any) },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="close" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Family Member</Text>
        <TouchableOpacity onPress={handleAdd} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.inputLabel}>Full Legal Name</Text>
          <TextInput style={styles.input} value={fullName} onChangeText={setFullName} />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Relationship</Text>
          <TextInput style={styles.input} value={relationship} onChangeText={setRelationship} placeholder="e.g. Son, Daughter, Elderly Parent, Spouse" />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Date of Birth</Text>
          <TextInput style={styles.input} value={dob} onChangeText={setDob} placeholder="DD / MM / YYYY" />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>National ID (NIN) / Birth Cert Number</Text>
          <TextInput style={styles.input} value={nin} onChangeText={setNin} />
        </View>

        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Ionicons name="person-add" size={20} color={colors.white} />
          <Text style={styles.addBtnText}>Link Dependent Profile</Text>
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
  card: {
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
  addBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  addBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
