# 学而 Xué'ér

A personal Mandarin study system and progress log, from beginner to advanced. It plans each day, gives you the practice tools, and keeps a record of every day you study.

It is a static site: plain HTML, CSS and JavaScript, no build step, no server, no account. Your progress is saved in your browser, can be downloaded as a backup file, and can sync to a JSON file in your own GitHub repository.

The full learning method (diagnosis, daily plan by level, characters, vocabulary, speaking and listening, reading and writing, what to watch and why) is in [docs/LEARNING-SYSTEM.md](docs/LEARNING-SYSTEM.md).

## What is inside

| Page | What it does |
|---|---|
| **Today** 今天 | The day's blocks in order, with minutes. Tick them off; a 26-week practice-sheet wall stamps 学 on days you met your goal and 习 on days you studied. Character of the day, streak, notes. |
| **Start here** 开始 | Diagnosis for a Duolingo learner, the method, a placement checklist, and your plan settings. |
| **Roadmap** 路线 | Six stages from the sound reset to advanced, each with targets, "can do" goals and exit checks you tick off. |
| **Daily plan** 计划 | The routine for every stage at three intensities (30, 90 or 150 minutes), the 14-day sound reset, the weekly rhythm, rules for busy days, long-term strategy. |
| **Review** 复习 | Spaced-repetition deck for words (recognition, and optional production cards) and characters (write from memory). Keyboard: Space to reveal, 1 to 4 to grade. |
| **Characters** 汉字 | Stroke-order animation, tracing and write-from-memory quizzes on a 米字格 pad; parts, memory hooks and your own stories; the 8 strokes, order rules, character shapes and 60 components. |
| **Vocabulary** 词汇 | About 580 high-frequency words in 16 topics and 3 levels, about 50 sentence patterns by stage, and your own words (tone numbers like `xue2xi2` become `xuéxí`). |
| **Speaking & listening** 口语 | Initials and finals with audio, tone contours, a tone quiz, a tone-pair quiz that tracks accuracy per pair, shadowing with recording and an optional pronunciation check, and a dictation drill. |
| **Reading** 阅读 | Eight original graded texts with tap-to-look-up, read-aloud with line highlighting, pinyin and English toggles, and one-tap "add with its sentence" to review. |
| **Writing** 写作 | A daily prompt by stage, a journal with corrected versions and notes, and a one-click correction request to paste into a tutor chat or AI assistant. |
| **Resources** 资源 | About 45 channels, podcasts, readers, apps and tutor options, filtered by stage, each with why and how to use it. Mark what you are using. |
| **Log & backup** 记录 | Totals, streaks, a 30-day minutes chart, monthly summaries, every study day, logging a missed day, backup download and restore, GitHub sync, settings. |

Characters and pinyin are coloured by tone throughout (you can turn this off). Works on phones, in light and dark mode, and with the keyboard.

## Run it on your computer

You need any static file server. With Python installed:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from the file system is not supported, because browsers restrict scripts and storage on `file://` pages.

For audio, use Chrome or Edge. On Windows you can add a Chinese voice under Settings → Time & language → Speech → Add voices → Chinese (Simplified, China).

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
- The site loads fonts from Google Fonts and jsDelivr, Hanzi Writer and its stroke data from jsDelivr (pinned version with a subresource-integrity hash), and talks to `api.github.com` only for sync. A Content Security Policy blocks everything else.
- The GitHub token is stored only in this browser's local storage. It is never written into backups or into the synced file. Do not set up sync on a shared computer, and use a fine-grained token limited to one repository.
- "Check my pronunciation" uses your browser's built-in speech recognition, which sends that recording to the browser maker (Google for Chrome, Microsoft for Edge). Shadowing recordings are otherwise kept in the page and never saved or uploaded.

## Project layout

```
index.html            App shell and navigation
css/styles.css        All styles (light and dark)
js/boot.js            Namespace
js/data/              Course content: words, characters, stages and plans, sounds, patterns, readings, prompts, resources
js/core/              Utilities, storage and merge, plan logic, spaced repetition, speech, GitHub sync
js/pages/             One file per page
js/app.js             Router and start-up
docs/LEARNING-SYSTEM.md   The complete learning method
```

To change the course, edit the files in `js/data/`. Words are one line each: `hanzi|pinyin|meaning|level`.

## Credits

- [Hanzi Writer](https://hanziwriter.org) by David Chanin (MIT), with stroke data derived from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi).
- [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) (SIL Open Font License) for Chinese text, [IBM Plex Sans](https://github.com/IBM/plex) (SIL Open Font License) for everything else.
- The graded texts, patterns, prompts and plans were written for this project.
