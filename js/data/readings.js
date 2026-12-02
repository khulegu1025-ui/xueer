/* Original graded texts. lines: [hanzi, pinyin, English, speaker?]; gloss: words not in the core list. */
(function (XE) {
  XE.data.readings = [
    {
      id: 'my-day', stage: 1, zh: '我的一天', en: 'My day',
      lines: [
        ['我每天早上七点起床。', 'Wǒ měitiān zǎoshang qī diǎn qǐchuáng.', 'I get up at seven every morning.'],
        ['起床以后，我先喝一杯水，然后吃早饭。', 'Qǐchuáng yǐhòu, wǒ xiān hē yì bēi shuǐ, ránhòu chī zǎofàn.', 'After I get up, I first drink a glass of water, then have breakfast.'],
        ['早饭我常常吃面包和鸡蛋。', 'Zǎofàn wǒ chángcháng chī miànbāo hé jīdàn.', 'For breakfast I often have bread and eggs.'],
        ['八点半我去上班。', 'Bā diǎn bàn wǒ qù shàngbān.', 'At half past eight I go to work.'],
        ['我坐地铁去公司，要三十分钟。', 'Wǒ zuò dìtiě qù gōngsī, yào sānshí fēnzhōng.', 'I take the metro to the office. It takes thirty minutes.'],
        ['在地铁上，我听中文。', 'Zài dìtiě shang, wǒ tīng Zhōngwén.', 'On the metro, I listen to Chinese.'],
        ['中午我和同事一起吃饭。', 'Zhōngwǔ wǒ hé tóngshì yìqǐ chīfàn.', 'At noon I eat with my colleagues.'],
        ['晚上回家以后，我学习一个小时汉语。', 'Wǎnshang huí jiā yǐhòu, wǒ xuéxí yí ge xiǎoshí Hànyǔ.', 'In the evening, after I get home, I study Chinese for an hour.'],
        ['我十一点睡觉。', 'Wǒ shíyī diǎn shuìjiào.', 'I go to bed at eleven.'],
        ['我的一天很忙，但是很快乐。', 'Wǒ de yì tiān hěn máng, dànshì hěn kuàilè.', 'My day is busy, but happy.']
      ],
      gloss: [['每天', 'měitiān', 'every day'], ['以后', 'yǐhòu', 'after; afterwards'], ['早饭', 'zǎofàn', 'breakfast'], ['常常', 'chángcháng', 'often'], ['吃饭', 'chīfàn', 'to eat a meal']]
    },
    {
      id: 'my-family', stage: 1, zh: '我的家', en: 'My family',
      lines: [
        ['我家有四口人：爸爸、妈妈、姐姐和我。', 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', 'There are four people in my family: dad, mum, my older sister and me.'],
        ['我爸爸是医生，他在医院工作。', 'Wǒ bàba shì yīshēng, tā zài yīyuàn gōngzuò.', 'My dad is a doctor. He works in a hospital.'],
        ['他工作很忙，每天很晚回家。', 'Tā gōngzuò hěn máng, měitiān hěn wǎn huí jiā.', 'His work is busy, and he gets home late every day.'],
        ['我妈妈是老师，她教数学。', 'Wǒ māma shì lǎoshī, tā jiāo shùxué.', 'My mum is a teacher. She teaches maths.'],
        ['她很喜欢做饭，她做的菜非常好吃。', 'Tā hěn xǐhuan zuò fàn, tā zuò de cài fēicháng hǎochī.', 'She loves cooking, and the food she makes is delicious.'],
        ['我姐姐二十五岁，她已经结婚了。', 'Wǒ jiějie èrshíwǔ suì, tā yǐjīng jiéhūn le.', 'My older sister is twenty-five. She is already married.'],
        ['她有一个儿子，很可爱。', 'Tā yǒu yí ge érzi, hěn kě\'ài.', 'She has a son, who is very cute.'],
        ['我们家还有一只猫，它叫“小白”。', 'Wǒmen jiā hái yǒu yì zhī māo, tā jiào “Xiǎo Bái”.', 'We also have a cat called "Little White".'],
        ['周末我们常常一起吃饭、聊天。', 'Zhōumò wǒmen chángcháng yìqǐ chīfàn, liáotiān.', 'At weekends we often eat and chat together.'],
        ['我爱我的家。', 'Wǒ ài wǒ de jiā.', 'I love my family.']
      ],
      gloss: [['晚', 'wǎn', 'late'], ['做饭', 'zuò fàn', 'to cook'], ['岁', 'suì', 'years old'], ['只', 'zhī', '(measure word for animals)'], ['常常', 'chángcháng', 'often'], ['每天', 'měitiān', 'every day'], ['吃饭', 'chīfàn', 'to eat a meal']]
    },
    {
      id: 'restaurant', stage: 1, zh: '在饭馆', en: 'At the restaurant', dialogue: true,
      lines: [
        ['你好！欢迎光临！几位？', 'Nǐ hǎo! Huānyíng guānglín! Jǐ wèi?', 'Hello! Welcome! How many of you?', '服务员'],
        ['两位。', 'Liǎng wèi.', 'Two.', '客人'],
        ['请坐。这是菜单。', 'Qǐng zuò. Zhè shì càidān.', 'Please sit down. Here is the menu.', '服务员'],
        ['谢谢。你们这儿什么菜好吃？', 'Xièxie. Nǐmen zhèr shénme cài hǎochī?', 'Thanks. What is good here?', '客人'],
        ['我们的宫保鸡丁很有名。', 'Wǒmen de gōngbǎo jīdīng hěn yǒumíng.', 'Our kung pao chicken is famous.', '服务员'],
        ['好，来一个宫保鸡丁，再要一碗米饭。', 'Hǎo, lái yí ge gōngbǎo jīdīng, zài yào yì wǎn mǐfàn.', 'OK, one kung pao chicken, and a bowl of rice as well.', '客人'],
        ['喝什么？', 'Hē shénme?', 'Anything to drink?', '服务员'],
        ['一杯茶，不要太热的。', 'Yì bēi chá, bú yào tài rè de.', 'A cup of tea, not too hot.', '客人'],
        ['好的，请等一下。', 'Hǎo de, qǐng děng yíxià.', 'Sure, just a moment.', '服务员'],
        ['服务员，买单！', 'Fúwùyuán, mǎidān!', 'Excuse me, the bill please!', '客人'],
        ['一共八十五块。', 'Yígòng bāshíwǔ kuài.', 'That is eighty-five yuan altogether.', '服务员'],
        ['可以用手机付钱吗？', 'Kěyǐ yòng shǒujī fù qián ma?', 'Can I pay with my phone?', '客人'],
        ['可以。', 'Kěyǐ.', 'Yes, you can.', '服务员']
      ],
      gloss: [['欢迎光临', 'huānyíng guānglín', 'welcome (to a shop or restaurant)'], ['宫保鸡丁', 'gōngbǎo jīdīng', 'kung pao chicken'], ['来', 'lái', '(here) to order, "bring me"'], ['买单', 'mǎidān', 'the bill, please'], ['付钱', 'fù qián', 'to pay'], ['这儿', 'zhèr', 'here'], ['饭馆', 'fànguǎn', 'restaurant']]
    },
    {
      id: 'weekend', stage: 1, zh: '周末', en: 'The weekend',
      lines: [
        ['上个周末天气很好，不冷也不热。', 'Shàng ge zhōumò tiānqì hěn hǎo, bù lěng yě bú rè.', 'Last weekend the weather was lovely, neither cold nor hot.'],
        ['星期六上午，我和朋友去公园跑步。', 'Xīngqīliù shàngwǔ, wǒ hé péngyou qù gōngyuán pǎobù.', 'On Saturday morning, my friend and I went running in the park.'],
        ['公园里人很多，有的人在跳舞，有的人在唱歌。', 'Gōngyuán li rén hěn duō, yǒude rén zài tiàowǔ, yǒude rén zài chàng gē.', 'The park was full of people. Some were dancing, some were singing.'],
        ['下午我们去商店买东西。', 'Xiàwǔ wǒmen qù shāngdiàn mǎi dōngxi.', 'In the afternoon we went shopping.'],
        ['我买了一件红色的衣服，不太贵。', 'Wǒ mǎi le yí jiàn hóngsè de yīfu, bú tài guì.', 'I bought a red top. It was not too expensive.'],
        ['星期天我在家休息，看了一个中国电影。', 'Xīngqītiān wǒ zài jiā xiūxi, kàn le yí ge Zhōngguó diànyǐng.', 'On Sunday I rested at home and watched a Chinese film.'],
        ['电影里的人说话很快，我只听懂了一点儿。', 'Diànyǐng li de rén shuōhuà hěn kuài, wǒ zhǐ tīng dǒng le yìdiǎnr.', 'The people in the film spoke fast; I only understood a little.'],
        ['但是我觉得很有意思。', 'Dànshì wǒ juéde hěn yǒu yìsi.', 'But I found it very interesting.'],
        ['下个周末，我想去爬山。', 'Xià ge zhōumò, wǒ xiǎng qù pá shān.', 'Next weekend I would like to go hiking.']
      ],
      gloss: [['上个', 'shàng ge', 'last (week, month)'], ['下个', 'xià ge', 'next (week, month)'], ['星期六', 'xīngqīliù', 'Saturday'], ['星期天', 'xīngqītiān', 'Sunday'], ['有的', 'yǒude', 'some'], ['红色', 'hóngsè', 'red (colour)'], ['听懂', 'tīng dǒng', 'to understand by listening'], ['有意思', 'yǒu yìsi', 'interesting']]
    },
    {
      id: 'learning-chinese', stage: 2, zh: '学中文', en: 'Learning Chinese',
      lines: [
        ['我用手机学中文已经八个多月了。', 'Wǒ yòng shǒujī xué Zhōngwén yǐjīng bā ge duō yuè le.', 'I have been learning Chinese on my phone for over eight months.'],
        ['我每天都学，可是我发现自己还是不会说。', 'Wǒ měitiān dōu xué, kěshì wǒ fāxiàn zìjǐ háishi bú huì shuō.', 'I study every day, but I realised I still cannot speak.'],
        ['我能认识很多字，但是别人说话的时候，我听不懂。', 'Wǒ néng rènshi hěn duō zì, dànshì biérén shuōhuà de shíhou, wǒ tīng bu dǒng.', 'I can recognise lots of characters, but when people talk, I cannot follow.'],
        ['后来，我改变了学习方法。', 'Hòulái, wǒ gǎibiàn le xuéxí fāngfǎ.', 'Then I changed the way I study.'],
        ['现在我每天听三十分钟中文，还跟着视频大声说。', 'Xiànzài wǒ měitiān tīng sānshí fēnzhōng Zhōngwén, hái gēn zhe shìpín dàshēng shuō.', 'Now I listen to Chinese for thirty minutes a day and speak out loud along with videos.'],
        ['我还用自己的方法记汉字：先看它有哪些部分，再给它编一个小故事。', 'Wǒ hái yòng zìjǐ de fāngfǎ jì Hànzì: xiān kàn tā yǒu nǎxiē bùfen, zài gěi tā biān yí ge xiǎo gùshi.', 'I also remember characters my own way: first I look at its parts, then I make up a little story for it.'],
        ['一个月以后，我能听懂的越来越多了。', 'Yí ge yuè yǐhòu, wǒ néng tīng dǒng de yuè lái yuè duō le.', 'A month later, I could understand more and more.'],
        ['上个星期，我第一次用中文和老师聊了二十分钟。', 'Shàng ge xīngqī, wǒ dì-yī cì yòng Zhōngwén hé lǎoshī liáo le èrshí fēnzhōng.', 'Last week, for the first time, I chatted with a teacher in Chinese for twenty minutes.'],
        ['虽然我说得很慢，也有很多错误，但是老师都听懂了。', 'Suīrán wǒ shuō de hěn màn, yě yǒu hěn duō cuòwù, dànshì lǎoshī dōu tīng dǒng le.', 'I spoke slowly and made lots of mistakes, but the teacher understood everything.'],
        ['我觉得，学语言不是为了得到更多的分数，而是为了和人交流。', 'Wǒ juéde, xué yǔyán bú shì wèile dédào gèng duō de fēnshù, ér shì wèile hé rén jiāoliú.', 'I think learning a language is not about collecting points. It is about communicating with people.']
      ],
      gloss: [['可是', 'kěshì', 'but'], ['后来', 'hòulái', 'later; afterwards'], ['改变', 'gǎibiàn', 'to change'], ['方法', 'fāngfǎ', 'method'], ['跟着', 'gēn zhe', 'following along'], ['视频', 'shìpín', 'video'], ['大声', 'dàshēng', 'loudly'], ['记', 'jì', 'to remember; note down'], ['汉字', 'Hànzì', 'Chinese character'], ['哪些', 'nǎxiē', 'which (plural)'], ['部分', 'bùfen', 'part'], ['编', 'biān', 'to make up; compose'], ['第一次', 'dì-yī cì', 'the first time'], ['聊', 'liáo', 'to chat'], ['错误', 'cuòwù', 'mistake'], ['语言', 'yǔyán', 'language'], ['得到', 'dédào', 'to get'], ['分数', 'fēnshù', 'points; score'], ['而是', 'ér shì', 'but rather'], ['交流', 'jiāoliú', 'to communicate'], ['每天', 'měitiān', 'every day'], ['以后', 'yǐhòu', 'after']]
    },
    {
      id: 'beijing', stage: 2, zh: '第一次去北京', en: 'My first trip to Beijing',
      lines: [
        ['去年秋天，我第一次去了北京。', 'Qùnián qiūtiān, wǒ dì-yī cì qù le Běijīng.', 'Last autumn I went to Beijing for the first time.'],
        ['下飞机的时候，我有点儿紧张，因为我怕别人听不懂我的中文。', 'Xià fēijī de shíhou, wǒ yǒudiǎnr jǐnzhāng, yīnwèi wǒ pà biérén tīng bu dǒng wǒ de Zhōngwén.', 'Getting off the plane I was a bit nervous, because I was afraid people would not understand my Chinese.'],
        ['我坐出租车去宾馆，司机很热情，一直跟我聊天。', 'Wǒ zuò chūzūchē qù bīnguǎn, sījī hěn rèqíng, yìzhí gēn wǒ liáotiān.', 'I took a taxi to the hotel. The driver was friendly and chatted with me the whole way.'],
        ['他问我是哪国人，为什么学中文。', 'Tā wèn wǒ shì nǎ guó rén, wèishénme xué Zhōngwén.', 'He asked where I was from and why I was learning Chinese.'],
        ['我说的话他差不多都听懂了，我特别高兴。', 'Wǒ shuō de huà tā chàbuduō dōu tīng dǒng le, wǒ tèbié gāoxìng.', 'He understood almost everything I said. I was so happy.'],
        ['第二天我去了长城。', 'Dì-èr tiān wǒ qù le Chángchéng.', 'The next day I went to the Great Wall.'],
        ['长城很长，也很高，爬上去以后，我累极了。', 'Chángchéng hěn cháng, yě hěn gāo, pá shangqu yǐhòu, wǒ lèi jí le.', 'The Great Wall is long and high. After climbing up, I was exhausted.'],
        ['可是站在上面看风景，真是太美了！', 'Kěshì zhàn zài shàngmian kàn fēngjǐng, zhēn shì tài měi le!', 'But standing on top looking at the view, it was truly beautiful!'],
        ['晚上我在一个小饭馆吃了北京烤鸭。', 'Wǎnshang wǒ zài yí ge xiǎo fànguǎn chī le Běijīng kǎoyā.', 'In the evening I had Peking duck in a small restaurant.'],
        ['这次旅游让我更想学好中文了。', 'Zhè cì lǚyóu ràng wǒ gèng xiǎng xué hǎo Zhōngwén le.', 'This trip made me want to master Chinese even more.']
      ],
      gloss: [['秋天', 'qiūtiān', 'autumn'], ['第一次', 'dì-yī cì', 'the first time'], ['有点儿', 'yǒudiǎnr', 'a bit (negative)'], ['紧张', 'jǐnzhāng', 'nervous'], ['怕', 'pà', 'to be afraid'], ['差不多', 'chàbuduō', 'almost'], ['第二天', 'dì-èr tiān', 'the next day'], ['长城', 'Chángchéng', 'the Great Wall'], ['上去', 'shangqu', 'up (away from the speaker)'], ['极了', 'jí le', 'extremely'], ['可是', 'kěshì', 'but'], ['上面', 'shàngmian', 'on top'], ['风景', 'fēngjǐng', 'scenery'], ['美', 'měi', 'beautiful'], ['饭馆', 'fànguǎn', 'restaurant'], ['烤鸭', 'kǎoyā', 'roast duck'], ['学好', 'xué hǎo', 'to learn well; master']]
    },
    {
      id: 'umbrella', stage: 3, zh: '雨中的老奶奶', en: 'The old lady in the rain',
      lines: [
        ['那天下午，突然下起了大雨。', 'Nà tiān xiàwǔ, tūrán xià qǐ le dà yǔ.', 'That afternoon, it suddenly started pouring.'],
        ['我站在地铁站门口，没带伞，不知道该怎么办。', 'Wǒ zhàn zài dìtiě zhàn ménkǒu, méi dài sǎn, bù zhīdào gāi zěnme bàn.', 'I stood at the metro entrance without an umbrella, not knowing what to do.'],
        ['这时候，一位老奶奶走过来，问我要去哪儿。', 'Zhè shíhou, yí wèi lǎo nǎinai zǒu guòlai, wèn wǒ yào qù nǎr.', 'Just then, an old lady walked over and asked where I was going.'],
        ['我告诉她我住在附近，走路只要十分钟。', 'Wǒ gàosu tā wǒ zhù zài fùjìn, zǒulù zhǐ yào shí fēnzhōng.', 'I told her I lived nearby, only ten minutes on foot.'],
        ['她笑着说：“正好，我也往那边走，我们一起吧。”', 'Tā xiào zhe shuō: “Zhènghǎo, wǒ yě wǎng nàbian zǒu, wǒmen yìqǐ ba.”', 'She smiled and said: "Perfect, I am going that way too. Let\'s walk together."'],
        ['一路上，她给我讲了很多她年轻时候的故事。', 'Yí lù shang, tā gěi wǒ jiǎng le hěn duō tā niánqīng shíhou de gùshi.', 'All the way, she told me stories from when she was young.'],
        ['原来她以前是一位中学老师，教了三十多年书。', 'Yuánlái tā yǐqián shì yí wèi zhōngxué lǎoshī, jiāo le sānshí duō nián shū.', 'It turned out she had been a secondary-school teacher for over thirty years.'],
        ['到了我家楼下，雨也小了。', 'Dào le wǒ jiā lóu xià, yǔ yě xiǎo le.', 'By the time we reached my building, the rain had eased.'],
        ['我想送她回家，她却说：“不用了，你快上去吧，别感冒了。”', 'Wǒ xiǎng sòng tā huí jiā, tā què shuō: “Búyòng le, nǐ kuài shàngqu ba, bié gǎnmào le.”', 'I wanted to walk her home, but she said: "No need. Go on up quickly, don\'t catch a cold."'],
        ['从那以后，每次下雨，我都会想起那位老奶奶。', 'Cóng nà yǐhòu, měi cì xià yǔ, wǒ dōu huì xiǎngqǐ nà wèi lǎo nǎinai.', 'Ever since, whenever it rains, I think of that old lady.'],
        ['有时候，一个陌生人的一点儿善意，就能让一整天都变得温暖。', 'Yǒu shíhou, yí ge mòshēngrén de yìdiǎnr shànyì, jiù néng ràng yì zhěng tiān dōu biàn de wēnnuǎn.', 'Sometimes a little kindness from a stranger can warm up a whole day.']
      ],
      gloss: [['下起', 'xià qǐ', 'to start (raining)'], ['门口', 'ménkǒu', 'entrance'], ['该', 'gāi', 'should'], ['怎么办', 'zěnme bàn', 'what to do'], ['走过来', 'zǒu guòlai', 'to walk over'], ['走路', 'zǒulù', 'to walk'], ['正好', 'zhènghǎo', 'just right; as it happens'], ['那边', 'nàbian', 'over there'], ['一路上', 'yí lù shang', 'all the way'], ['原来', 'yuánlái', 'it turned out'], ['中学', 'zhōngxué', 'secondary school'], ['教书', 'jiāo shū', 'to teach'], ['却', 'què', 'however'], ['不用', 'búyòng', 'no need'], ['上去', 'shàngqu', 'to go up'], ['想起', 'xiǎngqǐ', 'to recall'], ['有时候', 'yǒu shíhou', 'sometimes'], ['陌生人', 'mòshēngrén', 'stranger'], ['善意', 'shànyì', 'kindness'], ['整', 'zhěng', 'whole'], ['变得', 'biàn de', 'to become'], ['温暖', 'wēnnuǎn', 'warm']]
    },
    {
      id: 'letter', stage: 3, zh: '给一年后的自己', en: 'To myself, one year from now',
      lines: [
        ['一年后的我：你好！', 'Yì nián hòu de wǒ: nǐ hǎo!', 'Dear me, one year from now: hello!'],
        ['今天是我开始认真学中文的第一天。', 'Jīntiān shì wǒ kāishǐ rènzhēn xué Zhōngwén de dì-yī tiān.', 'Today is the first day I start learning Chinese seriously.'],
        ['以前我总觉得每天在手机上点几下就是学习，现在我明白了，那只是开始。', 'Yǐqián wǒ zǒng juéde měitiān zài shǒujī shang diǎn jǐ xià jiù shì xuéxí, xiànzài wǒ míngbai le, nà zhǐshì kāishǐ.', 'I used to think tapping on my phone a few times a day was studying. Now I understand that was only the beginning.'],
        ['我给自己定了一个目标：一年以后，能用中文自然地聊半个小时。', 'Wǒ gěi zìjǐ dìng le yí ge mùbiāo: yì nián yǐhòu, néng yòng Zhōngwén zìrán de liáo bàn ge xiǎoshí.', 'I have set myself a goal: a year from now, to chat naturally in Chinese for half an hour.'],
        ['为了这个目标，我每天都要复习、听、说、读、写。', 'Wèile zhège mùbiāo, wǒ měitiān dōu yào fùxí, tīng, shuō, dú, xiě.', 'For this goal, every day I will review, listen, speak, read and write.'],
        ['我知道有时候会很累，也会想放弃。', 'Wǒ zhīdào yǒu shíhou huì hěn lèi, yě huì xiǎng fàngqì.', 'I know there will be times I am tired and want to give up.'],
        ['如果哪天实在太忙，我就只做三十分钟，但是绝对不连续两天不学。', 'Rúguǒ nǎ tiān shízài tài máng, wǒ jiù zhǐ zuò sānshí fēnzhōng, dànshì juéduì bù liánxù liǎng tiān bù xué.', 'If one day I am really too busy, I will do just thirty minutes, but I will never skip two days in a row.'],
        ['读到这封信的时候，希望你已经能看懂这封信里的每一个字。', 'Dú dào zhè fēng xìn de shíhou, xīwàng nǐ yǐjīng néng kàn dǒng zhè fēng xìn li de měi yí ge zì.', 'When you read this letter, I hope you can already understand every character in it.'],
        ['也希望你还记得，今天的我为什么出发。', 'Yě xīwàng nǐ hái jìde, jīntiān de wǒ wèishénme chūfā.', 'And I hope you still remember why I set out today.'],
        ['加油！', 'Jiāyóu!', 'Keep going!']
      ],
      gloss: [['后', 'hòu', 'after'], ['第一天', 'dì-yī tiān', 'the first day'], ['总', 'zǒng', 'always'], ['点', 'diǎn', 'to tap'], ['只是', 'zhǐshì', 'merely'], ['定', 'dìng', 'to set; fix'], ['目标', 'mùbiāo', 'goal'], ['自然', 'zìrán', 'natural'], ['有时候', 'yǒu shíhou', 'sometimes'], ['放弃', 'fàngqì', 'to give up'], ['实在', 'shízài', 'really'], ['绝对', 'juéduì', 'absolutely'], ['连续', 'liánxù', 'in a row'], ['封', 'fēng', '(measure word for letters)'], ['看懂', 'kàn dǒng', 'to understand by reading'], ['出发', 'chūfā', 'to set out'], ['加油', 'jiāyóu', 'keep going; you can do it'], ['以后', 'yǐhòu', 'after'], ['每天', 'měitiān', 'every day']]
    }
  ];
})(window.XE);
