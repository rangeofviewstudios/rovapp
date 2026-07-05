# CTRL-A App

Mobile app version of CTRL-A. React Native via Expo (SDK 57), Expo Router, runs in Expo Go. See `ACTIONPLAN.md` for the phased build plan and `CTRL-A-App-Architecture-2026-07-05.doc` for the architecture. Content source of truth is the Next.js site at `../rov-website-2`.

## Run it (Expo Go, on-device over local wifi)

```
npm install          # first time
npx expo start       # scan the QR in Expo Go on the test phone
```

Always add packages with `npx expo install <pkg>` (never `npm install`) so versions stay Expo-Go-compatible.

## Structure (Phase 0 — walking skeleton, done)

- `src/app/` — Expo Router file-based routes.
  - `index.tsx` — launch: reads the subscribed flag, redirects to gate or `/volume`.
  - `(gate)/` — welcome pitch + mock login.
  - `(tabs)/` — the four rooms: `volume` (front door) · `toolkits` · `galley` · `you`.
  - `vantage/` — the focus space, a full-screen modal outside the tab bar.
- `src/lib/auth.tsx` — the mock gate. The whole app asks one question, `isSubscribed`; only `signIn` changes when real billing lands (Phase 5).
- `src/components/kit.tsx` — `Placeholder` + `NavButton`, the skeleton building blocks.

Every screen is currently a labeled placeholder. Phases 1–4 fill them in the emphasis order: reader (v1) → Toolkits → community Cookbook → Vantage.
