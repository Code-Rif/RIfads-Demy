# Muse Audit Verification and Work Queue

Verified: 2026-12-02 (Asia/Dhaka)

Repository state reviewed at `c90db64`.

## Executive result

Muse's audit is technically strong. It found product-integrity problems that the Prompt 3 structural and interaction checks did not measure. Prompt 3's cleanup evidence remains valid: syntax, paths, IDs, event delegation, responsive loading, and question totals passed. The new findings concern truthful content, ownership of calculated dashboard values, quiz behavior, and incomplete metadata.

## Confirmed findings

### P0 — fix first

1. `bank.html:159` exposes a local `file:///E:/BANK JOB PREP/...` PDF path. It is unusable for visitors and leaks a workstation directory. Replace it only with a verified public link or a disabled unavailable state.
2. `assets/js/progress.js:37-45` invents weak topics and `Est. 62%`/`Est. 78%` accuracy. `assets/js/mcq/mcq-core.js:284-289` also writes the same widgets using quiz data. Remove the estimates and give MCQ logic sole ownership of accuracy and weak-topic widgets.
3. `assets/js/mcq/mcq-core.js:26` fabricates an Option A-D question when a topic has no pool. Fifteen live button topics are missing from `questionBank`; 18 Start buttons can reach this fallback. Show an honest no-questions state instead.

### P1 — quiz correctness

1. The timer uses requested count rather than loaded question count. A direct Time & Work launch requests 20 questions but loads only 3, producing 20 minutes. Use `questions.length * 60`.
2. Next blocks unanswered questions. Early Submit can produce skipped answers, but review rows label every non-correct answer as Wrong. Display Skipped separately and make the navigation policy explicit.
3. Skipped questions are not written to the Mistake Notebook. Whether they should be stored is a product decision; do not silently treat them as wrong.
4. Nine of 17 topic arrays contain 104 questions with no `source` field. Coaching and AI filters therefore have zero results on those topics.

### P2 — metadata, resilience and cleanup

1. All 354 Bank questions lack real difficulty metadata. Runtime code assigns easy/medium/hard by array position. Remove the difficulty badge and adaptive claims until verified metadata exists.
2. Demo passwords are stored in plain text. Preserve the current demo behavior for now, but add a visible local-demo notice to login and signup.
3. Seven unguarded `JSON.parse` paths read browser storage: two in `auth.js`, four in `mcq-core.js`, and one in `progress.js`.
4. `assets/js/lessons.js` still exports an unused catalog containing three archived IT entries.
5. `assets/js/storage/` and `assets/js/ui/` are empty leftover directories.

## Corrections to the Muse summary

- The homepage's `28 Bank lesson cards` statement is accurate: `bank.html` contains 28 `.lesson` cards. The Bank hero's `25 tracked lessons` refers to 25 unique progress IDs. The wording can be clarified, but the number 28 is not a bad hardcode.
- There are seven unsafe storage parses, not six.
- Do not automatically label the 104 untagged questions Coaching or AI without evidence. Use Legacy/Unknown metadata or disable unavailable filters.
- The timer defect is broader than the ten-minute example. The direct Time & Work button currently gives three questions a twenty-minute timer.

## Approved work order

### A1 — truth and privacy

- Remove or replace the local PDF link.
- Remove invented dashboard estimates and weak-topic values.
- Make `mcq-core.js` the sole owner of quiz accuracy and weak-area widgets.
- Replace fake fallback questions with a no-questions state.

### A2 — quiz correctness

- Base timer duration on actual loaded questions.
- Render skipped answers as Skipped.
- Define whether Next permits skipping.
- Define whether skipped questions enter the notebook or a separate review queue.
- Verify all 18 Start buttons whose topic arrays are currently absent.

### A3 — metadata and resilience

- Handle the 104 untagged questions without fabricating provenance.
- Remove synthetic difficulty UI and adaptive claims pending real metadata.
- Add safe storage parsing for all seven sites.
- Remove the unused IT catalog and empty directories.
- Add a visible demo-only authentication notice while preserving current storage formats.

### A4 — final verification

- Recheck the 354 Bank and 98 library records.
- Test every available topic and source-filter state.
- Test correct, wrong, skipped, early-submit and timeout outcomes.
- Test malformed localStorage values.
- Run Chrome at 360px and 1280px with zero console errors, failed requests and horizontal overflow.
- Update this audit, the Prompt 3 report and the Claude handoff.

## Prompt progress

| Prompt | Status |
|---|---|
| Prompt 0 | Complete — baseline and inventory recorded. |
| Prompt 1 | Complete — initial asset, ID and BCS document fixes. |
| Prompt 2 | Complete — approved MCQ wiring and behavior preservation. |
| Prompt 2b | Complete — IT archived and active claims/navigation cleaned. |
| Prompt 3A | Complete — assets moved and page code extracted. |
| Prompt 3B | Complete — inline handlers/styles removed and delegated actions added. |
| Prompt 3C | Complete — shared code consolidated; active JS/CSS count reduced from 23 to 22. |
| Prompt 3 verification | Complete for structural and browser checks; Muse follow-up defects are queued as A1-A4. |
| Professional interface pass | Complete. |
| Prompt 4 | Not started. Start only after A1-A4 and a reviewed Prompt 4 plan. |

## Preservation rules

- Do not reintroduce the archived IT page or its code.
- Keep question totals unchanged unless an approved content task explicitly changes them.
- Do not rename existing localStorage keys or formats without a migration.
- Do not invent Drive URLs, source provenance, difficulty metadata, or question content.
- Keep each A-stage in a focused commit with browser evidence.
