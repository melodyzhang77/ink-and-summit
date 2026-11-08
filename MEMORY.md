# Memory

Cross-session facts for agents working on this repo. One line per entry; details live in the linked files.

- **Local-first decision** — the founder chose "build local-first, wire Supabase later." All persistence is `localStorage` via `src/lib/storage.ts`; no DB/auth yet. See [agent_docs/tech_stack.md](agent_docs/tech_stack.md).
- **Provisional content** — the 16 methods' `paperUrl` values are placeholder starting-points, and the cream brand color `#EFDD7` was normalized to `#F2ECD9`. Both need founder review. See [CONTENT-REVIEW.md](CONTENT-REVIEW.md).
- **Next.js 16 gotchas** — Turbopack default, no `next lint`, Tailwind v4 CSS config, async request APIs, `react-hooks/set-state-in-effect` enforced. See [AGENTS.md](AGENTS.md).
