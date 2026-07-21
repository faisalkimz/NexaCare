import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Animated, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../store/authStore';
import { colors, typography, spacing } from '../theme';
import Svg, { Path, Circle } from 'react-native-svg';

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, hasCompletedOnboarding } = useAuthStore();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade & scale in
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]).start();

    // Loading dots bounce sequence loop
    const dotsAnimation = Animated.loop(
      Animated.sequence([
          Animated.parallel([
            Animated.timing(dot1, { toValue: -8, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
            Animated.timing(dot2, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
            Animated.timing(dot3, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
          ]),
          Animated.parallel([
            Animated.timing(dot1, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
            Animated.timing(dot2, { toValue: -8, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
            Animated.timing(dot3, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
          ]),
          Animated.parallel([
            Animated.timing(dot1, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
            Animated.timing(dot2, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
            Animated.timing(dot3, { toValue: -8, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
          ]),
          Animated.parallel([
            Animated.timing(dot1, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
            Animated.timing(dot2, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
            Animated.timing(dot3, { toValue: 0, duration: 250, useNativeDriver: USE_NATIVE_DRIVER }),
          ]),
        ])
    );
    dotsAnimation.start();

    // Route transitions
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else if (!hasCompletedOnboarding) {
        router.replace('/onboarding');
      } else {
        router.replace('/welcome');
      }
    }, 2200);

    return () => {
      clearTimeout(timer);
      dotsAnimation.stop();
    };
  }, [isAuthenticated, hasCompletedOnboarding, router, fadeAnim, scaleAnim, dot1, dot2, dot3]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Background radial blue-teal atmospheric overlay */}
      <View style={styles.glowOverlay} />

      <Animated.View style={[styles.mainContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        {/* Brand Logo Symbol */}
        <View style={styles.logoWrapper}>
          <View style={styles.logoBackgroundGlow} />
          <Svg height="64" width="64" viewBox="0 0 64 64" fill="none">
            <Path
              d="M32 12C20.9543 12 12 20.9543 12 32C12 43.0457 20.9543 52 32 52"
              stroke={colors.primaryContainer}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
            <Path
              d="M22 22C33.0457 22 42 30.9543 42 42"
              stroke={colors.primaryContainer}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
            <Circle cx="44" cy="20" fill={colors.primaryContainer} r="4.5" />
            <Circle cx="20" cy="44" fill={colors.secondary} r="4.5" />
          </Svg>
        </View>

        {/* Brand Text - separated clearly below the logo */}
        <View style={styles.brandTextContainer}>
          <Text style={styles.title}>NexaCare</Text>
          <Text style={styles.subtitle}>Healthcare, beautifully connected.</Text>
        </View>
      </Animated.View>

      {/* Footer Info */}
      <View style={styles.footerContainer}>
        {/* Loading Dots */}
        <View style={styles.dotsContainer}>
          <Animated.View style={[styles.dot, { transform: [{ translateY: dot1 }] }]} />
          <Animated.View style={[styles.dot, { transform: [{ translateY: dot2 }] }]} />
          <Animated.View style={[styles.dot, { transform: [{ translateY: dot3 }] }]} />
        </View>

        <Text style={styles.footerBrand}>NEXACARE MEDICAL CENTRE</Text>
        <Text style={styles.footerLocation}>📍 Kampala, Uganda</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.splashBackground,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  glowOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.splashSurface,
    opacity: 0.85,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoWrapper: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    width: 120,
    height: 120,
  },
  logoBackgroundGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(23, 92, 211, 0.08)',
  },
  brandTextContainer: {
    alignItems: 'center',
    marginTop: spacing.xxxl,
  },
  title: {
    ...typography.displayLgMobile,
    color: colors.onSurface,
    marginBottom: spacing.sm,
    letterSpacing: -0.5,
  },
  subtitle: {
    ...typography.bodyLg,
    color: colors.splashTextPrimary,
    fontWeight: '300',
    opacity: 0.9,
    textAlign: 'center',
  },
  footerContainer: {
    alignItems: 'center',
    paddingBottom: spacing.xxxxl,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 24,
    marginBottom: spacing.xxxl,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.splashAccent,
  },
  footerBrand: {
    ...typography.labelSm,
    color: colors.onSurface,
    letterSpacing: 2,
    opacity: 0.5,
    marginBottom: spacing.xs,
  },
  footerLocation: {
    ...typography.labelSm,
    color: colors.splashTextSecondary,
    opacity: 0.6,
  },
});
