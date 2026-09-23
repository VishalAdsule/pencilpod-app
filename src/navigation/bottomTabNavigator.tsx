import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "../context/themeContext";

import HomeScreen from "../screens/dashboard/homeScreen";
import ProfileScreen from "../screens/profile/profileScreen";
import ExaminationScreen from "../screens/examination/examinationScreen";
import FeeScreen from "../screens/fee/feeScreen";
import HomeWorkScreen from "../screens/homework/homeWorkScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
    initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "book-outline";

          if (route.name === "Homework") {
            iconName = focused ? "book" : "book-outline";
          } else if (route.name === "Examination") {
            iconName = focused ? "school" : "school-outline";
          } else if (route.name === "Fee Details") {
            iconName = focused ? "card" : "card-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Homework" component={HomeWorkScreen} />
      <Tab.Screen name="Examination" component={ExaminationScreen} />

      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={26}
              color={colors.white}
            />
          ),
          tabBarButton: (props) => (
            <TouchableOpacity
              {...props}
              style={styles.centerButtonWrapper}
              activeOpacity={0.85}
            >
              <View
                style={[
                  styles.centerButton,
                  {
                    backgroundColor: colors.primary,
                    borderColor: colors.background,
                  },
                ]}
              >
                <Ionicons name="home" size={32} color={colors.white} />
              </View>
            </TouchableOpacity>
          ),
        }}
      />

      <Tab.Screen name="Fee Details" component={FeeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  centerButtonWrapper: {
    top: -22,
    justifyContent: "center",
    alignItems: "center",
  },
  centerButton: {
    width: 65,
    height: 65,
    borderRadius: 33,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});
