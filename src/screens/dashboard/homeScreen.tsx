import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  useWindowDimensions,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

import { useAuth } from "../../context/authContext";
import ScreenBackground from "../../components/layout/ScreenBackground";
import IconBubble from "../../components/common/IconBubble";
import LogoMark from "../../components/common/logoMark";
import { useTabBarSpace } from "../../navigation/CustomTabBar";
import { IMAGES, fitWidth } from "../../constants/images";
import { BRAND, RADIUS, cardShadow } from "../../styles/brands";
import {
  getHomeDashboard,
  HomeDashboardResponse,
} from "../../api/endpoints/home.api";

type IconName = keyof typeof Ionicons.glyphMap;

const toView = (d: HomeDashboardResponse) => {
  const x = d as any;
  return {
    studentName: d.studentName,
    examName: d.examination?.examName ?? "Examination",
    examDate: d.examination?.date ?? "",
    notificationCount: d.notices?.length ?? 0,
    nextEvent: d.notices?.[0]?.title ?? "No upcoming events",
    attendancePercent: (x.attendancePercent ?? null) as number | null,
    homeworkPending: (x.homeworkPending ?? null) as number | null,
    feeDue: (x.feeDue ?? null) as string | null,
  };
};

// ---------------------------------------------------------------------------
// Small building blocks used only on this screen
// ---------------------------------------------------------------------------
type RowCardProps = {
  icon: IconName;
  iconImage?: number | null;
  tint: string;
  iconColor: string;
  title: string;
  subtitle?: string;
  value?: string;
  valueColor?: string;
  onPress: () => void;
};

function RowCard({
  icon,
  iconImage,
  tint,
  iconColor,
  title,
  subtitle,
  value,
  valueColor,
  onPress,
}: RowCardProps) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={s.rowCard}>
      <IconBubble
        image={iconImage}
        icon={icon}
        tint={tint}
        color={iconColor}
        size={52}
      />
      <View style={{ flex: 1 }}>
        <Text style={s.rowTitle}>{title}</Text>
        {!!subtitle && <Text style={s.rowSub}>{subtitle}</Text>}
      </View>
      {!!value && (
        <Text style={[s.rowValue, { color: valueColor ?? BRAND.ink }]}>
          {value}
        </Text>
      )}
      <Ionicons name="chevron-forward" size={20} color={BRAND.ink} />
    </TouchableOpacity>
  );
}

type TileProps = {
  icon: IconName;
  iconImage?: number | null;
  bg: string;
  iconColor: string;
  title: string;
  value: string;
  valueColor: string;
  onPress: () => void;
};

function Tile({
  icon,
  iconImage,
  bg,
  iconColor,
  title,
  value,
  valueColor,
  onPress,
}: TileProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[s.tile, { backgroundColor: bg }]}
    >
      <IconBubble
        image={iconImage}
        icon={icon}
        tint="transparent"
        color={iconColor}
        size={46}
      />
      <Text style={s.tileTitle}>{title}</Text>
      <Text style={[s.tileValue, { color: valueColor }]} numberOfLines={1}>
        {value}
      </Text>
    </TouchableOpacity>
  );
}

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------
export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const bottomSpace = useTabBarSpace(); // keeps content above the floating tab bar

  const [dashboard, setDashboard] = useState<HomeDashboardResponse | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const load = useCallback(
    async (isRefresh = false) => {
      if (!user?.id) {
        setLoading(false);
        return;
      }
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(false);
      try {
        const res = await getHomeDashboard(user.id);
        setDashboard(res.data);
      } catch (err: any) {
        console.log(
          "Dashboard load error:",
          err?.response?.data || err.message,
        );
        setError(true);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [user?.id],
  );

  useEffect(() => {
    load();
  }, [load]);

  // ---------- loading ----------
  if (loading) {
    return (
      <ScreenBackground>
        <View style={s.center}>
          <ActivityIndicator size="large" color={BRAND.blue} />
        </View>
      </ScreenBackground>
    );
  }

  // ---------- error (before, this stayed on the spinner forever) ----------
  if (error || !dashboard) {
    return (
      <ScreenBackground>
        <View style={s.center}>
          <Text style={s.errorText}>Couldn't load your dashboard.</Text>
          <TouchableOpacity
            style={s.retryBtn}
            onPress={() => load()}
            activeOpacity={0.85}
          >
            <Text style={s.retryText}>Try again</Text>
          </TouchableOpacity>
        </View>
      </ScreenBackground>
    );
  }

  const v = toView(dashboard);
  const mascot = IMAGES.mascotWelcome;

  return (
    <ScreenBackground>
      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: bottomSpace }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => load(true)}
            tintColor={BRAND.blue}
            colors={[BRAND.blue]}
          />
        }
      >
        {/* ---------- Header: brand + bell ---------- */}
        <View style={s.header}>
          <View style={s.logoRow}>
            <LogoMark width={56} />
            <View>
              <Text style={s.brandName}>Pencil Pod</Text>
              <Text style={s.brandTag}>Playschool & Daycare</Text>
            </View>
          </View>

          <TouchableOpacity
            hitSlop={10}
            onPress={() => navigation.navigate("NoticeBoard")}
          >
            <Ionicons
              name="notifications-outline"
              size={28}
              color={BRAND.blue}
            />
            {v.notificationCount > 0 && (
              <View style={s.badge}>
                <Text style={s.badgeText}>{v.notificationCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* ---------- Welcome + mascot (sits on the cloud in the background) ---------- */}
        <View style={s.hero}>
          <View style={s.heroText}>
            <Text style={s.welcome}>Welcome Back,</Text>
            <Text style={s.name} numberOfLines={1} adjustsFontSizeToFit>
              {v.studentName}!
            </Text>
            <View style={s.nameUnderline} />
          </View>

          {mascot !== null && (
            <Image
              source={mascot}
              style={[s.mascot, fitWidth(mascot, width * 0.46)]}
              resizeMode="contain"
            />
          )}
        </View>

        {/* ---------- Cards ---------- */}
        <RowCard
          icon="bar-chart"
          iconImage={IMAGES.iconAttendance}
          tint={BRAND.tint.blue}
          iconColor={BRAND.blue}
          title="Attendance"
          subtitle="This Week"
          value={v.attendancePercent !== null ? `${v.attendancePercent}%` : "—"}
          onPress={() => navigation.navigate("Attendance")}
        />

        <RowCard
          icon="book"
          iconImage={IMAGES.iconHomework}
          tint={BRAND.tint.yellow}
          iconColor="#F5A623"
          title="Homework"
          value={
            v.homeworkPending !== null ? `${v.homeworkPending} Pending` : "View"
          }
          valueColor={v.homeworkPending ? BRAND.danger : BRAND.blue}
          onPress={() => navigation.navigate("Homework")}
        />

        <View style={s.tileRow}>
          <Tile
            icon="calendar"
            iconImage={IMAGES.iconExam}
            bg={BRAND.tint.pink}
            iconColor="#E6477F"
            title="Examination"
            value={v.examDate || "View"}
            valueColor={BRAND.blue}
            onPress={() => navigation.navigate("Examination")}
          />
          <Tile
            icon="wallet"
            iconImage={IMAGES.iconFee}
            bg={BRAND.tint.yellow}
            iconColor="#F59E0B"
            title="Fee Details"
            value={v.feeDue ? `${v.feeDue} Due` : "View"}
            valueColor={v.feeDue ? BRAND.danger : BRAND.blue}
            onPress={() => navigation.navigate("Fee Details")}
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={s.eventCard}
          onPress={() => navigation.navigate("NoticeBoard")}
        >
          <IconBubble
            image={IMAGES.iconTrophy}
            icon="trophy"
            tint={BRAND.tint.yellow}
            color="#F5A623"
            size={48}
          />
          <View style={{ flex: 1 }}>
            <Text style={s.eventLabel}>Next Event</Text>
            <Text style={s.eventTitle} numberOfLines={1}>
              {v.nextEvent}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={BRAND.ink} />
        </TouchableOpacity>
      </ScrollView>
    </ScreenBackground>
  );
}

const s = StyleSheet.create({
  scroll: { paddingHorizontal: 20 },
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

  // header
  header: {
    height: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoIcon: { width: 44, height: 44 },
  logoFallback: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BRAND.tint.yellow,
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    fontSize: 22,
    fontWeight: "800",
    color: BRAND.navy,
    lineHeight: 26,
  },
  brandTag: { fontSize: 11, fontWeight: "700", color: "#E6477F" },
  badge: {
    position: "absolute",
    top: -4,
    right: -6,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: BRAND.danger,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 11, fontWeight: "700" },

  // hero
  hero: { height: 190, marginBottom: 6 },
  heroText: { position: "absolute", left: 0, top: 40, maxWidth: "54%" },
  welcome: { fontSize: 22, fontWeight: "500", color: BRAND.ink },
  name: { fontSize: 40, fontWeight: "800", color: BRAND.navy },
  nameUnderline: {
    width: 120,
    height: 5,
    borderRadius: 3,
    backgroundColor: BRAND.yellow,
    marginTop: 2,
    transform: [{ rotate: "-2deg" }],
  },
  mascot: { position: "absolute", right: -8, top: 0 },

  // cards
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#fff",
    borderRadius: RADIUS.card,
    borderWidth: 1,
    borderColor: "#EAF3FD",
    padding: 12,
    marginBottom: 12,
    ...cardShadow,
  },
  rowTitle: { fontSize: 17, fontWeight: "700", color: BRAND.ink },
  rowSub: { fontSize: 12, color: BRAND.muted, marginTop: 1 },
  rowValue: { fontSize: 18, fontWeight: "800" },

  tileRow: { flexDirection: "row", gap: 12, marginBottom: 12 },
  tile: {
    flex: 1,
    minHeight: 112,
    borderRadius: RADIUS.tile,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    gap: 2,
    ...cardShadow,
  },
  tileTitle: { fontSize: 15, fontWeight: "700", color: BRAND.ink },
  tileValue: { fontSize: 15, fontWeight: "800" },

  eventCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: BRAND.tint.blue,
    borderRadius: RADIUS.card,
    padding: 12,
    ...cardShadow,
  },
  eventLabel: { fontSize: 12, color: BRAND.muted },
  eventTitle: { fontSize: 16, fontWeight: "700", color: BRAND.ink },
});
