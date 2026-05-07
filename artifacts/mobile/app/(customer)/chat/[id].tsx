import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CONVERSATIONS, ChatMessage } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: "m1", senderId: "other", text: "Hello! How can I help you today?", timestamp: "10:30 AM", status: "read" },
  { id: "m2", senderId: "me", text: "Hi! I'm interested in renting the DJ system for an event on Dec 20.", timestamp: "10:32 AM", status: "read" },
  { id: "m3", senderId: "other", text: "Great! The DJ system is available on Dec 20. Setup and teardown is included in the price.", timestamp: "10:33 AM", status: "read" },
  { id: "m4", senderId: "other", text: "Yes, the DJ system includes setup and teardown.", timestamp: "10:45 AM", status: "delivered" },
];

export default function ChatScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const conversation = CONVERSATIONS.find((c) => c.id === id);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const flatRef = useRef<FlatList>(null);

  function sendMessage() {
    if (!input.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const msg: ChatMessage = {
      id: Date.now().toString(),
      senderId: "me",
      text: input.trim(),
      timestamp: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
    };
    setMessages((prev) => [msg, ...prev]);
    setInput("");
  }

  function renderMessage({ item }: { item: ChatMessage }) {
    const isMe = item.senderId === "me";
    return (
      <View style={[styles.msgRow, isMe ? styles.msgRowMe : styles.msgRowOther]}>
        <View style={[styles.bubble, isMe ? [styles.bubbleMe, { backgroundColor: colors.primary }] : [styles.bubbleOther, { backgroundColor: colors.card, borderColor: colors.border }]]}>
          <Text style={[styles.bubbleText, { color: isMe ? "#fff" : colors.foreground }]}>{item.text}</Text>
          <Text style={[styles.msgTime, { color: isMe ? "rgba(255,255,255,0.6)" : colors.mutedForeground }]}>{item.timestamp}</Text>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior="padding"
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <View style={[styles.avatar, { backgroundColor: colors.muted }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>
            {(conversation?.otherUserName ?? "V").charAt(0)}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.chatName, { color: colors.foreground }]}>{conversation?.otherUserName ?? "Vendor"}</Text>
          <Text style={[styles.chatStatus, { color: conversation?.isOnline ? "#34C759" : colors.mutedForeground }]}>
            {conversation?.isOnline ? "Online" : "Offline"}
          </Text>
        </View>
        <Pressable>
          <Ionicons name="call-outline" size={22} color={colors.foreground} />
        </Pressable>
      </View>

      {/* Messages - inverted FlatList */}
      <FlatList
        ref={flatRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        inverted
        contentContainerStyle={styles.messagesList}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        scrollEnabled={messages.length > 0}
      />

      {/* Input */}
      <View style={[styles.inputRow, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + 4 }]}>
        <TextInput
          style={[styles.input, { backgroundColor: colors.input, color: colors.foreground, borderColor: colors.border }]}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
          placeholderTextColor={colors.mutedForeground}
          multiline
        />
        <Pressable
          style={[styles.sendBtn, { backgroundColor: input.trim() ? colors.primary : colors.muted }]}
          onPress={sendMessage}
          disabled={!input.trim()}
        >
          <Ionicons name="send" size={18} color={input.trim() ? "#fff" : colors.mutedForeground} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1 },
  avatar: { width: 38, height: 38, borderRadius: 19, justifyContent: "center", alignItems: "center" },
  avatarText: { fontSize: 16, fontFamily: "Inter_700Bold" },
  chatName: { fontSize: 15, fontFamily: "Inter_700Bold" },
  chatStatus: { fontSize: 12, fontFamily: "Inter_400Regular" },
  messagesList: { padding: 16, paddingBottom: 8 },
  msgRow: { marginBottom: 12 },
  msgRowMe: { alignItems: "flex-end" },
  msgRowOther: { alignItems: "flex-start" },
  bubble: { maxWidth: "78%", borderRadius: 18, padding: 12 },
  bubbleMe: { borderBottomRightRadius: 4 },
  bubbleOther: { borderBottomLeftRadius: 4, borderWidth: 1 },
  bubbleText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  msgTime: { fontSize: 10, fontFamily: "Inter_400Regular", marginTop: 4, textAlign: "right" },
  inputRow: { flexDirection: "row", alignItems: "flex-end", gap: 10, paddingHorizontal: 12, paddingTop: 10, borderTopWidth: 1 },
  input: { flex: 1, borderRadius: 22, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, fontFamily: "Inter_400Regular", maxHeight: 100 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, justifyContent: "center", alignItems: "center" },
});
