/* Working as an engineer and living in China: phrase banks, how engineers really talk,
   interview questions, and the career deliverables that track job readiness.
   Each phrase: [hanzi, pinyin, English]. */
(function (XE) {
  function G(id, kind, stage, en, zh, note, items) { return { id: id, kind: kind, stage: stage, en: en, zh: zh, note: note, items: items }; }

  XE.data.workPhrases = [
    G('standup', 'work', 3, 'Stand-up', '站会', 'Three parts, every day: done, next, blocked. Short sentences are normal here.', [
      ['昨天我把这个功能做完了。', 'Zuótiān wǒ bǎ zhège gōngnéng zuòwán le.', 'Yesterday I finished this feature.'],
      ['今天我打算继续修这个问题。', 'Jīntiān wǒ dǎsuàn jìxù xiū zhège wèntí.', 'Today I plan to keep fixing this issue.'],
      ['目前没有什么问题。', 'Mùqián méiyǒu shénme wèntí.', 'No blockers at the moment.'],
      ['我这边卡住了，需要后端帮忙。', 'Wǒ zhèbiān kǎzhù le, xūyào hòuduān bāngmáng.', 'I am stuck on my side and need help from the back end.'],
      ['这个任务可能要延期一两天。', 'Zhège rènwu kěnéng yào yánqī yì liǎng tiān.', 'This task may slip by a day or two.']]),
    G('meeting', 'work', 3, 'Meetings', '开会', 'The first two lines are the most useful sentences you will say in your first months.', [
      ['不好意思，我没听清楚，能再说一遍吗？', 'Bù hǎoyìsi, wǒ méi tīng qīngchu, néng zài shuō yí biàn ma?', 'Sorry, I did not catch that. Could you say it again?'],
      ['我补充一点。', 'Wǒ bǔchōng yì diǎn.', 'Let me add one point.'],
      ['我同意你的看法，不过我有一个担心。', 'Wǒ tóngyì nǐ de kànfǎ, búguò wǒ yǒu yí ge dānxīn.', 'I agree with you, but I have one concern.'],
      ['这个问题我们会后再讨论吧。', 'Zhège wèntí wǒmen huìhòu zài tǎolùn ba.', 'Let\'s discuss this after the meeting.'],
      ['我们先对齐一下目标。', 'Wǒmen xiān duìqí yíxià mùbiāo.', 'Let\'s first agree on the goal.'],
      ['谁来负责这个？什么时候能完成？', 'Shéi lái fùzé zhège? Shénme shíhou néng wánchéng?', 'Who owns this? When can it be done?']]),
    G('help', 'work', 3, 'Asking for help', '求助', 'Open politely, ask one clear question, thank properly. Colleagues help people who make it easy.', [
      ['打扰一下，你现在方便吗？', 'Dǎrǎo yíxià, nǐ xiànzài fāngbiàn ma?', 'Sorry to bother you. Is now a good time?'],
      ['我想请教你一个问题。', 'Wǒ xiǎng qǐngjiào nǐ yí ge wèntí.', 'I would like to ask you something.'],
      ['这个报错是什么意思？', 'Zhège bàocuò shì shénme yìsi?', 'What does this error mean?'],
      ['你能帮我看一下这段代码吗？', 'Nǐ néng bāng wǒ kàn yíxià zhè duàn dàimǎ ma?', 'Could you look at this code for me?'],
      ['麻烦你了，太感谢了！', 'Máfan nǐ le, tài gǎnxiè le!', 'Sorry for the trouble, thanks so much!']]),
    G('review', 'work', 4, 'Code review', '代码审查', 'Ask why before saying wrong. Suggest rather than order.', [
      ['这里为什么要这样写？', 'Zhèlǐ wèishénme yào zhèyàng xiě?', 'Why is this written this way?'],
      ['这个地方可以简单一点儿。', 'Zhège dìfang kěyǐ jiǎndān yìdiǎnr.', 'This part could be simpler.'],
      ['有测试用例吗？', 'Yǒu cèshì yònglì ma?', 'Are there test cases?'],
      ['我已经改好了，麻烦再看一下。', 'Wǒ yǐjīng gǎihǎo le, máfan zài kàn yíxià.', 'I have made the changes. Could you take another look?'],
      ['没问题，可以合并了。', 'Méi wèntí, kěyǐ hébìng le.', 'Looks good, it can be merged.']]),
    G('im', 'work', 3, 'Chat and email', '消息', 'Most work talk in China happens in group chats (WeChat Work, DingTalk, Feishu). Reply fast, even if only with 收到.', [
      ['收到，我马上处理。', 'Shōudào, wǒ mǎshàng chǔlǐ.', 'Got it, I will deal with it right away.'],
      ['好的，我看一下，晚点儿回复你。', 'Hǎo de, wǒ kàn yíxià, wǎn diǎnr huífù nǐ.', 'OK, I will take a look and get back to you later.'],
      ['文档已经发到群里了，请查收。', 'Wéndàng yǐjīng fādào qún li le, qǐng cháshōu.', 'The document is in the group chat. Please check it.'],
      ['辛苦了，谢谢大家！', 'Xīnkǔ le, xièxie dàjiā!', 'Thanks for all the work, everyone!'],
      ['我今天身体不舒服，想请一天假。', 'Wǒ jīntiān shēntǐ bù shūfu, xiǎng qǐng yì tiān jià.', 'I am not feeling well today and would like to take a day off.']]),
    G('smalltalk', 'work', 2, 'Small talk with colleagues', '聊天', 'Lunch is where you make friends at work. These open every conversation.', [
      ['周末过得怎么样？', 'Zhōumò guò de zěnmeyàng?', 'How was your weekend?'],
      ['中午一起吃饭吗？', 'Zhōngwǔ yìqǐ chīfàn ma?', 'Lunch together?'],
      ['你老家是哪儿的？', 'Nǐ lǎojiā shì nǎr de?', 'Where is your hometown?'],
      ['最近忙吗？', 'Zuìjìn máng ma?', 'Busy lately?'],
      ['今天又要加班吗？', 'Jīntiān yòu yào jiābān ma?', 'Working late again today?']]),

    G('home', 'life', 2, 'Renting and repairs', '租房', 'Learn these before you look for a flat. Agents talk fast and expect you to know the terms.', [
      ['我想租一套一室一厅的房子。', 'Wǒ xiǎng zū yí tào yì shì yì tīng de fángzi.', 'I would like to rent a one-bedroom flat.'],
      ['房租每个月多少钱？包括物业费吗？', 'Fángzū měi ge yuè duōshao qián? Bāokuò wùyèfèi ma?', 'How much is the monthly rent? Does it include the property fee?'],
      ['我家的空调坏了，什么时候能来修？', 'Wǒ jiā de kōngtiáo huài le, shénme shíhou néng lái xiū?', 'My air conditioner is broken. When can someone come to fix it?'],
      ['卫生间漏水了。', 'Wèishēngjiān lòushuǐ le.', 'The bathroom is leaking.'],
      ['水电费怎么交？', 'Shuǐdiànfèi zěnme jiāo?', 'How do I pay the water and electricity bills?']]),
    G('doctor', 'life', 2, 'At the doctor', '看病', 'Hospitals are registration first (挂号), then the doctor, then pay, then pick up medicine.', [
      ['我发烧了，嗓子很疼。', 'Wǒ fāshāo le, sǎngzi hěn téng.', 'I have a fever and a sore throat.'],
      ['我对青霉素过敏。', 'Wǒ duì qīngméisù guòmǐn.', 'I am allergic to penicillin.'],
      ['这个药一天吃几次？', 'Zhège yào yì tiān chī jǐ cì?', 'How many times a day do I take this?'],
      ['在哪儿挂号？', 'Zài nǎr guàhào?', 'Where do I register?'],
      ['我需要请病假，能开个证明吗？', 'Wǒ xūyào qǐng bìngjià, néng kāi ge zhèngmíng ma?', 'I need sick leave. Could you write me a certificate?']]),
    G('money', 'life', 1, 'Bank and phone', '银行和手机', 'A local bank card and phone number unlock everything else: payments, delivery apps, ride-hailing.', [
      ['我想办一张银行卡。', 'Wǒ xiǎng bàn yì zhāng yínhángkǎ.', 'I would like to get a bank card.'],
      ['需要带护照吗？', 'Xūyào dài hùzhào ma?', 'Do I need to bring my passport?'],
      ['可以用微信付吗？', 'Kěyǐ yòng Wēixìn fù ma?', 'Can I pay with WeChat?'],
      ['我的手机没流量了，在哪儿充值？', 'Wǒ de shǒujī méi liúliàng le, zài nǎr chōngzhí?', 'My phone is out of data. Where can I top up?'],
      ['我忘记密码了。', 'Wǒ wàngjì mìmǎ le.', 'I forgot my password.']]),
    G('food', 'life', 1, 'Food and delivery', '吃饭和外卖', 'You will say the second line every week.', [
      ['有什么推荐的吗？', 'Yǒu shénme tuījiàn de ma?', 'What do you recommend?'],
      ['少放辣，不要香菜。', 'Shǎo fàng là, bú yào xiāngcài.', 'Not too spicy, and no coriander.'],
      ['这个打包，谢谢。', 'Zhège dǎbāo, xièxie.', 'I will take this to go, thanks.'],
      ['我点的外卖怎么还没到？', 'Wǒ diǎn de wàimài zěnme hái méi dào?', 'Why has my takeaway not arrived yet?'],
      ['服务员，买单！', 'Fúwùyuán, mǎidān!', 'Excuse me, the bill please!']])
  ];

  /* How engineers in Chinese tech companies actually talk: process words, slang and mixed English. */
  XE.data.techTalk = [
    { zh: '提需求', py: 'tí xūqiú', en: 'to raise a requirement', note: 'Product managers 提需求. Engineers then estimate (评估) and schedule (排期) them.' },
    { zh: '迭代', py: 'diédài', en: 'iteration; sprint', note: 'Agile teams call a sprint 一个迭代.' },
    { zh: '排期', py: 'páiqī', en: 'to schedule work', note: '这个需求排到下个迭代: this goes into the next sprint.' },
    { zh: '提测', py: 'tícè', en: 'to hand over to QA', note: 'When development is done you 提测, then QA tests it.' },
    { zh: '联调', py: 'liántiáo', en: 'front-end and back-end integration testing', note: 'Usually the busiest days before a release.' },
    { zh: '发版', py: 'fābǎn', en: 'to ship a release', note: '今晚发版: we ship tonight. Also 上线 (go live).' },
    { zh: '灰度', py: 'huīdù', en: 'gradual rollout; canary release', note: '灰度发布: release to a small share of users first.' },
    { zh: '兜底', py: 'dōudǐ', en: 'fallback; to cover the worst case', note: '兜底方案: the fallback plan.' },
    { zh: '降级', py: 'jiàngjí', en: 'graceful degradation', note: 'Turn off non-essential features to keep the core working.' },
    { zh: '埋点', py: 'máidiǎn', en: 'event tracking (analytics)', note: 'Adding tracking events to a page or feature.' },
    { zh: '踩坑', py: 'cǎikēng', en: 'to hit a pitfall', note: '我踩过这个坑: I have been bitten by this before.' },
    { zh: '背锅', py: 'bēiguō', en: 'to take the blame', note: 'Literally "carry the wok". Informal and often a joke.' },
    { zh: '摸鱼', py: 'mōyú', en: 'to slack off', note: 'Informal. Common in jokes about work.' },
    { zh: '内卷', py: 'nèijuǎn', en: 'involution; pointless overwork competition', note: 'Everyone works harder and nobody gets ahead.' },
    { zh: '码农', py: 'mǎnóng', en: 'code farmer (self-mocking word for programmer)', note: 'Engineers use it about themselves.' },
    { zh: '对齐', py: 'duìqí', en: 'to align; to get on the same page', note: 'Corporate jargon. You will hear it daily.' },
    { zh: '抓手', py: 'zhuāshǒu', en: 'a handle on a problem; lever', note: 'Classic internet-company jargon (互联网黑话). Know it; use sparingly.' },
    { zh: '闭环', py: 'bìhuán', en: 'closed loop; following through to the end', note: 'Also jargon: 这个事情要形成闭环.' },
    { zh: '颗粒度', py: 'kēlìdù', en: 'granularity; level of detail', note: '颗粒度太粗: not detailed enough.' },
    { zh: '修bug', py: 'xiū bug', en: 'to fix a bug', note: 'Engineers mix English freely: bug, PR, log, API, deploy.' },
    { zh: '提PR', py: 'tí PR', en: 'to open a pull request', note: 'Also 提MR (merge request) or 提交合并请求 in formal writing.' },
    { zh: '看一下log', py: 'kàn yíxià log', en: 'to check the logs', note: 'Speech mixes English; written reports usually use 日志.' }
  ];

  /* Questions you will hear in Chinese tech interviews (一面 technical, 二面 deeper, HR面 final). */
  XE.data.interview = [
    ['请简单介绍一下你自己。', 'Qǐng jiǎndān jièshào yíxià nǐ zìjǐ.', 'Please briefly introduce yourself.'],
    ['你为什么想来我们公司？', 'Nǐ wèishénme xiǎng lái wǒmen gōngsī?', 'Why do you want to join us?'],
    ['介绍一个你最熟悉的项目。', 'Jièshào yí ge nǐ zuì shúxī de xiàngmù.', 'Describe the project you know best.'],
    ['你在项目里负责哪部分？', 'Nǐ zài xiàngmù li fùzé nǎ bùfen?', 'Which part were you responsible for?'],
    ['遇到过最难的技术问题是什么？怎么解决的？', 'Yùdào guo zuì nán de jìshù wèntí shì shénme? Zěnme jiějué de?', 'What is the hardest technical problem you have faced, and how did you solve it?'],
    ['进程和线程有什么区别？', 'Jìnchéng hé xiànchéng yǒu shénme qūbié?', 'What is the difference between a process and a thread?'],
    ['数据库索引为什么能提高查询速度？', 'Shùjùkù suǒyǐn wèishénme néng tígāo cháxún sùdù?', 'Why does a database index make queries faster?'],
    ['如果线上出了问题，你会怎么排查？', 'Rúguǒ xiànshàng chū le wèntí, nǐ huì zěnme páichá?', 'If something breaks in production, how do you investigate?'],
    ['你平时怎么学习新技术？', 'Nǐ píngshí zěnme xuéxí xīn jìshù?', 'How do you usually learn new technologies?'],
    ['你的优点和缺点是什么？', 'Nǐ de yōudiǎn hé quēdiǎn shì shénme?', 'What are your strengths and weaknesses?'],
    ['你对加班怎么看？', 'Nǐ duì jiābān zěnme kàn?', 'What is your view on overtime?'],
    ['你期望的薪资是多少？', 'Nǐ qīwàng de xīnzī shì duōshao?', 'What salary are you expecting?'],
    ['你什么时候可以入职？', 'Nǐ shénme shíhou kěyǐ rùzhí?', 'When can you start?'],
    ['你有什么问题想问我们吗？', 'Nǐ yǒu shénme wèntí xiǎng wèn wǒmen ma?', 'Do you have any questions for us?']
  ];

  /* Things you produce on the way to job-ready. Ticked items are stored with the milestones. */
  XE.data.career = [
    { id: 'c-intro', stage: 2, text: 'A 1-minute work self-introduction, corrected and memorised', how: 'Name, role, years, stack, one result, why China. Write it on the Writing page, get it corrected, record it. Re-record every month and keep the best.' },
    { id: 'c-stack', stage: 2, text: 'My own tech stack in Chinese: 30 words I use every day, in review', how: 'Vocabulary → Your words. Your languages, tools, and the things you build. The Software & IT topic has the common ones.' },
    { id: 'c-pitch', stage: 3, text: 'Two projects I can explain for 3 minutes each: problem, my role, solution, result', how: 'The interview scene is a model. Write, correct, then say it aloud with no notes.' },
    { id: 'c-weekly', stage: 3, text: 'Four weekly reports (周报) written in Chinese', how: 'Follow the weekly report scene. Keep them in your journal and get one corrected.' },
    { id: 'c-docs', stage: 3, text: 'Ten technical articles or doc pages read in Chinese', how: 'Juejin, Runoob or the Chinese docs of a framework you know. Knowing the topic makes the Chinese easier.' },
    { id: 'c-leetcode', stage: 3, text: 'Ten problems on LeetCode China solved and explained aloud in Chinese', how: 'Read only the Chinese statement. Explain your approach out loud before you code.' },
    { id: 'c-cv', stage: 4, text: 'A Chinese CV (简历) checked by a native speaker', how: 'Read 20 job ads for your role first and use their words.' },
    { id: 'c-questions', stage: 4, text: 'All 14 interview questions answered aloud and recorded', how: 'Two minutes each. Listen back and fix the answers you got stuck on.' },
    { id: 'c-mock', stage: 4, text: 'Two full mock interviews in Chinese with a tutor', how: 'Send the tutor your CV and the job ad first. Ask for a technical round and an HR round.' },
    { id: 'c-talks', stage: 4, text: 'Five tech talks or meetings in Chinese watched and summarised', how: 'Bilibili tech talks with slides. Write five sentences on each.' }
  ];
})(window.XE);
