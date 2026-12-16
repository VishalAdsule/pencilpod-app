import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../context/themeContext";

interface BarChartDataItem {
  label: string;
  attendance: number;
  homework: number;
}

interface SimpleBarChartProps {
  data: BarChartDataItem[];
}

export default function SimpleBarChart({ data }: SimpleBarChartProps) {
  const { colors } = useTheme();
  const maxBarHeight = 90;

  return (
    <View>
      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View
            style={[styles.legendDot, { backgroundColor: colors.primary }]}
          />
          <Text style={[styles.legendText, { color: colors.muted }]}>
            Attendance
          </Text>
        </View>
        <View style={styles.legendItem}>
          <View
            style={[styles.legendDot, { backgroundColor: colors.secondary }]}
          />
          <Text style={[styles.legendText, { color: colors.muted }]}>
            Homework
          </Text>
        </View>
      </View>

      <View style={styles.chartRow}>
        {data.map((item) => (
          <View key={item.label} style={styles.barGroup}>
            <View style={styles.barsWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: (item.attendance / 100) * maxBarHeight,
                    backgroundColor: colors.primary,
                  },
                ]}
              />
              <View
                style={[
                  styles.bar,
                  {
                    height: (item.homework / 100) * maxBarHeight,
                    backgroundColor: colors.secondary,
                    marginLeft: 4,
                  },
                ]}
              />
            </View>
            <Text style={[styles.barLabel, { color: colors.muted }]}>
              {item.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  legendRow: { flexDirection: "row", marginBottom: 10, gap: 14 },
  legendItem: { flexDirection: "row", alignItems: "center" },
  legendDot: { width: 8, height: 8, borderRadius: 4, marginRight: 5 },
  legendText: { fontSize: 11 },
  chartRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 110,
  },
  barGroup: { alignItems: "center" },
  barsWrapper: { flexDirection: "row", alignItems: "flex-end", height: 90 },
  bar: { width: 8, borderRadius: 3 },
  barLabel: { fontSize: 10, marginTop: 6 },
});
