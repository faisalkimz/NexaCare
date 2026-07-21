import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, FlatList, NativeSyntheticEvent, NativeScrollEvent, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../store/authStore';
import { useLocalization } from '../hooks/useLocalization';
import { colors, typography, spacing } from '../theme';
import { Button } from '../components/ui/Button';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';

interface Slide {
  key: string;
  titleKey: 'onboarding_title_1' | 'onboarding_title_2' | 'onboarding_title_3';
  descKey: 'onboarding_desc_1' | 'onboarding_desc_2' | 'onboarding_desc_3';
  image: ReturnType<typeof require>;
}

export default function OnboardingScreen() {
  const router = useRouter();
  const { setOnboardingCompleted } = useAuthStore();
  const { t } = useLocalization();
  const { width, isCompact, isShort } = useResponsiveLayout();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<Slide>>(null);
  const illustrationSize = Math.min(width * (isCompact ? 0.7 : 0.75), isShort ? 240 : 300);

  const slides: Slide[] = [
    {
      key: '1',
      titleKey: 'onboarding_title_1',
      descKey: 'onboarding_desc_1',
      image: require('../../assets/images/onboarding-connected-care.png'),
    },
    {
      key: '2',
      titleKey: 'onboarding_title_2',
      descKey: 'onboarding_desc_2',
      image: require('../../assets/images/onboarding-smart-booking.png'),
    },
    {
      key: '3',
      titleKey: 'onboarding_title_3',
      descKey: 'onboarding_desc_3',
      image: require('../../assets/images/onboarding-secure-records.png'),
    },
  ];

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    if (roundIndex !== activeIndex) {
      setActiveIndex(roundIndex);
    }
  };

  const handleNext = async () => {
    if (activeIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: activeIndex + 1,
        animated: true,
      });
    } else {
      await setOnboardingCompleted(true);
      router.replace('/welcome');
    }
  };

  const handleSkip = async () => {
    await setOnboardingCompleted(true);
    router.replace('/welcome');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header Skip button */}
      <View style={styles.header}>
        {activeIndex < slides.length - 1 ? (
          <Button title={t('btn_skip')} onPress={handleSkip} variant="ghost" size="sm" />
        ) : (
          <View style={{ height: 36 }} />
        )}
      </View>

      {/* Main FlatList for Slides */}
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        extraData={width}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        onScrollToIndexFailed={({ index }) => {
          flatListRef.current?.scrollToOffset({ offset: index * width, animated: true });
        }}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width, paddingHorizontal: isCompact ? spacing.lg : spacing.xxl }]}>
            <View style={[styles.illustrationWrapper, { width: illustrationSize, height: illustrationSize }]}>
              <Image
                source={item.image}
                style={styles.illustrationImage}
                resizeMode="contain"
              />
            </View>
            <View style={styles.textWrapper}>
              <Text style={styles.title}>{t(item.titleKey)}</Text>
              <Text style={styles.description}>{t(item.descKey)}</Text>
            </View>
          </View>
        )}
      />

      {/* Footer controls */}
      <View style={styles.footer}>
        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                activeIndex === i ? styles.activeDot : null,
              ]}
            />
          ))}
        </View>

        {/* Buttons Action */}
        <View style={styles.buttonContainer}>
          <Button
            title={activeIndex === slides.length - 1 ? t('btn_get_started') : t('btn_continue')}
            onPress={handleNext}
            style={styles.actionBtn}
          />
          {activeIndex === 0 && (
            <Button
              title={t('btn_already_have_account')}
              onPress={handleSkip}
              variant="ghost"
              style={styles.signInBtn}
            />
          )}
        </View>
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
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
  },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  textWrapper: {
    alignItems: 'center',
    marginTop: spacing.xl,
    width: '100%',
    maxWidth: 600,
  },
  title: {
    ...typography.headlineLgMobile,
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: spacing.md,
    lineHeight: 34,
  },
  description: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.9,
    paddingHorizontal: spacing.md,
  },
  footer: {
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.outlineVariant,
  },
  activeDot: {
    width: 24,
    backgroundColor: colors.primaryContainer,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  actionBtn: {
    width: '100%',
  },
  signInBtn: {
    marginTop: spacing.sm,
    width: '100%',
  },
});
