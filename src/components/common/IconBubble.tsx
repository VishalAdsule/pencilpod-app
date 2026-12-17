import React from "react";
import { View, Image } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

type IconName = keyof typeof Ionicons.glyphMap;

type Props = {
  image?: number | null;
  icon: IconName;
  tint: string;
  color: string;
  size?: number;
};

export default function IconBubble({
  image,
  icon,
  tint,
  color,
  size = 52,
}: Props) {
  const inner = Math.round(size * 0.66);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: tint,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {image ? (
        <Image
          source={image}
          style={{ width: inner, height: inner }}
          resizeMode="contain"
        />
      ) : (
        <Ionicons name={icon} size={Math.round(size * 0.5)} color={color} />
      )}
    </View>
  );
}
