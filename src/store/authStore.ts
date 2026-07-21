import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { Patient } from '../types';
import { mockPatient } from '../mocks/data';

interface AuthState {
  isAuthenticated: boolean;
  isFirstLaunch: boolean;
  hasCompletedOnboarding: boolean;
  activePatient: Patient | null;
  biometricsEnabled: boolean;
  language: 'en' | 'lg' | 'sw';
  accessToken: string | null;
  
  // Actions
  initialize: () => Promise<void>;
  setOnboardingCompleted: (val: boolean) => Promise<void>;
  signIn: (phoneOrEmail: string, pin: string) => Promise<boolean>;
  signUp: (patientData: Partial<Patient>) => Promise<boolean>;
  signOut: () => Promise<void>;
  setLanguage: (lang: 'en' | 'lg' | 'sw') => Promise<void>;
  setBiometricsEnabled: (enabled: boolean) => Promise<void>;
  switchProfile: (patient: Patient) => void;
}

const SECURE_TOKEN_KEY = 'nexacare_auth_token';
const ONBOARDING_KEY = 'nexacare_onboarding_completed';
const BIOMETRICS_KEY = 'nexacare_biometrics_enabled';
const LANGUAGE_KEY = 'nexacare_language';

// SecureStore is native-only in Expo. Keep web previews/PWAs functional while
// native builds continue to use encrypted device storage.
const tokenStorage = {
  getItem: () =>
    Platform.OS === 'web'
      ? AsyncStorage.getItem(SECURE_TOKEN_KEY)
      : SecureStore.getItemAsync(SECURE_TOKEN_KEY),
  setItem: (value: string) =>
    Platform.OS === 'web'
      ? AsyncStorage.setItem(SECURE_TOKEN_KEY, value)
      : SecureStore.setItemAsync(SECURE_TOKEN_KEY, value),
  deleteItem: () =>
    Platform.OS === 'web'
      ? AsyncStorage.removeItem(SECURE_TOKEN_KEY)
      : SecureStore.deleteItemAsync(SECURE_TOKEN_KEY),
};

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: false,
  isFirstLaunch: true,
  hasCompletedOnboarding: false,
  activePatient: null,
  biometricsEnabled: false,
  language: 'en',
  accessToken: null,

  initialize: async () => {
    try {
      const onboardingCompleted = await AsyncStorage.getItem(ONBOARDING_KEY);
      const biometricsEnabled = await AsyncStorage.getItem(BIOMETRICS_KEY);
      const language = await AsyncStorage.getItem(LANGUAGE_KEY) as 'en' | 'lg' | 'sw' | null;
      const token = await tokenStorage.getItem();

      set({
        hasCompletedOnboarding: onboardingCompleted === 'true',
        isFirstLaunch: onboardingCompleted !== 'true',
        biometricsEnabled: biometricsEnabled === 'true',
        language: language || 'en',
        accessToken: token,
        isAuthenticated: !!token,
        activePatient: token ? mockPatient : null, // Mock sign-in associates Amina
      });
    } catch (e) {
      console.error('Failed to initialize auth store:', e);
    }
  },

  setOnboardingCompleted: async (val: boolean) => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, String(val));
      set({ hasCompletedOnboarding: val, isFirstLaunch: !val });
    } catch (e) {
      console.error(e);
    }
  },

  signIn: async (phoneOrEmail: string, pin: string) => {
    // Fictional authentication: any phone or patient number is fine
    try {
      const mockToken = 'mock_jwt_token_for_nexacare';
      await tokenStorage.setItem(mockToken);
      set({
        isAuthenticated: true,
        accessToken: mockToken,
        activePatient: mockPatient, // Sign in as Amina Nansubuga
      });
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  signUp: async (patientData: Partial<Patient>) => {
    try {
      const mockToken = 'mock_jwt_token_for_nexacare';
      await tokenStorage.setItem(mockToken);
      
      const newPatient: Patient = {
        ...mockPatient,
        ...patientData,
        fullName: `${patientData.firstName || ''} ${patientData.lastName || ''}`.trim() || mockPatient.fullName,
      };

      set({
        isAuthenticated: true,
        accessToken: mockToken,
        activePatient: newPatient,
      });
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  signOut: async () => {
    try {
      await tokenStorage.deleteItem();
      set({
        isAuthenticated: false,
        accessToken: null,
        activePatient: null,
      });
    } catch (e) {
      console.error(e);
    }
  },

  setLanguage: async (lang: 'en' | 'lg' | 'sw') => {
    try {
      await AsyncStorage.setItem(LANGUAGE_KEY, lang);
      set({ language: lang });
    } catch (e) {
      console.error(e);
    }
  },

  setBiometricsEnabled: async (enabled: boolean) => {
    try {
      await AsyncStorage.setItem(BIOMETRICS_KEY, String(enabled));
      set({ biometricsEnabled: enabled });
    } catch (e) {
      console.error(e);
    }
  },

  switchProfile: (patient: Patient) => {
    set({ activePatient: patient });
  },
}));
