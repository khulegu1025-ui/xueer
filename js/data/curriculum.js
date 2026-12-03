/* Curriculum: the destination, the stages that lead to it, daily routines, the 14-day reset, weekly rhythm, long-term strategy. */
(function (XE) {
  XE.data.intensities = {
    minimum: { label: 'Minimum', minutes: 30, note: 'Busy days only. Keeps the chain alive.' },
    standard: { label: 'Standard', minutes: 90, note: 'The default. Real progress, sustainable for years.' },
    intensive: { label: 'Intensive', minutes: 150, note: 'Weekends, holidays, or a sprint month.' }
  };

  /* The destination every stage leads to. */
  XE.data.destination = {
    stage: 4,
    zh: '用中文工作和生活',
    en: 'Work as an IT engineer and live in China, in Mandarin',
    level: 'About HSK 5 (HSK 3.0 level 5) and CEFR B2',
    hours: 1500,
    why: 'About 1,500 hours of study and practice. At 90 minutes a day that is roughly 2¾ years; at 2½ hours a day, about 20 months. Living or working in Chinese adds hours you do not have to schedule, and shortens it.'
  };

  /* Where study time goes. Every plan block and every logged extra counts towards one of these. */
  XE.data.skills = {
    listen: { en: 'Listening', zh: '听', note: 'Videos, podcasts, shows, meetings' },
    speak: { en: 'Speaking', zh: '说', note: 'Sounds, shadowing, scenes, tutors, talking at work' },
    read: { en: 'Reading', zh: '读', note: 'Texts, readers, articles, docs' },
    write: { en: 'Writing', zh: '写', note: 'Journal, messages, reports' },
    study: { en: 'Words and characters', zh: '记', note: 'Reviews, new words, characters' }
  };

  /* Stages are the milestones of the path. hours and skills are cumulative targets (hours) for the end of the stage.
     checks: area = life | work | skill; auto = measured for you ({ m: words | chars | listen | speak | read | write | hours | pairs, n }). */
  XE.data.stages = [
    {
      id: 0, zh: '打基础', en: 'Sound reset', when: 'Weeks 1–2', hours: 20, words: 100, chars: 60,
      skills: { listen: 4, speak: 10, read: 0, write: 1, study: 5 },
      goal: 'Every sound and tone right, so everything you learn later sticks.',
      summary: 'Rebuild the foundation Duolingo skipped: every pinyin sound, the four tones, tone pairs, strokes and the 50 most common components.',
      canDo: ['Read any pinyin syllable aloud correctly', 'Hear and produce the difference between tones in two-syllable words', 'See a new character as 2–3 familiar parts instead of a pile of strokes'],
      checks: [
        { id: 's0-pinyin', area: 'skill', text: 'I can read any pinyin syllable aloud without hesitating' },
        { id: 's0-tones', area: 'skill', text: '80% or more on the tone pairs quiz (after at least 40 answers)', auto: { m: 'pairs', n: 80 } },
        { id: 's0-strokes', area: 'skill', text: 'I know the 8 basic strokes and the stroke-order rules' },
        { id: 's0-components', area: 'skill', text: 'I recognise the 50 most common components' },
        { id: 's0-intro', area: 'work', text: 'I recorded a 1-minute self-introduction, including my job, and listened back' }
      ],
      focus: ['yoyo', 'litao', 'slowclear', 'outlier']
    },
    {
      id: 1, zh: '能生存', en: 'Survival', when: 'Months 1–3', hours: 150, words: 600, chars: 450,
      skills: { listen: 50, speak: 30, read: 20, write: 10, study: 40 },
      goal: 'Get through a day in China on your own.',
      summary: 'Survival Mandarin for life in China: food, taxis, shops, payments, parcels, and introducing yourself and your job. Lots of easy listening, and speaking from the first week.',
      canDo: ['Order food, pay, take a taxi and pick up a parcel in Chinese', 'Introduce yourself and your work as an engineer for two minutes', 'Understand slow, visual stories without English'],
      checks: [
        { id: 's1-words', area: 'skill', text: '600 words in my review deck', auto: { m: 'words', n: 600 } },
        { id: 's1-chars', area: 'skill', text: '450 characters learned', auto: { m: 'chars', n: 450 } },
        { id: 's1-listen-h', area: 'skill', text: '50 hours of listening', auto: { m: 'listen', n: 50 } },
        { id: 's1-food', area: 'life', text: 'I can order a meal, ask what is in a dish and pay, all in Chinese' },
        { id: 's1-taxi', area: 'life', text: 'I can give an address, ask for directions and follow the answer' },
        { id: 's1-numbers', area: 'life', text: 'I understand prices, phone numbers, times and dates at normal speed' },
        { id: 's1-job', area: 'work', text: 'I can introduce myself and my job for two minutes without notes' },
        { id: 's1-listen', area: 'skill', text: 'I understand about 80% of a beginner story video without English' }
      ],
      focus: ['mandarinclick', 'lazychinese', 'alison', 'italki']
    },
    {
      id: 2, zh: '能生活', en: 'Everyday life', when: 'Months 4–10', hours: 450, words: 1300, chars: 800,
      skills: { listen: 180, speak: 80, read: 70, write: 30, study: 90 },
      goal: 'Run your own life in Chinese: home, health, money and small talk.',
      summary: 'Living independently: renting, repairs, the doctor, the bank, phone calls, and small talk with colleagues. Graded readers, two tutor sessions a week, and your first work scenes.',
      canDo: ['Rent a flat and sort out repairs, bills and deliveries', 'See a doctor and explain what is wrong', 'Make small talk with colleagues for 20 minutes without English'],
      checks: [
        { id: 's2-words', area: 'skill', text: '1,300 words in my review deck', auto: { m: 'words', n: 1300 } },
        { id: 's2-chars', area: 'skill', text: '800 characters learned', auto: { m: 'chars', n: 800 } },
        { id: 's2-listen-h', area: 'skill', text: '180 hours of listening', auto: { m: 'listen', n: 180 } },
        { id: 's2-rent', area: 'life', text: 'I can ask about a flat (rent, deposit, bills, repairs) and understand the answers' },
        { id: 's2-doctor', area: 'life', text: 'I can describe symptoms at a clinic or pharmacy and follow the instructions' },
        { id: 's2-phone', area: 'life', text: 'I can handle a short phone call (delivery, landlord, repairs) without English' },
        { id: 's2-smalltalk', area: 'work', text: '20 minutes of small talk with no English: weekend, food, hometown, travel' },
        { id: 's2-im', area: 'work', text: 'I can read and answer everyday chat messages from colleagues without a translator' },
        { id: 's2-reader', area: 'skill', text: 'I finished a graded reader' }
      ],
      focus: ['lazychinese', 'acquire', 'bizchinese', 'mandarincompanion', 'duchinese', 'italki']
    },
    {
      id: 3, zh: '能上班', en: 'Work basics', when: 'Months 11–20', hours: 900, words: 2400, chars: 1200,
      skills: { listen: 360, speak: 170, read: 150, write: 70, study: 150 },
      goal: 'Do your job in Chinese, with some patience from colleagues.',
      summary: 'Workplace Mandarin on a solid base: stand-ups, chat messages, bug reports, weekly reports, and explaining your own projects. Input moves to real speed with Chinese subtitles; three conversations a week.',
      canDo: ['Give a stand-up update and follow a slow meeting', 'Explain a project you built: design, your role, a hard bug', 'Write a weekly report and work messages that need little correction'],
      checks: [
        { id: 's3-words', area: 'skill', text: '2,400 words in my review deck', auto: { m: 'words', n: 2400 } },
        { id: 's3-chars', area: 'skill', text: '1,200 characters learned', auto: { m: 'chars', n: 1200 } },
        { id: 's3-listen-h', area: 'skill', text: '360 hours of listening', auto: { m: 'listen', n: 360 } },
        { id: 's3-standup', area: 'work', text: 'I can give a stand-up update: what I did, what is next, what is blocking me' },
        { id: 's3-explain', area: 'work', text: 'I can explain a project I built for 5 minutes: design, my role, a hard problem' },
        { id: 's3-ticket', area: 'work', text: 'I can read a requirement or bug report in Chinese and restate it in my own words' },
        { id: 's3-weekly', area: 'work', text: 'I wrote a 200-character weekly report that needed only small corrections' },
        { id: 's3-meeting', area: 'work', text: 'I follow a slow meeting or tech talk with Chinese subtitles at 70% or more' },
        { id: 's3-errands', area: 'life', text: 'I handle bank, phone and paperwork errands with no English' }
      ],
      focus: ['mandarincorner', 'dashu', 'bilitech', 'juejin', 'runoob', 'leetcodecn']
    },
    {
      id: 4, zh: '能工作', en: 'Work-ready', when: 'Months 21–33', hours: 1500, words: 3600, chars: 1500,
      skills: { listen: 600, speak: 300, read: 270, write: 110, study: 220 },
      goal: 'Work as an engineer and live in China in Mandarin. About HSK 5, CEFR B2.',
      summary: 'The destination. Normal-speed meetings, code reviews, interviews and technical reading, and anything daily life throws at you on the phone. Speaking becomes natural rather than assembled.',
      canDo: ['Follow a normal-speed team meeting and take part in it', 'Pass a technical interview in Chinese', 'Solve everyday problems by phone and spend an evening with Chinese friends without English'],
      checks: [
        { id: 's4-words', area: 'skill', text: '3,600 words in my review deck', auto: { m: 'words', n: 3600 } },
        { id: 's4-chars', area: 'skill', text: '1,500 characters learned', auto: { m: 'chars', n: 1500 } },
        { id: 's4-listen-h', area: 'skill', text: '600 hours of listening', auto: { m: 'listen', n: 600 } },
        { id: 's4-meeting', area: 'work', text: 'I follow a normal-speed team meeting and can take notes in Chinese' },
        { id: 's4-review', area: 'work', text: 'I can discuss a code review: explain my change, disagree politely, agree a fix' },
        { id: 's4-interview', area: 'work', text: 'I passed a 45-minute mock technical interview in Chinese' },
        { id: 's4-docs', area: 'work', text: 'I read Chinese technical articles with only occasional look-ups' },
        { id: 's4-call', area: 'life', text: 'I can solve everyday problems by phone: landlord, bank, delivery, hospital' },
        { id: 's4-friends', area: 'life', text: 'I spent an evening with Chinese friends or colleagues without switching to English' },
        { id: 's4-hsk', area: 'skill', text: 'Optional: an HSK 5 mock test passed (a thermometer, not the goal)' }
      ],
      focus: ['mandarincorner', 'xiaohuanxi', 'bilitech', 'v2ex', 'nowcoder', 'zhipin']
    },
    {
      id: 5, zh: '更自如', en: 'Beyond', when: 'Year 3 and beyond', hours: 2500, words: 5500, chars: 2500,
      skills: { listen: 1100, speak: 500, read: 500, write: 160, study: 240 },
      goal: 'Professional fluency: lead, present, negotiate. About HSK 6, CEFR C1.',
      summary: 'Past the goal. Lead meetings, give talks, negotiate, read for pleasure. The work is now mostly living in Chinese, plus deliberate polish.',
      canDo: ['Lead a design review and handle disagreement', 'Give a 15-minute tech talk and take questions', 'Negotiate a salary, contract or rent in Chinese'],
      checks: [
        { id: 's5-words', area: 'skill', text: '5,500 words known', auto: { m: 'words', n: 5500 } },
        { id: 's5-lead', area: 'work', text: 'I led a design review or planning meeting in Chinese' },
        { id: 's5-talk', area: 'work', text: 'I gave a 15-minute tech talk in Chinese and answered questions' },
        { id: 's5-negotiate', area: 'life', text: 'I negotiated a salary, contract or rent in Chinese' },
        { id: 's5-native', area: 'skill', text: 'I understand talk shows and podcasts without subtitles' },
        { id: 's5-novel', area: 'skill', text: 'I read a novel for pleasure' }
      ],
      focus: ['yuanzhuo', 'liyongle', 'huixingzhen', 'chaizhidao', 'laogao']
    }
  ];

  /* Daily routine per stage. min = [minimum, standard, intensive] minutes; 0 hides the task at that intensity.
     go = route for the button; bonus = not counted towards the goal. Each block counts towards a skill (see XE.L.SKILL). */
  const T = function (id, title, min, how, go, goLabel) { return { id: id, title: title, min: min, how: how, go: go, goLabel: goLabel }; };
  XE.data.plans = {
    0: [
      T('review', 'Review due cards', [10, 15, 20], 'Do every due card before anything new. Say each word out loud before you reveal it.', '#/review', 'Open review'),
      T('sounds', 'Reset lesson of the day', [10, 20, 35], 'Follow today\'s lesson in the 14-day reset, then drill it in the tone trainer.', '#/plan', 'Open the reset'),
      T('chars', 'New characters', [0, 10, 20], 'Learn 5 core characters: parts, story, air-write, then write from memory 3 times.', '#/hanzi/today', 'Learn today\'s 5'),
      T('words', 'New words', [0, 10, 10], 'Add 10 core words. Say each one 3 times with exaggerated tones.', 'words', 'Add today\'s words'),
      T('listen', 'Listening', [10, 20, 40], 'Slow & Clear Chinese or Mandarin Click beginner stories. Do not translate. Guess from pictures and gestures.', '#/resources', 'Pick a video'),
      T('shadow', 'Shadowing', [0, 10, 15], 'Shadow 5 phrases from the phrase bank. Record once and compare with the model.', '#/speak/shadow', 'Open shadowing'),
      // unlock: the step joins your session once you know this many words (counted from before today).
      Object.assign(T('read', 'Reading', [0, 5, 10], 'A few short sentences made only from words you know, with pinyin. Read along with the audio, then read them aloud on your own. Starts once you know 20 words.', '#/read', 'Open reading'), { unlock: 20 }),
      T('write', 'Writing', [0, 5, 10], 'Type 3 sentences about yourself with the pinyin keyboard.', '#/write', 'Open journal'),
      { id: 'duo', title: 'Duolingo (bonus)', min: [0, 0, 0], how: 'Optional 5–10 minutes on the commute. Keep the streak if you enjoy it, but it never replaces anything above.', bonus: true }
    ],
    1: [
      T('review', 'Review due cards', [15, 15, 20], 'All due cards first. Then turn on production cards for words older than 2 weeks: see English, say the Chinese.', '#/review', 'Open review'),
      T('chars', 'New characters', [0, 10, 15], '5 new characters from your current words: parts, story, air-write, write from memory.', '#/hanzi/today', 'Learn today\'s 5'),
      T('words', 'New words', [0, 10, 15], '10 new words. For each: hear it, say it 3 times, make one sentence out loud.', 'words', 'Add today\'s words'),
      T('listen', 'Comprehensible input', [10, 25, 40], 'Mandarin Click, Lazy Chinese or Alison Mandarin. Rewatching is good. Aim to understand 70–80%.', '#/resources', 'Pick a video'),
      T('shadow', 'Shadowing', [5, 10, 15], '3–5 sentences: listen ×3, mumble along ×3, speak with text, speak without text, record.', '#/speak/shadow', 'Open shadowing'),
      T('scene', 'Life scene', [0, 10, 15], 'One survival scene (taxi, parcel, restaurant): read it, then role-play your part aloud while the app plays the other side. A tutor session counts here.', '#/work', 'Open scenes'),
      T('read', 'Reading', [0, 5, 15], 'One graded text: read, listen, then read aloud.', '#/read', 'Open reading'),
      T('write', 'Writing', [0, 5, 15], 'Journal 3–5 sentences using today\'s words. Get one correction a week.', '#/write', 'Open journal'),
      { id: 'duo', title: 'Duolingo (bonus)', min: [0, 0, 0], how: 'Optional. Commute only.', bonus: true }
    ],
    2: [
      T('review', 'Review due cards', [15, 15, 20], 'Recognition and production cards. If more than 150 are due, skip new words until you are under 100.', '#/review', 'Open review'),
      T('chars', 'New characters', [0, 10, 10], '5 characters a day. Handwrite the ones you need for messages; for the rest, recognition is enough.', '#/hanzi/today', 'Learn today\'s 5'),
      T('words', 'New words and mining', [0, 10, 10], '10 words a day: the Living in China and Office topics, plus words met in what you watched or read, saved with their sentence.', 'words', 'Add today\'s words'),
      T('listen', 'Comprehensible input', [15, 25, 45], 'Lazy Chinese, Acquire Mandarin, Alison Mandarin at normal speed. Add audio-only listening during chores.', '#/resources', 'Pick a video'),
      T('shadow', 'Shadowing', [0, 5, 10], 'Shadow one minute of a video you understood well, or the work phrase bank.', '#/speak/shadow', 'Open shadowing'),
      T('scene', 'Life and work scenes', [0, 10, 15], 'Rent, doctor, first day at work. Role-play until you can say your lines without looking.', '#/work', 'Open scenes'),
      T('speak', 'Speaking', [0, 5, 15], 'Two tutor sessions a week (30 min). Other days: 5 minutes of self-talk or voice messages to a language partner.', '#/resources', 'Find a tutor'),
      T('read', 'Graded reading', [0, 5, 15], 'Mandarin Companion or Du Chinese, without pinyin.', '#/read', 'Open reading'),
      T('write', 'Writing', [0, 5, 10], 'Diary entries and real messages: to a landlord, a colleague, a delivery driver. Correct them with a tutor or the AI prompt.', '#/write', 'Open journal'),
      { id: 'duo', title: 'Duolingo (bonus)', min: [0, 0, 0], how: 'Optional. You will probably outgrow it this stage.', bonus: true }
    ],
    3: [
      T('review', 'Review due cards', [10, 15, 15], 'Your deck is now mostly mined sentences. Keep it lean: delete cards you never need.', '#/review', 'Open review'),
      T('chars', 'Characters', [0, 5, 5], 'Characters now arrive through words. Handwrite only the ones you keep confusing.', '#/hanzi', 'Open trainer'),
      T('words', 'Work words and mining', [0, 10, 10], '10 words a day from the Software & IT and Office topics and from work content, each with its sentence.', 'words', 'Add today\'s words'),
      T('listen', 'Input at real speed', [20, 25, 45], 'Mandarin Corner and Dashu with Chinese subtitles only, plus one Bilibili tech talk a week.', '#/resources', 'Pick content'),
      T('shadow', 'Shadowing', [0, 5, 10], 'One minute of a native speaker, or the meeting and stand-up phrases, aiming at rhythm rather than single tones.', '#/speak/shadow', 'Open shadowing'),
      T('scene', 'Work scenes', [0, 10, 15], 'Stand-up, team chat, incidents, weekly report. Role-play, then change the details to fit your real job.', '#/work', 'Open scenes'),
      T('speak', 'Conversation', [0, 10, 20], 'Three tutor or exchange sessions a week: explain your projects, retell what you watched. Other days, self-talk about your work.', '#/resources', 'Find a tutor'),
      T('read', 'Technical reading', [0, 5, 15], 'Juejin articles, Runoob, Chinese docs for your stack, LeetCode China problems.', '#/resources', 'Pick something'),
      T('write', 'Work writing', [0, 5, 15], 'A weekly report every Friday, chat messages, a bug write-up. Get one corrected a week.', '#/write', 'Open journal')
    ],
    4: [
      T('review', 'Review due cards', [10, 10, 10], 'Short and sharp. Mature cards only need a glance.', '#/review', 'Open review'),
      T('words', 'Mining', [0, 10, 10], 'Mine from meetings, talks, docs and TV. Only words you have met twice.', '#/vocab/add', 'Add your own words'),
      T('listen', 'Native input', [20, 30, 50], 'TV with Chinese subtitles, podcasts, and tech talks at full speed.', '#/resources', 'Pick content'),
      T('shadow', 'Accent polish', [0, 5, 5], 'Shadow a favourite speaker for one minute. Record monthly to compare.', '#/speak/shadow', 'Open shadowing'),
      T('scene', 'Interview and review practice', [0, 10, 15], 'Code review and interview scenes, then one interview question answered aloud and recorded.', '#/work/interview', 'Open interview prep'),
      T('speak', 'Conversation', [0, 15, 25], 'Three sessions a week, including mock interviews and code-review role-plays, plus a 2-minute recorded summary of something you watched.', '#/resources', 'Find a tutor'),
      T('read', 'Reading', [0, 5, 20], 'Technical articles, job ads for your role, and your first native book.', '#/resources', 'Pick something'),
      T('write', 'Writing', [0, 5, 15], 'Design notes, code-review comments, your Chinese CV, 400-character pieces.', '#/write', 'Open journal')
    ],
    5: [
      T('review', 'Review due cards', [10, 10, 10], 'Maintenance only.', '#/review', 'Open review'),
      T('listen', 'Native input', [20, 35, 60], 'Talk shows, lectures, documentaries, without subtitles.', '#/resources', 'Pick content'),
      T('speak', 'Conversation', [0, 20, 30], 'Debates, presentations, negotiations, specialised topics.', '#/resources', 'Find a tutor'),
      T('read', 'Reading', [0, 15, 35], 'Novels and long-form articles for pleasure.', '#/read', 'Reading ladder'),
      T('write', 'Writing', [0, 10, 15], 'Design documents, 800-character essays, translation practice.', '#/write', 'Open journal')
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
    { d: 14, title: 'Exit test', do: 'Tone pairs quiz at 80%. Read 40 random syllables aloud. Write 20 core characters from memory. Record a 1-minute introduction. Pass, and move to Stage 1.', tool: '#/path' }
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
    { t: 'Hours decide the timeline', d: 'About 1,500 hours from here to work-ready. Log every minute, including practice outside this site (Today → Other practice). The Path page turns your hours into a date.' },
    { t: 'Listening is the biggest share', d: 'Aim for 600 hours of understandable Chinese by work-ready. That, more than anything, decides whether you can follow a meeting.' },
    { t: 'Monthly self-test', d: 'On the 1st of each month: record a 2-minute monologue about your work, run the tone pair quiz, note your word count. Compare with last month in your log notes.' },
    { t: 'Tutors from month 2', d: 'Two 30-minute sessions a week in Stages 1–2, three from Stage 3. From Stage 3, choose tutors who do business Chinese and mock interviews.' },
    { t: 'Shift the ratio', d: 'Stages 0–1 are about 60% structured study and 40% input. By Stage 3 flip it: 30% study, 70% input and conversation.' },
    { t: 'Move your work into Chinese', d: 'From Stage 3: read tech articles in Chinese, write your notes and to-do lists in Chinese, follow Chinese engineers online, read job ads for your role.' },
    { t: 'Get to China, or bring China to you', d: 'Living there adds hours of listening and speaking you do not have to schedule. If you cannot move yet, a language partner, a Chinese-speaking project team or regular video calls do part of the same job.' },
    { t: 'Exams are a thermometer', d: 'An HSK 5 mock test around Stage 4 shows gaps. You do not need the certificate to be fluent, but some employers ask for one and it can help with work-permit paperwork, so check current rules when you apply.' },
    { t: 'Back up weekly', d: 'Your history lives in this browser. Export or sync to GitHub every Sunday so you never lose it.' }
  ];
})(window.XE);
