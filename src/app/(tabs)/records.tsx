import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';

export default function RecordsScreen() {
  const router = useRouter();
  const { isTablet, isDesktop, dashboardMaxWidth } = useResponsiveLayout();

  const handleCardPress = (id: string) => {
    if (id === 'lab') router.push('/records/lab-results' as any);
    if (id === 'rx') router.push('/medications' as any);
    if (id === 'vax') router.push('/records/vaccination' as any);
  };

  const handleCategoryPress = (title: string) => {
    if (title === 'Lab Results') router.push('/records/lab-results' as any);
    if (title === 'Imaging') router.push('/records/imaging' as any);
    if (title === 'Immunizations') router.push('/records/vaccination' as any);
    if (title === 'Medications') router.push('/medications' as any);
  };
  const categoryWidth = isDesktop ? '23%' : isTablet ? '31%' : '48%';
  const overviewCards = [
    {
      id: 'lab',
      title: 'Recent Lab Results',
      subtitle: 'Comprehensive Metabolic Panel (CMP)',
      date: 'Oct 24, 2023',
      icon: 'science',
      iconBg: colors.primaryContainer,
      iconColor: colors.onPrimaryContainer,
      badgeText: 'New',
      badgeBg: 'rgba(23, 92, 211, 0.3)',
      badgeColor: colors.primary,
    },
    {
      id: 'rx',
      title: 'Active Prescriptions',
      subtitle: 'Lisinopril 10mg - Daily',
      date: 'Refill due Nov 15',
      icon: 'medication',
      iconBg: colors.secondaryContainer,
      iconColor: colors.onSecondaryContainer,
      badgeText: 'Active',
      badgeBg: colors.surfaceContainerHigh,
      badgeColor: colors.onSurfaceVariant,
    },
    {
      id: 'vax',
      title: 'Upcoming Vaccines',
      subtitle: 'Influenza (Flu) Shot',
      date: 'Schedule by Nov 30',
      icon: 'vaccines',
      iconBg: colors.tertiaryFixed,
      iconColor: colors.onTertiaryFixed,
      badgeText: 'Due',
      badgeBg: colors.errorContainer,
      badgeColor: colors.onErrorContainer,
    },
  ];

  const categories = [
    { title: 'Lab Results', icon: 'science', color: colors.primary },
    { title: 'Imaging', icon: 'masks', color: colors.secondary }, // closest to radiology icon
    { title: 'Immunizations', icon: 'coronavirus', color: colors.tertiaryContainer },
    { title: 'Medications', icon: 'medication', color: colors.primaryContainer },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AN</Text>
            </View>
            <Text style={styles.title}>NexaCare OS</Text>
          </View>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/notifications' as any)}>
            <MaterialIcons name="notifications" size={24} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.contentShell, { maxWidth: dashboardMaxWidth }]}>
        <View style={styles.section}>
          <Text style={styles.pageTitle}>Medical Records</Text>
          <Text style={styles.pageSubtitle}>Manage and review your complete health history.</Text>
          
          <View style={styles.securityBanner}>
            <MaterialIcons name="lock" size={16} color={colors.primary} />
            <Text style={styles.securityText}>Your records are end-to-end encrypted and visible only to authorized providers.</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.overviewScroll}>
            {overviewCards.map(card => (
              <TouchableOpacity key={card.id} style={styles.overviewCard} onPress={() => handleCardPress(card.id)} activeOpacity={0.8}>
                <View style={styles.overviewCardHeader}>
                  <View style={[styles.overviewIcon, { backgroundColor: card.iconBg }]}>
                    <MaterialIcons name={card.icon as any} size={20} color={card.iconColor} />
                  </View>
                  <View style={[styles.badge, { backgroundColor: card.badgeBg }]}>
                    <Text style={[styles.badgeText, { color: card.badgeColor }]}>{card.badgeText}</Text>
                  </View>
                </View>
                <View>
                  <Text style={styles.cardTitle}>{card.title}</Text>
                  <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
                  <Text style={styles.cardDate}>{card.date}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.categoriesGrid}>
            {categories.map((cat, index) => (
              <TouchableOpacity key={index} style={[styles.categoryCard, { width: categoryWidth }]} onPress={() => handleCategoryPress(cat.title)} activeOpacity={0.8}>
                <MaterialIcons name={cat.icon as any} size={28} color={cat.color} style={{ marginBottom: 12 }} />
                <Text style={styles.categoryTitle}>{cat.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.metricsCard}>
            <View style={styles.metricsHeader}>
              <Text style={styles.sectionTitle}>Vitals Trends</Text>
              <MaterialIcons name="trending-up" size={24} color={colors.onSurfaceVariant} />
            </View>

            <TouchableOpacity style={styles.metricRow}>
              <View>
                <Text style={styles.metricLabel}>Blood Pressure</Text>
                <Text style={styles.metricValue}>118/76 <Text style={styles.metricUnit}>mmHg</Text></Text>
              </View>
              <View style={styles.sparkline}>
                <View style={[styles.bar, { height: 16 }]} />
                <View style={[styles.bar, { height: 20 }]} />
                <View style={[styles.bar, { height: 12 }]} />
                <View style={[styles.bar, { height: 24 }]} />
                <View style={[styles.bar, { height: 16, backgroundColor: colors.primary }]} />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.metricRow}>
              <View>
                <Text style={styles.metricLabel}>Heart Rate</Text>
                <Text style={styles.metricValue}>72 <Text style={styles.metricUnit}>bpm</Text></Text>
              </View>
              <View style={styles.sparkline}>
                <View style={[styles.bar, { height: 20 }]} />
                <View style={[styles.bar, { height: 16 }]} />
                <View style={[styles.bar, { height: 24 }]} />
                <View style={[styles.bar, { height: 20 }]} />
                <View style={[styles.bar, { height: 20, backgroundColor: colors.secondary }]} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Spacer for bottom tab bar */}
        <View style={{ height: 100 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.surface,
  },
  headerContent: {
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.marginMobile,
    paddingVertical: 12,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  avatarText: { ...typography.labelSm, color: colors.white },
  title: { ...typography.headlineMd, color: colors.primary },
  iconButton: {
    width: 40, height: 40,
    borderRadius: radii.full,
    alignItems: 'center', justifyContent: 'center',
  },
  scrollContent: { paddingBottom: spacing.gutter, alignItems: 'center' },
  contentShell: { width: '100%' },
  section: { paddingHorizontal: spacing.marginMobile, paddingTop: spacing.gutter },
  pageTitle: { ...typography.displayLg, fontSize: 30, lineHeight: 38, color: colors.onSurface },
  pageSubtitle: { ...typography.bodyMd, color: colors.onSurfaceVariant, marginTop: 4, marginBottom: 16 },
  securityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1, borderColor: colors.outlineVariant,
    borderRadius: radii.xl,
    padding: 12,
    gap: 12,
  },
  securityText: { flex: 1, ...typography.labelSm, color: colors.onSurfaceVariant, fontSize: 13, lineHeight: 18 },
  sectionTitle: { ...typography.titleLg, color: colors.onSurface, marginBottom: 12 },
  overviewScroll: { gap: 16, paddingRight: spacing.marginMobile },
  overviewCard: {
    width: 256,
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1, borderColor: colors.outlineVariant,
    borderRadius: radii.xl,
    padding: 16,
    ...shadows.sm,
  },
  overviewCardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  overviewIcon: { width: 40, height: 40, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: radii.md },
  badgeText: { ...typography.labelSm },
  cardTitle: { ...typography.labelMd, color: colors.onSurface, marginBottom: 4 },
  cardSubtitle: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '400' },
  cardDate: { ...typography.labelSm, color: colors.outline, marginTop: 8 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 },
  viewAllText: { ...typography.labelMd, color: colors.primary },
  categoriesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  categoryCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1, borderColor: colors.surfaceVariant,
    borderRadius: radii.xl,
    padding: 16,
    ...shadows.sm,
  },
  categoryTitle: { ...typography.labelMd, color: colors.onSurface },
  metricsCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1, borderColor: colors.outlineVariant,
    borderRadius: radii.xl,
    padding: 16,
    ...shadows.sm,
  },
  metricsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  metricRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  metricLabel: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '400', marginBottom: 4 },
  metricValue: { ...typography.headlineMd, color: colors.onSurface },
  metricUnit: { ...typography.labelSm, color: colors.outline, fontWeight: '400' },
  sparkline: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 32 },
  bar: { width: 6, backgroundColor: colors.outlineVariant, borderRadius: 2 },
  divider: { height: 1, backgroundColor: colors.surfaceVariant, marginVertical: 8 },
});
