import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';

interface Message {
  id: string;
  sender: 'patient' | 'doctor';
  text: string;
  time: string;
}

const initialMessages: Message[] = [
  { id: '1', sender: 'doctor', text: 'Good morning Amina. I have reviewed your latest ECG and lipid panel. Your heart rhythm looks stable.', time: '10:32 AM' },
  { id: '2', sender: 'patient', text: 'Thank you Dr. Okello. I have been experiencing some mild dizziness in the mornings. Is that related to my medication?', time: '10:34 AM' },
  { id: '3', sender: 'doctor', text: 'It could be. Amlodipine can cause mild dizziness, especially when standing up quickly. Try rising slowly from bed. If it persists for more than a week, we should adjust your dosage.', time: '10:36 AM' },
  { id: '4', sender: 'doctor', text: 'I have also noted your LDL cholesterol is slightly elevated at 3.1 mmol/L. Let us discuss dietary adjustments at your next visit.', time: '10:37 AM' },
  { id: '5', sender: 'patient', text: 'Understood. Should I continue taking the medication at the same time each morning?', time: '10:39 AM' },
  { id: '6', sender: 'doctor', text: 'Yes, keep taking Amlodipine 5mg at 8 AM with water. Consistency is important for blood pressure management.', time: '10:40 AM' },
];

export default function ConsultationChatScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: String(messages.length + 1),
      sender: 'patient',
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
  };

  const handleCallDoctor = () => {
    Linking.openURL('tel:+256770123456').catch(() => {
      Alert.alert('Call Doctor', 'Calling Dr. Daniel Okello...');
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={styles.headerAvatar}>
            <Text style={styles.headerAvatarText}>DO</Text>
          </View>
          <View>
            <Text style={styles.headerName}>Dr. Daniel Okello</Text>
            <Text style={styles.headerStatus}>Online — Cardiology</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleCallDoctor} style={styles.backBtn}>
            <MaterialIcons name="call" size={22} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/care/video-consultation' as any)} style={styles.backBtn}>
            <MaterialIcons name="videocam" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Encryption Notice */}
      <View style={styles.encryptionBanner}>
        <MaterialIcons name="lock" size={14} color={colors.secondary} />
        <Text style={styles.encryptionText}>End-to-end encrypted clinical conversation</Text>
      </View>

      {/* Messages */}
      <ScrollView contentContainerStyle={styles.messagesContainer}>
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.bubble,
              msg.sender === 'patient' ? styles.patientBubble : styles.doctorBubble,
            ]}
          >
            <Text style={[
              styles.bubbleText,
              msg.sender === 'patient' ? styles.patientBubbleText : styles.doctorBubbleText,
            ]}>
              {msg.text}
            </Text>
            <Text style={[
              styles.bubbleTime,
              msg.sender === 'patient' ? styles.patientBubbleTime : styles.doctorBubbleTime,
            ]}>
              {msg.time}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Input Bar */}
      <View style={styles.inputBar}>
        <TouchableOpacity style={styles.attachBtn}>
          <MaterialIcons name="attach-file" size={22} color={colors.onSurfaceVariant} />
        </TouchableOpacity>
        <TextInput
          style={styles.textInput}
          placeholder="Type a message..."
          placeholderTextColor={colors.outline}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleSend}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <MaterialIcons name="send" size={20} color={inputText.trim() ? colors.white : colors.outline} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: {
    height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant,
    backgroundColor: colors.white,
  },
  backBtn: { padding: spacing.xs },
  headerCenter: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginLeft: spacing.xs },
  headerAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  headerAvatarText: { ...typography.labelSm, color: colors.white, fontWeight: '700' },
  headerName: { ...typography.labelMd, color: colors.onSurface, fontWeight: '700' },
  headerStatus: { ...typography.labelSm, color: colors.secondary, fontWeight: '500' },
  headerActions: { flexDirection: 'row', gap: spacing.xs },
  encryptionBanner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xxs,
    paddingVertical: spacing.xs, backgroundColor: 'rgba(0, 107, 95, 0.06)',
  },
  encryptionText: { ...typography.labelSm, color: colors.onSurfaceVariant, fontSize: 11 },
  messagesContainer: { paddingHorizontal: spacing.md, paddingVertical: spacing.lg, gap: spacing.sm },
  bubble: { maxWidth: '82%', padding: spacing.md, borderRadius: radii.lg },
  doctorBubble: {
    alignSelf: 'flex-start', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.outlineVariant,
    borderBottomLeftRadius: radii.xs, ...shadows.sm,
  },
  patientBubble: {
    alignSelf: 'flex-end', backgroundColor: colors.primary, borderBottomRightRadius: radii.xs,
  },
  bubbleText: { ...typography.bodyMd, lineHeight: 22 },
  doctorBubbleText: { color: colors.onSurface },
  patientBubbleText: { color: colors.white },
  bubbleTime: { ...typography.labelSm, marginTop: spacing.xxs, fontSize: 10 },
  doctorBubbleTime: { color: colors.outline },
  patientBubbleTime: { color: 'rgba(255,255,255,0.7)' },
  inputBar: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm, borderTopWidth: 1, borderTopColor: colors.outlineVariant, backgroundColor: colors.white,
  },
  attachBtn: { padding: spacing.xs },
  textInput: { flex: 1, height: 44, borderRadius: radii.full, backgroundColor: colors.surfaceContainerLow, paddingHorizontal: spacing.md, ...typography.bodyMd, color: colors.onSurface },
  sendBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
});
