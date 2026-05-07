import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import DurationSelector from "@/components/DurationSelector";
import { DurationType, PRODUCTS, formatPrice, getDurationLabel, getProductImage } from "@/constants/mockData";
import { useWishlist } from "@/context/WishlistContext";
import { useColors } from "@/hooks/useColors";

export default function ProductDetail() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const product = PRODUCTS.find((p) => p.id === id);
  const [duration, setDuration] = useState<DurationType>(
    product?.pricing.daily ? "daily" : "hourly"
  );

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: colors.mutedForeground }}>Product not found</Text>
      </View>
    );
  }

  const price = product.pricing[duration] ?? 0;
  const wishlisted = isWishlisted(product.id);
  const availableDurations = Object.keys(product.pricing) as DurationType[];

  function handleBook() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push({ pathname: "/(customer)/booking", params: { productId: product!.id, duration } });
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Image */}
        <View style={styles.imageWrap}>
          <Image source={getProductImage(product.images[0])} style={styles.image} contentFit="cover" />
          <LinearGradient
            colors={["#0A0A0AFF", "#0A0A0A00"]}
            style={[styles.imageGradientTop, { height: insets.top + 60 }]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />
          <LinearGradient
            colors={["#0A0A0A00", "#0A0A0AFF"]}
            style={styles.imageGradientBottom}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />
          {/* Back & Wishlist */}
          <View style={[styles.imageActions, { top: insets.top + 8 }]}>
            <Pressable style={styles.imageBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </Pressable>
            <Pressable
              style={styles.imageBtn}
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); toggleWishlist(product.id); }}
            >
              <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={22} color={wishlisted ? colors.primary : "#fff"} />
            </Pressable>
          </View>
        </View>

        <View style={styles.content}>
          {/* Category + Name */}
          <Text style={[styles.category, { color: colors.primary }]}>{product.category}</Text>
          <Text style={[styles.name, { color: colors.foreground }]}>{product.name}</Text>

          {/* Rating + Location */}
          <View style={styles.metaRow}>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={[styles.rating, { color: colors.foreground }]}>{product.rating}</Text>
              <Text style={[styles.reviewCnt, { color: colors.mutedForeground }]}>({product.reviewCount} reviews)</Text>
            </View>
            <View style={styles.metaDivider} />
            <Ionicons name="location-outline" size={14} color={colors.mutedForeground} />
            <Text style={[styles.location, { color: colors.mutedForeground }]}>{product.distance} km · {product.location}</Text>
          </View>

          {/* Vendor */}
          <Pressable style={[styles.vendorRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.vendorAvatar, { backgroundColor: "#FF149320" }]}>
              <Text style={[styles.vendorInitial, { color: colors.primary }]}>
                {product.vendorName.charAt(0)}
              </Text>
            </View>
            <View>
              <Text style={[styles.vendorLabel, { color: colors.mutedForeground }]}>Vendor</Text>
              <Text style={[styles.vendorName, { color: colors.foreground }]}>{product.vendorName}</Text>
            </View>
            <View style={{ flex: 1 }} />
            <Pressable
              style={[styles.chatBtn, { borderColor: colors.primary }]}
              onPress={() => router.push({ pathname: "/(customer)/chat/[id]", params: { id: "c1" } })}
            >
              <Ionicons name="chatbubble-outline" size={14} color={colors.primary} />
              <Text style={[styles.chatBtnText, { color: colors.primary }]}>Chat</Text>
            </Pressable>
          </Pressable>

          {/* Specs */}
          <View style={[styles.specsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.specsTitle, { color: colors.foreground }]}>Specifications</Text>
            <View style={styles.specsGrid}>
              {product.specifications.map((spec, i) => (
                <View key={i} style={[styles.specItem, { backgroundColor: colors.muted }]}>
                  <Ionicons name="checkmark-circle" size={14} color={colors.primary} />
                  <Text style={[styles.specText, { color: colors.foreground }]}>{spec}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Description */}
          <View>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>About</Text>
            <Text style={[styles.description, { color: colors.mutedForeground }]}>{product.description}</Text>
          </View>

          {/* Duration selector */}
          <View>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Rental Duration</Text>
            <DurationSelector selected={duration} onSelect={setDuration} available={availableDurations} />
          </View>

          {/* Pricing breakdown */}
          <View style={[styles.priceCard, { backgroundColor: "#FF149315", borderColor: "#FF149440" }]}>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.mutedForeground }]}>Rental price</Text>
              <Text style={[styles.priceValue, { color: colors.foreground }]}>{formatPrice(price)}{getDurationLabel(duration)}</Text>
            </View>
            <View style={[styles.priceDivider, { backgroundColor: "#FF149430" }]} />
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.mutedForeground }]}>Security deposit</Text>
              <Text style={[styles.priceValue, { color: colors.foreground }]}>{formatPrice(product.deposit)}</Text>
            </View>
            <Text style={[styles.depositNote, { color: colors.mutedForeground }]}>
              Deposit is fully refundable after rental completion
            </Text>
          </View>

          {/* Tags */}
          <View style={styles.tagsRow}>
            {product.tags.map((tag) => (
              <View key={tag} style={[styles.tag, { backgroundColor: colors.muted }]}>
                <Text style={[styles.tagText, { color: colors.mutedForeground }]}>#{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Book Now footer */}
      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + 8 }]}>
        <View>
          <Text style={[styles.footerLabel, { color: colors.mutedForeground }]}>Starting from</Text>
          <Text style={[styles.footerPrice, { color: colors.primary }]}>
            {formatPrice(price)}<Text style={{ fontSize: 13, color: colors.mutedForeground }}>{getDurationLabel(duration)}</Text>
          </Text>
        </View>
        <Pressable style={[styles.bookBtn, { backgroundColor: colors.primary }]} onPress={handleBook}>
          <Text style={styles.bookBtnText}>Book Now</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  imageWrap: { height: 300, position: "relative" },
  image: { width: "100%", height: "100%" },
  imageGradientTop: { position: "absolute", top: 0, left: 0, right: 0 },
  imageGradientBottom: { position: "absolute", bottom: 0, left: 0, right: 0, height: 100 },
  imageActions: { position: "absolute", left: 16, right: 16, flexDirection: "row", justifyContent: "space-between" },
  imageBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  content: { padding: 20, gap: 16 },
  category: { fontSize: 11, fontFamily: "Inter_700Bold", textTransform: "uppercase", letterSpacing: 1 },
  name: { fontSize: 24, fontFamily: "Inter_700Bold", lineHeight: 30 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  ratingBox: { flexDirection: "row", alignItems: "center", gap: 4 },
  rating: { fontSize: 14, fontFamily: "Inter_700Bold" },
  reviewCnt: { fontSize: 13, fontFamily: "Inter_400Regular" },
  metaDivider: { width: 4, height: 4, borderRadius: 2, backgroundColor: "#444" },
  location: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1 },
  vendorRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 14, borderWidth: 1 },
  vendorAvatar: { width: 42, height: 42, borderRadius: 21, justifyContent: "center", alignItems: "center" },
  vendorInitial: { fontSize: 18, fontFamily: "Inter_700Bold" },
  vendorLabel: { fontSize: 10, fontFamily: "Inter_400Regular" },
  vendorName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  chatBtn: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  chatBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  specsCard: { borderRadius: 14, borderWidth: 1, padding: 14, gap: 10 },
  specsTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  specsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  specItem: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  specText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold", marginBottom: 8 },
  description: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 21 },
  priceCard: { borderRadius: 14, borderWidth: 1, padding: 14, gap: 10 },
  priceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  priceLabel: { fontSize: 13, fontFamily: "Inter_400Regular" },
  priceValue: { fontSize: 15, fontFamily: "Inter_700Bold" },
  priceDivider: { height: 1 },
  depositNote: { fontSize: 11, fontFamily: "Inter_400Regular" },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  tagText: { fontSize: 12, fontFamily: "Inter_400Regular" },
  footer: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1 },
  footerLabel: { fontSize: 11, fontFamily: "Inter_400Regular" },
  footerPrice: { fontSize: 22, fontFamily: "Inter_700Bold" },
  bookBtn: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 14 },
  bookBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
});
