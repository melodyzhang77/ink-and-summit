# Tech Stack

## Core
- **Next.js 16.3.4** (App Router) — Turbopack is the default bundler. Scripts are plain `dev`/`build`/`start`.
- **React 19.2.8** — client components marked `"use client"`.
- **TypeScript** — strict.
- **Tailwind CSS v4** — **CSS-first config** in `src/app/globals.css` (`@theme`, `@theme inline`). There is NO `tailwind.config.ts`.
- **ESLint** (flat config) — `npm run lint` calls `eslint` directly. `next lint` is removed; `next build` does not lint.

## Fonts
- `next/font/google` loads Inter (sans) + Fraunces (serif) as CSS vars `--font-inter`/`--font-fraunces`.
- Chinese text uses the OS CJK stack (PingFang SC etc.) — no CJK webfont download (performance).

## Persistence (IMPORTANT)
- **Local-first.** `src/lib/storage.ts` is the single seam. Keys: `ink-summit:saved`,
  `ink-summit:discovered`, `ink-summit:email` (JSON arrays/values), `ink-summit:lang` (raw `"en"|"cn"`).
- Reads in components go through `useLocalStorage(key, fallback)` in `src/hooks/useLocalStorage.ts`,
  built on `useSyncExternalStore` (server snapshot avoids hydration mismatch; writes dispatch a
  `ink-summit:storage-change` event + the browser `storage` event for cross-tab sync).
- **Future Supabase:** swap `storage.*` methods and `useLocalStorage` for server queries.
  Planned schema (from tdd.md/prd.md):
  - `methods`: `id, title_en, title_cn, summary_en, summary_cn, lead_scholar, paper_url, ui_topology, x_coord, y_coord`
  - `users_collections`: `id, email, saved_method_ids, created_at`

## Design system
- Tokens in `globals.css`: brand `ink #1b360e`, `ink-deep #0f2207`, `cream #f2ecd9`, `night #0a1405`,
  `moss #3e5d2f`, `sage #7a9663`, `fern #2c4a1c`, `gold #d8a83c`.
- Semantic tokens (`fg`, `fg-muted`, `card`, `card-2`, `line`, `sky-top`, `sky-bottom`, `ground-*`,
  `water`, `celestial`, `halo`, `shadow`) live in `:root` (day) and `.night` (night). `@theme inline`
  maps them to `--color-*` utilities so they respond to the runtime `.night` class.
- `useDayNight()` in `src/hooks/useDayNight.ts` toggles `.night` on `<html>` (night = 18:00–06:00).

## PWA
- `src/app/manifest.ts` (MetadataRoute.Manifest) + `src/app/icon.svg`. No `public/manifest.json`.

## Next.js 16 gotchas (read before coding)
- Async request APIs: `params`, `searchParams`, `cookies`, `headers` are **Promises** — `await` them.
- `react-hooks/set-state-in-effect` is enforced: never call `setState` synchronously in `useEffect`.
- SVG transform-origin fix uses `transform-box: fill-box`; text over landscape uses `paintOrder: stroke`.
