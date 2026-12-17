import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { BRAND } from "../../styles/brands";

type IconName = keyof typeof Ionicons.glyphMap;

type Props = {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  rightIcon?: IconName;
  onRightPress?: () => void;
  badge?: number;
};

export default function ScreenHeader({
  title,
  showBack = true,
  onBack,
  rightIcon,
  onRightPress,
  badge,
}: Props) {
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {showBack && (
          <TouchableOpacity onPress={handleBack} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color={BRAND.ink} />
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      <View style={[styles.side, { alignItems: "flex-end" }]}>
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress} hitSlop={10}>
            <Ionicons name={rightIcon} size={26} color={BRAND.blue} />
            {!!badge && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  side: { width: 40, justifyContent: "center" },
  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "800",
    color: BRAND.ink,
  },
  badge: {
    position: "absolute",
    top: -6,
    right: -8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 3,
    backgroundColor: BRAND.danger,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "700" },
});
