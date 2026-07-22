import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Svg, { Path, Circle, Text as SvgText } from 'react-native-svg';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function GrowthChartScreen() {
  const router = useRouter();
  const [metric, setMetric] = useState<'Weight' | 'Height' | 'Head'>('Weight');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>WHO Child Growth Curve</Text>
        <TouchableOpacity onPress={() => Alert.alert('Log Measurement', 'Adding child height/weight entry...')} style={styles.backBtn}>
          <MaterialIcons name="add" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Child Profile Info */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <FontAwesome5 name="baby" size={24} color={colors.primaryContainer} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.childName}>Malik Ssentongo Jr.</Text>
            <Text style={styles.childSub}>Age: 8 Years • 50th Percentile WHO Curve</Text>
          </View>
        </View>

        {/* Metric Selector */}
        <View style={styles.selectorRow}>
          {(['Weight', 'Height', 'Head'] as const).map((m) => (
            <TouchableOpacity
              key={m}
              style={[styles.selBtn, metric === m && styles.selBtnActive]}
              onPress={() => setMetric(m)}
            >
              <Text style={[styles.selBtnText, metric === m && styles.selBtnTextActive]}>{m}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Chart View */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>{metric} Percentile Curve (WHO Standards)</Text>
          <Text style={styles.chartSub}>Current: 26.5 kg (54th Percentile)</Text>

          <Svg width="100%" height="160" viewBox="0 0 300 160">
            {/* 97th percentile upper limit */}
            <Path d="M 20,20 Q 150,40 280,30" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3,3" />
            {/* 50th percentile target */}
            <Path d="M 20,70 Q 150,80 280,65" fill="none" stroke={colors.primaryContainer} strokeWidth="3" />
            {/* 3rd percentile lower limit */}
            <Path d="M 20,120 Q 150,130 280,115" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3,3" />

            <Circle cx="220" cy="68" r="6" fill={colors.secondary} />
            <SvgText x="220" y="52" fontSize="10" fill={colors.onSurface} fontWeight="bold" textAnchor="middle">26.5 kg</SvgText>
          </Svg>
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
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(14, 116, 144, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  childName: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  childSub: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  selectorRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainer,
    borderRadius: radii.full,
    padding: 4,
  },
  selBtn: {
    flex: 1,
    paddingVertical: spacing.xs,
    alignItems: 'center',
    borderRadius: radii.full,
  },
  selBtnActive: {
    backgroundColor: colors.white,
    ...shadows.sm,
  },
  selBtnText: {
    ...typography.labelLg,
    color: colors.onSurfaceVariant,
  },
  selBtnTextActive: {
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  chartCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  chartTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
  },
  chartSub: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.md,
  },
});
