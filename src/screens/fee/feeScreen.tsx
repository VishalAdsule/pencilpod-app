import React from "react";
import { View, Text } from "react-native";
import { useTheme } from "../../context/themeContext";
import { createGlobalStyles } from "../../styles/globalStyles";
import AppHeader from "../../components/common/appHeader";

export default function FeeScreen() {
  const { colors } = useTheme();
  const styles = createGlobalStyles(colors);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader
        title="Fee Details"
        notificationCount={3}
        onBellPress={() => console.log("Notifications tapped")}
      />
      <View style={styles.container}>
        <Text style={styles.title}>Fee Details</Text>
      </View>
    </View>
  );
}
