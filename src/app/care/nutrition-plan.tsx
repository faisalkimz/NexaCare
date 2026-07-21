import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const mealPlan = [
  { meal: 'Breakfast', time: '08:00 AM', items: 'Oatmeal with chia seeds, 1 boiled egg, fresh papaya', sodium: '120 mg' },
  { meal: 'Lunch', time: '01:00 PM', items: 'Grilled tilapia, steamed matooke, spinach salad with olive oil', sodium: '280 mg' },
  { meal: 'Afternoon Snack', time: '04:30 PM', items: 'Unsalted roasted almonds, green tea', sodium: '10 mg' },
  { meal: 'Dinner', time: '07:30 PM', items: 'Lentil soup, steamed pumpkin, avocado slices', sodium: '210 mg' },
];

const avoidFoods = [
  'Processed or canned meats (High sodium)',
  'Pickled vegetables & instant noodles',
  'Grapefruit / Grapefruit juice (Interacts with Amlodipine)',
  'Excess salt additions at table',
];

export default function NutritionPlanScreen() {
  const router = useRouter();
  const [waterGlasses, setWaterGlasses] = useState(5);

  const handleAddWater = () => {
    if (waterGlasses < 8) {
      setWaterGlasses(waterGlasses + 1);
    } else {
      Alert.alert('Hydration Goal Reached', 'Great job! You have logged 8 of 8 recommended glasses of water today.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nutrition Guidance</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Plan Header */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>DASH Cardiac Diet Plan</Text>
          <Text style={styles.heroSub}>Prescribed for Hypertensive Management & Post-Op Recovery.</Text>
          <View style={styles.tagRow}>
            <View style={styles.tag}><Text style={styles.tagText}>Low Sodium (&lt;1500mg/day)</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>High Potassium</Text></View>
          </View>
        </View>

        {/* Daily Fluid Tracker */}
        <View style={styles.card}>
          <View style={styles.waterHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.waterTitle}>Daily Water Intake</Text>
              <Text style={styles.waterSub}>{waterGlasses} of 8 glasses logged</Text>
            </View>
            <TouchableOpacity style={styles.addWaterBtn} onPress={handleAddWater}>
              <MaterialIcons name="local-drink" size={18} color={colors.white} />
              <Text style={styles.addWaterText}>+1 Glass</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.waterBar}>
            <View style={[styles.waterFill, { width: `${(waterGlasses / 8) * 100}%` }]} />
          </View>
        </View>

        {/* Meal Recommendations */}
        <Text style={styles.sectionTitle}>TODAY&#39;S RECOMMENDED MEALS</Text>
        <View style={styles.card}>
          {mealPlan.map((m, idx) => (
            <View key={m.meal}>
              <View style={styles.mealRow}>
                <View style={{ flex: 1 }}>
                  <View style={styles.mealTop}>
                    <Text style={styles.mealName}>{m.meal}</Text>
                    <Text style={styles.mealTime}>{m.time}</Text>
                  </View>
                  <Text style={styles.mealItems}>{m.items}</Text>
                  <Text style={styles.mealSodium}>Sodium: {m.sodium}</Text>
                </View>
              </View>
              {idx < mealPlan.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Foods to Avoid */}
        <Text style={styles.sectionTitle}>FOODS TO AVOID</Text>
        <View style={[styles.card, { borderColor: 'rgba(186, 26, 26, 0.2)', backgroundColor: 'rgba(186, 26, 26, 0.02)' }]}>
          {avoidFoods.map((item, idx) => (
            <View key={idx} style={styles.avoidRow}>
              <MaterialIcons name="block" size={18} color={colors.error} />
              <Text style={styles.avoidText}>{item}</Text>
            </View>
          ))}
        </View>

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
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  heroCard: { backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, ...shadows.md },
  heroTitle: { ...typography.headlineLgMobile, color: colors.white, fontSize: 20 },
  heroSub: { ...typography.bodySm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.md },
  tag: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.full },
  tagText: { ...typography.labelSm, color: colors.white },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  waterHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  waterTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  waterSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  addWaterBtn: {
    height: 36, paddingHorizontal: spacing.md, borderRadius: radii.md, backgroundColor: colors.primary,
    flexDirection: 'row', alignItems: 'center', gap: spacing.xxs,
  },
  addWaterText: { ...typography.labelSm, color: colors.white, fontWeight: '700' },
  waterBar: { height: 8, backgroundColor: colors.surfaceVariant, borderRadius: radii.full, marginTop: spacing.xs },
  waterFill: { height: 8, backgroundColor: colors.primary, borderRadius: radii.full },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  mealRow: { paddingVertical: spacing.xs },
  mealTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mealName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  mealTime: { ...typography.labelSm, color: colors.primary, fontWeight: '600' },
  mealItems: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  mealSodium: { ...typography.labelSm, color: colors.outline, marginTop: 2, fontSize: 11 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.sm },
  avoidRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs },
  avoidText: { ...typography.bodySm, color: colors.onSurface, flex: 1 },
});
