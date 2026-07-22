import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function HelpFAQScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('1');

  const faqs = [
    {
      id: '1',
      question: 'How do video teleconsultations work on NexaCare?',
      answer: 'Simply select a doctor, choose your preferred slot, and complete pre-triage. You can join the virtual waiting room 5 minutes before your scheduled appointment.',
      category: 'Telehealth',
    },
    {
      id: '2',
      question: 'Can I pay medical bills using Mobile Money (MTN / Airtel)?',
      answer: 'Yes! NexaCare natively supports instant USSD prompt authorization for both MTN Mobile Money and Airtel Money across Uganda.',
      category: 'Billing',
    },
    {
      id: '3',
      question: 'How do I download my lab reports & vitals trends for my doctor?',
      answer: 'Navigate to Records -> Lab Results or Vitals -> Analytics, and tap the PDF icon in the top header to export an official signed medical report.',
      category: 'Records',
    },
    {
      id: '4',
      question: 'What should I do in a life-threatening medical emergency?',
      answer: 'Tap the red Emergency SOS button in the top navigation or call 999 / NexaCare ER Hotline (+256 800 111 999) for immediate ambulance dispatch.',
      category: 'Emergency',
    },
  ];

  const filteredFaqs = faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center & FAQ</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Search bar */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color={colors.onSurfaceVariant} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search questions, insurance, billing..."
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

        {filteredFaqs.map((f) => {
          const isOpen = expandedId === f.id;
          return (
            <View key={f.id} style={styles.faqCard}>
              <TouchableOpacity
                style={styles.faqHeader}
                onPress={() => setExpandedId(isOpen ? null : f.id)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.categoryPill}>{f.category}</Text>
                  <Text style={styles.questionText}>{f.question}</Text>
                </View>
                <MaterialIcons
                  name={isOpen ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                  size={24}
                  color={colors.onSurfaceVariant}
                />
              </TouchableOpacity>

              {isOpen && (
                <View style={styles.answerBox}>
                  <Text style={styles.answerText}>{f.answer}</Text>
                </View>
              )}
            </View>
          );
        })}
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    height: 48,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xs,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.onSurface,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  faqCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  categoryPill: {
    ...typography.labelSm,
    color: colors.primaryContainer,
    fontWeight: '700',
    marginBottom: 2,
  },
  questionText: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  answerBox: {
    padding: spacing.md,
    paddingTop: 0,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    marginTop: 2,
  },
  answerText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
    marginTop: spacing.xs,
  },
});
