import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Status = "pending" | "confirmed" | "active" | "completed" | "cancelled";

const CONFIG: Record<Status, { label: string; bg: string; color: string }> = {
  pending: { label: "Pending", bg: "#2A1A00", color: "#FF9500" },
  confirmed: { label: "Confirmed", bg: "#001A10", color: "#34C759" },
  active: { label: "Active", bg: "#001520", color: "#007AFF" },
  completed: { label: "Completed", bg: "#1A1A1A", color: "#888888" },
  cancelled: { label: "Cancelled", bg: "#1A0000", color: "#FF453A" },
};

export default function StatusBadge({ status }: { status: Status }) {
  const { label, bg, color } = CONFIG[status] ?? CONFIG.pending;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  text: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
});
