import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../theme';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';

const specialties = [
  { id: '1', name: 'General Medicine', desc: 'Primary care & checkups', icon: 'medical-services', bg: colors.primaryFixed, fg: colors.primary },
  { id: '2', name: 'Pediatrics', desc: 'Care for infants & children', icon: 'child-care', bg: colors.secondaryContainer, fg: colors.onSecondaryContainer },
  { id: '3', name: 'Maternity', desc: 'Pregnancy & childbirth', icon: 'pregnant-woman', bg: colors.tertiaryFixed, fg: colors.onTertiaryFixed },
  { id: '4', name: 'Cardiology', desc: 'Heart health specialists', icon: 'favorite', bg: colors.errorContainer, fg: colors.onErrorContainer },
  { id: '5', name: 'Dental', desc: 'Oral care & surgery', icon: 'sentiment-very-satisfied', bg: colors.surfaceContainerHigh, fg: colors.onSurface },
  { id: '6', name: 'Dermatology', desc: 'Skin, hair & nail care', icon: 'face-retouching-natural', bg: colors.primaryFixedDim, fg: colors.onPrimaryFixedVariant },
  { id: '7', name: 'Mental Health', desc: 'Therapy & psychiatry', icon: 'psychology', bg: colors.tertiaryFixedDim, fg: colors.onTertiaryFixedVariant },
  { id: '8', name: 'Orthopedics', desc: 'Bone & joint specialists', icon: 'accessibility-new', bg: colors.surfaceVariant, fg: colors.onSurfaceVariant },
];

const popularSearches = ['Cardiologist', 'Blood Test', 'Headache', 'Mulago Branch'];

export default function CareScreen() {
  const router = useRouter();
  const { isCompact, isTablet, isDesktop, contentMaxWidth } = useResponsiveLayout();
  const specialtyWidth = isDesktop ? '23%' : isTablet ? '31%' : isCompact ? '100%' : '47%';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.contentShell, { maxWidth: contentMaxWidth }]}>
        <View style={styles.header}>
          <Text style={styles.title}>What kind of care do you need?</Text>
          <Text style={styles.subtitle}>
            Search across our network of specialists, services, and facilities to find the right support for your health journey.
          </Text>
        </View>

        <Pressable 
          style={styles.searchContainer} 
          onPress={() => router.push('/care/search')}
        >
          <MaterialIcons name="search" size={24} color={colors.onSurfaceVariant} style={styles.searchIcon} />
          <Text style={styles.searchInput} numberOfLines={1}>Search Doctor, Specialty, Service, Symptom...</Text>
          <Pressable style={styles.searchButton} onPress={() => router.push('/care/search')}>
            <Text style={styles.searchButtonText}>{isCompact ? 'Find' : 'Find Care'}</Text>
          </Pressable>
        </Pressable>

        <View style={styles.popularSearchesContainer}>
          <Text style={styles.popularLabel}>Popular:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popularScroll}>
            {popularSearches.map((term, index) => (
              <Pressable key={index} style={styles.popularBadge} onPress={() => router.push('/care/search')}>
                <Text style={styles.popularBadgeText}>{term}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Browse Specialties</Text>
        </View>

        <View style={styles.grid}>
          {specialties.map((spec) => (
            <Pressable key={spec.id} style={[styles.card, { width: specialtyWidth }]} onPress={() => router.push('/care/search')}>
              <View style={[styles.iconContainer, { backgroundColor: spec.bg }]}>
                <MaterialIcons name={spec.icon as any} size={28} color={spec.fg} />
              </View>
              <Text style={styles.cardTitle}>{spec.name}</Text>
              <Text style={styles.cardDesc}>{spec.desc}</Text>
            </Pressable>
          ))}
        </View>
        
        <View style={styles.symptomCard}>
          <View style={styles.symptomHeader}>
            <View style={styles.symptomIconBg}>
              <MaterialIcons name="health-and-safety" size={24} color={colors.secondary} />
            </View>
            <View style={styles.symptomTexts}>
              <Text style={styles.symptomTitle}>Not sure what you need?</Text>
              <Text style={styles.symptomDesc}>Use our symptom guidance tool to find the right care.</Text>
            </View>
          </View>
          <Pressable style={styles.symptomButton} onPress={() => router.push('/care/symptoms')}>
            <Text style={styles.symptomButtonText}>Check Symptoms</Text>
            <MaterialIcons name="arrow-forward" size={20} color={colors.onPrimary} />
          </Pressable>
        </View>

        {/* Telemedicine & Services */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Telemedicine & Services</Text>
        </View>
        <View style={styles.servicesGrid}>
          <Pressable style={styles.serviceCard} onPress={() => router.push('/care/waiting-room' as any)}>
            <MaterialIcons name="schedule" size={24} color={colors.secondary} />
            <Text style={styles.serviceLabel}>Waiting Room</Text>
          </Pressable>
          <Pressable style={styles.serviceCard} onPress={() => router.push('/care/video-consultation' as any)}>
            <MaterialIcons name="videocam" size={24} color={colors.primary} />
            <Text style={styles.serviceLabel}>Video Consult</Text>
          </Pressable>
          <Pressable style={styles.serviceCard} onPress={() => router.push('/care/consultation-summary' as any)}>
            <MaterialIcons name="assignment-turned-in" size={24} color={colors.tertiary} />
            <Text style={styles.serviceLabel}>Visit Summary</Text>
          </Pressable>
          <Pressable style={styles.serviceCard} onPress={() => router.push('/care/recovery-plan' as any)}>
            <MaterialIcons name="healing" size={24} color={colors.secondary} />
            <Text style={styles.serviceLabel}>Recovery Plan</Text>
          </Pressable>
          <Pressable style={styles.serviceCard} onPress={() => router.push('/pharmacy/refill-request' as any)}>
            <MaterialIcons name="autorenew" size={24} color={colors.primary} />
            <Text style={styles.serviceLabel}>Refill Request</Text>
          </Pressable>
          <Pressable style={styles.serviceCard} onPress={() => router.push('/care/ambulance-tracker' as any)}>
            <MaterialIcons name="local-shipping" size={24} color={colors.error} />
            <Text style={styles.serviceLabel}>Ambulance</Text>
          </Pressable>
        </View>

        <View style={styles.bottomSpacer} />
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
  scrollContent: {
    padding: spacing.marginMobile,
    alignItems: 'center',
  },
  contentShell: { width: '100%' },
  header: {
    marginBottom: spacing.gutter,
  },
  title: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    marginBottom: 8,
  },
  subtitle: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    padding: 8,
    paddingLeft: 16,
    shadowColor: '#102A43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
    marginBottom: spacing.base,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    ...typography.bodyMd,
    color: colors.outline, // placeholder text color since it's a pressable fake input
  },
  searchButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonText: {
    ...typography.labelMd,
    color: colors.onPrimary,
  },
  popularSearchesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.marginDesktop,
    minWidth: 0,
  },
  popularLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginRight: 8,
  },
  popularScroll: {
    gap: 8,
  },
  popularBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '60',
  },
  popularBadgeText: {
    ...typography.labelSm,
    color: colors.onSurface,
  },
  sectionHeader: {
    marginBottom: spacing.marginMobile,
  },
  sectionTitle: {
    ...typography.headlineMd,
    color: colors.onBackground,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.marginMobile,
    marginBottom: spacing.marginDesktop,
  },
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    shadowColor: '#102A43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 20,
    elevation: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    marginBottom: 4,
    fontSize: 18,
  },
  cardDesc: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  symptomCard: {
    backgroundColor: colors.secondaryContainer + '30',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.secondaryContainer,
  },
  symptomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  symptomIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceContainerLowest,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  symptomTexts: {
    flex: 1,
  },
  symptomTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  symptomDesc: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  symptomButton: {
    backgroundColor: colors.primary,
    height: 48,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  symptomButtonText: {
    ...typography.labelMd,
    color: colors.onPrimary,
  },
  bottomSpacer: {
    height: 80, // Space for bottom nav
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: spacing.gutter,
  },
  serviceCard: {
    width: '31%',
    height: 80,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    shadowColor: '#102A43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 1,
  },
  serviceLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontWeight: '700',
    textAlign: 'center',
  },
});
