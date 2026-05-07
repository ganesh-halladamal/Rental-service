import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function OTPScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { pendingPhone, sendOTP, verifyOTP } = useAuth();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
  const inputs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (resendTimer === 0) return;
    const t = setTimeout(() => setResendTimer((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  function handleInput(text: string, index: number) {
    const newOtp = [...otp];
    newOtp[index] = text.slice(-1);
    setOtp(newOtp);
    setError("");
    if (text && index < 5) inputs.current[index + 1]?.focus();
    if (!text && index > 0) inputs.current[index - 1]?.focus();
    if (newOtp.every((d) => d !== "") && newOtp.join("").length === 6) {
      handleVerify(newOtp.join(""));
    }
  }

  async function handleVerify(code?: string) {
    const finalOtp = code ?? otp.join("");
    if (finalOtp.length !== 6) return;
    setLoading(true);
    setError("");
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await verifyOTP(finalOtp);
      router.replace("/");
    } catch {
      setError("Invalid OTP. Please try again.");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setOtp(["", "", "", "", "", ""]);
      inputs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setResendTimer(30);
    setError("");
    await sendOTP(pendingPhone);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <LinearGradient
        colors={["#FF149320", "#0A0A0A00"]}
        style={styles.gradient}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      <View style={[styles.inner, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>

        <View style={[styles.iconWrap, { backgroundColor: "#FF149320" }]}>
          <Ionicons name="phone-portrait-outline" size={32} color={colors.primary} />
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>Verify OTP</Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>
          We sent a 6-digit code to{"\n"}
          <Text style={{ color: colors.primary, fontFamily: "Inter_600SemiBold" }}>{pendingPhone}</Text>
        </Text>
        <Text style={[styles.demo, { color: colors.mutedForeground, backgroundColor: colors.muted }]}>
          Demo: use any 6 digits
        </Text>

        {/* OTP boxes */}
        <View style={styles.otpRow}>
          {otp.map((digit, i) => (
            <TextInput
              key={i}
              ref={(r) => { inputs.current[i] = r; }}
              style={[
                styles.otpBox,
                {
                  backgroundColor: colors.input,
                  borderColor: digit ? colors.primary : (error ? colors.destructive : colors.border),
                  color: colors.foreground,
                },
              ]}
              value={digit}
              onChangeText={(t) => handleInput(t, i)}
              keyboardType="numeric"
              maxLength={1}
              selectTextOnFocus
              autoFocus={i === 0}
            />
          ))}
        </View>

        {error ? <Text style={[styles.error, { color: colors.destructive }]}>{error}</Text> : null}

        <Pressable
          style={[styles.verifyBtn, { backgroundColor: colors.primary, opacity: loading ? 0.7 : 1 }]}
          onPress={() => handleVerify()}
          disabled={loading || otp.join("").length !== 6}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.verifyText}>Verify & Continue</Text>
          )}
        </Pressable>

        <Pressable onPress={handleResend} disabled={resendTimer > 0}>
          <Text style={[styles.resend, { color: resendTimer > 0 ? colors.mutedForeground : colors.primary }]}>
            {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { position: "absolute", top: 0, left: 0, right: 0, height: 300 },
  inner: { flex: 1, paddingHorizontal: 24, gap: 16 },
  back: { width: 44, height: 44, justifyContent: "center" },
  iconWrap: { width: 68, height: 68, borderRadius: 20, justifyContent: "center", alignItems: "center", marginTop: 8 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold" },
  sub: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22 },
  demo: { fontSize: 12, fontFamily: "Inter_400Regular", padding: 8, borderRadius: 8, alignSelf: "flex-start" },
  otpRow: { flexDirection: "row", gap: 10, marginTop: 8 },
  otpBox: { flex: 1, height: 56, borderRadius: 12, borderWidth: 2, textAlign: "center", fontSize: 24, fontFamily: "Inter_700Bold" },
  error: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
  verifyBtn: { height: 54, borderRadius: 14, justifyContent: "center", alignItems: "center", marginTop: 8 },
  verifyText: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
  resend: { textAlign: "center", fontSize: 14, fontFamily: "Inter_500Medium" },
});
