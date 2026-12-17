// Profile screen: new design + student block that opens the student details.
// Location: src/screens/profile/profileScreen.tsx   (replaces your current file)
import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Linking,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

import { useAuth } from "../../context/authContext";
import ScreenBackground from "../../components/layout/ScreenBackground";
import ScreenHeader from "../../components/layout/ScreenHeader";
import { useTabBarSpace } from "../../navigation/CustomTabBar";
import { BRAND, RADIUS, cardShadow } from "../../styles/brands";
import {
  getParentProfile,
  ParentProfile,
} from "../../api/endpoints/profile.api";
import {
  getStudentProfile,
  getStudentFullName,
  StudentPersonalDetails,
} from "../../api/endpoints/student.api";

type IconName = keyof typeof Ionicons.glyphMap;

const LINKS = {
  about: "https://pencilpod.in/about-us/",
  // no spaces in a tel: link, and include the country code
  contact: "tel:+919011643111",
};

export default function ProfileScreen() {
  const navigation = useNavigation<any>();
  const { user, logout } = useAuth();
  const bottomSpace = useTabBarSpace(); // keeps content above the floating tab bar

  const [profile, setProfile] = useState<ParentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // student shown in the "Student" block
  const [student, setStudent] = useState<StudentPersonalDetails | null>(null);
  const [studentLoading, setStudentLoading] = useState(false);

  const load = useCallback(async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    try {
      const res = await getParentProfile(user.id);
      setProfile(res.data.data.user[0]);
    } catch (err: any) {
      console.log("Profile fetch error:", err?.response?.data || err.message);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    load();
  }, [load]);

  // Load the student's name/class once we know the student id.
  // Separate from the profile call, so a failure here never breaks the page.
  useEffect(() => {
    const id = profile?.student_id;
    if (!id) return;

    let cancelled = false;
    setStudentLoading(true);
    getStudentProfile(id)
      .then((res) => {
        if (!cancelled) setStudent(res.data.data.student.personal_details);
      })
      .catch((err) =>
        console.log("Student fetch error:", err?.response?.data || err.message),
      )
      .finally(() => {
        if (!cancelled) setStudentLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [profile?.student_id]);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
  };

  const fullName =
    [profile?.name, profile?.lastname].filter(Boolean).join(" ") || "—";
  const role = profile?.role
    ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1)
    : "";
  const isActive = profile?.is_active === "yes";

  const studentName = getStudentFullName(student);
  const studentClass = [student?.class, student?.section]
    .filter(Boolean)
    .join(" · ");

  return (
    <ScreenBackground>
      {/* Profile is a tab, so no back arrow */}
      <ScreenHeader title="Profile" showBack={false} />

      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={BRAND.blue} />
        </View>
      ) : error || !profile ? (
        <View style={s.center}>
          <Text style={s.errorText}>Couldn't load your profile.</Text>
          <TouchableOpacity
            style={s.retryBtn}
            onPress={load}
            activeOpacity={0.85}
          >
            <Text style={s.retryText}>Try again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={[s.scroll, { paddingBottom: bottomSpace }]}
          showsVerticalScrollIndicator={false}
        >
          {/* ---------- Profile card ---------- */}
          <View style={s.profileCard}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>
                {profile.name ? profile.name.charAt(0).toUpperCase() : "U"}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={s.profileName} numberOfLines={1}>
                {fullName}
              </Text>
              {!!role && <Text style={s.profileRole}>{role}</Text>}
              <View
                style={[
                  s.statusPill,
                  {
                    backgroundColor: isActive
                      ? BRAND.tint.green
                      : BRAND.tint.pink,
                  },
                ]}
              >
                <Text
                  style={[
                    s.statusText,
                    { color: isActive ? BRAND.success : BRAND.danger },
                  ]}
                >
                  {isActive ? "Active" : "Inactive"}
                </Text>
              </View>
            </View>
          </View>

          {/* ---------- My details ---------- */}
          <View style={s.card}>
            <DetailRow
              icon="person-outline"
              label="Username"
              value={profile.username}
            />
            <DetailRow
              icon="calendar-outline"
              label="Joined"
              value={profile.created_at?.split(" ")[0]}
              last
            />
          </View>

          {/* ---------- Student (tap to open the full details) ---------- */}
          {!!profile.student_id && (
            <TouchableOpacity
              style={s.studentCard}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate("StudentDetails", {
                  studentId: profile.student_id,
                })
              }
            >
              <View style={s.studentAvatar}>
                {studentName ? (
                  <Text style={s.studentAvatarText}>
                    {studentName.charAt(0).toUpperCase()}
                  </Text>
                ) : (
                  <Ionicons
                    name="school-outline"
                    size={22}
                    color={BRAND.blue}
                  />
                )}
              </View>

              <View style={{ flex: 1 }}>
                <Text style={s.studentLabel}>Student</Text>
                <Text style={s.studentName} numberOfLines={1}>
                  {studentName || "View student details"}
                </Text>
                {!!studentClass && (
                  <View style={s.classPill}>
                    <Text style={s.classPillText}>{studentClass}</Text>
                  </View>
                )}
              </View>

              {studentLoading ? (
                <ActivityIndicator size="small" color={BRAND.blue} />
              ) : (
                <Ionicons name="chevron-forward" size={20} color={BRAND.ink} />
              )}
            </TouchableOpacity>
          )}

          {/* ---------- Menu ---------- */}
          <View style={s.card}>
            <MenuRow
              icon="notifications-outline"
              label="Notifications"
              onPress={() => navigation.navigate("NoticeBoard")}
            />
            <MenuRow
              icon="information-circle-outline"
              label="About PencilPod"
              onPress={() => Linking.openURL(LINKS.about)}
            />
            <MenuRow
              icon="call-outline"
              label="Contact Us"
              onPress={() => Linking.openURL(LINKS.contact)}
            />
            <MenuRow
              icon="power-outline"
              label="Logout"
              danger
              last
              onPress={handleLogout}
            />
          </View>
        </ScrollView>
      )}
    </ScreenBackground>
  );
}

// ---------------------------------------------------------------------------
// Rows
// ---------------------------------------------------------------------------
function DetailRow({
  icon,
  label,
  value,
  last,
}: {
  icon: IconName;
  label: string;
  value?: string;
  last?: boolean;
}) {
  return (
    <View style={[s.row, !last && s.rowDivider]}>
      <View style={s.rowIcon}>
        <Ionicons name={icon} size={18} color={BRAND.blue} />
      </View>
      <Text style={s.rowLabel}>{label}</Text>
      <Text style={s.rowValue} numberOfLines={1}>
        {value || "-"}
      </Text>
    </View>
  );
}

function MenuRow({
  icon,
  label,
  onPress,
  danger,
  last,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  danger?: boolean;
  last?: boolean;
}) {
  const color = danger ? BRAND.danger : BRAND.ink;
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[s.row, !last && s.rowDivider]}
    >
      <Ionicons
        name={icon}
        size={22}
        color={danger ? BRAND.danger : BRAND.blue}
        style={{ width: 34 }}
      />
      <Text style={[s.menuLabel, { color }]}>{label}</Text>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={danger ? BRAND.danger : BRAND.ink}
      />
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingTop: 6 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  errorText: {
    fontSize: 15,
    color: BRAND.ink,
    marginBottom: 14,
    textAlign: "center",
  },
  retryBtn: {
    height: 46,
    paddingHorizontal: 28,
    borderRadius: 23,
    backgroundColor: BRAND.blue,
    alignItems: "center",
    justifyContent: "center",
  },
  retryText: { color: "#fff", fontSize: 15, fontWeight: "700" },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: BRAND.tint.blue,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#D6E9FB",
    padding: 16,
    marginBottom: 14,
    ...cardShadow,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: BRAND.blue,
    borderWidth: 3,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontSize: 30, fontWeight: "800" },
  profileName: { fontSize: 20, fontWeight: "800", color: BRAND.navy },
  profileRole: { fontSize: 13, color: BRAND.muted, marginTop: 2 },
  statusPill: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 12,
    marginTop: 8,
  },
  statusText: { fontSize: 12, fontWeight: "700" },

  card: {
    backgroundColor: "#fff",
    borderRadius: RADIUS.card,
    borderWidth: 1,
    borderColor: "#EAF3FD",
    paddingHorizontal: 16,
    marginBottom: 14,
    ...cardShadow,
  },

  // student block: same look as the Home cards (white card, blue accents)
  studentCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#fff",
    borderRadius: RADIUS.card,
    borderWidth: 1,
    borderColor: "#EAF3FD",
    padding: 14,
    marginBottom: 14,
    ...cardShadow,
  },
  studentAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: BRAND.tint.blue,
    alignItems: "center",
    justifyContent: "center",
  },
  studentAvatarText: { fontSize: 22, fontWeight: "800", color: BRAND.blue },
  studentLabel: { fontSize: 12, color: BRAND.muted },
  studentName: { fontSize: 17, fontWeight: "800", color: BRAND.ink },
  classPill: {
    alignSelf: "flex-start",
    backgroundColor: BRAND.tint.blue,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginTop: 4,
  },
  classPillText: { fontSize: 12, fontWeight: "700", color: BRAND.blue },

  row: { flexDirection: "row", alignItems: "center", paddingVertical: 14 },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: "#EEF4FB" },
  rowIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: BRAND.tint.blue,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  rowLabel: { fontSize: 14, color: BRAND.muted, width: 90 },
  rowValue: {
    flex: 1,
    textAlign: "right",
    fontSize: 14,
    fontWeight: "700",
    color: BRAND.ink,
  },
  menuLabel: { flex: 1, fontSize: 16, fontWeight: "600" },
});
