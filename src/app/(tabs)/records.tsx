import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppTheme } from '../../hooks/useAppTheme';
import { typography, spacing, radii, shadows } from '../../theme';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';
import Svg, { Path } from 'react-native-svg';

export default function RecordsScreen() {
  const router = useRouter();
  const { isTablet, isDesktop, dashboardMaxWidth } = useResponsiveLayout();
  const { colors } = useAppTheme();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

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
      iconColor: colors.white,
      badgeText: 'New',
      badgeBg: 'rgba(23, 92, 211, 0.3)',
      badgeColor: colors.primaryContainer,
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
    { title: 'Lab Results', icon: 'science', color: colors.primaryContainer },
    { title: 'Imaging', icon: 'masks', color: colors.secondary },
    { title: 'Immunizations', icon: 'coronavirus', color: colors.tertiaryContainer },
    { title: 'Medications', icon: 'medication', color: colors.warning },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <View style={[styles.avatar, { backgroundColor: colors.primaryContainer }]}>
              <Text style={[styles.avatarText, { color: colors.white }]}>AN</Text>
            </View>
            <Text style={[styles.title, { color: colors.primaryContainer }]}>NexaCare OS</Text>
          </View>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/notifications' as any)}>
            <MaterialIcons name="notifications" size={24} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primaryContainer}
            colors={[colors.primaryContainer]}
          />
        }
      >
        <View style={[styles.contentShell, { maxWidth: dashboardMaxWidth }]}>
          <View style={styles.section}>
            <Text style={[styles.pageTitle, { color: colors.onSurface }]}>Medical Records</Text>
            <Text style={[styles.pageSubtitle, { color: colors.onSurfaceVariant }]}>
              Manage and review your complete health history.
            </Text>
            
            <View style={[styles.securityBanner, { backgroundColor: colors.surfaceContainerLow, borderColor: colors.outlineVariant }]}>
              <MaterialIcons name="lock" size={16} color={colors.primaryContainer} />
              <Text style={[styles.securityText, { color: colors.onSurfaceVariant }]}>
                Your records are end-to-end encrypted and visible only to authorized providers.
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Overview</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.overviewScroll}>
              {overviewCards.map(card => (
                <TouchableOpacity key={card.id} style={[styles.overviewCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} onPress={() => handleCardPress(card.id)} activeOpacity={0.8}>
                  <View style={styles.overviewCardHeader}>
                    <View style={[styles.overviewIcon, { backgroundColor: card.iconBg }]}>
                      <MaterialIcons name={card.icon as any} size={20} color={card.iconColor} />
                    </View>
                    <View style={[styles.badge, { backgroundColor: card.badgeBg }]}>
                      <Text style={[styles.badgeText, { color: card.badgeColor }]}>{card.badgeText}</Text>
                    </View>
                  </View>
                  <View>
                    <Text style={[styles.cardTitle, { color: colors.onSurface }]}>{card.title}</Text>
                    <Text style={[styles.cardSubtitle, { color: colors.onSurfaceVariant }]}>{card.subtitle}</Text>
                    <Text style={[styles.cardDate, { color: colors.outline }]}>{card.date}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Categories</Text>
              <TouchableOpacity onPress={() => router.push('/records/timeline' as any)}>
                <Text style={[styles.viewAllText, { color: colors.primaryContainer }]}>View Timeline</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.categoriesGrid}>
              {categories.map((cat, index) => (
                <TouchableOpacity key={index} style={[styles.categoryCard, { width: categoryWidth, backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} onPress={() => handleCategoryPress(cat.title)} activeOpacity={0.8}>
                  <MaterialIcons name={cat.icon as any} size={28} color={cat.color} style={{ marginBottom: 12 }} />
                  <Text style={[styles.categoryTitle, { color: colors.onSurface }]}>{cat.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Vitals Trends with Smooth SVG Sparkline Curves */}
          <View style={styles.section}>
            <View style={[styles.metricsCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}>
              <TouchableOpacity style={styles.metricsHeader} onPress={() => router.push('/vitals/analytics' as any)}>
                <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Vitals Trends</Text>
                <MaterialIcons name="trending-up" size={24} color={colors.primaryContainer} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.metricRow} onPress={() => router.push('/records/vitals-history' as any)}>
                <View>
                  <Text style={[styles.metricLabel, { color: colors.onSurfaceVariant }]}>Blood Pressure</Text>
                  <Text style={[styles.metricValue, { color: colors.onSurface }]}>
                    118/76 <Text style={[styles.metricUnit, { color: colors.outline }]}>mmHg</Text>
                  </Text>
                </View>
                {/* SVG Curve sparkline */}
                <Svg width="72" height="32" viewBox="0 0 72 32" fill="none">
                  <Path
                    d="M 0 20 Q 18 10 36 22 T 72 8"
                    stroke={colors.primaryContainer}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </Svg>
              </TouchableOpacity>

              <View style={[styles.divider, { backgroundColor: colors.surfaceVariant }]} />

              <TouchableOpacity style={styles.metricRow} onPress={() => router.push('/records/vitals-history' as any)}>
                <View>
                  <Text style={[styles.metricLabel, { color: colors.onSurfaceVariant }]}>Heart Rate</Text>
                  <Text style={[styles.metricValue, { color: colors.onSurface }]}>
                    72 <Text style={[styles.metricUnit, { color: colors.outline }]}>bpm</Text>
                  </Text>
                </View>
                {/* SVG Curve sparkline */}
                <Svg width="72" height="32" viewBox="0 0 72 32" fill="none">
                  <Path
                    d="M 0 16 Q 18 24 36 8 T 72 18"
                    stroke={colors.secondary}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </Svg>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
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
  avatar: { width: 40, height: 40, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.labelSm },
  title: { ...typography.headlineMd },
  iconButton: {
    width: 40, height: 40,
    borderRadius: radii.full,
    alignItems: 'center', justifyContent: 'center',
  },
  scrollContent: { paddingBottom: spacing.gutter, alignItems: 'center' },
  contentShell: { width: '100%' },
  section: { paddingHorizontal: spacing.marginMobile, paddingTop: spacing.gutter },
  pageTitle: { ...typography.displayLg, fontSize: 30, lineHeight: 38 },
  pageSubtitle: { ...typography.bodyMd, marginTop: 4, marginBottom: 16 },
  securityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.xl,
    padding: 12,
    gap: 12,
  },
  securityText: { flex: 1, ...typography.labelSm, fontSize: 13, lineHeight: 18 },
  sectionTitle: { ...typography.titleLg, marginBottom: 12 },
  overviewScroll: { gap: 16, paddingRight: spacing.marginMobile },
  overviewCard: {
    width: 256,
    borderWidth: 1,
    borderRadius: radii.xl,
    padding: 16,
    ...shadows.sm,
  },
  overviewCardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  overviewIcon: { width: 40, height: 40, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: radii.md },
  badgeText: { ...typography.labelSm },
  cardTitle: { ...typography.labelMd, marginBottom: 4 },
  cardSubtitle: { ...typography.labelSm, fontWeight: '400' },
  cardDate: { ...typography.labelSm, marginTop: 8 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 },
  viewAllText: { ...typography.labelMd },
  categoriesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  categoryCard: {
    borderWidth: 1,
    borderRadius: radii.xl,
    padding: 16,
    ...shadows.sm,
  },
  categoryTitle: { ...typography.labelMd },
  metricsCard: {
    borderWidth: 1,
    borderRadius: radii.xl,
    padding: 16,
    ...shadows.sm,
  },
  metricsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  metricRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  metricLabel: { ...typography.labelSm, fontWeight: '400', marginBottom: 4 },
  metricValue: { ...typography.headlineMd },
  metricUnit: { ...typography.labelSm, fontWeight: '400' },
  divider: { height: 1, marginVertical: 8 },
});
