import React from 'react';
import { StyleSheet, Text, View, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useLocalization } from '../../hooks/useLocalization';
import { colors, typography, spacing, radii } from '../../theme';
import { Button } from '../../components/ui/Button';
import Svg, { Circle, Path } from 'react-native-svg';

export default function AccountCreatedScreen() {
  const router = useRouter();
  const { t } = useLocalization();

  const handleGoHome = () => {
    // Navigate straight to dashboard tab index
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <Circle cx="12" cy="12" r="10" fill={colors.secondaryContainer} />
                <Path
                  d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                  fill={colors.secondary}
                  stroke={colors.secondary}
                  strokeWidth="1"
                />
              </Svg>
            </View>
            <Text style={styles.title}>{t('acct_created_title')}</Text>
            <Text style={styles.subtitle}>{t('acct_created_sub')}</Text>
          </View>

          {/* Graphical illustration matching the Stitch look */}
          <View style={styles.illustratorContainer}>
            <Svg width="160" height="160" viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="12" r="10" fill={colors.primaryFixed} opacity="0.4" />
              <Path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                fill={colors.primaryContainer}
              />
            </Svg>
          </View>

          <View style={styles.actions}>
            <Button
              title={t('btn_go_home')}
              onPress={handleGoHome}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 560,
    backgroundColor: colors.white,
    borderRadius: radii.xxl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(16, 42, 67, 0.04)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 20,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 20,
  },
  illustratorContainer: {
    marginVertical: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actions: {
    width: '100%',
  },
});
