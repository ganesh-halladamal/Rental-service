import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CATEGORIES } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";

const DURATION_FIELDS = [
  { key: "hourly", label: "Hourly Rate (₹)" },
  { key: "daily", label: "Daily Rate (₹)" },
  { key: "weekly", label: "Weekly Rate (₹)" },
  { key: "monthly", label: "Monthly Rate (₹)" },
];

export default function AddListingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [pricing, setPricing] = useState<Record<string, string>>({});
  const [deposit, setDeposit] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  function updatePricing(key: string, value: string) {
    setPricing((p) => ({ ...p, [key]: value.replace(/[^0-9]/g, "") }));
  }

  function handleSubmit() {
    if (!name || !categoryId || !location) {
      Alert.alert("Missing Fields", "Please fill in name, category, and location.");
      return;
    }
    if (!Object.values(pricing).some((v) => v)) {
      Alert.alert("Pricing Required", "Add at least one pricing option.");
      return;
    }
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTimeout(() => {
      setLoading(false);
      Alert.alert("Listing Submitted!", "Your listing is under review and will be live shortly.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    }, 1500);
  }

  const inputStyle = [styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.foreground }];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 8, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>Add Listing</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {/* Images */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Photos / Videos</Text>
          <Pressable style={[styles.imageUploadBtn, { borderColor: colors.primary, backgroundColor: "#FF149910" }]}>
            <Ionicons name="camera-outline" size={28} color={colors.primary} />
            <Text style={[styles.imageUploadText, { color: colors.primary }]}>Add Photos</Text>
            <Text style={[styles.imageUploadSub, { color: colors.mutedForeground }]}>Up to 10 photos + 1 video</Text>
          </Pressable>
        </View>

        {/* Name */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Listing Name *</Text>
          <TextInput
            style={inputStyle}
            value={name}
            onChangeText={setName}
            placeholder="e.g., 100 KVA Silent Generator"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>

        {/* Category */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Category *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat.id}
                style={[
                  styles.catChip,
                  {
                    backgroundColor: categoryId === cat.id ? colors.primary : colors.muted,
                    borderColor: categoryId === cat.id ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => { setCategoryId(cat.id); Haptics.selectionAsync(); }}
              >
                <Ionicons name={cat.icon as any} size={14} color={categoryId === cat.id ? "#fff" : colors.mutedForeground} />
                <Text style={[styles.catChipText, { color: categoryId === cat.id ? "#fff" : colors.mutedForeground }]}>{cat.name}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Description</Text>
          <TextInput
            style={[inputStyle, styles.textarea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe your equipment, condition, included accessories..."
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Pricing */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Pricing (set at least one) *</Text>
          <View style={styles.pricingGrid}>
            {DURATION_FIELDS.map((field) => (
              <View key={field.key} style={styles.priceField}>
                <Text style={[styles.priceFieldLabel, { color: colors.mutedForeground }]}>{field.label}</Text>
                <View style={[styles.priceInputWrap, { backgroundColor: colors.input, borderColor: pricing[field.key] ? colors.primary : colors.border }]}>
                  <Text style={[styles.rupeeSign, { color: colors.mutedForeground }]}>₹</Text>
                  <TextInput
                    style={[styles.priceInput, { color: colors.foreground }]}
                    value={pricing[field.key] ?? ""}
                    onChangeText={(v) => updatePricing(field.key, v)}
                    keyboardType="numeric"
                    placeholder="0"
                    placeholderTextColor={colors.mutedForeground}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Deposit */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Security Deposit (₹)</Text>
          <View style={[styles.priceInputWrap, { backgroundColor: colors.input, borderColor: colors.border }]}>
            <Text style={[styles.rupeeSign, { color: colors.mutedForeground }]}>₹</Text>
            <TextInput
              style={[styles.priceInput, { color: colors.foreground }]}
              value={deposit}
              onChangeText={(v) => setDeposit(v.replace(/[^0-9]/g, ""))}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor={colors.mutedForeground}
            />
          </View>
        </View>

        {/* Location */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Location *</Text>
          <View style={[styles.locationWrap, { backgroundColor: colors.input, borderColor: colors.border }]}>
            <Ionicons name="location-outline" size={18} color={colors.mutedForeground} />
            <TextInput
              style={[styles.locationInput, { color: colors.foreground }]}
              value={location}
              onChangeText={setLocation}
              placeholder="e.g., Andheri East, Mumbai"
              placeholderTextColor={colors.mutedForeground}
            />
          </View>
        </View>

        {/* Submit */}
        <Pressable
          style={[styles.submitBtn, { backgroundColor: loading ? colors.muted : colors.primary }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <Text style={[styles.submitText, { color: colors.mutedForeground }]}>Submitting...</Text>
          ) : (
            <>
              <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
              <Text style={styles.submitText}>Submit Listing</Text>
            </>
          )}
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1 },
  title: { fontSize: 18, fontFamily: "Inter_700Bold" },
  content: { padding: 20, gap: 20, paddingBottom: 40 },
  section: { gap: 10 },
  sectionLabel: { fontSize: 14, fontFamily: "Inter_700Bold" },
  imageUploadBtn: { borderWidth: 2, borderStyle: "dashed", borderRadius: 14, padding: 24, alignItems: "center", gap: 8 },
  imageUploadText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  imageUploadSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: "Inter_400Regular" },
  textarea: { height: 100 },
  categoryRow: { gap: 8, paddingVertical: 4 },
  catChip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  catChipText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  pricingGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  priceField: { width: "47%", gap: 6 },
  priceFieldLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  priceInputWrap: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, height: 48 },
  rupeeSign: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginRight: 6 },
  priceInput: { flex: 1, fontSize: 16, fontFamily: "Inter_500Medium" },
  locationWrap: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, height: 48, gap: 10 },
  locationInput: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular" },
  submitBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, height: 56, borderRadius: 14, marginTop: 8 },
  submitText: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
});
