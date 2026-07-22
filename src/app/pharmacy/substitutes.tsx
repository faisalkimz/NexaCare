import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function GenericSubstitutesScreen() {
  const router = useRouter();

  const [substitutes] = useState([
    {
      brandName: 'Lipitor (Brand Name)',
      brandPrice: '$85.00',
      genericName: 'Atorvastatin Calcium (Generic)',
      genericPrice: '$18.00',
      savings: 'Save $67.00 (78% OFF)',
      bioequivalence: '100% FDA & NDA Approved Equivalent',
      dosage: '20mg Tablet • 30 Day Supply',
    },
    {
      brandName: 'Glucophage XR (Brand)',
      brandPrice: '$42.00',
      genericName: 'Metformin HCl ER (Generic)',
      genericPrice: '$9.50',
      savings: 'Save $32.50 (77% OFF)',
      bioequivalence: 'Same Active Ingredient & Extended Release',
      dosage: '500mg Extended Release • 60 Tablets',
    },
  ]);

  const handleSelectGeneric = (genericName: string) => {
    Alert.alert('Substituted Item Added', `Switched prescription to ${genericName} and added to cart.`, [
      { text: 'View Cart', onPress: () => router.push('/pharmacy/cart' as any) },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Generic Drug Finder</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <FontAwesome5 name="piggy-bank" size={28} color={colors.primaryContainer} />
          <View style={styles.bannerMeta}>
            <Text style={styles.bannerTitle}>Smart Cost Savings</Text>
            <Text style={styles.bannerSub}>Generic bioequivalent medications contain identical active chemical ingredients at a fraction of brand-name prices.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Available Generic Substitutes</Text>

        {substitutes.map((item, i) => (
          <View key={i} style={styles.subCard}>
            <View style={styles.subHeader}>
              <Text style={styles.brandTitle}>{item.brandName}</Text>
              <Text style={styles.brandPrice}>{item.brandPrice}</Text>
            </View>

            <View style={styles.vsDivider}>
              <MaterialIcons name="swap-vert" size={20} color={colors.primaryContainer} />
              <Text style={styles.savingsTag}>{item.savings}</Text>
            </View>

            <View style={styles.genericBox}>
              <View style={styles.subHeader}>
                <Text style={styles.genericTitle}>{item.genericName}</Text>
                <Text style={styles.genericPrice}>{item.genericPrice}</Text>
              </View>
              <Text style={styles.dosageText}>{item.dosage}</Text>
              <Text style={styles.bioText}>✓ {item.bioequivalence}</Text>

              <TouchableOpacity style={styles.selectBtn} onPress={() => handleSelectGeneric(item.genericName)}>
                <Text style={styles.selectBtnText}>Switch to Generic & Save</Text>
              </TouchableOpacity>
            </View>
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
  subCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandTitle: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
    textDecorationLine: 'line-through',
  },
  brandPrice: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
    textDecorationLine: 'line-through',
  },
  vsDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: spacing.md,
  },
  savingsTag: {
    ...typography.labelSm,
    color: colors.success,
    fontWeight: '800',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  genericBox: {
    backgroundColor: 'rgba(14, 116, 144, 0.05)',
    borderRadius: radii.sm,
    padding: spacing.md,
    gap: spacing.xs,
  },
  genericTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.primaryContainer,
  },
  genericPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.onSurface,
  },
  dosageText: {
    ...typography.bodySm,
    color: colors.onSurface,
    fontWeight: '600',
  },
  bioText: {
    ...typography.labelSm,
    color: colors.success,
    fontWeight: '700',
  },
  selectBtn: {
    height: 44,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  selectBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
