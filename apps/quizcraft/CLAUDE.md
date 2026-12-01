# CLAUDE.md

Guidance for working in this repo with Claude Code. Read this before making changes.

## Where it lives now (1 Dec 2026)

QuizCraft moved from `C:\QuizApp\quizcraft\quizcraft` (no git) into the App Lab monorepo
at `~/applab/apps/quizcraft`. App Lab's rules apply (`~/applab/CLAUDE.md`): nothing is built
on the server. On a push to `main`, GitHub Actions runs the tests (including `core/*.test.ts`),
the typecheck, `npm run prepare-export` (regenerates `public/quizzes.json`) and the web
export; `deploy/deploy.sh` then copies the build to `/var/www/quizcraft`, which nginx serves at
**quiz.trade-bot.uk**. `images/` there is downloaded separately and never touched by a deploy.
The old Windows copy and `deploy/deploy.sh` (rsync from the PC) are retired. Upgraded to
Expo SDK 58. The `server/` generator isn't installed or deployed.

## What this is

A JetPunk-style quiz app. A quiz is **answers + a board**. The board's `type`
decides how answers are laid out on screen. The whole point of the design is
that **adding a new visual style for a quiz never touches the game logic** — you
add a renderer and register it.

## The one idea that matters

```
Quiz { board: { type }, answers: [{ id, display, accept, layout? }] }
                 │                                          │
                 ▼                                          ▼
   registry.ts picks a renderer            layout carries renderer-specific data
   (list / grid / image-grid / map)        (row+col, imageUrl, regionId, ...)
```

- **`core/`** is framework-agnostic and shared by the app AND the server. No
  React, no React Native, no Express imports may be added here.
- **Renderers are pure presentation.** They receive `{ quiz, foundIds, revealed }`
  (`src/renderers/types.ts`) and nothing else. They never run the timer, never
  match guesses. All of that is in `core/` + `useQuizGame`.
- **Matching is universal.** `core/answerMatching.ts` normalizes input
  (lowercase, strip accents, collapse punctuation) and checks aliases. It is the
  same for every board type — don't reimplement matching inside a renderer.

## Add a new quiz type (the recipe)

Say you want `svg-outline` so F1 tracks render as their actual circuit shapes.

1. **Declare the type** — add `'svg-outline'` to `BOARD_TYPES` in `core/quiz.ts`.
   Decide what per-answer `layout` it needs (e.g. `{ pathData: string }`) and,
   if useful, what board-level config it needs (add optional fields to
   `BoardConfigSchema`).
2. **Build the renderer** — `src/renderers/SvgOutlineRenderer.tsx`, a component
   taking `RendererProps`. Read `quiz.answers[].layout` for your fields. Use the
   `foundIds` set to decide what to reveal; respect `revealed` for end-of-round.
3. **Register it** — add `'svg-outline': SvgOutlineRenderer` to the map in
   `src/renderers/registry.ts`. The app now renders it automatically.
4. **(Optional) Teach the generator** — add a `case 'svg-outline'` to
   `boardGuidance()` in `server/src/prompts.ts` describing the required `layout`
   fields, and add it to the tool schema enum in `server/src/generate.ts`
   (already driven by `BOARD_TYPES`, so usually nothing to change there).

That's it. `QuizPlayer`, the timer, scoring, the input box, and matching all
keep working unchanged.

## Add a new sample quiz

Create `core/samples/<name>.ts` exporting a `Quiz`, then add it to
`SAMPLE_QUIZZES` in `core/samples/index.ts`. It appears on the home screen.

## File map

| Path | Responsibility |
|---|---|
| `core/quiz.ts` | Schema (types + zod). Source of truth. |
| `core/answerMatching.ts` | Normalize, build alias index, match a guess. |
| `core/gameState.ts` | Pure reducer: start/tick/guess/giveUp/reset. |
| `core/samples/*` | Built-in quizzes (one per board type). |
| `src/game/useQuizGame.ts` | Wraps reducer + owns the 1-second timer. |
| `src/renderers/registry.ts` | `board.type` → renderer. **Extension point.** |
| `src/renderers/*Renderer.tsx` | One per board type. Pure presentation. |
| `src/components/QuizPlayer.tsx` | The single play screen for every quiz. |
| `server/src/prompts.ts` | Per-board-type generation guidance. |
| `server/src/generate.ts` | Claude call (forced `emit_quiz` tool) + zod validation. |
| `server/src/index.ts` | `POST /api/quizzes/generate`. |

## Conventions

- TypeScript strict everywhere. Keep `core/` dependency-free (zod is the only allowed import).
- Renderers must handle three states per answer: unfound, found, and
  revealed-but-missed (end of round). See `ListRenderer` for the pattern.
- Derive cell/tile sizes from measured container width (`onLayout`) so layouts
  scale across devices — see `GridRenderer` and `ImageGridRenderer`.
- The generation server runs once per quiz. Persist results; never call Claude
  on quiz replay.

## Gotchas

- **`react-native-svg` is native** — install via `npx expo install react-native-svg`,
  not plain `npm install`, so it matches the Expo SDK. Used by `MapRenderer`.
- **The world map is placeholder geometry.** `core/samples/worldMapGeo.ts` has a
  few crude rectangles so the app runs without large assets. For a real map,
  drop in Natural Earth / world-atlas GeoJSON; each Feature needs an `id` that
  matches an answer's `layout.regionId`. The `MapRenderer` (d3-geo `fitSize`)
  handles any projection size automatically.
- **`core` is imported by relative path** from both app (`../../core/...`) and
  server (`../../core/...`). There is no shared package and no build step. If
  you reorganize folders, fix both sides.
- `App.tsx` uses `SafeAreaView` from `react-native`, which is deprecated. A nice
  early task: switch to `react-native-safe-area-context`.

## Suggested next tasks (roadmap)

1. **Wire the app to the server** — a "Create quiz" screen that POSTs an idea +
   board type to `/api/quizzes/generate` and plays the result. `EXPO_PUBLIC_API_URL`
   is already in `.env.example`.
2. **Persistence + library** — store generated quizzes (SQLite/expo-sqlite or a
   real backend DB) and a browse screen. Generation is one-time; plays are free.
3. **Real world map** — replace placeholder GeoJSON; add a "world-countries" quiz.
4. **Leaderboards / scoring history** — record completions per quiz.
5. **`svg-outline` renderer** — the F1-track-shapes example above.
6. ~~**Tests**~~ — done: `core/answerMatching.test.ts`, `core/gameState.test.ts`, `core/samples.test.ts`.
