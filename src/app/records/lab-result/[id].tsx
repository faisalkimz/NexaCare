import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../../theme';
import { mockNormalLabResult, mockCriticalLabResult } from '../../../mocks/data';
import { LabResult, LabTestItem } from '../../../types';

export default function LabResultDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Determine lab result based on route param or default to critical demo
  const labData: LabResult =
    id === 'lab-001' ? mockNormalLabResult : mockCriticalLabResult;

  const isCritical = labData.isCritical;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lab Result Details</Text>
        <TouchableOpacity style={styles.backButton}>
          <MaterialIcons name="share" size={22} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Main Overview Banner */}
        <View style={[styles.overviewCard, isCritical && styles.overviewCardCritical]}>
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.categoryText}>{labData.category}</Text>
              <Text style={styles.testTitle}>{labData.testName}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                isCritical ? styles.statusBadgeCritical : styles.statusBadgeReviewed,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  isCritical ? styles.statusTextCritical : styles.statusTextReviewed,
                ]}
              >
                {isCritical ? 'Attention Required' : 'Normal / Reviewed'}
              </Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <MaterialIcons name="event" size={16} color={colors.outline} />
              <Text style={styles.metaText}>{labData.date}</Text>
            </View>
            {labData.reviewedBy && (
              <View style={styles.metaItem}>
                <MaterialIcons name="verified-user" size={16} color={colors.outline} />
                <Text style={styles.metaText}>{labData.reviewedBy}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Critical Alert Box (if applicable) */}
        {isCritical && (
          <View style={styles.alertBox}>
            <MaterialIcons name="warning" size={24} color={colors.critical} />
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>Critical Value Detected</Text>
              <Text style={styles.alertBody}>
                Serum Potassium is elevated (6.2 mmol/L). Your doctor has been notified and may adjust your prescription.
              </Text>
            </View>
          </View>
        )}

        {/* Detailed Test Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Test Component Breakdowns</Text>

          <View style={styles.tableCard}>
            <View style={styles.tableHeaderRow}>
              <Text style={[styles.thCell, { flex: 2 }]}>Parameter</Text>
              <Text style={[styles.thCell, { flex: 1.5, textAlign: 'right' }]}>Result</Text>
              <Text style={[styles.thCell, { flex: 2, textAlign: 'right' }]}>Reference</Text>
            </View>

            {labData.results?.map((item: LabTestItem, index: number) => {
              const itemIsCritical = item.status === 'critical';
              const itemIsHigh = item.status === 'high';

              return (
                <View key={index} style={styles.tableBodyRow}>
                  <View style={{ flex: 2 }}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text
                      style={[
                        styles.itemStatusText,
                        itemIsCritical && { color: colors.critical },
                        itemIsHigh && { color: colors.warning },
                      ]}
                    >
                      {item.status.toUpperCase()}
                    </Text>
                  </View>

                  <View style={{ flex: 1.5, alignItems: 'flex-end' }}>
                    <Text
                      style={[
                        styles.itemValue,
                        (itemIsCritical || itemIsHigh) && styles.itemValueHighlight,
                      ]}
                    >
                      {item.value}
                    </Text>
                    <Text style={styles.itemUnit}>{item.unit}</Text>
                  </View>

                  <View style={{ flex: 2, alignItems: 'flex-end' }}>
                    <Text style={styles.itemRange}>{item.referenceRange}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Doctor Summary Note */}
        {labData.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Clinical Summary</Text>
            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <MaterialIcons name="assignment-ind" size={20} color={colors.primaryContainer} />
                <Text style={styles.summaryAuthor}>{labData.reviewedBy || 'Attending Physician'}</Text>
              </View>
              <Text style={styles.summaryText}>{labData.summary}</Text>
            </View>
          </View>
        )}

        {/* Download & Actions CTA */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.secondaryBtn}>
            <MaterialIcons name="download" size={18} color={colors.primaryContainer} />
            <Text style={styles.secondaryBtnText}>Download PDF</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryBtn}>
            <MaterialIcons name="chat" size={18} color={colors.white} />
            <Text style={styles.primaryBtnText}>Ask Doctor</Text>
          </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  overviewCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: spacing.md,
    ...shadows.sm,
  },
  overviewCardCritical: {
    borderColor: 'rgba(217, 45, 32, 0.4)',
    backgroundColor: '#FFF8F8',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  categoryText: {
    ...typography.labelSm,
    color: colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  testTitle: {
    ...typography.headlineLgMobile,
    fontSize: 22,
    color: colors.onSurface,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  statusBadgeReviewed: {
    backgroundColor: 'rgba(18, 183, 106, 0.12)',
  },
  statusBadgeCritical: {
    backgroundColor: 'rgba(217, 45, 32, 0.12)',
  },
  statusText: {
    ...typography.labelSm,
    fontSize: 11,
  },
  statusTextReviewed: {
    color: colors.success,
  },
  statusTextCritical: {
    color: colors.critical,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerLow,
    paddingTop: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontSize: 13,
  },
  alertBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(217, 45, 32, 0.08)',
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(217, 45, 32, 0.2)',
    gap: spacing.md,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    ...typography.titleMd,
    fontSize: 15,
    color: colors.critical,
    marginBottom: spacing.xxs,
  },
  alertBody: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 18,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  tableCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    overflow: 'hidden',
    ...shadows.sm,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  thCell: {
    ...typography.labelSm,
    color: colors.outline,
    textTransform: 'uppercase',
    fontSize: 11,
  },
  tableBodyRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceContainerLow,
    alignItems: 'center',
  },
  itemName: {
    ...typography.titleMd,
    fontSize: 14,
    color: colors.onSurface,
  },
  itemStatusText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.success,
    marginTop: 2,
  },
  itemValue: {
    ...typography.titleLg,
    fontSize: 16,
    color: colors.onSurface,
  },
  itemValueHighlight: {
    color: colors.critical,
    fontWeight: '800',
  },
  itemUnit: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.outline,
  },
  itemRange: {
    ...typography.bodySm,
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },
  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    gap: spacing.xs,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  summaryAuthor: {
    ...typography.labelMd,
    color: colors.primaryContainer,
  },
  summaryText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    lineHeight: 22,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  secondaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: radii.full,
    borderWidth: 1.5,
    borderColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  secondaryBtnText: {
    ...typography.labelMd,
    color: colors.primaryContainer,
  },
  primaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: radii.full,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
    ...shadows.sm,
  },
  primaryBtnText: {
    ...typography.labelMd,
    color: colors.white,
  },
});
