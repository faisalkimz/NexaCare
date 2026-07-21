import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface CaregiverPermission {
  id: string;
  name: string;
  relation: string;
  role: string;
  avatarText: string;
  accessRecords: boolean;
  accessBooking: boolean;
  accessBilling: boolean;
}

export default function CaregiverPermissionsScreen() {
  const router = useRouter();

  const [caregivers, setCaregivers] = useState<CaregiverPermission[]>([
    {
      id: '1',
      name: 'Sarah Kind',
      relation: 'Mother',
      role: 'Primary Dependee',
      avatarText: 'SK',
      accessRecords: true,
      accessBooking: true,
      accessBilling: false,
    },
    {
      id: '2',
      name: 'Malik Nansubuga',
      relation: 'Son',
      role: 'Minor Child',
      avatarText: 'MN',
      accessRecords: true,
      accessBooking: true,
      accessBilling: true,
    },
  ]);

  const togglePermission = (id: string, key: 'accessRecords' | 'accessBooking' | 'accessBilling') => {
    setCaregivers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [key]: !c[key] } : c))
    );
  };

  const handleAddCaregiver = () => {
    Alert.alert('Add Caregiver', 'Invite link generated to delegate record access to a new family member.');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Caregiver Permissions</Text>
        <TouchableOpacity onPress={handleAddCaregiver} style={styles.backBtn}>
          <MaterialIcons name="person-add" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.banner}>
          <MaterialIcons name="security" size={24} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Privacy & Delegation Controls</Text>
            <Text style={styles.bannerSub}>Manage which health records and actions family caregivers can access.</Text>
          </View>
        </View>

        {caregivers.map((c) => (
          <View key={c.id} style={styles.card}>
            <View style={styles.userRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{c.avatarText}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.userName}>{c.name}</Text>
                <Text style={styles.userSub}>{c.relation} • {c.role}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.permRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.permTitle}>Medical Records Access</Text>
                <Text style={styles.permSub}>View lab results, prescriptions, and timeline</Text>
              </View>
              <Switch
                value={c.accessRecords}
                onValueChange={() => togglePermission(c.id, 'accessRecords')}
                trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
                thumbColor={colors.white}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.permRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.permTitle}>Appointment Booking</Text>
                <Text style={styles.permSub}>Schedule and manage consultations</Text>
              </View>
              <Switch
                value={c.accessBooking}
                onValueChange={() => togglePermission(c.id, 'accessBooking')}
                trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
                thumbColor={colors.white}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.permRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.permTitle}>Billing & Insurance Management</Text>
                <Text style={styles.permSub}>Pay invoices and submit insurance claims</Text>
              </View>
              <Switch
                value={c.accessBilling}
                onValueChange={() => togglePermission(c.id, 'accessBilling')}
                trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
                thumbColor={colors.white}
              />
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.addBtn} onPress={handleAddCaregiver}>
          <MaterialIcons name="group-add" size={20} color={colors.primary} />
          <Text style={styles.addBtnText}>Invite New Family Member</Text>
        </TouchableOpacity>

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
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: 'rgba(23, 92, 211, 0.08)',
    padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: 'rgba(23, 92, 211, 0.2)',
  },
  bannerTitle: { ...typography.titleLg, color: colors.primary, fontSize: 16 },
  bannerSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  userName: { ...typography.headlineLgMobile, color: colors.onSurface, fontSize: 18 },
  userSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 1 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.xs },
  permRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.xs },
  permTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  permSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 1 },
  addBtn: { height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white },
  addBtnText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
});
