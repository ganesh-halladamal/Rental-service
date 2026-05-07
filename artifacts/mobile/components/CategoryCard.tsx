import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import { Category } from "@/constants/mockData";

interface Props {
  category: Category;
}

export default function CategoryCard({ category }: Props) {
  const colors = useColors();
  const router = useRouter();

  return (
    <Pressable
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => router.push({ pathname: "/(customer)/search", params: { categoryId: category.id, categoryName: category.name } })}
    >
      <Image source={category.image} style={styles.image} contentFit="cover" />
      <View style={[styles.overlay, { backgroundColor: "rgba(0,0,0,0.55)" }]} />
      <View style={styles.content}>
        <Ionicons name={category.icon as any} size={22} color={colors.primary} />
        <Text style={styles.name} numberOfLines={1}>{category.name}</Text>
        <Text style={[styles.count, { color: colors.mutedForeground }]}>{category.count}+</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 90,
    height: 100,
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
    marginRight: 10,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    padding: 8,
  },
  name: {
    color: "#fff",
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  count: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
  },
});
