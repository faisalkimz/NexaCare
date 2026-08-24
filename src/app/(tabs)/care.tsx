import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { typography, spacing } from '../../theme';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';
import { useAppTheme } from '../../hooks/useAppTheme';

const SPECIALTIES_RAW = [
  { id: '1', name: 'General Medicine', desc: 'Primary care & checkups', icon: 'medical-services' },
  { id: '2', name: 'Pediatrics', desc: 'Care for infants & children', icon: 'child-care' },
  { id: '3', name: 'Maternity', desc: 'Pregnancy & childbirth', icon: 'pregnant-woman' },
  { id: '4', name: 'Cardiology', desc: 'Heart health specialists', icon: 'favorite' },
  { id: '5', name: 'Dental', desc: 'Oral care & surgery', icon: 'sentiment-very-satisfied' },
  { id: '6', name: 'Dermatology', desc: 'Skin, hair & nail care', icon: 'face-retouching-natural' },
  { id: '7', name: 'Mental Health', desc: 'Therapy & psychiatry', icon: 'psychology' },
  { id: '8', name: 'Orthopedics', desc: 'Bone & joint specialists', icon: 'accessibility-new' },
];

const popularSearches = ['Cardiologist', 'Blood Test', 'Headache', 'Mulago Branch'];

export default function CareScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();
  const { isCompact, isTablet, isDesktop, contentMaxWidth } = useResponsiveLayout();
  const specialtyWidth = isDesktop ? '23%' : isTablet ? '31%' : isCompact ? '100%' : '47%';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.contentShell, { maxWidth: contentMaxWidth }]}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.onSurface }]}>What kind of care do you need?</Text>
            <Text style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>
              Search across our network of specialists, services, and facilities to find the right support for your health journey.
            </Text>
          </View>

          <Pressable 
            style={[styles.searchContainer, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} 
            onPress={() => router.push('/care/search')}
          >
            <MaterialIcons name="search" size={24} color={colors.onSurfaceVariant} style={styles.searchIcon} />
            <Text style={[styles.searchInput, { color: colors.outline }]} numberOfLines={1}>Search Doctor, Specialty, Service, Symptom...</Text>
            <Pressable style={[styles.searchButton, { backgroundColor: colors.primaryContainer }]} onPress={() => router.push('/care/search')}>
              <Text style={[styles.searchButtonText, { color: colors.white }]}>{isCompact ? 'Find' : 'Find Care'}</Text>
            </Pressable>
          </Pressable>

          <View style={styles.popularSearchesContainer}>
            <Text style={[styles.popularLabel, { color: colors.onSurfaceVariant }]}>Popular:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popularScroll}>
              {popularSearches.map((term, index) => (
                <Pressable key={index} style={[styles.popularBadge, { borderColor: colors.outlineVariant }]} onPress={() => router.push('/care/search')}>
                  <Text style={[styles.popularBadgeText, { color: colors.onSurface }]}>{term}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Browse Specialties</Text>
          </View>

          <View style={styles.grid}>
            {SPECIALTIES_RAW.map((spec) => (
              <Pressable
                key={spec.id}
                style={[
                  styles.card,
                  { width: specialtyWidth, backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant },
                ]}
                onPress={() => router.push('/care/search')}
              >
                <View style={[styles.iconContainer, { backgroundColor: colors.primaryFixed }]}>
                  <MaterialIcons name={spec.icon as any} size={28} color={colors.primaryContainer} />
                </View>
                <Text style={[styles.cardTitle, { color: colors.onSurface }]}>{spec.name}</Text>
                <Text style={[styles.cardDesc, { color: colors.onSurfaceVariant }]}>{spec.desc}</Text>
              </Pressable>
            ))}
          </View>
          
          <View style={[styles.symptomCard, { backgroundColor: colors.secondaryContainer + '30', borderColor: colors.secondaryContainer }]}>
            <View style={styles.symptomHeader}>
              <View style={[styles.symptomIconBg, { backgroundColor: colors.surfaceContainerLowest }]}>
                <MaterialIcons name="health-and-safety" size={24} color={colors.secondary} />
              </View>
              <View style={styles.symptomTexts}>
                <Text style={[styles.symptomTitle, { color: colors.onSurface }]}>Not sure what you need?</Text>
                <Text style={[styles.symptomDesc, { color: colors.onSurfaceVariant }]}>Use our symptom guidance tool to find the right care.</Text>
              </View>
            </View>
            <Pressable style={[styles.symptomButton, { backgroundColor: colors.primaryContainer }]} onPress={() => router.push('/care/symptoms')}>
              <Text style={[styles.symptomButtonText, { color: colors.white }]}>Check Symptoms</Text>
              <MaterialIcons name="arrow-forward" size={20} color={colors.white} />
            </Pressable>
          </View>

          {/* Telemedicine & Services */}
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Telemedicine & Services</Text>
          </View>
          <View style={styles.servicesGrid}>
            <Pressable style={[styles.serviceCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} onPress={() => router.push('/care/waiting-room' as any)}>
              <MaterialIcons name="schedule" size={24} color={colors.secondary} />
              <Text style={[styles.serviceLabel, { color: colors.onSurfaceVariant }]}>Waiting Room</Text>
            </Pressable>
            <Pressable style={[styles.serviceCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} onPress={() => router.push('/care/video-consultation' as any)}>
              <MaterialIcons name="videocam" size={24} color={colors.primaryContainer} />
              <Text style={[styles.serviceLabel, { color: colors.onSurfaceVariant }]}>Video Consult</Text>
            </Pressable>
            <Pressable style={[styles.serviceCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} onPress={() => router.push('/care/consultation-summary' as any)}>
              <MaterialIcons name="assignment-turned-in" size={24} color={colors.tertiaryContainer} />
              <Text style={[styles.serviceLabel, { color: colors.onSurfaceVariant }]}>Visit Summary</Text>
            </Pressable>
            <Pressable style={[styles.serviceCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} onPress={() => router.push('/care/recovery-plan' as any)}>
              <MaterialIcons name="healing" size={24} color={colors.secondary} />
              <Text style={[styles.serviceLabel, { color: colors.onSurfaceVariant }]}>Recovery Plan</Text>
            </Pressable>
            <Pressable style={[styles.serviceCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} onPress={() => router.push('/pharmacy/refill-request' as any)}>
              <MaterialIcons name="autorenew" size={24} color={colors.primaryContainer} />
              <Text style={[styles.serviceLabel, { color: colors.onSurfaceVariant }]}>Refill Request</Text>
            </Pressable>
            <Pressable style={[styles.serviceCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]} onPress={() => router.push('/care/ambulance-tracker' as any)}>
              <MaterialIcons name="local-shipping" size={24} color={colors.critical} />
              <Text style={[styles.serviceLabel, { color: colors.onSurfaceVariant }]}>Ambulance</Text>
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
    marginBottom: 8,
  },
  subtitle: {
    ...typography.bodyLg,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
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
  },
  searchButton: {
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonText: {
    ...typography.labelMd,
  },
  popularSearchesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.marginDesktop,
    minWidth: 0,
  },
  popularLabel: {
    ...typography.labelSm,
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
  },
  popularBadgeText: {
    ...typography.labelSm,
  },
  sectionHeader: {
    marginBottom: spacing.marginMobile,
  },
  sectionTitle: {
    ...typography.headlineMd,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.marginMobile,
    marginBottom: spacing.marginDesktop,
  },
  card: {
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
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
    marginBottom: 4,
    fontSize: 18,
  },
  cardDesc: {
    ...typography.labelSm,
  },
  symptomCard: {
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    marginBottom: spacing.marginDesktop,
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
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  symptomTexts: {
    flex: 1,
  },
  symptomTitle: {
    ...typography.titleLg,
  },
  symptomDesc: {
    ...typography.bodyMd,
  },
  symptomButton: {
    height: 48,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  symptomButtonText: {
    ...typography.labelMd,
  },
  bottomSpacer: {
    height: 80,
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
    borderRadius: 12,
    borderWidth: 1,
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
    fontWeight: '700',
    textAlign: 'center',
  },
});
