import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function PillIdentifierScreen() {
  const router = useRouter();

  const [shape, setShape] = useState('Oval');
  const [color, setColor] = useState('White');
  const [imprint, setImprint] = useState('L72');

  const shapes = ['Round', 'Oval', 'Capsule', 'Diamond'];
  const colorsList = ['White', 'Yellow', 'Blue', 'Pink', 'Green'];

  const [match] = useState({
    name: 'Atorvastatin Calcium 20mg',
    manufacturer: 'Pfizer / Generic Labs',
    imprint: 'L72 (Front) / 20 (Back)',
    shape: 'Oval',
    color: 'White',
    uses: 'Used to lower cholesterol & protect cardiovascular health.',
    confidence: '99.4% Match Confidence',
  });

  const handleCameraScan = () => {
    Alert.alert('AI Camera Pill Identifier', 'Opening camera viewfinder to scan pill imprint and shape live...');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pill Identifier Tool</Text>
        <TouchableOpacity onPress={handleCameraScan} style={styles.backBtn}>
          <MaterialIcons name="photo-camera" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Camera Scan Hero Banner */}
        <TouchableOpacity style={styles.cameraBanner} onPress={handleCameraScan}>
          <MaterialIcons name="flip-camera-ios" size={32} color={colors.white} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>Scan Pill with Camera</Text>
            <Text style={styles.bannerSub}>Instant AI Computer Vision recognition by shape, color, and debossed imprint code.</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Manual Physical Characteristic Search</Text>

        <View style={styles.formCard}>
          <Text style={styles.inputLabel}>Imprint Code / Numbers</Text>
          <TextInput
            style={styles.input}
            value={imprint}
            onChangeText={setImprint}
            placeholder="e.g. L72, M367, 500"
          />

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Pill Shape</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
            {shapes.map((s) => (
              <TouchableOpacity
                key={s}
                style={[styles.chip, shape === s && styles.chipActive]}
                onPress={() => setShape(s)}
              >
                <Text style={[styles.chipText, shape === s && styles.chipTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>Pill Color</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
            {colorsList.map((c) => (
              <TouchableOpacity
                key={c}
                style={[styles.chip, color === c && styles.chipActive]}
                onPress={() => setColor(c)}
              >
                <Text style={[styles.chipText, color === c && styles.chipTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Text style={styles.sectionTitle}>Identification Result</Text>
        <View style={styles.resultCard}>
          <View style={styles.resultHeader}>
            <FontAwesome5 name="pills" size={24} color={colors.primaryContainer} />
            <View style={{ flex: 1 }}>
              <Text style={styles.pillName}>{match.name}</Text>
              <Text style={styles.mfg}>{match.manufacturer}</Text>
            </View>
            <View style={styles.confidencePill}>
              <Text style={styles.confidenceText}>{match.confidence}</Text>
            </View>
          </View>

          <Text style={styles.useText}>{match.uses}</Text>
          <Text style={styles.imprintTag}>Debossed Imprint: {match.imprint}</Text>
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
  cameraBanner: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.sm,
  },
  bannerMeta: {
    flex: 1,
  },
  bannerTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
  },
  bannerSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  inputLabel: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    color: colors.onSurface,
    backgroundColor: colors.surfaceContainer,
  },
  chipsRow: {
    gap: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  chipActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  chipText: {
    ...typography.bodySm,
    fontWeight: '600',
    color: colors.onSurface,
  },
  chipTextActive: {
    color: colors.white,
  },
  resultCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  resultHeader: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  pillName: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.onSurface,
  },
  mfg: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  confidencePill: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  confidenceText: {
    ...typography.labelSm,
    color: colors.success,
    fontWeight: '700',
  },
  useText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
  },
  imprintTag: {
    ...typography.labelSm,
    fontWeight: '700',
    color: colors.primaryContainer,
  },
});
