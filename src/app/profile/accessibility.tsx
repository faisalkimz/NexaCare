import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function AccessibilitySettingsScreen() {
  const router = useRouter();

  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(true);
  const [voiceGuidance, setVoiceGuidance] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [hapticFeedback, setHapticFeedback] = useState(true);

  const handleSave = () => {
    Alert.alert('Preferences Saved', 'Accessibility settings updated successfully.');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Accessibility</Text>
        <TouchableOpacity onPress={handleSave} style={styles.backBtn}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.banner}>
          <MaterialIcons name="accessibility-new" size={28} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Inclusive Healthcare Design</Text>
            <Text style={styles.bannerSub}>Customize display, text size, and motion for your comfort.</Text>
          </View>
        </View>

        {/* Display & Vision Settings */}
        <Text style={styles.sectionTitle}>VISION & DISPLAY</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingTitle}>Large Dynamic Text</Text>
              <Text style={styles.settingSub}>Increase font size across clinical charts & labels</Text>
            </View>
            <Switch
              value={largeText}
              onValueChange={setLargeText}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingTitle}>High Contrast Mode</Text>
              <Text style={styles.settingSub}>Sharpen boundaries & contrast ratios for readability</Text>
            </View>
            <Switch
              value={highContrast}
              onValueChange={setHighContrast}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingTitle}>Screen Reader Voice Guidance</Text>
              <Text style={styles.settingSub}>Spoken descriptions for laboratory & vital results</Text>
            </View>
            <Switch
              value={voiceGuidance}
              onValueChange={setVoiceGuidance}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Interaction & Motion */}
        <Text style={styles.sectionTitle}>MOTION & TOUCH</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingTitle}>Reduce Motion</Text>
              <Text style={styles.settingSub}>Disable transition animations and screen slides</Text>
            </View>
            <Switch
              value={reduceMotion}
              onValueChange={setReduceMotion}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingTitle}>Haptic Touch Feedback</Text>
              <Text style={styles.settingSub}>Vibrate on button taps and dosage confirmations</Text>
            </View>
            <Switch
              value={hapticFeedback}
              onValueChange={setHapticFeedback}
              trackColor={{ false: colors.outlineVariant, true: colors.primaryContainer }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save Accessibility Preferences</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: {
    height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant,
  },
  backBtn: { padding: spacing.xs },
  headerTitle: { ...typography.titleLg, color: colors.onSurface },
  saveText: { ...typography.labelMd, color: colors.primary, fontWeight: '700' },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: 'rgba(23, 92, 211, 0.08)',
    padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: 'rgba(23, 92, 211, 0.2)',
  },
  bannerTitle: { ...typography.titleLg, color: colors.primary, fontSize: 16 },
  bannerSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.md },
  settingTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  settingSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh },
  saveBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm,
  },
  saveBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
