import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

export default function GuidedMindfulnessScreen() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const [sessionTime, setSessionTime] = useState(5); // mins

  const sessions = [
    { title: '4-7-8 Deep Relaxation Breathing', duration: '5 mins', instructor: 'Dr. Evelyn Nankya', icon: 'spa' },
    { title: 'Clinical Stress & Anxiety Relief', duration: '10 mins', instructor: 'Mindfulness Institute', icon: 'headphones' },
    { title: 'Pre-Sleep Guided Relaxation', duration: '15 mins', instructor: 'Sleep Health Lab', icon: 'moon' },
  ];

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      Alert.alert('Session Started', 'Beginning 4-7-8 breathing exercise. Follow audio cues.');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guided Mindfulness</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Audio Player Card */}
        <View style={styles.playerCard}>
          <Ionicons name="leaf" size={40} color={colors.white} />
          <Text style={styles.playerTitle}>4-7-8 Deep Breathing Exercise</Text>
          <Text style={styles.playerSub}>Inhale 4s • Hold 7s • Exhale 8s</Text>

          <TouchableOpacity style={styles.playBtn} onPress={togglePlay}>
            <Ionicons name={isPlaying ? 'pause' : 'play'} size={32} color={colors.primaryContainer} />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Mindfulness Sessions Library</Text>

        {sessions.map((s, i) => (
          <TouchableOpacity key={i} style={styles.sessionCard} onPress={() => Alert.alert('Load Session', `Loading ${s.title}...`)}>
            <View style={styles.iconBox}>
              <FontAwesome5 name={s.icon} size={20} color={colors.primaryContainer} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sessionTitle}>{s.title}</Text>
              <Text style={styles.sessionMeta}>{s.instructor} • {s.duration}</Text>
            </View>
            <MaterialIcons name="play-circle-outline" size={28} color={colors.primaryContainer} />
          </TouchableOpacity>
        ))}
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
  playerCard: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.md,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.sm,
    gap: spacing.xs,
  },
  playerTitle: {
    ...typography.titleLg,
    fontWeight: '800',
    color: colors.white,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  playerSub: {
    ...typography.bodyMd,
    color: 'rgba(255, 255, 255, 0.85)',
    marginBottom: spacing.md,
  },
  playBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    ...typography.titleMd,
    fontWeight: '700',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  sessionCard: {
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
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(14, 116, 144, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sessionTitle: {
    ...typography.bodyLg,
    fontWeight: '700',
    color: colors.onSurface,
  },
  sessionMeta: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
});
