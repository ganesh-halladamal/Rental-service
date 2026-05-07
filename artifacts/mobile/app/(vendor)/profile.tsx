import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { VENDOR_LISTINGS, formatPrice } from "@/constants/mockData";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const MENU_ITEMS = [
  { icon: "cube-outline", label: "My Listings", route: "/(vendor)/listings" },
  { icon: "cash-outline", label: "Earnings", route: "/(vendor)/earnings" },
  { icon: "calendar-outline", label: "Bookings", route: "/(vendor)/bookings" },
  { icon: "shield-checkmark-outline", label: "KYC Verification", route: null },
  { icon: "card-outline", label: "Bank Account", route: null },
  { icon: "star-outline", label: "Reviews", route: null },
  { icon: "help-circle-outline", label: "Help & Support", route: null },
];

export default function VendorProfile() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, logout } = useAuth();

  const totalEarnings = VENDOR_LISTINGS.reduce((s, l) => s + l.earnings, 0);
  const totalBookings = VENDOR_LISTINGS.reduce((s, l) => s + l.bookings, 0);

  function handleLogout() {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          await logout();
          router.replace("/");
        },
      },
    ]);
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 20, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={[styles.avatarWrap, { backgroundColor: "#FF149920" }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>
            {(user?.name ?? "V").split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)}
          </Text>
        </View>
        <Text style={[styles.name, { color: colors.foreground }]}>{user?.name}</Text>
        <Text style={[styles.phone, { color: colors.mutedForeground }]}>{user?.phone}</Text>

        {/* KYC status */}
        <View style={[styles.kycRow, { backgroundColor: user?.isKycVerified ? "#34C75920" : "#FF950020", borderColor: user?.isKycVerified ? "#34C75940" : "#FF950040" }]}>
          <Ionicons name={user?.isKycVerified ? "shield-checkmark" : "warning-outline"} size={14} color={user?.isKycVerified ? "#34C759" : "#FF9500"} />
          <Text style={[styles.kycText, { color: user?.isKycVerified ? "#34C759" : "#FF9500" }]}>
            {user?.isKycVerified ? "KYC Verified" : "KYC Pending — Complete to get more bookings"}
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: "Listings", value: VENDOR_LISTINGS.length },
            { label: "Bookings", value: totalBookings },
            { label: "Rating", value: (user?.rating ?? 4.8).toString() },
          ].map((stat) => (
            <View key={stat.label} style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.primary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Total earnings */}
        <View style={[styles.earningsBox, { backgroundColor: "#FF149915", borderColor: "#FF149930" }]}>
          <Ionicons name="wallet-outline" size={20} color={colors.primary} />
          <Text style={[styles.earningsLabel, { color: colors.mutedForeground }]}>Total Earned</Text>
          <Text style={[styles.earningsValue, { color: colors.primary }]}>{formatPrice(totalEarnings)}</Text>
        </View>
      </View>

      {/* Menu */}
      <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {MENU_ITEMS.map((item, i) => (
          <Pressable
            key={item.label}
            style={[styles.menuItem, i < MENU_ITEMS.length - 1 && { borderBottomColor: colors.border, borderBottomWidth: 1 }]}
            onPress={() => item.route && router.push(item.route as any)}
          >
            <View style={[styles.menuIcon, { backgroundColor: colors.muted }]}>
              <Ionicons name={item.icon as any} size={18} color={colors.foreground} />
            </View>
            <Text style={[styles.menuLabel, { color: colors.foreground }]}>{item.label}</Text>
            {item.label === "KYC Verification" && !user?.isKycVerified && (
              <View style={[styles.pendingDot, { backgroundColor: "#FF9500" }]} />
            )}
            <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />
          </Pressable>
        ))}
      </View>

      <Pressable style={[styles.logoutBtn, { borderColor: colors.destructive }]} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color={colors.destructive} />
        <Text style={[styles.logoutText, { color: colors.destructive }]}>Logout</Text>
      </Pressable>

      <Text style={[styles.version, { color: colors.mutedForeground }]}>RentHub Vendor v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: "center", paddingHorizontal: 20, paddingBottom: 20, borderBottomWidth: 1, gap: 8 },
  avatarWrap: { width: 80, height: 80, borderRadius: 40, justifyContent: "center", alignItems: "center", marginBottom: 4 },
  avatarText: { fontSize: 30, fontFamily: "Inter_700Bold" },
  name: { fontSize: 22, fontFamily: "Inter_700Bold" },
  phone: { fontSize: 14, fontFamily: "Inter_400Regular" },
  kycRow: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  kycText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  statsRow: { flexDirection: "row", gap: 32, marginTop: 4 },
  statItem: { alignItems: "center" },
  statValue: { fontSize: 22, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  earningsBox: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 14, borderWidth: 1, width: "100%" },
  earningsLabel: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular" },
  earningsValue: { fontSize: 18, fontFamily: "Inter_700Bold" },
  menuCard: { margin: 16, borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  menuItem: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 16, paddingVertical: 14 },
  menuIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: "center", alignItems: "center" },
  menuLabel: { flex: 1, fontSize: 15, fontFamily: "Inter_500Medium" },
  pendingDot: { width: 8, height: 8, borderRadius: 4 },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginHorizontal: 16, paddingVertical: 14, borderRadius: 14, borderWidth: 1 },
  logoutText: { fontSize: 15, fontFamily: "Inter_700Bold" },
  version: { textAlign: "center", fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 20 },
});
