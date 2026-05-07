import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { MY_BOOKINGS } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";

const MENU_ITEMS = [
  { icon: "calendar-outline", label: "My Bookings", route: "/(customer)/bookings" },
  { icon: "heart-outline", label: "Wishlist", route: "/(customer)/wishlist" },
  { icon: "notifications-outline", label: "Notifications", route: "/(customer)/notifications" },
  { icon: "location-outline", label: "Saved Addresses", route: null },
  { icon: "card-outline", label: "Payment Methods", route: null },
  { icon: "shield-checkmark-outline", label: "Privacy & Security", route: null },
  { icon: "help-circle-outline", label: "Help & Support", route: null },
];

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, logout } = useAuth();

  const completed = MY_BOOKINGS.filter((b) => b.status === "completed").length;
  const active = MY_BOOKINGS.filter((b) => b.status === "confirmed" || b.status === "pending").length;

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
      {/* Profile header */}
      <View style={[styles.header, { paddingTop: insets.top + 20, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={[styles.avatarWrap, { backgroundColor: "#FF149920" }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>
            {(user?.name ?? "U").split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)}
          </Text>
        </View>
        <Text style={[styles.name, { color: colors.foreground }]}>{user?.name ?? "User"}</Text>
        <Text style={[styles.phone, { color: colors.mutedForeground }]}>{user?.phone}</Text>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: "Bookings", value: MY_BOOKINGS.length },
            { label: "Completed", value: completed },
            { label: "Active", value: active },
          ].map((stat) => (
            <View key={stat.label} style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.primary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <Pressable style={[styles.editBtn, { borderColor: colors.border }]}>
          <Ionicons name="pencil-outline" size={14} color={colors.foreground} />
          <Text style={[styles.editBtnText, { color: colors.foreground }]}>Edit Profile</Text>
        </Pressable>
      </View>

      {/* Switch to vendor */}
      <Pressable
        style={[styles.switchBanner, { backgroundColor: "#FF149315", borderColor: "#FF149440" }]}
        onPress={() => Alert.alert("Coming Soon", "Vendor onboarding will be available soon!")}
      >
        <Ionicons name="storefront-outline" size={22} color={colors.primary} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.switchTitle, { color: colors.foreground }]}>Become a Vendor</Text>
          <Text style={[styles.switchSub, { color: colors.mutedForeground }]}>List your equipment and earn money</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.primary} />
      </Pressable>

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
            <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />
          </Pressable>
        ))}
      </View>

      {/* Logout */}
      <Pressable style={[styles.logoutBtn, { borderColor: colors.destructive }]} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color={colors.destructive} />
        <Text style={[styles.logoutText, { color: colors.destructive }]}>Logout</Text>
      </Pressable>

      <Text style={[styles.version, { color: colors.mutedForeground }]}>RentHub v1.0.0</Text>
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
  statsRow: { flexDirection: "row", gap: 32, marginTop: 8 },
  statItem: { alignItems: "center" },
  statValue: { fontSize: 22, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  editBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginTop: 4 },
  editBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  switchBanner: { margin: 16, borderRadius: 16, borderWidth: 1, padding: 16, flexDirection: "row", alignItems: "center", gap: 14 },
  switchTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  switchSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  menuCard: { marginHorizontal: 16, borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  menuItem: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 16, paddingVertical: 14 },
  menuIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: "center", alignItems: "center" },
  menuLabel: { flex: 1, fontSize: 15, fontFamily: "Inter_500Medium" },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginHorizontal: 16, marginTop: 16, paddingVertical: 14, borderRadius: 14, borderWidth: 1 },
  logoutText: { fontSize: 15, fontFamily: "Inter_700Bold" },
  version: { textAlign: "center", fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 20 },
});
