import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

const testOptions = [
  { id: '1', name: 'Full Blood Count (FBC)', price: 'UGX 45,000' },
  { id: '2', name: 'Lipid Profile Panel', price: 'UGX 65,000' },
  { id: '3', name: 'HbA1c Diabetes Screening', price: 'UGX 50,000' },
  { id: '4', name: 'Comprehensive Metabolic Panel', price: 'UGX 90,000' },
];

export default function HomeSampleCollectionScreen() {
  const router = useRouter();
  const [selectedTests, setSelectedTests] = useState<string[]>(['1']);
  const [address, setAddress] = useState('Plot 14, Acacia Avenue, Kololo, Kampala');
  const [preferredDate, setPreferredDate] = useState('Tomorrow, 08:30 AM');

  const toggleTest = (id: string) => {
    setSelectedTests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleBook = () => {
    Alert.alert(
      'Phlebotomist Dispatched',
      `Your home sample collection is scheduled for ${preferredDate} at ${address}. Phlebotomist will contact you before arrival.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Home Sample Collection</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.banner}>
          <MaterialIcons name="home-work" size={28} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Convenient In-Home Lab Draw</Text>
            <Text style={styles.bannerSub}>A certified NexaCare phlebotomist visits your home or office.</Text>
          </View>
        </View>

        {/* Select Tests */}
        <Text style={styles.sectionTitle}>Select Lab Tests</Text>
        <View style={styles.card}>
          {testOptions.map((item, idx) => {
            const isSelected = selectedTests.includes(item.id);
            return (
              <View key={item.id}>
                <TouchableOpacity style={styles.testRow} onPress={() => toggleTest(item.id)}>
                  <MaterialIcons
                    name={isSelected ? 'check-box' : 'check-box-outline-blank'}
                    size={22}
                    color={isSelected ? colors.primary : colors.outline}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.testName}>{item.name}</Text>
                    <Text style={styles.testPrice}>{item.price}</Text>
                  </View>
                </TouchableOpacity>
                {idx < testOptions.length - 1 && <View style={styles.divider} />}
              </View>
            );
          })}
        </View>

        {/* Collection Address */}
        <Text style={styles.sectionTitle}>Collection Address</Text>
        <View style={styles.card}>
          <View style={styles.inputBox}>
            <MaterialIcons name="location-on" size={20} color={colors.primary} />
            <TextInput
              style={styles.input}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter pickup address"
            />
          </View>
        </View>

        {/* Preferred Date & Time */}
        <Text style={styles.sectionTitle}>Preferred Time</Text>
        <View style={styles.card}>
          <View style={styles.inputBox}>
            <MaterialIcons name="event" size={20} color={colors.primary} />
            <TextInput
              style={styles.input}
              value={preferredDate}
              onChangeText={setPreferredDate}
              placeholder="Date and time"
            />
          </View>
        </View>

        {/* Summary Footer */}
        <View style={styles.card}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Sample Collection Fee</Text>
            <Text style={styles.summaryValue}>UGX 15,000</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.grandLabel}>Total Estimated</Text>
            <Text style={styles.grandValue}>UGX 60,000</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.bookBtn} onPress={handleBook}>
          <Text style={styles.bookBtnText}>Confirm Home Collection</Text>
          <MaterialIcons name="arrow-forward" size={18} color={colors.white} />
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
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: 'rgba(23, 92, 211, 0.08)',
    padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: 'rgba(23, 92, 211, 0.2)',
  },
  bannerTitle: { ...typography.titleLg, color: colors.primary, fontSize: 16 },
  bannerSub: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  testRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs },
  testName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  testPrice: { ...typography.labelSm, color: colors.onSurfaceVariant, fontWeight: '400', marginTop: 1 },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.xs },
  inputBox: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: { flex: 1, ...typography.bodyMd, color: colors.onSurface },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLabel: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  summaryValue: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  grandLabel: { ...typography.titleLg, color: colors.onSurface, fontSize: 16 },
  grandValue: { ...typography.titleLg, color: colors.primary, fontWeight: '700' },
  bookBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.sm,
  },
  bookBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
