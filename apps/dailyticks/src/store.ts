// One store for the app and the widget. On Android the tick-widget module owns the data, and
// single ticks are sent as single changes so the app never overwrites a tick from the widget.
import { NativeModule, requireOptionalNativeModule } from "expo";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import { loadJSON, localDayKey, saveJSON } from "@applab/core";
import { firstRun, Habit, setDone, State } from "./habits";

declare class TickWidgetModule extends NativeModule<{ onChange: () => void }> {
  getState(): string;
  setHabits(json: string): void;
  setDone(day: string, id: string, done: boolean): void;
  buzz(allDone: boolean): void;
  addWidget(): boolean;
}

const native = requireOptionalNativeModule<TickWidgetModule>("TickWidget");
const KEY = "dailyticks.v1";

/** Asks the launcher to place the widget; null where there is no widget (web, iOS). */
export const addWidget = native ? () => native.addWidget() : null;

/** Vibrates for a tick; stronger when the whole day is done. Does nothing on web. */
export const buzz = (allDone: boolean) => native?.buzz(allDone);

export function useStore() {
  const [today, setToday] = useState(() => localDayKey());
  const [state, setState] = useState<State | null>(null);
  const latest = useRef<State | null>(null);

  const show = useCallback((s: State) => {
    latest.current = s;
    setState(s);
  }, []);

  const reload = useCallback(() => {
    setToday(localDayKey());
    if (native) show(JSON.parse(native.getState()) as State);
  }, [show]);

  useEffect(() => {
    if (native) reload();
    else loadJSON<State>(KEY, firstRun(localDayKey())).then(show);
    const active = AppState.addEventListener("change", (a) => a === "active" && reload());
    const widget = native?.addListener("onChange", reload);
    const clock = setInterval(() => setToday(localDayKey()), 30_000);
    return () => {
      active.remove();
      widget?.remove();
      clearInterval(clock);
    };
  }, [reload, show]);

  const tick = useCallback((id: string, day: string, done: boolean) => {
    if (!latest.current) return;
    const next = setDone(latest.current, id, day, done);
    show(next);
    if (native) native.setDone(day, id, done);
    else saveJSON(KEY, next).catch(() => undefined);
  }, [show]);

  const saveHabits = useCallback((habits: Habit[]) => {
    if (!latest.current) return;
    const next = { ...latest.current, habits };
    show(next);
    if (native) native.setHabits(JSON.stringify(habits));
    else saveJSON(KEY, next).catch(() => undefined);
  }, [show]);

  return { today, state, tick, saveHabits };
}
