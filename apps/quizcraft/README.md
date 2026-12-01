# QuizCraft

A JetPunk-style "name them all" quiz app where the **board layout scales to the quiz**. The same engine drives a list of F1 circuits, the 118-cell periodic table, a grid of flags, and a fill-in-the-countries map — because the board is a pluggable renderer chosen by `board.type`, not hardcoded.

- **`app`** (Expo / React Native) — plays quizzes. Picks a renderer per quiz type.
- **`server`** (Express + Anthropic SDK) — turns a plain-English quiz idea into validated quiz JSON via Claude.
- **`core`** — framework-agnostic schema, answer-matching, and game state shared by both.

> New here? Read `CLAUDE.md` — it explains the architecture and the 3-step recipe for adding a new quiz type.

## Prerequisites

- Node.js **20.19.4+** (Expo SDK 56 requirement)
- For the app: the **Expo Go** app on your phone, or an iOS/Android simulator
- For the server: an **Anthropic API key** (https://console.anthropic.com)

## Run the app

```bash
npm install
# align native modules to the installed Expo SDK (important for react-native-svg)
npx expo install react-native-svg
npm start
```

Then scan the QR code with Expo Go, or press `i` / `a` for a simulator, or `w` for web. The home screen lists four built-in quizzes — one per board type — so you can see the dynamic rendering immediately.

## Run the generation server

```bash
cd server
npm install
cp .env.example .env        # then paste your ANTHROPIC_API_KEY
npm run dev
```

Generate a quiz:

```bash
curl -X POST http://localhost:8787/api/quizzes/generate \
  -H 'Content-Type: application/json' \
  -d '{ "idea": "Name every country in Africa", "boardType": "list" }'
```

```bash
# a grid quiz
curl -X POST http://localhost:8787/api/quizzes/generate \
  -H 'Content-Type: application/json' \
  -d '{ "idea": "Name all 118 chemical elements", "boardType": "grid" }'
```

The response is a `Quiz` object validated against the same schema the app uses (`core/quiz.ts`).

## Project layout

```
quizcraft/
├─ core/                 # shared, no RN/server deps
│  ├─ quiz.ts            # schema (types + zod) — source of truth
│  ├─ answerMatching.ts  # normalize + alias index + matchGuess
│  ├─ gameState.ts       # pure reducer (timer, score, status)
│  └─ samples/           # one sample quiz per board type
├─ src/
│  ├─ game/useQuizGame.ts    # RN hook = reducer + 1s timer
│  ├─ renderers/             # ONE component per board type
│  │  ├─ registry.ts         # board.type -> renderer  ← extension point
│  │  ├─ ListRenderer.tsx
│  │  ├─ GridRenderer.tsx
│  │  ├─ ImageGridRenderer.tsx
│  │  └─ MapRenderer.tsx
│  ├─ components/QuizPlayer.tsx  # one play screen for every quiz
│  └─ screens/HomeScreen.tsx
├─ App.tsx
└─ server/
   └─ src/
      ├─ index.ts        # POST /api/quizzes/generate
      ├─ prompts.ts      # per-board-type generation guidance
      └─ generate.ts     # Claude call (forced tool) + validation
```

## Notes

- `react-native-svg` is a native module — always install it with `npx expo install` so the version matches your SDK.
- The map renderer ships with a **tiny placeholder GeoJSON** (a few European rectangles) so it runs with no large assets. Swap in real Natural Earth / world-atlas data for production — see `core/samples/worldMapGeo.ts`.
- The server imports `core` directly via relative paths; there's no build step (it runs with `tsx`).
