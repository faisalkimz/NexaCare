import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, TextInput, Platform, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppTheme } from '../../hooks/useAppTheme';
import { radii, shadows, spacing, typography } from '../../theme';
import * as Haptics from 'expo-haptics';

const INITIAL_CONVERSATIONS = [
  {
    id: 'care-team',
    initials: 'CN',
    name: 'NexaCare Nursing Team',
    preview: 'Your pre-visit checklist is ready. Let us know if you need help.',
    time: '9:42 AM',
    unread: 2,
    color: '#175CD3',
  },
  {
    id: 'doctor',
    initials: 'DO',
    name: 'Dr. Omondi',
    preview: 'Your latest results look stable. We will discuss them at your visit.',
    time: 'Yesterday',
    unread: 0,
    color: '#006B5F',
  },
  {
    id: 'pharmacy',
    initials: 'RX',
    name: 'NexaCare Pharmacy',
    preview: 'Your prescription refill is ready for collection.',
    time: 'Mon',
    unread: 0,
    color: '#7F56D9',
  },
];

export default function MessagesScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const filteredConversations = INITIAL_CONVERSATIONS.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCompose = () => {
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    router.push('/messages/new-chat' as any);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primaryContainer}
            colors={[colors.primaryContainer]}
          />
        }
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headingCopy}>
              <Text style={[styles.eyebrow, { color: colors.primaryContainer }]}>SECURE INBOX</Text>
              <Text style={[styles.title, { color: colors.onSurface }]}>Messages</Text>
              <Text style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>Private conversations with your care team.</Text>
            </View>

            {/* iOS Compose Button in Header */}
            {Platform.OS === 'ios' && (
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Start a new message"
                style={[styles.composeButton, { backgroundColor: colors.primaryContainer }]}
                onPress={handleCompose}
              >
                <MaterialIcons name="edit" size={22} color={colors.white} />
              </TouchableOpacity>
            )}
          </View>

          {/* Search Bar */}
          <View style={[styles.searchBox, { backgroundColor: colors.surfaceContainerLow, borderColor: colors.outlineVariant }]}>
            <MaterialIcons name="search" size={20} color={colors.outline} />
            <TextInput
              style={[styles.searchInput, { color: colors.onSurface }]}
              placeholder="Search messages or doctors..."
              placeholderTextColor={colors.outline}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <MaterialIcons name="cancel" size={18} color={colors.outline} />
              </TouchableOpacity>
            )}
          </View>

          <View style={[styles.securityBanner, { backgroundColor: colors.secondaryContainer + '30', borderColor: colors.secondaryContainer }]}>
            <View style={[styles.securityIcon, { backgroundColor: colors.surface }]}>
              <MaterialIcons name="lock" size={18} color={colors.secondary} />
            </View>
            <Text style={[styles.securityText, { color: colors.onSurfaceVariant }]}>
              Messages are encrypted and shared only with your authorized care team.
            </Text>
          </View>

          <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>Recent conversations</Text>

          {filteredConversations.length > 0 ? (
            <View style={[styles.listCard, { backgroundColor: colors.surfaceContainerLowest, borderColor: colors.outlineVariant }]}>
              {filteredConversations.map((conversation, index) => (
                <TouchableOpacity
                  accessibilityRole="button"
                  key={conversation.id}
                  onPress={() => router.push(`/messages/${conversation.id}` as any)}
                  style={[
                    styles.conversation,
                    index < filteredConversations.length - 1 && [styles.conversationDivider, { borderBottomColor: colors.surfaceContainerHigh }],
                  ]}
                >
                  <View style={[styles.avatar, { backgroundColor: conversation.color }]}>
                    <Text style={[styles.avatarText, { color: colors.white }]}>{conversation.initials}</Text>
                  </View>
                  <View style={styles.messageBody}>
                    <View style={styles.messageHeading}>
                      <Text style={[styles.messageName, { color: colors.onSurface }]} numberOfLines={1}>{conversation.name}</Text>
                      <Text style={[styles.messageTime, { color: colors.outline }]}>{conversation.time}</Text>
                    </View>
                    <View style={styles.previewRow}>
                      <Text style={[styles.preview, { color: colors.onSurfaceVariant }]} numberOfLines={2}>{conversation.preview}</Text>
                      {conversation.unread > 0 && (
                        <View style={[styles.unreadBadge, { backgroundColor: colors.primaryContainer }]}>
                          <Text style={[styles.unreadText, { color: colors.white }]}>{conversation.unread}</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <MaterialIcons name="search-off" size={48} color={colors.outline} />
              <Text style={[styles.emptyTitle, { color: colors.onSurface }]}>No conversations found</Text>
              <Text style={[styles.emptySub, { color: colors.onSurfaceVariant }]}>
                No messages match "{searchQuery}".
              </Text>
            </View>
          )}

          <View style={[styles.helpCard, { backgroundColor: colors.primaryFixed, borderColor: colors.primaryFixedDim }]}>
            <MaterialIcons name="support-agent" size={28} color={colors.primaryContainer} />
            <View style={styles.helpText}>
              <Text style={[styles.helpTitle, { color: colors.onPrimaryFixed }]}>Need help right now?</Text>
              <Text style={[styles.helpDescription, { color: colors.onPrimaryFixedVariant }]}>
                For urgent symptoms, use the Care tab instead of waiting for a message.
              </Text>
            </View>
          </View>
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>

      {/* Android Native Material 3 FAB */}
      {Platform.OS === 'android' && (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Compose message"
          style={[styles.fab, { backgroundColor: colors.primaryContainer }]}
          onPress={handleCompose}
          activeOpacity={0.85}
        >
          <MaterialIcons name="edit" size={24} color={colors.white} />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { alignItems: 'center', padding: spacing.lg },
  content: { width: '100%', maxWidth: 760 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.lg, marginBottom: spacing.md },
  headingCopy: { flex: 1, minWidth: 0 },
  eyebrow: { ...typography.labelSm, letterSpacing: 1.4 },
  title: { ...typography.headlineLg, fontSize: 30, marginTop: spacing.xs },
  subtitle: { ...typography.bodyMd, marginTop: spacing.xs },
  composeButton: { width: 48, height: 48, flexShrink: 0, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center', ...shadows.sm },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: radii.xl,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  searchInput: {
    flex: 1,
    ...typography.bodyMd,
    padding: 0,
  },
  securityBanner: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radii.xl, borderWidth: 1, marginBottom: spacing.lg },
  securityIcon: { width: 36, height: 36, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  securityText: { flex: 1, ...typography.labelSm, fontSize: 13, lineHeight: 19 },
  sectionTitle: { ...typography.titleLg, marginBottom: spacing.md },
  listCard: { borderRadius: radii.xxl, borderWidth: 1, overflow: 'hidden', ...shadows.sm },
  conversation: { minHeight: 92, flexDirection: 'row', alignItems: 'center', padding: spacing.lg, gap: spacing.md },
  conversationDivider: { borderBottomWidth: 1 },
  avatar: { width: 48, height: 48, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.labelMd, fontWeight: '700' },
  messageBody: { flex: 1, minWidth: 0 },
  messageHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  messageName: { flex: 1, ...typography.labelLg },
  messageTime: { ...typography.labelSm },
  previewRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xs },
  preview: { flex: 1, ...typography.bodySm },
  unreadBadge: { minWidth: 22, height: 22, paddingHorizontal: 6, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  unreadText: { ...typography.labelSm },
  emptyState: {
    padding: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  emptyTitle: {
    ...typography.titleLg,
  },
  emptySub: {
    ...typography.bodySm,
  },
  helpCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, marginTop: spacing.xl, borderRadius: radii.xl, borderWidth: 1 },
  helpText: { flex: 1 },
  helpTitle: { ...typography.labelLg },
  helpDescription: { ...typography.bodySm, marginTop: 2 },
  bottomSpacer: { height: 88 },
  fab: {
    position: 'absolute',
    bottom: 84,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
});
