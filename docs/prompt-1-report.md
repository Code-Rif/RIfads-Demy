# Prompt 1 change report

Scope completed: missing local assets, duplicate IDs, BCS document header. Baseline retained unchanged in baseline.md.

| Check | Before | After |
|---|---:|---:|
| Missing local references | 68 | 0 |
| Duplicate ID values | 8 | 0 |
| JS syntax failures (19 checks) | 0 | 0 |
| Pages returning HTTP 200 | 5 | 5 |
| Bank lesson cards | 28 | 28 |
| IT lesson cards | 6 | 6 |
| BCS lesson cards | 1 | 1 |
| Bank question records | 354 | 354 |
| Library question records | 98 | 98 |
| Browser console errors | Unverified | Unverified |

## Changes

- bank.html, it.html, bcs.html: replaced 34 missing video controls and 34 missing PDF links with coming-soon states. Original note-link labels retained with the status appended. No substitute content invented. The underlying media remain unavailable; the original paths are listed in baseline.md. Existing external embeds/links retained and not validated.
- bank.html: preserved original IDs on first copies; added `-copy` to the second copies of four lesson IDs and their badges. Both copies have data-progress-key pointing to the original storage key. No matching CSS/anchor references required updates.
- js/storage/progress.js: updates all cards sharing the original storage key, including their badges. Mark Done continues passing that key intentionally. Existing completion data and the progress denominator remain unchanged; no migration needed.
- bcs.html: added doctype, html lang=bn, charset, viewport, title and closing html tag.

Missing media placeholders necessarily replace the broken player controls and can change the space those controls occupied. No general layout redesign, lesson removal, quiz changes or file moves were performed.

## Proof and limits

All inline scripts match baseline after normalizing CRLF/LF. The shared question bank is byte-identical to baseline. All lesson counts match. All 19 scripts pass node --check. A Node DOM fixture confirmed that existing saved completion and fresh Mark Done actions update both copies for all four shared lesson keys without introducing new keys. This is not a browser click test.

Headless Edge still terminates with GPU process errors even with GPU disabling flags. Console errors, screenshots and browser click/reload behavior remain unverified, not reported as zero. Local server: http://127.0.0.1:8000/ . Machine-readable checks: prompt-1-checks.json.

## Git checkpoints

- bb97cf3: checkpoint existing site source (includes the user's pre-existing uncommitted source work).
- 4007820: missing media/notes states.
- 28d7931: unique IDs and shared saved progress.
- c47d4a1: BCS document header.

Prompt 2 is not started. Local backup ZIP and baseline hashes remain in docs; no files were published.
