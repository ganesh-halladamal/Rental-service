import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BookingCard from "@/components/BookingCard";
import { EARNINGS_DATA, VENDOR_BOOKINGS, VENDOR_LISTINGS, formatPrice } from "@/constants/mockData";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function VendorDashboard() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();

  const totalEarnings = EARNINGS_DATA.reduce((s, d) => s + d.amount, 0);
  const thisMonth = EARNINGS_DATA[EARNINGS_DATA.length - 1].amount;
  const pendingBookings = VENDOR_BOOKINGS.filter((b) => b.status === "pending").length;
  const activeListings = VENDOR_LISTINGS.filter((l) => l.status === "active").length;

  const maxEarning = Math.max(...EARNINGS_DATA.map((d) => d.amount));

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={["#FF149325", "#0A0A0A00"]}
        style={styles.headerGradient}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <View>
            <Text style={[styles.greeting, { color: colors.mutedForeground }]}>Welcome back,</Text>
            <Text style={[styles.vendorName, { color: colors.foreground }]}>{user?.name ?? "Vendor"}</Text>
          </View>
          <View style={styles.headerRight}>
            {!user?.isKycVerified && (
              <View style={[styles.kycBadge, { backgroundColor: "#FF950020", borderColor: "#FF950040" }]}>
                <Ionicons name="warning-outline" size={13} color="#FF9500" />
                <Text style={[styles.kycText, { color: "#FF9500" }]}>KYC Pending</Text>
              </View>
            )}
          </View>
        </View>
      </LinearGradient>

      {/* Stats grid */}
      <View style={styles.statsGrid}>
        {[
          { label: "This Month", value: formatPrice(thisMonth), icon: "trending-up", color: "#34C759" },
          { label: "Total Earned", value: formatPrice(totalEarnings), icon: "wallet-outline", color: colors.primary },
          { label: "Pending", value: pendingBookings.toString(), icon: "time-outline", color: "#FF9500" },
          { label: "Active Listings", value: activeListings.toString(), icon: "cube-outline", color: "#007AFF" },
        ].map((stat) => (
          <View key={stat.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.statIcon, { backgroundColor: stat.color + "20" }]}>
              <Ionicons name={stat.icon as any} size={18} color={stat.color} />
            </View>
            <Text style={[styles.statValue, { color: colors.foreground }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Earnings chart */}
      <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.chartHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Earnings (6 months)</Text>
          <Pressable onPress={() => router.push("/(vendor)/earnings")}>
            <Text style={[styles.seeAll, { color: colors.primary }]}>Details</Text>
          </Pressable>
        </View>
        <View style={styles.barsRow}>
          {EARNINGS_DATA.map((d) => {
            const heightPct = (d.amount / maxEarning) * 100;
            return (
              <View key={d.month} style={styles.barWrap}>
                <View style={styles.barContainer}>
                  <LinearGradient
                    colors={[colors.primary, "#FF006680"]}
                    style={[styles.bar, { height: `${Math.max(heightPct, 5)}%` as any }]}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                  />
                </View>
                <Text style={[styles.barLabel, { color: colors.mutedForeground }]}>{d.month}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Quick actions */}
      <View style={styles.quickActions}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Quick Actions</Text>
        <View style={styles.actionsRow}>
          {[
            { icon: "add-circle-outline", label: "Add Listing", route: "/(vendor)/add-listing", color: colors.primary },
            { icon: "calendar-outline", label: "Bookings", route: "/(vendor)/bookings", color: "#007AFF" },
            { icon: "cash-outline", label: "Earnings", route: "/(vendor)/earnings", color: "#34C759" },
            { icon: "chatbubbles-outline", label: "Messages", route: "/(vendor)/chat/index", color: "#FF9500" },
          ].map((action) => (
            <Pressable
              key={action.label}
              style={[styles.actionCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => router.push(action.route as any)}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color + "20" }]}>
                <Ionicons name={action.icon as any} size={22} color={action.color} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.foreground }]}>{action.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Pending bookings */}
      {VENDOR_BOOKINGS.filter((b) => b.status === "pending").length > 0 && (
        <View style={styles.pendingSection}>
          <View style={styles.sectionRow}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Pending Requests</Text>
            <View style={[styles.badge, { backgroundColor: "#FF950020" }]}>
              <Text style={[styles.badgeText, { color: "#FF9500" }]}>{pendingBookings} new</Text>
            </View>
          </View>
          {VENDOR_BOOKINGS.filter((b) => b.status === "pending").map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              showActions
              onAccept={() => {}}
              onReject={() => {}}
            />
          ))}
        </View>
      )}

      {/* Top listings */}
      <View style={styles.pendingSection}>
        <View style={styles.sectionRow}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Top Listings</Text>
          <Pressable onPress={() => router.push("/(vendor)/listings")}>
            <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
          </Pressable>
        </View>
        {VENDOR_LISTINGS.slice(0, 2).map((listing) => (
          <View key={listing.id} style={[styles.listingRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.listingIcon, { backgroundColor: "#FF149920" }]}>
              <Ionicons name="cube-outline" size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.listingName, { color: colors.foreground }]}>{listing.name}</Text>
              <Text style={[styles.listingCat, { color: colors.mutedForeground }]}>{listing.category}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={[styles.listingEarnings, { color: colors.primary }]}>{formatPrice(listing.earnings)}</Text>
              <Text style={[styles.listingBookings, { color: colors.mutedForeground }]}>{listing.bookings} bookings</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: { paddingBottom: 4 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", paddingHorizontal: 20, paddingBottom: 16 },
  greeting: { fontSize: 13, fontFamily: "Inter_400Regular" },
  vendorName: { fontSize: 24, fontFamily: "Inter_700Bold" },
  headerRight: { alignItems: "flex-end", gap: 8 },
  kycBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  kycText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, paddingHorizontal: 16, marginTop: 4 },
  statCard: { width: "47%", borderRadius: 14, borderWidth: 1, padding: 14, gap: 8 },
  statIcon: { width: 38, height: 38, borderRadius: 12, justifyContent: "center", alignItems: "center" },
  statValue: { fontSize: 20, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  chartCard: { margin: 16, borderRadius: 16, borderWidth: 1, padding: 16 },
  chartHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  seeAll: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  barsRow: { flexDirection: "row", alignItems: "flex-end", height: 100, gap: 8 },
  barWrap: { flex: 1, alignItems: "center", gap: 6, height: "100%" },
  barContainer: { flex: 1, width: "100%", justifyContent: "flex-end", borderRadius: 4, overflow: "hidden" },
  bar: { width: "100%", borderRadius: 4 },
  barLabel: { fontSize: 10, fontFamily: "Inter_500Medium" },
  quickActions: { paddingHorizontal: 16, marginBottom: 16 },
  actionsRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  actionCard: { flex: 1, alignItems: "center", padding: 12, borderRadius: 14, borderWidth: 1, gap: 8 },
  actionIcon: { width: 44, height: 44, borderRadius: 14, justifyContent: "center", alignItems: "center" },
  actionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", textAlign: "center" },
  pendingSection: { paddingHorizontal: 16, gap: 12, marginBottom: 16 },
  sectionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 11, fontFamily: "Inter_700Bold" },
  listingRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 14, borderWidth: 1 },
  listingIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: "center", alignItems: "center" },
  listingName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  listingCat: { fontSize: 12, fontFamily: "Inter_400Regular" },
  listingEarnings: { fontSize: 15, fontFamily: "Inter_700Bold" },
  listingBookings: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
