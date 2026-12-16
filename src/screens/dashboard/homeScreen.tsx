import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "../../context/themeContext";
import AppHeader from "../../components/common/appHeader";
import SimpleBarChart from "../../components/common/simpleBarChart";

import {
  getHomeDashboard,
  HomeDashboardResponse,
} from "../../api/endpoints/home.api";

export default function HomeScreen() {
  const { colors } = useTheme();
  const [dashboard, setDashboard] = useState<HomeDashboardResponse | null>(
    null,
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHomeDashboard()
      .then((res) => setDashboard(res.data))
      .catch((err) => console.log("Dashboard load error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !dashboard) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <AppHeader title="Home" />
        <View style={styles.loaderWrapper}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader title="Home" notificationCount={3} onBellPress={() => {}} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Welcome card */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.welcomeTitle, { color: colors.text }]}>
            Welcome back, {dashboard.studentName}
          </Text>
          <Text style={[styles.welcomeMessage, { color: colors.muted }]}>
            {dashboard.welcomeMessage}
          </Text>
        </View>

        {/* Attendance/Homework chart + Notice board — side by side */}
        <View style={styles.rowSection}>
          <View
            style={[
              styles.card,
              styles.halfCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.cardHeading, { color: colors.text }]}>
              Attendance & Homework
            </Text>
            <SimpleBarChart data={dashboard.attendanceHomework} />
          </View>

          <View
            style={[
              styles.card,
              styles.halfCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.cardHeading, { color: colors.text }]}>
              Notice Board
            </Text>
            {dashboard.notices.map((notice) => (
              <View key={notice.id} style={styles.noticeItem}>
                <Ionicons
                  name="megaphone-outline"
                  size={14}
                  color={colors.primary}
                  style={{ marginTop: 2 }}
                />
                <View style={{ flex: 1, marginLeft: 6 }}>
                  <Text
                    style={[styles.noticeTitle, { color: colors.text }]}
                    numberOfLines={2}
                  >
                    {notice.title}
                  </Text>
                  <Text style={[styles.noticeDate, { color: colors.muted }]}>
                    {notice.date}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Examination info card */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.cardHeading, { color: colors.text }]}>
            {dashboard.examination.examName}
          </Text>
          <Text style={[styles.examDate, { color: colors.primary }]}>
            {dashboard.examination.date}
          </Text>
          <Text style={[styles.examDescription, { color: colors.muted }]}>
            {dashboard.examination.description}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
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
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 14,
  },
  rowSection: {
    flexDirection: "row",
    gap: 12,
  },
  halfCard: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  welcomeMessage: {
    fontSize: 13,
    lineHeight: 18,
  },
  cardHeading: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },
  noticeItem: {
    flexDirection: "row",
    marginBottom: 10,
  },
  noticeTitle: {
    fontSize: 12,
    fontWeight: "600",
  },
  noticeDate: {
    fontSize: 10,
    marginTop: 2,
  },
  examDate: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  examDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
});
