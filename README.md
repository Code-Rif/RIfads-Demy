# Anushilon (অনুশীলন) — Bank & BCS Exam Practice

A static HTML/CSS/JS practice site for Bangladesh Bank and BCS exams.
No backend, no build step, no framework — open it in a browser and it works.

## Pages

| Page | What it is |
| --- | --- |
| `index.html` | Homepage, demo login / sign up, course cards |
| `bcs.html` | BCS preparation page |
| `bank.html` | Bank preparation: 25 lessons, timed MCQ quizzes, Mistake Notebook, analytics dashboard |
| `bank-mcqs.html` | MCQ practice library (98 questions) |

## How to run

**Option A — VS Code Live Server (easiest)**
1. Open this folder in VS Code.
2. Right-click `index.html` → **Open with Live Server**.

**Option B — any static server**
```bash
npx serve .
```
then open the address it prints (usually http://localhost:3000).

**Option C — Python**
```bash
python -m http.server 8000
```
then open http://localhost:8000

> Opening the HTML files directly with `file://` also mostly works, but
> use a server — the YouTube embeds and module scripts behave best over HTTP.

## Question bank

- Bank quizzes: **354 questions** across 17 topics.
- MCQ library (`bank-mcqs.html`): **98 questions** (Video 1: 78, Video 2: 20).
- Question data lives in `assets/js/data/questionBank.js` and
  `assets/js/data/mcq-library-data.js`.

## Progress is saved in your browser

Lesson progress, quiz stats and the Mistake Notebook are stored in
`localStorage` under these keys — do not rename them, saved progress
depends on them: `learnhub_users`, `learnhub_current_user`,
`lesson-*` progress keys, `mcq-stats`, `mistake-notebook`, `theme-bank`.

## Known limitations (demo / deadline build)

- **Demo-only accounts.** Sign up / login stores accounts in this browser's
  `localStorage`, and passwords are stored in plain text. This is a demo
  limitation, not real authentication — do not use a real password here.
  A backend with hashed passwords is a post-deadline task.
- **PDF notes link is a placeholder.** The "PDF নোটস — coming soon" button
  on the first Bank lesson (শব্দের শ্রেণিবিভাগ) has no file yet. To finish
  it, upload that PDF to Google Drive and replace the button in
  `bank.html` — it is marked with
  `<!-- TODO: replace href with Google Drive link -->`.
- **No difficulty labels.** Quizzes adapt their question pool silently as
  you answer, but no difficulty badge is shown — the questions have no
  real difficulty data, so no label is claimed.
- **No backend.** There is no server, no database and no sync — progress
  stays in the browser it was made in.
- The `archive/` folder (old IT page) is intentionally archived and is not
  part of the live site.
