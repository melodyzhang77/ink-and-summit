<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Ink & Summit Methods · 辰圻在野 方法拓扑 — Agent Guide

First read [agent_docs/project_brief.md](agent_docs/project_brief.md) for what this app is,
then [agent_docs/tech_stack.md](agent_docs/tech_stack.md) for the stack and its gotchas.
Work on one feature at a time; when a feature is "done", complete the matching row in
[REVIEW-CHECKLIST.md](REVIEW-CHECKLIST.md) so the reviewer agent can verify it.

## Non-negotiable project rules

- **Local-first, Supabase later.** Everything persists to `window.localStorage` through
  `src/lib/storage.ts`. Do NOT add a database, auth, or remote calls yet. When Supabase is
  wired in, `src/lib/storage.ts` is the only seam to swap (see tech_stack.md).
- **Bilingual always.** Every user-facing string must have an EN and CN variant in
  `src/lib/i18n.ts` (`ui`). Never hardcode a literal in a component.
- **Design tokens only.** Colors, spacing, fonts come from CSS vars / `@theme` in
  `src/app/globals.css`. Use utilities like `text-fg`, `bg-card`, `border-line` — never raw hex.
- **Do not touch `src/lib/methods.ts` content** (titles/summaries/scholars/coords) without a
  pass through [CONTENT-REVIEW.md](CONTENT-REVIEW.md) first — its paper URLs are provisional.

## Working notes that will bite you

- Turbopack is the default; `package.json` scripts are plain `dev`/`build` (no `--turbopack`).
- `next lint` is removed — run `npm run lint` (which calls `eslint` directly). `next build`
  does NOT lint, so lint before you build.
- Tailwind v4 has no `tailwind.config.ts`; config lives in `globals.css` under `@theme`.
- React 19.2's `react-hooks` lint forbids `setState` directly inside `useEffect`. For
  localStorage-backed state use `useSyncExternalStore` (see `src/hooks/useLocalStorage.ts`).
- Async request APIs: `params`/`searchParams`/`cookies`/`headers` are Promises in Next 16.
- PWA is `src/app/manifest.ts` + `src/app/icon.svg` — no `public/manifest.json`.
