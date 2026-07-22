import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function TherapistBookingScreen() {
  const router = useRouter();

  const [therapists] = useState([
    {
      id: '1',
      name: 'Dr. Evelyn Nankya, PhD',
      title: 'Clinical Psychologist & CBT Specialist',
      rating: '4.9 ★ (120 Reviews)',
      availability: 'Today • 3:30 PM',
      fee: '$60 / 50-min Session',
      initials: 'EN',
    },
    {
      id: '2',
      name: 'Dr. Joel Musoke, MD',
      title: 'Consultant Psychiatrist & Behavioral Therapist',
      rating: '4.8 ★ (95 Reviews)',
      availability: 'Tomorrow • 11:00 AM',
      fee: '$75 / 50-min Session',
      initials: 'JM',
    },
  ]);

  const handleBookSession = (name: string) => {
    Alert.alert('Therapy Session Reserved', `Booked tele-therapy session with ${name}. Notification & calendar invite sent.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Licensed Therapists</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <FontAwesome5 name="user-friends" size={28} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>Confidential Counseling</Text>
            <Text style={styles.bannerSub}>1-on-1 private video tele-therapy sessions with certified psychologists and psychiatrists.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Available Practitioners</Text>

        {therapists.map((t) => (
          <View key={t.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{t.initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.docName}>{t.name}</Text>
                <Text style={styles.docTitle}>{t.title}</Text>
                <Text style={styles.ratingText}>{t.rating}</Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <View style={styles.metaCol}>
                <Text style={styles.metaLabel}>Next Slot</Text>
                <Text style={styles.metaVal}>{t.availability}</Text>
              </View>
              <View style={styles.metaCol}>
                <Text style={styles.metaLabel}>Consultation Fee</Text>
                <Text style={styles.metaVal}>{t.fee}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.bookBtn} onPress={() => handleBookSession(t.name)}>
              <Ionicons name="videocam" size={18} color={colors.white} />
              <Text style={styles.bookBtnText}>Book Video Session</Text>
            </TouchableOpacity>
          </View>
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
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(14, 116, 144, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.primaryContainer,
  },
  docName: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  docTitle: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginVertical: 1,
  },
  ratingText: {
    ...typography.labelSm,
    color: '#F59E0B',
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainer,
    borderRadius: radii.sm,
    padding: spacing.md,
  },
  metaCol: {
    gap: 2,
  },
  metaLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  metaVal: {
    ...typography.bodySm,
    fontWeight: '700',
    color: colors.onSurface,
  },
  bookBtn: {
    height: 44,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  bookBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
