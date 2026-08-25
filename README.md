# Mobile-repo — Focus Tasks

A small, real **React Native (Expo + TypeScript)** mobile app used to exercise the
Cloud Agent development environment end to end. It's a "Focus Tasks" list where you
can add tasks, mark them complete, filter (All / Active / Done), and clear completed
items. Because it's built with Expo, the same code runs on iOS, Android, and the web.

## Requirements

- Node.js 20+ (the environment is validated on Node 22)
- npm (bundled with Node)

## Getting started

```bash
npm install
```

## Development

| Command | Description |
| --- | --- |
| `npm run web` | Start the Expo dev server for the web target |
| `npm start` | Start the Expo dev server (choose a platform interactively) |
| `npm run android` | Launch on an Android emulator/device |
| `npm run ios` | Launch on an iOS simulator (macOS only) |
| `npm run lint` | Lint with `eslint-config-expo` |
| `npm run typecheck` | Type-check with the TypeScript compiler |
| `npm test` | Run the Jest test suite (`jest-expo` preset) |
| `npm run export:web` | Produce a static web build in `dist/` |

## Project structure

```
App.tsx                 App shell: header, list, and wiring
index.ts                Expo entry point
src/
  types.ts              Task/TaskFilter types
  taskUtils.ts          Pure task-list logic (add/toggle/delete/filter)
  theme.ts              Colors, spacing, and radii
  components/           Presentational components (AddTaskBar, TaskRow, FilterBar)
__tests__/              Unit tests (logic) and component tests (UI)
```

## Cloud Agent environment

The Cloud Agent environment is defined in [`.cursor/environment.json`](.cursor/environment.json):

- **install**: `npm ci` (falls back to `npm install` when no lockfile is present)
- **terminals**: runs `npm run web` so the Expo web dev server is available on port 8081
