# 学而 Xué'ér

A personal Mandarin study system and progress log, from beginner to working in Mandarin. The goal is to work as an IT engineer and live in China in Chinese: about HSK 5, CEFR B2, and roughly 1,500 hours of practice. It plans each day, gives you the practice tools, shows where you are on the path, and keeps a record of every day you study.

It is a static site: plain HTML, CSS and JavaScript, no build step, no server, no account. Your progress is saved in your browser, can be downloaded as a backup file, and can sync to a JSON file in your own GitHub repository.

The full learning method (diagnosis, daily plan by level, characters, vocabulary, speaking and listening, reading and writing, what to watch and why) is in [docs/LEARNING-SYSTEM.md](docs/LEARNING-SYSTEM.md).

## What is inside

The sidebar has five items. **Today** is where you study; the rest is for extra practice, checking progress and changing settings.

| Page | What it does |
|---|---|
| **Today** 今天 | The whole day as one guided session, first step to last: review, characters, new words, listening, shadowing, a scene, speaking, reading, writing. Each step opens in place, so you never switch pages. Finishing a step stamps it 完 and opens the next one. A new session is built automatically every day from your settings and progress. |
| **Practice** 练习 | Every tool in one place, for extra practice on one skill: Review, Characters, Vocabulary, Speaking and listening, Reading, Writing, and Work and life. |
| **Progress** 进度 | A 26-week practice-sheet wall, totals and streaks, the destination (work and live in Mandarin), milestones with a "you are here" marker, hours by skill, your pace and projected arrival month. History and past days are one click away. |
| **Library** 资源 | About 50 channels, podcasts, readers, apps, tutor options and Chinese tech sites, filtered by stage, each with why and how to use it. |
| **Settings** 设置 | Stage, daily time, new words and characters a day, focus (work, daily life or both), which steps are in your session, pinyin display, handwriting, and dates. Changes save immediately and rebuild today's session; a live preview shows the result. Sound, backup and sync are linked from here. |

### How the daily session is built

- **New words and characters** come in course order, at the numbers you set. Words you already know can be marked with "I know this" so they are not taught again.
- **Listening, shadowing and reading** use a bank of 789 short sentences. Each day the app picks sentences made of words you already know, with at most one new word where possible (new words are underlined and glossed). Every word you learned yesterday is deliberately brought back in today's listening and reading, together with today's new words and the cards due today. Sentences used in the past week are avoided.
- **Characters** show why they mean what they mean: the parts, which part gives the meaning and which gives the sound, and the character drawn with each part's strokes in that part's colour. For example, 妈 is 女 (woman, the meaning) + 马 (mǎ, the sound).
- **Writing from memory** checks every stroke as you draw it: a dot per stroke turns green (right), amber (fixed after a miss) or red (wrong), with a message saying what to fix and a verdict at the end. A character you write correctly is learned and joins your reviews.
- **Writing is checked as you go.** "Check my writing" (in Today's writing step and on the Writing page) underlines common beginner mistakes in your sentences and explains each one in plain English with the fix: a wrong character picked from the pinyin keyboard (在见 for 再见), 是 before an adjective, time and place after the verb, 吗 with a question word, a missing measure word, 不 for the past, 的 for 得, 和 joining sentences, 比 with 很, ages, punctuation and more. Mistakes are red, things to check amber, tips blue. A suggested version applies the fixes it can, and the feedback updates as you edit. It runs in the browser with no network; it cannot judge meaning, so a tutor or AI is still the way to a full correction.
- **Reading starts early.** In the 14-day sound reset, a short reading step joins the session once you know 20 words: a few sentences made from your words, with pinyin. From Stage 1 reading is a daily step.
- **Keep going.** When every step is done, Today offers more: the next 5 words with a quick check, another listening or reading set made from words you know (never one used today), a quiz on today's and yesterday's words, or a graded text at your level. Each one adds its minutes to today's log, and extra words come back in tomorrow's listening and reading.
- **Every word and sentence plays.** Real recordings are used for every word and syllable (a sentence plays word by word, or syllable by syllable from its pinyin, with pauses at punctuation), with the browser voice as a fallback.

### The practice tools

| Page | What it does |
|---|---|
| **Review** 复习 | Spaced-repetition deck for words (recognition, and optional production cards) and characters (write from memory, stroke-checked). Keyboard: Space to reveal, 1 to 4 to grade. |
| **Characters** 汉字 | Each character's parts and logic, colour-coded strokes, stroke-order animation, tracing and stroke-checked writing on a 米字格 pad; your own stories; the 8 strokes, order rules, character shapes and 60 components. |
| **Vocabulary** 词汇 | About 940 words in 19 topics and 4 levels, including living in China, office and teamwork, and software and IT; about 60 sentence patterns by stage; and your own words (tone numbers like `xue2xi2` become `xuéxí`). |
| **Speaking & listening** 口语 | Initials and finals with audio, tone contours, a tone quiz, a tone-pair quiz that tracks accuracy per pair, shadowing with recording and an optional pronunciation check, and a dictation drill. |
| **Reading** 阅读 | 19 original graded texts and scenes, each showing how many of its words you already know, with tap-to-look-up, read-aloud with line highlighting, pinyin and English toggles, and one-tap "add with its sentence" to review. |
| **Writing** 写作 | A daily prompt by stage, an instant writing checker, a journal with corrected versions and notes, and a one-click correction request to paste into a tutor chat or AI assistant. |
| **Work & life** 职场 | Life and work scenes with role-play (the app says the other lines, you say yours), work and daily-life phrases, tech talk, interview questions to answer and record, and career steps. |
| **Daily plan** 计划 | The method behind each step: the routine for every stage at three intensities, the 14-day sound reset, the weekly rhythm, long-term strategy. |
| **Log & backup** 记录 | Every study day, a 30-day minutes chart, monthly summaries, logging a missed day, sound settings, backup download and restore, and GitHub sync. |

Characters and pinyin are coloured by tone throughout (you can turn this off). Works on phones, in light and dark mode, and with the keyboard.

## Run it on your computer

You need any static file server. With Python installed:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from the file system is not supported, because browsers restrict scripts and storage on `file://` pages.

Sound works in any modern browser. Words and syllables play recordings of native speakers. Sentences use the browser's Chinese voice when there is a good one, and otherwise play from the recordings: word by word, or syllable by syllable from the sentence's pinyin, so no word is ever skipped. If a file fails to load, it is skipped after a few seconds and the rest still plays. Settings → Sound and voice has a sound check and lets you choose recordings only. For a natural sentence voice, use Edge, or add a Chinese voice: on Windows, Settings → Time & language → Speech → Add voices → Chinese (Simplified, China).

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
2. **A backup file.** Settings → Backup and sync → Download backup. Restore it on any device with **Merge** (keeps the newest of everything from both) or **Replace**. The sidebar warns you when your last backup is over a week old.
3. **GitHub sync.** Settings → Backup and sync → Sync to GitHub writes your record to a JSON file in a repository you choose, as a commit named after the day, such as `Study log 2026-12-02: 95 min, streak 12`. It can sync automatically a few minutes after changes and when you leave the page. On a new device, fill in the same settings and press **Load from GitHub**.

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
- "Check my pronunciation" (and "Say it for a score" in Today's shadowing step) uses your browser's built-in speech recognition, which sends that recording to the browser maker (Google for Chrome, Microsoft for Edge). Shadowing recordings are otherwise kept in the page and never saved or uploaded.

## Project layout

```
index.html            App shell and navigation
css/styles.css        All styles (light and dark)
js/boot.js            Namespace
js/data/              Course content: words, characters and how they are built, the sentence bank, the destination, stages and plans, sounds, patterns, readings and scenes, work phrases, prompts, resources, the list of audio recordings
js/core/              Utilities, storage and merge, plan logic, goal and pace, the word splitter (lex), the daily session builder (daily),
                      character parts and the stroke-checked pad (charkit), the review session (reviewer), spaced repetition, sound, GitHub sync
js/pages/             One file per page
js/app.js             Router and start-up
docs/LEARNING-SYSTEM.md   The complete learning method
```

To change the course, edit the files in `js/data/`. Words are one line each: `hanzi|pinyin|meaning|level`. Sentences in `js/data/sentences.js` are `[hanzi, pinyin, English]`; the daily session only picks the ones made of words you know.

## Credits

- [Hanzi Writer](https://hanziwriter.org) by David Chanin (MIT), with stroke data derived from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi).
- Character parts, etymology hints and the stroke-to-part mapping in `js/data/etymology.js` are extracted from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi)'s `dictionary.txt` by Shaunak Kishore, which is derived from Unihan and CJKlib and licensed under the GNU Lesser General Public License v3 or later. Only the characters this course uses are kept, and fields were shortened. The licence is in [licenses/makemeahanzi-LGPL.txt](licenses/makemeahanzi-LGPL.txt).
- [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) (SIL Open Font License) for Chinese text, [IBM Plex Sans](https://github.com/IBM/plex) (SIL Open Font License) for everything else.
- Audio recordings from [audio-cmn](https://github.com/hugolpz/audio-cmn) by Hugo Lopez and contributors (INALCO), licensed [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/): syllables read by Chen Wang, HSK words read by Yue Tan. Served unchanged by jsDelivr.
- The graded texts, scenes, sentence bank, patterns, prompts and plans were written for this project.
