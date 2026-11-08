# Review Checklist

The reviewer agent verifies each P0 feature before it is considered done. Check off a row only
after it has been implemented AND the lint/build/dev checks in `agent_docs/testing.md` pass.

| # | Feature | Status | Notes |
|---|---------|--------|-------|
| 1 | Interactive landscape map + method nodes (pan, glyphs, day/night) | ✅ done | `MapScene.tsx`, pointer-event drag, clamped pan |
| 2 | Method detail modal (scholar, summary, paper link) | ✅ done | `MethodModal.tsx`, a11y (Escape/backdrop/focus) |
| 3 | Save-to-collection drawer + discovery counter | ✅ done | `CollectionDrawer.tsx`, localStorage via `useLocalStorage` |
| 4 | Native share (Web Share + clipboard fallback) | ✅ done | `ShareButton.tsx` |
| 5 | Bilingual EN/中文 toggle | ✅ done | `LanguageContext.tsx` + `LanguageToggle.tsx` |
| 6 | Day/night theme | ✅ done | `useDayNight.ts`, `.night` tokens in `globals.css` |

## Before founder sign-off
- [ ] **Content review** — see `CONTENT-REVIEW.md` (provisional `paperUrl` links, cream hex normalization).
- [ ] **Supabase wiring** — deferred until URL + anon key are provided.
