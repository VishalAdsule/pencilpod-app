import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "../../context/themeContext";
import { createGlobalStyles } from "../../styles/globalStyles";
import AppHeader from "../../components/appHeader";

export default function ProfileScreen() {
  const { colors, themeMode, setThemeMode } = useTheme();
  const styles = createGlobalStyles(colors);

  const options: Array<"light" | "dark"> = ["light", "dark"];

  // Toggles between light and dark only
  const cycleTheme = () => {
    setThemeMode(themeMode === "light" ? "dark" : "light");
  };

  const themeIcon = themeMode === "light" ? "sunny-outline" : "moon-outline";

  const handleLogout = () => {
    console.log("Logout pressed");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader
        title="Profile"
        showBell={false}
        showLogout
        onLogoutPress={handleLogout}
        leftComponent={
          <TouchableOpacity
            onPress={cycleTheme}
            hitSlop={10}
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              borderWidth: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Ionicons name={themeIcon as any} size={20} color={colors.text} />
          </TouchableOpacity>
        }
      />
    </View>
  );
}
