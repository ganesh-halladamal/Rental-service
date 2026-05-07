import { Redirect, useLocalSearchParams } from "expo-router";

// Vendor chat screen reuses customer chat screen logic
export default function VendorChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // Import the same chat UI - just redirect to the shared implementation
  // In a full app, we'd import the shared ChatScreen component
  return <Redirect href={`/(customer)/chat/${id}` as any} />;
}
