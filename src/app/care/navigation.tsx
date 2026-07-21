import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import Svg, { Rect, Circle, Text as SvgText, Path } from 'react-native-svg';

export default function IndoorNavigationScreen() {
  const router = useRouter();
  const [selectedFloor, setSelectedFloor] = useState<'Ground' | 'Level 1' | 'Level 2'>('Level 2');

  const directions = [
    { id: 1, text: 'Take elevator/stairs to Level 2', done: true },
    { id: 2, text: 'Turn right after exiting the elevators', done: false },
    { id: 3, text: 'Walk 40m past the nursing station 3A', done: false },
    { id: 4, text: 'Cardiology Room 2B is on your left', done: false },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Indoor Navigation</Text>
        <TouchableOpacity style={styles.backBtn}>
          <MaterialIcons name="my-location" size={22} color={colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      {/* Floor Tab Selector */}
      <View style={styles.floorTabs}>
        {(['Ground', 'Level 1', 'Level 2'] as const).map((floor) => (
          <TouchableOpacity
            key={floor}
            style={[styles.floorTab, selectedFloor === floor && styles.floorTabActive]}
            onPress={() => setSelectedFloor(floor)}
          >
            <Text style={[styles.floorTabText, selectedFloor === floor && styles.floorTabTextActive]}>
              {floor}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Map Content View */}
      <View style={styles.mapContainer}>
        {selectedFloor === 'Level 2' ? (
          <View style={styles.svgWrapper}>
            <Svg width="100%" height="320" viewBox="0 0 400 320">
              {/* Grid backgrounds */}
              <Rect x="10" y="10" width="380" height="300" rx="10" fill={colors.white} stroke={colors.outlineVariant} strokeWidth="1.5" />
              
              {/* Corridor */}
              <Rect x="80" y="100" width="240" height="60" fill={colors.surfaceContainerLow} />
              <Rect x="180" y="40" width="40" height="240" fill={colors.surfaceContainerLow} />

              {/* Consultation Rooms */}
              <Rect x="20" y="20" width="100" height="70" rx="4" fill="#F4F7FF" stroke={colors.outlineVariant} />
              <SvgText x="70" y="55" fontSize="11" fill={colors.onSurfaceVariant} textAnchor="middle" fontWeight="600">Cardiology 2A</SvgText>

              {/* Room 2B (Destination) */}
              <Rect x="130" y="20" width="100" height="70" rx="4" fill="rgba(14, 147, 132, 0.1)" stroke={colors.secondary} strokeWidth="1.5" />
              <SvgText x="180" y="55" fontSize="11" fill={colors.secondary} textAnchor="middle" fontWeight="bold">Cardiology 2B</SvgText>
              
              {/* Pediatrics */}
              <Rect x="280" y="20" width="100" height="70" rx="4" fill="#F4F7FF" stroke={colors.outlineVariant} />
              <SvgText x="330" y="55" fontSize="11" fill={colors.onSurfaceVariant} textAnchor="middle" fontWeight="600">Pediatrics 2C</SvgText>

              {/* Waiting Room */}
              <Rect x="20" y="180" width="120" height="110" rx="4" fill="#F4F7FF" stroke={colors.outlineVariant} />
              <SvgText x="80" y="240" fontSize="11" fill={colors.onSurfaceVariant} textAnchor="middle" fontWeight="600">Waiting Area 3A</SvgText>

              {/* Elevators (Start) */}
              <Rect x="260" y="200" width="100" height="90" rx="4" fill="#F4F7FF" stroke={colors.outlineVariant} />
              <SvgText x="310" y="245" fontSize="11" fill={colors.onSurfaceVariant} textAnchor="middle" fontWeight="600">Elevators</SvgText>

              {/* Path Routing Line */}
              <Path
                d="M 310 210 L 310 130 L 180 130 L 180 90"
                fill="none"
                stroke={colors.primaryContainer}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="6,4"
              />

              {/* Start Circle (Elevator) */}
              <Circle cx="310" cy="210" r="8" fill={colors.primaryContainer} />
              <SvgText x="310" y="214" fontSize="8" fill={colors.white} textAnchor="middle" fontWeight="bold">A</SvgText>

              {/* End Circle (Cardiology Room 2B) */}
              <Circle cx="180" cy="90" r="8" fill={colors.secondary} />
              <SvgText x="180" y="94" fontSize="8" fill={colors.white} textAnchor="middle" fontWeight="bold">B</SvgText>
            </Svg>
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.primaryContainer }]} />
                <Text style={styles.legendLabel}>Start (Elevators)</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.secondary }]} />
                <Text style={styles.legendLabel}>Destination (Cardiology 2B)</Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.placeholderMap}>
            <MaterialIcons name="map" size={48} color={colors.outline} />
            <Text style={styles.placeholderMapText}>Floor map for {selectedFloor} is available. Select Level 2 to preview active navigation directions.</Text>
          </View>
        )}
      </View>

      {/* Walking Directions Panel */}
      <View style={styles.directionsPanel}>
        <View style={styles.metricsRow}>
          <View style={styles.metric}>
            <MaterialIcons name="directions-walk" size={20} color={colors.primaryContainer} />
            <Text style={styles.metricText}>1.5 min walk</Text>
          </View>
          <View style={styles.metric}>
            <MaterialIcons name="straighten" size={20} color={colors.primaryContainer} />
            <Text style={styles.metricText}>80 meters</Text>
          </View>
          <View style={styles.metric}>
            <MaterialIcons name="arrow-upward" size={20} color={colors.success} />
            <Text style={[styles.metricText, { color: colors.success, fontWeight: '700' }]}>Room is Ready</Text>
          </View>
        </View>

        <ScrollView style={styles.stepsList} showsVerticalScrollIndicator={false}>
          {directions.map((step) => (
            <View key={step.id} style={styles.stepItem}>
              <MaterialIcons
                name={step.done ? 'check-circle' : 'radio-button-unchecked'}
                size={20}
                color={step.done ? colors.success : colors.outline}
              />
              <Text style={[styles.stepText, step.done && styles.stepTextDone]}>
                {step.text}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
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
  floorTabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  floorTab: {
    flex: 1,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  floorTabActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  floorTabText: {
    ...typography.labelLg,
    color: colors.onSurfaceVariant,
  },
  floorTabTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  mapContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  svgWrapper: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: spacing.md,
    ...shadows.sm,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderColor: colors.outlineVariant,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  placeholderMap: {
    flex: 1,
    height: 320,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md,
    ...shadows.sm,
  },
  placeholderMapText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 22,
  },
  directionsPanel: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.navBar,
    height: 220,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.outlineVariant,
    marginBottom: spacing.md,
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metricText: {
    ...typography.bodySm,
    color: colors.onSurface,
    fontWeight: '600',
  },
  stepsList: {
    flex: 1,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  stepText: {
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  stepTextDone: {
    color: colors.outline,
    textDecorationLine: 'line-through',
  },
});
