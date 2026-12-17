import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRoute } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import ScreenBackground from "../../components/layout/ScreenBackground";
import ScreenHeader from "../../components/layout/ScreenHeader";
import { BRAND, RADIUS, cardShadow } from "../../styles/brands";
import {
  getStudentProfile,
  getStudentFullName,
  StudentProfileResponse,
} from "../../api/endpoints/student.api";

type IconName = keyof typeof Ionicons.glyphMap;
type Student = StudentProfileResponse["data"]["student"];
type InfoRow = { label: string; value?: string | null };

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const formatDate = (iso?: string | null) => {
  if (!iso) return "";
  const [y, m, d] = iso.split(" ")[0].split("-");
  const mi = Number(m) - 1;
  if (!y || !d || isNaN(mi) || mi < 0 || mi > 11) return iso;
  return `${Number(d)} ${MONTHS[mi]} ${y}`;
};

const hasValue = (v?: string | null) =>
  v !== null && v !== undefined && String(v).trim() !== "";

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------
export default function StudentDetailsScreen() {
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const studentId: string | number | undefined = route.params?.studentId;

  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    if (!studentId) {
      setLoading(false);
      setError(true);
      return;
    }
    setLoading(true);
    setError(false);
    try {
      const res = await getStudentProfile(studentId);
      setStudent(res.data.data.student);
    } catch (err: any) {
      console.log("Student fetch error:", err?.response?.data || err.message);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [studentId]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <ScreenBackground>
      <ScreenHeader title="Student Details" />

      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={BRAND.blue} />
        </View>
      ) : error || !student ? (
        <View style={s.center}>
          <Text style={s.errorText}>Couldn't load the student details.</Text>
          <TouchableOpacity
            style={s.retryBtn}
            onPress={load}
            activeOpacity={0.85}
          >
            <Text style={s.retryText}>Try again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Details student={student} bottomPadding={insets.bottom + 24} />
      )}
    </ScreenBackground>
  );
}

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------
function Details({
  student,
  bottomPadding,
}: {
  student: Student;
  bottomPadding: number;
}) {
  const p = student.personal_details;
  const t = student.transport_details;
  const h = student.hostel_details;

  const name = getStudentFullName(p) || "Student";
  const classLine = [p.class, p.section].filter(Boolean).join(" · ");
  const photo = p.image && /^https?:\/\//.test(p.image) ? p.image : null; // only full URLs for now

  const guardian = [
    p.guardian_name,
    p.guardian_relation ? `(${p.guardian_relation})` : "",
  ]
    .filter(Boolean)
    .join(" ");
  const transportFee =
    Number(t?.transport_fees) > 0 ? `₹${t.transport_fees}` : "";

  // Rows with no value are hidden. A section with no rows is hidden completely.
  const sections: { title: string; icon: IconName; rows: InfoRow[] }[] = [
    {
      title: "Class",
      icon: "school-outline",
      rows: [
        { label: "Class", value: p.class },
        { label: "Section", value: p.section },
        { label: "Roll No", value: p.roll_no },
        { label: "Admission No", value: p.admission_no },
        { label: "Admission Date", value: formatDate(p.admission_date) },
        { label: "House", value: p.house_name },
      ],
    },
    {
      title: "Personal",
      icon: "person-outline",
      rows: [
        { label: "Date of Birth", value: formatDate(p.dob) },
        { label: "Gender", value: p.gender },
        { label: "Blood Group", value: p.blood_group },
        { label: "Religion", value: p.religion },
        { label: "Category", value: p.category },
        { label: "Height", value: p.height },
        { label: "Weight", value: p.weight },
      ],
    },
    {
      title: "Family",
      icon: "people-outline",
      rows: [
        { label: "Father", value: p.father_name },
        { label: "Father Phone", value: p.father_phone },
        { label: "Mother", value: p.mother_name },
        { label: "Mother Phone", value: p.mother_phone },
        { label: "Guardian", value: guardian },
        { label: "Guardian Phone", value: p.guardian_phone },
        { label: "Guardian Email", value: p.guardian_email },
      ],
    },
    {
      title: "Contact",
      icon: "call-outline",
      rows: [
        { label: "Mobile", value: p.mobileno },
        { label: "Email", value: p.email },
        { label: "Address", value: p.current_address },
        { label: "City", value: p.city },
        { label: "State", value: p.state },
        { label: "Pincode", value: p.pincode },
      ],
    },
    {
      title: "Transport",
      icon: "bus-outline",
      rows: [
        { label: "Route", value: t?.route_title },
        { label: "Vehicle No", value: t?.vehicle_no },
        { label: "Driver", value: t?.driver_name },
        { label: "Driver Contact", value: t?.driver_contact },
        { label: "Transport Fee", value: transportFee },
      ],
    },
    {
      title: "Hostel",
      icon: "bed-outline",
      rows: [
        { label: "Hostel", value: h?.hostel_name },
        { label: "Room No", value: h?.room_no },
        { label: "Room Type", value: h?.room_type },
      ],
    },
  ];

  return (
    <ScrollView
      contentContainerStyle={[s.scroll, { paddingBottom: bottomPadding }]}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------- Top card ---------- */}
      <View style={s.heroCard}>
        {photo ? (
          <Image source={{ uri: photo }} style={s.avatar} />
        ) : (
          <View style={s.avatar}>
            <Text style={s.avatarText}>{name.charAt(0).toUpperCase()}</Text>
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text style={s.heroName}>{name}</Text>
          {!!classLine && <Text style={s.heroSub}>{classLine}</Text>}
          {hasValue(p.admission_no) && (
            <Text style={s.heroSub}>Admission No: {p.admission_no}</Text>
          )}
        </View>
      </View>

      {/* ---------- Sections ---------- */}
      {sections.map((sec) => {
        const rows = sec.rows.filter((r) => hasValue(r.value));
        if (rows.length === 0) return null;
        return (
          <View key={sec.title} style={s.section}>
            <View style={s.sectionHeader}>
              <View style={s.sectionIcon}>
                <Ionicons name={sec.icon} size={16} color={BRAND.blue} />
              </View>
              <Text style={s.sectionTitle}>{sec.title}</Text>
            </View>

            {rows.map((r, i) => (
              <View
                key={r.label}
                style={[s.row, i < rows.length - 1 && s.rowDivider]}
              >
                <Text style={s.rowLabel}>{r.label}</Text>
                <Text style={s.rowValue}>{r.value}</Text>
              </View>
            ))}
          </View>
        );
      })}
    </ScrollView>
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

  heroCard: {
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
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: BRAND.blue,
    borderWidth: 3,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontSize: 32, fontWeight: "800" },
  heroName: { fontSize: 20, fontWeight: "800", color: BRAND.navy },
  heroSub: { fontSize: 13, color: BRAND.muted, marginTop: 3 },

  section: {
    backgroundColor: "#fff",
    borderRadius: RADIUS.card,
    borderWidth: 1,
    borderColor: "#EAF3FD",
    paddingHorizontal: 16,
    paddingTop: 12,
    marginBottom: 14,
    ...cardShadow,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  sectionIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: BRAND.tint.blue,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  sectionTitle: { fontSize: 16, fontWeight: "800", color: BRAND.ink },

  row: { flexDirection: "row", alignItems: "flex-start", paddingVertical: 11 },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: "#EEF4FB" },
  rowLabel: { width: 120, fontSize: 14, color: BRAND.muted },
  rowValue: {
    flex: 1,
    textAlign: "right",
    fontSize: 14,
    fontWeight: "700",
    color: BRAND.ink,
  },
});
