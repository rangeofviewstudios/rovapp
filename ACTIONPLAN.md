# CTRL-A App — Action Plan

*Derived from `CTRL-A-App-Architecture-2026-07-05.doc`. Grounded against the live website at `../rov-website-2`, which is the content source of truth. Last updated 2026-07-05.*

The architecture doc is the "why." This is the "in what order, and what does done look like." It reorders the doc into a build sequence a solo first-time app builder can actually walk, with a checklist per step and a clear stop line where each phase ends.

---

## 0. Three decisions to lock before any code

Write the answers down in this file. Changing them mid-build is what turns weeks into months.

1. **Is the volume the front door?** → **Recommended: YES.** Home screen is always the current volume's cover; Toolkits, Galley, You, and Vantage are rooms off that hallway. This decides the tab structure and what the app *is*. *(Decision: __________)*
2. **What is committed v1 of Vantage?** → **Recommended: the fallback** — one drifting-gradient world + one looping track + timer, upgraded world-by-world later. Not the full five-world cosmos in v1. *(Decision: __________)*
3. **Where does month 2's content come from?** → **Recommended for v1: another bundled file** (copy-paste from the website's `vol-NN.ts`). Move to hosted JSON only when editing app files monthly becomes a chore (Phase 5a). *(Decision: __________)*

### Build emphasis (the room order)

The volume/reader is the **front door** and still ships as v1 (it's the heartbeat that justifies the gate). But among the rooms off that hallway, the build emphasis and priority is deliberate and ordered:

1. **Toolkits — first.** The evergreen, most-used utility. Highest return, lowest risk, and its content already exists on the website. This is the emphasis of the whole middle of the build.
2. **Community-sourced Cookbook — second.** The "life around the work" room, powered by contributions (the rotating chef + "leave something in the fridge"). Built after Toolkits are solid.
3. **Focus room (Vantage) — third and last.** The hardest, most scope-hungry feature. It stays behind everything else so it can't sink the project.

Everything below is sequenced to honor this: Toolkits get their own phase before the Cookbook, and the focus room comes last.

> Note on naming: the doc calls the focus feature **Vantage** with a chakra "belt" (Root, Sacral, Heart, Third Eye, Crown). The website's ancestor is **The Fold** — a café with rooms (`window-seat`, `back-room`, `quiet-corner`, `veranda`, `golden-hour`). These are different concepts. Decide whether the app ports the Fold's café-rooms or builds the new chakra worlds. **Recommended: reuse the Fold's room structure and audio-layer model** (it already exists and works), rename to taste. Confirm before Phase 3.

---

## 1. The three layers (never let one reach into another)

Keep these in separate folders and separate mental buckets for the life of the project.

| Layer | What it is | v1 home | Later |
|---|---|---|---|
| **Content** | Volumes, toolkits, recipes, events — data, not code | Bundled `.ts` files mirroring the website | Hosted JSON → Supabase/Sanity |
| **Features** | Vantage, timer, audio, saved items — all on-device | AsyncStorage + Expo modules | Server sync (much later) |
| **Gate** | The "is subscribed?" bouncer | Mock flag in AsyncStorage | Supabase Auth + RevenueCat |

**The single guardrail that protects the whole architecture:** the rest of the app only ever asks *one* question — `isSubscribed?` — from *one* place. When real billing arrives in Phase 5, only that one spot changes.

---

## 2. Phase 0 — Walking skeleton *(target: one weekend)*

Goal: tap through the entire app on your real phone. Nothing is styled. Every screen exists as a labeled placeholder. The mock gate works end-to-end.

- [ ] `npx create-expo-app@latest` with the Expo Router template; open in Expo Go on the test phone over local wifi.
- [ ] Confirm the golden rule up front: **always `npx expo install <pkg>`, never `npm install`** — it picks Expo-Go-compatible versions and is your best defense against the "silent Expo Go ceiling" crash.
- [ ] Build the route tree with Expo Router (file-based):
  - `Launch` (splash) reads the stored `isSubscribed` flag →
  - Not flagged → **Gate**: Welcome/pitch screen → Mock login (accepts anything) → sets flag → Main
  - Flagged → **Main** tab bar with four tabs: **Volume · Toolkits · Galley · You**
  - **Vantage** as a full-screen modal that escapes the tab bar (launched from Volume home + You).
- [ ] Every screen from the doc's §4 tree exists as a placeholder with its name on it.
- [ ] Mock gate round-trips: sign in sets the flag, sign out clears it, relaunch respects it.
- [ ] Install `@react-native-async-storage/async-storage` for the flag.

**Stop line:** you can navigate to every screen and the gate gates. Ugly is fine.

---

## 3. Phase 1 — The reader = v1 *(target: 1–2 weeks)*

Goal: one volume, fully styled and readable. This is what actually ships as v1.

**Port the content layer first.** The website's `Volume` shape (`../rov-website-2/app/ctrla/_volumes/types.ts`) is your app's content contract — copy it nearly one-to-one.

Content porting map (website → app):

| Website source | App destination | Feeds |
|---|---|---|
| `app/ctrla/_volumes/types.ts` | `content/volume.types.ts` | The content contract |
| `app/ctrla/_volumes/vol-01.ts` | `content/vol-01.ts` | The whole reader |
| `app/ctrla/_volumes/index.ts` | `content/volumes.ts` | `currentVolume` selector |

- [ ] Copy `types.ts` verbatim; strip any web-only fields (`href`, DOM ratios) as you hit them.
- [ ] Copy `vol-01.ts`; repoint image paths to bundled assets (or the site's public URLs for now).
- [ ] Recreate the `currentVolume` / `getVolume(n)` registry pattern — publishing later = add `vol-NN.ts`, flip `currentVolume`.
- [ ] Build and style the reader screens off the `Volume` shape:
  - Volume home = cover + table of contents (`issueMeta`, `feature.coverShot`)
  - Deep feature (long-read) — renders the four fixed beats: `issueOpen` → `bts` → `turn` → `productionToolkit`, plus optional `twoCities` / `interview` / `sound` when present
  - Craft note / art form (`artForm`)
  - Music picks — "On Repeat" (`onRepeat.tracks`, each taps out to `url`)
  - Closing editorial note (`vueClose`)
- [ ] External links (music, etc.) open via `expo-linking` / `Linking.openURL`.

**Cut from v1 (do not build yet):** Vantage, saved items, archive, animation beyond basic stack transitions, events (or ship static). No backend.

**Stop line:** a stranger can read this month's volume start to finish and it feels like a publication.

---

## 4. Phase 2 — Toolkits *(emphasis #1 — target: 1–2 weeks)*

Goal: the primary utility room, fully built. This is the emphasis of the build — invest the most polish here. Highest use, lowest risk, and the content already exists on the website.

- [ ] Port `../rov-website-2/app/resources/toolkits/_content/` (`web-dev.ts`, `design.ts`, `types.ts`) into `content/toolkits/`; add the Music category. Toolkits are **evergreen libraries versioned by month, not owned by a volume** — keep them in their own folder, separate from `vol-NN.ts`.
- [ ] Screens: Toolkit hub (Music / Web Dev / Design cards) → Category list (e.g. Music's ~12 picks) → Pick detail (what it is, why we picked it, link out via `expo-linking`) → optional Guide screen per category ("Setting Up Your First Session").
- [ ] **Saved items store** — build it here since Toolkit picks are the first savable thing. A pointer `{type, id}` from device → AsyncStorage (pointers, never copies). Surfaces in the You tab.
- [ ] **You tab** — Saved items + Settings (audio on/off, account placeholder, sign out). Session history stays empty until the focus room ships.

**Stop line:** all three toolkit categories browse cleanly, links open, and saving a pick persists across relaunch.

---

## 5. Phase 3 — Community-sourced Cookbook (+ Events) *(emphasis #2 — target: 1–2 weeks)*

Goal: the "life around the work" room, built around **community contributions**. Second priority — built once Toolkits are solid. Cookbook and Events share the Galley tab.

- [ ] **Cookbook** from `Volume.galley` / `cookbook.recipes` (`GalleyRecipe`), filterable by `timeMins` / `costUsd` / `category` (`meal` / `snack` / `drink`). Recipe detail = big-type, one-handed steps.
- [ ] **Lean into the community/crowd-sourced nature** (it's what makes this room breathe, and the website already models it):
  - **Chef of the moment** — the rotating `Chef` slot (`name`, `city`, `bio`, `photo`), credited per recipe/volume. Surface it prominently, not as fine print.
  - **"Leave something in the fridge"** — the contribution CTA (`cookbook.submitUrl`, defaults to contact). In v1 this opens an external submission link; it's the seam where real community submissions plug in at Phase 4.
  - Show the `by` credit line ("by way of DreamAsia") on contributed dishes.
- [ ] **ATL Events** from `Volume.events` (`IssueEvent`). **Critical rule:** filter by `isoDate` at render time — hide anything past today, so bundled events age off correctly with no server. Event detail → external `url`.
- [ ] Recipes and events become savable through the Phase 2 store.

**Stop line:** the cookbook browses and filters, the chef + contribution CTA are visible, and past events are hidden automatically.

---

## 6. Phase 4 — Focus room (Vantage) + polish *(emphasis #3, built last — target: 2–4 weeks, honestly)*

Goal: the focus space, built **last, behind everything**, to the committed fallback first. Third priority for a reason — it's the hardest, most scope-hungry feature and where first-timers burn out. The fallback is the target, not a consolation prize.

**Ship the fallback version first, all the way through:**

- [ ] World select ("the belt" / rooms) → Session setup (duration, audio on/off) → Active session → Session complete (summary → save to history).
- [ ] Each world = a full-screen **Reanimated** gradient (`expo-linear-gradient` + 2–3 slowly drifting colored blobs per world's palette). No particles, no parallax, no Skia in v1.
- [ ] One looping ambient track per world via `expo-av` / `expo-audio` (in Expo Go). Treat audio as "plays while app is open." Fade between worlds.
- [ ] **Timer done right:** don't run a ticking background timer. Store "session ends at 11:47pm" and compute remaining time on wake. Use `expo-keep-awake` so the screen doesn't sleep mid-session.
- [ ] `expo-notifications` local notification ("session complete") so the phone alerts even if the app is closed. (Minor Android-in-Go limitations are acceptable.)
- [ ] Session records (`{world, durationMins, when}`) → AsyncStorage → feed the You tab's session history.
- [ ] `expo-haptics` soft buzz on world-switch — cheap magic.

**Then the polish pass** (the three brand animation moments, nothing else):

- [ ] Monthly cover reveal on Volume home.
- [ ] Reader screen-to-screen transition (cover expands into the feature).
- [ ] Haptics where they earn it.

**Animation discipline (non-negotiable):** animate only `transform` and `opacity`; never `width`/`margin`/layout. Pause every animation the instant its screen loses focus — worlds *must* stop rendering when Vantage closes. Reanimated is the only animation library in v1; Lottie only for a bespoke logo flourish.

**The performance test that actually matters:** run a full **25-minute** Vantage session on the real phone before calling any world done. Thermal throttling shows up at minute eight, not second thirty.

**Upgrade path:** once the fallback ships, upgrade worlds one at a time (particles, Lottie, and — only if you want the website's full canvas cosmos — Skia, which is the moment you graduate to a dev build).

**Stop line:** a full session runs cool for 25 minutes, saves to history, and notifies on completion.

---

## 7. Phase 5 — Leave the nest *(target: ~1 focused week for the transition itself)*

Do **not** leave Expo Go early "to be ready." Stay until a specific feature forces you off. Triggered by whichever comes first:

- **5a — Content fatigue.** Editing app files every month gets old by month three. → Move content to hosted JSON (a route on the existing Vercel site serving the same shape) → later a CMS (**Supabase or Sanity**; Supabase doubles as the auth layer, so one bill instead of two).
- **5b — Real subscribers.** → Supabase Auth (accounts) + RevenueCat (subscriptions; wraps both app stores, answers `isSubscribed?` with one check) + an **EAS development build** (billing native modules can't run in Expo Go). Expect an Apple developer account, Play Store account, EAS setup, and a first-time install-on-device workflow.

**Never roll your own billing verification.** Swap only the code that *sets* the `isSubscribed` flag — the gate plumbing built in Phase 0 stays exactly as-is.

---

## 8. Expo Go compatibility cheat sheet

**Ships inside Expo Go (safe for v1):** Expo Router, Reanimated, `lottie-react-native`, `expo-av` / `expo-audio`, `expo-haptics`, `expo-keep-awake`, `expo-notifications`, `expo-linear-gradient`, `expo-linking`, AsyncStorage.

**Needs a development build (Phase 5 territory):** RevenueCat / `react-native-iap` (billing), newest React Native Skia, any shader/GPU work, rock-solid backgrounded audio.

**Before adding any package:** confirm it's in the Expo SDK or documented Expo-Go-compatible, and install with `npx expo install`.

---

## 9. The five risks — and the guardrail baked into this plan for each

1. **Vantage scope-sucks the project** → it's built last (Phase 4), the fallback is the committed target, and Toolkits + Cookbook ship first.
2. **Untestable billing distorts the architecture** → one `isSubscribed?` question, one place, mocked from Phase 0.
3. **Monthly content becomes a chore** → app content files mirror the website's `vol-NN.ts` exactly, so a new volume is a copy-paste; fatigue is the Phase 5a trigger.
4. **Animation that lies in a 10-second test** → 25-minute on-device test per world; pause all off-screen animation.
5. **Silent Expo Go ceiling** → check every package's compatibility first; always `npx expo install`.

---

## Suggested first session (do this next)

1. Answer the three decisions in §0 and write them in.
2. Confirm Vantage = Fold rooms vs. new chakra worlds.
3. `npx create-expo-app` + Expo Router template, run in Expo Go on the phone.
4. Stand up the route skeleton (§2) with the mock gate working end-to-end.

That's Phase 0. Everything after is filling rooms that already exist.
