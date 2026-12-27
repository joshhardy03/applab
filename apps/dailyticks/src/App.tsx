import React, { useState } from "react";
import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Confetti } from "./Confetti";
import { dayProgress, setDone } from "./habits";
import { Habits } from "./Habits";
import { Progress } from "./Progress";
import { buzz, useStore } from "./store";
import { longDay, Today } from "./Today";
import { useColors } from "./ui";

type Tab = "today" | "progress" | "habits";
const LABELS: Record<Tab, string> = { today: "Today", progress: "Progress", habits: "Habits" };

export default function App() {
  return (
    <SafeAreaProvider>
      <Main />
    </SafeAreaProvider>
  );
}

function Main() {
  const c = useColors();
  const { today, state, tick, saveHabits } = useStore();
  const [picked, setTab] = useState<Tab>("today");
  const [burst, setBurst] = useState(0);
  // Unfolded: Today and Progress share the screen, so Progress needs no tab.
  const wide = useWindowDimensions().width >= 640;
  const tabs: Tab[] = wide ? ["today", "habits"] : ["today", "progress", "habits"];
  const tab = wide && picked === "progress" ? "today" : picked;

  if (!state) return <View style={{ flex: 1, backgroundColor: c.bg }} />;

  const tickWithFeedback = (id: string, day: string, done: boolean) => {
    tick(id, day, done);
    if (!done) return;
    const p = dayProgress(setDone(state, id, day, true), day);
    const allDone = p.done === p.total;
    buzz(allDone);
    if (allDone) setBurst((n) => n + 1);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar style={c.dark ? "light" : "dark"} />
      <Text style={{ color: c.text, fontSize: 24, fontWeight: "800", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 }}>
        {longDay(today)}
      </Text>
      <View style={{ flex: 1, flexDirection: "row" }}>
        <Pane>
          {tab === "today" && <Today state={state} today={today} tick={tickWithFeedback} />}
          {tab === "progress" && <Progress state={state} today={today} />}
          {tab === "habits" && <Habits habits={state.habits} today={today} save={saveHabits} />}
        </Pane>
        {wide && <Pane><Progress state={state} today={today} /></Pane>}
      </View>
      <View style={{ flexDirection: "row", borderTopWidth: 1, borderColor: c.line, backgroundColor: c.card }}>
        {tabs.map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} accessibilityRole="tab" accessibilityState={{ selected: t === tab }}
            style={{ flex: 1, minHeight: 56, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontSize: 16, fontWeight: t === tab ? "700" : "500", color: t === tab ? c.accent : c.muted }}>{LABELS[t]}</Text>
          </Pressable>
        ))}
      </View>
      {burst > 0 && <Confetti key={burst} />}
    </SafeAreaView>
  );
}

function Pane({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 16, paddingTop: 4, width: "100%", maxWidth: 560, alignSelf: "center" }}>
      {children}
    </ScrollView>
  );
}
