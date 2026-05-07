import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth, UserRole } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function WelcomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { setPendingRole, setPendingPhone, sendOTP } = useAuth();
  const [role, setRole] = useState<UserRole>("customer");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleContinue() {
    if (phone.length < 10) {
      setError("Enter a valid 10-digit number");
      return;
    }
    setError("");
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      setPendingRole(role);
      await sendOTP("+91" + phone.replace(/\s/g, ""));
      setPendingPhone("+91" + phone.replace(/\s/g, ""));
      router.push("/(auth)/otp");
    } catch {
      setError("Failed to send OTP. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={["#FF149330", "#0A0A0A00"]}
        style={styles.gradientTop}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View style={styles.logoRow}>
            <View style={[styles.logoBox, { backgroundColor: colors.primary }]}>
              <Text style={styles.logoText}>R</Text>
            </View>
            <Text style={[styles.logoWordmark, { color: colors.foreground }]}>
              Rent<Text style={{ color: colors.primary }}>Hub</Text>
            </Text>
          </View>

          {/* Hero */}
          <View style={styles.heroSection}>
            <Image
              source={require("../../assets/images/hero_banner.png")}
              style={styles.heroImage}
              contentFit="cover"
            />
            <LinearGradient
              colors={["#0A0A0A00", "#0A0A0AFF"]}
              style={StyleSheet.absoluteFillObject}
              start={{ x: 0.5, y: 0.3 }}
              end={{ x: 0.5, y: 1 }}
            />
          </View>

          <View style={styles.bottom}>
            <Text style={[styles.headline, { color: colors.foreground }]}>
              Rent Anything.{"\n"}
              <Text style={{ color: colors.primary }}>Anywhere.</Text>
            </Text>
            <Text style={[styles.sub, { color: colors.mutedForeground }]}>
              Cranes, generators, cameras, bikes and more — all on demand.
            </Text>

            {/* Role selector */}
            <View style={[styles.roleRow, { backgroundColor: colors.muted, borderColor: colors.border }]}>
              {(["customer", "vendor"] as UserRole[]).map((r) => (
                <Pressable
                  key={r}
                  style={[styles.roleTab, role === r && { backgroundColor: colors.primary }]}
                  onPress={() => {
                    setRole(r);
                    Haptics.selectionAsync();
                  }}
                >
                  <Ionicons
                    name={r === "customer" ? "person-outline" : "storefront-outline"}
                    size={16}
                    color={role === r ? "#fff" : colors.mutedForeground}
                  />
                  <Text style={[styles.roleLabel, { color: role === r ? "#fff" : colors.mutedForeground }]}>
                    {r === "customer" ? "I'm Renting" : "I'm a Vendor"}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Phone input */}
            <View style={[styles.phoneRow, { backgroundColor: colors.input, borderColor: error ? colors.destructive : colors.border }]}>
              <View style={[styles.countryCode, { borderRightColor: colors.border }]}>
                <Text style={[styles.countryText, { color: colors.foreground }]}>+91</Text>
              </View>
              <TextInput
                style={[styles.phoneInput, { color: colors.foreground }]}
                value={phone}
                onChangeText={(t) => { setPhone(t.replace(/[^0-9]/g, "")); setError(""); }}
                placeholder="Enter mobile number"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="phone-pad"
                maxLength={10}
              />
            </View>
            {error ? <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text> : null}

            <Pressable
              style={[styles.continueBtn, { backgroundColor: colors.primary, opacity: loading ? 0.7 : 1 }]}
              onPress={handleContinue}
              disabled={loading}
            >
              <Text style={styles.continueBtnText}>{loading ? "Sending OTP..." : "Continue"}</Text>
              {!loading && <Ionicons name="arrow-forward" size={18} color="#fff" />}
            </Pressable>

            <Text style={[styles.terms, { color: colors.mutedForeground }]}>
              By continuing, you agree to our{" "}
              <Text style={{ color: colors.primary }}>Terms of Service</Text> and{" "}
              <Text style={{ color: colors.primary }}>Privacy Policy</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradientTop: { position: "absolute", top: 0, left: 0, right: 0, height: 300 },
  scroll: { flexGrow: 1 },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 24 },
  logoBox: { width: 36, height: 36, borderRadius: 10, justifyContent: "center", alignItems: "center" },
  logoText: { color: "#fff", fontSize: 22, fontFamily: "Inter_700Bold" },
  logoWordmark: { fontSize: 22, fontFamily: "Inter_700Bold" },
  heroSection: { height: 240, marginTop: 20, position: "relative" },
  heroImage: { width: "100%", height: "100%" },
  bottom: { paddingHorizontal: 24, paddingTop: 12, gap: 16 },
  headline: { fontSize: 36, fontFamily: "Inter_700Bold", lineHeight: 42 },
  sub: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22 },
  roleRow: { flexDirection: "row", borderRadius: 14, borderWidth: 1, padding: 4, gap: 4 },
  roleTab: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 10, borderRadius: 10 },
  roleLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  phoneRow: { flexDirection: "row", alignItems: "center", borderRadius: 14, borderWidth: 1, height: 54, overflow: "hidden" },
  countryCode: { paddingHorizontal: 14, borderRightWidth: 1, height: "100%", justifyContent: "center" },
  countryText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  phoneInput: { flex: 1, paddingHorizontal: 14, fontSize: 16, fontFamily: "Inter_400Regular" },
  errorText: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: -8 },
  continueBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 54, borderRadius: 14 },
  continueBtnText: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
  terms: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 18 },
});
