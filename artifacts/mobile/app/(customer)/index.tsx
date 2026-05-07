import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CategoryCard from "@/components/CategoryCard";
import RentalCard from "@/components/RentalCard";
import SearchBar from "@/components/SearchBar";
import { CATEGORIES, DurationType, PRODUCTS } from "@/constants/mockData";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const DURATION_OPTIONS: { label: string; value: DurationType }[] = [
  { label: "Hourly", value: "hourly" },
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
];

export default function CustomerHome() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const [searchText, setSearchText] = useState("");
  const [duration, setDuration] = useState<DurationType>("daily");

  const featured = PRODUCTS.slice(0, 4);
  const nearby = PRODUCTS.slice(2, 7);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={14} color={colors.primary} />
            <Text style={[styles.locationText, { color: colors.mutedForeground }]}>Mumbai, Maharashtra</Text>
            <Ionicons name="chevron-down" size={12} color={colors.mutedForeground} />
          </View>
          <Text style={[styles.greeting, { color: colors.foreground }]}>
            Hey, {user?.name?.split(" ")[0] ?? "there"} 
          </Text>
        </View>
        <View style={styles.headerRight}>
          <Pressable
            style={[styles.iconBtn, { backgroundColor: colors.muted }]}
            onPress={() => router.push("/(customer)/notifications")}
          >
            <Ionicons name="notifications-outline" size={20} color={colors.foreground} />
            <View style={[styles.notifDot, { backgroundColor: colors.primary }]} />
          </Pressable>
          <Pressable
            style={[styles.iconBtn, { backgroundColor: colors.muted }]}
            onPress={() => router.push("/(customer)/wishlist")}
          >
            <Ionicons name="heart-outline" size={20} color={colors.foreground} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Search */}
        <View style={styles.searchWrap}>
          <SearchBar
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search cranes, cameras, bikes..."
            onFilter={() => router.push("/(customer)/search")}
          />
        </View>

        {/* Hero Banner */}
        <Pressable style={styles.heroBanner}>
          <Image source={require("../../assets/images/hero_banner.png")} style={styles.heroBannerImg} contentFit="cover" />
          <LinearGradient
            colors={["#0A0A0AFF", "#0A0A0A00", "#FF149380"]}
            style={StyleSheet.absoluteFillObject}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
          />
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTag}>FEATURED DEAL</Text>
            <Text style={styles.bannerTitle}>50T Mobile Crane</Text>
            <Text style={styles.bannerPrice}>from ₹8,000 / day</Text>
          </View>
        </Pressable>

        {/* Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Categories</Text>
            <Pressable onPress={() => router.push("/(customer)/search")}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
            {CATEGORIES.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </ScrollView>
        </View>

        {/* Duration filter */}
        <View style={styles.durationRow}>
          {DURATION_OPTIONS.map((opt) => (
            <Pressable
              key={opt.value}
              style={[
                styles.durationChip,
                {
                  backgroundColor: duration === opt.value ? colors.primary : colors.muted,
                  borderColor: duration === opt.value ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setDuration(opt.value)}
            >
              <Text style={[styles.durationLabel, { color: duration === opt.value ? "#fff" : colors.mutedForeground }]}>
                {opt.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Featured listings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Featured</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listingsRow}>
            {featured.map((p) => (
              <RentalCard key={p.id} product={p} preferredDuration={duration} />
            ))}
          </ScrollView>
        </View>

        {/* Nearby */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Near You</Text>
            <View style={styles.locationPill}>
              <Ionicons name="navigate" size={11} color={colors.primary} />
              <Text style={[styles.locationPillText, { color: colors.primary }]}>Mumbai</Text>
            </View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listingsRow}>
            {nearby.map((p) => (
              <RentalCard key={p.id} product={p} preferredDuration={duration} />
            ))}
          </ScrollView>
        </View>

        {/* Promo banner */}
        <Pressable style={[styles.promoBanner, { backgroundColor: "#FF149315", borderColor: "#FF149340" }]}>
          <LinearGradient
            colors={["#FF149300", "#FF149320"]}
            style={StyleSheet.absoluteFillObject}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <Ionicons name="shield-checkmark" size={32} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.promoTitle, { color: colors.foreground }]}>Verified Vendors Only</Text>
            <Text style={[styles.promoSub, { color: colors.mutedForeground }]}>
              All vendors are KYC verified. Your rentals are safe.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.primary} />
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", borderBottomWidth: 1 },
  headerLeft: { gap: 2 },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  locationText: { fontSize: 12, fontFamily: "Inter_400Regular" },
  greeting: { fontSize: 22, fontFamily: "Inter_700Bold" },
  headerRight: { flexDirection: "row", gap: 8 },
  iconBtn: { width: 38, height: 38, borderRadius: 12, justifyContent: "center", alignItems: "center", position: "relative" },
  notifDot: { width: 8, height: 8, borderRadius: 4, position: "absolute", top: 7, right: 7 },
  searchWrap: { paddingHorizontal: 20, paddingVertical: 14 },
  heroBanner: { marginHorizontal: 20, borderRadius: 18, overflow: "hidden", height: 160, marginBottom: 8 },
  heroBannerImg: { width: "100%", height: "100%" },
  bannerContent: { position: "absolute", bottom: 16, left: 16 },
  bannerTag: { color: "#FF1493", fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 1, marginBottom: 4 },
  bannerTitle: { color: "#fff", fontSize: 20, fontFamily: "Inter_700Bold" },
  bannerPrice: { color: "rgba(255,255,255,0.8)", fontSize: 13, fontFamily: "Inter_400Regular" },
  section: { marginTop: 20 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontFamily: "Inter_700Bold" },
  seeAll: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  catRow: { paddingHorizontal: 20 },
  durationRow: { flexDirection: "row", gap: 8, paddingHorizontal: 20, marginTop: 20 },
  durationChip: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  durationLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  listingsRow: { paddingHorizontal: 20 },
  locationPill: { flexDirection: "row", alignItems: "center", gap: 3 },
  locationPillText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  promoBanner: { marginHorizontal: 20, marginTop: 20, borderRadius: 16, borderWidth: 1, padding: 16, flexDirection: "row", alignItems: "center", gap: 14, overflow: "hidden" },
  promoTitle: { fontSize: 14, fontFamily: "Inter_700Bold", marginBottom: 2 },
  promoSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
