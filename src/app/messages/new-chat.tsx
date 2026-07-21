import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface Contact {
  id: string;
  name: string;
  role: string;
  department: string;
  initials: string;
  color: string;
}

const contactsList: Contact[] = [
  { id: 'doctor-okello', name: 'Dr. Daniel Okello', role: 'Attending Cardiologist', department: 'Cardiology', initials: 'DO', color: colors.primaryContainer },
  { id: 'nurse-namono', name: 'Nurse Brenda Namono', role: 'Triage Nurse', department: 'Outpatient Care', initials: 'BN', color: colors.secondary },
  { id: 'pharmacist-ssewankambo', name: 'Stephen Ssewankambo', role: 'Lead Pharmacist', department: 'Pharmacy', initials: 'SS', color: colors.tertiary },
  { id: 'billing-support', name: 'Billing Support Desk', role: 'Accounts Administrator', department: 'Finance & Billing', initials: 'BS', color: colors.outline },
];

export default function NewChatScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = contactsList.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartChat = (contact: Contact) => {
    Alert.alert(
      'New Conversation',
      `Starting a secure, encrypted chat thread with ${contact.name}.`,
      [{ text: 'Start Chat', onPress: () => router.push(`/messages/${contact.id}` as any) }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="close" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Conversation</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={20} color={colors.onSurfaceVariant} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search provider name, role, dept..."
            placeholderTextColor={colors.outline}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery !== '' && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <MaterialIcons name="close" size={18} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          )}
        </View>

        {/* Security Notice */}
        <View style={styles.securityBanner}>
          <MaterialIcons name="lock" size={18} color={colors.secondary} />
          <Text style={styles.securityText}>
            All chats are end-to-end encrypted and automatically logged in your patient file.
          </Text>
        </View>

        {/* Direct Contacts List */}
        <Text style={styles.sectionHeader}>AUTHORIZED CLINICIANS & DEPARTMENTS</Text>
        <View style={styles.card}>
          {filteredContacts.length === 0 ? (
            <Text style={styles.emptyText}>{"No matches found for \"" + searchQuery + "\""}</Text>
          ) : (
            filteredContacts.map((contact, idx) => (
              <View key={contact.id}>
                <TouchableOpacity style={styles.contactRow} onPress={() => handleStartChat(contact)}>
                  <View style={[styles.avatar, { backgroundColor: contact.color }]}>
                    <Text style={styles.avatarText}>{contact.initials}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.contactName}>{contact.name}</Text>
                    <Text style={styles.contactRole}>{contact.role} • {contact.department}</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={20} color={colors.outline} />
                </TouchableOpacity>
                {idx < filteredContacts.length - 1 && <View style={styles.divider} />}
              </View>
            ))
          )}
        </View>

        {/* Broadcast / Group Support channels */}
        <Text style={styles.sectionHeader}>BROADCAST CHANNELS</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.contactRow}
            onPress={() => Alert.alert('NexaCare Alert Channel', 'This is a read-only broadcast channel for clinic updates.')}
          >
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
              <MaterialIcons name="campaign" size={24} color={colors.white} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactName}>NexaCare Broadcasts</Text>
              <Text style={styles.contactRole}>System announcements & health campaigns</Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color={colors.outline} />
          </TouchableOpacity>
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
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radii.md,
    paddingHorizontal: spacing.md, height: 48, gap: spacing.xs, borderStyle: 'solid', borderWidth: 1, borderColor: colors.outlineVariant,
  },
  searchInput: { flex: 1, ...typography.bodyMd, color: colors.onSurface },
  securityBanner: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: 'rgba(0, 107, 95, 0.05)',
    padding: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: 'rgba(0, 107, 95, 0.1)',
  },
  securityText: { ...typography.bodySm, color: colors.onSurfaceVariant, flex: 1, lineHeight: 18 },
  sectionHeader: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  contactName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  contactRole: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh },
  emptyText: { ...typography.bodyMd, color: colors.onSurfaceVariant, textAlign: 'center', paddingVertical: spacing.lg },
});
