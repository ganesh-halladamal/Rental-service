import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import SearchBar from "@/components/SearchBar";
import { CATEGORIES, DurationType, PRODUCTS, Product, formatPrice, getDurationLabel } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";
import { Image } from "expo-image";
import { useWishlist } from "@/context/WishlistContext";
import * as Haptics from "expo-haptics";

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ categoryId?: string; categoryName?: string }>();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(params.categoryId ?? "all");
  const [duration, setDuration] = useState<DurationType>("daily");
  const [sortBy, setSortBy] = useState<"price" | "rating" | "distance">("rating");

  const DURATIONS: DurationType[] = ["hourly", "daily", "weekly", "monthly"];

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = selectedCategory === "all" || p.categoryId === selectedCategory;
    const matchQuery = !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase());
    const hasPrice = !!p.pricing[duration];
    return matchCat && matchQuery && hasPrice;
  }).sort((a, b) => {
    if (sortBy === "price") return (a.pricing[duration] ?? 0) - (b.pricing[duration] ?? 0);
    if (sortBy === "distance") return a.distance - b.distance;
    return b.rating - a.rating;
  });

  function renderProduct({ item }: { item: Product }) {
    const price = item.pricing[duration];
    const wishlisted = isWishlisted(item.id);
    return (
      <Pressable
        style={[styles.listCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => router.push({ pathname: "/(customer)/product/[id]", params: { id: item.id } })}
      >
        <Image source={require("../../assets/images/hero_banner.png")} style={styles.listCardImage} contentFit="cover" />
        <View style={styles.listCardContent}>
          <Text style={[styles.listCat, { color: colors.primary }]}>{item.category}</Text>
          <Text style={[styles.listName, { color: colors.foreground }]} numberOfLines={2}>{item.name}</Text>
          <View style={styles.listMeta}>
            <Ionicons name="star" size={12} color="#FFD700" />
            <Text style={[styles.listRating, { color: colors.foreground }]}>{item.rating}</Text>
            <Text style={[styles.listDot, { color: colors.mutedForeground }]}>·</Text>
            <Ionicons name="location-outline" size={12} color={colors.mutedForeground} />
            <Text style={[styles.listDist, { color: colors.mutedForeground }]}>{item.distance} km</Text>
          </View>
          <View style={styles.listFooter}>
            {price ? (
              <Text style={[styles.listPrice, { color: colors.primary }]}>
                {formatPrice(price)}<Text style={{ fontSize: 11, color: colors.mutedForeground }}>{getDurationLabel(duration)}</Text>
              </Text>
            ) : <Text style={[{ color: colors.mutedForeground, fontSize: 12 }]}>N/A for {duration}</Text>}
            <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); toggleWishlist(item.id); }}>
              <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={20} color={wishlisted ? colors.primary : colors.mutedForeground} />
            </Pressable>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <SearchBar value={query} onChangeText={setQuery} placeholder="Search rentals..." autoFocus={!params.categoryId} />
        </View>
      </View>

      {/* Category chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.catScroll, { borderBottomColor: colors.border }]} contentContainerStyle={styles.catContent}>
        <Pressable
          style={[styles.catChip, { backgroundColor: selectedCategory === "all" ? colors.primary : colors.muted, borderColor: selectedCategory === "all" ? colors.primary : colors.border }]}
          onPress={() => setSelectedCategory("all")}
        >
          <Text style={[styles.catChipText, { color: selectedCategory === "all" ? "#fff" : colors.mutedForeground }]}>All</Text>
        </Pressable>
        {CATEGORIES.map((c) => (
          <Pressable
            key={c.id}
            style={[styles.catChip, { backgroundColor: selectedCategory === c.id ? colors.primary : colors.muted, borderColor: selectedCategory === c.id ? colors.primary : colors.border }]}
            onPress={() => setSelectedCategory(c.id)}
          >
            <Ionicons name={c.icon as any} size={13} color={selectedCategory === c.id ? "#fff" : colors.mutedForeground} />
            <Text style={[styles.catChipText, { color: selectedCategory === c.id ? "#fff" : colors.mutedForeground }]}>{c.name}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Filters row */}
      <View style={[styles.filtersRow, { borderBottomColor: colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {DURATIONS.map((d) => (
            <Pressable
              key={d}
              style={[styles.filterChip, { backgroundColor: duration === d ? "#FF149320" : "transparent", borderColor: duration === d ? colors.primary : colors.border }]}
              onPress={() => setDuration(d)}
            >
              <Text style={[styles.filterText, { color: duration === d ? colors.primary : colors.mutedForeground }]}>{d.charAt(0).toUpperCase() + d.slice(1)}</Text>
            </Pressable>
          ))}
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          {(["rating", "price", "distance"] as const).map((s) => (
            <Pressable
              key={s}
              style={[styles.filterChip, { backgroundColor: sortBy === s ? "#FF149320" : "transparent", borderColor: sortBy === s ? colors.primary : colors.border }]}
              onPress={() => setSortBy(s)}
            >
              <Ionicons
                name={s === "rating" ? "star-outline" : s === "price" ? "pricetag-outline" : "navigate-outline"}
                size={12}
                color={sortBy === s ? colors.primary : colors.mutedForeground}
              />
              <Text style={[styles.filterText, { color: sortBy === s ? colors.primary : colors.mutedForeground }]}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Results */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        contentContainerStyle={styles.results}
        ListHeaderComponent={
          <Text style={[styles.resultCount, { color: colors.mutedForeground }]}>{filtered.length} results</Text>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No rentals found</Text>
          </View>
        }
        scrollEnabled={filtered.length > 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1 },
  catScroll: { maxHeight: 54, borderBottomWidth: 1 },
  catContent: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  catChip: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  catChipText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  filtersRow: { paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1 },
  filterChip: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  filterText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  divider: { width: 1, height: "100%", alignSelf: "stretch" },
  results: { padding: 16, gap: 12 },
  resultCount: { fontSize: 12, fontFamily: "Inter_400Regular", marginBottom: 8 },
  listCard: { flexDirection: "row", borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  listCardImage: { width: 110, height: 110 },
  listCardContent: { flex: 1, padding: 12, gap: 3 },
  listCat: { fontSize: 10, fontFamily: "Inter_700Bold", textTransform: "uppercase", letterSpacing: 0.5 },
  listName: { fontSize: 14, fontFamily: "Inter_600SemiBold", lineHeight: 19 },
  listMeta: { flexDirection: "row", alignItems: "center", gap: 3 },
  listRating: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  listDot: { fontSize: 12 },
  listDist: { fontSize: 12, fontFamily: "Inter_400Regular" },
  listFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 4 },
  listPrice: { fontSize: 16, fontFamily: "Inter_700Bold" },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 16, fontFamily: "Inter_400Regular" },
});
