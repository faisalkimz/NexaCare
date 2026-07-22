import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function AIMealLogScreen() {
  const router = useRouter();

  const handleScanMeal = () => {
    Alert.alert('AI Camera Scanner', 'Scanning food plate... Detected: Grilled Tilapia & Steamed Matooke (380 kcal, 42g Carbs, 32g Protein).');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Meal & Calorie Log</Text>
        <TouchableOpacity onPress={handleScanMeal} style={styles.backBtn}>
          <MaterialIcons name="photo-camera" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.heroCard} onPress={handleScanMeal}>
          <FontAwesome5 name="camera" size={32} color={colors.white} />
          <Text style={styles.heroTitle}>Snap Meal Photo with AI</Text>
          <Text style={styles.heroSub}>Instant computer vision calorie, carbohydrate, and sodium estimation.</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Today's Nutrition Summary</Text>
        <View style={styles.grid}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>1,450</Text>
            <Text style={styles.statLab}>Calories (kcal)</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>160g</Text>
            <Text style={styles.statLab}>Carbohydrates</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>78g</Text>
            <Text style={styles.statLab}>Protein</Text>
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
  heroCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.sm,
    gap: spacing.xs,
  },
  heroTitle: {
    ...typography.titleLg,
    fontWeight: '800',
    color: colors.white,
    marginTop: spacing.xs,
  },
  heroSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  statVal: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.onSurface,
  },
  statLab: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
});
