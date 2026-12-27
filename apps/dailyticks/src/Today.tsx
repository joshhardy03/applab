import React, { useEffect, useState } from "react";
import { Animated, Platform, Pressable, Text, View } from "react-native";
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
          <Text style={{ color: c.muted, fontSize: 16 }}>{p.total > 0 && p.done === p.total ? "All done 🎉" : `${p.done} of ${p.total}`}</Text>
        </View>
        <Bar value={p.total ? p.done / p.total : 0} />
      </Card>

      {due.length === 0 && (
        <Text style={{ color: c.muted, fontSize: 16, textAlign: "center", padding: 24 }}>Nothing planned for this day.</Text>
      )}
      {due.map((h) => {
        const done = isDone(state, h.id, day);
        return (
          <Row key={h.id} label={`${h.emoji} ${h.name}`.trim()} name={h.name} done={done}
            run={streaks(state, h, today).current} onPress={() => tick(h.id, day, !done)} />
        );
      })}
    </View>
  );
}

function Row({ label, name, done, run, onPress }: {
  label: string; name: string; done: boolean; run: number; onPress: () => void;
}) {
  const c = useColors();
  const [pop] = useState(() => new Animated.Value(1));
  const press = () => {
    if (!done) {
      pop.setValue(0.6);
      Animated.spring(pop, { toValue: 1, friction: 3, tension: 160, useNativeDriver: Platform.OS !== "web" }).start();
    }
    onPress();
  };
  return (
    <Pressable onPress={press}
      accessibilityRole="checkbox" accessibilityState={{ checked: done }} accessibilityLabel={name}
      style={({ pressed }) => ({
        flexDirection: "row", alignItems: "center", gap: 14, padding: 16, minHeight: 68, borderRadius: 20,
        backgroundColor: done ? c.soft : c.card, opacity: pressed ? 0.75 : 1,
      })}>
      <Animated.View style={{
        width: 30, height: 30, borderRadius: 10, borderWidth: 2, alignItems: "center", justifyContent: "center",
        borderColor: done ? c.accent : c.muted, backgroundColor: done ? c.accent : "transparent",
        transform: [{ scale: pop }],
      }}>
        {done && <Text style={{ color: c.onAccent, fontSize: 17, fontWeight: "800", lineHeight: 21 }}>✓</Text>}
      </Animated.View>
      <Text style={{ color: c.text, fontSize: 18, fontWeight: "600", flex: 1 }}>{label}</Text>
      {run > 1 && <Text style={{ color: c.muted, fontSize: 15 }}>{run} in a row</Text>}
    </Pressable>
  );
}
