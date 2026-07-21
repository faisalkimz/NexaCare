import React, { useEffect, useRef, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../store/authStore';
import { ActivityIndicator, Text, View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as NativeSplashScreen from 'expo-splash-screen';
import { colors } from '../theme';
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

  // Initialize Auth Store
  useEffect(() => {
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

    // On a cold launch the URL can resolve to the tab index before the stack's
    // initial route is applied. Force one branded startup pass per app mount.
    if (!startupHandled.current) {
      startupHandled.current = true;
      if (!isStartupExperience) {
        router.replace('/splash');
        return;
      }
    }

    // Splash owns its minimum display time, and onboarding only moves forward
    // after an explicit user action. This also makes both screens easy to test.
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
      <View style={styles.loadingContainer}>
        <View style={styles.loadingMark}>
          <Text style={styles.loadingMarkText}>N</Text>
        </View>
        <Text style={styles.loadingBrand}>NexaCare</Text>
        <ActivityIndicator size="small" color={colors.splashAccent} style={styles.loadingSpinner} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack initialRouteName="splash" screenOptions={{ headerShown: false, animation: 'fade' }}>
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
    backgroundColor: colors.splashBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingMark: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryContainer,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  loadingMarkText: {
    color: colors.onSurface,
    fontSize: 30,
    fontWeight: '800',
  },
  loadingBrand: {
    color: colors.onSurface,
    fontSize: 26,
    fontWeight: '700',
    marginTop: 16,
  },
  loadingSpinner: { marginTop: 24 },
});
