import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import Svg, { Rect, Circle, Ellipse, Line, Defs, RadialGradient, Stop, Path, Text as SvgText } from 'react-native-svg';

interface ImagingReport {
  id: string;
  procedure: string;
  category: string;
  date: string;
  referredBy: string;
  radiologist: string;
  indication: string;
  findings: string;
  impression: string;
  status: 'Normal' | 'Abnormal' | 'Pending';
}

export default function ImagingReportsScreen() {
  const router = useRouter();
  const [selectedReportId, setSelectedReportId] = useState('img-01');

  const reports: ImagingReport[] = [
    {
      id: 'img-01',
      procedure: 'Chest X-Ray (PA View)',
      category: 'Radiology',
      date: '2026-07-15',
      referredBy: 'Dr. Daniel Okello',
      radiologist: 'Dr. Ronald Mukasa',
      indication: 'Evaluate chronic dry cough and dyspnea on exertion. History of hypertension.',
      findings: 'The lungs are clear without focal consolidation, effusion, or pneumothorax. Bronchovascular markings are within normal limits. The cardiomediastinal contour is normal. Heart size is at the upper limits of normal.',
      impression: 'No acute cardiopulmonary disease. Clear lung fields.',
      status: 'Normal',
    },
    {
      id: 'img-02',
      procedure: 'Echocardiogram (2D)',
      category: 'Cardiology Imaging',
      date: '2026-07-10',
      referredBy: 'Dr. Daniel Okello',
      radiologist: 'Dr. Stella Nakalema',
      indication: 'Assess left ventricular hypertrophy and EF.',
      findings: 'Normal LV cavity size with mild concentric hypertrophy. Normal diastolic filling parameters. EF estimated at 62%. No significant valvular stenosis or regurgitation.',
      impression: 'Mild hypertensive heart disease. Preserved systolic function.',
      status: 'Abnormal',
    },
  ];

  const activeReport = reports.find((r) => r.id === selectedReportId) || reports[0];

  const handleShareReport = async () => {
    try {
      await Share.share({
        message: `NexaCare Imaging Report - ${activeReport.procedure}: Date: ${activeReport.date}. Impression: ${activeReport.impression}.`,
      });
    } catch (error) {
      console.log('Error sharing imaging report:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Imaging Reports</Text>
        <TouchableOpacity onPress={handleShareReport} style={styles.backBtn}>
          <MaterialIcons name="ios-share" size={22} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Horizontal Report Cards list */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.reportListRow}>
          {reports.map((report) => (
            <TouchableOpacity
              key={report.id}
              style={[
                styles.reportTabCard,
                selectedReportId === report.id && styles.reportTabCardActive,
              ]}
              onPress={() => setSelectedReportId(report.id)}
            >
              <View style={styles.tabCardHeader}>
                <MaterialIcons
                  name="settings-overscan"
                  size={20}
                  color={selectedReportId === report.id ? colors.white : colors.primaryContainer}
                />
                <View style={[styles.statusTag, report.status === 'Normal' ? styles.tagNormal : styles.tagAbnormal]}>
                  <Text style={[styles.tagText, report.status === 'Normal' ? styles.textNormal : styles.textAbnormal]}>
                    {report.status}
                  </Text>
                </View>
              </View>
              <Text style={[styles.tabCardTitle, selectedReportId === report.id && styles.textWhite]}>
                {report.procedure}
              </Text>
              <Text style={[styles.tabCardDate, selectedReportId === report.id && styles.textWhiteDim]}>
                {report.date}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Diagnostic Visual Scan film Card */}
        {activeReport.id === 'img-01' && (
          <View style={styles.scanFilmCard}>
            <Text style={styles.scanTitle}>Digital Scan Film (Chest X-Ray)</Text>
            
            {/* Skeletal Chest X-Ray SVG Graphic representing premium image rendering */}
            <View style={styles.xrayImageContainer}>
              <Svg width="100%" height="220" viewBox="0 0 320 220">
                <Defs>
                  <RadialGradient id="grad" cx="50%" cy="50%" rx="50%" ry="50%">
                    <Stop offset="0%" stopColor="#1e293b" stopOpacity="0.8" />
                    <Stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
                  </RadialGradient>
                </Defs>
                
                {/* Background film plate */}
                <Rect x="0" y="0" width="320" height="220" rx="8" fill="url(#grad)" />
                
                {/* Spine representation */}
                <Rect x="156" y="10" width="8" height="200" fill="#cbd5e1" opacity="0.3" rx="4" />
                
                {/* Rib cage lines (Left) */}
                <Ellipse cx="90" cy="110" rx="55" ry="85" fill="none" stroke="#e2e8f0" strokeWidth="2.5" opacity="0.2" />
                <Ellipse cx="90" cy="110" rx="45" ry="70" fill="none" stroke="#e2e8f0" strokeWidth="2" opacity="0.25" />
                <Ellipse cx="90" cy="110" rx="35" ry="55" fill="none" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.2" />
                
                {/* Rib cage lines (Right) */}
                <Ellipse cx="230" cy="110" rx="55" ry="85" fill="none" stroke="#e2e8f0" strokeWidth="2.5" opacity="0.2" />
                <Ellipse cx="230" cy="110" rx="45" ry="70" fill="none" stroke="#e2e8f0" strokeWidth="2" opacity="0.25" />
                <Ellipse cx="230" cy="110" rx="35" ry="55" fill="none" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.2" />

                {/* Heart outline silhouette */}
                <Path
                  d="M130,110 C130,95 160,85 170,110 C180,120 190,140 170,155 C150,170 130,145 130,110 Z"
                  fill="#94a3b8"
                  opacity="0.35"
                />

                {/* Collar bones */}
                <Line x1="40" y1="30" x2="140" y2="40" stroke="#cbd5e1" strokeWidth="4" opacity="0.3" strokeLinecap="round" />
                <Line x1="280" y1="30" x2="180" y2="40" stroke="#cbd5e1" strokeWidth="4" opacity="0.3" strokeLinecap="round" />

                {/* Anatomical Markers */}
                <Circle cx="290" cy="30" r="10" fill="none" stroke="#94a3b8" opacity="0.6" />
                <SvgText x="290" y="33" fontSize="10" fill="#94a3b8" textAnchor="middle" fontWeight="bold" opacity="0.8">R</SvgText>
              </Svg>
            </View>
            <Text style={styles.scanFooterText}>High-resolution medical image. Contrast-enhanced visualization.</Text>
          </View>
        )}

        {/* Report Text Information */}
        <View style={styles.reportDetailsCard}>
          <Text style={styles.sectionHeader}>Imaging Report Details</Text>
          
          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Referred By</Text>
              <Text style={styles.metaValue}>{activeReport.referredBy}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Performing Radiologist</Text>
              <Text style={styles.metaValue}>{activeReport.radiologist}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Date of Study</Text>
              <Text style={styles.metaValue}>{activeReport.date}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Department</Text>
              <Text style={styles.metaValue}>{activeReport.category}</Text>
            </View>
          </View>

          <View style={styles.textSection}>
            <Text style={styles.textLabel}>Clinical Indication</Text>
            <Text style={styles.textBody}>{activeReport.indication}</Text>
          </View>

          <View style={styles.textSection}>
            <Text style={styles.textLabel}>Technical Findings</Text>
            <Text style={styles.textBody}>{activeReport.findings}</Text>
          </View>

          <View style={[styles.textSection, styles.impressionBox]}>
            <Text style={[styles.textLabel, { color: colors.secondary }]}>Diagnostic Impression</Text>
            <Text style={[styles.textBody, { fontWeight: '600' }]}>{activeReport.impression}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionPanel}>
          <TouchableOpacity style={styles.downloadBtn}>
            <MaterialIcons name="file-download" size={20} color={colors.white} />
            <Text style={styles.downloadBtnText}>Download PDF Report</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.messageDoctorBtn} onPress={() => router.push('/messages/conv-001' as any)}>
            <MaterialIcons name="mail-outline" size={20} color={colors.primaryContainer} />
            <Text style={styles.messageDoctorBtnText}>Send to Dr. Okello</Text>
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
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  reportListRow: {
    paddingVertical: spacing.xxs,
    gap: spacing.md,
  },
  reportTabCard: {
    width: 220,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  reportTabCardActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  tabCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statusTag: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 1,
    borderRadius: radii.xs,
  },
  tagNormal: {
    backgroundColor: 'rgba(18, 183, 106, 0.08)',
  },
  tagAbnormal: {
    backgroundColor: 'rgba(247, 144, 9, 0.08)',
  },
  tagText: {
    ...typography.labelSm,
    fontWeight: '700',
  },
  textNormal: {
    color: colors.success,
  },
  textAbnormal: {
    color: colors.warning,
  },
  tabCardTitle: {
    ...typography.bodyLg,
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  tabCardDate: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  textWhite: {
    color: colors.white,
  },
  textWhiteDim: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  scanFilmCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  scanTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  xrayImageContainer: {
    alignItems: 'center',
    backgroundColor: '#0f172a',
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  scanFooterText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  reportDetailsCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  sectionHeader: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  metaItem: {
    width: '45%',
  },
  metaLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginBottom: 2,
  },
  metaValue: {
    ...typography.bodyMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  textSection: {
    marginVertical: spacing.xs,
  },
  textLabel: {
    ...typography.labelLg,
    color: colors.onSurface,
    fontWeight: '700',
    marginBottom: 4,
  },
  textBody: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    lineHeight: 22,
  },
  impressionBox: {
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.md,
    borderRadius: radii.md,
    marginTop: spacing.md,
  },
  actionPanel: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  downloadBtn: {
    height: 48,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  downloadBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
  messageDoctorBtn: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
  },
  messageDoctorBtnText: {
    ...typography.labelLg,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
});
