import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EARNINGS_DATA, VENDOR_LISTINGS, formatPrice } from "@/constants/mockData";
import { useColors } from "@/hooks/useColors";

const PERIODS = ["6 months", "3 months", "1 month"];

export default function EarningsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [period, setPeriod] = useState("6 months");

  const displayData = period === "1 month" ? EARNINGS_DATA.slice(-1) : period === "3 months" ? EARNINGS_DATA.slice(-3) : EARNINGS_DATA;

  const totalEarnings = displayData.reduce((s, d) => s + d.amount, 0);
  const avgEarnings = Math.round(totalEarnings / displayData.length);
  const maxEarning = Math.max(...displayData.map((d) => d.amount));
  const commission = Math.round(totalEarnings * 0.10);
  const netEarnings = totalEarnings - commission;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8, borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>Earnings</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Hero total */}
      <LinearGradient colors={["#FF149325", "#0A0A0A00"]} style={styles.heroGradient} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }}>
        <View style={styles.heroContent}>
          <Text style={[styles.heroLabel, { color: colors.mutedForeground }]}>Net Earnings ({period})</Text>
          <Text style={[styles.heroValue, { color: colors.foreground }]}>{formatPrice(netEarnings)}</Text>
          <View style={styles.heroMeta}>
            <Ionicons name="trending-up" size={14} color="#34C759" />
            <Text style={[styles.heroMetaText, { color: "#34C759" }]}>+26% vs last period</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Period selector */}
      <View style={[styles.periodRow, { backgroundColor: colors.muted, borderColor: colors.border }]}>
        {PERIODS.map((p) => (
          <Pressable
            key={p}
            style={[styles.periodBtn, period === p && { backgroundColor: colors.primary }]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.periodText, { color: period === p ? "#fff" : colors.mutedForeground }]}>{p}</Text>
          </Pressable>
        ))}
      </View>

      {/* Stats row */}
      <View style={styles.statsRow}>
        {[
          { label: "Total Revenue", value: formatPrice(totalEarnings), icon: "cash-outline", color: colors.primary },
          { label: "Commission (10%)", value: formatPrice(commission), icon: "cut-outline", color: "#FF453A" },
          { label: "Monthly Avg", value: formatPrice(avgEarnings), icon: "bar-chart-outline", color: "#007AFF" },
        ].map((stat) => (
          <View key={stat.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.statIcon, { backgroundColor: stat.color + "20" }]}>
              <Ionicons name={stat.icon as any} size={16} color={stat.color} />
            </View>
            <Text style={[styles.statValue, { color: colors.foreground }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Bar chart */}
      <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Monthly Breakdown</Text>
        <View style={styles.barsRow}>
          {displayData.map((d) => {
            const heightPct = (d.amount / maxEarning) * 100;
            const isMax = d.amount === maxEarning;
            return (
              <View key={d.month} style={styles.barWrap}>
                <Text style={[styles.barValue, { color: isMax ? colors.primary : colors.mutedForeground }]}>
                  {Math.round(d.amount / 1000)}k
                </Text>
                <View style={styles.barContainer}>
                  <LinearGradient
                    colors={isMax ? [colors.primary, "#FF006680"] : ["#333", "#222"]}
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

      {/* Earnings by listing */}
      <View style={styles.listingSection}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>By Listing</Text>
        {VENDOR_LISTINGS.map((listing) => {
          const pct = Math.round((listing.earnings / totalEarnings) * 100);
          return (
            <View key={listing.id} style={[styles.listingRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={{ flex: 1, gap: 6 }}>
                <View style={styles.listingHeader}>
                  <Text style={[styles.listingName, { color: colors.foreground }]}>{listing.name}</Text>
                  <Text style={[styles.listingEarnings, { color: colors.primary }]}>{formatPrice(listing.earnings)}</Text>
                </View>
                <View style={[styles.progressTrack, { backgroundColor: colors.muted }]}>
                  <LinearGradient
                    colors={[colors.primary, "#FF006680"]}
                    style={[styles.progressBar, { width: `${pct}%` as any }]}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                  />
                </View>
                <Text style={[styles.listingPct, { color: colors.mutedForeground }]}>{pct}% of total · {listing.bookings} bookings</Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Withdraw */}
      <Pressable style={[styles.withdrawBtn, { backgroundColor: colors.primary }]}>
        <Ionicons name="wallet-outline" size={20} color="#fff" />
        <Text style={styles.withdrawText}>Withdraw {formatPrice(netEarnings)}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingBottom: 12, borderBottomWidth: 1 },
  title: { fontSize: 22, fontFamily: "Inter_700Bold" },
  heroGradient: { padding: 24, alignItems: "center" },
  heroContent: { alignItems: "center", gap: 6 },
  heroLabel: { fontSize: 13, fontFamily: "Inter_400Regular" },
  heroValue: { fontSize: 40, fontFamily: "Inter_700Bold" },
  heroMeta: { flexDirection: "row", alignItems: "center", gap: 5 },
  heroMetaText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  periodRow: { flexDirection: "row", marginHorizontal: 16, borderRadius: 12, borderWidth: 1, padding: 4, gap: 4 },
  periodBtn: { flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 8 },
  periodText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  statsRow: { flexDirection: "row", gap: 10, paddingHorizontal: 16, marginTop: 16 },
  statCard: { flex: 1, borderRadius: 14, borderWidth: 1, padding: 12, gap: 6 },
  statIcon: { width: 34, height: 34, borderRadius: 10, justifyContent: "center", alignItems: "center" },
  statValue: { fontSize: 14, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 10, fontFamily: "Inter_400Regular" },
  chartCard: { margin: 16, borderRadius: 16, borderWidth: 1, padding: 16, gap: 16 },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  barsRow: { flexDirection: "row", alignItems: "flex-end", height: 120, gap: 8 },
  barWrap: { flex: 1, alignItems: "center", gap: 6, height: "100%" },
  barValue: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
  barContainer: { flex: 1, width: "100%", justifyContent: "flex-end", borderRadius: 4, overflow: "hidden" },
  bar: { width: "100%", borderRadius: 4 },
  barLabel: { fontSize: 10, fontFamily: "Inter_500Medium" },
  listingSection: { paddingHorizontal: 16, gap: 10 },
  listingRow: { borderRadius: 14, borderWidth: 1, padding: 14 },
  listingHeader: { flexDirection: "row", justifyContent: "space-between" },
  listingName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  listingEarnings: { fontSize: 15, fontFamily: "Inter_700Bold" },
  progressTrack: { height: 6, borderRadius: 3, overflow: "hidden" },
  progressBar: { height: "100%", borderRadius: 3 },
  listingPct: { fontSize: 11, fontFamily: "Inter_400Regular" },
  withdrawBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, margin: 16, height: 56, borderRadius: 14 },
  withdrawText: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
});
