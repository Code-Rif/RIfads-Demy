# Baseline — 2026-12-01 (Asia/Dhaka)

## Prompt 2b status

Prompt 2b: done — 2026-12-02 (Asia/Dhaka).

- Archived the unfinished IT page and its page-only stylesheet under `archive/`.
- Active learning paths are BCS and Bank; active navigation contains no IT link.
- Removed unsupported marketing claims, fabricated testimonials, external Unsplash backgrounds, and dead footer links.
- Active source inventory before Prompt 3: 16 JavaScript files under `js/` and 7 CSS files under `css/`.
- Shared brand images, icons, and shared CSS/JS remain active; no IT-only external JS or image file existed to archive.

Prompt 0 only. No site source files changed. Static inspection and local HTTP checks; browser interaction and console checks are NOT verified.

## Safety net

Existing Git HEAD: `075f6b5` (Add all website files to repo after minimal edit). No init or new commit needed under Prompt 0 item 1 because this is already a repository. Existing user changes were preserved. `baseline-source-backup.zip` captures working source and assets (including untracked source); `.git`, `.venv`, and audit documents excluded. `baseline-sha256.json` records exact source hashes. The archive is local-only and includes the project configuration; it has not been published.

Initial Git status:
```
M bank.html
 M index.html
?? .vscode/
?? css/
?? docs/
?? js/
```

## Check definitions and limitations

Sections below count actual `<section>` tags separately from `.section` cards and `.module`/`.module-content` groups. Lessons count `.lesson` elements, including duplicate copies. Question counts are actual evaluated array lengths, not labels or requested quiz lengths; the library duplicates some Bank content and must not be added to Bank as unique questions. Empty lists used as JavaScript render targets are distinguished from unfinished content.

Edge is installed. The first isolated headless launch refused the debugging connection. A second launch opened DevTools but terminated with GPU process failures (exit code -1073741790) and `GPU process is not usable`. No reliable browser page-load results were collected. Browser console errors, visual rendering, clicks, mobile layout and saved-data reload behavior remain unverified. HTTP 200 is not proof of functional behavior. No external link or content accuracy validation performed. Earlier chat descriptions of working features were code-level assessments, not browser passes.

## Page inventory

### bank-mcqs.html

- URL: http://127.0.0.1:8000/bank-mcqs.html — HTTP 200
- Title: Bank MCQs by Video
- Sections: 0 semantic; 3 `.section` cards; 0 module containers.
- Lessons: 0; question records available: 98.
- Browser console: unverified (debugger unavailable).

Loaded scripts/styles and asset/link references (line numbers are source lines):

| Line | Element | Reference | State |
|---|---|---|---|
| 7 | link:href | `https://fonts.googleapis.com` | external (not tested) |
| 8 | link:href | `https://fonts.gstatic.com` | external (not tested) |
| 9 | link:href | `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&display=swap` | external (not tested) |
| 43 | a:href | `bank.html` | exists |
| 10 | style | inline CSS | present |
| 68 | script | inline JS | syntax PASS |

Missing references: 0 occurrences.

Duplicate IDs: 0 distinct values.

Empty containers / placeholder comments:
- Line 40: `<div class="mcq-list" id="video1List">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 49: `<div class="mcq-list" id="video2List">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 57: `<div class="mcq-list">` — unfinished Video 3 content
- Comment at line 58: <!-- Paste your 60 MCQs for Video 3 here -->

### bank.html

- URL: http://127.0.0.1:8000/bank.html — HTTP 200
- Title: Bank Job Preparation
- Sections: 0 semantic; 0 `.section` cards; 5 module containers.
- Lessons: 28; question records available: 354.
- Browser console: unverified (debugger unavailable).

Loaded scripts/styles and asset/link references (line numbers are source lines):

| Line | Element | Reference | State |
|---|---|---|---|
| 8 | link:href | `css/base.css` | exists |
| 9 | link:href | `css/layout.css` | exists |
| 10 | link:href | `css/components.css` | exists |
| 11 | link:href | `css/theme.css` | exists |
| 12 | link:href | `https://fonts.googleapis.com` | external (not tested) |
| 13 | link:href | `https://fonts.gstatic.com` | external (not tested) |
| 14 | link:href | `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&display=swap` | external (not tested) |
| 207 | iframe:src | `https://www.youtube.com/embed/vmCo_dvxrGQ?si=s5W7YrWuloFV7w_t&enablejsapi=1&rel=0&fs=1` | external (not tested) |
| 219 | a:href | `file:///E:/BANK%20JOB%20PREP/Bangla%20Grammar%2001/Pdf/%E0%A6%B6%E0%A6%AC%E0%A7%8D%E0%A6%A6%E0%A7%87%E0%A6%B0_%E0%A6%B6%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%A3%E0%A6%BF%E0%A6%AC%E0%A6%BF%E0%A6%AD%E0%A6%BE%E0%A6%97_%E0%A7%A6%E0%A7%A7_edited_Copy.pdf` | external (not tested) |
| 227 | iframe:src | `https://www.youtube.com/embed/tdtXCoki62g?si=89WmMK60Q1gTuMo5&enablejsapi=1&rel=0&fs=1` | external (not tested) |
| 238 | a:href | `https://drive.google.com/file/d/1kelX2geQzYYA82WPR4x5k09Ywk0ELtAR/view?usp=drive_link` | external (not tested) |
| 246 | iframe:src | `https://www.youtube.com/embed/ub19iT6KvZw?si=pe9fut74WkL4WfXu` | external (not tested) |
| 258 | a:href | `https://drive.google.com/file/d/10qjpHNp6GcMWjvqUhH8RztzMsS4Ra08M/view?usp=sharing` | external (not tested) |
| 266 | iframe:src | `https://www.youtube.com/embed/e9J1Z4TpvLo?si=fklr-18ItmLDjsVk&enablejsapi=1&rel=0&fs=1` | external (not tested) |
| 278 | a:href | `https://drive.google.com/file/d/1cfF-04Xo5YhIIk6Wdn_q4ghrLty7iHka/view?usp=sharing` | external (not tested) |
| 286 | iframe:src | `https://www.youtube.com/embed/AAbIS1CBWQo?si=1nq2bX_QoUv0Ii5Y` | external (not tested) |
| 298 | a:href | `https://drive.google.com/file/d/1ZZKsPKPgARwE3VFDIutBQm4W2oHLgGcE/view?usp=sharing` | external (not tested) |
| 306 | iframe:src | `https://www.youtube.com/embed/MGxgLl_HqF8?si=655lSCYsRp3ujeBt` | external (not tested) |
| 318 | a:href | `https://drive.google.com/file/d/103v9X-lIkunha48QsHo0qvUdkCPGg5q9/view?usp=sharing` | external (not tested) |
| 326 | iframe:src | `https://www.youtube.com/embed/hVfrUYQjrCI?si=HBNUIcpt1hYQ80Pz` | external (not tested) |
| 338 | a:href | `https://drive.google.com/file/d/1W223M2MNg0VB7S6ZMGRTAO2SgavqdR3l/view?usp=sharing` | external (not tested) |
| 346 | iframe:src | `https://www.youtube.com/embed/32A--eMRj-E?si=H_0XdsEcpHDsnaRY` | external (not tested) |
| 358 | a:href | `https://drive.google.com/file/d/1KZiXSkDLtN-0W20zweaNU_mRwWyynFXW/view?usp=sharing` | external (not tested) |
| 366 | iframe:src | `https://www.youtube.com/embed/CcuqxIVtx3U?si=SjWO1AuNx2GXhYEU` | external (not tested) |
| 378 | a:href | `https://drive.google.com/file/d/1JugzwosTWjJIQ-WGKqbqcfGLvn6jP6LG/view?usp=sharing` | external (not tested) |
| 385 | source:src | `videos/bank-quant-percentage.mp4` | MISSING |
| 388 | a:href | `notes/percentage.pdf` | MISSING |
| 395 | source:src | `videos/bank-quant-ratio.mp4` | MISSING |
| 398 | a:href | `notes/ratio.pdf` | MISSING |
| 405 | source:src | `videos/bank-quant-profit.mp4` | MISSING |
| 408 | a:href | `notes/profit-loss.pdf` | MISSING |
| 415 | source:src | `videos/bank-computer-email.mp4` | MISSING |
| 418 | a:href | `notes/internet-email.pdf` | MISSING |
| 425 | source:src | `videos/bank-computer-hardware.mp4` | MISSING |
| 428 | a:href | `notes/hardware-software.pdf` | MISSING |
| 435 | source:src | `videos/bank-quant-timework.mp4` | MISSING |
| 438 | a:href | `notes/time-work.pdf` | MISSING |
| 445 | source:src | `videos/bank-quant-speed.mp4` | MISSING |
| 448 | a:href | `notes/speed-distance.pdf` | MISSING |
| 458 | source:src | `videos/bank-reasoning-series.mp4` | MISSING |
| 461 | a:href | `notes/series.pdf` | MISSING |
| 468 | source:src | `videos/bank-reasoning-analogy.mp4` | MISSING |
| 471 | a:href | `notes/analogy.pdf` | MISSING |
| 478 | source:src | `videos/bank-english-comprehension.mp4` | MISSING |
| 481 | a:href | `notes/comprehension.pdf` | MISSING |
| 488 | source:src | `videos/bank-english-error.mp4` | MISSING |
| 491 | a:href | `notes/error-detection.pdf` | MISSING |
| 498 | source:src | `videos/bank-reasoning-blood.mp4` | MISSING |
| 501 | a:href | `notes/blood-relations.pdf` | MISSING |
| 508 | source:src | `videos/bank-reasoning-coding.mp4` | MISSING |
| 511 | a:href | `notes/coding-decoding.pdf` | MISSING |
| 518 | source:src | `videos/bank-reasoning-direction.mp4` | MISSING |
| 521 | a:href | `notes/direction.pdf` | MISSING |
| 528 | source:src | `videos/bank-reasoning-seating.mp4` | MISSING |
| 531 | a:href | `notes/seating.pdf` | MISSING |
| 541 | source:src | `videos/bank-computer-office.mp4` | MISSING |
| 544 | a:href | `notes/ms-office.pdf` | MISSING |
| 551 | source:src | `videos/bank-computer-email.mp4` | MISSING |
| 554 | a:href | `notes/internet-email.pdf` | MISSING |
| 561 | source:src | `videos/bank-computer-hardware.mp4` | MISSING |
| 564 | a:href | `notes/hardware-software.pdf` | MISSING |
| 571 | source:src | `videos/bank-computer-networking.mp4` | MISSING |
| 574 | a:href | `notes/networking.pdf` | MISSING |
| 584 | source:src | `videos/bank-english-vocab.mp4` | MISSING |
| 587 | a:href | `notes/vocab.pdf` | MISSING |
| 594 | source:src | `videos/bank-english-grammar.mp4` | MISSING |
| 597 | a:href | `notes/grammar.pdf` | MISSING |
| 604 | source:src | `videos/bank-english-comprehension.mp4` | MISSING |
| 607 | a:href | `notes/comprehension.pdf` | MISSING |
| 614 | source:src | `videos/bank-english-error.mp4` | MISSING |
| 617 | a:href | `notes/error-detection.pdf` | MISSING |
| 627 | source:src | `videos/bank-awareness.mp4` | MISSING |
| 630 | a:href | `notes/banking-awareness.pdf` | MISSING |
| 637 | source:src | `videos/bank-central-functions.mp4` | MISSING |
| 640 | a:href | `notes/central-bank.pdf` | MISSING |
| 647 | source:src | `videos/bank-economy.mp4` | MISSING |
| 650 | a:href | `notes/bd-economy.pdf` | MISSING |
| 657 | source:src | `videos/bank-financial-news.mp4` | MISSING |
| 660 | a:href | `notes/financial-news.pdf` | MISSING |
| 723 | a:href | `index.html` | exists |
| 763 | script:src | `js/main.js` | exists |

Missing references: 54 occurrences.
- Line 385: `videos/bank-quant-percentage.mp4`
- Line 388: `notes/percentage.pdf`
- Line 395: `videos/bank-quant-ratio.mp4`
- Line 398: `notes/ratio.pdf`
- Line 405: `videos/bank-quant-profit.mp4`
- Line 408: `notes/profit-loss.pdf`
- Line 415: `videos/bank-computer-email.mp4`
- Line 418: `notes/internet-email.pdf`
- Line 425: `videos/bank-computer-hardware.mp4`
- Line 428: `notes/hardware-software.pdf`
- Line 435: `videos/bank-quant-timework.mp4`
- Line 438: `notes/time-work.pdf`
- Line 445: `videos/bank-quant-speed.mp4`
- Line 448: `notes/speed-distance.pdf`
- Line 458: `videos/bank-reasoning-series.mp4`
- Line 461: `notes/series.pdf`
- Line 468: `videos/bank-reasoning-analogy.mp4`
- Line 471: `notes/analogy.pdf`
- Line 478: `videos/bank-english-comprehension.mp4`
- Line 481: `notes/comprehension.pdf`
- Line 488: `videos/bank-english-error.mp4`
- Line 491: `notes/error-detection.pdf`
- Line 498: `videos/bank-reasoning-blood.mp4`
- Line 501: `notes/blood-relations.pdf`
- Line 508: `videos/bank-reasoning-coding.mp4`
- Line 511: `notes/coding-decoding.pdf`
- Line 518: `videos/bank-reasoning-direction.mp4`
- Line 521: `notes/direction.pdf`
- Line 528: `videos/bank-reasoning-seating.mp4`
- Line 531: `notes/seating.pdf`
- Line 541: `videos/bank-computer-office.mp4`
- Line 544: `notes/ms-office.pdf`
- Line 551: `videos/bank-computer-email.mp4`
- Line 554: `notes/internet-email.pdf`
- Line 561: `videos/bank-computer-hardware.mp4`
- Line 564: `notes/hardware-software.pdf`
- Line 571: `videos/bank-computer-networking.mp4`
- Line 574: `notes/networking.pdf`
- Line 584: `videos/bank-english-vocab.mp4`
- Line 587: `notes/vocab.pdf`
- Line 594: `videos/bank-english-grammar.mp4`
- Line 597: `notes/grammar.pdf`
- Line 604: `videos/bank-english-comprehension.mp4`
- Line 607: `notes/comprehension.pdf`
- Line 614: `videos/bank-english-error.mp4`
- Line 617: `notes/error-detection.pdf`
- Line 627: `videos/bank-awareness.mp4`
- Line 630: `notes/banking-awareness.pdf`
- Line 637: `videos/bank-central-functions.mp4`
- Line 640: `notes/central-bank.pdf`
- Line 647: `videos/bank-economy.mp4`
- Line 650: `notes/bd-economy.pdf`
- Line 657: `videos/bank-financial-news.mp4`
- Line 660: `notes/financial-news.pdf`

Duplicate IDs: 8 distinct values.
- `lesson-internet-email`: lines 413, 549
- `badge-lesson-internet-email`: lines 414, 550
- `lesson-hardware-software`: lines 423, 559
- `badge-lesson-hardware-software`: lines 424, 560
- `lesson-comprehension`: lines 476, 602
- `badge-lesson-comprehension`: lines 477, 603
- `lesson-error-detection`: lines 486, 612
- `badge-lesson-error-detection`: lines 487, 613

Empty containers / placeholder comments:
- Line 713: `<div class="mcq-body" id="mcqBody">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 738: `<div class="notebook-body" id="notebookBody">` — empty source container; may be a JS render target/decorative element, not automatically a defect

### bcs.html

- URL: http://127.0.0.1:8000/bcs.html — HTTP 200
- Title: MISSING
- Sections: 0 semantic; 0 `.section` cards; 0 module containers.
- Lessons: 1; question records available: 0.
- Browser console: unverified (debugger unavailable).

Loaded scripts/styles and asset/link references (line numbers are source lines):

| Line | Element | Reference | State |
|---|---|---|---|
| 12 | source:src | `videos/bcs-bangla.mp4` | MISSING |
| 18 | a:href | `notes/bcs-bangla.pdf` | MISSING |
| 26 | a:href | `index.html` | exists |
| 28 | script | inline JS | syntax PASS |

Missing references: 2 occurrences.
- Line 12: `videos/bcs-bangla.mp4`
- Line 18: `notes/bcs-bangla.pdf`

Duplicate IDs: 0 distinct values.

Empty containers / placeholder comments:
- Missing doctype, html wrapper/lang, head, charset, viewport, and title.

### index.html

- URL: http://127.0.0.1:8000/index.html — HTTP 200
- Title: LearnHub - Transform Your Future
- Sections: 5 semantic; 0 `.section` cards; 0 module containers.
- Lessons: 0; question records available: 0.
- Browser console: unverified (debugger unavailable).

Loaded scripts/styles and asset/link references (line numbers are source lines):

| Line | Element | Reference | State |
|---|---|---|---|
| 7 | link:href | `css/base.css` | exists |
| 8 | link:href | `css/layout.css` | exists |
| 9 | link:href | `css/components.css` | exists |
| 10 | link:href | `css/theme.css` | exists |
| 11 | link:href | `css/background.css` | exists |
| 693 | a:href | `#courses` | fragment |
| 694 | a:href | `#features` | fragment |
| 695 | a:href | `#reviews` | fragment |
| 696 | a:href | `#about` | fragment |
| 888 | a:href | `#about` | fragment |
| 889 | a:href | `#courses` | fragment |
| 890 | a:href | `#blog` | fragment |
| 891 | a:href | `#contact` | fragment |
| 892 | a:href | `#careers` | fragment |
| 893 | a:href | `#privacy` | fragment |
| 951 | script:src | `js/background.js` | exists |
| 12 | style | inline CSS | present |
| 952 | script | inline JS | syntax PASS |

Missing references: 0 occurrences.

Duplicate IDs: 0 distinct values.

Empty containers / placeholder comments:
- Line 677: `<div class="shape shape-1">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 678: `<div class="shape shape-2">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 679: `<div class="shape shape-3">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 680: `<div class="shape shape-4">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 681: `<div class="shape shape-5">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 683: `<div class="mesh-gradient">` — empty source container; may be a JS render target/decorative element, not automatically a defect
- Line 684: `<div class="cursor-glow" id="cursorGlow">` — empty source container; may be a JS render target/decorative element, not automatically a defect

### it.html

- URL: http://127.0.0.1:8000/it.html — HTTP 200
- Title: IT Courses - Learn Technology
- Sections: 0 semantic; 0 `.section` cards; 2 module containers.
- Lessons: 6; question records available: 0.
- Browser console: unverified (debugger unavailable).

Loaded scripts/styles and asset/link references (line numbers are source lines):

| Line | Element | Reference | State |
|---|---|---|---|
| 7 | link:href | `style.css` | exists |
| 560 | source:src | `videos/html-intro.mp4` | MISSING |
| 575 | a:href | `notes/html-notes.pdf` | MISSING |
| 594 | source:src | `videos/css-intro.mp4` | MISSING |
| 606 | a:href | `notes/css-notes.pdf` | MISSING |
| 625 | source:src | `videos/js-intro.mp4` | MISSING |
| 637 | a:href | `notes/js-notes.pdf` | MISSING |
| 663 | source:src | `videos/python-intro.mp4` | MISSING |
| 675 | a:href | `notes/python-notes.pdf` | MISSING |
| 694 | source:src | `videos/variables-intro.mp4` | MISSING |
| 706 | a:href | `notes/variables-notes.pdf` | MISSING |
| 725 | source:src | `videos/loops-intro.mp4` | MISSING |
| 738 | a:href | `notes/loops-notes.pdf` | MISSING |
| 751 | a:href | `index.html` | exists |
| 13 | style | inline CSS | present |
| 763 | script | inline JS | syntax PASS |

Missing references: 12 occurrences.
- Line 560: `videos/html-intro.mp4`
- Line 575: `notes/html-notes.pdf`
- Line 594: `videos/css-intro.mp4`
- Line 606: `notes/css-notes.pdf`
- Line 625: `videos/js-intro.mp4`
- Line 637: `notes/js-notes.pdf`
- Line 663: `videos/python-intro.mp4`
- Line 675: `notes/python-notes.pdf`
- Line 694: `videos/variables-intro.mp4`
- Line 706: `notes/variables-notes.pdf`
- Line 725: `videos/loops-intro.mp4`
- Line 738: `notes/loops-notes.pdf`

Duplicate IDs: 0 distinct values.

Empty containers / placeholder comments:

## Question data baseline

| Dataset/topic | Records |
|---|---|
| bank: বাক্য ও বাক্য প্রকরণ | 78 |
| bank: Lecture 2 | 60 |
| bank: ধ্বনি ও বর্ণ | 40 |
| bank: সন্ধি | 30 |
| bank: সমাস ও প্রয়োগ | 30 |
| bank: প্রকৃতি ও প্রত্যয় | 40 |
| bank: পদ প্রকরণ | 30 |
| bank: শব্দের শ্রেণিবিভাগ | 20 |
| bank: Percentage | 5 |
| bank: Time & Work | 3 |
| bank: Profit & Loss | 3 |
| bank: Series | 3 |
| bank: Seating Arrangement | 3 |
| bank: Internet & Email | 3 |
| bank: Grammar | 3 |
| bank: Banking Awareness | 3 |
| bank: Quick Mix | 0 |
| library: video1Mcqs | 78 |
| library: video2Mcqs | 20 |

Bank total: 354. Library total: 98. Home, BCS and IT contain no MCQ arrays. Video 3 has zero questions. Video 1 and Video 2 labels claim 60 each, but actual counts are 78 and 20. Quick Mix is an empty array intentionally populated from other topics at quiz start.

## FEATURE INVENTORY

Statuses use source evidence: works = implemented and connected in code, NOT a browser-tested pass; partial = known gap or placeholder; broken = absent wiring. All interactive statuses require browser confirmation.

| Feature | Files/functions | Storage keys | Status and reason |
|---|---|---|---|
| Login/signup/logout | index.html: handleLogin, handleSignup, logout, updateAuthUI | learnhub_users; learnhub_current_user | partial — browser-local demo; passwords stored as plain text, no backend authentication |
| Module tabs | js/ui/tabs.js: setupTabs/showModule; it.html: showModule | none | works — controls switch active module |
| Lesson search | js/ui/search.js: setupSearch/searchLessons; it.html: searchLessons | none | works — filters lesson text; does not automatically switch hidden modules |
| Theme toggle | js/ui/theme.js: setupThemeToggle/toggleTheme; it.html: toggleTheme | theme-bank (Bank); theme (IT) | works — separate preferences; BCS has no toggle |
| Mark Done | js/storage/progress.js: markComplete/updateLessonStatus; it.html: markComplete/updateStatus; bcs.html: updateStatus | Bank lesson IDs => done; IT lesson IDs and lesson-bcs-bangla => completed | partial — duplicate Bank IDs update only first matching badge |
| Progress percentage | js/storage/progress.js: updateProgress; it.html: updateProgress | same lesson-ID keys | partial — Bank denominator uses bankLessonIds; analytics estimates overwrite actual widget values |
| Carousels | js/ui/carousel.js: Carousel/setupCarousel; it.html: moveCarousel/goToSlide/updateCarousel | none | works — controls and auto advance implemented |
| Animations | js/background.js; js/ui/scroll-animations.js: setupScrollAnimations; inline CSS | none | works — background/reveal code present; visual and reduced-motion behavior not verified |
| Quiz topic select | js/mcq/mcq-core.js: startMCQ/buildQuestionSet | none on start | partial — missing topics fall back to Quick Mix and then generic placeholder; topic content coverage incomplete |
| Timer | js/mcq/mcq-core.js: startTimer/updateTimerText/stopTimer | none | partial — allocates requested count * 60 seconds even if actual pool is smaller |
| Auto-submit | js/mcq/mcq-core.js: startTimer/submitMCQ | mcq-stats | works — timer invokes submission at zero; missing mistake recording described below |
| Results | js/mcq/mcq-core.js: submitMCQ | mcq-stats | partial — score and explanations implemented; skipped items shown as Wrong in individual breakdown |
| Practice stats | js/mcq/mcq-core.js: persistMcqStats/computeWeakAreas/updateWeakAreaWidgets | mcq-stats | works — accumulated topic totals and accuracy calculations |
| Quick Mix | js/mcq/mcq-core.js: startMock/buildQuestionSet | mcq-stats | works — combines all topic arrays and shuffles; sample size limited to pool |
| Mistake notebook | js/storage/mistakes.js: trackMistake/openMistakeNotebook/clearMistakeNotebook; mcq-core.js: nextMCQ | mistake-notebook | partial — only Next records wrong answers; direct/final/timer Submit misses them; identity uses first 50 question characters |
| Reminders | js/storage/mistakes.js: checkRepeatedMistake/showConceptPopup/reviseNow | mistake-notebook | partial — reminders after three recorded mistakes; revise action is an alert, not lesson navigation |
| Adaptive difficulty | js/mcq/mcq-core.js: nextMCQ/showDifficultyChange | none | partial — difficulty label changes but upcoming question queue does not |
| Source filters | js/mcq/mcq-core.js: setMCQSource/buildQuestionSet/updateSourceButtons | none (in-memory sourceFilter) | partial — empty source silently falls back; changing filter restarts quiz |
| MCQ library | bank-mcqs.html: renderMcqs/video1Mcqs/video2Mcqs | none | partial — reference answers rendered; 3 Start buttons unwired; Video 3 empty; two count badges inaccurate |
| Analytics | js/mcq/mcq-core.js: showAnalysis/updateWeakAreaWidgets; js/storage/progress.js: updateProgress | mcq-stats plus lesson-ID keys | partial — lesson updates overwrite real stats with hard-coded estimates |
| Videos and notes | bank.html, bcs.html, it.html: video/source and download anchors | none | partial — missing media/document files; see per-page listing |

Storage preservation contract: do not rename the above keys or change their value formats without migration. Browser-local storage is shared per origin, not separated per demo user. Baseline inspection did not read or modify the user’s browser profile. Corrupt JSON/storage-denied scenarios have not been tested.

Bank progress keys (from js/data/lessons.js):
```
[
  'lesson-number-system','lesson-percentage','lesson-ratio','lesson-profit-loss','lesson-si-ci','lesson-time-work','lesson-speed-distance',
  'lesson-series','lesson-analogy','lesson-blood','lesson-coding','lesson-direction','lesson-seating',
  'lesson-ms-office','lesson-internet-email','lesson-hardware-software','lesson-networking',
  'lesson-vocab','lesson-grammar','lesson-comprehension','lesson-error-detection',
  'lesson-banking-awareness','lesson-central-bank','lesson-economy','lesson-financial-news'
]
```

IT progress keys: lesson-html, lesson-css, lesson-js, lesson-python, lesson-variables, lesson-loops. BCS: lesson-bcs-bangla.

## Syntax and issue totals

- Missing local references: 68 occurrences (duplicates counted separately).
- Duplicate ID values: 8.
- Dead MCQ-library Start buttons: 3. Unfinished Video 3 section: 1.
- Correction to earlier chat: missing references are 68 (Bank 54, IT 12, BCS 2), not 70. Using the earlier counting categories gives 80 selected issue occurrences, not 82: 68 references + 8 duplicate ID values + 3 buttons + 1 empty section. The earlier total was a counting error, not a change in source. This is not a comprehensive error count. New findings include misleading question badges and behavior gaps above.
- Syntax checks: 19 checked; 0 failed.
- Console errors: unknown, not zero.

| Script | Syntax |
|---|---|
| bank-mcqs.html:68 | PASS |
| bcs.html:28 | PASS |
| index.html:952 | PASS |
| it.html:763 | PASS |
| js/background.js | PASS |
| js/main.js | PASS |
| js/data/lessons.js | PASS |
| js/data/questionBank.js | PASS |
| js/mcq/adaptive.js | PASS |
| js/mcq/mcq-core.js | PASS |
| js/mcq/results.js | PASS |
| js/mcq/timer.js | PASS |
| js/storage/mistakes.js | PASS |
| js/storage/progress.js | PASS |
| js/ui/carousel.js | PASS |
| js/ui/scroll-animations.js | PASS |
| js/ui/search.js | PASS |
| js/ui/tabs.js | PASS |
| js/ui/theme.js | PASS |

## File tree and sizes

Source tree below excludes `.git` internals, `.venv` dependencies, and generated `docs` artifacts. All source/assets/config files included; byte sizes are on-disk sizes. Files over 500 lines are flagged. Empty directories listed separately.

```
.gitattributes  91 bytes  2 lines
.vscode/settings.json  42 bytes  3 lines
bank-mcqs.html  50,968 bytes  194 lines
bank.html  52,299 bytes  765 lines  [OVER 500]
bcs.html  1,424 bytes  49 lines
css/background.css  3,334 bytes  131 lines
css/base.css  1,013 bytes  53 lines
css/components.css  5,847 bytes  276 lines
css/index-pro.css  3,530 bytes  150 lines
css/layout.css  26,591 bytes  1148 lines  [OVER 500]
css/theme.css  1,416 bytes  67 lines
index.html  38,217 bytes  1142 lines  [OVER 500]
it.html  32,507 bytes  961 lines  [OVER 500]
js/background.js  997 bytes  27 lines
js/data/lessons.js  1,711 bytes  23 lines
js/data/questionBank.js  122,350 bytes  407 lines
js/main.js  735 bytes  22 lines
js/mcq/adaptive.js  45 bytes  1 lines
js/mcq/mcq-core.js  13,548 bytes  354 lines
js/mcq/results.js  42 bytes  1 lines
js/mcq/timer.js  42 bytes  1 lines
js/storage/mistakes.js  5,409 bytes  157 lines
js/storage/progress.js  1,925 bytes  52 lines
js/ui/carousel.js  2,097 bytes  70 lines
js/ui/scroll-animations.js  649 bytes  21 lines
js/ui/search.js  421 bytes  13 lines
js/ui/tabs.js  425 bytes  10 lines
js/ui/theme.js  549 bytes  17 lines
style.css  1,568 bytes  99 lines
assets/notes/ [empty]
assets/videos/ [empty]
Notes/ [empty]
Videos/ [empty]
```

`js/mcq/adaptive.js`, `results.js`, and `timer.js` are comment-only placeholders; actual implementations are in `mcq-core.js`.

## Next-step gate

Prompt 0 complete to the verification limits above. No fixes applied. Before Prompt 1 edits, present the affected files and proposed changes and obtain the user’s go, per the prompt pack. Do not assume the prompt pack authorizes later steps.

## Transitive JavaScript dependencies

Bank loads `js/main.js`, which imports the following modules. All relative import targets exist. Other pages use the inline/direct scripts listed in their inventories. No CSS `url()` or `@import` asset dependencies were found in the external stylesheets.

| Importing file:line | Dependency |
|---|---|
| js/main.js:2 | `./data/lessons.js` |
| js/main.js:3 | `./data/questionBank.js` |
| js/main.js:4 | `./ui/theme.js` |
| js/main.js:5 | `./ui/search.js` |
| js/main.js:6 | `./ui/carousel.js` |
| js/main.js:7 | `./ui/tabs.js` |
| js/main.js:8 | `./ui/scroll-animations.js` |
| js/main.js:9 | `./storage/progress.js` |
| js/main.js:10 | `./storage/mistakes.js` |
| js/main.js:11 | `./mcq/mcq-core.js` |
| js/mcq/mcq-core.js:2 | `../data/questionBank.js` |
| js/mcq/mcq-core.js:3 | `../storage/mistakes.js` |
| js/storage/progress.js:2 | `../data/lessons.js` |
