import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StatusBadge from "@/components/StatusBadge";
import { VENDOR_LISTINGS, VendorListing, formatPrice } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";

export default function VendorListings() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [listings, setListings] = useState(VENDOR_LISTINGS);

  function toggleStatus(id: string) {
    setListings((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, status: l.status === "active" ? "inactive" : "active" } : l
      )
    );
  }

  function renderListing({ item }: { item: VendorListing }) {
    return (
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[styles.cardIcon, { backgroundColor: "#FF149920" }]}>
          <Ionicons name="cube-outline" size={26} color={colors.primary} />
        </View>
        <View style={styles.cardBody}>
          <View style={styles.cardHeader}>
            <Text style={[styles.cardName, { color: colors.foreground }]} numberOfLines={1}>{item.name}</Text>
            <StatusBadge status={item.status as any} />
          </View>
          <Text style={[styles.cardCat, { color: colors.mutedForeground }]}>{item.category}</Text>
          <View style={styles.cardMeta}>
            {item.pricing.daily && (
              <Text style={[styles.price, { color: colors.primary }]}>{formatPrice(item.pricing.daily)}/day</Text>
            )}
            <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />
            <Ionicons name="star" size={12} color="#FFD700" />
            <Text style={[styles.metaText, { color: colors.foreground }]}>{item.rating}</Text>
            <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{item.bookings} bookings</Text>
          </View>
          <View style={styles.cardFooter}>
            <Text style={[styles.earnings, { color: colors.mutedForeground }]}>Earned: <Text style={{ color: colors.foreground, fontFamily: "Inter_700Bold" }}>{formatPrice(item.earnings)}</Text></Text>
            <Pressable
              style={[styles.toggleBtn, { backgroundColor: item.status === "active" ? "#FF453A20" : "#34C75920", borderColor: item.status === "active" ? "#FF453A40" : "#34C75940" }]}
              onPress={() => toggleStatus(item.id)}
            >
              <Text style={[styles.toggleText, { color: item.status === "active" ? "#FF453A" : "#34C759" }]}>
                {item.status === "active" ? "Deactivate" : "Activate"}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 8, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>My Listings</Text>
        <Pressable
          style={[styles.addBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.push("/(vendor)/add-listing")}
        >
          <Ionicons name="add" size={20} color="#fff" />
          <Text style={styles.addBtnText}>Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={listings}
        keyExtractor={(item) => item.id}
        renderItem={renderListing}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="cube-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No listings yet</Text>
            <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>Add your first rental product</Text>
          </View>
        }
        scrollEnabled={listings.length > 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1 },
  title: { fontSize: 24, fontFamily: "Inter_700Bold" },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 },
  addBtnText: { color: "#fff", fontSize: 14, fontFamily: "Inter_700Bold" },
  list: { padding: 16, gap: 12 },
  card: { flexDirection: "row", gap: 14, padding: 14, borderRadius: 16, borderWidth: 1, alignItems: "flex-start" },
  cardIcon: { width: 54, height: 54, borderRadius: 14, justifyContent: "center", alignItems: "center", flexShrink: 0 },
  cardBody: { flex: 1, gap: 6 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  cardName: { flex: 1, fontSize: 15, fontFamily: "Inter_600SemiBold", marginRight: 8 },
  cardCat: { fontSize: 12, fontFamily: "Inter_400Regular" },
  cardMeta: { flexDirection: "row", alignItems: "center", gap: 8 },
  price: { fontSize: 13, fontFamily: "Inter_700Bold" },
  metaDivider: { width: 1, height: 12 },
  metaText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  earnings: { fontSize: 12, fontFamily: "Inter_400Regular" },
  toggleBtn: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  toggleText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyTitle: { fontSize: 18, fontFamily: "Inter_700Bold" },
  emptySub: { fontSize: 14, fontFamily: "Inter_400Regular" },
});
