import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { typography, spacing, radii, shadows } from '../../../theme';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { mockNormalLabResult, mockCriticalLabResult } from '../../../mocks/data';
import { LabResult, LabTestItem } from '../../../types';
import * as Sharing from 'expo-sharing';

export default function LabResultDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();

  const labData: LabResult =
    id === 'lab-001' ? mockNormalLabResult : mockCriticalLabResult;

  const isCritical = labData.isCritical;

  const handleShare = async () => {
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert('Share Lab Result', `${labData.testName}: ${labData.summary}`);
        return;
      }
      Alert.alert('Share Lab Result', `Sharing result summary for ${labData.testName} (${labData.date})`);
    } catch (e) {
      Alert.alert('Lab Result Summary', `${labData.testName}\nDate: ${labData.date}\nSummary: ${labData.summary}`);
    }
  };

  const handleDownloadPdf = () => {
    Alert.alert(
      'Exporting PDF',
      `Full clinical report for ${labData.testName} is downloading to your device storage.`,
      [{ text: 'OK' }]
    );
  };

  const handleAskDoctor = () => {
    router.push({
      pathname: '/care/consultation-chat' as any,
      params: { subject: `Lab Result: ${labData.testName}` },
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.outlineVariant }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.onSurface }]}>Lab Result Details</Text>
        <TouchableOpacity style={styles.backButton} onPress={handleShare}>
          <MaterialIcons name="share" size={22} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Main Overview Banner */}
        <View style={[styles.overviewCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }, isCritical && styles.overviewCardCritical]}>
          <View style={styles.titleRow}>
            <View>
              <Text style={[styles.categoryText, { color: colors.outline }]}>{labData.category}</Text>
              <Text style={[styles.testTitle, { color: colors.onSurface }]}>{labData.testName}</Text>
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

          <View style={[styles.metaRow, { borderTopColor: colors.surfaceContainerLow }]}>
            <View style={styles.metaItem}>
              <MaterialIcons name="event" size={16} color={colors.outline} />
              <Text style={[styles.metaText, { color: colors.onSurfaceVariant }]}>{labData.date}</Text>
            </View>
            {labData.reviewedBy && (
              <View style={styles.metaItem}>
                <MaterialIcons name="verified-user" size={16} color={colors.outline} />
                <Text style={[styles.metaText, { color: colors.onSurfaceVariant }]}>{labData.reviewedBy}</Text>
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
              <Text style={[styles.alertBody, { color: colors.onSurfaceVariant }]}>
                Serum Potassium is elevated (6.2 mmol/L). Your doctor has been notified and may adjust your prescription.
              </Text>
            </View>
          </View>
        )}

        {/* Detailed Test Items */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Test Component Breakdowns</Text>

          <View style={[styles.tableCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}>
            <View style={[styles.tableHeaderRow, { backgroundColor: colors.surfaceContainerLow, borderBottomColor: colors.outlineVariant }]}>
              <Text style={[styles.thCell, { flex: 2, color: colors.outline }]}>Parameter</Text>
              <Text style={[styles.thCell, { flex: 1.5, textAlign: 'right', color: colors.outline }]}>Result</Text>
              <Text style={[styles.thCell, { flex: 2, textAlign: 'right', color: colors.outline }]}>Reference</Text>
            </View>

            {labData.results?.map((item: LabTestItem, index: number) => {
              const itemIsCritical = item.status === 'critical';
              const itemIsHigh = item.status === 'high';

              return (
                <View key={index} style={[styles.tableBodyRow, { borderBottomColor: colors.surfaceContainerLow }]}>
                  <View style={{ flex: 2 }}>
                    <Text style={[styles.itemName, { color: colors.onSurface }]}>{item.name}</Text>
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
                        { color: colors.onSurface },
                        (itemIsCritical || itemIsHigh) && styles.itemValueHighlight,
                      ]}
                    >
                      {item.value}
                    </Text>
                    <Text style={[styles.itemUnit, { color: colors.outline }]}>{item.unit}</Text>
                  </View>

                  <View style={{ flex: 2, alignItems: 'flex-end' }}>
                    <Text style={[styles.itemRange, { color: colors.onSurfaceVariant }]}>{item.referenceRange}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Doctor Summary Note */}
        {labData.summary && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Clinical Summary</Text>
            <View style={[styles.summaryCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}>
              <View style={styles.summaryHeader}>
                <MaterialIcons name="assignment-ind" size={20} color={colors.primaryContainer} />
                <Text style={[styles.summaryAuthor, { color: colors.primaryContainer }]}>{labData.reviewedBy || 'Attending Physician'}</Text>
              </View>
              <Text style={[styles.summaryText, { color: colors.onSurfaceVariant }]}>{labData.summary}</Text>
            </View>
          </View>
        )}

        {/* Download & Actions CTA */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={[styles.secondaryBtn, { borderColor: colors.primaryContainer }]} onPress={handleDownloadPdf}>
            <MaterialIcons name="download" size={18} color={colors.primaryContainer} />
            <Text style={[styles.secondaryBtnText, { color: colors.primaryContainer }]}>Download PDF</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.primaryBtn, { backgroundColor: colors.primaryContainer }]} onPress={handleAskDoctor}>
            <MaterialIcons name="chat" size={18} color={colors.white} />
            <Text style={[styles.primaryBtnText, { color: colors.white }]}>Ask Doctor</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  overviewCard: {
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1,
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
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  testTitle: {
    ...typography.headlineLgMobile,
    fontSize: 22,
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
    color: '#12B76A',
  },
  statusTextCritical: {
    color: '#D92D20',
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    borderTopWidth: 1,
    paddingTop: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaText: {
    ...typography.bodySm,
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
    color: '#D92D20',
    marginBottom: spacing.xxs,
  },
  alertBody: {
    ...typography.bodySm,
    lineHeight: 18,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    ...typography.titleMd,
  },
  tableCard: {
    borderRadius: radii.xl,
    borderWidth: 1,
    overflow: 'hidden',
    ...shadows.sm,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
  thCell: {
    ...typography.labelSm,
    textTransform: 'uppercase',
    fontSize: 11,
  },
  tableBodyRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  itemName: {
    ...typography.titleMd,
    fontSize: 14,
  },
  itemStatusText: {
    ...typography.labelSm,
    fontSize: 10,
    color: '#12B76A',
    marginTop: 2,
  },
  itemValue: {
    ...typography.titleLg,
    fontSize: 16,
  },
  itemValueHighlight: {
    color: '#D92D20',
    fontWeight: '800',
  },
  itemUnit: {
    ...typography.labelSm,
    fontSize: 11,
  },
  itemRange: {
    ...typography.bodySm,
    fontSize: 13,
  },
  summaryCard: {
    borderRadius: radii.xl,
    padding: spacing.md,
    borderWidth: 1,
    gap: spacing.xs,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  summaryAuthor: {
    ...typography.labelMd,
  },
  summaryText: {
    ...typography.bodyMd,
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
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  secondaryBtnText: {
    ...typography.labelMd,
  },
  primaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
    ...shadows.sm,
  },
  primaryBtnText: {
    ...typography.labelMd,
  },
});
