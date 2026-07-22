import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function CaretakerModeScreen() {
  const router = useRouter();

  const [dependents] = useState([
    {
      name: 'Sarah Nansubuga (Mother)',
      age: '68 Yrs',
      status: '2 Medications Due Today',
      bp: '135/85 mmHg',
      nextAppointment: 'Dr. Okello • Tomorrow 10:00 AM',
      active: true,
    },
    {
      name: 'Malik Ssentongo Jr. (Son)',
      age: '8 Yrs',
      status: 'Vaccination Up to Date',
      bp: 'Normal Range',
      nextAppointment: 'Pediatric Checkup • Aug 12',
      active: false,
    },
  ]);

  const handleSwitchContext = (name: string) => {
    Alert.alert('Caretaker View Switched', `Now managing active care dashboard for ${name}.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Senior & Family Caretaker Mode</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <FontAwesome5 name="heartbeat" size={28} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>Caretaker Command View</Text>
            <Text style={styles.bannerSub}>Manage medical appointments, daily pill reminders, and vitals monitoring for family dependents.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Family Members Under Care</Text>

        {dependents.map((dep, i) => (
          <View key={i} style={styles.depCard}>
            <View style={styles.depHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{dep.name[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.depName}>{dep.name}</Text>
                <Text style={styles.depAge}>{dep.age} • {dep.status}</Text>
              </View>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>Recent BP: {dep.bp}</Text>
              <Text style={styles.infoText}>Upcoming: {dep.nextAppointment}</Text>
            </View>

            <TouchableOpacity style={styles.manageBtn} onPress={() => handleSwitchContext(dep.name)}>
              <Ionicons name="swap-horizontal" size={18} color={colors.white} />
              <Text style={styles.manageBtnText}>Switch to Manage Profile</Text>
            </TouchableOpacity>
          </View>
        ))}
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
  bannerCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  bannerMeta: {
    flex: 1,
  },
  bannerTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  bannerSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  depCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  depHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(14, 116, 144, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.primaryContainer,
  },
  depName: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  depAge: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  infoBox: {
    backgroundColor: colors.surfaceContainer,
    borderRadius: radii.sm,
    padding: spacing.sm,
    gap: 4,
  },
  infoText: {
    ...typography.bodySm,
    color: colors.onSurface,
    fontWeight: '600',
  },
  manageBtn: {
    height: 44,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  manageBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
