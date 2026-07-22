import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function GenomicsReportScreen() {
  const router = useRouter();

  const [traits] = useState([
    { gene: 'CYP2C19', category: 'Pharmacogenomics', risk: 'Normal Metabolizer', detail: 'Standard dosage responsiveness for Clopidogrel & Omeprazole.', color: colors.success },
    { gene: 'MTHFR C677T', category: 'Folate Metabolism', risk: 'Heterozygous (1 Copy)', detail: 'Slightly reduced folate conversion; Methylated B-complex recommended.', color: '#F59E0B' },
    { gene: 'APOE-ε3/ε3', category: 'Cardiovascular Risk', risk: 'Typical Risk Profile', detail: 'Neutral hereditary risk for late-onset lipid imbalance.', color: colors.primaryContainer },
  ]);

  const handleDownloadGenomicPDF = () => {
    Alert.alert('Genomic Raw Data Export', 'Preparing 23andMe / Whole Genome Sequencing VCF file download for genetic counselor...');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Genomics & Biomarkers</Text>
        <TouchableOpacity onPress={handleDownloadGenomicPDF} style={styles.backBtn}>
          <MaterialIcons name="file-download" size={24} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* DNA Header Banner */}
        <View style={styles.dnaCard}>
          <FontAwesome5 name="dna" size={32} color={colors.white} />
          <View style={styles.dnaMeta}>
            <Text style={styles.dnaTitle}>Whole Genome Sequencing Report</Text>
            <Text style={styles.dnaSub}>Sequenced by Illumina NovaSeq 6000 • 30x Depth Coverage</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Key Pharmacogenomic Markers</Text>

        {traits.map((t, idx) => (
          <View key={idx} style={styles.traitCard}>
            <View style={styles.traitHeader}>
              <View>
                <Text style={styles.geneName}>{t.gene}</Text>
                <Text style={styles.geneCat}>{t.category}</Text>
              </View>
              <View style={[styles.riskPill, { backgroundColor: `${t.color}15` }]}>
                <Text style={[styles.riskText, { color: t.color }]}>{t.risk}</Text>
              </View>
            </View>
            <Text style={styles.geneDetail}>{t.detail}</Text>
          </View>
        ))}

        <TouchableOpacity style={styles.counselorBtn} onPress={() => Alert.alert('Book Genetic Counselor', 'Connecting with Dr. Evelyn Nankya (Lead Medical Geneticist)...')}>
          <Ionicons name="people" size={20} color={colors.white} />
          <Text style={styles.counselorBtnText}>Consult Genetic Counselor</Text>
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
  dnaCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.sm,
  },
  dnaMeta: {
    flex: 1,
  },
  dnaTitle: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.white,
  },
  dnaSub: {
    ...typography.bodySm,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  traitCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
    gap: spacing.xs,
  },
  traitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  geneName: {
    ...typography.titleMd,
    fontWeight: '800',
    color: colors.onSurface,
  },
  geneCat: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  riskPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.full,
  },
  riskText: {
    ...typography.labelSm,
    fontWeight: '700',
  },
  geneDetail: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 18,
    marginTop: 4,
  },
  counselorBtn: {
    height: 52,
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  counselorBtnText: {
    ...typography.labelLg,
    color: colors.white,
    fontWeight: '700',
  },
});
