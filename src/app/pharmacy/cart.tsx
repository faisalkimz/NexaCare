import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface CartItem {
  id: string;
  name: string;
  dosage: string;
  price: number;
  quantity: number;
  prescribed: boolean;
}

export default function PharmacyCartScreen() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: '1', name: 'Amlodipine Besylate', dosage: '5mg', price: 15000, quantity: 1, prescribed: true },
    { id: '2', name: 'Paracetamol (OTC)', dosage: '500mg', price: 5000, quantity: 2, prescribed: false },
    { id: '3', name: 'Vitamin C Supplement', dosage: '1000mg', price: 12000, quantity: 1, prescribed: false },
  ]);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const grossTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = couponApplied ? grossTotal * 0.1 : 0;
  const netTotal = grossTotal - discount;

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'NEXACARE10') {
      setCouponApplied(true);
      Alert.alert('Coupon Applied', '10% discount has been successfully applied to your cart.');
    } else {
      Alert.alert('Invalid Coupon', 'Please enter a valid coupon code (e.g. NEXACARE10).');
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Your pharmacy cart is empty.');
      return;
    }
    Alert.alert(
      'Checkout Successful',
      `Your pharmacy order has been submitted. Total amount: UGX ${netTotal.toLocaleString()}.`,
      [{ text: 'View Receipt', onPress: () => router.replace('/billing/receipt' as any) }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pharmacy Cart</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Cart items list */}
        <Text style={styles.sectionTitle}>YOUR ITEMS</Text>
        <View style={styles.card}>
          {cartItems.length === 0 ? (
            <Text style={styles.emptyText}>Your cart is empty.</Text>
          ) : (
            cartItems.map((item, idx) => (
              <View key={item.id}>
                <View style={styles.itemRow}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.itemNameRow}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      {item.prescribed && (
                        <View style={styles.prescribedBadge}>
                          <Text style={styles.prescribedBadgeText}>Rx</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.itemDose}>{item.dosage}</Text>
                    <Text style={styles.itemPrice}>UGX {item.price.toLocaleString()}</Text>
                  </View>

                  <View style={styles.qtyContainer}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, -1)}>
                      <MaterialIcons name="remove" size={16} color={colors.onSurface} />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{item.quantity}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, 1)}>
                      <MaterialIcons name="add" size={16} color={colors.onSurface} />
                    </TouchableOpacity>
                  </View>
                </View>
                {idx < cartItems.length - 1 && <View style={styles.divider} />}
              </View>
            ))
          )}
        </View>

        {/* Promo code */}
        <Text style={styles.sectionTitle}>PROMO / COUPON</Text>
        <View style={styles.card}>
          <View style={styles.couponRow}>
            <TextInput
              style={styles.couponInput}
              placeholder="Enter Coupon Code (NEXACARE10)"
              placeholderTextColor={colors.outline}
              value={coupon}
              onChangeText={setCoupon}
            />
            <TouchableOpacity style={styles.couponApplyBtn} onPress={handleApplyCoupon}>
              <Text style={styles.couponApplyText}>Apply</Text>
            </TouchableOpacity>
          </View>
          {couponApplied && <Text style={styles.appliedText}>✓ NEXACARE10 applied (10% discount)</Text>}
        </View>

        {/* Order Summary */}
        <Text style={styles.sectionTitle}>ORDER SUMMARY</Text>
        <View style={styles.card}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>UGX {grossTotal.toLocaleString()}</Text>
          </View>
          {couponApplied && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount</Text>
              <Text style={[styles.summaryValue, { color: colors.secondary }]}>- UGX {discount.toLocaleString()}</Text>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Dispensing Fee</Text>
            <Text style={styles.summaryValue}>UGX 2,000</Text>
          </View>
          <View style={styles.thickDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.grandLabel}>Estimated Total</Text>
            <Text style={styles.grandValue}>UGX {(netTotal + 2000).toLocaleString()}</Text>
          </View>
        </View>

        {/* Checkout button */}
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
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
  sectionTitle: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.outlineVariant, ...shadows.sm },
  emptyText: { ...typography.bodyMd, color: colors.onSurfaceVariant, textAlign: 'center', paddingVertical: spacing.lg },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  itemNameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  itemName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  prescribedBadge: { backgroundColor: 'rgba(186, 26, 26, 0.08)', paddingHorizontal: 6, paddingVertical: 1, borderRadius: radii.xs },
  prescribedBadgeText: { ...typography.labelSm, color: colors.error, fontWeight: '700', fontSize: 10 },
  itemDose: { ...typography.bodySm, color: colors.onSurfaceVariant, marginTop: 2 },
  itemPrice: { ...typography.labelMd, color: colors.primary, fontWeight: '700', marginTop: 4 },
  qtyContainer: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderWidth: 1, borderColor: colors.outlineVariant, borderRadius: radii.sm, padding: 4 },
  qtyBtn: { width: 28, height: 28, borderRadius: radii.xs, backgroundColor: colors.surfaceContainerLow, alignItems: 'center', justifyContent: 'center' },
  qtyText: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh, marginVertical: spacing.md },
  couponRow: { flexDirection: 'row', gap: spacing.sm },
  couponInput: { flex: 1, borderWidth: 1, borderColor: colors.outlineVariant, borderRadius: radii.sm, paddingHorizontal: spacing.md, height: 44, ...typography.bodyMd },
  couponApplyBtn: { height: 44, backgroundColor: colors.primary, borderRadius: radii.sm, paddingHorizontal: spacing.lg, alignItems: 'center', justifyContent: 'center' },
  couponApplyText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  appliedText: { ...typography.labelSm, color: colors.secondary, marginTop: spacing.xs, fontWeight: '600' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  summaryLabel: { ...typography.bodyMd, color: colors.onSurfaceVariant },
  summaryValue: { ...typography.labelMd, color: colors.onSurface, fontWeight: '600' },
  thickDivider: { height: 1, backgroundColor: colors.outlineVariant, marginVertical: spacing.md, opacity: 0.5 },
  grandLabel: { ...typography.titleLg, color: colors.onSurface, fontSize: 16 },
  grandValue: { ...typography.titleLg, color: colors.primary, fontWeight: '700' },
  checkoutBtn: {
    height: 52, backgroundColor: colors.primary, borderRadius: radii.md, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.sm,
  },
  checkoutBtnText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
});
