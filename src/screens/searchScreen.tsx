import React from "react";
import { View, Text } from "react-native";
import { useTheme } from "../context/themeContext";
import { createGlobalStyles } from "../styles/globalStyles";

export default function SearchScreen() {
  const { colors } = useTheme();
  const styles = createGlobalStyles(colors);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search</Text>
    </View>
  );
}
