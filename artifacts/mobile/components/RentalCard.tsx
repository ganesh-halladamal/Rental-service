import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useWishlist } from "@/context/WishlistContext";
import { useColors } from "@/hooks/useColors";
import { DurationType, Product, formatPrice, getDurationLabel } from "@/constants/mockData";

interface Props {
  product: Product;
  preferredDuration?: DurationType;
  compact?: boolean;
}

export default function RentalCard({ product, preferredDuration = "daily", compact = false }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const price = product.pricing[preferredDuration];
  const displayPrice = price ? `${formatPrice(price)}${getDurationLabel(preferredDuration)}` : "";

  function handleWishlist() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleWishlist(product.id);
  }

  return (
    <Pressable
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, compact && styles.compact]}
      onPress={() => router.push({ pathname: "/(customer)/product/[id]", params: { id: product.id } })}
    >
      <View style={styles.imageContainer}>
        <Image
          source={require("../assets/images/hero_banner.png")}
          style={[styles.image, compact && styles.compactImage]}
          contentFit="cover"
        />
        <Pressable style={styles.wishlistBtn} onPress={handleWishlist}>
          <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={20} color={wishlisted ? colors.primary : "#fff"} />
        </Pressable>
        {!product.available && (
          <View style={[styles.unavailableBadge, { backgroundColor: "rgba(0,0,0,0.7)" }]}>
            <Text style={styles.unavailableText}>Unavailable</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={[styles.category, { color: colors.primary }]} numberOfLines={1}>{product.category}</Text>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>{product.name}</Text>
        <View style={styles.row}>
          <Ionicons name="location-outline" size={12} color={colors.mutedForeground} />
          <Text style={[styles.location, { color: colors.mutedForeground }]} numberOfLines={1}>
            {product.distance} km · {product.location}
          </Text>
        </View>
        <View style={styles.footer}>
          <View style={styles.rating}>
            <Ionicons name="star" size={12} color="#FFD700" />
            <Text style={[styles.ratingText, { color: colors.foreground }]}>{product.rating}</Text>
            <Text style={[styles.reviewCount, { color: colors.mutedForeground }]}>({product.reviewCount})</Text>
          </View>
          <Text style={[styles.price, { color: colors.primary }]}>{displayPrice}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    width: 200,
    marginRight: 12,
  },
  compact: {
    width: 160,
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 140,
  },
  compactImage: {
    height: 110,
  },
  wishlistBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
    padding: 6,
  },
  unavailableBadge: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingVertical: 4,
  },
  unavailableText: {
    color: "#fff",
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  content: {
    padding: 10,
    gap: 3,
  },
  category: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  location: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  reviewCount: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  price: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
});
