import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { EVERY_DAY, Habit, move } from "./habits";
import { addWidget } from "./store";
import { Button, Card, useColors } from "./ui";

const EMOJI = ["💪", "🏃", "📚", "🥗", "💧", "😴", "🧘", "🧹", "💊", "✍️", "🚭", "💷"];
const DAYS = [[1, "Mon"], [2, "Tue"], [3, "Wed"], [4, "Thu"], [5, "Fri"], [6, "Sat"], [0, "Sun"]] as const;

export function Habits({ habits, today, save }: { habits: Habit[]; today: string; save: (h: Habit[]) => void }) {
  const c = useColors();
  const [editing, setEditing] = useState<Habit | null>(null);
  const [widgetNote, setWidgetNote] = useState("");

  if (editing) {
    const exists = habits.some((h) => h.id === editing.id);
    return (
      <Editor initial={editing} exists={exists} onCancel={() => setEditing(null)}
        onSave={(h) => {
          save(exists ? habits.map((x) => (x.id === h.id ? h : x)) : [...habits, h]);
          setEditing(null);
        }}
        onDelete={() => {
          save(habits.filter((x) => x.id !== editing.id));
          setEditing(null);
        }} />
    );
  }

  return (
    <View style={{ gap: 12 }}>
      {habits.map((h, i) => (
        <Card key={h.id} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 8 }}>
          <Pressable onPress={() => setEditing(h)} accessibilityRole="button" accessibilityLabel={`Edit ${h.name}`}
            style={{ flex: 1, minHeight: 48, justifyContent: "center" }}>
            <Text style={{ color: c.text, fontSize: 17, fontWeight: "600" }}>{`${h.emoji} ${h.name}`.trim()}</Text>
            <Text style={{ color: c.muted, fontSize: 14 }}>
              {h.days.length === 7 ? "Every day" : DAYS.filter(([d]) => h.days.includes(d)).map(([, n]) => n).join(", ")}
            </Text>
          </Pressable>
          <Arrow label={`Move ${h.name} up`} text="↑" disabled={i === 0} onPress={() => save(move(habits, h.id, -1))} />
          <Arrow label={`Move ${h.name} down`} text="↓" disabled={i === habits.length - 1} onPress={() => save(move(habits, h.id, 1))} />
        </Card>
      ))}
      <Button kind="solid" label="Add a habit" onPress={() =>
        setEditing({ id: `h${Date.now().toString(36)}`, name: "", emoji: "", days: EVERY_DAY, created: today })} />
      {addWidget && (
        <Button label="Put the widget on my home screen" onPress={() =>
          setWidgetNote(addWidget?.() ? "" : "Your launcher can't add it from here. Hold an empty spot on the home screen, then choose Widgets > Daily Ticks.")} />
      )}
      {widgetNote !== "" && <Text style={{ color: c.muted, fontSize: 15 }}>{widgetNote}</Text>}
    </View>
  );
}

function Arrow({ label, text, disabled, onPress }: { label: string; text: string; disabled: boolean; onPress: () => void }) {
  const c = useColors();
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label}
      style={{ width: 44, height: 48, alignItems: "center", justifyContent: "center", opacity: disabled ? 0.25 : 1 }}>
      <Text style={{ color: c.text, fontSize: 20 }}>{text}</Text>
    </Pressable>
  );
}

function Editor({ initial, exists, onSave, onCancel, onDelete }: {
  initial: Habit; exists: boolean; onSave: (h: Habit) => void; onCancel: () => void; onDelete: () => void;
}) {
  const c = useColors();
  const [h, setH] = useState(initial);
  const [confirming, setConfirming] = useState(false);
  const name = h.name.trim();
  const chip = (on: boolean) => ({
    minHeight: 46, minWidth: 46, paddingHorizontal: 8, borderRadius: 14, alignItems: "center" as const,
    justifyContent: "center" as const, backgroundColor: on ? c.accent : c.bg,
  });

  return (
    <Card style={{ gap: 16 }}>
      <TextInput value={h.name} onChangeText={(v) => setH({ ...h, name: v })} autoFocus={!exists} maxLength={40}
        placeholder="Habit name" placeholderTextColor={c.muted} accessibilityLabel="Habit name"
        style={{ color: c.text, backgroundColor: c.bg, fontSize: 18, borderRadius: 14, padding: 14 }} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {EMOJI.map((e) => (
          <Pressable key={e} onPress={() => setH({ ...h, emoji: h.emoji === e ? "" : e })}
            accessibilityRole="button" accessibilityState={{ selected: h.emoji === e }} style={chip(h.emoji === e)}>
            <Text style={{ fontSize: 22 }}>{e}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {DAYS.map(([d, label]) => {
          const on = h.days.includes(d);
          return (
            <Pressable key={d} accessibilityRole="checkbox" accessibilityState={{ checked: on }} style={chip(on)}
              onPress={() => setH({ ...h, days: on ? h.days.filter((x) => x !== d) : [...h.days, d].sort() })}>
              <Text style={{ color: on ? c.onAccent : c.text, fontSize: 14, fontWeight: "600" }}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Button kind="solid" label="Save" disabled={!name || h.days.length === 0} onPress={() => onSave({ ...h, name })} />
      <Button label="Cancel" onPress={onCancel} />
      {exists && (
        <Button kind="danger" label={confirming ? "Delete this habit and its history?" : "Delete habit"}
          onPress={() => (confirming ? onDelete() : setConfirming(true))} />
      )}
    </Card>
  );
}
