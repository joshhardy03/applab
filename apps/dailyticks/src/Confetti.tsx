import React, { useEffect, useState } from "react";
import { AccessibilityInfo, Animated, Easing, Platform, useWindowDimensions, View } from "react-native";

const COLOURS = ["#2dd4bf", "#f59e0b", "#f472b6", "#60a5fa", "#a3e635"];
const PIECES = 48;

/** One fall of confetti over the whole screen. Give it a new `key` for each burst. */
export function Confetti() {
  const { width, height } = useWindowDimensions();
  const [fall] = useState(() => new Animated.Value(0));
  const [show, setShow] = useState(false);
  const [pieces] = useState(() => Array.from({ length: PIECES }, (_, i) => ({
    x: Math.random(),
    drift: (Math.random() - 0.5) * 140,
    delay: Math.random() * 0.3,
    turns: 1 + Math.random() * 3,
    size: 7 + Math.random() * 7,
    colour: COLOURS[i % COLOURS.length],
  })));

  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().catch(() => false).then((reduced) => {
      if (!live || reduced) return;
      setShow(true);
      Animated.timing(fall, {
        toValue: 1, duration: 2200, easing: Easing.linear, useNativeDriver: Platform.OS !== "web",
      }).start(() => live && setShow(false));
    });
    return () => {
      live = false;
      fall.stopAnimation();
    };
  }, [fall]);

  if (!show) return null;
  return (
    <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden", pointerEvents: "none" }}>
      {pieces.map((p, i) => {
        const range = { inputRange: [p.delay, 1], extrapolate: "clamp" as const };
        return (
          <Animated.View key={i} style={{
            position: "absolute", top: -20, left: p.x * width, width: p.size, height: p.size * 1.6,
            borderRadius: 2, backgroundColor: p.colour,
            transform: [
              { translateY: fall.interpolate({ ...range, outputRange: [0, height + 40] }) },
              { translateX: fall.interpolate({ ...range, outputRange: [0, p.drift] }) },
              { rotate: fall.interpolate({ ...range, outputRange: ["0deg", `${Math.round(p.turns * 360)}deg`] }) },
            ],
          }} />
        );
      })}
    </View>
  );
}
