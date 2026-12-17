import React from "react";
import { View, Image } from "react-native";
import { IMAGES } from "../../constants/images";

const POD = { x: 0.22, y: 0.09, w: 0.55, h: 0.48 };

export default function LogoMark({ width = 56 }: { width?: number }) {
  if (IMAGES.logoIcon) {
    return (
      <Image
        source={IMAGES.logoIcon}
        style={{ width, height: width }}
        resizeMode="contain"
      />
    );
  }

  const { width: iw, height: ih } = Image.resolveAssetSource(IMAGES.logo);
  const imgW = width / POD.w; // full logo drawn this wide so the pod is `width` wide
  const imgH = (imgW * ih) / iw;

  return (
    <View style={{ width, height: imgH * POD.h, overflow: "hidden" }}>
      <Image
        source={IMAGES.logo}
        style={{
          position: "absolute",
          left: -POD.x * imgW,
          top: -POD.y * imgH,
          width: imgW,
          height: imgH,
        }}
        resizeMode="stretch"
      />
    </View>
  );
}
