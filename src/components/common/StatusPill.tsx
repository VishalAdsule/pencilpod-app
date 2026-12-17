// Small colored label: "Due Today", "Paid", "Pending" ...
// Location: src/components/common/StatusPill.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BRAND } from "../../styles/brands";

export type PillTone = "success" | "warning" | "danger" | "info" | "neutral";

const TONES: Record<PillTone, { bg: string; fg: string }> = {
  success: { bg: BRAND.tint.green, fg: BRAND.success },
  warning: { bg: BRAND.tint.yellow, fg: "#B7791F" },
  danger: { bg: BRAND.tint.pink, fg: BRAND.danger },
  info: { bg: BRAND.tint.blue, fg: BRAND.blue },
  neutral: { bg: "#EEF2F7", fg: BRAND.muted },
};

export default function StatusPill({
  label,
  tone = "info",
}: {
  label: string;
  tone?: PillTone;
}) {
  const t = TONES[tone];
  return (
    <View style={[s.pill, { backgroundColor: t.bg }]}>
      <Text style={[s.text, { color: t.fg }]}>{label}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  text: { fontSize: 11, fontWeight: "700" },
});
