import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "../../context/themeContext";

interface AppHeaderProps {
  title: string;
  showBell?: boolean;
  notificationCount?: number;
  onBellPress?: () => void;
  showLogout?: boolean;
  onLogoutPress?: () => void;
  showBack?: boolean;
  onBackPress?: () => void;
  leftComponent?: React.ReactNode; // NEW — custom left-side content
}

export default function AppHeader({
  title,
  showBell = true,
  notificationCount = 0,
  onBellPress,
  showLogout = false,
  onLogoutPress,
  showBack = false,
  onBackPress,
  leftComponent,
}: AppHeaderProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingTop: insets.top + 10,
          backgroundColor: colors.background,
          borderBottomColor: colors.border,
        },
      ]}
    >
      {/* Left: custom component > back button > spacer */}
      <View style={styles.sideContainer}>
        {leftComponent ? (
          leftComponent
        ) : showBack ? (
          <TouchableOpacity
            onPress={onBackPress}
            hitSlop={10}
            style={[
              styles.iconBox,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
        ) : (
          <View style={styles.iconBox} />
        )}
      </View>

      {/* Center title box */}
      <View style={styles.centerContainer}>
        <View
          style={[
            styles.titleBox,
            { backgroundColor: colors.primary, borderColor: colors.border },
          ]}
        >
          <Text style={styles.titleText} numberOfLines={1}>
            {title}
          </Text>
        </View>
      </View>

      {/* Right: bell / logout */}
      <View style={[styles.sideContainer, styles.rightContainer]}>
        {showBell && (
          <TouchableOpacity
            onPress={onBellPress}
            hitSlop={10}
            style={[
              styles.iconBox,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name="notifications-outline"
              size={20}
              color={colors.text}
            />
            {notificationCount > 0 && (
              <View
                style={[styles.badge, { backgroundColor: colors.accentRed }]}
              >
                <Text style={styles.badgeText}>
                  {notificationCount > 9 ? "9+" : notificationCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        )}

        {showLogout && (
          <TouchableOpacity
            onPress={onLogoutPress}
            hitSlop={10}
            style={[
              styles.iconBox,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                marginLeft: 8,
              },
            ]}
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color={colors.accentRed}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  sideContainer: {
    width: 44,
    flexDirection: "row",
    alignItems: "center",
  },
  rightContainer: {
    justifyContent: "flex-end",
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  centerContainer: {
    flex: 1,
    alignItems: "center",
  },
  titleBox: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: 200,
    alignItems: "center",
  },
  titleText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 17,
  },
  badge: {
    position: "absolute",
    top: -3,
    right: -3,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "700",
  },
});
