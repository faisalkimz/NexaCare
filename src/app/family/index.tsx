import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { mockFamilyMembers } from '../../mocks/data';
import { FamilyMember } from '../../types';

export default function FamilyCaregiverHubScreen() {
  const router = useRouter();
  const [familyList] = useState<FamilyMember[]>(mockFamilyMembers);
  const [activeProfileId, setActiveProfileId] = useState<string>('self');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Family & Caregiver Hub</Text>
        <TouchableOpacity style={styles.backBtn}>
          <MaterialIcons name="person-add" size={22} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Active Primary Profile */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Active Account</Text>
          <TouchableOpacity
            style={[styles.selfCard, activeProfileId === 'self' && styles.selfCardActive]}
            onPress={() => setActiveProfileId('self')}
          >
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitials}>AN</Text>
            </View>

            <View style={styles.selfMeta}>
              <Text style={styles.selfName}>
                Amina Nansubuga <Text style={styles.selfSub}>(Self)</Text>
              </Text>
              <Text style={styles.selfId}>ID: NX-204831 • Primary Patient</Text>
            </View>

            <View style={styles.activePill}>
              <Text style={styles.activePillText}>ACTIVE</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Dependents & Managed Family Members */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionLabel}>Linked Dependents ({familyList.length})</Text>
            <TouchableOpacity>
              <Text style={styles.addText}>+ Add Member</Text>
            </TouchableOpacity>
          </View>

          {familyList.map((member) => {
            const isMalik = member.name.includes('Malik');

            return (
              <View key={member.id} style={styles.memberCard}>
                <View style={styles.memberHeader}>
                  <View style={styles.memberAvatar}>
                    <Text style={styles.memberInitials}>
                      {member.name.split(' ').map((n) => n[0]).join('')}
                    </Text>
                  </View>

                  <View style={styles.memberInfo}>
                    <Text style={styles.memberName}>{member.name}</Text>
                    <Text style={styles.memberRelation}>
                      {member.relationship}, {member.age} yrs •{' '}
                      <Text style={{ color: colors.secondary, fontWeight: '600' }}>
                        {isMalik ? 'Full parental access' : 'Appointments & Meds'}
                      </Text>
                    </Text>
                  </View>

                  <TouchableOpacity style={styles.settingsIconBtn}>
                    <MaterialIcons name="tune" size={20} color={colors.outline} />
                  </TouchableOpacity>
                </View>

                {/* Member Actions Chips */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.actionsRow}>
                  <TouchableOpacity
                    style={styles.actionChip}
                    onPress={() => router.push('/appointments/book' as any)}
                  >
                    <View style={[styles.chipIconBg, { backgroundColor: 'rgba(23, 92, 211, 0.1)' }]}>
                      <MaterialIcons name="event" size={18} color={colors.primaryContainer} />
                    </View>
                    <Text style={styles.chipText}>Next Appt</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionChip}
                    onPress={() => router.push('/medications' as any)}
                  >
                    <View style={[styles.chipIconBg, { backgroundColor: 'rgba(0, 107, 95, 0.1)' }]}>
                      <MaterialIcons name="medication" size={18} color={colors.secondary} />
                    </View>
                    <Text style={styles.chipText}>Med Reminders</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionChip}
                    onPress={() => router.push('/records/lab-result/lab-001' as any)}
                  >
                    <View style={[styles.chipIconBg, { backgroundColor: 'rgba(127, 86, 217, 0.1)' }]}>
                      <MaterialIcons name="science" size={18} color={colors.lavender} />
                    </View>
                    <Text style={styles.chipText}>Lab Results</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionChip}
                    onPress={() => router.push('/appointments/book' as any)}
                  >
                    <View style={[styles.chipIconBg, { backgroundColor: 'rgba(247, 144, 9, 0.1)' }]}>
                      <MaterialIcons name="add-circle-outline" size={18} color={colors.warning} />
                    </View>
                    <Text style={styles.chipText}>Book Care</Text>
                  </TouchableOpacity>
                </ScrollView>
              </View>
            );
          })}
        </View>

        {/* Caregiver Access Delegation */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Authorized Caregivers</Text>
          <View style={styles.caregiverCard}>
            <View style={styles.caregiverHeader}>
              <MaterialIcons name="shield" size={22} color={colors.primaryContainer} />
              <View style={{ flex: 1 }}>
                <Text style={styles.caregiverName}>David Nansubuga (Spouse)</Text>
                <Text style={styles.caregiverMeta}>+256 770 654 321 • Emergency Contact</Text>
              </View>
            </View>

            <View style={styles.permissionToggleRow}>
              <Text style={styles.permText}>Allow viewing upcoming appointments</Text>
              <Switch value={true} trackColor={{ true: colors.primaryContainer, false: colors.outlineVariant }} />
            </View>

            <View style={styles.permissionToggleRow}>
              <Text style={styles.permText}>Allow prescription refill requests</Text>
              <Switch value={true} trackColor={{ true: colors.primaryContainer, false: colors.outlineVariant }} />
            </View>
          </View>
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  section: {
    gap: spacing.md,
  },
  sectionLabel: {
    ...typography.labelSm,
    color: colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addText: {
    ...typography.labelMd,
    color: colors.primaryContainer,
  },
  selfCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: radii.xl,
    borderWidth: 1.5,
    borderColor: colors.outlineVariant,
    gap: spacing.md,
    ...shadows.sm,
  },
  selfCardActive: {
    borderColor: colors.primaryContainer,
    backgroundColor: '#F4F7FF',
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: radii.full,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    ...typography.titleLg,
    color: colors.white,
  },
  selfMeta: {
    flex: 1,
  },
  selfName: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  selfSub: {
    fontWeight: '400',
    color: colors.onSurfaceVariant,
  },
  selfId: {
    ...typography.bodySm,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  activePill: {
    backgroundColor: 'rgba(23, 92, 211, 0.12)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  activePillText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.primaryContainer,
    fontWeight: '800',
  },
  memberCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    overflow: 'hidden',
    ...shadows.sm,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceContainerLow,
    gap: spacing.md,
  },
  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: radii.full,
    backgroundColor: colors.secondaryFixedDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberInitials: {
    ...typography.titleMd,
    color: colors.onSecondaryFixed,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  memberRelation: {
    ...typography.bodySm,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  settingsIconBtn: {
    padding: spacing.xs,
  },
  actionsRow: {
    padding: spacing.sm,
    gap: spacing.sm,
  },
  actionChip: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xs,
    width: 80,
    borderRadius: radii.md,
  },
  chipIconBg: {
    width: 36,
    height: 36,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  chipText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  caregiverCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: spacing.md,
    ...shadows.sm,
  },
  caregiverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  caregiverName: {
    ...typography.titleMd,
    fontSize: 15,
    color: colors.onSurface,
  },
  caregiverMeta: {
    ...typography.bodySm,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  permissionToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerLow,
    paddingTop: spacing.sm,
  },
  permText: {
    ...typography.bodySm,
    fontSize: 13,
    color: colors.onSurface,
    flex: 1,
  },
});
