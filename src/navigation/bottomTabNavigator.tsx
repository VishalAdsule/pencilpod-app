// Location: src/navigation/BottomTabNavigator.tsx  (replaces your current file)
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import CustomTabBar from "./CustomTabBar";
import HomeScreen from "../screens/dashboard/homeScreen";
import ProfileScreen from "../screens/profile/profileScreen";
import ExaminationScreen from "../screens/examination/examinationScreen";
import FeeScreen from "../screens/fee/feeScreen";
import HomeWorkScreen from "../screens/homework/homeWorkScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Homework" component={HomeWorkScreen} />
      <Tab.Screen name="Examination" component={ExaminationScreen} />
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Fee Details" component={FeeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
