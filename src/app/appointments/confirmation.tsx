import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const { isTablet } = useResponsiveLayout();

  const actions = [
    {
      id: 'calendar',
      title: 'Add to calendar',
      subtitle: 'Sync with your schedule',
      icon: 'event',
      iconBg: colors.primaryContainer,
      iconColor: colors.onPrimaryContainer,
    },
    {
      id: 'directions',
      title: 'Get directions',
      subtitle: 'View map to clinic',
      icon: 'directions',
      iconBg: colors.secondaryContainer,
      iconColor: colors.onSecondaryContainer,
    },
    {
      id: 'prepare',
      title: 'Prepare for visit',
      subtitle: 'Instructions & forms',
      icon: 'checklist',
      iconBg: colors.tertiaryContainer,
      iconColor: colors.onTertiaryContainer,
    },
    {
      id: 'share',
      title: 'Share with caregiver',
      subtitle: 'Send details via SMS/Email',
      icon: 'share',
      iconBg: colors.surfaceContainerHigh,
      iconColor: colors.onSurface,
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
        <View style={styles.banner}>
          <View style={styles.bannerBg1} />
          <View style={styles.bannerBg2} />
          
          <View style={styles.iconContainer}>
            <MaterialIcons name="check-circle" size={48} color={colors.primary} />
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>You are booked, Amina.</Text>
          <Text style={styles.description}>
            Your appointment with Dr. Omondi has been confirmed for Tuesday, Oct 24 at 10:00 AM.
          </Text>

          <View style={styles.actionsGrid}>
            {actions.map((action) => (
              <TouchableOpacity key={action.id} style={[styles.actionCard, isTablet && styles.actionCardWide]}>
                <View style={[styles.actionIcon, { backgroundColor: action.iconBg }]}>
                  <MaterialIcons name={action.icon as any} size={24} color={action.iconColor} />
                </View>
                <View style={styles.actionTextContainer}>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={() => router.replace('/(tabs)')}>
            <Text style={styles.primaryButtonText}>Return Home</Text>
            <MaterialIcons name="arrow-forward" size={18} color={colors.onPrimary} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1 },
  banner: {
    height: 250,
    backgroundColor: 'rgba(23, 92, 211, 0.2)', // primaryContainer with opacity
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bannerBg1: {
    position: 'absolute',
    top: -40, left: -40,
    width: 256, height: 256,
    borderRadius: 128,
    backgroundColor: colors.primaryContainer,
    opacity: 0.3,
  },
  bannerBg2: {
    position: 'absolute',
    bottom: 40, right: 40,
    width: 192, height: 192,
    borderRadius: 96,
    backgroundColor: colors.secondaryContainer,
    opacity: 0.4,
  },
  iconContainer: {
    width: 96, height: 96,
    borderRadius: radii.full,
    backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center',
    ...shadows.sm,
    borderWidth: 1,
    borderColor: 'rgba(195, 198, 214, 0.3)',
  },
  content: {
    flex: 1,
    padding: spacing.gutter,
    alignItems: 'center',
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  title: {
    ...typography.headlineMd,
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: 300,
  },
  actionsGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 32,
  },
  actionCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  actionCardWide: { width: '47%' },
  actionIcon: {
    width: 40, height: 40,
    borderRadius: radii.full,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  actionTextContainer: { flex: 1 },
  actionTitle: { ...typography.labelMd, color: colors.onSurface },
  actionSubtitle: { ...typography.labelSm, color: colors.onSurfaceVariant, marginTop: 2 },
  primaryButton: {
    width: '100%',
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: radii.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...shadows.sm,
  },
  primaryButtonText: { ...typography.labelMd, color: colors.onPrimary },
});
