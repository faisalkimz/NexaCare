import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function CallFeedbackScreen() {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('Dr. Okello was extremely thorough and helpful!');

  const handleSubmit = () => {
    Alert.alert('Feedback Submitted', 'Thank you for rating your consultation! Your session notes have been archived into your medical records.', [
      { text: 'Done', onPress: () => router.push('/(tabs)' as any) },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>Consultation Completed</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)' as any)} style={styles.skipBtn}>
          <Text style={styles.skipBtnText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.successIconBox}>
          <MaterialIcons name="check-circle" size={60} color={colors.success} />
          <Text style={styles.completedTitle}>Session Finished</Text>
          <Text style={styles.completedSub}>24 min consultation with Dr. Daniel Okello</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Rate your consultation experience</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setRating(star)}>
                <Ionicons
                  name={star <= rating ? 'star' : 'star-outline'}
                  size={36}
                  color={star <= rating ? '#F59E0B' : colors.outline}
                />
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.inputLabel, { marginTop: spacing.lg }]}>Additional Comments</Text>
          <TextInput
            style={styles.textInput}
            multiline
            numberOfLines={4}
            value={feedback}
            onChangeText={setFeedback}
            placeholder="Share feedback on audio quality, doctor clarity..."
          />
        </View>

        {/* Action Shortcuts */}
        <View style={styles.actionCard}>
          <Text style={styles.actionCardTitle}>Next Steps</Text>

          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => router.push('/care/consultation-summary' as any)}
          >
            <MaterialIcons name="description" size={22} color={colors.primaryContainer} />
            <Text style={styles.actionText}>View Doctor Visit Notes & Prescription</Text>
            <MaterialIcons name="chevron-right" size={22} color={colors.onSurfaceVariant} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => router.push('/pharmacy' as any)}
          >
            <MaterialIcons name="local-pharmacy" size={22} color={colors.secondary} />
            <Text style={styles.actionText}>Order Prescribed Medications</Text>
            <MaterialIcons name="chevron-right" size={22} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>Submit Review</Text>
        </TouchableOpacity>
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
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  skipBtn: {
    padding: spacing.xs,
  },
  skipBtnText: {
    ...typography.labelLg,
    color: colors.onSurfaceVariant,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  successIconBox: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  completedTitle: {
    ...typography.titleLg,
    fontWeight: '800',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  completedSub: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  cardTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  inputLabel: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  textInput: {
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radii.md,
    padding: spacing.md,
    fontSize: 15,
    color: colors.onSurface,
    backgroundColor: colors.surfaceContainer,
    height: 90,
    textAlignVertical: 'top',
  },
  actionCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  actionCardTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: 4,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    gap: spacing.sm,
  },
  actionText: {
    flex: 1,
    ...typography.bodyMd,
    fontWeight: '600',
    color: colors.onSurface,
  },
  submitBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  submitBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
