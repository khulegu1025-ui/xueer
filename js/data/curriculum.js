/* Curriculum: stages, daily routines, the 14-day reset, weekly rhythm, long-term strategy. */
(function (XE) {
  XE.data.intensities = {
    minimum: { label: 'Minimum', minutes: 30, note: 'Busy days only. Keeps the chain alive.' },
    standard: { label: 'Standard', minutes: 90, note: 'The default. Real progress, sustainable for years.' },
    intensive: { label: 'Intensive', minutes: 150, note: 'Weekends, holidays, or a sprint month.' }
  };

  XE.data.stages = [
    {
      id: 0, zh: '打基础', en: 'Sound reset', when: 'Weeks 1–2', words: 100, chars: 60,
      summary: 'Rebuild the foundation Duolingo skipped: every pinyin sound, the four tones, tone pairs, strokes and the 50 most common components.',
      canDo: ['Read any pinyin syllable aloud correctly', 'Hear and produce the difference between tones in two-syllable words', 'See a new character as 2–3 familiar parts instead of a pile of strokes'],
      checks: [
        { id: 's0-pinyin', text: 'I can read any pinyin syllable aloud without hesitating' },
        { id: 's0-tones', text: 'I score 80% or more on the tone pairs quiz' },
        { id: 's0-strokes', text: 'I know the 8 basic strokes and the stroke-order rules' },
        { id: 's0-components', text: 'I recognise the 50 most common components' },
        { id: 's0-intro', text: 'I recorded a 1-minute self-introduction and listened back' }
      ],
      focus: ['yoyo', 'litao', 'slowclear', 'outlier']
    },
    {
      id: 1, zh: '入门', en: 'Beginner', when: 'Months 1–3', words: 500, chars: 400,
      summary: 'Survival Mandarin. Lots of comprehensible input, 10 new words and 5 characters a day, and speaking from the first week.',
      canDo: ['Talk for 10 minutes about yourself, family, routine, food and plans', 'Understand slow, visual stories without English', 'Order food, shop, ask directions, handle a taxi'],
      checks: [
        { id: 's1-words', text: '500 words in my review deck' },
        { id: 's1-chars', text: '400 characters learned' },
        { id: 's1-listen', text: 'I understand about 80% of a Mandarin Click beginner story without English' },
        { id: 's1-convo', text: 'I had a 10-minute conversation with a tutor about myself and my life' },
        { id: 's1-read', text: 'I can read the four Stage 1 texts on this site without pinyin' },
        { id: 's1-hsk', text: 'Optional: HSK 2 mock test at 80% or more' }
      ],
      focus: ['mandarinclick', 'lazychinese', 'alison', 'mandarincorner', 'italki']
    },
    {
      id: 2, zh: '初级', en: 'Elementary', when: 'Months 4–6', words: 1200, chars: 800,
      summary: 'From phrases to sentences. Graded readers, twice-weekly tutor sessions, and words mined from what you watch.',
      canDo: ['Hold slow everyday conversations without switching to English', 'Read a whole graded reader', 'Write a 150-character diary entry'],
      checks: [
        { id: 's2-words', text: '1,200 words in my review deck' },
        { id: 's2-chars', text: '800 characters learned' },
        { id: 's2-reader', text: 'I finished my first graded reader' },
        { id: 's2-convo', text: '20-minute tutor conversation with no English' },
        { id: 's2-write', text: 'I can write a 150-character diary entry in 15 minutes' },
        { id: 's2-listen', text: 'I follow Lazy Chinese intermediate stories at 70% or more' }
      ],
      focus: ['lazychinese', 'acquire', 'crazie', 'everyday', 'mandarincompanion', 'duchinese']
    },
    {
      id: 3, zh: '中级', en: 'Intermediate', when: 'Months 7–12', words: 2500, chars: 1300,
      summary: 'Input-heavy. Real people at real speed with Chinese subtitles only, three conversations a week, opinions in writing.',
      canDo: ['Follow intermediate YouTube content with Chinese subtitles', 'Hold a 30-minute conversation and give opinions', 'Read graded news and level 2–3 readers'],
      checks: [
        { id: 's3-words', text: '2,500 words in my review deck' },
        { id: 's3-chars', text: '1,300 characters learned' },
        { id: 's3-corner', text: 'I watch Mandarin Corner intermediate videos with Chinese subtitles only' },
        { id: 's3-convo', text: '30-minute conversation where I give and defend opinions' },
        { id: 's3-write', text: 'I wrote a 300-character opinion piece and got it corrected' },
        { id: 's3-hsk', text: 'Optional: HSK 4 mock test passed' }
      ],
      focus: ['mandarincorner', 'dashu', 'dapeng', 'grace', 'chinesefor', 'chairmansbao']
    },
    {
      id: 4, zh: '中高级', en: 'Upper-intermediate', when: 'Year 2', words: 5000, chars: 2200,
      summary: 'Native content. TV series, podcasts and your first native book. Speaking becomes natural rather than assembled.',
      canDo: ['Watch TV dramas with Chinese subtitles', 'Read a first native book', 'Talk for an hour, tell stories, joke'],
      checks: [
        { id: 's4-words', text: '5,000 words known' },
        { id: 's4-chars', text: '2,200 characters learned' },
        { id: 's4-tv', text: 'I watched a full TV season with Chinese subtitles' },
        { id: 's4-book', text: 'I finished a first native book' },
        { id: 's4-convo', text: 'One-hour conversation without getting stuck' },
        { id: 's4-hsk', text: 'Optional: HSK 5 passed' }
      ],
      focus: ['jiayouernv', 'xiaohuanxi', 'mandarincorner', 'willhart', 'testv', 'bilibili']
    },
    {
      id: 5, zh: '高级', en: 'Advanced', when: 'Year 3 and beyond', words: 8000, chars: 3000,
      summary: 'Living in Chinese. Talk shows, novels, debates. The work becomes reading and listening for pleasure, plus deliberate polish.',
      canDo: ['Understand talk shows without subtitles', 'Read novels for pleasure', 'Present and argue a topic for 10 minutes'],
      checks: [
        { id: 's5-words', text: '8,000+ words known' },
        { id: 's5-talk', text: 'I understand 圆桌派 without subtitles' },
        { id: 's5-novel', text: 'I read a novel for pleasure' },
        { id: 's5-present', text: 'I gave a 10-minute talk or debate in Chinese' },
        { id: 's5-hsk', text: 'Optional: HSK 6 or new HSK 7–9' }
      ],
      focus: ['yuanzhuo', 'liyongle', 'huixingzhen', 'chaizhidao', 'laogao']
    }
  ];

  /* Daily routine per stage. min = [minimum, standard, intensive] minutes; 0 hides the task at that intensity.
     go = route for the button; bonus = not counted towards the goal. */
  const T = function (id, title, min, how, go, goLabel) { return { id: id, title: title, min: min, how: how, go: go, goLabel: goLabel }; };
  XE.data.plans = {
    0: [
      T('review', 'Review due cards', [10, 15, 20], 'Do every due card before anything new. Say each word out loud before you reveal it.', '#/review', 'Open review'),
      T('sounds', 'Reset lesson of the day', [10, 25, 35], 'Follow today\'s lesson in the 14-day reset, then drill it in the tone trainer.', '#/plan', 'Open the reset'),
      T('chars', 'New characters', [0, 10, 20], 'Learn 5 core characters: parts, story, air-write, then write from memory 3 times.', '#/hanzi/today', 'Learn today\'s 5'),
      T('words', 'New words', [0, 10, 10], 'Add 10 core words. Say each one 3 times with exaggerated tones.', 'words', 'Add today\'s words'),
      T('listen', 'Listening', [10, 20, 40], 'Slow & Clear Chinese or Mandarin Click beginner stories. Do not translate. Guess from pictures and gestures.', '#/resources', 'Pick a video'),
      T('shadow', 'Shadowing', [0, 10, 15], 'Shadow 5 phrases from the phrase bank. Record once and compare with the model.', '#/speak/shadow', 'Open shadowing'),
      T('write', 'Writing', [0, 5, 10], 'Type 3 sentences about yourself with the pinyin keyboard.', '#/write', 'Open journal'),
      { id: 'duo', title: 'Duolingo (bonus)', min: [0, 0, 0], how: 'Optional 5–10 minutes on the commute. Keep the streak if you enjoy it, but it never replaces anything above.', bonus: true }
    ],
    1: [
      T('review', 'Review due cards', [15, 20, 25], 'All due cards first. Then turn on production cards for words older than 2 weeks: see English, say the Chinese.', '#/review', 'Open review'),
      T('chars', 'New characters', [0, 10, 20], '5 new characters from your current words: parts, story, air-write, write from memory.', '#/hanzi/today', 'Learn today\'s 5'),
      T('words', 'New words', [0, 10, 15], '10 new words. For each: hear it, say it 3 times, make one sentence out loud.', 'words', 'Add today\'s words'),
      T('listen', 'Comprehensible input', [10, 25, 45], 'Mandarin Click, Lazy Chinese or Alison Mandarin. Rewatching is good. Aim to understand 70–80%.', '#/resources', 'Pick a video'),
      T('shadow', 'Shadowing', [5, 10, 15], '3–5 sentences: listen ×3, mumble along ×3, speak with text, speak without text, record.', '#/speak/shadow', 'Open shadowing'),
      T('speak', 'Speaking output', [0, 5, 15], 'Two minutes of self-talk: describe what you are doing or answer today\'s writing prompt aloud. Tutor sessions count here.', '#/write', 'See today\'s prompt'),
      T('read', 'Reading', [0, 5, 10], 'One graded text: read, listen, then read aloud.', '#/read', 'Open reading'),
      T('write', 'Writing', [0, 5, 10], 'Journal 3–5 sentences using today\'s words. Get one correction a week.', '#/write', 'Open journal'),
      { id: 'duo', title: 'Duolingo (bonus)', min: [0, 0, 0], how: 'Optional. Commute only.', bonus: true }
    ],
    2: [
      T('review', 'Review due cards', [15, 20, 25], 'Recognition and production cards. If more than 150 are due, skip new words until you are under 100.', '#/review', 'Open review'),
      T('chars', 'New characters', [0, 10, 10], '5 characters a day. Handwrite the ones you need for your journal; for the rest, recognition is enough.', '#/hanzi/today', 'Learn today\'s 5'),
      T('words', 'Sentence mining', [0, 10, 10], '10 words taken from what you watched or read, each saved with the sentence you met it in.', '#/vocab/add', 'Add your own words'),
      T('listen', 'Comprehensible input', [15, 30, 50], 'Lazy Chinese low-intermediate, Acquire Mandarin, Alison Mandarin at normal speed. Add audio-only listening during chores.', '#/resources', 'Pick a video'),
      T('shadow', 'Shadowing', [0, 5, 10], 'Shadow one minute of a video you understood well.', '#/speak/shadow', 'Open shadowing'),
      T('speak', 'Speaking', [0, 5, 15], 'Two tutor sessions a week (30 min). Other days: 5 minutes of self-talk or voice messages to a language partner.', '#/resources', 'Find a tutor'),
      T('read', 'Graded reading', [0, 10, 20], 'Mandarin Companion or Du Chinese for 10 minutes, without pinyin.', '#/read', 'Open reading'),
      T('write', 'Diary', [0, 5, 10], '80–150 characters, three times a week. Correct it with a tutor or the AI prompt.', '#/write', 'Open journal'),
      { id: 'duo', title: 'Duolingo (bonus)', min: [0, 0, 0], how: 'Optional. You will probably outgrow it this stage.', bonus: true }
    ],
    3: [
      T('review', 'Review due cards', [10, 15, 20], 'Your deck is now mostly mined sentences. Keep it lean: delete cards you never need.', '#/review', 'Open review'),
      T('chars', 'Characters', [0, 5, 5], 'Characters now arrive through words. Handwrite only the ones you keep confusing.', '#/hanzi', 'Open trainer'),
      T('words', 'Sentence mining', [0, 10, 10], '10–15 words a day from your listening and reading, each with its sentence.', '#/vocab/add', 'Add your own words'),
      T('listen', 'Input', [20, 30, 60], 'Mandarin Corner, Dashu Mandarin, podcasts. Chinese subtitles only, never English.', '#/resources', 'Pick content'),
      T('shadow', 'Shadowing', [0, 5, 10], 'One minute of a native speaker, aiming at rhythm and linking rather than single tones.', '#/speak/shadow', 'Open shadowing'),
      T('speak', 'Conversation', [0, 10, 20], 'Three tutor or exchange sessions a week. Retell what you watched.', '#/resources', 'Find a tutor'),
      T('read', 'Reading', [0, 10, 20], 'Level 2–3 readers, The Chairman\'s Bao, Du Chinese intermediate.', '#/read', 'Open reading'),
      T('write', 'Writing', [0, 5, 10], '200–300 characters: opinions, summaries, stories.', '#/write', 'Open journal')
    ],
    4: [
      T('review', 'Review due cards', [10, 10, 15], 'Short and sharp. Mature cards only need a glance.', '#/review', 'Open review'),
      T('words', 'Sentence mining', [0, 10, 10], 'Mine from TV and books. Only words you have met twice.', '#/vocab/add', 'Add your own words'),
      T('listen', 'Native input', [20, 35, 60], 'TV with Chinese subtitles (家有儿女, 小欢喜), YouTube natives, podcasts.', '#/resources', 'Pick content'),
      T('shadow', 'Accent polish', [0, 5, 5], 'Shadow a favourite speaker for one minute. Record monthly to compare.', '#/speak/shadow', 'Open shadowing'),
      T('speak', 'Conversation', [0, 15, 25], 'Three sessions a week, plus a 2-minute recorded monologue summarising an episode.', '#/resources', 'Find a tutor'),
      T('read', 'Reading', [0, 15, 30], 'Web novels, news, your first native book.', '#/read', 'Reading ladder'),
      T('write', 'Writing', [0, 5, 15], '400-character pieces: reviews, arguments, letters.', '#/write', 'Open journal')
    ],
    5: [
      T('review', 'Review due cards', [10, 10, 10], 'Maintenance only.', '#/review', 'Open review'),
      T('listen', 'Native input', [20, 35, 60], 'Talk shows, lectures, documentaries, without subtitles.', '#/resources', 'Pick content'),
      T('speak', 'Conversation', [0, 20, 30], 'Debates, presentations, specialised topics.', '#/resources', 'Find a tutor'),
      T('read', 'Reading', [0, 20, 40], 'Novels and long-form articles for pleasure.', '#/read', 'Reading ladder'),
      T('write', 'Writing', [0, 10, 15], '800-character essays, translation practice.', '#/write', 'Open journal')
    ]
  };

  /* The 14-day sound reset (Stage 0). */
  XE.data.reset = [
    { d: 1, title: 'How a syllable works', do: 'Every syllable = initial + final + tone. Learn the four tones and the neutral tone. Drill mā má mǎ mà until you can hear and say them in any order.', tool: '#/speak/tones' },
    { d: 2, title: 'b p m f, d t n l, g k h', do: 'The key idea is breath, not voice: p t k come with a puff of air; b d g have none. Hold a tissue in front of your mouth to check.', tool: '#/speak/guide' },
    { d: 3, title: 'j q x and ü', do: 'Tongue tip down behind your lower teeth, smile. ü = say "ee" with rounded lips. After j q x y, ü is written u but still said ü.', tool: '#/speak/guide' },
    { d: 4, title: 'zh ch sh r against z c s', do: 'zh ch sh r curl the tongue tip up and back; z c s keep it flat behind the teeth. Learn the two "-i" sounds in zhi chi shi ri and zi ci si.', tool: '#/speak/guide' },
    { d: 5, title: 'Simple and compound finals', do: 'a o e i u ü, then ai ei ao ou, ia ie ua uo üe, iao iu uai ui. Watch out for e (not "eh") and the hidden vowels in iu (iou) and ui (uei).', tool: '#/speak/guide' },
    { d: 6, title: 'Nasal finals', do: 'an en ang eng ong, ian in iang ing iong, uan un uang, üan ün. Front -n with the tongue touching the teeth ridge; back -ng with the mouth open.', tool: '#/speak/guide' },
    { d: 7, title: 'Spelling rules and review', do: 'y and w, the ü rule, iu/ui/un shortcuts. Then read 30 random syllables aloud and record yourself.', tool: '#/speak/guide' },
    { d: 8, title: 'Tone changes', do: '3 + 3 becomes 2 + 3 (你好). The half-third tone before other tones. 不 becomes bú before 4th tone; 一 changes too. The neutral tone.', tool: '#/speak/guide' },
    { d: 9, title: 'Tone pairs part 1', do: 'All pairs that start with tones 1 and 2. Use the tone pairs quiz until you pass 70%.', tool: '#/speak/pairs' },
    { d: 10, title: 'Tone pairs part 2', do: 'Pairs that start with tones 3 and 4, plus neutral endings. Aim for 80% overall.', tool: '#/speak/pairs' },
    { d: 11, title: 'Strokes and stroke order', do: 'The 8 basic strokes and the order rules. Write 人 口 日 月 木 水 火 山 大 小 from memory.', tool: '#/hanzi/how' },
    { d: 12, title: 'Components 1–30', do: 'The first 30 components: meaning plus 2 example characters each. Say them aloud.', tool: '#/hanzi/parts' },
    { d: 13, title: 'Components 31–60 and structures', do: 'The rest of the components and the 8 character shapes. Learn 10 compound characters with their stories.', tool: '#/hanzi/parts' },
    { d: 14, title: 'Exit test', do: 'Tone pairs quiz at 80%. Read 40 random syllables aloud. Write 20 core characters from memory. Record a 1-minute introduction. Pass, and move to Stage 1.', tool: '#/roadmap' }
  ];

  XE.data.week = [
    { day: 'Monday to Friday', what: 'The full daily routine at your chosen intensity.' },
    { day: 'Two weekdays (from month 2)', what: 'A 30-minute tutor session replaces the speaking block and part of listening.' },
    { day: 'Saturday', what: 'Long input: a longer video, an episode, or a reader chapter. Write one longer journal entry.' },
    { day: 'Sunday', what: 'Light day: reviews plus a weekly check. Run the tone quiz, look at your log, choose next week\'s videos, back up.' }
  ];

  XE.data.rules = [
    { t: 'Never miss twice', d: 'Missing one day is life. Missing two is the start of quitting. After a miss, the next day is at least a minimum day.' },
    { t: 'Reviews come first', d: 'Always clear due cards before adding anything new. If more than 150 are due, stop adding new words until you are under 100.' },
    { t: 'Busy day = minimum plan', d: '30 minutes: reviews, listening, one shadowing round. It counts.' },
    { t: 'Sick or travelling', d: 'Listening only (a podcast in your ears) still counts as a minimum day.' },
    { t: 'Comprehension over coverage', d: 'If content makes sense below about 70%, it is too hard. Drop a level; do not push through with a dictionary.' }
  ];

  XE.data.longTerm = [
    { t: 'Monthly self-test', d: 'On the 1st of each month: record a 2-minute monologue, run the tone pair quiz, note your word count. Compare with last month in your log notes.' },
    { t: 'Input hours', d: 'Track listening hours. A rough target is 300 hours of understandable Chinese by month 12. That, more than anything, decides your listening level.' },
    { t: 'Tutors from month 2', d: 'Two 30-minute sessions a week in Stage 1–2, three in Stage 3+. Tutors give you the one thing apps cannot: real-time conversation and correction.' },
    { t: 'Shift the ratio', d: 'Stages 0–1 are about 60% structured study and 40% input. By Stage 3 flip it: 30% study, 70% input and conversation.' },
    { t: 'Move life into Chinese', d: 'From Stage 3, switch hobbies into Chinese: YouTube in Chinese, recipes, games, phone language.' },
    { t: 'Exams are a thermometer', d: 'An HSK mock test every quarter shows gaps. Never let exam prep replace listening and speaking.' },
    { t: 'Back up weekly', d: 'Your history lives in this browser. Export or sync to GitHub every Sunday so you never lose it.' }
  ];
})(window.XE);
