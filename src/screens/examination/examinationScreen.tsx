// Examination screen, same theme as Profile.
// Location: src/screens/examination/examinationScreen.tsx   (replaces your current file)
// The exam card uses the `examination` data your Home dashboard API already returns.
import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import ScreenBackground from "../../components/layout/ScreenBackground";
import ScreenHeader from "../../components/layout/ScreenHeader";
import Card from "../../components/common/Card";
import SectionHeader from "../../components/common/SectionHeader";
import IconBubble from "../../components/common/IconBubble";
import { useTabBarSpace } from "../../navigation/CustomTabBar";
import { IMAGES } from "../../constants/images";
import { BRAND } from "../../styles/brands";
import {
  getHomeDashboard,
  HomeDashboardResponse,
} from "../../api/endpoints/home.api";

type Exam = HomeDashboardResponse["examination"];

// TODO: static tips for now. Replace if your API sends tips.
const TIPS = [
  "Revise important topics",
  "Practice worksheets",
  "Be confident!",
];

export default function ExaminationScreen() {
  const bottomSpace = useTabBarSpace(); // keeps content above the floating tab bar

  const [exam, setExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await getHomeDashboard();
      setExam(res.data.examination ?? null);
    } catch (err) {
      console.log("Examination load error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const hasExam = !!(exam?.date || exam?.examName);

  return (
    <ScreenBackground>
      {/* Examination is a tab, so no back arrow */}
      <ScreenHeader title="Examination" showBack={false} />

      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={BRAND.blue} />
        </View>
      ) : error ? (
        <View style={s.center}>
          <Text style={s.errorText}>
            Couldn't load the examination details.
          </Text>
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
          {/* ---------- Next exam ---------- */}
          <Card tint={BRAND.tint.blue} borderColor="#D6E9FB" style={s.examCard}>
            <IconBubble
              image={IMAGES.iconExam}
              icon="calendar"
              tint="#fff"
              color="#E6477F"
              size={84}
            />
            <View style={{ flex: 1 }}>
              {hasExam ? (
                <>
                  {!!exam?.date && <Text style={s.examDate}>{exam.date}</Text>}
                  {!!exam?.examName && (
                    <Text style={s.examName}>{exam.examName}</Text>
                  )}
                  {!!exam?.description && (
                    <Text style={s.examDesc}>{exam.description}</Text>
                  )}
                </>
              ) : (
                <>
                  <Text style={s.examName}>No exam scheduled</Text>
                  <Text style={s.examDesc}>We'll show the next exam here.</Text>
                </>
              )}
            </View>
          </Card>

          {/* ---------- Preparation tips ---------- */}
          <SectionHeader title="Exam Preparation Tips" icon="bulb" />
          <Card
            tint={BRAND.tint.purple}
            borderColor="#E2D8FB"
            style={s.tipsCard}
          >
            {TIPS.map((tip) => (
              <View key={tip} style={s.tipRow}>
                <Ionicons
                  name="checkmark-circle"
                  size={22}
                  color={BRAND.blue}
                />
                <Text style={s.tipText}>{tip}</Text>
              </View>
            ))}
          </Card>
        </ScrollView>
      )}
    </ScreenBackground>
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

  examCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    padding: 16,
    marginBottom: 14,
  },
  examDate: { fontSize: 24, fontWeight: "800", color: BRAND.navy },
  examName: { fontSize: 15, fontWeight: "700", color: BRAND.ink, marginTop: 2 },
  examDesc: { fontSize: 12, color: BRAND.muted, marginTop: 6, lineHeight: 17 },

  tipsCard: { gap: 14, paddingVertical: 16 },
  tipRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  tipText: { fontSize: 15, color: BRAND.ink },
});
