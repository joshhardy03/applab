// Pure habit logic: schedules, streaks and rates. Days are "YYYY-MM-DD" keys.
import { addDays, daysBetween } from "@applab/core/dates";

/** days: weekdays the habit counts on, 0 = Sunday. */
export type Habit = { id: string; name: string; emoji: string; days: number[]; created: string };
export type State = { habits: Habit[]; done: Record<string, string[]> };

export const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];

/** Keep in step with the first-run list in TickStore.kt. */
export function firstRun(today: string): State {
  const habit = (id: string, emoji: string, name: string): Habit =>
    ({ id, emoji, name, days: EVERY_DAY, created: today });
  return {
    habits: [habit("workout", "💪", "Work out"), habit("learn", "📚", "Learn"), habit("eatclean", "🥗", "Eat clean")],
    done: {},
  };
}

export function weekday(day: string): number {
  return new Date(`${day}T00:00:00Z`).getUTCDay();
}

export function isDue(h: Habit, day: string): boolean {
  return day >= h.created && h.days.includes(weekday(day));
}

export function isDone(s: State, id: string, day: string): boolean {
  return s.done[day]?.includes(id) ?? false;
}

export function setDone(s: State, id: string, day: string, done: boolean): State {
  const rest = (s.done[day] ?? []).filter((x) => x !== id);
  return { ...s, done: { ...s.done, [day]: done ? [...rest, id] : rest } };
}

export function dayProgress(s: State, day: string): { done: number; total: number } {
  const due = s.habits.filter((h) => isDue(h, day));
  return { done: due.filter((h) => isDone(s, h.id, day)).length, total: due.length };
}

/** Current and best run of due days ticked. Today only counts once it is ticked. */
export function streaks(s: State, h: Habit, today: string): { current: number; best: number } {
  let run = 0;
  let best = 0;
  const span = daysBetween(h.created, today);
  for (let i = 0; i <= span; i++) {
    const day = addDays(h.created, i);
    if (!isDue(h, day)) continue;
    if (isDone(s, h.id, day)) best = Math.max(best, ++run);
    else if (day !== today) run = 0;
  }
  return { current: run, best };
}

/** Share of due days ticked over the last n days (0..1), or null if none were due. */
export function rate(s: State, h: Habit, today: string, n = 30): number | null {
  let due = 0;
  let done = 0;
  for (let i = 0; i < n; i++) {
    const day = addDays(today, -i);
    if (!isDue(h, day)) continue;
    const ticked = isDone(s, h.id, day);
    if (day === today && !ticked) continue; // the day isn't over
    due++;
    if (ticked) done++;
  }
  return due === 0 ? null : done / due;
}

export function move(habits: Habit[], id: string, by: -1 | 1): Habit[] {
  const from = habits.findIndex((h) => h.id === id);
  const to = from + by;
  if (from < 0 || to < 0 || to >= habits.length) return habits;
  const next = [...habits];
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}
