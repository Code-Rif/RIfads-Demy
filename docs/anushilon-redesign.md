# Anushilon visual redesign

User-authorized departure from the sequential cleanup plan: branding, icons, hero sections and banners. Local project only; no deployment.

## Delivered

- Anushilon / অনুশীলন wordmark, custom monogram and favicon across all five pages.
- Shared emerald/ink visual styling, Bangla-compatible typography, mobile layout and dark theme styling.
- New hero artwork built as a lightweight SVG workbook illustration; distinct course banners and calmer carousel panels.
- Consistent SVG line-icon set replacing decorative emoji in headings, controls and banners. Dynamic UI icons refresh without modifying question or answer text.
- Homepage hero statistics now use actual project counts rather than the original unsupported audience/success figures. Other legacy marketing copy remains outside this change.

Files: index.html, bank.html, it.html, bcs.html, bank-mcqs.html; css/anushilon.css; js/ui/icons.js; assets/brand/{mark,study,icons}.svg.

## Validation

- All 20 JavaScript syntax checks pass; no missing relative resources or duplicate HTML IDs.
- Shared question data, Bank quiz engine and storage modules unchanged. Standalone MCQ-library script unchanged: 98 questions; Bank data remains 354 records. All existing storage keys retained, including learnhub_* for compatibility.
- Browser screenshots inspected at desktop and phone widths. Home, IT, BCS and MCQ library rendered at 1280px and 360px, with no observed JS exceptions or horizontal page overflow.
- Browser clicks verified IT light/dark switching, module switching and opening/closing the homepage login modal. IT dark-mode mobile screenshot inspected.
- Bank page rendering is NOT fully verified: browser-installed content blocker replaces the page body. Initial partial screenshot was superseded by this limitation. No security/extension settings were changed. Quiz click-through remains unverified.
- YouTube embeds blocked in the isolated preview to avoid remote embed delays; external services not validated. Google fonts have system fallbacks.

The existing source styles remain in place; the shared presentation layer overrides them. Broad CSS extraction and feature fixes are still separate cleanup steps.

Preview: http://127.0.0.1:8000/
