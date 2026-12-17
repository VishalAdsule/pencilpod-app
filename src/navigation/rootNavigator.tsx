// Location: src/navigation/rootNavigator.tsx   (your file + the StudentDetails screen)
import React, { useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as SplashScreen from "expo-splash-screen";
import { useAuth } from "../context/authContext";
import LoginScreen from "../screens/auth/loginScreen";
import BottomTabNavigator from "./bottomTabNavigator";
import StudentDetailsScreen from "../screens/student/studentDetailsScreen";

export type RootStackParamList = {
  Login: undefined;
  Main: undefined;
  StudentDetails: { studentId: string | number };
  // add later, when you build these screens:
  // Attendance: undefined;
  // NoticeBoard: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

SplashScreen.preventAutoHideAsync().catch(() => {});

export const RootNavigator = () => {
  const { user, isLoading } = useAuth();
  const [isReady, setIsReady] = useState(false);
  const isAuthenticated = !!user;

  useEffect(() => {
    async function initializeApp() {
      try {
      } catch (e) {
        console.warn("Authentication hydration error:", e);
      } finally {
        if (!isLoading) {
          setIsReady(true);
          await SplashScreen.hideAsync();
        }
      }
    }

    initializeApp();
  }, [isLoading]);

  if (!isReady) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            animationTypeForReplace: "pop",
          }}
        />
      ) : (
        <>
          <Stack.Screen name="Main" component={BottomTabNavigator} />
          <Stack.Screen
            name="StudentDetails"
            component={StudentDetailsScreen}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
