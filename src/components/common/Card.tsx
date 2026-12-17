// The standard card used on every screen (white, light-blue border, soft shadow).
// Location: src/components/common/Card.tsx
import React from "react";
import { View, TouchableOpacity, ViewStyle, StyleProp } from "react-native";
import { RADIUS, cardShadow } from "../../styles/brands";

type Props = {
  children: React.ReactNode;
  tint?: string; // background color (default white)
  borderColor?: string;
  onPress?: () => void; // if given, the whole card is tappable
  style?: StyleProp<ViewStyle>;
};

export default function Card({
  children,
  tint = "#fff",
  borderColor = "#EAF3FD",
  onPress,
  style,
}: Props) {
  const base: ViewStyle = {
    backgroundColor: tint,
    borderRadius: RADIUS.card,
    borderWidth: 1,
    borderColor,
    padding: 14,
    ...cardShadow,
  };

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={[base, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }
  return <View style={[base, style]}>{children}</View>;
}
