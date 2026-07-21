import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface PharmacyItem {
  id: string;
  name: string;
  category: 'Prescription' | 'Pain Relief' | 'Wellness' | 'First Aid';
  price: number; // in UGX
  unit: string;
  requiresRx: boolean;
  inStock: boolean;
}

export default function PharmacyHubScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Prescription' | 'Pain Relief' | 'Wellness'>('All');
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  const pharmacyItems: PharmacyItem[] = [
    { id: 'ph-01', name: 'Amlodipine 5 mg', category: 'Prescription', price: 15000, unit: '30 tablets', requiresRx: true, inStock: true },
    { id: 'ph-02', name: 'Losartan 50 mg', category: 'Prescription', price: 22000, unit: '30 tablets', requiresRx: true, inStock: true },
    { id: 'ph-03', name: 'Paracetamol 500 mg', category: 'Pain Relief', price: 3000, unit: '20 tablets', requiresRx: false, inStock: true },
    { id: 'ph-04', name: 'Ibuprofen 400 mg', category: 'Pain Relief', price: 4500, unit: '20 tablets', requiresRx: false, inStock: true },
    { id: 'ph-05', name: 'Vitamin C 1000 mg', category: 'Wellness', price: 18000, unit: '30 chewables', requiresRx: false, inStock: true },
    { id: 'ph-06', name: 'Multivitamin Complex', category: 'Wellness', price: 25000, unit: '60 capsules', requiresRx: false, inStock: true },
    { id: 'ph-07', name: 'Antiseptic Bandages', category: 'First Aid', price: 5000, unit: 'Box of 50', requiresRx: false, inStock: true },
  ];

  const handleAddToCart = (id: string) => {
    setCart((prev: { [key: string]: number }) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev: { [key: string]: number }) => {
      const copy = { ...prev };
      if (copy[id] <= 1) {
        delete copy[id];
      } else {
        copy[id] -= 1;
      }
      return copy;
    });
  };

  const totalCartItems = Object.values(cart).reduce((sum: number, val: number) => sum + val, 0);
  const totalCartPrice = Object.entries(cart).reduce((sum: number, [id, qty]: [string, number]) => {
    const item = pharmacyItems.find((p) => p.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const filteredItems = pharmacyItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Online Pharmacy</Text>
        <TouchableOpacity style={styles.backBtn}>
          <View style={styles.cartIconWrapper}>
            <MaterialIcons name="shopping-cart" size={22} color={colors.primaryContainer} />
            {totalCartItems > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{totalCartItems}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={20} color={colors.outline} style={{ marginRight: spacing.xs }} />
          <TextInput
            placeholder="Search medicine, vitamins, wellness..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Order tracking state card */}
        <View style={styles.trackingCard}>
          <View style={styles.trackingHeader}>
            <MaterialIcons name="local-shipping" size={20} color={colors.secondary} />
            <Text style={styles.trackingTitle}>Active Delivery: Order #NX-9428</Text>
          </View>
          <Text style={styles.trackingDetails}>Status: Out for Delivery • ETA 24 mins</Text>
          {/* Visual tracking timeline */}
          <View style={styles.timelineRow}>
            <View style={[styles.timelineNode, styles.nodeActive]} />
            <View style={[styles.timelineLine, styles.lineActive]} />
            <View style={[styles.timelineNode, styles.nodeActive]} />
            <View style={[styles.timelineLine, styles.lineActive]} />
            <View style={[styles.timelineNode, styles.nodeActive]} />
            <View style={styles.timelineLine} />
            <View style={styles.timelineNode} />
          </View>
          <View style={styles.timelineLabels}>
            <Text style={styles.timeLabel}>Placed</Text>
            <Text style={styles.timeLabel}>Packed</Text>
            <Text style={[styles.timeLabel, { color: colors.secondary, fontWeight: '600' }]}>Transit</Text>
            <Text style={styles.timeLabel}>Delivered</Text>
          </View>
        </View>

        {/* Prescription Refill Center */}
        <View style={styles.rxRefillCard}>
          <View style={styles.rxHeader}>
            <View>
              <Text style={styles.rxTitle}>Prescription Refills Available</Text>
              <Text style={styles.rxSubtitle}>Refills pre-authorized by Dr. Okello</Text>
            </View>
            <MaterialIcons name="assignment-turned-in" size={24} color={colors.primaryContainer} />
          </View>
          <View style={styles.rxMedRow}>
            <View>
              <Text style={styles.rxMedName}>Amlodipine 5 mg</Text>
              <Text style={styles.rxMedRefills}>3 refills left • Expires Dec 2026</Text>
            </View>
            <TouchableOpacity style={styles.refillBtn} onPress={() => handleAddToCart('ph-01')}>
              <Text style={styles.refillBtnText}>Order Refill</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Category Filters */}
        <View style={styles.categoriesContainer}>
          {(['All', 'Prescription', 'Pain Relief', 'Wellness'] as const).map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryTab, selectedCategory === cat && styles.categoryTabActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.categoryTabText, selectedCategory === cat && styles.categoryTabTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Catalog Items */}
        <View style={styles.catalogGrid}>
          {filteredItems.map((item) => {
            const qty = cart[item.id] || 0;
            return (
              <View key={item.id} style={styles.itemCard}>
                <View style={styles.cardInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemUnit}>{item.unit}</Text>
                  {item.requiresRx && (
                    <View style={styles.rxRequiredBadge}>
                      <Text style={styles.rxBadgeText}>Rx Required</Text>
                    </View>
                  )}
                  <Text style={styles.itemPrice}>{item.price.toLocaleString()} UGX</Text>
                </View>

                {qty > 0 ? (
                  <View style={styles.qtyControlRow}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => handleRemoveFromCart(item.id)}>
                      <MaterialIcons name="remove" size={16} color={colors.primaryContainer} />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{qty}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => handleAddToCart(item.id)}>
                      <MaterialIcons name="add" size={16} color={colors.primaryContainer} />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity style={styles.addCartBtn} onPress={() => handleAddToCart(item.id)}>
                    <Text style={styles.addCartBtnText}>Add</Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Floating Cart Panel */}
      {totalCartItems > 0 && (
        <View style={styles.floatingCartPanel}>
          <View style={styles.cartPriceCol}>
            <Text style={styles.cartQtyLabel}>{totalCartItems} items in cart</Text>
            <Text style={styles.cartTotalPrice}>{totalCartPrice.toLocaleString()} UGX</Text>
          </View>
          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={() => router.push('/billing' as any)}
          >
            <Text style={styles.checkoutBtnText}>Checkout Now</Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      )}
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
  },
  cartIconWrapper: {
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    right: -6,
    top: -6,
    backgroundColor: colors.error,
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: colors.white,
    fontSize: 9,
    fontWeight: '700',
  },
  searchSection: {
    padding: spacing.lg,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    height: 44,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100, // room for floating cart panel
    gap: spacing.lg,
  },
  trackingCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  trackingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  trackingTitle: {
    ...typography.bodyLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  trackingDetails: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.md,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  timelineNode: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.outlineVariant,
  },
  nodeActive: {
    backgroundColor: colors.secondary,
  },
  timelineLine: {
    flex: 1,
    height: 2,
    backgroundColor: colors.outlineVariant,
  },
  lineActive: {
    backgroundColor: colors.secondary,
  },
  timelineLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  timeLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  rxRefillCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  rxHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  rxTitle: {
    ...typography.bodyLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  rxSubtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  rxMedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderColor: colors.outlineVariant,
  },
  rxMedName: {
    ...typography.bodyMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  rxMedRefills: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  refillBtn: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  refillBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '600',
  },
  categoriesContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  categoryTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.white,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  categoryTabActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  categoryTabText: {
    ...typography.labelLg,
    color: colors.onSurfaceVariant,
  },
  categoryTabTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  catalogGrid: {
    gap: spacing.md,
  },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  cardInfo: {
    flex: 1,
  },
  itemName: {
    ...typography.bodyLg,
    color: colors.onSurface,
    fontWeight: '600',
  },
  itemUnit: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginVertical: 2,
  },
  rxRequiredBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(186, 26, 26, 0.08)',
    paddingHorizontal: spacing.xs,
    paddingVertical: 1,
    borderRadius: radii.xs,
    marginVertical: 2,
  },
  rxBadgeText: {
    ...typography.labelSm,
    color: colors.error,
    fontWeight: '700',
  },
  itemPrice: {
    ...typography.bodyLg,
    color: colors.primaryContainer,
    fontWeight: '700',
    marginTop: 4,
  },
  addCartBtn: {
    borderColor: colors.primaryContainer,
    borderWidth: 1,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
  addCartBtnText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  qtyControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  qtyText: {
    ...typography.bodyLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  floatingCartPanel: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    height: 64,
    backgroundColor: colors.midnightNavy,
    borderRadius: radii.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    ...shadows.navBar,
  },
  cartPriceCol: {
    justifyContent: 'center',
  },
  cartQtyLabel: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  cartTotalPrice: {
    ...typography.titleLg,
    color: colors.white,
    fontWeight: '700',
  },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  checkoutBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
