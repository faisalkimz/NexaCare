import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Svg, { Rect, Path, Circle, Text as SvgText } from 'react-native-svg';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function VitalsAnalyticsScreen() {
  const router = useRouter();
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D'>('7D');

  const handleExportPDF = () => {
    Alert.alert('Generating Medical Report', 'Preparing official 30-day vitals trends PDF report for Dr. Daniel Okello. Downloading...');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vitals Analytics</Text>
        <TouchableOpacity onPress={handleExportPDF} style={styles.backBtn}>
          <MaterialIcons name="picture-as-pdf" size={24} color={colors.error} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Timeframe selector */}
        <View style={styles.timeframeRow}>
          {(['7D', '30D', '90D'] as const).map((tf) => (
            <TouchableOpacity
              key={tf}
              style={[styles.tfBtn, timeframe === tf && styles.tfBtnActive]}
              onPress={() => setTimeframe(tf)}
            >
              <Text style={[styles.tfBtnText, timeframe === tf && styles.tfBtnTextActive]}>{tf}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* BP Trend Graph */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Blood Pressure Trend (Systolic / Diastolic)</Text>
          <Text style={styles.chartSub}>Weekly Avg: 118/78 mmHg (Normal Range)</Text>
          
          <Svg width="100%" height="160" viewBox="0 0 300 160">
            {/* Grid lines */}
            <Path d="M0,30 L300,30" stroke="#E2E8F0" strokeDasharray="4,4" />
            <Path d="M0,80 L300,80" stroke="#E2E8F0" strokeDasharray="4,4" />
            <Path d="M0,130 L300,130" stroke="#E2E8F0" strokeDasharray="4,4" />

            {/* Systolic Line (Top) */}
            <Path
              d="M 20,40 L 70,35 L 120,50 L 170,30 L 220,45 L 270,38"
              fill="none"
              stroke={colors.primaryContainer}
              strokeWidth="3"
            />
            {/* Diastolic Line (Bottom) */}
            <Path
              d="M 20,95 L 70,90 L 120,105 L 170,85 L 220,100 L 270,92"
              fill="none"
              stroke={colors.secondary}
              strokeWidth="3"
            />

            {/* Data points */}
            <Circle cx="270" cy="38" r="5" fill={colors.primaryContainer} />
            <Circle cx="270" cy="92" r="5" fill={colors.secondary} />
            
            <SvgText x="270" y="24" fontSize="10" fill={colors.primaryContainer} fontWeight="bold" textAnchor="middle">120</SvgText>
            <SvgText x="270" y="112" fontSize="10" fill={colors.secondary} fontWeight="bold" textAnchor="middle">80</SvgText>
          </Svg>
          
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: colors.primaryContainer }]} />
              <Text style={styles.legendText}>Systolic</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: colors.secondary }]} />
              <Text style={styles.legendText}>Diastolic</Text>
            </View>
          </View>
        </View>

        {/* Heart Rate & SpO2 Summary Cards */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="heart" size={24} color={colors.error} />
            <Text style={styles.statLabel}>Heart Rate</Text>
            <Text style={styles.statVal}>71 bpm</Text>
            <Text style={styles.statNote}>Avg Resting</Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="stats-chart" size={24} color={colors.secondary} />
            <Text style={styles.statLabel}>SpO2</Text>
            <Text style={styles.statVal}>98.5%</Text>
            <Text style={styles.statNote}>Optimal Oxygenation</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.exportBtn} onPress={handleExportPDF}>
          <MaterialIcons name="picture-as-pdf" size={20} color={colors.white} />
          <Text style={styles.exportBtnText}>Download Full Report (PDF)</Text>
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
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  timeframeRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainer,
    borderRadius: radii.full,
    padding: 4,
  },
  tfBtn: {
    flex: 1,
    paddingVertical: spacing.xs,
    alignItems: 'center',
    borderRadius: radii.full,
  },
  tfBtnActive: {
    backgroundColor: colors.white,
    ...shadows.sm,
  },
  tfBtnText: {
    ...typography.labelLg,
    color: colors.onSurfaceVariant,
  },
  tfBtnTextActive: {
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
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xxs,
  },
  statLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  statVal: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.onSurface,
  },
  statNote: {
    ...typography.labelSm,
    color: colors.success,
    fontWeight: '600',
  },
  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    height: 50,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    marginTop: spacing.sm,
  },
  exportBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
