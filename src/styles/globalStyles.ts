import { StyleSheet } from "react-native";
import { ThemeColors } from "./colors";

export const createGlobalStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: 16,
    },
    title: {
      fontSize: 22,
      fontWeight: "700",
      color: colors.primary,
    },
    subtitle: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.accentPink,
    },
    button: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: "center",
    },
    buttonText: {
      color: colors.white,
      fontWeight: "600",
      fontSize: 16,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    text: {
      color: colors.text,
      fontSize: 14,
    },
    mutedText: {
      color: colors.muted,
      fontSize: 12,
    },
  });
