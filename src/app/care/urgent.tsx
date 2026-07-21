import React from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../theme';

export default function UrgentEscalationScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          
          {/* Header */}
          <View style={styles.headerArea}>
            <View style={styles.warningIconBg}>
              <MaterialIcons name="warning" size={32} color={colors.error} />
            </View>
            <Text style={styles.title}>Urgent Attention Recommended</Text>
            <Text style={styles.subtitle}>
              Based on your symptoms, this may require urgent medical attention. Please consider immediate care options.
            </Text>
          </View>

          {/* Action Area */}
          <View style={styles.actionArea}>
            
            {/* Primary Action */}
            <Pressable style={styles.primaryAction} onPress={() => console.log('Call Emergency')}>
              <View style={styles.primaryContent}>
                <MaterialIcons name="phone-in-talk" size={24} color={colors.onError} />
                <View style={styles.primaryCopy}>
                  <Text style={styles.primaryTitle}>Call Emergency Desk</Text>
                  <Text style={styles.primarySubtitle}>Immediate medical assistance</Text>
                </View>
              </View>
              <MaterialIcons name="arrow-forward" size={24} color={colors.onError} />
            </Pressable>

            {/* Secondary Actions Grid */}
            <View style={styles.grid}>
              <Pressable style={styles.secondaryAction} onPress={() => console.log('Ambulance')}>
                <View style={styles.secondaryIconBg}>
                  <MaterialIcons name="local-hospital" size={24} color={colors.error} />
                </View>
                <Text style={styles.secondaryText}>Request Ambulance</Text>
              </Pressable>
              
              <Pressable style={styles.secondaryAction} onPress={() => console.log('Nearest ER')}>
                <View style={styles.secondaryIconBg}>
                  <MaterialIcons name="local-pharmacy" size={24} color={colors.error} />
                </View>
                <Text style={styles.secondaryText}>Nearest ER</Text>
              </Pressable>
            </View>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Continue Normal Booking */}
            <Pressable style={styles.outlineAction} onPress={() => router.push('/care/search')}>
              <Text style={styles.outlineActionText}>Continue Normal Booking</Text>
            </Pressable>
            <Text style={styles.helperText}>
              Only proceed if you believe your condition is not critical.
            </Text>

          </View>

          {/* Footer Reassurance */}
          <View style={styles.footerArea}>
            <MaterialIcons name="lock" size={16} color={colors.outline} style={{ marginTop: 2 }} />
            <Text style={styles.footerText}>
              Your medical data is securely encrypted. NexaCare OS adheres to strict clinical privacy standards for all emergency communications.
            </Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    padding: spacing.marginMobile,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    overflow: 'hidden',
    shadowColor: '#102A43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 2,
  },
  headerArea: {
    backgroundColor: colors.errorContainer + '40',
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.error + '10',
  },
  warningIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.error + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    ...typography.headlineMd,
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  actionArea: {
    padding: 24,
    gap: 16,
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.error,
    paddingHorizontal: 20,
    minHeight: 84,
    paddingVertical: 12,
    borderRadius: 12,
  },
  primaryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  primaryCopy: { flex: 1 },
  primaryTitle: {
    ...typography.titleLg,
    color: colors.onError,
    fontSize: 16,
    lineHeight: 21,
  },
  primarySubtitle: {
    ...typography.labelSm,
    color: colors.onError,
    opacity: 0.8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  secondaryAction: {
    flex: 1,
    minWidth: 210,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '40',
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  secondaryIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerHigh,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryText: {
    ...typography.labelMd,
    color: colors.onSurface,
    flex: 1,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.outlineVariant + '40',
  },
  dividerText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    paddingHorizontal: 16,
  },
  outlineAction: {
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlineActionText: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  helperText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: -4,
  },
  footerArea: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant + '40',
    gap: 12,
  },
  footerText: {
    flex: 1,
    ...typography.labelSm,
    color: colors.outline,
    lineHeight: 18,
  },
});
