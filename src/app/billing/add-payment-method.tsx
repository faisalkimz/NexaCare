import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function AddPaymentMethodScreen() {
  const router = useRouter();
  const [methodType, setMethodType] = useState<'card' | 'momo' | 'insurance'>('momo');
  const [phone, setPhone] = useState('+256 770 123456');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('883');

  const handleSave = () => {
    Alert.alert('Payment Method Added', `Successfully verified and linked your ${methodType.toUpperCase()} payment source to NexaCare billing.`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Payment Method</Text>
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Select Payment Type</Text>
        
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[styles.typeCard, methodType === 'momo' && styles.typeCardSelected]}
            onPress={() => setMethodType('momo')}
          >
            <FontAwesome5 name="mobile-alt" size={24} color={methodType === 'momo' ? colors.primaryContainer : colors.onSurfaceVariant} />
            <Text style={[styles.typeText, methodType === 'momo' && styles.typeTextSelected]}>Mobile Money</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.typeCard, methodType === 'card' && styles.typeCardSelected]}
            onPress={() => setMethodType('card')}
          >
            <FontAwesome5 name="credit-card" size={24} color={methodType === 'card' ? colors.primaryContainer : colors.onSurfaceVariant} />
            <Text style={[styles.typeText, methodType === 'card' && styles.typeTextSelected]}>Credit Card</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.typeCard, methodType === 'insurance' && styles.typeCardSelected]}
            onPress={() => setMethodType('insurance')}
          >
            <Ionicons name="shield-checkmark" size={24} color={methodType === 'insurance' ? colors.primaryContainer : colors.onSurfaceVariant} />
            <Text style={[styles.typeText, methodType === 'insurance' && styles.typeTextSelected]}>Insurance</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formCard}>
          {methodType === 'momo' && (
            <View style={styles.formField}>
              <Text style={styles.label}>MTN / Airtel Mobile Number</Text>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
              <Text style={styles.helperText}>USSD prompt will be dispatched directly to your mobile phone for instant payment pin authorization.</Text>
            </View>
          )}

          {methodType === 'card' && (
            <View style={styles.formGap}>
              <View style={styles.formField}>
                <Text style={styles.label}>Card Number</Text>
                <TextInput style={styles.input} value={cardNumber} onChangeText={setCardNumber} />
              </View>
              <View style={styles.rowFields}>
                <View style={[styles.formField, { flex: 1 }]}>
                  <Text style={styles.label}>Expiry (MM/YY)</Text>
                  <TextInput style={styles.input} value={cardExpiry} onChangeText={setCardExpiry} />
                </View>
                <View style={[styles.formField, { flex: 1 }]}>
                  <Text style={styles.label}>CVC / CVV</Text>
                  <TextInput style={styles.input} value={cardCvc} onChangeText={setCardCvc} secureTextEntry />
                </View>
              </View>
            </View>
          )}

          {methodType === 'insurance' && (
            <View style={styles.formField}>
              <Text style={styles.label}>Insurance Direct Billing Policy ID</Text>
              <TextInput style={styles.input} value="UG-HEALTH-88392-A" />
              <Text style={styles.helperText}>Claims will be pre-authorized and directly billed to your corporate insurance policy.</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.saveActionBtn} onPress={handleSave}>
          <MaterialIcons name="lock" size={18} color={colors.white} />
          <Text style={styles.saveActionText}>Securely Link Payment Method</Text>
        </TouchableOpacity>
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
  saveBtn: {
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  saveBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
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
  typeSelector: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  typeCardSelected: {
    borderColor: colors.primaryContainer,
    backgroundColor: 'rgba(14, 116, 144, 0.05)',
  },
  typeText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontWeight: '600',
  },
  typeTextSelected: {
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  formGap: {
    gap: spacing.md,
  },
  formField: {
    gap: spacing.xxs,
  },
  rowFields: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  label: {
    ...typography.labelLg,
    fontWeight: '700',
    color: colors.onSurface,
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
  helperText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
    lineHeight: 18,
  },
  saveActionBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  saveActionText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
