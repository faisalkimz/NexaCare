import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface PharmacyStore {
  id: string;
  name: string;
  address: string;
  distance: string;
  hours: string;
  phone: string;
  isOpen: boolean;
}

const pharmacies: PharmacyStore[] = [
  { id: '1', name: 'NexaCare Main Campus Pharmacy', address: 'Plot 42, Yusuf Lule Road, Kampala', distance: '0.8 km', hours: 'Open 24/7', phone: '+256 800 100 200', isOpen: true },
  { id: '2', name: 'Kololo Express Pharmacy', address: 'Acacia Mall, Ground Floor, Kololo', distance: '1.4 km', hours: '08:00 AM – 10:00 PM', phone: '+256 770 112233', isOpen: true },
  { id: '3', name: 'Nakasero Specialist Pharmacy', address: 'Plot 15, Akii Bua Road, Nakasero', distance: '2.1 km', hours: '08:00 AM – 08:00 PM', phone: '+256 770 445566', isOpen: true },
  { id: '4', name: 'Bugolobi Care Pharmacy', address: 'Village Mall, Bugolobi', distance: '4.5 km', hours: 'Closed (Opens 08:00 AM)', phone: '+256 770 778899', isOpen: false },
];

export default function PharmacyLocatorScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const filtered = pharmacies.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.address.toLowerCase().includes(search.toLowerCase())
  );

  const handleCall = (phone: string, name: string) => {
    Linking.openURL(`tel:${phone}`).catch(() => {
      Alert.alert('Calling Pharmacy', `Calling ${name} at ${phone}`);
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pharmacy Locator</Text>
        <TouchableOpacity onPress={() => router.push('/pharmacy/cart' as any)} style={styles.backBtn}>
          <MaterialIcons name="shopping-cart" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={20} color={colors.onSurfaceVariant} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by neighborhood or pharmacy..."
            placeholderTextColor={colors.outline}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Stores List */}
        <Text style={styles.sectionTitle}>NEARBY AFFILIATED PHARMACIES</Text>
        <View style={styles.cardList}>
          {filtered.map((store) => (
            <View key={store.id} style={styles.storeCard}>
              <View style={styles.storeHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.storeName}>{store.name}</Text>
                  <Text style={styles.storeAddress}>{store.address}</Text>
                </View>
                <View style={[styles.openPill, store.isOpen ? styles.openBg : styles.closedBg]}>
                  <Text style={[styles.openText, store.isOpen ? styles.openTxt : styles.closedTxt]}>
                    {store.isOpen ? 'Open Now' : 'Closed'}
                  </Text>
                </View>
              </View>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <MaterialIcons name="near-me" size={16} color={colors.primary} />
                  <Text style={styles.metaText}>{store.distance}</Text>
                </View>
                <View style={styles.metaItem}>
                  <MaterialIcons name="schedule" size={16} color={colors.onSurfaceVariant} />
                  <Text style={styles.metaText}>{store.hours}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.actionBtn} onPress={() => handleCall(store.phone, store.name)}>
                  <MaterialIcons name="call" size={18} color={colors.primary} />
                  <Text style={styles.actionBtnText}>Call Store</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionBtn, styles.actionBtnPrimary]}
                  onPress={() => router.push('/pharmacy/refill-request' as any)}
                >
                  <MaterialIcons name="local-pharmacy" size={18} color={colors.white} />
                  <Text style={[styles.actionBtnText, { color: colors.white }]}>Order Pickup</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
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
    paddingHorizontal: spacing.md, height: 48, gap: spacing.xs, borderWidth: 1, borderColor: colors.outlineVariant,
  },
  searchInput: { flex: 1, ...typography.bodyMd, color: colors.onSurface },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  cardList: { gap: spacing.md },
  storeCard: {
    backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg,
    borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  storeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  storeName: { ...typography.titleLg, color: colors.onSurface, fontSize: 16 },
  storeAddress: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  openPill: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.full },
  openBg: { backgroundColor: 'rgba(0, 107, 95, 0.08)' },
  closedBg: { backgroundColor: 'rgba(186, 26, 26, 0.08)' },
  openText: { ...typography.labelSm, fontWeight: '700' },
  openTxt: { color: colors.secondary },
  closedTxt: { color: colors.error },
  metaRow: { flexDirection: 'row', gap: spacing.lg, marginTop: spacing.md },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
  metaText: { ...typography.labelSm, color: colors.onSurfaceVariant },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.md },
  actionRow: { flexDirection: 'row', gap: spacing.md },
  actionBtn: {
    flex: 1, height: 40, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primary,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, backgroundColor: colors.white,
  },
  actionBtnPrimary: { backgroundColor: colors.primary, borderColor: colors.primary },
  actionBtnText: { ...typography.labelSm, color: colors.primary, fontWeight: '700' },
});
