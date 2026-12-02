# 学而 Xué'ér

A personal Mandarin study system and progress log, from beginner to working in Mandarin. The goal is to work as an IT engineer and live in China in Chinese: about HSK 5, CEFR B2, and roughly 1,500 hours of practice. It plans each day, gives you the practice tools, shows where you are on the path, and keeps a record of every day you study.

It is a static site: plain HTML, CSS and JavaScript, no build step, no server, no account. Your progress is saved in your browser, can be downloaded as a backup file, and can sync to a JSON file in your own GitHub repository.

The full learning method (diagnosis, daily plan by level, characters, vocabulary, speaking and listening, reading and writing, what to watch and why) is in [docs/LEARNING-SYSTEM.md](docs/LEARNING-SYSTEM.md).

## What is inside

| Page | What it does |
|---|---|
| **Today** 今天 | Your progress to the goal, then the day's blocks in order, with minutes. Log other practice (a drama, a tutor, a meeting in Chinese) by skill so it counts. Tick them off; a 26-week practice-sheet wall stamps 学 on days you met your goal and 习 on days you studied. Character of the day, streak, notes. |
| **Start here** 开始 | Diagnosis for a Duolingo learner, the method, a placement checklist, and your plan settings. |
| **Goal & path** 目标 | The destination (work and live in Mandarin), five milestones to it with a "you are here" marker, hours by skill, words and characters against each milestone, measured and ticked checks, your pace and projected arrival month, and an optional target date. |
| **Daily plan** 计划 | The routine for every stage at three intensities (30, 90 or 150 minutes), the 14-day sound reset, the weekly rhythm, rules for busy days, long-term strategy. |
| **Review** 复习 | Spaced-repetition deck for words (recognition, and optional production cards) and characters (write from memory). Keyboard: Space to reveal, 1 to 4 to grade. |
| **Characters** 汉字 | Stroke-order animation, tracing and write-from-memory quizzes on a 米字格 pad; parts, memory hooks and your own stories; the 8 strokes, order rules, character shapes and 60 components. |
| **Vocabulary** 词汇 | About 890 words in 19 topics and 4 levels, including living in China, office and teamwork, and software and IT; about 60 sentence patterns by stage; and your own words (tone numbers like `xue2xi2` become `xuéxí`). |
| **Speaking & listening** 口语 | Initials and finals with audio, tone contours, a tone quiz, a tone-pair quiz that tracks accuracy per pair, shadowing with recording and an optional pronunciation check, and a dictation drill. |
| **Reading** 阅读 | 19 original graded texts and scenes with tap-to-look-up, read-aloud with line highlighting, pinyin and English toggles, and one-tap "add with its sentence" to review. |
| **Writing** 写作 | A daily prompt by stage, a journal with corrected versions and notes, and a one-click correction request to paste into a tutor chat or AI assistant. |
| **Work & life** 职场 | Life and work scenes with role-play (the app says the other lines, you say yours), work and daily-life phrases, tech talk, interview questions to answer and record, and career steps. |
| **Resources** 资源 | About 50 channels, podcasts, readers, apps, tutor options and Chinese tech sites, filtered by stage, each with why and how to use it. Mark what you are using. |
| **Log & backup** 记录 | Totals, streaks, a 30-day minutes chart, monthly summaries, every study day, logging a missed day, backup download and restore, GitHub sync, settings. |

Characters and pinyin are coloured by tone throughout (you can turn this off). Works on phones, in light and dark mode, and with the keyboard.

## Run it on your computer

You need any static file server. With Python installed:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from the file system is not supported, because browsers restrict scripts and storage on `file://` pages.

Sound works in any modern browser. Words and syllables play recordings of native speakers. Sentences use the browser's Chinese voice; if there is none, they play word by word from the recordings. Log & backup → Settings has a sound check. For a natural sentence voice, use Edge, or add a Chinese voice: on Windows, Settings → Time & language → Speech → Add voices → Chinese (Simplified, China).

## Put it on GitHub Pages

1. Create an empty **public** repository on GitHub, for example `mandarin` (GitHub Pages on a free account needs a public repository).
2. In this folder, run these one at a time:

```powershell
git init -b main
```

```powershell
git add .
```

```powershell
git commit -m "学而: Mandarin study system and progress log"
```

```powershell
git remote add origin https://github.com/YOUR-USERNAME/mandarin.git
```

```powershell
git push -u origin main
```

3. On GitHub: the repository's **Settings → Pages → Build and deployment**. Source: **Deploy from a branch**. Branch: **main**, folder **/ (root)**. Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/mandarin/`.

The empty `.nojekyll` file tells GitHub Pages to serve the files as they are.

## Keep your progress safe

Your record lives in three places, each optional beyond the first:

1. **This browser.** Saved automatically on every change. Lost if you clear site data or switch browser or computer.
2. **A backup file.** Log & backup → Download backup. Restore it on any device with **Merge** (keeps the newest of everything from both) or **Replace**. The sidebar warns you when your last backup is over a week old.
3. **GitHub sync.** Log & backup → Sync to GitHub writes your record to a JSON file in a repository you choose, as a commit named after the day, such as `Study log 2026-12-02: 95 min, streak 12`. It can sync automatically a few minutes after changes and when you leave the page. On a new device, fill in the same settings and press **Load from GitHub**.

### Setting up GitHub sync

Keep your data in a separate **private** repository, so your journal and notes are not public:

1. Create a private repository, for example `chinese-progress`.
2. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
3. Repository access: **Only select repositories** → `chinese-progress`. Permissions → Repository permissions → **Contents: Read and write**. Nothing else.
4. Pick an expiry, generate, and paste the token into the site with your username and the repository name. Save, Test connection, Sync now.

Each sync is a commit by you, so your study days can show on your GitHub contribution graph (for a private repository, turn on "Include private contributions" in your profile's contribution settings).

## Privacy and security

- No analytics, no tracking, no server of its own. Nothing leaves your browser unless you set up GitHub sync.
- The site loads fonts from Google Fonts and jsDelivr, Hanzi Writer and its stroke data from jsDelivr (pinned version with a subresource-integrity hash), audio recordings from jsDelivr (pinned to one commit) when you press play, and talks to `api.github.com` only for sync. A Content Security Policy blocks everything else.
- The GitHub token is stored only in this browser's local storage. It is never written into backups or into the synced file. Do not set up sync on a shared computer, and use a fine-grained token limited to one repository.
- "Check my pronunciation" uses your browser's built-in speech recognition, which sends that recording to the browser maker (Google for Chrome, Microsoft for Edge). Shadowing recordings are otherwise kept in the page and never saved or uploaded.

## Project layout

```
index.html            App shell and navigation
css/styles.css        All styles (light and dark)
js/boot.js            Namespace
js/data/              Course content: words, characters, the destination, stages and plans, sounds, patterns, readings and scenes, work phrases, prompts, resources, the list of audio recordings
js/core/              Utilities, storage and merge, plan logic, goal and pace, spaced repetition, sound, GitHub sync
js/pages/             One file per page
js/app.js             Router and start-up
docs/LEARNING-SYSTEM.md   The complete learning method
```

To change the course, edit the files in `js/data/`. Words are one line each: `hanzi|pinyin|meaning|level`.

## Credits

- [Hanzi Writer](https://hanziwriter.org) by David Chanin (MIT), with stroke data derived from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi).
- [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) (SIL Open Font License) for Chinese text, [IBM Plex Sans](https://github.com/IBM/plex) (SIL Open Font License) for everything else.
- Audio recordings from [audio-cmn](https://github.com/hugolpz/audio-cmn) by Hugo Lopez and contributors (INALCO), licensed [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/): syllables read by Chen Wang, HSK words read by Yue Tan. Served unchanged by jsDelivr.
- The graded texts, scenes, patterns, prompts and plans were written for this project.
