# Anushilon — Shared Task Queue

Coordinated by Rumi (Muse, remote/GitHub), Codex (VS Code, local) and Rif (owner).
Full context and session log: `docs/claude-handoff.md`.

## Rules

- Statuses: `TODO` → `DOING` → `DONE`, or `BLOCKED` (say why).
- Claim a task before starting: set it to `DOING` with your agent name and the date.
- One writer per file at a time. Never edit a file the other agent is working on.
- Codex never commits or pushes. Rumi pushes via GitHub only after checking the current HEAD. Rif approves anything credentials-bound or destructive.
- When a task finishes, mark it `DONE` here AND append a session entry to `docs/claude-handoff.md`.

## Open tasks

- [ ] **T1 — [Rif] Pull the final build locally.** In `E:\PROJECT 2 DEMY` run `git pull` so the local folder matches origin (final build commit `c04fde4f`). Must happen before Codex edits anything. Status: TODO
- [ ] **T2 — [Rif] Load the v2 database.** In the Supabase SQL Editor: run `seed.sql`, then `select count(*) from public.questions;` (expect 452). Then run `seed-sondhi.sql` and count again (expect 485). Send Rumi the count screenshots. Files are in Rumi's workspace (`dynamic-v2/seed.sql`, `question-imports/sondhi/seed-sondhi.sql`) and were given to Rif in chat. Status: TODO
- [ ] **T3 — [Rif] Google Drive link for the Bangla Grammar PDF.** Replaces the "PDF নোটস — coming soon" button in `bank.html` (TODO marker in the code). Give the link to either agent. Status: TODO
- [ ] **T4 — [Rif] 360px phone check.** Open https://code-rif.github.io/RIfads-Demy/ on a phone (or narrow browser window), visit all 4 pages, note anything overflowing or broken. Status: TODO
- [ ] **T5 — [Rif] Optional cleanup: delete old repo `Code-Rif/Rifs-Demy`** (GitHub → repo Settings → Danger Zone → Delete). Only Rif can do this. Status: TODO
- [ ] **T6 — [Codex] First session: inspect and verify only.** `git pull`, read `docs/claude-handoff.md` and this file, inspect the working tree, verify Rumi's 2026-12-03 claims against the actual files (final-build changes present, counts 354/98, no `file:///` or `alert(` in active code). Append your findings as a session entry in the handoff. **No code changes in this session.** Status: TODO
- [ ] **T7 — [Rumi] Wire v2 app to Supabase.** After T2 is verified: in repo `Code-Rif/Anushilan`, connect the quiz, Mistake Notebook and dashboard to the database (questions from `questions` table, attempts/mistakes/progress per user). Blocked by: T2. Status: TODO
- [ ] **T8 — [Either agent, needs Rif approval] Demo-password notice.** Add a visible "demo only — do not use a real password" note to the v1 signup/login modal UI. Small, isolated change. Status: TODO
- [ ] **T9 — [Rif] Verify 3 flagged Sondhi answers:** দ্বৈপায়ন → দ্বীপ + অয়ন; অপরাপর → অপর + অপর; আন্না → আয় + না. Confirm or correct; either agent will update the seed file. Status: TODO

## Done

- [x] **D1 — [Rumi] Audit, P0 fixes and final build** (2026-12-03, commit `c04fde4f`): fake dashboard data removed, skipped-question tracking, source filter fixed, real-count timer, dummy question removed, difficulty badge removed, alerts removed, crash fix, README added.
- [x] **D2 — [Rumi + Rif] Repo and deployment** (2026-12-03): `Code-Rif/RIfads-Demy` created, full project pushed, GitHub Pages enabled — site live at https://code-rif.github.io/RIfads-Demy/
- [x] **D3 — [Rumi] v2 database artifacts** (2026-12-03): `SCHEMA.sql`, `seed.sql` (452 questions, verified), `seed-sondhi.sql` (33 questions, verified).
- [x] **D4 — [Rif] Supabase project + schema** (2026-12-03): project "Anushilon" created; `SCHEMA.sql` applied successfully ("Success. No rows returned").
