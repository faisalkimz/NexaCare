import React from 'react';
import { Tabs } from 'expo-router';
import { View, StyleSheet, Platform, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { typography, spacing, radii, shadows } from '../../theme';
import { useAppTheme } from '../../hooks/useAppTheme';
import Svg, { Path } from 'react-native-svg';
import * as Haptics from 'expo-haptics';

const TAB_PATHS: Record<string, string> = {
  home:    'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  care:    'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z',
  records: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  messages:'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z',
  profile: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
};

function TabIcon({
  name,
  focused,
  badge,
}: {
  name: keyof typeof TAB_PATHS;
  focused: boolean;
  badge?: number;
}) {
  const { colors, isDark } = useAppTheme();
  const color = focused ? colors.primaryContainer : colors.onSurfaceVariant;
  const activePillBg = isDark ? 'rgba(45, 111, 232, 0.22)' : 'rgba(23, 92, 211, 0.1)';

  return (
    <View style={[styles.iconWrapper, focused && { backgroundColor: activePillBg }]}>
      <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <Path d={TAB_PATHS[name]} fill={color} />
      </Svg>
      {badge != null && badge > 0 && (
        <View style={[styles.badge, { backgroundColor: colors.critical, borderColor: colors.surface }]}>
          <Text style={styles.badgeText}>{badge > 99 ? '99+' : badge}</Text>
        </View>
      )}
    </View>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const tabBarHeight = 60 + Math.max(insets.bottom, spacing.sm);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabBarHeight,
            paddingBottom: Math.max(insets.bottom, spacing.sm),
            backgroundColor: colors.surface,
            borderTopColor: colors.outlineVariant,
          },
        ],
        tabBarActiveTintColor: colors.primaryContainer,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarHideOnKeyboard: true,
        tabBarItemStyle: styles.tabBarItem,
      }}
      screenListeners={{
        tabPress: () => {
          if (Platform.OS === 'ios') {
            Haptics.selectionAsync();
          }
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon name="home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="care"
        options={{
          title: 'Care',
          tabBarIcon: ({ focused }) => <TabIcon name="care" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="records"
        options={{
          title: 'Records',
          tabBarIcon: ({ focused }) => <TabIcon name="records" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          tabBarIcon: ({ focused }) => <TabIcon name="messages" focused={focused} badge={2} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon name="profile" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    paddingTop: spacing.xs,
    elevation: 8,
    ...shadows.navBar,
  },
  tabBarLabel: {
    ...typography.labelSm,
    fontSize: 11,
    marginTop: 2,
    fontWeight: '600',
  },
  tabBarItem: {
    paddingVertical: spacing.xs,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxs,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  badgeText: {
    ...typography.labelSm,
    fontSize: 10,
    color: '#FFFFFF',
    lineHeight: 14,
  },
});
