import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BookingCard from "@/components/BookingCard";
import { VENDOR_BOOKINGS, Booking } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";
import { Pressable } from "react-native";

export default function VendorBookings() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [bookings, setBookings] = useState<Booking[]>(VENDOR_BOOKINGS);
  const [activeTab, setActiveTab] = useState("All");

  const TABS = ["All", "Pending", "Confirmed", "Completed"];

  const filtered = bookings.filter((b) => {
    if (activeTab === "All") return true;
    return b.status.toLowerCase() === activeTab.toLowerCase();
  });

  function handleAccept(id: string) {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: "confirmed" } : b));
    Alert.alert("Booking Accepted", "The customer has been notified.");
  }

  function handleReject(id: string) {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert("Reject Booking", "Are you sure you want to reject this booking?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reject",
        style: "destructive",
        onPress: () => setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: "cancelled" } : b)),
      },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 8, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Bookings</Text>
        <View style={[styles.countBadge, { backgroundColor: "#FF950020" }]}>
          <Text style={[styles.countText, { color: "#FF9500" }]}>
            {bookings.filter((b) => b.status === "pending").length} pending
          </Text>
        </View>
      </View>

      <View style={[styles.tabsRow, { borderBottomColor: colors.border }]}>
        {TABS.map((tab) => (
          <Pressable
            key={tab}
            style={[styles.tab, activeTab === tab && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, { color: activeTab === tab ? colors.primary : colors.mutedForeground }]}>{tab}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookingCard
            booking={item}
            showActions
            onAccept={() => handleAccept(item.id)}
            onReject={() => handleReject(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="calendar-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No bookings in this category</Text>
          </View>
        }
        scrollEnabled={filtered.length > 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1 },
  title: { flex: 1, fontSize: 24, fontFamily: "Inter_700Bold" },
  countBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  countText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  tabsRow: { flexDirection: "row", borderBottomWidth: 1 },
  tab: { flex: 1, alignItems: "center", paddingVertical: 12 },
  tabText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  list: { padding: 16 },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 16, fontFamily: "Inter_400Regular" },
});
