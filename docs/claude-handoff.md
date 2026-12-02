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

The working tree was clean when this handoff was prepared.

Current HEAD:

```text
4127afd Design: restore local hero and course imagery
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

### Prompt 3 — implementation completed, proof checklist still incomplete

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

Do not describe Prompt 3 as fully verified yet. The implementation is committed, but the complete requested proof table is still outstanding:

- Before/after screenshots at 360px and 1280px for every page.
- Zero console errors on every page.
- Every former interactive action clicked and recorded as working or broken.
- Confirmation that all saved localStorage keys and value formats still load.
- Confirmation that all question counts remain unchanged.
- Final file-by-file line count table.

The homepage was recently checked in Chrome at desktop size. The generated narrow screenshot was not reliable because Chrome captured a wider cropped layout, so the mobile check remains open.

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

These are existing limitations recorded from source inspection and should be treated as real work remaining:

- The full browser interaction matrix is not complete.
- Console-error status is not proven as zero on every page.
- The local demo passwords remain plain text by design for now.
- Some lesson, video, and note content is placeholder or unavailable.
- Mistake recording is incomplete for some quiz submission paths.
- Some adaptive difficulty behavior changes labels without fully changing the next question queue.
- Some MCQ library buttons and count labels need browser verification or follow-up wiring.
- Analytics and lesson progress have known interaction between estimated values and persisted quiz statistics.
- Mobile homepage verification still needs a reliable 360px Chrome run.

Do not silently fix unrelated behavior while performing a structural prompt. Keep each prompt’s scope isolated and commit it separately.

## 9. Recommended next action

Before starting Prompt 4 implementation, finish the remaining Prompt 3 proof work:

1. Run the local site through Chrome at 360px and 1280px for each active page.
2. Record console errors and failed asset requests.
3. Exercise the active buttons, tabs, search, theme, progress, quiz, notebook, analytics, and modal flows.
4. Confirm localStorage preservation and question counts.
5. Produce the final before/after file and line-count table.

After that, prepare the Prompt 4 plan only and wait for approval if the prompt pack requires it. Do not begin another broad cleanup before the proof is recorded.

## 10. Guidance for future Claude sessions

Start by checking:

```powershell
git status --short
git log --oneline -12
rg --files assets archive
```

Read this handoff and `docs/baseline.md` before editing. Preserve the active page boundaries, keep the IT archive excluded, reuse existing modules, avoid duplicate implementations of tabs/search/theme/carousel/progress, and make one focused commit per approved prompt or phase.
