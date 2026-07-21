import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../../theme';

// Hardcoded doctor for this specific screen
const doctor = {
  id: '1',
  name: 'Dr. Samuel Musoke',
  specialties: 'General Surgery, Trauma',
  experience: '15+ Years',
  languages: 'English, Luganda, Swahili',
  location: 'NexaCare Main Campus',
  about: 'Dr. Samuel Musoke is a highly esteemed Senior Clinician with over 15 years of dedicated experience in General Surgery and Trauma care. He obtained his MBChB and MMed in Surgery, demonstrating a profound commitment to medical excellence. Known for his calm demeanor and meticulous approach, Dr. Musoke specializes in complex surgical interventions and rapid trauma response. He is a core pillar of the NexaCare surgical team, deeply respected by peers and patients alike for his human-centered approach to critical care in high-pressure environments.',
  image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG7JBeqqcB5FFgZ1P628EALD4lsh34rHSDJEQ0BITeGIPPdzHBQQNXFyoNvhA4yzKIxiiTE8OYn7mlUUlOPvizwei9e6lBrCZcwmaPsYH37cjvOIGC1iZhNgwUN4B92LcmdtmgHwrsJ5h-LG-4yEEie2OoGrqmVSy9DoUHBCGV5Img25oEg1qmroQPj8tticRZltKo8Sqi5P6H2BrMyQiaX83RZcCW-r0gYS4oLr8asjz9XEYNhfFL8O_6XhMtrJYtIGa3bY7k-Egl'
};

export default function DoctorProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => router.back()} style={styles.iconButton}>
            <MaterialIcons name="arrow-back" size={24} color={colors.onSurfaceVariant} />
          </Pressable>
          <Text style={styles.headerTitle}>Doctor Profile</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarInitials}>AN</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Profile Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroImageContainer}>
            <Text style={styles.heroInitials}>SM</Text>
          </View>
          
          <Text style={styles.doctorName}>{doctor.name}</Text>
          
          <View style={styles.tagsContainer}>
            <View style={styles.tagItem}>
              <MaterialIcons name="school" size={16} color={colors.onSurfaceVariant} />
              <Text style={styles.tagText}>MBChB, MMed Surgery</Text>
            </View>
            <View style={styles.dotSeparator} />
            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>Senior Clinician</Text>
            </View>
          </View>

          {/* Quick Info Grid */}
          <View style={styles.quickInfoGrid}>
            <View style={styles.infoRow}>
              <View style={styles.infoIconBg}>
                <MaterialIcons name="medical-services" size={20} color={colors.primary} />
              </View>
              <View style={styles.infoTexts}>
                <Text style={styles.infoLabel}>SPECIALTIES</Text>
                <Text style={styles.infoValue}>{doctor.specialties}</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoIconBg}>
                <MaterialIcons name="work-history" size={20} color={colors.primary} />
              </View>
              <View style={styles.infoTexts}>
                <Text style={styles.infoLabel}>EXPERIENCE</Text>
                <Text style={styles.infoValue}>{doctor.experience}</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoIconBg}>
                <MaterialIcons name="language" size={20} color={colors.primary} />
              </View>
              <View style={styles.infoTexts}>
                <Text style={styles.infoLabel}>LANGUAGES</Text>
                <Text style={styles.infoValue}>{doctor.languages}</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoIconBg}>
                <MaterialIcons name="location-on" size={20} color={colors.primary} />
              </View>
              <View style={styles.infoTexts}>
                <Text style={styles.infoLabel}>PRIMARY LOCATION</Text>
                <Text style={styles.infoValue}>{doctor.location}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="info" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>About Dr. Musoke</Text>
          </View>
          <Text style={styles.aboutText}>{doctor.about}</Text>
        </View>

        {/* Consultation Types */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="event-available" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Consultation & Availability</Text>
          </View>

          <View style={styles.consultTypeCard}>
            <View style={styles.consultIconBg}>
              <MaterialIcons name="local-hospital" size={24} color={colors.onPrimaryContainer} />
            </View>
            <View style={styles.consultTexts}>
              <Text style={styles.consultTitle}>In-Person Visit</Text>
              <Text style={styles.consultDesc}>NexaCare Main Campus • Surgical Wing B</Text>
            </View>
            <View style={styles.nextAvailableBadge}>
              <Text style={styles.nextAvailableText}>Next: Tomorrow</Text>
            </View>
          </View>

          <View style={[styles.consultTypeCard, { opacity: 0.7 }]}>
            <View style={[styles.consultIconBg, { backgroundColor: colors.surfaceVariant }]}>
              <MaterialIcons name="videocam" size={24} color={colors.onSurfaceVariant} />
            </View>
            <View style={styles.consultTexts}>
              <Text style={styles.consultTitle}>Tele-Consultation</Text>
              <Text style={styles.consultDesc}>Video or Audio • Follow-ups Only</Text>
            </View>
            <View style={[styles.nextAvailableBadge, { backgroundColor: colors.surfaceVariant + '80' }]}>
              <Text style={[styles.nextAvailableText, { color: colors.onSurfaceVariant }]}>Fully Booked</Text>
            </View>
          </View>
        </View>

        {/* Preparation */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="checklist" size={24} color={colors.secondary} />
            <Text style={styles.sectionTitle}>Preparation</Text>
          </View>
          <View style={styles.prepItem}>
            <MaterialIcons name="check-circle" size={20} color={colors.primary} style={{ marginTop: 2 }} />
            <Text style={styles.prepText}>Bring all previous medical records and imaging (X-Rays, MRIs).</Text>
          </View>
          <View style={styles.prepItem}>
            <MaterialIcons name="check-circle" size={20} color={colors.primary} style={{ marginTop: 2 }} />
            <Text style={styles.prepText}>Fasting may be required for specific diagnostic tests. Confirm upon booking.</Text>
          </View>
          <View style={styles.prepItem}>
            <MaterialIcons name="check-circle" size={20} color={colors.primary} style={{ marginTop: 2 }} />
            <Text style={styles.prepText}>Arrive 15 minutes early to complete any necessary triage paperwork.</Text>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Floating Action Bar */}
      <View style={styles.bottomActionBar}>
        <Pressable style={styles.bookButton} onPress={() => router.push('/appointments')}>
          <MaterialIcons name="calendar-month" size={20} color={colors.onPrimary} />
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </Pressable>
      </View>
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
    paddingHorizontal: spacing.marginMobile,
    height: 64,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant + '30',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.headlineMd,
    color: colors.primary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  avatarInitials: { ...typography.labelSm, color: colors.white },
  scrollContent: {
    padding: spacing.marginMobile,
    paddingBottom: 100, // Make room for floating action bar
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  heroCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    marginBottom: 16,
    shadowColor: '#102A43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  heroImageContainer: {
    width: 120,
    height: 120,
    borderRadius: 16,
    borderWidth: 4,
    borderColor: colors.surfaceContainerLowest,
    overflow: 'hidden',
    marginBottom: 16,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryFixed,
  },
  heroInitials: { ...typography.displayLg, color: colors.primary },
  doctorName: {
    ...typography.displayLg,
    fontSize: 32,
    lineHeight: 40,
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  tagItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  tagText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  dotSeparator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.outlineVariant,
  },
  roleBadge: {
    backgroundColor: colors.secondary + '10',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  roleBadgeText: {
    ...typography.labelMd,
    color: colors.secondary,
  },
  quickInfoGrid: {
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant + '40',
    paddingTop: 24,
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoTexts: {
    flex: 1,
  },
  infoLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginBottom: 2,
  },
  infoValue: {
    ...typography.bodyMd,
    fontWeight: '500',
    color: colors.onSurface,
  },
  sectionCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    marginBottom: 16,
    shadowColor: '#102A43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  aboutText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    lineHeight: 24,
  },
  consultTypeCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  consultIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  consultTexts: {
    flex: 1,
  },
  consultTitle: {
    ...typography.titleLg,
    fontSize: 18,
    color: colors.onSurface,
  },
  consultDesc: {
    ...typography.bodyMd,
    fontSize: 14,
    color: colors.onSurfaceVariant,
  },
  nextAvailableBadge: {
    backgroundColor: colors.primary + '10',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  nextAvailableText: {
    ...typography.labelMd,
    color: colors.primary,
  },
  prepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  prepText: {
    flex: 1,
    ...typography.bodyMd,
    fontSize: 14,
    color: colors.onSurfaceVariant,
  },
  bottomSpacer: {
    height: 20,
  },
  bottomActionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surfaceContainerLowest,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant + '40',
    padding: 12,
  },
  bookButton: {
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  bookButtonText: {
    ...typography.labelMd,
    fontWeight: '700',
    color: colors.onPrimary,
  }
});
