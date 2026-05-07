import React from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useColors } from "@/hooks/useColors";
import { DurationType } from "@/constants/mockData";

const OPTIONS: { type: DurationType; label: string }[] = [
  { type: "hourly", label: "Hourly" },
  { type: "daily", label: "Daily" },
  { type: "weekly", label: "Weekly" },
  { type: "monthly", label: "Monthly" },
];

interface Props {
  selected: DurationType;
  onSelect: (type: DurationType) => void;
  available: (keyof import("@/constants/mockData").Pricing)[];
}

export default function DurationSelector({ selected, onSelect, available }: Props) {
  const colors = useColors();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {OPTIONS.filter((o) => available.includes(o.type)).map((opt) => {
        const active = selected === opt.type;
        return (
          <Pressable
            key={opt.type}
            style={[styles.chip, { backgroundColor: active ? colors.primary : colors.muted, borderColor: active ? colors.primary : colors.border }]}
            onPress={() => onSelect(opt.type)}
          >
            <Text style={[styles.label, { color: active ? "#fff" : colors.mutedForeground }]}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  label: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
});
