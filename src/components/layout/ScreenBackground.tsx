import React from "react";
import { View, Image, StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BRAND } from "../../styles/brands";
import { IMAGES } from "../../constants/images";

const BG_RESIZE: "stretch" | "cover" = "stretch";

type Props = {
  children: React.ReactNode;
  art?: boolean;
  safeTop?: boolean;
  style?: ViewStyle;
};

export default function ScreenBackground({
  children,
  art = true,
  safeTop = true,
  style,
}: Props) {
  const insets = useSafeAreaInsets();
  const bg = IMAGES.screenBg;

  return (
    <View style={[styles.root, style]}>
      {/* 1. soft gradient (also the fallback if the picture is missing) */}
      <LinearGradient
        colors={[BRAND.bgTop, BRAND.bgBottom]}
        style={StyleSheet.absoluteFill}
      />

      {/* 2. full-screen art, behind everything */}
      {art && bg !== null && (
        <Image
          source={bg}
          style={[StyleSheet.absoluteFill, { width: "100%", height: "100%" }]}
          resizeMode={BG_RESIZE}
        />
      )}

      {/* 3. the screen's real content */}
      <View style={{ flex: 1, paddingTop: safeTop ? insets.top : 0 }}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BRAND.bgBottom, overflow: "hidden" },
});
