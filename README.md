# Pota Óir

**Pota Óir** (Irish for "pot of gold") is a small, local-first app for craft beer fans. It has a dark
St Patrick's Day look: shamrock green, hoarded gold, and something greedy counting
coins in the corner.

v1 has three screens:

1. **Brews** – log or edit a brew or batch: name, style, ABV, brew date and notes.
2. **Brew detail** – record tastings from roster members, with a 1–5 rating and notes.
3. **Roster** – the club's members, kept on this device only.

An 18+ notice appears on first launch, and the answer is stored locally.

## Data

Everything stays on the device. There is no backend, sign-in or sync.

- iOS and Android use SQLite through `expo-sqlite` (`src/data/sqliteStore.ts`).
- Web uses a `localStorage` fallback with the same `ClubStore` interface
  (`src/data/openStore.web.ts`). Browser SQLite needs cross-origin isolation headers
  that a plain static host does not send.

## Live demo

Proof of concept on GitHub Pages: https://devilears.github.io/craft-beer-club/
(deployed by `.github/workflows/pages.yml` on every push to `main`). Data stays in your browser.

## Stack

Expo, React Native, react-native-web and TypeScript. Design tokens and the app's
copy live in `src/theme.ts`.

## Requirements

Node 24 (see `.nvmrc`).

## Setup

```bash
npm ci
npm run web         # dev server in the browser
npm run typecheck
npm test            # vitest + Testing Library, screens rendered via react-native-web
npm run build       # static web export to dist/
```

## CI

Pushes to `main` and pull requests run:

- `audit` – `npm audit --audit-level=high`, devDependencies included
- `ci` – typecheck, tests and the web export
- `gitleaks` – secret scan

High or critical advisories fail the build. Do not use `npm audit fix --force`.
Upgrade the offending package on its own branch and review the breaking changes.

## Theme note

The gold-hoarding cellar-dweller mood and all text are original. The app does not use characters,
titles, quotes or art from any film.

## Licence

MIT, copyright De Villiers Neethling.
