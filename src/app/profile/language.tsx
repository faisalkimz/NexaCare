import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function LanguageSelectorScreen() {
  const router = useRouter();
  const [selectedLang, setSelectedLang] = useState('en');

  const languages = [
    { id: 'en', name: 'English (US & International)', native: 'English', active: true },
    { id: 'lg', name: 'Luganda (Central Uganda)', native: 'Oluganda', active: true },
    { id: 'sw', name: 'Swahili (East Africa)', native: 'Kiswahili', active: true },
    { id: 'fr', name: 'French (Francophone Africa)', native: 'Français', active: true },
  ];

  const handleSelectLanguage = (id: string, name: string) => {
    setSelectedLang(id);
    Alert.alert('Language Updated', `NexaCare interface language changed to ${name}.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Language & Region</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Select App Language</Text>

        <View style={styles.langList}>
          {languages.map((l) => {
            const isSelected = selectedLang === l.id;
            return (
              <TouchableOpacity
                key={l.id}
                style={[styles.langCard, isSelected && styles.langCardSelected]}
                onPress={() => handleSelectLanguage(l.id, l.name)}
              >
                <View style={styles.langMeta}>
                  <Text style={[styles.langNative, isSelected && styles.langNativeSelected]}>{l.native}</Text>
                  <Text style={styles.langName}>{l.name}</Text>
                </View>
                {isSelected && <MaterialIcons name="check-circle" size={24} color={colors.primaryContainer} />}
              </TouchableOpacity>
            );
          })}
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
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  langList: {
    gap: spacing.md,
  },
  langCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  langCardSelected: {
    borderColor: colors.primaryContainer,
    backgroundColor: 'rgba(14, 116, 144, 0.05)',
  },
  langMeta: {
    gap: 2,
  },
  langNative: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.onSurface,
  },
  langNativeSelected: {
    color: colors.primaryContainer,
  },
  langName: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
});
