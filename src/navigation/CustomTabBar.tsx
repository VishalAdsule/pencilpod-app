import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BRAND } from "../styles/brands";

type IconName = keyof typeof Ionicons.glyphMap;

// route name -> icons + label. Route names must match BottomTabNavigator.
const TABS: Record<string, { on: IconName; off: IconName; label: string }> = {
  Homework: { on: "book", off: "book-outline", label: "Homework" },
  Examination: { on: "school", off: "school-outline", label: "Examination" },
  "Fee Details": { on: "card", off: "card-outline", label: "Fee Details" },
  Profile: { on: "person", off: "person-outline", label: "Profile" },
};

const BAR_HEIGHT = 62; // the white bar itself (without the bottom safe area)
const BUTTON = 64; // size of the round Home button
const OVERSHOOT = 36; // how far the Home button rises above the bar
const CENTER_SLOT = 84; // empty space in the bar under the Home button

// Space a screen should keep free at the bottom so the bar doesn't cover content
export function useTabBarSpace() {
  const insets = useSafeAreaInsets();
  return BAR_HEIGHT + Math.max(insets.bottom, 8) + 16;
}

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 8);

  const goTo = (
    routeKey: string,
    routeName: string,
    params: any,
    focused: boolean,
  ) => {
    const event = navigation.emit({
      type: "tabPress",
      target: routeKey,
      canPreventDefault: true,
    });
    if (!focused && !event.defaultPrevented) {
      navigation.navigate(routeName, params);
    }
  };

  return (
    // box-none: the transparent area above the bar doesn't block touches on the screen
    <View style={styles.wrapper} pointerEvents="box-none">
      {/* White bar with the 4 normal tabs */}
      <View
        style={[
          styles.bar,
          { height: BAR_HEIGHT + bottomInset, paddingBottom: bottomInset },
        ]}
      >
        {state.routes.map((route, index) => {
          const focused = state.index === index;

          // the Home tab is drawn separately (raised button), keep a gap for it
          if (route.name === "Home") {
            return <View key={route.key} style={{ width: CENTER_SLOT }} />;
          }

          const tab = TABS[route.name] ?? {
            on: "ellipse" as IconName,
            off: "ellipse-outline" as IconName,
            label: route.name,
          };

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tab}
              activeOpacity={0.7}
              onPress={() => goTo(route.key, route.name, route.params, focused)}
              onLongPress={() =>
                navigation.emit({ type: "tabLongPress", target: route.key })
              }
              accessibilityRole="button"
              accessibilityLabel={tab.label}
              accessibilityState={focused ? { selected: true } : {}}
            >
              <Ionicons
                name={focused ? tab.on : tab.off}
                size={22}
                color={focused ? BRAND.blue : BRAND.muted}
              />
              <Text
                style={[styles.label, focused && styles.labelActive]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Raised Home button, inside the wrapper bounds so it is fully tappable on Android */}
      {state.routes.map((route, index) => {
        if (route.name !== "Home") return null;
        const focused = state.index === index;
        return (
          <View
            key={route.key}
            style={styles.centerWrap}
            pointerEvents="box-none"
          >
            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.centerButton, !focused && { opacity: 0.92 }]}
              onPress={() => goTo(route.key, route.name, route.params, focused)}
              accessibilityRole="button"
              accessibilityLabel="Home"
              accessibilityState={focused ? { selected: true } : {}}
            >
              <Ionicons name="home" size={30} color="#fff" />
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: OVERSHOOT, // room for the raised button
  },
  bar: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 10,
    paddingHorizontal: 6,
    shadowColor: "#4A90E2",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 14,
  },
  tab: { flex: 1, alignItems: "center", gap: 3 },
  label: { fontSize: 11, color: BRAND.muted, fontWeight: "500" },
  labelActive: { color: BRAND.blue, fontWeight: "700" },

  centerWrap: {
    position: "absolute",
    top: OVERSHOOT - 8, 
    left: 0,
    right: 0,
    alignItems: "center",
  },
  centerButton: {
    width: BUTTON,
    height: BUTTON,
    borderRadius: BUTTON / 2,
    backgroundColor: BRAND.blue,
    borderWidth: 5,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 18,
    shadowColor: BRAND.blue,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },
});
