import React from "react";
import { Pressable, StyleProp, Text, View, ViewStyle } from "react-native";
import { useTheme } from "@applab/core";

export function useColors() {
  const t = useTheme();
  return t.dark
    ? { ...t, bg: "#0c1413", card: "#15201f", line: "#263634", accent: "#2dd4bf", onAccent: "#04211e", soft: "#143a36" }
    : { ...t, bg: "#f3f7f6", card: "#ffffff", line: "#d9e4e2", accent: "#0f766e", onAccent: "#ffffff", soft: "#d5efeb" };
}

export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const c = useColors();
  return <View style={[{ backgroundColor: c.card, borderRadius: 20, padding: 16 }, style]}>{children}</View>;
}

export function Button({ label, onPress, kind = "soft", disabled }: {
  label: string; onPress: () => void; kind?: "solid" | "soft" | "danger"; disabled?: boolean;
}) {
  const c = useColors();
  const bg = kind === "solid" ? c.accent : kind === "soft" ? c.soft : "transparent";
  const fg = kind === "solid" ? c.onAccent : kind === "soft" ? c.accent : c.bad;
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button"
      style={({ pressed }) => ({
        backgroundColor: bg, borderRadius: 14, minHeight: 48, paddingHorizontal: 18,
        alignItems: "center", justifyContent: "center", opacity: disabled ? 0.4 : pressed ? 0.7 : 1,
      })}>
      <Text style={{ color: fg, fontSize: 16, fontWeight: "600" }}>{label}</Text>
    </Pressable>
  );
}

export function Bar({ value }: { value: number }) {
  const c = useColors();
  return (
    <View style={{ height: 10, borderRadius: 5, backgroundColor: c.line, overflow: "hidden" }}>
      <View style={{ height: 10, borderRadius: 5, width: `${Math.round(value * 100)}%`, backgroundColor: c.accent }} />
    </View>
  );
}
