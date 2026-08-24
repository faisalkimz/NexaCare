import React, { useEffect, useRef, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { useAppTheme } from '../hooks/useAppTheme';
import { ActivityIndicator, Text, View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as NativeSplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';

NativeSplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function RootLayout() {
  const { isAuthenticated, hasCompletedOnboarding, initialize } = useAuthStore();
  const { colors, isDark } = useAppTheme();
  const [storeReady, setStoreReady] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const startupHandled = useRef(false);
  const segments = useSegments();
  const router = useRouter();

  // Load custom Manrope fonts
  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          Manrope_400Regular,
          Manrope_500Medium,
          Manrope_600SemiBold,
          Manrope_700Bold,
          Manrope_800ExtraBold,
        });
        setFontsLoaded(true);
      } catch (e) {
        console.warn('Error loading fonts, falling back to system fonts:', e);
        setFontsLoaded(true);
      }
    }
    loadFonts();
  }, []);

  // Initialize Auth & Theme Store
  useEffect(() => {
    useThemeStore.getState().initializeTheme();
    initialize().finally(() => setStoreReady(true));
  }, [initialize]);

  useEffect(() => {
    if (storeReady && fontsLoaded) {
      NativeSplashScreen.hideAsync().catch(() => undefined);
    }
  }, [storeReady, fontsLoaded]);

  // Auth navigation gateway
  useEffect(() => {
    if (!storeReady || !fontsLoaded) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inTabsGroup = segments[0] === '(tabs)';
    const currentRoute = segments[0];
    const isStartupExperience = currentRoute === 'splash' || currentRoute === 'onboarding';
    const isAccountCreated = inAuthGroup && segments[1] === 'account-created';
    const isProtectedDetailFlow =
      currentRoute === 'care' ||
      currentRoute === 'appointments' ||
      currentRoute === 'notifications' ||
      currentRoute === 'medications' ||
      currentRoute === 'records' ||
      currentRoute === 'billing' ||
      currentRoute === 'pharmacy' ||
      currentRoute === 'help' ||
      currentRoute === 'family' ||
      currentRoute === 'messages' ||
      currentRoute === 'profile';

    if (!startupHandled.current) {
      startupHandled.current = true;
      if (!isStartupExperience) {
        router.replace('/splash');
        return;
      }
    }

    if (isStartupExperience) return;

    if (!isAuthenticated) {
      if (!hasCompletedOnboarding) {
        router.replace('/splash');
      } else {
        if (!inAuthGroup && currentRoute !== 'welcome') {
          router.replace('/welcome');
        }
      }
    } else if (!inTabsGroup && !isAccountCreated && !isProtectedDetailFlow) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, hasCompletedOnboarding, storeReady, fontsLoaded, segments, router]);

  if (!storeReady || !fontsLoaded) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.splashBackground }]}>
        <View style={[styles.loadingMark, { backgroundColor: colors.primaryContainer }]}>
          <Text style={[styles.loadingMarkText, { color: colors.onPrimary }]}>N</Text>
        </View>
        <Text style={[styles.loadingBrand, { color: colors.onSurface }]}>NexaCare</Text>
        <ActivityIndicator size="small" color={colors.splashAccent} style={styles.loadingSpinner} />
      </View>
    );
  }

  return (
    <SafeAreaProvider style={{ backgroundColor: colors.background }}>
      <StatusBar style={isDark ? 'light' : 'dark'} backgroundColor={colors.background} />
      <Stack
        initialRouteName="splash"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="splash" options={{ animation: 'none' }} />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingMark: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  loadingMarkText: {
    fontSize: 30,
    fontWeight: '800',
  },
  loadingBrand: {
    fontSize: 26,
    fontWeight: '700',
    marginTop: 16,
  },
  loadingSpinner: { marginTop: 24 },
});
