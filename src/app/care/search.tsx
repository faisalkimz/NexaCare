import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../theme';

// Mock Data for Doctors
const mockDoctors = [
  {
    id: '1',
    name: 'Dr. Samuel Musoke',
    specialty: 'Interventional Cardiology',
    rating: 4.9,
    reviews: 124,
    experience: '15+ Years Exp.',
    location: 'Central Clinic, Kampala (2.4 km)',
    languages: ['English', 'Luganda'],
    isAccepting: true,
    availableSlots: ['Today, 2:00 PM', 'Tomorrow, 9:30 AM'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1F1p-u8JoYse_VKCQTx3DIXDK7ynwQg61vz11iiVVK8GlEi13ea3-WHFQBwj5q31a17k6-J8_FYTt6p-9Ecra1eUvAUb7Pv1K7vCW26p54BR-V9NO_El_PsWv5uyk4mBV3De9oHf0YPN94jJx0Lp0e0fR9Jh4YYEBgtlAx-E-gkGEBi0lDqMDREJvTXu-n7xNSGXHTKqE82X6kN7nD6bzYv9n50juWmBO8XNFxzW-zFZuP2th1FKou1fniA348UQunVKd02Q3x23E'
  },
  {
    id: '2',
    name: 'Dr. Grace Nakafeero',
    specialty: 'Pediatric Cardiology',
    rating: 4.8,
    reviews: 89,
    experience: '8 Years Exp.',
    location: 'Northside Hospital (5.1 km)',
    languages: ['English', 'Swahili'],
    isAccepting: false,
    availableSlots: ['Wed, 10:00 AM', 'Wed, 11:30 AM'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0XcvVZ9ZObZ5XjOo4FY4i0XkrJzceC2OPgr3UQRRie2a1qoVmi15yMxgaHhCBriLwSzfD2yRZhPZPirBbF_-Gu7L6DbHb6LhN-dmr1TGv9-UjtUUye_hmMrxWNAwniB_wEqYITHaB_PSzt14ckNr7wyn4jSbFBEo688v4va9UevNTMsLWSpqB5bYxg8o_V-hvVDRX9lObUgE_2dhWhKaQnAHU7Ls-uJxvm01t6vYtLM99xarEIUE5EngFAgy4mwkBByIicz1cfWIA'
  }
];

export default function SearchDoctorsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = mockDoctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>Find a Doctor</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search Input */}
      <View style={styles.searchContainerWrapper}>
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={24} color={colors.onSurfaceVariant} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Condition, procedure, doctor name..."
            placeholderTextColor={colors.outline}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Pressable 
          style={styles.filterButton}
          onPress={() => setSearchQuery(searchQuery ? '' : 'Cardiology')}
        >
          <MaterialIcons name="tune" size={24} color={colors.primary} />
        </Pressable>
      </View>

      {/* Results */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsText}>Showing <Text style={{fontWeight: '700'}}>{filteredDoctors.length}</Text> cardiologists</Text>
        </View>

        {filteredDoctors.map(doctor => (
          <View key={doctor.id} style={styles.doctorCard}>
            <View style={styles.doctorInfoRow}>
              <View style={styles.doctorImage}>
                <Text style={styles.doctorInitials}>
                  {doctor.name.replace('Dr. ', '').split(' ').map((part) => part[0]).join('').slice(0, 2)}
                </Text>
              </View>
              <View style={styles.doctorDetails}>
                <View style={styles.nameRow}>
                  <Text style={styles.doctorName} numberOfLines={1}>{doctor.name}</Text>
                  <View style={styles.ratingBadge}>
                    <MaterialIcons name="star" size={14} color="#F59E0B" />
                    <Text style={styles.ratingText}>{doctor.rating}</Text>
                  </View>
                </View>
                <Text style={styles.specialtyText}>{doctor.specialty}</Text>
                
                <View style={styles.metaRow}>
                  <MaterialIcons name="medical-services" size={16} color={colors.onSurfaceVariant} />
                  <Text style={styles.metaText}>{doctor.experience}</Text>
                </View>
                <View style={styles.metaRow}>
                  <MaterialIcons name="location-on" size={16} color={colors.onSurfaceVariant} />
                  <Text style={styles.metaText} numberOfLines={1}>{doctor.location}</Text>
                </View>

                <View style={styles.tagsRow}>
                  {doctor.languages.map(lang => (
                    <View key={lang} style={styles.tag}>
                      <Text style={styles.tagText}>{lang}</Text>
                    </View>
                  ))}
                  {doctor.isAccepting && (
                    <View style={[styles.tag, styles.acceptingTag]}>
                      <Text style={styles.acceptingTagText}>Accepting New Patients</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>

            <View style={styles.slotsContainer}>
              <Text style={styles.slotsLabel}>NEXT AVAILABLE</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slotsScroll}>
                {doctor.availableSlots.map(slot => (
                  <Pressable 
                    key={slot} 
                    style={styles.slotButton}
                    onPress={() => router.push('/appointments/book' as any)}
                  >
                    <Text style={styles.slotText}>{slot}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>

            <Pressable 
              style={styles.viewProfileButton}
              onPress={() => router.push(`/care/doctor/${doctor.id}`)}
            >
              <Text style={styles.viewProfileText}>View Profile</Text>
            </Pressable>
          </View>
        ))}

        <Pressable style={styles.loadMoreButton}>
          <Text style={styles.loadMoreText}>Load More Results</Text>
        </Pressable>

        <View style={styles.bottomSpacer} />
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
    paddingHorizontal: spacing.marginMobile,
    paddingVertical: 16,
    backgroundColor: colors.surface,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerLow,
  },
  headerTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
  },
  searchContainerWrapper: {
    flexDirection: 'row',
    paddingHorizontal: spacing.marginMobile,
    marginBottom: spacing.marginMobile,
    gap: 12,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    paddingHorizontal: 16,
    height: 56,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  filterButton: {
    width: 56,
    height: 56,
    backgroundColor: colors.primaryContainer + '20',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.marginMobile,
    paddingBottom: spacing.gutter,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  resultsHeader: {
    marginBottom: spacing.marginMobile,
  },
  resultsText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  doctorCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
  },
  doctorInfoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  doctorImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryFixed,
  },
  doctorInitials: { ...typography.titleLg, color: colors.primary },
  doctorDetails: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  doctorName: {
    ...typography.titleLg,
    color: colors.onSurface,
    flex: 1,
    marginRight: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  ratingText: {
    ...typography.labelSm,
    color: colors.onSurface,
  },
  specialtyText: {
    ...typography.bodyMd,
    color: colors.primary,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  metaText: {
    ...typography.bodyMd,
    fontSize: 14,
    color: colors.onSurfaceVariant,
    flex: 1,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  tag: {
    backgroundColor: colors.surfaceContainer,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  tagText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  acceptingTag: {
    backgroundColor: colors.secondaryFixed + '30',
    borderColor: colors.secondaryFixedDim,
  },
  acceptingTagText: {
    ...typography.labelSm,
    color: colors.onSecondaryFixed,
  },
  slotsContainer: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant + '40',
  },
  slotsLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginBottom: 8,
  },
  slotsScroll: {
    gap: 8,
  },
  slotButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  slotText: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  viewProfileButton: {
    marginTop: 16,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewProfileText: {
    ...typography.labelMd,
    color: colors.primary,
  },
  loadMoreButton: {
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    marginTop: 8,
    marginBottom: 24,
  },
  loadMoreText: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  bottomSpacer: {
    height: 40,
  }
});
