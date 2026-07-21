import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const faqCategories = [
  { id: '1', title: 'Appointments & Booking', icon: 'event' as const },
  { id: '2', title: 'Medications & Prescriptions', icon: 'medication' as const },
  { id: '3', title: 'Insurance & Billing', icon: 'payments' as const },
  { id: '4', title: 'Telemedicine & Video Calls', icon: 'videocam' as const },
];

const faqs = [
  { question: 'How do I check in for my appointment?', answer: 'Navigate to the Home tab and tap "Check-In QR" on your upcoming appointment card when you arrive at the facility.' },
  { question: 'Can I request a prescription refill online?', answer: 'Yes! Go to Care > Refill Request or Pharmacy to submit a renewal request to your preferred clinic pharmacy.' },
  { question: 'What insurance providers are supported?', answer: 'NexaCare connects seamlessly with Jubilee Health, AAR, UAP Old Mutual, Sanlam, and Case Medcare.' },
  { question: 'How do I join a video consultation?', answer: 'When your doctor opens the session, tap "Join Waiting Room" from your Home screen or Notifications tab.' },
];

export default function HelpSupportScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleCall = () => {
    Linking.openURL('tel:+256800100200').catch(() => {
      Alert.alert('Customer Care', 'Calling NexaCare Helpline: +256 800 100 200');
    });
  };

  const filteredFaqs = faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.bannerCard}>
          <Text style={styles.bannerTitle}>How can we help you today?</Text>
          <Text style={styles.bannerSub}>Search our knowledge base or get in touch with 24/7 care support.</Text>

          <View style={styles.searchBar}>
            <MaterialIcons name="search" size={20} color={colors.onSurfaceVariant} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search topics, questions..."
              placeholderTextColor={colors.outline}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery !== '' && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <MaterialIcons name="close" size={18} color={colors.onSurfaceVariant} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Contact Channels Grid */}
        <Text style={styles.sectionHeader}>DIRECT SUPPORT</Text>
        <View style={styles.contactGrid}>
          <TouchableOpacity style={styles.contactCard} onPress={handleCall}>
            <View style={[styles.contactIconBg, { backgroundColor: 'rgba(0, 107, 95, 0.1)' }]}>
              <MaterialIcons name="call" size={22} color={colors.secondary} />
            </View>
            <Text style={styles.contactTitle}>24/7 Hotline</Text>
            <Text style={styles.contactSub}>+256 800 100 200</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactCard} onPress={() => router.push('/messages' as any)}>
            <View style={[styles.contactIconBg, { backgroundColor: 'rgba(23, 92, 211, 0.1)' }]}>
              <MaterialIcons name="chat" size={22} color={colors.primary} />
            </View>
            <Text style={styles.contactTitle}>Live Chat</Text>
            <Text style={styles.contactSub}>Care Concierge</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactCard} onPress={() => router.push('/care/ambulance-tracker' as any)}>
            <View style={[styles.contactIconBg, { backgroundColor: 'rgba(217, 45, 32, 0.1)' }]}>
              <MaterialIcons name="local-hospital" size={22} color={colors.error} />
            </View>
            <Text style={styles.contactTitle}>Emergency</Text>
            <Text style={styles.contactSub}>Ambulance Dispatch</Text>
          </TouchableOpacity>
        </View>

        {/* FAQ Categories */}
        <Text style={styles.sectionHeader}>CATEGORIES</Text>
        <View style={styles.categoriesGrid}>
          {faqCategories.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryCard}>
              <MaterialIcons name={cat.icon} size={20} color={colors.primary} />
              <Text style={styles.categoryTitle}>{cat.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Frequently Asked Questions */}
        <Text style={styles.sectionHeader}>FREQUENTLY ASKED QUESTIONS</Text>
        <View style={styles.card}>
          {filteredFaqs.length === 0 ? (
            <Text style={styles.emptyText}>No matching help articles found.</Text>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <View key={idx}>
                  <TouchableOpacity
                    style={styles.faqRow}
                    onPress={() => setExpandedFaq(isExpanded ? null : idx)}
                  >
                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                    <MaterialIcons
                      name={isExpanded ? 'expand-less' : 'expand-more'}
                      size={24}
                      color={colors.onSurfaceVariant}
                    />
                  </TouchableOpacity>
                  {isExpanded && (
                    <Text style={styles.faqAnswer}>{faq.answer}</Text>
                  )}
                  {idx < filteredFaqs.length - 1 && <View style={styles.divider} />}
                </View>
              );
            })
          )}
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
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.lg },
  bannerCard: {
    backgroundColor: colors.primaryContainer, borderRadius: radii.lg, padding: spacing.lg, gap: spacing.xs, ...shadows.md,
  },
  bannerTitle: { ...typography.headlineLgMobile, color: colors.white, fontSize: 20 },
  bannerSub: { ...typography.bodyMd, color: 'rgba(255,255,255,0.8)', marginBottom: spacing.sm },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radii.md,
    paddingHorizontal: spacing.md, height: 48, gap: spacing.xs,
  },
  searchInput: { flex: 1, ...typography.bodyMd, color: colors.onSurface },
  sectionHeader: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1 },
  contactGrid: { flexDirection: 'row', gap: spacing.md },
  contactCard: {
    flex: 1, backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.md,
    borderWidth: 1, borderColor: colors.outlineVariant, alignItems: 'center', gap: spacing.xxs, ...shadows.sm,
  },
  contactIconBg: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  contactTitle: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700', fontSize: 13 },
  contactSub: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '400', fontSize: 11 },
  categoriesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  categoryCard: {
    width: '48%', height: 48, backgroundColor: colors.white, borderRadius: radii.md, borderWidth: 1,
    borderColor: colors.outlineVariant, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, gap: spacing.xs, ...shadows.sm,
  },
  categoryTitle: { ...typography.labelSm, color: colors.onSurface, fontWeight: '600', flex: 1 },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  faqRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.md },
  faqQuestion: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600', flex: 1, paddingRight: spacing.md },
  faqAnswer: { ...typography.bodyMd, color: colors.onSurfaceVariant, paddingBottom: spacing.md, lineHeight: 22 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh },
  emptyText: { ...typography.bodyMd, color: colors.onSurfaceVariant, paddingVertical: spacing.lg, textAlign: 'center' },
});
