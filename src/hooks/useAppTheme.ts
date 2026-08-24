/**
 * useAppTheme — central hook for color-scheme-aware theming with manual override support.
 *
 * Usage:
 *   const { colors, isDark, themeMode, setThemeMode } = useAppTheme();
 */
import { useColorScheme } from 'react-native';
import { lightColors, darkColors } from '../theme';
import { useThemeStore, ThemeMode } from '../store/themeStore';

export function useAppTheme() {
  const systemScheme = useColorScheme();
  const { themeMode, setThemeMode } = useThemeStore();

  const isDark =
    themeMode === 'dark' || (themeMode === 'system' && systemScheme === 'dark');

  const colors = isDark ? darkColors : lightColors;

  return {
    colors,
    isDark,
    themeMode,
    setThemeMode,
    systemScheme,
  };
}
