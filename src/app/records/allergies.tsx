import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function AllergiesRegistryScreen() {
  const router = useRouter();

  const [allergies] = useState([
    {
      id: '1',
      name: 'Penicillin / Amoxicillin',
      category: 'Medication',
      severity: 'Severe (Anaphylaxis)',
      reaction: 'Hives, swelling, respiratory distress',
      icon: 'pills',
      color: colors.error,
    },
    {
      id: '2',
      name: 'Peanuts & Tree Nuts',
      category: 'Food Allergy',
      severity: 'Moderate to High',
      reaction: 'Severe skin rash & gastrointestinal upset',
      icon: 'utensils',
      color: '#F59E0B',
    },
    {
      id: '3',
      name: 'Latex & Rubber Gloves',
      category: 'Contact Material',
      severity: 'Mild to Moderate',
      reaction: 'Localized dermatitis',
      icon: 'hand-paper',
      color: colors.secondary,
    },
  ]);

  const handleAddAllergy = () => {
    Alert.alert('Add Allergy', 'Opening clinical allergy entry form...');
  };

  const handleEpiPenAlert = () => {
    Alert.alert('EpiPen Emergency Protocol', 'Auto-injector locations: Carried in Personal Bag & Home First Aid Kit. Emergency Contact notified.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Allergies & Sensitivities</Text>
        <TouchableOpacity onPress={handleAddAllergy} style={styles.backBtn}>
          <MaterialIcons name="add" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Emergency Alert Banner */}
        <TouchableOpacity style={styles.epipenBanner} onPress={handleEpiPenAlert}>
          <Ionicons name="warning" size={24} color={colors.white} />
          <View style={styles.epipenMeta}>
            <Text style={styles.epipenTitle}>EpiPen Alert Carry Enabled</Text>
            <Text style={styles.epipenSub}>Patient carries 0.3mg Auto-Injector for Severe Penicillin Anaphylaxis.</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Registered Allergies ({allergies.length})</Text>

        {allergies.map((item) => (
          <View key={item.id} style={styles.allergyCard}>
            <View style={styles.allergyHeader}>
              <View style={[styles.iconCircle, { backgroundColor: `${item.color}15` }]}>
                <FontAwesome5 name={item.icon} size={18} color={item.color} />
              </View>
              <View style={styles.allergyMeta}>
                <Text style={styles.allergyName}>{item.name}</Text>
                <Text style={styles.allergyCat}>{item.category}</Text>
              </View>
              <View style={[styles.sevBadge, { backgroundColor: `${item.color}15` }]}>
                <Text style={[styles.sevText, { color: item.color }]}>{item.severity}</Text>
              </View>
            </View>

            <View style={styles.reactionBox}>
              <Text style={styles.reactionLabel}>Observed Reaction:</Text>
              <Text style={styles.reactionValue}>{item.reaction}</Text>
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
  epipenBanner: {
    backgroundColor: colors.error,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.sm,
  },
  epipenMeta: {
    flex: 1,
  },
  epipenTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
  },
  epipenSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  allergyCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.sm,
  },
  allergyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  allergyMeta: {
    marginLeft: spacing.md,
    flex: 1,
  },
  allergyName: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  allergyCat: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  sevBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  sevText: {
    ...typography.labelSm,
    fontWeight: '700',
  },
  reactionBox: {
    backgroundColor: colors.surfaceContainer,
    borderRadius: radii.sm,
    padding: spacing.sm,
  },
  reactionLabel: {
    ...typography.labelSm,
    fontWeight: '700',
    color: colors.onSurfaceVariant,
  },
  reactionValue: {
    ...typography.bodySm,
    color: colors.onSurface,
    marginTop: 2,
  },
});
