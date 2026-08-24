import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, radii, shadows } from '../../theme';
import { mockDoctor } from '../../mocks/data';

interface ChatMessage {
  id: string;
  sender: 'doctor' | 'patient';
  text: string;
  time: string;
  attachment?: {
    type: 'lab' | 'rx';
    title: string;
    subtitle: string;
  };
}

export default function ConsultationChatScreen() {
  const router = useRouter();

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'doctor',
      text: 'Good morning Amina. I reviewed your recent Blood Pressure logs and lab results.',
      time: '09:14 AM',
    },
    {
      id: 'm2',
      sender: 'patient',
      text: 'Good morning Dr. Okello. I have been taking Amlodipine regularly every morning.',
      time: '09:16 AM',
    },
    {
      id: 'm3',
      sender: 'doctor',
      text: 'Excellent. Your diastolic reading is down to 78 mmHg which is right in our target range. Here is your updated prescription note.',
      time: '09:18 AM',
      attachment: {
        type: 'rx',
        title: 'Prescription Refill Issued',
        subtitle: 'Amlodipine 5mg • 3 Refills Remaining',
      },
    },
    {
      id: 'm4',
      sender: 'doctor',
      text: 'Please continue the current dosage. Let me know if you experience any swelling or dizziness.',
      time: '09:19 AM',
    },
  ]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'patient',
      text: inputMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputMessage('');
  };

  const handleVoiceCall = () => {
    Alert.alert('Voice Call', 'Dialing Dr. Daniel Okello (+256 770 123456)...');
  };

  const handleVideoCall = () => {
    router.push('/care/video-consultation' as any);
  };

  const handleAttachFile = (type: 'lab' | 'rx' | 'photo') => {
    const title = type === 'lab' ? 'Lab_Report_Panel_Jul2026.pdf' : type === 'rx' ? 'Prescription_Refill.pdf' : 'Symptom_Photo_Captured.jpg';
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'patient',
      text: `Attached: ${title}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachment: {
        type: type === 'rx' ? 'rx' : 'lab',
        title: title,
        subtitle: 'Medical Record Attachment',
      },
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const handleAttachPicker = () => {
    Alert.alert('Attach File', 'Select medical record to attach:', [
      { text: 'Attach Lab Report PDF', onPress: () => handleAttachFile('lab') },
      { text: 'Attach Prescription PDF', onPress: () => handleAttachFile('rx') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handlePhotoPicker = () => {
    Alert.alert('Capture Medical Photo', 'Capture image with device camera:', [
      { text: 'Take Photo & Attach', onPress: () => handleAttachFile('photo') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Top Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </TouchableOpacity>

        <View style={styles.doctorInfoContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DO</Text>
            <View style={styles.onlineStatusDot} />
          </View>
          <View style={styles.doctorMeta}>
            <Text style={styles.doctorName}>{mockDoctor.name}</Text>
            <Text style={styles.doctorSpecialty}>Cardiology • Active Now</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.actionIconBtn} onPress={handleVoiceCall}>
            <MaterialIcons name="call" size={22} color={colors.primaryContainer} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionIconBtn} onPress={handleVideoCall}>
            <MaterialIcons name="videocam" size={22} color={colors.primaryContainer} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Security Disclaimer Banner */}
      <View style={styles.securityBanner}>
        <MaterialIcons name="lock" size={14} color={colors.secondary} />
        <Text style={styles.securityText}>End-to-end encrypted medical consultation</Text>
      </View>

      {/* Messages Scroll Area */}
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.dateDivider}>Today, July 21</Text>

          {messages.map((item) => {
            const isDoctor = item.sender === 'doctor';

            return (
              <View
                key={item.id}
                style={[
                  styles.messageBubbleWrapper,
                  isDoctor ? styles.alignLeft : styles.alignRight,
                ]}
              >
                <View
                  style={[
                    styles.messageBubble,
                    isDoctor ? styles.doctorBubble : styles.patientBubble,
                  ]}
                >
                  <Text style={[styles.messageText, isDoctor ? styles.doctorText : styles.patientText]}>
                    {item.text}
                  </Text>

                  {/* Attachment Card if any */}
                  {item.attachment && (
                    <TouchableOpacity 
                      style={styles.attachmentCard}
                      onPress={() => Alert.alert('View Attachment', `Opening ${item.attachment?.title}...`)}
                    >
                      <View style={styles.attachmentIconBg}>
                        <MaterialIcons
                          name={item.attachment.type === 'rx' ? 'medication' : 'science'}
                          size={20}
                          color={colors.primaryContainer}
                        />
                      </View>
                      <View style={styles.attachmentText}>
                        <Text style={styles.attachmentTitle}>{item.attachment.title}</Text>
                        <Text style={styles.attachmentSub}>{item.attachment.subtitle}</Text>
                      </View>
                      <MaterialIcons name="chevron-right" size={20} color={colors.outline} />
                    </TouchableOpacity>
                  )}
                </View>
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
            );
          })}
        </ScrollView>

        {/* Chat Input Dock */}
        <View style={styles.inputDock}>
          <TouchableOpacity style={styles.attachBtn} onPress={handleAttachPicker}>
            <MaterialIcons name="attach-file" size={22} color={colors.outline} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.attachBtn} onPress={handlePhotoPicker}>
            <MaterialIcons name="photo-camera" size={22} color={colors.outline} />
          </TouchableOpacity>

          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor={colors.outline}
            value={inputMessage}
            onChangeText={setInputMessage}
            multiline
          />

          <TouchableOpacity
            style={[
              styles.sendBtn,
              !inputMessage.trim() && styles.sendBtnDisabled,
            ]}
            onPress={handleSendMessage}
            disabled={!inputMessage.trim()}
          >
            <MaterialIcons name="send" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  backBtn: {
    padding: spacing.xs,
  },
  doctorInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
    marginLeft: spacing.xs,
  },
  avatar: {
    position: 'relative',
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.labelMd,
    color: colors.primaryContainer,
    fontWeight: '700',
  },
  onlineStatusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.success,
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  doctorMeta: {
    flex: 1,
  },
  doctorName: {
    ...typography.titleMd,
    fontSize: 15,
    color: colors.onSurface,
  },
  doctorSpecialty: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  actionIconBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.full,
    backgroundColor: 'rgba(23, 92, 211, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  securityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    backgroundColor: 'rgba(0, 107, 95, 0.08)',
  },
  securityText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.secondary,
  },
  keyboardContainer: {
    flex: 1,
  },
  messagesContainer: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  dateDivider: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.outline,
    textAlign: 'center',
    marginVertical: spacing.xs,
  },
  messageBubbleWrapper: {
    maxWidth: '82%',
    gap: 2,
  },
  alignLeft: {
    alignSelf: 'flex-start',
  },
  alignRight: {
    alignSelf: 'flex-end',
  },
  messageBubble: {
    padding: spacing.md,
    borderRadius: radii.xl,
    gap: spacing.xs,
  },
  doctorBubble: {
    backgroundColor: colors.white,
    borderBottomLeftRadius: radii.xs,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    ...shadows.sm,
  },
  patientBubble: {
    backgroundColor: colors.primaryContainer,
    borderBottomRightRadius: radii.xs,
  },
  messageText: {
    ...typography.bodyMd,
    fontSize: 15,
    lineHeight: 22,
  },
  doctorText: {
    color: colors.onSurface,
  },
  patientText: {
    color: colors.white,
  },
  attachmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.sm,
    borderRadius: radii.md,
    marginTop: spacing.xs,
    gap: spacing.sm,
  },
  attachmentIconBg: {
    width: 32,
    height: 32,
    borderRadius: radii.sm,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachmentText: {
    flex: 1,
  },
  attachmentTitle: {
    ...typography.labelMd,
    fontSize: 12,
    color: colors.onSurface,
  },
  attachmentSub: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.onSurfaceVariant,
  },
  timeText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.outline,
    alignSelf: 'flex-end',
    marginHorizontal: spacing.xs,
  },
  inputDock: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    gap: spacing.sm,
  },
  attachBtn: {
    padding: spacing.xs,
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    maxHeight: 100,
    ...typography.bodyMd,
    fontSize: 14,
    color: colors.onSurface,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: colors.outlineVariant,
  },
});
