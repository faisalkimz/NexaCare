import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface TimelineEvent {
  id: string;
  date: string;
  type: 'visit' | 'result' | 'medicine' | 'vaccination';
  title: string;
  subtitle: string;
  status: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  iconBg: string;
  iconFg: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    id: '1',
    date: 'Jul 21, 2026',
    type: 'visit',
    title: 'Cardiology Tele-Consultation',
    subtitle: 'Dr. Daniel Okello • Cardiology Wing',
    status: 'Completed',
    icon: 'medical-services',
    iconBg: 'rgba(0, 107, 95, 0.15)',
    iconFg: colors.secondary,
  },
  {
    id: '2',
    date: 'Jul 15, 2026',
    type: 'result',
    title: 'Full Blood Count & Lipid Panel',
    subtitle: 'NexaCare Central Diagnostic Lab',
    status: 'Released',
    icon: 'science',
    iconBg: 'rgba(78, 101, 129, 0.15)',
    iconFg: colors.tertiary,
  },
  {
    id: '3',
    date: 'Jul 01, 2026',
    type: 'medicine',
    title: 'Amlodipine 5mg Refill',
    subtitle: 'NexaCare Main Pharmacy • 90-day supply',
    status: 'Dispensed',
    icon: 'medication',
    iconBg: 'rgba(23, 92, 211, 0.15)',
    iconFg: colors.primary,
  },
  {
    id: '4',
    date: 'May 14, 2026',
    type: 'vaccination',
    title: 'Annual Influenza Vaccine',
    subtitle: 'Kampala Central Clinic Branch',
    status: 'Administered',
    icon: 'healing',
    iconBg: colors.surfaceContainerHigh,
    iconFg: colors.onSurfaceVariant,
  },
  {
    id: '5',
    date: 'Feb 10, 2026',
    type: 'result',
    title: 'Chest X-Ray Digital Film',
    subtitle: 'Radiology Dept • Normal Heart Size',
    status: 'Reviewed',
    icon: 'portrait',
    iconBg: 'rgba(78, 101, 129, 0.15)',
    iconFg: colors.tertiary,
  },
];

const categories = ['All', 'Visits', 'Results', 'Medicines', 'Vaccinations'];

export default function MedicalTimelineScreen() {
  const router = useRouter();
  const [selectedCat, setSelectedCat] = useState('All');

  const filteredEvents = timelineEvents.filter((evt) => {
    if (selectedCat === 'All') return true;
    if (selectedCat === 'Visits') return evt.type === 'visit';
    if (selectedCat === 'Results') return evt.type === 'result';
    if (selectedCat === 'Medicines') return evt.type === 'medicine';
    if (selectedCat === 'Vaccinations') return evt.type === 'vaccination';
    return true;
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medical Timeline</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Patient Header */}
        <View style={styles.patientBlock}>
          <Text style={styles.patientName}>Amina Nansubuga</Text>
          <Text style={styles.patientSub}>Complete Lifetime Medical Record</Text>
        </View>

        {/* Category Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesRow}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.catPill, selectedCat === cat && styles.catPillActive]}
              onPress={() => setSelectedCat(cat)}
            >
              <Text style={[styles.catText, selectedCat === cat && styles.catTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Vertical Timeline */}
        <View style={styles.timelineContainer}>
          {/* Vertical connecting line */}
          <View style={styles.timelineLine} />

          {filteredEvents.map((evt) => (
            <View key={evt.id} style={styles.eventRow}>
              <View style={[styles.eventDot, { backgroundColor: evt.iconBg }]}>
                <MaterialIcons name={evt.icon} size={20} color={evt.iconFg} />
              </View>

              <View style={styles.eventCard}>
                <View style={styles.eventCardHeader}>
                  <Text style={styles.eventDate}>{evt.date}</Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{evt.status}</Text>
                  </View>
                </View>
                <Text style={styles.eventTitle}>{evt.title}</Text>
                <Text style={styles.eventSub}>{evt.subtitle}</Text>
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
  patientBlock: { marginBottom: spacing.xs },
  patientName: { ...typography.headlineLgMobile, color: colors.onSurface },
  patientSub: { ...typography.bodyMd, color: colors.onSurfaceVariant, marginTop: 2 },
  categoriesRow: { gap: spacing.xs, paddingVertical: spacing.xs },
  catPill: {
    height: 38, paddingHorizontal: spacing.md, borderRadius: radii.full, backgroundColor: colors.white,
    borderWidth: 1, borderColor: colors.outlineVariant, justifyContent: 'center', alignItems: 'center',
  },
  catPillActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  catText: { ...typography.labelMd, color: colors.onSurfaceVariant },
  catTextActive: { color: colors.white, fontWeight: '700' },
  timelineContainer: { position: 'relative', marginTop: spacing.md, gap: spacing.lg },
  timelineLine: {
    position: 'absolute', left: 20, top: 12, bottom: 12, width: 2, backgroundColor: colors.surfaceContainerHigh,
  },
  eventRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  eventDot: {
    width: 42, height: 42, borderRadius: 21, justifyContent: 'center', alignItems: 'center', zIndex: 1,
  },
  eventCard: {
    flex: 1, backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md,
    borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm,
  },
  eventCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  eventDate: { ...typography.labelSm, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 0.5 },
  statusBadge: { backgroundColor: 'rgba(23, 92, 211, 0.08)', paddingHorizontal: spacing.xs, paddingVertical: 1, borderRadius: radii.xs },
  statusText: { ...typography.labelSm, color: colors.primary, fontWeight: '700' },
  eventTitle: { ...typography.labelLg, color: colors.onSurface, fontWeight: '700' },
  eventSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
});
