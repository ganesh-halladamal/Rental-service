import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import DurationSelector from "@/components/DurationSelector";
import { DurationType, PRODUCTS, formatPrice, getDurationLabel } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";

const DURATION_DAYS: Record<DurationType, number> = { hourly: 1/24, daily: 1, weekly: 7, monthly: 30 };

export default function BookingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { productId, duration: initialDuration } = useLocalSearchParams<{ productId: string; duration: DurationType }>();

  const product = PRODUCTS.find((p) => p.id === productId);
  const [duration, setDuration] = useState<DurationType>(initialDuration ?? "daily");
  const [quantity, setQuantity] = useState(1);
  const [startDate] = useState(new Date());

  if (!product) return null;

  const pricePerUnit = product.pricing[duration] ?? 0;
  const totalRental = pricePerUnit * quantity;
  const gst = Math.round(totalRental * 0.18);
  const grandTotal = totalRental + gst;
  const availableDurations = Object.keys(product.pricing) as DurationType[];

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + Math.ceil(quantity * DURATION_DAYS[duration]));

  function handlePayment() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      "Confirm Booking",
      `Pay ${formatPrice(grandTotal + product.deposit)} (rental + deposit) via Razorpay?\n\nDeposit of ${formatPrice(product.deposit)} is fully refundable.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Pay Now",
          onPress: () => {
            // In production: integrate Razorpay SDK
            Alert.alert("Booking Confirmed!", "Your rental request has been sent to the vendor.", [
              { text: "View Bookings", onPress: () => router.replace("/(customer)/bookings") },
            ]);
          },
        },
      ]
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Book Rental</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Product summary */}
        <View style={[styles.productCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.productIcon, { backgroundColor: "#FF149320" }]}>
            <Ionicons name="cube-outline" size={24} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.productCategory, { color: colors.primary }]}>{product.category}</Text>
            <Text style={[styles.productName, { color: colors.foreground }]}>{product.name}</Text>
            <Text style={[styles.vendorName, { color: colors.mutedForeground }]}>{product.vendorName}</Text>
          </View>
        </View>

        {/* Duration */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Rental Type</Text>
          <DurationSelector selected={duration} onSelect={setDuration} available={availableDurations} />
        </View>

        {/* Quantity */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Duration ({duration === "hourly" ? "hours" : duration === "daily" ? "days" : duration === "weekly" ? "weeks" : "months"})</Text>
          <View style={styles.qtyRow}>
            <Pressable
              style={[styles.qtyBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}
              onPress={() => { if (quantity > 1) { setQuantity(q => q - 1); Haptics.selectionAsync(); } }}
            >
              <Ionicons name="remove" size={20} color={colors.foreground} />
            </Pressable>
            <Text style={[styles.qtyText, { color: colors.foreground }]}>{quantity}</Text>
            <Pressable
              style={[styles.qtyBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}
              onPress={() => { setQuantity(q => q + 1); Haptics.selectionAsync(); }}
            >
              <Ionicons name="add" size={20} color={colors.foreground} />
            </Pressable>
          </View>
        </View>

        {/* Dates */}
        <View style={[styles.dateCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.dateItem}>
            <Ionicons name="calendar-outline" size={18} color={colors.primary} />
            <View>
              <Text style={[styles.dateLabel, { color: colors.mutedForeground }]}>Start</Text>
              <Text style={[styles.dateValue, { color: colors.foreground }]}>
                {startDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </Text>
            </View>
          </View>
          <View style={[styles.dateDivider, { backgroundColor: colors.border }]} />
          <View style={styles.dateItem}>
            <Ionicons name="calendar" size={18} color={colors.primary} />
            <View>
              <Text style={[styles.dateLabel, { color: colors.mutedForeground }]}>End</Text>
              <Text style={[styles.dateValue, { color: colors.foreground }]}>
                {endDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </Text>
            </View>
          </View>
        </View>

        {/* Price breakdown */}
        <View style={[styles.priceCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Price Breakdown</Text>
          {[
            { label: `Rental (${formatPrice(pricePerUnit)}${getDurationLabel(duration)} × ${quantity})`, value: totalRental },
            { label: "GST (18%)", value: gst },
          ].map((item, i) => (
            <View key={i} style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.mutedForeground }]}>{item.label}</Text>
              <Text style={[styles.priceValue, { color: colors.foreground }]}>{formatPrice(item.value)}</Text>
            </View>
          ))}
          <View style={[styles.priceDivider, { backgroundColor: colors.border }]} />
          <View style={styles.priceRow}>
            <Text style={[styles.totalLabel, { color: colors.foreground }]}>Rental Total</Text>
            <Text style={[styles.totalValue, { color: colors.primary }]}>{formatPrice(grandTotal)}</Text>
          </View>
          <View style={[styles.depositBox, { backgroundColor: "#FF149415", borderColor: "#FF149430" }]}>
            <Ionicons name="shield-checkmark-outline" size={16} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.depositLabel, { color: colors.foreground }]}>Security Deposit: {formatPrice(product.deposit)}</Text>
              <Text style={[styles.depositNote, { color: colors.mutedForeground }]}>Fully refundable after completion</Text>
            </View>
          </View>
          <View style={[styles.priceDivider, { backgroundColor: colors.border }]} />
          <View style={styles.priceRow}>
            <Text style={[styles.totalLabel, { color: colors.foreground }]}>Grand Total</Text>
            <Text style={[styles.grandTotal, { color: colors.primary }]}>{formatPrice(grandTotal + product.deposit)}</Text>
          </View>
        </View>

        {/* Policy */}
        <View style={[styles.policyCard, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Ionicons name="information-circle-outline" size={16} color={colors.mutedForeground} />
          <Text style={[styles.policyText, { color: colors.mutedForeground }]}>
            Free cancellation up to 24 hours before start. 50% refund for cancellations within 24 hours.
          </Text>
        </View>
      </ScrollView>

      {/* Pay button */}
      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + 8 }]}>
        <View>
          <Text style={[styles.footerLabel, { color: colors.mutedForeground }]}>Grand Total (incl. deposit)</Text>
          <Text style={[styles.footerPrice, { color: colors.primary }]}>{formatPrice(grandTotal + product.deposit)}</Text>
        </View>
        <Pressable style={[styles.payBtn, { backgroundColor: colors.primary }]} onPress={handlePayment}>
          <Ionicons name="card-outline" size={18} color="#fff" />
          <Text style={styles.payBtnText}>Pay via Razorpay</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1 },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold" },
  content: { padding: 20, gap: 20, paddingBottom: 120 },
  productCard: { flexDirection: "row", gap: 14, padding: 14, borderRadius: 14, borderWidth: 1, alignItems: "center" },
  productIcon: { width: 50, height: 50, borderRadius: 14, justifyContent: "center", alignItems: "center" },
  productCategory: { fontSize: 10, fontFamily: "Inter_700Bold", textTransform: "uppercase", letterSpacing: 0.5 },
  productName: { fontSize: 15, fontFamily: "Inter_700Bold" },
  vendorName: { fontSize: 12, fontFamily: "Inter_400Regular" },
  section: { gap: 10 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_700Bold" },
  qtyRow: { flexDirection: "row", alignItems: "center", gap: 20 },
  qtyBtn: { width: 42, height: 42, borderRadius: 12, borderWidth: 1, justifyContent: "center", alignItems: "center" },
  qtyText: { fontSize: 22, fontFamily: "Inter_700Bold", minWidth: 30, textAlign: "center" },
  dateCard: { flexDirection: "row", borderRadius: 14, borderWidth: 1, overflow: "hidden" },
  dateItem: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10, padding: 14 },
  dateDivider: { width: 1 },
  dateLabel: { fontSize: 11, fontFamily: "Inter_400Regular" },
  dateValue: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  priceCard: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 12 },
  priceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  priceLabel: { fontSize: 13, fontFamily: "Inter_400Regular" },
  priceValue: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  priceDivider: { height: 1 },
  totalLabel: { fontSize: 14, fontFamily: "Inter_700Bold" },
  totalValue: { fontSize: 18, fontFamily: "Inter_700Bold" },
  depositBox: { flexDirection: "row", gap: 10, padding: 10, borderRadius: 10, borderWidth: 1, alignItems: "flex-start" },
  depositLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  depositNote: { fontSize: 11, fontFamily: "Inter_400Regular" },
  grandTotal: { fontSize: 22, fontFamily: "Inter_700Bold" },
  policyCard: { flexDirection: "row", gap: 10, padding: 12, borderRadius: 12, borderWidth: 1 },
  policyText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 18 },
  footer: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1 },
  footerLabel: { fontSize: 11, fontFamily: "Inter_400Regular" },
  footerPrice: { fontSize: 18, fontFamily: "Inter_700Bold" },
  payBtn: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 14 },
  payBtnText: { color: "#fff", fontSize: 15, fontFamily: "Inter_700Bold" },
});
