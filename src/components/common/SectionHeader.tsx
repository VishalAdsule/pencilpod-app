// Section title with an optional icon and an optional "View All >" link.
// Location: src/components/common/SectionHeader.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { BRAND } from "../../styles/brands";

type IconName = keyof typeof Ionicons.glyphMap;

type Props = {
  title: string;
  icon?: IconName;
  iconColor?: string;
  actionLabel?: string; // e.g. "View All"
  onAction?: () => void; // the link only shows when BOTH are given
};

export default function SectionHeader({
  title,
  icon,
  iconColor = "#F5A623",
  actionLabel,
  onAction,
}: Props) {
  return (
    <View style={s.row}>
      <View style={s.left}>
        {icon && <Ionicons name={icon} size={22} color={iconColor} />}
        <Text style={s.title}>{title}</Text>
      </View>

      {actionLabel && onAction && (
        <TouchableOpacity onPress={onAction} hitSlop={10} style={s.action}>
          <Text style={s.actionText}>{actionLabel}</Text>
          <Ionicons name="chevron-forward" size={16} color={BRAND.blue} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
    marginBottom: 10,
  },
  left: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { fontSize: 18, fontWeight: "800", color: BRAND.ink },
  action: { flexDirection: "row", alignItems: "center" },
  actionText: { fontSize: 13, fontWeight: "700", color: BRAND.blue },
});
