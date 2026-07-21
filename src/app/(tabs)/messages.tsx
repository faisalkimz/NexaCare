import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, radii, shadows, spacing, typography } from '../../theme';

const conversations = [
  {
    id: 'care-team',
    initials: 'CN',
    name: 'NexaCare Nursing Team',
    preview: 'Your pre-visit checklist is ready. Let us know if you need help.',
    time: '9:42 AM',
    unread: 2,
    color: colors.primaryContainer,
  },
  {
    id: 'doctor',
    initials: 'DO',
    name: 'Dr. Omondi',
    preview: 'Your latest results look stable. We will discuss them at your visit.',
    time: 'Yesterday',
    unread: 0,
    color: colors.secondary,
  },
  {
    id: 'pharmacy',
    initials: 'RX',
    name: 'NexaCare Pharmacy',
    preview: 'Your prescription refill is ready for collection.',
    time: 'Mon',
    unread: 0,
    color: colors.lavender,
  },
];

export default function MessagesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headingCopy}>
              <Text style={styles.eyebrow}>SECURE INBOX</Text>
              <Text style={styles.title}>Messages</Text>
              <Text style={styles.subtitle}>Private conversations with your care team.</Text>
            </View>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Start a new message"
              style={styles.composeButton}
              onPress={() => router.push('/messages/new-chat' as any)}
            >
              <MaterialIcons name="edit" size={22} color={colors.onPrimary} />
            </TouchableOpacity>
          </View>

          <View style={styles.securityBanner}>
            <View style={styles.securityIcon}>
              <MaterialIcons name="lock" size={18} color={colors.secondary} />
            </View>
            <Text style={styles.securityText}>Messages are encrypted and shared only with your authorized care team.</Text>
          </View>

          <Text style={styles.sectionTitle}>Recent conversations</Text>
          <View style={styles.listCard}>
            {conversations.map((conversation, index) => (
              <TouchableOpacity
                accessibilityRole="button"
                key={conversation.id}
                onPress={() => router.push(`/messages/${conversation.id}` as any)}
                style={[styles.conversation, index < conversations.length - 1 && styles.conversationDivider]}>
                <View style={[styles.avatar, { backgroundColor: conversation.color }]}>
                  <Text style={styles.avatarText}>{conversation.initials}</Text>
                </View>
                <View style={styles.messageBody}>
                  <View style={styles.messageHeading}>
                    <Text style={styles.messageName} numberOfLines={1}>{conversation.name}</Text>
                    <Text style={styles.messageTime}>{conversation.time}</Text>
                  </View>
                  <View style={styles.previewRow}>
                    <Text style={styles.preview} numberOfLines={2}>{conversation.preview}</Text>
                    {conversation.unread > 0 && (
                      <View style={styles.unreadBadge}>
                        <Text style={styles.unreadText}>{conversation.unread}</Text>
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.helpCard}>
            <MaterialIcons name="support-agent" size={28} color={colors.primary} />
            <View style={styles.helpText}>
              <Text style={styles.helpTitle}>Need help right now?</Text>
              <Text style={styles.helpDescription}>For urgent symptoms, use the Care tab instead of waiting for a message.</Text>
            </View>
          </View>
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: { alignItems: 'center', padding: spacing.lg },
  content: { width: '100%', maxWidth: 760 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.lg, marginBottom: spacing.xl },
  headingCopy: { flex: 1, minWidth: 0 },
  eyebrow: { ...typography.labelSm, color: colors.primary, letterSpacing: 1.4 },
  title: { ...typography.headlineLg, fontSize: 30, color: colors.onSurface, marginTop: spacing.xs },
  subtitle: { ...typography.bodyMd, color: colors.onSurfaceVariant, marginTop: spacing.xs },
  composeButton: { width: 48, height: 48, flexShrink: 0, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, ...shadows.sm },
  securityBanner: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radii.xl, backgroundColor: 'rgba(137, 245, 227, 0.18)', borderWidth: 1, borderColor: colors.secondaryContainer, marginBottom: spacing.xxl },
  securityIcon: { width: 36, height: 36, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  securityText: { flex: 1, ...typography.labelSm, fontSize: 13, lineHeight: 19, color: colors.onSurfaceVariant },
  sectionTitle: { ...typography.titleLg, color: colors.onSurface, marginBottom: spacing.md },
  listCard: { borderRadius: radii.xxl, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.outlineVariant, overflow: 'hidden', ...shadows.sm },
  conversation: { minHeight: 92, flexDirection: 'row', alignItems: 'center', padding: spacing.lg, gap: spacing.md },
  conversationDivider: { borderBottomWidth: 1, borderBottomColor: colors.surfaceContainerHigh },
  avatar: { width: 48, height: 48, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.labelMd, color: colors.white, fontWeight: '700' },
  messageBody: { flex: 1, minWidth: 0 },
  messageHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  messageName: { flex: 1, ...typography.labelLg, color: colors.onSurface },
  messageTime: { ...typography.labelSm, color: colors.outline },
  previewRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xs },
  preview: { flex: 1, ...typography.bodySm, color: colors.onSurfaceVariant },
  unreadBadge: { minWidth: 22, height: 22, paddingHorizontal: 6, borderRadius: radii.full, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  unreadText: { ...typography.labelSm, color: colors.white },
  helpCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, marginTop: spacing.xl, borderRadius: radii.xl, backgroundColor: colors.primaryFixed, borderWidth: 1, borderColor: colors.primaryFixedDim },
  helpText: { flex: 1 },
  helpTitle: { ...typography.labelLg, color: colors.onPrimaryFixed },
  helpDescription: { ...typography.bodySm, color: colors.onPrimaryFixedVariant, marginTop: 2 },
  bottomSpacer: { height: 88 },
});
