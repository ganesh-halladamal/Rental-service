import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type UserRole = "customer" | "vendor";

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: UserRole;
  avatar?: string;
  isKycVerified?: boolean;
  location?: string;
  rating?: number;
  totalBookings?: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  pendingPhone: string;
  pendingRole: UserRole;
  setPendingPhone: (phone: string) => void;
  setPendingRole: (role: UserRole) => void;
  sendOTP: (phone: string) => Promise<void>;
  verifyOTP: (otp: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "renthub_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingPhone, setPendingPhone] = useState("");
  const [pendingRole, setPendingRole] = useState<UserRole>("customer");

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }

  async function sendOTP(phone: string) {
    // In production: integrate Firebase Auth phone OTP
    // await firebase.auth().signInWithPhoneNumber(phone)
    setPendingPhone(phone);
  }

  async function verifyOTP(otp: string) {
    // In production: verify with Firebase OTP credential
    // Any 6-digit code works in demo mode
    if (otp.length !== 6) throw new Error("Invalid OTP");

    const mockUser: User = {
      id: "user_" + Date.now().toString(36),
      name: pendingRole === "vendor" ? "Rahul Sharma" : "Arjun Mehta",
      phone: pendingPhone,
      role: pendingRole,
      location: "Mumbai, Maharashtra",
      isKycVerified: pendingRole === "vendor" ? false : undefined,
      rating: pendingRole === "vendor" ? 4.8 : undefined,
      totalBookings: pendingRole === "customer" ? 5 : undefined,
    };

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    setUser(mockUser);
  }

  async function logout() {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  async function updateProfile(updates: Partial<User>) {
    if (!user) return;
    const updated = { ...user, ...updates };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setUser(updated);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        pendingPhone,
        pendingRole,
        setPendingPhone,
        setPendingRole,
        sendOTP,
        verifyOTP,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
