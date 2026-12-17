// Fee Details screen, same theme as Profile.
// Location: src/screens/fee/feeScreen.tsx   (replaces your current file)
import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import ScreenBackground from "../../components/layout/ScreenBackground";
import ScreenHeader from "../../components/layout/ScreenHeader";
import Card from "../../components/common/Card";
import StatusPill from "../../components/common/StatusPill";
import SectionHeader from "../../components/common/SectionHeader";
import { useTabBarSpace } from "../../navigation/CustomTabBar";
import { BRAND } from "../../styles/brands";

// ---------------------------------------------------------------------------
// TODO: placeholder data. Replace with the response of your fee API.
// ---------------------------------------------------------------------------
const CURRENT_FEE = {
  amount: "₹2,400",
  status: "Due" as "Due" | "Paid",
  dueDate: "30 Sep 2026",
};

const PAYMENTS = [
  { id: 1, amount: "₹2,400", date: "15 Apr 2026" },
  { id: 2, amount: "₹2,400", date: "15 Jan 2026" },
];

export default function FeeScreen() {
  const bottomSpace = useTabBarSpace(); // keeps content above the floating tab bar
  const isDue = CURRENT_FEE.status === "Due";

  const handlePayNow = () => {
    // TODO: connect your payment flow here
    Alert.alert("Pay Now", "Online payment will be available soon.");
  };

  return (
    <ScreenBackground>
      {/* Fee Details is a tab, so no back arrow */}
      <ScreenHeader title="Fee Details" showBack={false} />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: bottomSpace }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ---------- Current fee ---------- */}
        <Card tint={BRAND.tint.blue} borderColor="#D6E9FB" style={s.feeCard}>
          <View style={s.feeTop}>
            <View>
              <Text style={s.feeLabel}>Current Fee</Text>
              <Text style={s.feeAmount}>{CURRENT_FEE.amount}</Text>
            </View>
            <StatusPill
              label={CURRENT_FEE.status}
              tone={isDue ? "warning" : "success"}
            />
          </View>

          {isDue && (
            <Text style={s.dueDate}>Due Date: {CURRENT_FEE.dueDate}</Text>
          )}

          {isDue && (
            <TouchableOpacity
              style={s.payBtn}
              onPress={handlePayNow}
              activeOpacity={0.85}
            >
              <Text style={s.payText}>Pay Now</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          )}
        </Card>

        {/* ---------- Payment history ---------- */}
        <SectionHeader title="Payment History" />
        {PAYMENTS.map((p) => (
          <Card key={p.id} style={s.payment}>
            <View style={s.checkCircle}>
              <Ionicons name="checkmark" size={18} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.payAmount}>{p.amount}</Text>
              <Text style={s.payDate}>{p.date}</Text>
            </View>
            <StatusPill label="Paid" tone="success" />
          </Card>
        ))}

        {PAYMENTS.length === 0 && <Text style={s.empty}>No payments yet.</Text>}
      </ScrollView>
    </ScreenBackground>
  );
}

const s = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingTop: 6 },

  feeCard: { padding: 18, marginBottom: 8 },
  feeTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  feeLabel: { fontSize: 16, fontWeight: "700", color: BRAND.ink },
  feeAmount: {
    fontSize: 38,
    fontWeight: "800",
    color: BRAND.navy,
    marginTop: 2,
  },
  dueDate: { fontSize: 14, color: BRAND.muted, marginTop: 6, marginBottom: 16 },

  // same 3D-style button as the login screen
  payBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 54,
    borderRadius: 27,
    backgroundColor: BRAND.blue,
    borderBottomWidth: 4,
    borderBottomColor: BRAND.blueDark,
  },
  payText: { color: "#fff", fontSize: 17, fontWeight: "700" },

  payment: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  checkCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BRAND.success,
    alignItems: "center",
    justifyContent: "center",
  },
  payAmount: { fontSize: 17, fontWeight: "800", color: BRAND.ink },
  payDate: { fontSize: 12, color: BRAND.muted, marginTop: 2 },
  empty: { textAlign: "center", color: BRAND.muted, marginTop: 24 },
});
