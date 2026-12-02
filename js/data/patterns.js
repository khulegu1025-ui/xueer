/* Sentence patterns by stage and a survival phrase bank. Each example: [hanzi, pinyin, English]. */
(function (XE) {
  function P(stage, form, note, ex) { return { stage: stage, form: form, note: note, ex: ex }; }

  XE.data.patterns = [
    P(1, 'A 是 B', 'Links two nouns: "A is B". Never use 是 before an adjective.', [
      ['我是学生。', 'Wǒ shì xuésheng.', 'I am a student.'],
      ['她不是老师。', 'Tā bú shì lǎoshī.', 'She is not a teacher.']]),
    P(1, 'Subject + 很 + adjective', 'Adjectives work like verbs. 很 is usually there even when you do not mean "very".', [
      ['我很忙。', 'Wǒ hěn máng.', 'I am busy.'],
      ['今天很冷。', 'Jīntiān hěn lěng.', 'It is cold today.']]),
    P(1, '… 吗？', 'Add 吗 to any statement to make a yes/no question.', [
      ['你是中国人吗？', 'Nǐ shì Zhōngguórén ma?', 'Are you Chinese?'],
      ['你喜欢喝茶吗？', 'Nǐ xǐhuan hē chá ma?', 'Do you like tea?']]),
    P(1, 'Question words stay in place', 'Put 什么, 谁, 哪儿 exactly where the answer would go.', [
      ['你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'What is your name?'],
      ['你住在哪儿？', 'Nǐ zhù zài nǎr?', 'Where do you live?']]),
    P(1, '…，你呢？', '"And you?" Bounces the same question back.', [
      ['我很好，你呢？', 'Wǒ hěn hǎo, nǐ ne?', 'I am fine, and you?'],
      ['我喝咖啡，你呢？', 'Wǒ hē kāfēi, nǐ ne?', 'I will have coffee, what about you?']]),
    P(1, '不 or 没', '不 for habits, the present and the future; 没 for the past and for 有.', [
      ['我不喝咖啡。', 'Wǒ bù hē kāfēi.', 'I do not drink coffee.'],
      ['我昨天没去。', 'Wǒ zuótiān méi qù.', 'I did not go yesterday.']]),
    P(1, 'A 的 B', 'Possession and description: the describer comes first.', [
      ['这是我妈妈的书。', 'Zhè shì wǒ māma de shū.', 'This is my mum\'s book.'],
      ['我喜欢红的。', 'Wǒ xǐhuan hóng de.', 'I like the red one.']]),
    P(1, 'Subject + time + place + verb', 'Word order is fixed: when and where come before the action.', [
      ['我明天在家学习汉语。', 'Wǒ míngtiān zài jiā xuéxí Hànyǔ.', 'Tomorrow I will study Chinese at home.'],
      ['我们晚上七点吃饭。', 'Wǒmen wǎnshang qī diǎn chīfàn.', 'We eat at seven in the evening.']]),
    P(1, '在 + place', 'Being somewhere, or doing something somewhere.', [
      ['我在学校。', 'Wǒ zài xuéxiào.', 'I am at school.'],
      ['他在饭店工作。', 'Tā zài fàndiàn gōngzuò.', 'He works in a restaurant.']]),
    P(1, '有', '"To have" and "there is".', [
      ['我有一个哥哥。', 'Wǒ yǒu yí ge gēge.', 'I have an older brother.'],
      ['学校旁边有一个超市。', 'Xuéxiào pángbiān yǒu yí ge chāoshì.', 'There is a supermarket next to the school.']]),
    P(1, 'Number + measure word + noun', 'You cannot say "three book": a measure word always sits in between.', [
      ['三本书', 'sān běn shū', 'three books'],
      ['这件衣服', 'zhè jiàn yīfu', 'this piece of clothing']]),
    P(1, '想 / 要 + verb', '想 = would like to; 要 = want to, going to (stronger).', [
      ['我想喝水。', 'Wǒ xiǎng hē shuǐ.', 'I would like to drink some water.'],
      ['我要一杯咖啡。', 'Wǒ yào yì bēi kāfēi.', 'I want a cup of coffee.']]),
    P(1, '会 / 能 / 可以', '会 = learned skill; 能 = physically able; 可以 = allowed.', [
      ['我会说一点儿汉语。', 'Wǒ huì shuō yìdiǎnr Hànyǔ.', 'I can speak a little Chinese.'],
      ['我可以坐这儿吗？', 'Wǒ kěyǐ zuò zhèr ma?', 'May I sit here?']]),
    P(1, 'Verb + 了', 'The action is completed, or a situation has changed.', [
      ['我买了两本书。', 'Wǒ mǎi le liǎng běn shū.', 'I bought two books.'],
      ['他已经走了。', 'Tā yǐjīng zǒu le.', 'He has already left.']]),
    P(1, '太 … 了', '"Too …" or "so …!"', [
      ['太贵了！', 'Tài guì le!', 'Too expensive!'],
      ['这个菜太好吃了。', 'Zhège cài tài hǎochī le.', 'This dish is so good.']]),
    P(1, '… 吧', 'Makes a suggestion, or asks for confirmation.', [
      ['我们走吧。', 'Wǒmen zǒu ba.', 'Let\'s go.'],
      ['你是老师吧？', 'Nǐ shì lǎoshī ba?', 'You are a teacher, right?']]),
    P(1, 'Verb + 一下', 'Softens a request: "just a moment", "have a quick look".', [
      ['请等一下。', 'Qǐng děng yíxià.', 'Please wait a moment.'],
      ['我看一下。', 'Wǒ kàn yíxià.', 'Let me have a look.']]),
    P(1, 'Verb + 过', 'Experience: "have ever done".', [
      ['我去过北京。', 'Wǒ qù guo Běijīng.', 'I have been to Beijing.'],
      ['你吃过饺子吗？', 'Nǐ chī guo jiǎozi ma?', 'Have you ever eaten dumplings?']]),
    P(1, '(正)在 + verb (+ 呢)', 'Action in progress.', [
      ['我正在吃饭呢。', 'Wǒ zhèngzài chīfàn ne.', 'I am eating right now.'],
      ['他在看电视。', 'Tā zài kàn diànshì.', 'He is watching TV.']]),
    P(1, 'A 比 B + adjective', 'Comparison. Do not add 很 after 比.', [
      ['今天比昨天冷。', 'Jīntiān bǐ zuótiān lěng.', 'Today is colder than yesterday.'],
      ['他比我高一点儿。', 'Tā bǐ wǒ gāo yìdiǎnr.', 'He is a bit taller than me.']]),
    P(1, '因为 …，所以 …', 'Because …, so …', [
      ['因为下雨，所以我没去。', 'Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.', 'Because it rained, I did not go.']]),
    P(1, '是 … 的', 'Highlights when, where or how a past action happened.', [
      ['我是去年来的。', 'Wǒ shì qùnián lái de.', 'I came last year.'],
      ['你是怎么来的？', 'Nǐ shì zěnme lái de?', 'How did you get here?']]),
    P(1, 'Verb + 得 + description', 'How well an action is done.', [
      ['他说得很快。', 'Tā shuō de hěn kuài.', 'He speaks fast.'],
      ['你汉语说得很好！', 'Nǐ Hànyǔ shuō de hěn hǎo!', 'You speak Chinese well!']]),

    P(2, '虽然 …，但是 …', 'Although …, (but) …. English drops the "but"; Chinese keeps it.', [
      ['虽然很累，但是我很高兴。', 'Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.', 'Although I am tired, I am happy.']]),
    P(2, '如果 …，就 …', 'If …, then …', [
      ['如果明天下雨，我们就不去了。', 'Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.', 'If it rains tomorrow, we will not go.']]),
    P(2, '把 + object + verb + result', 'Moves the object forward to say what you did to it.', [
      ['请把门关上。', 'Qǐng bǎ mén guān shang.', 'Please close the door.'],
      ['我把作业做完了。', 'Wǒ bǎ zuòyè zuò wán le.', 'I finished my homework.']]),
    P(2, '被', 'Passive, often for something unpleasant.', [
      ['我的手机被他拿走了。', 'Wǒ de shǒujī bèi tā ná zǒu le.', 'My phone was taken by him.']]),
    P(2, 'Verb + result (完 / 好 / 到 / 懂)', 'Says whether the action succeeded.', [
      ['我听懂了。', 'Wǒ tīng dǒng le.', 'I understood (what I heard).'],
      ['你找到了吗？', 'Nǐ zhǎo dào le ma?', 'Did you find it?']]),
    P(2, 'Verb + direction (来 / 去)', '来 = towards the speaker, 去 = away.', [
      ['他走进来了。', 'Tā zǒu jìnlai le.', 'He walked in.'],
      ['请拿出来。', 'Qǐng ná chūlai.', 'Please take it out.']]),
    P(2, '越来越 + adjective', 'More and more …', [
      ['天气越来越冷了。', 'Tiānqì yuè lái yuè lěng le.', 'The weather is getting colder and colder.'],
      ['我的汉语越来越好。', 'Wǒ de Hànyǔ yuè lái yuè hǎo.', 'My Chinese is getting better and better.']]),
    P(2, '一边 … 一边 …', 'Doing two things at once.', [
      ['他一边吃饭一边看手机。', 'Tā yìbiān chīfàn yìbiān kàn shǒujī.', 'He looks at his phone while eating.']]),
    P(2, '除了 … 以外，还 / 都 …', 'Besides … (还) or except … (都).', [
      ['除了中文以外，我还学英语。', 'Chúle Zhōngwén yǐwài, wǒ hái xué Yīngyǔ.', 'Besides Chinese, I also study English.']]),
    P(2, '又 … 又 …', 'Both … and …', [
      ['这个苹果又大又甜。', 'Zhège píngguǒ yòu dà yòu tián.', 'This apple is big and sweet.']]),
    P(2, 'A 跟 B 一样', 'A is the same as B.', [
      ['我跟你一样高。', 'Wǒ gēn nǐ yíyàng gāo.', 'I am as tall as you.']]),
    P(2, '先 …，然后 …', 'First …, then …', [
      ['我先洗澡，然后睡觉。', 'Wǒ xiān xǐzǎo, ránhòu shuìjiào.', 'I shower first, then go to bed.']]),
    P(2, 'Verb + 不 + result', 'Cannot manage to …', [
      ['我听不懂。', 'Wǒ tīng bu dǒng.', 'I cannot understand (what I hear).'],
      ['太多了，我吃不完。', 'Tài duō le, wǒ chī bu wán.', 'It is too much, I cannot finish it.']]),
    P(2, 'Verb + 着', 'A continuing state, or the manner of an action.', [
      ['门开着。', 'Mén kāi zhe.', 'The door is open.'],
      ['他笑着说：“没问题。”', 'Tā xiào zhe shuō: “Méi wèntí.”', 'He said with a smile: "No problem."']]),

    P(3, '不但 …，而且 …', 'Not only …, but also …', [
      ['她不但会说汉语，而且说得很好。', 'Tā búdàn huì shuō Hànyǔ, érqiě shuō de hěn hǎo.', 'She not only speaks Chinese, she speaks it well.']]),
    P(3, '只要 …，就 …', 'As long as …, then …', [
      ['只要每天练习，你就会进步。', 'Zhǐyào měitiān liànxí, nǐ jiù huì jìnbù.', 'As long as you practise every day, you will improve.']]),
    P(3, '连 … 都 / 也 …', 'Even …', [
      ['他连一个字都不认识。', 'Tā lián yí ge zì dōu bú rènshi.', 'He cannot even recognise one character.']]),
    P(3, '即使 …，也 …', 'Even if …', [
      ['即使很忙，我也每天学习。', 'Jíshǐ hěn máng, wǒ yě měitiān xuéxí.', 'Even when I am busy, I study every day.']]),
    P(3, '无论 …，都 …', 'No matter …', [
      ['无论多难，我都不放弃。', 'Wúlùn duō nán, wǒ dōu bú fàngqì.', 'No matter how hard it is, I will not give up.']]),
    P(3, '对 … 来说', 'For … / as far as … is concerned.', [
      ['对我来说，声调最难。', 'Duì wǒ lái shuō, shēngdiào zuì nán.', 'For me, tones are the hardest.']]),
    P(3, '一 … 就 …', 'As soon as …', [
      ['我一到家就睡觉了。', 'Wǒ yí dào jiā jiù shuìjiào le.', 'I went to sleep as soon as I got home.']]),
    P(3, '差点儿', 'Almost (something happened).', [
      ['我差点儿迟到。', 'Wǒ chàdiǎnr chídào.', 'I was almost late.']]),

    P(4, '既然 …，就 …', 'Since … (already true), then …', [
      ['既然你来了，就一起吃饭吧。', 'Jìrán nǐ lái le, jiù yìqǐ chīfàn ba.', 'Since you are here, let\'s eat together.']]),
    P(4, '与其 …，不如 …', 'Rather than …, better to …', [
      ['与其在家玩手机，不如出去走走。', 'Yǔqí zài jiā wán shǒujī, bùrú chūqu zǒuzou.', 'Rather than playing on your phone at home, go out for a walk.']]),
    P(4, '之所以 …，是因为 …', 'The reason … is that …', [
      ['我之所以学中文，是因为我喜欢中国文化。', 'Wǒ zhīsuǒyǐ xué Zhōngwén, shì yīnwèi wǒ xǐhuan Zhōngguó wénhuà.', 'The reason I study Chinese is that I love Chinese culture.']]),
    P(4, '何况', 'Let alone …', [
      ['这个问题老师都不会，何况我呢？', 'Zhège wèntí lǎoshī dōu bú huì, hékuàng wǒ ne?', 'Even the teacher cannot solve this, let alone me.']]),

    // Patterns you will use at work
    P(3, '把 A 改成 B', 'Change A into B. The 把 sentence you will say most often at work.', [
      ['我把超时时间改成了五秒。', 'Wǒ bǎ chāoshí shíjiān gǎichéng le wǔ miǎo.', 'I changed the timeout to five seconds.'],
      ['能不能把这个函数拆成两个？', 'Néng bu néng bǎ zhège hánshù chāichéng liǎng ge?', 'Could you split this function into two?']]),
    P(3, '能不能 … ？', 'Could you …? The softest way to ask a colleague for something.', [
      ['你能不能帮我看一下这个报错？', 'Nǐ néng bu néng bāng wǒ kàn yíxià zhège bàocuò?', 'Could you help me look at this error?']]),
    P(3, '… 的话', 'If … (spoken). Put it at the end of the condition.', [
      ['有问题的话，随时找我。', 'Yǒu wèntí dehuà, suíshí zhǎo wǒ.', 'If there are any problems, find me any time.']]),
    P(3, '根据 …', 'According to; based on. Reports and specs use it constantly.', [
      ['根据日志，问题是从昨天晚上开始的。', 'Gēnjù rìzhì, wèntí shì cóng zuótiān wǎnshang kāishǐ de.', 'According to the logs, the problem started last night.']]),
    P(3, '由于 …，…', 'Because of … The written, formal "because" of reports and emails.', [
      ['由于测试环境不稳定，上线时间推迟了一天。', 'Yóuyú cèshì huánjìng bù wěndìng, shàngxiàn shíjiān tuīchí le yì tiān.', 'Because the test environment was unstable, the release was pushed back a day.']]),
    P(4, '为了 …，…', 'In order to … Purpose first, then what you did.', [
      ['为了提高性能，我们加了一层缓存。', 'Wèile tígāo xìngnéng, wǒmen jiā le yì céng huǎncún.', 'To improve performance, we added a cache layer.']]),
    P(4, '通过 …', 'By means of; through. How you got a result. Essential in interviews.', [
      ['我们通过重构，把响应时间降到了两百毫秒。', 'Wǒmen tōngguò chónggòu, bǎ xiǎngyìng shíjiān jiàngdào le liǎngbǎi háomiǎo.', 'Through refactoring, we brought response time down to 200 milliseconds.']]),
    P(4, '一旦 …，就 …', 'Once … (then …). For risks and consequences.', [
      ['一旦数据库挂了，整个系统就不能用了。', 'Yídàn shùjùkù guà le, zhěnggè xìtǒng jiù bù néng yòng le.', 'Once the database goes down, the whole system is unusable.']]),
    P(4, '建议 …', 'I suggest … In a review, suggest instead of reject.', [
      ['我建议先加个开关，出问题可以马上关掉。', 'Wǒ jiànyì xiān jiā ge kāiguān, chū wèntí kěyǐ mǎshàng guāndiào.', 'I suggest adding a switch first, so we can turn it off at once if something goes wrong.']])
  ];

  /* Phrases for every conversation (Stage 0–1 shadowing). */
  XE.data.phrases = [
    ['你好，很高兴认识你。', 'Nǐ hǎo, hěn gāoxìng rènshi nǐ.', 'Hello, nice to meet you.'],
    ['我在学中文。', 'Wǒ zài xué Zhōngwén.', 'I am learning Chinese.'],
    ['我学中文学了八个月了。', 'Wǒ xué Zhōngwén xué le bā ge yuè le.', 'I have been learning Chinese for eight months.'],
    ['我的中文不太好。', 'Wǒ de Zhōngwén bú tài hǎo.', 'My Chinese is not very good.'],
    ['请说慢一点儿。', 'Qǐng shuō màn yìdiǎnr.', 'Please speak a bit more slowly.'],
    ['请再说一遍。', 'Qǐng zài shuō yí biàn.', 'Please say that again.'],
    ['这个用中文怎么说？', 'Zhège yòng Zhōngwén zěnme shuō?', 'How do you say this in Chinese?'],
    ['这是什么意思？', 'Zhè shì shénme yìsi?', 'What does this mean?'],
    ['我听不懂。', 'Wǒ tīng bu dǒng.', 'I do not understand (what I hear).'],
    ['你说得太快了。', 'Nǐ shuō de tài kuài le.', 'You are speaking too fast.'],
    ['没问题。', 'Méi wèntí.', 'No problem.'],
    ['多少钱？', 'Duōshao qián?', 'How much is it?'],
    ['洗手间在哪儿？', 'Xǐshǒujiān zài nǎr?', 'Where is the toilet?'],
    ['我要这个。', 'Wǒ yào zhège.', 'I want this one.'],
    ['可以便宜一点儿吗？', 'Kěyǐ piányi yìdiǎnr ma?', 'Can you make it a bit cheaper?'],
    ['我每天学习一个半小时。', 'Wǒ měitiān xuéxí yí ge bàn xiǎoshí.', 'I study for an hour and a half every day.'],
    ['我觉得很有意思。', 'Wǒ juéde hěn yǒu yìsi.', 'I think it is very interesting.'],
    ['你周末做什么？', 'Nǐ zhōumò zuò shénme?', 'What do you do at the weekend?'],
    ['我喜欢听音乐和看电影。', 'Wǒ xǐhuan tīng yīnyuè hé kàn diànyǐng.', 'I like listening to music and watching films.'],
    ['今天天气怎么样？', 'Jīntiān tiānqì zěnmeyàng?', 'How is the weather today?'],
    ['不好意思，我迟到了。', 'Bù hǎoyìsi, wǒ chídào le.', 'Sorry, I am late.'],
    ['我们一起去吧。', 'Wǒmen yìqǐ qù ba.', 'Let\'s go together.'],
    ['我想去北京旅游。', 'Wǒ xiǎng qù Běijīng lǚyóu.', 'I would like to travel to Beijing.'],
    ['谢谢你的帮助。', 'Xièxie nǐ de bāngzhù.', 'Thank you for your help.']
  ];
})(window.XE);
