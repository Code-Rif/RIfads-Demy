# Anushilon — Shared Agent Handoff

> **This file is the coordination point between two AI agents working on Anushilon:**
> - **Rumi (Muse)** — remote agent. Works through GitHub (repo `Code-Rif/RIfads-Demy`), pushes commits, manages deployment, database seeds and question imports.
> - **Codex (VS Code agent)** — local agent. Works in Rif's local folder `E:\PROJECT 2 DEMY`. **Codex never commits or pushes** (Rif's rule). It leaves changes in the working tree for review.
> - **Rif** — owner. Approves commits, runs anything credentials-bound (Supabase dashboard, GitHub settings), and is the bridge between the agents.
>
> **The loop for every session (both agents):**
> 1. `git pull` first — never edit on a stale tree.
> 2. Read this file's latest session log (below) and `docs/muse-tasks.md` before touching code.
> 3. One writer at a time: if the latest log entry says a file is in progress by the other agent, do not edit that file.
> 4. Verify, don't trust: inspect the actual files before accepting any claim in this log (including Rumi's).
> 5. End of session: append a log entry (newest on top) and update task statuses in `docs/muse-tasks.md`. Append only — never rewrite or delete earlier entries.
>
> **Log entry format:** `## YYYY-MM-DD — <Agent> — <short title>` then: What changed / Files modified / Tests performed / Remaining issues / Next step.

---

## 2026-12-03 — Rumi — Final build shipped, site live, v2 database started

**What changed**
- Final v1 build pushed to GitHub (commit `c04fde4f`, on top of Rif's `c41932e`): difficulty badge removed (labels were invented by position), all `alert()` calls removed (analysis renders in-dashboard, login errors inline in the modal), mid-quiz crash on a wrong answer fixed, README.md added.
- This resolves the product-integrity queue listed in the 2026-12-02 handoff below (its section 8): fake dashboard estimates (A2) removed earlier in the P0 build; skipped questions now tracked as Skipped in the Mistake Notebook (A3); Coaching/AI source filter fixed for all 354 questions (A4); timer uses the real question count (A5); dummy fallback question removed (A6); crash-safe localStorage reads (B3); dead IT catalog export and empty folders removed (C1); homepage stat corrected 28 → 25 (C6).
- The `file:///E:/...` PDF button (A1) is now an honest "PDF নোটস — coming soon" button with a TODO where Rif's Google Drive link goes. It is NOT fully closed until Rif provides the link (task T3).
- Site is LIVE via GitHub Pages from `main` / root: https://code-rif.github.io/RIfads-Demy/ — homepage, bcs, bank, bank-mcqs, CSS, JS and images all verified HTTP 200 by Rumi on 2026-12-03.
- v2 (dynamic) started: Supabase project "Anushilon" created by Rif; `SCHEMA.sql` (profiles, topics, questions, quiz_attempts, attempt_answers, mistakes, lesson_progress + RLS) applied successfully by Rif in the SQL Editor (screenshot-verified). Seed files prepared by Rumi: `seed.sql` = 452 questions (354 Bank + 98 library), `seed-sondhi.sql` = 33 সন্ধি questions imported from Rif's P2A Lecture 6 PDFs (5 real BCS exam questions + 28 converted from Part 2 worked examples). Seeds are NOT yet run — see tasks T2.
- v2 app repo is the separate `Code-Rif/Anushilan` (Next.js 16 + Supabase; auth already works; dashboard has empty states the DB will fill). v1 in this repo stays the live deadline version.

**Files modified (final build commit c04fde4f)**
- `bank.html`, `index.html`, `README.md` (new), `assets/js/auth.js`, `assets/js/data/questionBank.js`, `assets/js/lessons.js`, `assets/js/mcq/mcq-core.js`, `assets/js/pages/bank.js`, `assets/js/progress.js`, `assets/css/components.css`, `assets/css/pages/bank.css`, `assets/css/pages/index.css`

**Tests performed**
- All 14 JS files pass syntax check; all 4 pages serve HTTP 200 locally and on the live Pages URL; question counts unchanged (354 Bank / 98 library); zero `file:///` links and zero `alert(` remain in the active code.

**Remaining issues**
- Rif's local folder may be BEHIND origin by the final-build commit — `git pull` before any local editing (task T1).
- Plain-text demo passwords remain (documented demo limitation in README); a visible demo-only UI notice is task T8, needs Rif's approval.
- 360px phone check of the live site still to be done by Rif (T4).
- Sondhi answers flagged for Rif's verification: দ্বৈপায়ন, অপরাপর, আন্না (T9).

**Next step**
- Codex first session = task T6 (pull, read, verify, log — no code changes).

---

# Previous handoff (2026-12-02, historical — its section 8 queue is resolved above)

# Anushilon Project Handoff for Claude

Updated: 2026-12-02 (Asia/Dhaka)

## 1. What this project is

This repository contains a browser based educational practice site called **Anushilon** (অনুশীলন). It is a static HTML, CSS, and JavaScript project. There is no backend, build system, package manager, framework, or server side authentication.

The active product has three public pages:

- `index.html` — Anushilon homepage and demo login/signup modals.
- `bcs.html` — BCS learning page.
- `bank.html` — Bank preparation page with lessons, progress, quiz, notebook, analytics, tabs, and theme behavior.
- `bank-mcqs.html` — MCQ library page for video question collections.

The old IT page is intentionally archived at `archive/it.html`. It is not part of the active product and must not be extracted back into the active site during future cleanup.

## 2. Current Git state

The tracked working tree was clean when this handoff was updated. An unrelated untracked utility, `Make-Code-Only-Zip.ps1`, was preserved and excluded from project commits.

Current HEAD:

```text
Prompt 3: verify cleanup and professionalize interface (current HEAD)
```

Important history, oldest to newest:

```text
3ca834d Prompt 1-2: fix assets, ids, BCS head, wire MCQ features
ac0d9f3 Docs: baseline and audit
d2be105 Prompt 2b: archive IT and align active site claims
6e0175d Prompt 3: move CSS and JS under assets
2bab98e Prompt 3A: extract MCQ library assets
8d9faef Prompt 3A: extract BCS page script
fcc4974 Prompt 3A: extract homepage assets
ff564e8 Prompt 3A: relocate Bank page entry point
dcefd80 Prompt 3B: replace inline handlers and styles
38adcd2 Prompt 3C: consolidate shared scripts and styles
4127afd Design: restore local hero and course imagery
93a0fba Docs: add Claude project handoff
Prompt 3: verify cleanup and professionalize interface (current HEAD)
```

The tag `before-prompt-3` points to the Prompt 2b completion commit `d2be105`.

## 3. Prompt progress

### Prompt 0: baseline and safety checks — complete with limits

The original project was inventoried before edits. Baseline documentation is in `docs/baseline.md`, with supporting reports in `docs/`.

Known baseline limits:

- Static source checks and local HTTP checks were performed.
- JavaScript syntax checks passed for the inventoried scripts.
- Full browser interaction and zero-console-error proof were not complete at baseline.
- The baseline recorded 354 Bank questions and 98 MCQ library records.

### Prompts 1 and 2 — implemented and committed

Completed work included:

- Fixed duplicate IDs while preserving progress-related behavior.
- Fixed asset paths and page references.
- Added the complete BCS document head and Bangla language metadata.
- Wired MCQ-related features that were part of the approved scope.
- Preserved the local demo authentication flow.
- Added the Anushilon visual identity and shared premium styling.

Commit: `3ca834d`.

### Prompt 2b — implemented and committed

Completed work included:

- Moved `it.html` to `archive/it.html`.
- Moved its page-only stylesheet to `archive/style.css`.
- Removed active IT course, navigation, and footer references.
- Removed unsupported public claims such as fabricated student counts, ratings, testimonials, certificates, AI, mentors, offline support, and app claims.
- Replaced external Unsplash dependencies with local or CSS based visuals.
- Fixed dead active footer links.
- Kept shared files active where they were used by the remaining pages.
- Preserved the active BCS and Bank learning paths.

Commit: `d2be105`.

### Prompt 3 — complete and verified

The approved Prompt 3 work was carried out in three phases:

#### Phase A: move and extract

- Moved the source folders into `assets/css/` and `assets/js/`.
- Extracted page CSS and JavaScript from the relevant HTML files.
- Moved the MCQ library data into `assets/js/data/mcq-library-data.js`.
- Kept classic deferred scripts where inline handler compatibility required it at that stage.

#### Phase B: event and style cleanup

- Replaced the former inline event-handler approach with `data-action` attributes and delegated page event handling where implemented.
- Replaced inline styling with classes in the cleaned pages.

#### Phase C: consolidation

- Consolidated shared scripts and styles.
- Established shared modules for authentication, navigation, theme, lessons, progress, carousel, and MCQ behavior.
- Kept page-specific code in `assets/js/pages/` and `assets/css/pages/`.

Commits: `6e0175d` through `38adcd2`.

The current active source inventory is:

- 14 JavaScript files under `assets/js/`.
- 8 CSS files under `assets/css/`.
- 22 active JS/CSS files total.

The earlier inventory was 16 JS and 7 CSS files, so the structure has been consolidated rather than expanded.

### Prompt 3 proof status

Prompt 3 verification completed on 2026-12-02. Chrome checks passed at 1280px and 360px on every active page with zero console exceptions, zero failed requests, and zero horizontal overflow. The interaction run passed 96 checks with zero broken actions. Existing-format localStorage values reloaded unchanged, and question counts remain 354 Bank plus 98 library records. See `docs/prompt-3-final-report.md` for the evidence and file map.

### Prompt 4 and later — not started

Prompt 4 is the next planned step. It should begin with a plan and inventory review before implementation. The MCQ arrays are currently JavaScript data in `assets/js/data/mcq-library-data.js`; converting them to JSON or CSV belongs to the later approved prompt, not to the completed Prompt 3 work.

## 4. Current source structure

```text
index.html
bcs.html
bank.html
bank-mcqs.html

archive/
  it.html
  style.css

assets/
  brand/
    icons.svg
    mark.svg
    study.svg
  images/
    study-hero.webp
    bcs-course.webp
    bank-course.webp
  css/
    base.css
    layout.css
    components.css
    tokens.css
    anushilon.css
    pages/
      index.css
      bank.css
      bank-mcqs.css
  js/
    auth.js
    nav.js
    theme.js
    lessons.js
    progress.js
    carousel.js
    icons.js
    data/
      questionBank.js
      mcq-library-data.js
    mcq/
      mcq-core.js
    pages/
      index.js
      bcs.js
      bank.js
      bank-mcqs.js

docs/
  baseline.md
  claude-handoff.md
  anushilon-redesign.md
  prompt-1-report.md
  question-counts.json
  anushilon-browser-checks.json
  prompt-1-checks.json
  baseline-sha256.json
```

There are no active `assets/videos/` or `assets/notes/` files. Missing educational media is represented by the current page states and should not be invented during future work.

## 5. What each active module does

- `assets/js/auth.js`: local demo login, signup, logout, and auth UI. It uses browser localStorage and intentionally keeps the demo password behavior because backend authentication is a later task.
- `assets/js/nav.js`: navigation behavior, modal triggers, and delegated homepage actions where applicable.
- `assets/js/theme.js`: theme preference behavior.
- `assets/js/lessons.js`: lesson tabs, lesson search, and lesson status interactions.
- `assets/js/progress.js`: lesson completion and progress display behavior.
- `assets/js/carousel.js`: carousel movement and controls.
- `assets/js/icons.js`: shared icon rendering/helpers.
- `assets/js/mcq/mcq-core.js`: question selection, quiz state, timer integration, submission, scoring, results, stats, source filtering, and weak-area behavior.
- `assets/js/data/questionBank.js`: Bank question data.
- `assets/js/data/mcq-library-data.js`: MCQ library data used by `bank-mcqs.html`; it is still JavaScript data, not JSON/CSV yet.
- `assets/js/pages/*.js`: page entry points that connect page markup to shared modules.
- `assets/css/tokens.css`: shared variables and design tokens.
- `assets/css/base.css`, `layout.css`, `components.css`: shared foundation, layout, and component styling.
- `assets/css/anushilon.css`: Anushilon-specific shared visual system and page-wide adjustments.
- `assets/css/pages/*.css`: page-only styling.

## 6. Homepage visual restoration

The most recent commit restored the visual assets that had disappeared during cleanup:

- `assets/images/study-hero.webp`: homepage hero background.
- `assets/images/bcs-course.webp`: BCS course cover.
- `assets/images/bank-course.webp`: Bank course cover.

Total size of these local images is about 115 KB. They are referenced from `assets/css/pages/index.css`, so the page does not depend on Unsplash or another remote image host.

The homepage keeps:

- Dark blue premium hero treatment.
- Gradient buttons and cards.
- Subtle icon breathing and banner sheen animation.
- Reduced-motion handling through `prefers-reduced-motion: reduce`.
- Responsive layout rules.

The old inline hero artwork is hidden by the current homepage visual override so the local hero image can carry the composition.

## 7. Data and browser storage contract

Do not rename or change the formats of these existing localStorage keys without a migration:

- `learnhub_users`
- `learnhub_current_user`
- lesson progress keys such as `lesson-number-system`, `lesson-percentage`, and the other lesson IDs listed in `docs/baseline.md`
- `mcq-stats`
- `mistake-notebook`
- `theme-bank`
- any existing theme preference key used by the active page

The local demo authentication is browser-local and is not real security. User data is shared per browser origin, not isolated by demo account.

Known content counts from the baseline:

- Bank question records: 354.
- MCQ library records: 98 total.
- MCQ library video 1: 78 records.
- MCQ library video 2: 20 records.
- Video 3: empty.
- Quick Mix: intentionally starts empty and is populated from available topics.

Future changes must verify these counts rather than trusting old visible labels.

## 8. Known limitations and risks

Prompt 3's structural and browser verification is complete. A deeper Muse audit found product-integrity work that remains:

- One live PDF button exposes a private `file:///E:/...` path.
- `progress.js` invents estimated accuracy and weak topics while `mcq-core.js` writes real values to the same widgets.
- Fifteen missing topic arrays cause 18 live Start buttons to generate a fake fallback question.
- Quiz timers use requested counts instead of the number of loaded questions.
- Skipped questions are blocked by Next and mislabeled as Wrong after early submission.
- Nine topics containing 104 questions have no source metadata.
- All 354 questions receive synthetic difficulty labels based on array position.
- Seven localStorage JSON reads are not protected against malformed data.
- Demo passwords remain plain text and need a visible demo-only UI notice.
- The unused IT catalog and two empty JavaScript directories remain.

See `docs/muse-audit-verification.md` for exact evidence, corrections and the A1-A4 work queue.

Do not silently fix unrelated behavior while performing a structural prompt. Keep each prompt’s scope isolated and commit it separately.

## 9. Recommended next action

Complete A1, A2, A3 and A4 from `docs/muse-audit-verification.md` in that order. Then prepare the Prompt 4 plan and wait for its required approval. Prompt 4 implementation has not started.

## 10. Guidance for future Claude sessions

Start by checking:

```powershell
git status --short
git log --oneline -12
rg --files assets archive
```

Read this handoff and `docs/baseline.md` before editing. Preserve the active page boundaries, keep the IT archive excluded, reuse existing modules, avoid duplicate implementations of tabs/search/theme/carousel/progress, and make one focused commit per approved prompt or phase.
