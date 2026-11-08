# Testing

No test runner is configured yet (the MVP was built without one). Verification is manual + static.

## What to run
```bash
npm run lint      # ESLint (next lint is removed in Next 16; build does NOT lint)
npm run build     # TypeScript + Turbopack production build
npm run dev       # http://localhost:3000
```

## Manual smoke checklist
- Map pans on drag (clamped to ±150/±120) and doesn't scroll the page; a tap (not a drag) opens the modal.
- Tapping a node increments the "Discovered" counter in the header and persists across reload.
- Modal: Escape / backdrop click / close button all close it; scholar, summary, and paper link render.
- Save: first save prompts for email (shown only if none stored); saved node shows a gold dot.
- Collection drawer lists saved methods, opens them, and "Clear all" empties it.
- Share: on supported browsers opens the native share sheet; otherwise copies the link.
- Language toggle switches EN↔中文 everywhere and persists.
- Day/night: before 06:00 and after 18:00 the `.night` theme renders (moon + stars).

## Adding a test runner later
Recommend Vitest + React Testing Library + Playwright for E2E. When Supabase lands, add a
separate integration suite against the `methods`/`users_collections` schema.
