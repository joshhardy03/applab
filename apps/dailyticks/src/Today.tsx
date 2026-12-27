import React, { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { addDays } from "@applab/core";
import { dayProgress, isDone, isDue, State, streaks, weekday } from "./habits";
import { Bar, Card, useColors } from "./ui";

const LETTERS = ["S", "M", "T", "W", "T", "F", "S"];

export function longDay(day: string): string {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB",
    { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
}

export function Today({ state, today, tick }: {
  state: State; today: string; tick: (id: string, day: string, done: boolean) => void;
}) {
  const c = useColors();
  const [day, setDay] = useState(today);
  useEffect(() => setDay(today), [today]);

  const due = state.habits.filter((h) => isDue(h, day));
  const p = dayProgress(state, day);
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));

  return (
    <View style={{ gap: 14 }}>
      <View style={{ flexDirection: "row", gap: 6 }}>
        {week.map((d) => {
          const q = dayProgress(state, d);
          const full = q.total > 0 && q.done === q.total;
          const on = d === day;
          return (
            <Pressable key={d} onPress={() => setDay(d)} accessibilityRole="button"
              accessibilityState={{ selected: on }}
              accessibilityLabel={`${longDay(d)}, ${q.done} of ${q.total} done`}
              style={{
                flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 14, gap: 2,
                backgroundColor: full ? c.accent : c.card, borderWidth: 2, borderColor: on ? c.text : "transparent",
              }}>
              <Text style={{ fontSize: 12, color: full ? c.onAccent : c.muted }}>{LETTERS[weekday(d)]}</Text>
              <Text style={{ fontSize: 16, fontWeight: "700", color: full ? c.onAccent : c.text }}>{Number(d.slice(8))}</Text>
            </Pressable>
          );
        })}
      </View>

      <Card style={{ gap: 10 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
          <Text style={{ color: c.text, fontSize: 18, fontWeight: "700", flexShrink: 1 }}>
            {day === today ? "Today" : longDay(day)}
          </Text>
          <Text style={{ color: c.muted, fontSize: 16 }}>{p.done} of {p.total}</Text>
        </View>
        <Bar value={p.total ? p.done / p.total : 0} />
      </Card>

      {due.length === 0 && (
        <Text style={{ color: c.muted, fontSize: 16, textAlign: "center", padding: 24 }}>Nothing planned for this day.</Text>
      )}
      {due.map((h) => {
        const done = isDone(state, h.id, day);
        const run = streaks(state, h, today).current;
        return (
          <Pressable key={h.id} onPress={() => tick(h.id, day, !done)}
            accessibilityRole="checkbox" accessibilityState={{ checked: done }} accessibilityLabel={h.name}
            style={({ pressed }) => ({
              flexDirection: "row", alignItems: "center", gap: 14, padding: 16, minHeight: 68, borderRadius: 20,
              backgroundColor: done ? c.soft : c.card, opacity: pressed ? 0.75 : 1,
            })}>
            <View style={{
              width: 30, height: 30, borderRadius: 10, borderWidth: 2, alignItems: "center", justifyContent: "center",
              borderColor: done ? c.accent : c.muted, backgroundColor: done ? c.accent : "transparent",
            }}>
              {done && <Text style={{ color: c.onAccent, fontSize: 17, fontWeight: "800", lineHeight: 21 }}>✓</Text>}
            </View>
            <Text style={{ color: c.text, fontSize: 18, fontWeight: "600", flex: 1 }}>{`${h.emoji} ${h.name}`.trim()}</Text>
            {run > 1 && <Text style={{ color: c.muted, fontSize: 15 }}>{run} in a row</Text>}
          </Pressable>
        );
      })}
    </View>
  );
}
