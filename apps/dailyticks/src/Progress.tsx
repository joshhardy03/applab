import React from "react";
import { Text, View } from "react-native";
import { addDays } from "@applab/core";
import { dayProgress, isDone, isDue, rate, State, streaks, weekday } from "./habits";
import { Card, useColors } from "./ui";

const WEEKS = 12;

export function Progress({ state, today }: { state: State; today: string }) {
  const c = useColors();
  const monday = addDays(today, -((weekday(today) + 6) % 7));
  const weeks = Array.from({ length: WEEKS }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => addDays(monday, (w - WEEKS + 1) * 7 + d)));
  const last28 = Array.from({ length: 28 }, (_, i) => addDays(today, i - 27));

  return (
    <View style={{ gap: 14 }}>
      <Card style={{ gap: 12 }}>
        <Text style={{ color: c.text, fontSize: 18, fontWeight: "700" }}>Last 12 weeks</Text>
        <View style={{ flexDirection: "row", gap: 4 }}
          accessible accessibilityLabel="Heatmap of the last 12 weeks. Darker days had more habits done.">
          {weeks.map((week) => (
            <View key={week[0]} style={{ flex: 1, gap: 4 }}>
              {week.map((d) => {
                const p = dayProgress(state, d);
                const share = p.total ? p.done / p.total : 0;
                return (
                  <View key={d} style={{ aspectRatio: 1, borderRadius: 5, overflow: "hidden", backgroundColor: d > today ? "transparent" : c.line }}>
                    <View style={{ flex: 1, backgroundColor: c.accent, opacity: share === 0 ? 0 : 0.25 + 0.75 * share }} />
                  </View>
                );
              })}
            </View>
          ))}
        </View>
        <Text style={{ color: c.muted, fontSize: 14 }}>Monday at the top. Stronger colour means more done.</Text>
      </Card>

      {state.habits.map((h) => {
        const s = streaks(state, h, today);
        const r = rate(state, h, today);
        return (
          <Card key={h.id} style={{ gap: 12 }}>
            <Text style={{ color: c.text, fontSize: 17, fontWeight: "700" }}>{`${h.emoji} ${h.name}`.trim()}</Text>
            <View style={{ flexDirection: "row" }}>
              <Stat label="Streak" value={String(s.current)} />
              <Stat label="Best" value={String(s.best)} />
              <Stat label="Last 30 days" value={r == null ? "–" : `${Math.round(r * 100)}%`} />
            </View>
            <View style={{ flexDirection: "row", gap: 2 }} accessible accessibilityLabel="Last 28 days">
              {last28.map((d) => (
                <View key={d} style={{
                  flex: 1, height: 18, borderRadius: 3, opacity: isDue(h, d) ? 1 : 0.35,
                  backgroundColor: isDone(state, h.id, d) ? c.accent : c.line,
                }} />
              ))}
            </View>
          </Card>
        );
      })}
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  const c = useColors();
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ color: c.text, fontSize: 24, fontWeight: "700", fontVariant: ["tabular-nums"] }}>{value}</Text>
      <Text style={{ color: c.muted, fontSize: 13 }}>{label}</Text>
    </View>
  );
}
