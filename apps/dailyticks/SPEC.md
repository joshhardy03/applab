# Daily Ticks

A daily checklist (work out, learn, eat clean...) that is quickest to use from the home screen.

- **Widget:** today's habits as real checkboxes; a tap ticks or unticks without opening the app.
  Resizable, and adds columns as it gets wider (Z Fold cover and inner screens). Resets at midnight.
- **Feedback:** a light buzz and a pop for each tick; a stronger buzz, confetti (app) and a solid
  "All done" header (widget) when the day is finished.
- **Today:** the same list, plus the last 7 days so a missed tick can be fixed.
- **Progress:** 12-week heatmap, and streak, best streak and 30-day rate per habit.
- **Habits:** name, emoji and which weekdays count. Days off never break a streak.
- On wide screens (inner display) Today and Progress sit side by side.

## Data

All on the device, no account, no ads. On Android `modules/tick-widget` (Kotlin) owns the data in
SharedPreferences, so the widget works without starting JavaScript; the app reads and writes
through the module. On web the same JSON sits in AsyncStorage.

    { habits: [{ id, name, emoji, days: [0..6, 0 = Sunday], created: "YYYY-MM-DD" }],
      done: { "YYYY-MM-DD": [habitId] } }

The interactive widget needs Android 12 or later. There is no iOS widget yet.
