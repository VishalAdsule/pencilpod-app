import { ViewStyle } from "react-native";

export const BRAND = {
  navy: "#0B2E9E",
  ink: "#0B1F5C", // dark text, titles
  blue: "#0A4BD6", // primary buttons, active tab
  blueDark: "#0636A6",
  sky: "#BFE3FB",
  yellow: "#FFC928",
  white: "#FFFFFF",
  muted: "#5F6B7A",
  border: "#DCEBFA",
  success: "#22A06B",
  danger: "#E5484D",

  // soft page background (top -> bottom)
  bgTop: "#EAF4FF",
  bgBottom: "#FAFDFF",

  // soft card tints used on the dashboard (Attendance blue, Exam pink, Fee yellow ...)
  tint: {
    blue: "#E8F2FF",
    pink: "#FFEAF1",
    yellow: "#FFF6DA",
    purple: "#F0EAFE",
    green: "#E6F7EA",
  },
};

export const RADIUS = { card: 22, tile: 24, pill: 30 };

// Soft blue shadow used by every card
export const cardShadow: ViewStyle = {
  shadowColor: "#4A90E2",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 10,
  elevation: 3,
};
