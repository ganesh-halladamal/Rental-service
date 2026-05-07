import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import { ChatConversation } from "@/constants/mockData";

interface Props {
  conversation: ChatConversation;
  basePath: "/(customer)" | "/(vendor)";
}

export default function ChatListItem({ conversation, basePath }: Props) {
  const colors = useColors();
  const router = useRouter();

  return (
    <Pressable
      style={[styles.item, { borderBottomColor: colors.border }]}
      onPress={() => router.push({ pathname: `${basePath}/chat/[id]` as any, params: { id: conversation.id } })}
    >
      <View style={[styles.avatar, { backgroundColor: colors.muted }]}>
        <Text style={[styles.initials, { color: colors.primary }]}>
          {conversation.otherUserName.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)}
        </Text>
        {conversation.isOnline && <View style={[styles.onlineDot, { backgroundColor: "#34C759", borderColor: colors.background }]} />}
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.name, { color: colors.foreground }]}>{conversation.otherUserName}</Text>
          <Text style={[styles.time, { color: colors.mutedForeground }]}>{conversation.lastMessageTime}</Text>
        </View>
        <View style={styles.msgRow}>
          <Text style={[styles.msg, { color: colors.mutedForeground }]} numberOfLines={1}>{conversation.lastMessage}</Text>
          {conversation.unreadCount > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.primary }]}>
              <Text style={styles.badgeText}>{conversation.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  initials: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: "absolute",
    bottom: 1,
    right: 1,
    borderWidth: 2,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    gap: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  time: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  msgRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  msg: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  badge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontFamily: "Inter_700Bold",
  },
});
