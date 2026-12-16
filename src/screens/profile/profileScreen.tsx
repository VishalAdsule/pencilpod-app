import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "../../context/themeContext";
import { useAuth } from "../../context/authContext";
import { createGlobalStyles } from "../../styles/globalStyles";
import AppHeader from "../../components/common/appHeader";
import {
  getParentProfile,
  ParentProfile,
} from "../../api/endpoints/profile.api";

export default function ProfileScreen() {
  const { colors, themeMode, setThemeMode } = useTheme();
  const { user, logout } = useAuth();
  const styles = createGlobalStyles(colors);

  const [profile, setProfile] = useState<ParentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const options: Array<"light" | "dark"> = ["light", "dark"];

  useEffect(() => {
    if (!user?.id) return;

    getParentProfile(user.id)
      .then((res) => {
        const profileData = res.data.data.user[0];
        setProfile(profileData);
      })
      .catch((err) => {
        console.log("Profile fetch error:", err?.response?.data || err.message);
      })
      .finally(() => setLoading(false));
  }, [user?.id]);

  const cycleTheme = () => {
    setThemeMode(themeMode === "light" ? "dark" : "light");
  };

  const themeIcon = themeMode === "light" ? "sunny-outline" : "moon-outline";

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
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

      {loading ? (
        <View style={localStyles.loaderWrapper}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={localStyles.scrollContent}>
          {/* Profile info card */}
          <View
            style={[
              localStyles.profileCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View
              style={[
                localStyles.avatarCircle,
                { backgroundColor: colors.primary },
              ]}
            >
              <Text style={localStyles.avatarText}>
                {profile?.name ? profile.name.charAt(0).toUpperCase() : "U"}
              </Text>
            </View>

            <Text style={[localStyles.profileName, { color: colors.text }]}>
              {profile?.name} {profile?.lastname}
            </Text>
            <Text style={[localStyles.profileRole, { color: colors.muted }]}>
              {profile
                ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1)
                : ""}
            </Text>

            <View
              style={[localStyles.divider, { backgroundColor: colors.border }]}
            />

            <ProfileRow
              icon="person-outline"
              label="Username"
              value={profile?.username}
              colors={colors}
            />
            <ProfileRow
              icon="body-outline"
              label="Student ID"
              value={profile?.student_id}
              colors={colors}
            />
            <ProfileRow
              icon="checkmark-circle-outline"
              label="Status"
              value={profile?.is_active === "yes" ? "Active" : "Inactive"}
              colors={colors}
            />
            <ProfileRow
              icon="calendar-outline"
              label="Joined"
              value={profile?.created_at?.split(" ")[0]}
              colors={colors}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

function ProfileRow({
  icon,
  label,
  value,
  colors,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  colors: any;
}) {
  return (
    <View style={localStyles.row}>
      <Ionicons
        name={icon}
        size={18}
        color={colors.primary}
        style={{ width: 26 }}
      />
      <Text style={[localStyles.rowLabel, { color: colors.muted }]}>
        {label}
      </Text>
      <Text
        style={[localStyles.rowValue, { color: colors.text }]}
        numberOfLines={1}
      >
        {value || "-"}
      </Text>
    </View>
  );
}

const localStyles = StyleSheet.create({
  loaderWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 24,
  },
  profileCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    alignItems: "center",
    marginBottom: 20,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarText: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "700",
  },
  profileName: {
    fontSize: 18,
    fontWeight: "700",
  },
  profileRole: {
    fontSize: 13,
    marginTop: 2,
    marginBottom: 14,
  },
  divider: {
    height: 1,
    width: "100%",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    paddingVertical: 8,
  },
  rowLabel: {
    fontSize: 13,
    width: 90,
  },
  rowValue: {
    fontSize: 13,
    fontWeight: "600",
    flex: 1,
    textAlign: "right",
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
    marginLeft: 4,
  },
});
