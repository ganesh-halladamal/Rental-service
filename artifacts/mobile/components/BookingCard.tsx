import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import { Booking, formatPrice, getProductImage } from "@/constants/mockData";
import StatusBadge from "./StatusBadge";
import { Image } from "expo-image";

interface Props {
  booking: Booking;
  onPress?: () => void;
  showActions?: boolean;
  onAccept?: () => void;
  onReject?: () => void;
}

export default function BookingCard({ booking, onPress, showActions, onAccept, onReject }: Props) {
  const colors = useColors();

  const startDate = new Date(booking.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const endDate = new Date(booking.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <Pressable style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]} onPress={onPress}>
      <Image source={getProductImage(booking.productImage)} style={styles.image} contentFit="cover" />
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>{booking.productName}</Text>
          <StatusBadge status={booking.status} />
        </View>
        <Text style={[styles.vendor, { color: colors.mutedForeground }]}>{booking.vendorName}</Text>
        <View style={styles.row}>
          <Ionicons name="calendar-outline" size={13} color={colors.mutedForeground} />
          <Text style={[styles.date, { color: colors.mutedForeground }]}>{startDate} — {endDate}</Text>
        </View>
        <View style={styles.footer}>
          <View>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>Total</Text>
            <Text style={[styles.amount, { color: colors.primary }]}>{formatPrice(booking.totalAmount)}</Text>
          </View>
          {showActions && booking.status === "pending" && (
            <View style={styles.actions}>
              <Pressable style={[styles.actionBtn, { backgroundColor: colors.primary }]} onPress={onAccept}>
                <Text style={styles.actionText}>Accept</Text>
              </Pressable>
              <Pressable style={[styles.actionBtn, { backgroundColor: colors.muted }]} onPress={onReject}>
                <Text style={[styles.actionText, { color: colors.mutedForeground }]}>Reject</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 12,
  },
  image: {
    width: 90,
    height: 100,
  },
  body: {
    flex: 1,
    padding: 10,
    gap: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  name: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    marginRight: 8,
  },
  vendor: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  date: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 4,
  },
  label: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
  },
  amount: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  actions: {
    flexDirection: "row",
    gap: 6,
  },
  actionBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actionText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
});
