import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NOTIFICATIONS, Notification } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";

const TYPE_ICONS: Record<string, string> = {
  booking: "calendar",
  payment: "card",
  chat: "chatbubble",
  review: "star",
  system: "information-circle",
};

const TYPE_COLORS: Record<string, string> = {
  booking: "#007AFF",
  payment: "#34C759",
  chat: "#FF9500",
  review: "#FFD700",
  system: "#8E8E93",
};

export default function NotificationsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);

  function markAllRead() {
    setNotifications((n) => n.map((notif) => ({ ...notif, read: true })));
  }

  function renderItem({ item }: { item: Notification }) {
    const iconName = TYPE_ICONS[item.type] ?? "information-circle";
    const iconColor = TYPE_COLORS[item.type] ?? "#888";
    return (
      <Pressable
        style={[
          styles.item,
          { borderBottomColor: colors.border },
          !item.read && { backgroundColor: colors.muted },
        ]}
        onPress={() => setNotifications((n) => n.map((no) => no.id === item.id ? { ...no, read: true } : no))}
      >
        <View style={[styles.iconWrap, { backgroundColor: iconColor + "20" }]}>
          <Ionicons name={iconName as any} size={22} color={iconColor} />
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <View style={styles.itemHeader}>
            <Text style={[styles.itemTitle, { color: colors.foreground }]}>{item.title}</Text>
            {!item.read && <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />}
          </View>
          <Text style={[styles.itemBody, { color: colors.mutedForeground }]}>{item.body}</Text>
          <Text style={[styles.itemTime, { color: colors.mutedForeground }]}>
            {new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
          </Text>
        </View>
      </Pressable>
    );
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 8, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>Notifications</Text>
        {unreadCount > 0 && (
          <Pressable onPress={markAllRead}>
            <Text style={[styles.markAll, { color: colors.primary }]}>Mark all read</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="notifications-off-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No notifications</Text>
          </View>
        }
        scrollEnabled={notifications.length > 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: 16, paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1 },
  title: { flex: 1, fontSize: 22, fontFamily: "Inter_700Bold" },
  markAll: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  item: { flexDirection: "row", gap: 14, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1 },
  iconWrap: { width: 44, height: 44, borderRadius: 22, justifyContent: "center", alignItems: "center", flexShrink: 0 },
  itemHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  itemTitle: { flex: 1, fontSize: 14, fontFamily: "Inter_600SemiBold" },
  unreadDot: { width: 8, height: 8, borderRadius: 4 },
  itemBody: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 18 },
  itemTime: { fontSize: 11, fontFamily: "Inter_400Regular" },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 16, fontFamily: "Inter_400Regular" },
});
