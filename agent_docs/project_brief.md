# Project Brief

**Ink & Summit Methods · 辰圻在野 方法拓扑** — an interactive, bilingual (EN/中文) atlas of
qualitative research methods, presented as a serene day/night landscape map. Each method is a
node you can tap to read a summary, open the scholar's paper, and save to a personal collection.

## Goals (from PRD)
Make scholarly qualitative-research methods browsable and savable, with a distinctive
"ink on cream, mountain at dusk" aesthetic. First project of a solo founder ("vibe coding").

## P0 features (MVP — all implemented locally)
1. Interactive SVG landscape map with panning and method nodes (flower/tree/shrub/river glyphs).
2. Method detail modal with scholar, summary, and paper link.
3. Save-to-collection drawer + "discovered" counter.
4. Native share (Web Share API, clipboard fallback).
5. Bilingual EN/中文 toggle.
6. Day/night theme.

## Content
16 methods in `src/lib/methods.ts` (sensory ethnography, walking methods, photo-elicitation,
autoethnography, poetic inquiry, visual ethnography, diffraction, situated knowledges,
thick description, oral history, participatory action research, speculative methods,
multispecies ethnography, soundscape ethnography, archival methods, arts-based methods).
Each carries `titleEn/titleCn`, `summaryEn/summaryCn`, `scholar`, `paperUrl`, `topology`, and `x/y` coords.

## Status
Phase 2 (Execution) MVP is **complete and building**. Persistence is localStorage; Supabase is
deferred until the founder supplies a project URL + anon key. See CONTENT-REVIEW.md for
open content decisions.
