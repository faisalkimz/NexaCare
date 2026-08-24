import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { mockNotifications } from '../../mocks/data';
import { AppNotification, NotificationType } from '../../types';

function getNotificationIcon(type: NotificationType) {
  switch (type) {
    case 'appointment':
      return { name: 'event', bg: 'rgba(23, 92, 211, 0.12)', color: colors.primaryContainer };
    case 'medication':
      return { name: 'medication', bg: 'rgba(0, 107, 95, 0.12)', color: colors.secondary };
    case 'lab-result':
    case 'critical-result':
      return { name: 'science', bg: 'rgba(127, 86, 217, 0.12)', color: colors.lavender };
    case 'payment':
      return { name: 'payments', bg: 'rgba(247, 144, 9, 0.12)', color: colors.warning };
    case 'emergency':
      return { name: 'warning', bg: 'rgba(217, 45, 32, 0.12)', color: colors.critical };
    default:
      return { name: 'notifications', bg: 'rgba(16, 42, 67, 0.08)', color: colors.onSurfaceVariant };
  }
}

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<AppNotification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const handleNotificationPress = (item: AppNotification) => {
    toggleRead(item.id);
    if (item.type === 'appointment') router.push('/appointments' as any);
    else if (item.type === 'medication') router.push('/medications' as any);
    else if (item.type === 'lab-result' || item.type === 'critical-result') router.push('/records/lab-results' as any);
    else if (item.type === 'payment') router.push('/billing' as any);
  };

  const filteredNotifications = notifications.filter((n) =>
    filter === 'unread' ? !n.isRead : true
  );

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        {unreadCount > 0 ? (
          <TouchableOpacity onPress={markAllAsRead} style={styles.markReadBtn}>
            <Text style={styles.markReadText}>Read All</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 60 }} />
        )}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterChip, filter === 'all' && styles.filterChipActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
            All ({notifications.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterChip, filter === 'unread' && styles.filterChipActive]}
          onPress={() => setFilter('unread')}
        >
          <Text style={[styles.filterText, filter === 'unread' && styles.filterTextActive]}>
            Unread ({unreadCount})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notifications List */}
      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {filteredNotifications.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="notifications-none" size={64} color={colors.outlineVariant} />
            <Text style={styles.emptyTitle}>No notifications</Text>
            <Text style={styles.emptySubtitle}>You are all caught up!</Text>
          </View>
        ) : (
          filteredNotifications.map((item) => {
            const iconInfo = getNotificationIcon(item.type);
            const timeStr = new Date(item.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            });
            const dateStr = new Date(item.timestamp).toLocaleDateString([], {
              month: 'short',
              day: 'numeric',
            });

            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.card, !item.isRead && styles.cardUnread]}
                onPress={() => handleNotificationPress(item)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconBg, { backgroundColor: iconInfo.bg }]}>
                  <MaterialIcons name={iconInfo.name as any} size={22} color={iconInfo.color} />
                </View>

                <View style={styles.cardContent}>
                  <View style={styles.titleRow}>
                    <Text style={[styles.title, !item.isRead && styles.titleUnread]}>
                      {item.title}
                    </Text>
                    <Text style={styles.timeText}>{dateStr} • {timeStr}</Text>
                  </View>
                  <Text style={styles.body}>{item.body}</Text>
                </View>

                {!item.isRead && <View style={styles.dot} />}
              </TouchableOpacity>
            );
          })
        )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  headerTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  unreadBadge: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radii.full,
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: 2,
  },
  unreadBadgeText: {
    ...typography.labelSm,
    color: colors.white,
    fontSize: 11,
  },
  markReadBtn: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  markReadText: {
    ...typography.labelMd,
    color: colors.primaryContainer,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    backgroundColor: colors.white,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceContainerLow,
  },
  filterChipActive: {
    backgroundColor: colors.primaryContainer,
  },
  filterText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  filterTextActive: {
    color: colors.white,
  },
  listContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: radii.lg,
    gap: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  cardUnread: {
    borderColor: colors.primaryFixedDim,
    backgroundColor: '#F4F7FF',
  },
  iconBg: {
    width: 42,
    height: 42,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: spacing.xxs,
  },
  title: {
    ...typography.titleMd,
    fontSize: 15,
    color: colors.onSurface,
    flex: 1,
    marginRight: spacing.xs,
  },
  titleUnread: {
    fontWeight: '700',
  },
  timeText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.outline,
  },
  body: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primaryContainer,
    marginTop: spacing.xs,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxxl * 2,
    gap: spacing.sm,
  },
  emptyTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  emptySubtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
});
