// Homework screen, same theme as Profile.
// Location: src/screens/homework/homeWorkScreen.tsx   (replaces your current file)
import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import ScreenBackground from "../../components/layout/ScreenBackground";
import ScreenHeader from "../../components/layout/ScreenHeader";
import Card from "../../components/common/Card";
import StatusPill, { PillTone } from "../../components/common/StatusPill";
import SectionHeader from "../../components/common/SectionHeader";
import IconBubble from "../../components/common/IconBubble";
import { useTabBarSpace } from "../../navigation/CustomTabBar";
import { BRAND } from "../../styles/brands";

type IconName = keyof typeof Ionicons.glyphMap;
type State = "today" | "tomorrow" | "upcoming" | "done";

type HomeworkItem = {
  id: number;
  title: string;
  subject: string;
  dueLabel: string;
  state: State;
  icon: IconName;
  tint: string;
  color: string;
};

// ---------------------------------------------------------------------------
// TODO: placeholder data. Replace with the response of your homework API.
// ---------------------------------------------------------------------------
const HOMEWORK: HomeworkItem[] = [
  {
    id: 1,
    title: "Art & Craft Activity",
    subject: "Art",
    dueLabel: "Due Today",
    state: "today",
    icon: "color-palette",
    tint: BRAND.tint.pink,
    color: "#E6477F",
  },
  {
    id: 2,
    title: "Math Worksheet",
    subject: "Maths",
    dueLabel: "Due Tomorrow",
    state: "tomorrow",
    icon: "book",
    tint: BRAND.tint.blue,
    color: BRAND.blue,
  },
  {
    id: 3,
    title: "Rhymes Practice",
    subject: "English",
    dueLabel: "Due 20 Sep",
    state: "upcoming",
    icon: "musical-notes",
    tint: BRAND.tint.purple,
    color: "#7A5AF8",
  },
  {
    id: 4,
    title: "Alphabet Writing",
    subject: "English",
    dueLabel: "Completed",
    state: "done",
    icon: "pencil",
    tint: BRAND.tint.green,
    color: BRAND.success,
  },
];

const PILL_TONE: Record<State, PillTone> = {
  today: "danger",
  tomorrow: "warning",
  upcoming: "info",
  done: "success",
};

function HomeworkRow({ item }: { item: HomeworkItem }) {
  return (
    <Card style={s.rowCard}>
      <IconBubble
        icon={item.icon}
        tint={item.tint}
        color={item.color}
        size={48}
      />
      <View style={{ flex: 1 }}>
        <Text style={s.rowTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={s.rowSub}>{item.subject}</Text>
      </View>
      <StatusPill label={item.dueLabel} tone={PILL_TONE[item.state]} />
    </Card>
  );
}

export default function HomeWorkScreen() {
  const bottomSpace = useTabBarSpace(); // keeps content above the floating tab bar

  const pending = HOMEWORK.filter((h) => h.state !== "done");
  const done = HOMEWORK.filter((h) => h.state === "done");

  return (
    <ScreenBackground>
      {/* Homework is a tab, so no back arrow */}
      <ScreenHeader title="Homework" showBack={false} />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: bottomSpace }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ---------- Summary ---------- */}
        <Card tint={BRAND.tint.blue} borderColor="#D6E9FB" style={s.summary}>
          <IconBubble icon="book" tint="#fff" color={BRAND.blue} size={56} />
          <View style={{ flex: 1 }}>
            <Text style={s.summaryCount}>{pending.length}</Text>
            <Text style={s.summaryLabel}>Pending homework</Text>
          </View>
        </Card>

        {/* ---------- Pending ---------- */}
        {pending.length > 0 && (
          <>
            <SectionHeader title="Pending" />
            {pending.map((h) => (
              <HomeworkRow key={h.id} item={h} />
            ))}
          </>
        )}

        {/* ---------- Completed ---------- */}
        {done.length > 0 && (
          <>
            <SectionHeader title="Completed" />
            {done.map((h) => (
              <HomeworkRow key={h.id} item={h} />
            ))}
          </>
        )}

        {HOMEWORK.length === 0 && (
          <Text style={s.empty}>No homework right now.</Text>
        )}
      </ScrollView>
    </ScreenBackground>
  );
}

const s = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingTop: 6 },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 6,
  },
  summaryCount: {
    fontSize: 34,
    fontWeight: "800",
    color: BRAND.navy,
    lineHeight: 38,
  },
  summaryLabel: { fontSize: 14, color: BRAND.muted },
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  rowTitle: { fontSize: 16, fontWeight: "700", color: BRAND.ink },
  rowSub: { fontSize: 12, color: BRAND.muted, marginTop: 2 },
  empty: { textAlign: "center", color: BRAND.muted, marginTop: 40 },
});
