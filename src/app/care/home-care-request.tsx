import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function HomeCareRequestScreen() {
  const router = useRouter();
  const [serviceType, setServiceType] = useState('In-Home Nursing & Wound Care');

  const services = [
    { title: 'In-Home Nursing & Wound Care', desc: 'Post-op dressing changes, IV therapy, and catheter maintenance.', price: '$45 / visit' },
    { title: 'Physical Therapy Session', desc: 'In-home mobility rehab and stroke stroke recovery exercises.', price: '$60 / visit' },
    { title: 'Elderly Daily Living Support', desc: 'Bathing, meal prep, medication administration, and companionship.', price: '$35 / visit' },
    { title: 'Home Phlebotomy & Lab Sample', desc: 'Registered nurse draws blood samples at home.', price: '$25 / visit' },
  ];

  const handleBookVisit = (title: string) => {
    Alert.alert('Home Visit Booked', `Dispatching registered nurse for "${title}". Preferred address: Plot 45 Acacia Ave.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Home Care & Nursing</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <FontAwesome5 name="user-nurse" size={28} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>In-Home Medical Care</Text>
            <Text style={styles.bannerSub}>Licensed registered nurses and physical therapists dispatched to your doorstep.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Select Home Health Service</Text>

        {services.map((s, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.serviceCard, serviceType === s.title && styles.serviceCardActive]}
            onPress={() => setServiceType(s.title)}
          >
            <View style={styles.serviceHeader}>
              <Text style={styles.serviceTitle}>{s.title}</Text>
              <Text style={styles.servicePrice}>{s.price}</Text>
            </View>
            <Text style={styles.serviceDesc}>{s.desc}</Text>

            <TouchableOpacity style={styles.bookBtn} onPress={() => handleBookVisit(s.title)}>
              <MaterialIcons name="event-available" size={18} color={colors.white} />
              <Text style={styles.bookBtnText}>Book Home Nurse Visit</Text>
            </TouchableOpacity>
          </TouchableOpacity>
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
  serviceCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xs,
  },
  serviceCardActive: {
    borderColor: colors.primaryContainer,
    backgroundColor: 'rgba(14, 116, 144, 0.05)',
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  serviceTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.onSurface,
    flex: 1,
  },
  servicePrice: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.primaryContainer,
  },
  serviceDesc: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginVertical: 4,
    lineHeight: 18,
  },
  bookBtn: {
    height: 44,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  bookBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
