import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../theme';

export default function SymptomsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="close" size={24} color={colors.onSurface} />
        </Pressable>
        <View style={styles.headerTitleContainer}>
          <MaterialIcons name="health-and-safety" size={20} color={colors.secondary} />
          <Text style={styles.headerTitle}>SYMPTOM ASSESSMENT</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.pageTitle}>Let us understand what you are experiencing.</Text>
        <Text style={styles.pageSubtitle}>
          Please answer a few questions to help us guide you to the right care. Your responses are secure and confidential.
        </Text>

        {/* Disclaimer */}
        <View style={styles.disclaimerContainer}>
          <MaterialIcons name="info" size={20} color={colors.tertiary} style={{ marginTop: 2 }} />
          <View style={styles.disclaimerTextContainer}>
            <Text style={styles.disclaimerTitle}>Medical Disclaimer</Text>
            <Text style={styles.disclaimerText}>
              This guidance does not provide a diagnosis. If you are experiencing a medical emergency, please call your local emergency services immediately.
            </Text>
          </View>
        </View>

        {/* Step 1 */}
        <View style={styles.stepCard}>
          <View style={styles.stepHeaderRow}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>1</Text>
            </View>
            <Text style={styles.stepTitle}>Who is this for?</Text>
          </View>
          
          <View style={styles.radioRow}>
            <Pressable style={[styles.radioBox, styles.radioBoxSelected]}>
              <View style={styles.radioBoxContent}>
                <Text style={styles.radioBoxTitle}>Myself</Text>
                <Text style={styles.radioBoxSubtitle}>Assessing my own symptoms</Text>
              </View>
              <MaterialIcons name="person" size={24} color={colors.primary} />
            </Pressable>
            
            <Pressable style={styles.radioBox}>
              <View style={styles.radioBoxContent}>
                <Text style={styles.radioBoxTitle}>Someone Else</Text>
                <Text style={styles.radioBoxSubtitle}>Child, family member</Text>
              </View>
              <MaterialIcons name="group" size={24} color={colors.onSurfaceVariant} />
            </Pressable>
          </View>
        </View>

        {/* Step 2 */}
        <View style={styles.stepCard}>
          <View style={styles.stepHeaderRow}>
            <View style={styles.stepBadgeInactive}>
              <Text style={styles.stepBadgeTextInactive}>2</Text>
            </View>
            <Text style={styles.stepTitle}>Main concern</Text>
          </View>
          
          <Text style={styles.inputLabel}>Search or describe your primary symptom</Text>
          <View style={styles.searchContainer}>
            <MaterialIcons name="search" size={24} color={colors.outline} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="e.g., Headache, fever, stomach pain"
              placeholderTextColor={colors.outline}
            />
          </View>

          <View style={styles.commonTagsRow}>
            <Text style={styles.commonLabel}>COMMON:</Text>
            {['Fever', 'Cough', 'Headache'].map(tag => (
              <Pressable key={tag} style={styles.commonTag}>
                <Text style={styles.commonTagText}>{tag}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Action Button */}
        <Pressable style={styles.continueButton} onPress={() => router.push('/care/urgent')}>
          <Text style={styles.continueButtonText}>Continue Assessment</Text>
          <MaterialIcons name="arrow-forward" size={20} color={colors.onPrimary} />
        </Pressable>

        {/* Emergency Card */}
        <View style={styles.emergencyCard}>
          <View style={styles.emergencyIconBg}>
            <MaterialIcons name="support-agent" size={28} color={colors.secondary} />
          </View>
          <Text style={styles.emergencyTitle}>Need immediate help?</Text>
          <Text style={styles.emergencyDesc}>
            If your symptoms feel life-threatening, do not wait for this assessment.
          </Text>
          <View style={styles.emergencyList}>
            <View style={styles.emergencyListItem}>
              <MaterialIcons name="emergency" size={20} color={colors.error} />
              <Text style={styles.emergencyListText}>Chest pain or pressure</Text>
            </View>
            <View style={styles.emergencyListItem}>
              <MaterialIcons name="air" size={20} color={colors.error} />
              <Text style={styles.emergencyListText}>Severe difficulty breathing</Text>
            </View>
          </View>
          <Pressable style={styles.emergencyButton} onPress={() => router.push('/care/emergency' as any)}>
            <MaterialIcons name="call" size={20} color={colors.onErrorContainer} />
            <Text style={styles.emergencyButtonText}>Call Emergency Services</Text>
          </Pressable>
        </View>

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
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    ...typography.labelMd,
    color: colors.secondary,
  },
  scrollContent: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: 16,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  pageTitle: {
    ...typography.headlineLgMobile,
    color: colors.primary,
    marginBottom: 12,
  },
  pageSubtitle: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
    marginBottom: 24,
  },
  disclaimerContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    gap: 12,
  },
  disclaimerTextContainer: {
    flex: 1,
  },
  disclaimerTitle: {
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  disclaimerText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  stepCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#102A43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  stepHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  stepBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepBadgeText: {
    ...typography.labelSm,
    color: colors.onPrimaryContainer,
  },
  stepBadgeInactive: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceContainerHigh,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepBadgeTextInactive: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  stepTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  radioRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  radioBox: {
    flex: 1,
    minWidth: 220,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: 16,
    padding: 16,
    opacity: 0.7,
  },
  radioBoxSelected: {
    borderColor: colors.primary,
    borderWidth: 2,
    opacity: 1,
  },
  radioBoxContent: {
    flex: 1,
  },
  radioBoxTitle: {
    ...typography.bodyMd,
    fontWeight: '600',
    color: colors.onSurface,
  },
  radioBoxSubtitle: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  inputLabel: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
    marginBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 16,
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
  commonTagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 16,
    gap: 8,
  },
  commonLabel: {
    ...typography.labelSm,
    color: colors.outline,
    marginRight: 4,
  },
  commonTag: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  commonTagText: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  continueButton: {
    backgroundColor: colors.primary,
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  continueButtonText: {
    ...typography.labelMd,
    color: colors.onPrimary,
    fontWeight: '700',
  },
  emergencyCard: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    borderRadius: 24,
    padding: 24,
    marginTop: 32,
  },
  emergencyIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.secondaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emergencyTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    marginBottom: 8,
  },
  emergencyDesc: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginBottom: 24,
  },
  emergencyList: {
    gap: 16,
    marginBottom: 24,
  },
  emergencyListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emergencyListText: {
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  emergencyButton: {
    backgroundColor: colors.errorContainer,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  emergencyButtonText: {
    ...typography.labelMd,
    fontWeight: '700',
    color: colors.onErrorContainer,
  },
  bottomSpacer: {
    height: 40,
  }
});
