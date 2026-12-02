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
    },

    /* ---------- Scenes for living and working in China (kind: life | work). The learner is 我 (马克 in work scenes). ---------- */
    {
      id: 'scene-taxi', stage: 1, kind: 'life', zh: '打车去公司', en: 'A taxi to work', dialogue: true,
      lines: [
        ['你好，手机尾号多少？', 'Nǐ hǎo, shǒujī wěihào duōshao?', 'Hello, what are the last digits of your phone number?', '司机'],
        ['八六二六。', 'Bā liù èr liù.', '8626.', '我'],
        ['好的，去软件园是吧？', 'Hǎo de, qù ruǎnjiànyuán shì ba?', 'OK, going to the software park, right?', '司机'],
        ['对，软件园二号门。大概要多长时间？', 'Duì, ruǎnjiànyuán èr hào mén. Dàgài yào duō cháng shíjiān?', 'Yes, gate 2 of the software park. About how long will it take?', '我'],
        ['现在有点儿堵车，可能要四十分钟。', 'Xiànzài yǒudiǎnr dǔchē, kěnéng yào sìshí fēnzhōng.', 'There is a bit of traffic now. Maybe forty minutes.', '司机'],
        ['没关系，我不着急。师傅，可以开一下空调吗？', 'Méi guānxi, wǒ bù zháojí. Shīfu, kěyǐ kāi yíxià kōngtiáo ma?', 'No problem, I am not in a hurry. Could you turn on the air conditioning?', '我'],
        ['好的。你是来这边上班的吗？', 'Hǎo de. Nǐ shì lái zhèbiān shàngbān de ma?', 'Sure. Do you work around here?', '司机'],
        ['对，我在一家互联网公司当程序员。', 'Duì, wǒ zài yì jiā hùliánwǎng gōngsī dāng chéngxùyuán.', 'Yes, I am a programmer at an internet company.', '我'],
        ['你的中文说得不错啊！', 'Nǐ de Zhōngwén shuō de búcuò a!', 'Your Chinese is pretty good!', '司机'],
        ['哪里，我还在学习。', 'Nǎli, wǒ hái zài xuéxí.', 'Not really, I am still learning.', '我'],
        ['到了，二号门。', 'Dào le, èr hào mén.', 'Here we are, gate 2.', '司机'],
        ['就在这儿停吧，谢谢师傅！', 'Jiù zài zhèr tíng ba, xièxie shīfu!', 'Just stop here. Thank you!', '我']
      ],
      gloss: [['尾号', 'wěihào', 'last digits (of a number)'], ['软件园', 'ruǎnjiànyuán', 'software park'], ['大概', 'dàgài', 'about; roughly'], ['有点儿', 'yǒudiǎnr', 'a bit (usually of something unwelcome)'], ['可能', 'kěnéng', 'maybe; possibly'], ['着急', 'zháojí', 'to be in a hurry; anxious'], ['师傅', 'shīfu', 'master (polite way to address a driver or tradesperson)'], ['这边', 'zhèbiān', 'here; this side'], ['当', 'dāng', 'to work as'], ['不错', 'búcuò', 'pretty good'], ['哪里', 'nǎli', 'where; (modest reply to praise)'], ['停', 'tíng', 'to stop']]
    },
    {
      id: 'scene-parcel', stage: 1, kind: 'life', zh: '快递到了', en: 'Your parcel is here', dialogue: true,
      lines: [
        ['喂，你好，你有一个快递，现在在家吗？', 'Wéi, nǐ hǎo, nǐ yǒu yí ge kuàidì, xiànzài zài jiā ma?', 'Hello, you have a parcel. Are you at home now?', '快递员'],
        ['不在，我在公司上班。可以放在门口吗？', 'Bú zài, wǒ zài gōngsī shàngbān. Kěyǐ fàng zài ménkǒu ma?', 'No, I am at work. Can you leave it at the door?', '我'],
        ['门口不太安全。我放到小区门口的快递柜，好吗？', 'Ménkǒu bú tài ānquán. Wǒ fàngdào xiǎoqū ménkǒu de kuàidìguì, hǎo ma?', 'The door is not very safe. I will put it in the parcel locker at the compound gate, OK?', '快递员'],
        ['好的，没问题。', 'Hǎo de, méi wèntí.', 'Sure, no problem.', '我'],
        ['对了，你的手机号后四位是多少？', 'Duìle, nǐ de shǒujīhào hòu sì wèi shì duōshao?', 'By the way, what are the last four digits of your phone number?', '快递员'],
        ['三九零七。', 'Sān jiǔ líng qī.', '3907.', '我'],
        ['一会儿你会收到一条短信，里面有取件码。', 'Yíhuìr nǐ huì shōudào yì tiáo duǎnxìn, lǐmiàn yǒu qǔjiànmǎ.', 'You will get a text message soon with a pickup code in it.', '快递员'],
        ['好，谢谢你！', 'Hǎo, xièxie nǐ!', 'Great, thank you!', '我']
      ],
      gloss: [['门口', 'ménkǒu', 'doorway; entrance'], ['快递柜', 'kuàidìguì', 'parcel locker'], ['对了', 'duìle', 'by the way'], ['后四位', 'hòu sì wèi', 'the last four digits'], ['短信', 'duǎnxìn', 'text message'], ['里面', 'lǐmiàn', 'inside'], ['取件码', 'qǔjiànmǎ', 'pickup code']]
    },
    {
      id: 'scene-rent', stage: 2, kind: 'life', zh: '看房子', en: 'Viewing a flat', dialogue: true,
      lines: [
        ['这套房子是两室一厅，一个月四千五。', 'Zhè tào fángzi shì liǎng shì yì tīng, yí ge yuè sìqiān wǔ.', 'This flat has two bedrooms and a living room. 4,500 a month.', '中介'],
        ['房租包括水电费吗？', 'Fángzū bāokuò shuǐdiànfèi ma?', 'Does the rent include water and electricity?', '我'],
        ['不包括。水电费、网费和物业费都是自己交。', 'Bù bāokuò. Shuǐdiànfèi, wǎngfèi hé wùyèfèi dōu shì zìjǐ jiāo.', 'No. You pay water, electricity, internet and the property fee yourself.', '中介'],
        ['押金是多少？怎么付？', 'Yājīn shì duōshao? Zěnme fù?', 'How much is the deposit? How do I pay?', '我'],
        ['押一付三，就是先付一个月押金和三个月房租。', 'Yā yī fù sān, jiùshì xiān fù yí ge yuè yājīn hé sān ge yuè fángzū.', '"One and three": one month of deposit and three months of rent up front.', '中介'],
        ['合同最少签多长时间？', 'Hétong zuìshǎo qiān duō cháng shíjiān?', 'What is the shortest contract?', '我'],
        ['一般签一年。如果提前搬走，押金就不退了。', 'Yìbān qiān yì nián. Rúguǒ tíqián bānzǒu, yājīn jiù bú tuì le.', 'Usually one year. If you move out early, the deposit is not returned.', '中介'],
        ['我看一下厨房和卫生间。热水器是好的吗？', 'Wǒ kàn yíxià chúfáng hé wèishēngjiān. Rèshuǐqì shì hǎo de ma?', 'Let me look at the kitchen and bathroom. Does the water heater work?', '我'],
        ['都是新的。坏了的话，可以找房东维修。', 'Dōu shì xīn de. Huài le dehuà, kěyǐ zhǎo fángdōng wéixiū.', 'It is all new. If anything breaks, the landlord repairs it.', '中介'],
        ['离地铁站远吗？我每天要去软件园上班。', 'Lí dìtiězhàn yuǎn ma? Wǒ měitiān yào qù ruǎnjiànyuán shàngbān.', 'Is it far from the metro? I commute to the software park every day.', '我'],
        ['走路五分钟，很方便。你觉得怎么样？', 'Zǒulù wǔ fēnzhōng, hěn fāngbiàn. Nǐ juéde zěnmeyàng?', 'Five minutes on foot, very convenient. What do you think?', '中介'],
        ['我挺喜欢的。房租能便宜一点儿吗？', 'Wǒ tǐng xǐhuan de. Fángzū néng piányi yìdiǎnr ma?', 'I quite like it. Could the rent be a little lower?', '我'],
        ['我帮你问问房东。', 'Wǒ bāng nǐ wènwen fángdōng.', 'I will ask the landlord for you.', '中介']
      ],
      gloss: [['套', 'tào', '(measure word for flats and sets)'], ['两室一厅', 'liǎng shì yì tīng', 'two bedrooms and a living room'], ['包括', 'bāokuò', 'to include'], ['网费', 'wǎngfèi', 'internet fee'], ['物业费', 'wùyèfèi', 'property management fee'], ['交', 'jiāo', 'to pay (a fee); to hand in'], ['押一付三', 'yā yī fù sān', 'one month of deposit, three months of rent up front'], ['最少', 'zuìshǎo', 'at least'], ['提前', 'tíqián', 'early; in advance'], ['搬走', 'bānzǒu', 'to move out'], ['的话', 'dehuà', 'if'], ['地铁站', 'dìtiězhàn', 'metro station'], ['走路', 'zǒulù', 'to walk'], ['挺', 'tǐng', 'quite']]
    },
    {
      id: 'scene-doctor', stage: 2, kind: 'life', zh: '看病', en: 'At the clinic', dialogue: true,
      lines: [
        ['你哪儿不舒服？', 'Nǐ nǎr bù shūfu?', 'What seems to be the problem?', '医生'],
        ['我从昨天晚上开始发烧，嗓子也很疼。', 'Wǒ cóng zuótiān wǎnshang kāishǐ fāshāo, sǎngzi yě hěn téng.', 'I have had a fever since last night, and my throat really hurts.', '我'],
        ['咳嗽吗？有没有流鼻涕？', 'Késou ma? Yǒu méiyǒu liú bítì?', 'Are you coughing? Do you have a runny nose?', '医生'],
        ['有一点儿咳嗽，没有流鼻涕。', 'Yǒu yìdiǎnr késou, méiyǒu liú bítì.', 'A bit of a cough, no runny nose.', '我'],
        ['我先给你量一下体温。三十八度五，有点儿高。', 'Wǒ xiān gěi nǐ liáng yíxià tǐwēn. Sānshíbā dù wǔ, yǒudiǎnr gāo.', 'Let me take your temperature first. 38.5, a little high.', '医生'],
        ['你对什么药过敏吗？', 'Nǐ duì shénme yào guòmǐn ma?', 'Are you allergic to any medicine?', '医生'],
        ['没有。需要打针吗？', 'Méiyǒu. Xūyào dǎzhēn ma?', 'No. Do I need an injection?', '我'],
        ['不用。应该是感冒，我给你开点儿药。', 'Búyòng. Yīnggāi shì gǎnmào, wǒ gěi nǐ kāi diǎnr yào.', 'No need. It is probably a cold. I will prescribe some medicine.', '医生'],
        ['一天三次，一次两片，饭后吃。多喝水，好好儿休息。', 'Yì tiān sān cì, yí cì liǎng piàn, fàn hòu chī. Duō hē shuǐ, hǎohāor xiūxi.', 'Three times a day, two tablets each time, after meals. Drink lots of water and rest properly.', '医生'],
        ['明天要上班，您能给我开个病假条吗？', 'Míngtiān yào shàngbān, nín néng gěi wǒ kāi ge bìngjiàtiáo ma?', 'I have work tomorrow. Could you write me a sick note?', '我'],
        ['可以，给你开两天。去一楼交费、拿药。', 'Kěyǐ, gěi nǐ kāi liǎng tiān. Qù yī lóu jiāofèi, ná yào.', 'Sure, two days. Pay and collect your medicine on the first floor.', '医生']
      ],
      gloss: [['嗓子', 'sǎngzi', 'throat'], ['流鼻涕', 'liú bítì', 'to have a runny nose'], ['量', 'liáng', 'to measure'], ['体温', 'tǐwēn', 'body temperature'], ['度', 'dù', 'degree'], ['有点儿', 'yǒudiǎnr', 'a bit'], ['不用', 'búyòng', 'no need'], ['开药', 'kāi yào', 'to prescribe medicine'], ['片', 'piàn', 'tablet; slice'], ['好好儿', 'hǎohāor', 'properly; well'], ['病假条', 'bìngjiàtiáo', 'sick note'], ['交费', 'jiāofèi', 'to pay a fee']]
    },
    {
      id: 'scene-first-day', stage: 2, kind: 'work', zh: '第一天上班', en: 'First day at work', dialogue: true,
      lines: [
        ['大家好，这位是我们组新来的后端工程师。', 'Dàjiā hǎo, zhè wèi shì wǒmen zǔ xīn lái de hòuduān gōngchéngshī.', 'Hi everyone, this is the new back-end engineer on our team.', '王经理'],
        ['大家好！我叫马克，以前在一家创业公司做后端开发。', 'Dàjiā hǎo! Wǒ jiào Mǎkè, yǐqián zài yì jiā chuàngyè gōngsī zuò hòuduān kāifā.', 'Hi everyone! I am Mark. I used to do back-end development at a start-up.', '我'],
        ['我的中文还不太好，请大家多多指教！', 'Wǒ de Zhōngwén hái bú tài hǎo, qǐng dàjiā duōduō zhǐjiào!', 'My Chinese is not great yet, so all your guidance is welcome!', '我'],
        ['欢迎欢迎！我是小李，做前端的。你的工位在我旁边。', 'Huānyíng huānyíng! Wǒ shì Xiǎo Lǐ, zuò qiánduān de. Nǐ de gōngwèi zài wǒ pángbiān.', 'Welcome! I am Xiao Li, I do front end. Your desk is next to mine.', '小李'],
        ['小李，你帮他开一下账号和权限，再带他熟悉一下代码。', 'Xiǎo Lǐ, nǐ bāng tā kāi yíxià zhànghào hé quánxiàn, zài dài tā shúxī yíxià dàimǎ.', 'Xiao Li, please set up his accounts and permissions, then show him around the code.', '王经理'],
        ['没问题。我们每天早上十点开站会，大概十五分钟。', 'Méi wèntí. Wǒmen měitiān zǎoshang shí diǎn kāi zhànhuì, dàgài shíwǔ fēnzhōng.', 'No problem. We have a stand-up every morning at ten, about fifteen minutes.', '小李'],
        ['站会上需要说什么？', 'Zhànhuì shang xūyào shuō shénme?', 'What do I need to say at the stand-up?', '我'],
        ['很简单：昨天做了什么，今天打算做什么，有没有什么问题。', 'Hěn jiǎndān: zuótiān zuò le shénme, jīntiān dǎsuàn zuò shénme, yǒu méiyǒu shénme wèntí.', 'Simple: what you did yesterday, what you plan to do today, and whether anything is blocking you.', '小李'],
        ['明白了。中午大家一般在哪儿吃饭？', 'Míngbai le. Zhōngwǔ dàjiā yìbān zài nǎr chīfàn?', 'Got it. Where does everyone usually have lunch?', '我'],
        ['楼下有食堂，也可以点外卖。走，一会儿我带你去！', 'Lóuxià yǒu shítáng, yě kěyǐ diǎn wàimài. Zǒu, yíhuìr wǒ dài nǐ qù!', 'There is a canteen downstairs, or you can order takeaway. Come on, I will take you in a bit!', '小李']
      ],
      gloss: [['组', 'zǔ', 'team; group'], ['马克', 'Mǎkè', 'Mark (a name)'], ['多多指教', 'duōduō zhǐjiào', 'please give me your guidance (set phrase)'], ['熟悉', 'shúxī', 'to get familiar with'], ['站会', 'zhànhuì', 'stand-up meeting'], ['大概', 'dàgài', 'about; roughly'], ['食堂', 'shítáng', 'canteen'], ['点', 'diǎn', 'to order (food)']]
    },
    {
      id: 'scene-standup', stage: 3, kind: 'work', zh: '站会', en: 'The daily stand-up', dialogue: true,
      lines: [
        ['好，开始吧。马克，你先说。', 'Hǎo, kāishǐ ba. Mǎkè, nǐ xiān shuō.', 'OK, let\'s start. Mark, you go first.', '组长'],
        ['昨天我把登录接口的单元测试写完了，代码已经提交了。', 'Zuótiān wǒ bǎ dēnglù jiēkǒu de dānyuán cèshì xiěwán le, dàimǎ yǐjīng tíjiāo le.', 'Yesterday I finished the unit tests for the login API, and the code is committed.', '我'],
        ['今天打算优化一下查询，现在用户列表页面有点儿慢。', 'Jīntiān dǎsuàn yōuhuà yíxià cháxún, xiànzài yònghù lièbiǎo yèmiàn yǒudiǎnr màn.', 'Today I plan to optimise the query. The user list page is a bit slow right now.', '我'],
        ['有什么问题吗？', 'Yǒu shénme wèntí ma?', 'Anything blocking you?', '组长'],
        ['有一个。测试环境的数据库连不上，我不知道该找谁。', 'Yǒu yí ge. Cèshì huánjìng de shùjùkù lián bu shàng, wǒ bù zhīdào gāi zhǎo shéi.', 'One thing. I cannot connect to the test database, and I do not know who to ask.', '我'],
        ['这个找运维的小张，我一会儿在群里拉你们一下。', 'Zhège zhǎo yùnwéi de Xiǎo Zhāng, wǒ yíhuìr zài qún li lā nǐmen yíxià.', 'Ask Xiao Zhang in ops. I will connect you two in a group chat shortly.', '组长'],
        ['好的，谢谢。', 'Hǎo de, xièxie.', 'OK, thanks.', '我'],
        ['我昨天在修支付页面的一个bug，还没找到原因。', 'Wǒ zuótiān zài xiū zhīfù yèmiàn de yí ge bug, hái méi zhǎodào yuányīn.', 'Yesterday I was fixing a bug on the payment page. I have not found the cause yet.', '小李'],
        ['今天继续查，如果下午还解决不了，可能要请后端帮忙看看日志。', 'Jīntiān jìxù chá, rúguǒ xiàwǔ hái jiějué bu liǎo, kěnéng yào qǐng hòuduān bāngmáng kànkan rìzhì.', 'I will keep digging today. If I still cannot solve it this afternoon, I may ask the back end to look at the logs.', '小李'],
        ['没问题，有需要随时找我。', 'Méi wèntí, yǒu xūyào suíshí zhǎo wǒ.', 'No problem, ping me any time.', '我'],
        ['好，那今天就到这儿。大家加油！', 'Hǎo, nà jīntiān jiù dào zhèr. Dàjiā jiāyóu!', 'Right, that is all for today. Go get it, everyone!', '组长']
      ],
      gloss: [['组长', 'zǔzhǎng', 'team lead'], ['列表', 'lièbiǎo', 'list'], ['有点儿', 'yǒudiǎnr', 'a bit'], ['连不上', 'lián bu shàng', 'cannot connect'], ['该', 'gāi', 'should'], ['群', 'qún', 'group chat'], ['拉', 'lā', 'to add (someone to a chat); to pull'], ['原因', 'yuányīn', 'reason; cause'], ['继续', 'jìxù', 'to continue'], ['查', 'chá', 'to check; to investigate'], ['解决不了', 'jiějué bu liǎo', 'cannot solve'], ['随时', 'suíshí', 'any time'], ['加油', 'jiāyóu', 'come on; go for it']]
    },
    {
      id: 'scene-chat', stage: 3, kind: 'work', zh: '工作群消息', en: 'Team chat messages', dialogue: true,
      lines: [
        ['@所有人 明天下午三点在三号会议室开项目会，请大家准时参加。', '@Suǒyǒu rén míngtiān xiàwǔ sān diǎn zài sān hào huìyìshì kāi xiàngmù huì, qǐng dàjiā zhǔnshí cānjiā.', '@all Project meeting tomorrow at 3 p.m. in meeting room 3. Please be on time.', '王经理'],
        ['收到！', 'Shōudào!', 'Got it!', '小李'],
        ['收到。王经理，会议需要提前准备什么材料吗？', 'Shōudào. Wáng jīnglǐ, huìyì xūyào tíqián zhǔnbèi shénme cáiliào ma?', 'Got it. Mr Wang, do we need to prepare anything beforehand?', '我'],
        ['每个人准备一下自己模块的进度，有风险的地方重点说一下。', 'Měi ge rén zhǔnbèi yíxià zìjǐ mókuài de jìndù, yǒu fēngxiǎn de dìfang zhòngdiǎn shuō yíxià.', 'Everyone prepare the progress of your own module, and focus on anything at risk.', '王经理'],
        ['不好意思，我明天下午要去客户那边，可能晚到半个小时。', 'Bù hǎoyìsi, wǒ míngtiān xiàwǔ yào qù kèhù nàbiān, kěnéng wǎn dào bàn ge xiǎoshí.', 'Sorry, I have to visit the client tomorrow afternoon, so I may be half an hour late.', '小张'],
        ['没关系，你把进度先发给我，我帮你同步。', 'Méi guānxi, nǐ bǎ jìndù xiān fā gěi wǒ, wǒ bāng nǐ tóngbù.', 'No problem. Send me your progress first and I will share it for you.', '王经理'],
        ['王经理，我负责的接口文档已经更新了，链接发在群里了，大家有问题随时找我。', 'Wáng jīnglǐ, wǒ fùzé de jiēkǒu wéndàng yǐjīng gēngxīn le, liànjiē fā zài qún li le, dàjiā yǒu wèntí suíshí zhǎo wǒ.', 'Mr Wang, the API docs I own are updated and the link is in the group. Ask me any time if you have questions.', '我'],
        ['好的，辛苦了！', 'Hǎo de, xīnkǔ le!', 'Great, thanks for the work!', '王经理'],
        ['马克，你下班前有空吗？想请教你一个数据库的问题。', 'Mǎkè, nǐ xiàbān qián yǒukòng ma? Xiǎng qǐngjiào nǐ yí ge shùjùkù de wèntí.', 'Mark, are you free before you leave? I would like to ask you about a database problem.', '小李'],
        ['有空，五点以后来找我吧。', 'Yǒukòng, wǔ diǎn yǐhòu lái zhǎo wǒ ba.', 'Sure, come and find me after five.', '我']
      ],
      gloss: [['所有人', 'suǒyǒu rén', 'everyone (@all)'], ['准时', 'zhǔnshí', 'on time'], ['提前', 'tíqián', 'in advance'], ['材料', 'cáiliào', 'materials'], ['重点', 'zhòngdiǎn', 'focus; key point'], ['不好意思', 'bù hǎoyìsi', 'sorry; excuse me'], ['那边', 'nàbiān', 'over there'], ['晚到', 'wǎn dào', 'to arrive late'], ['发', 'fā', 'to send'], ['链接', 'liànjiē', 'link'], ['随时', 'suíshí', 'any time']]
    },
    {
      id: 'scene-weekly', stage: 3, kind: 'work', zh: '我的周报', en: 'My weekly report',
      lines: [
        ['本周工作总结', 'Běn zhōu gōngzuò zǒngjié', 'This week\'s summary'],
        ['一、完成了登录模块的单元测试，覆盖率从百分之六十提高到百分之八十五。', 'Yī, wánchéng le dēnglù mókuài de dānyuán cèshì, fùgàilǜ cóng bǎi fēn zhī liùshí tígāo dào bǎi fēn zhī bāshíwǔ.', '1. Finished the unit tests for the login module. Coverage rose from 60% to 85%.'],
        ['二、优化了用户列表的查询，页面加载时间减少了一半。', 'Èr, yōuhuà le yònghù lièbiǎo de cháxún, yèmiàn jiāzài shíjiān jiǎnshǎo le yíbàn.', '2. Optimised the user list query. Page load time is down by half.'],
        ['三、参加了支付故障的复盘，整理了问题文档。', 'Sān, cānjiā le zhīfù gùzhàng de fùpán, zhěnglǐ le wèntí wéndàng.', '3. Took part in the payment incident review and wrote up the incident document.'],
        ['遇到的问题', 'Yùdào de wèntí', 'Problems'],
        ['测试环境不太稳定，经常连不上数据库，影响了测试进度。已经和运维沟通，下周一解决。', 'Cèshì huánjìng bú tài wěndìng, jīngcháng lián bu shàng shùjùkù, yǐngxiǎng le cèshì jìndù. Yǐjīng hé yùnwéi gōutōng, xià zhōuyī jiějué.', 'The test environment is unstable and often cannot reach the database, which slowed testing. Ops are aware; it will be fixed next Monday.'],
        ['下周计划', 'Xià zhōu jìhuà', 'Plan for next week'],
        ['一、开发订单导出功能，周四提测。', 'Yī, kāifā dìngdān dǎochū gōngnéng, zhōusì tícè.', '1. Build the order export feature and hand it to QA on Thursday.'],
        ['二、配合前端完成支付页面的联调。', 'Èr, pèihé qiánduān wánchéng zhīfù yèmiàn de liántiáo.', '2. Work with the front end to finish integration testing of the payment page.'],
        ['三、学习新的监控系统，写一份使用文档。', 'Sān, xuéxí xīn de jiānkòng xìtǒng, xiě yí fèn shǐyòng wéndàng.', '3. Learn the new monitoring system and write a usage guide.']
      ],
      gloss: [['本周', 'běn zhōu', 'this week'], ['覆盖率', 'fùgàilǜ', 'coverage'], ['百分之', 'bǎi fēn zhī', 'per cent'], ['列表', 'lièbiǎo', 'list'], ['加载', 'jiāzài', 'to load'], ['减少', 'jiǎnshǎo', 'to reduce'], ['一半', 'yíbàn', 'half'], ['故障', 'gùzhàng', 'fault; incident'], ['整理', 'zhěnglǐ', 'to sort out; to write up'], ['连不上', 'lián bu shàng', 'cannot connect'], ['下周一', 'xià zhōuyī', 'next Monday'], ['订单', 'dìngdān', 'order'], ['导出', 'dǎochū', 'to export'], ['提测', 'tícè', 'to hand over to QA'], ['联调', 'liántiáo', 'integration testing (front end with back end)'], ['监控', 'jiānkòng', 'monitoring'], ['使用', 'shǐyòng', 'to use']]
    },
    {
      id: 'scene-incident', stage: 3, kind: 'work', zh: '线上出问题了', en: 'Something broke in production', dialogue: true,
      lines: [
        ['紧急情况！线上支付接口一直报错，很多用户付不了钱。', 'Jǐnjí qíngkuàng! Xiànshàng zhīfù jiēkǒu yìzhí bàocuò, hěn duō yònghù fù bu liǎo qián.', 'Emergency! The payment API in production keeps throwing errors. Lots of users cannot pay.', '小张'],
        ['什么时候开始的？', 'Shénme shíhou kāishǐ de?', 'When did it start?', '我'],
        ['大概二十分钟以前，就是昨晚那个版本上线以后。', 'Dàgài èrshí fēnzhōng yǐqián, jiùshì zuówǎn nàge bǎnběn shàngxiàn yǐhòu.', 'About twenty minutes ago, right after last night\'s release went live.', '小张'],
        ['我先看一下日志。', 'Wǒ xiān kàn yíxià rìzhì.', 'Let me check the logs first.', '我'],
        ['找到了，是数据库连接超时，新版本的连接池配置写错了。', 'Zhǎodào le, shì shùjùkù liánjiē chāoshí, xīn bǎnběn de liánjiēchí pèizhì xiěcuò le.', 'Found it: database connection timeouts. The new version has a wrong connection pool setting.', '我'],
        ['能马上修复吗？', 'Néng mǎshàng xiūfù ma?', 'Can you fix it right away?', '组长'],
        ['改配置要重新部署，大概半个小时。我建议先回滚到上一个版本。', 'Gǎi pèizhì yào chóngxīn bùshǔ, dàgài bàn ge xiǎoshí. Wǒ jiànyì xiān huígǔn dào shàng yí ge bǎnběn.', 'Changing the config needs a redeploy, about half an hour. I suggest we roll back to the previous version first.', '我'],
        ['同意，先回滚，保证用户能正常付款。', 'Tóngyì, xiān huígǔn, bǎozhèng yònghù néng zhèngcháng fùkuǎn.', 'Agreed. Roll back first so users can pay normally.', '组长'],
        ['已经回滚了，报错没有了，支付恢复正常。', 'Yǐjīng huígǔn le, bàocuò méiyǒu le, zhīfù huīfù zhèngcháng.', 'Rolled back. The errors have stopped and payments are back to normal.', '小张'],
        ['辛苦了！明天上午我们开个会复盘一下，看看以后怎么避免。', 'Xīnkǔ le! Míngtiān shàngwǔ wǒmen kāi ge huì fùpán yíxià, kànkan yǐhòu zěnme bìmiǎn.', 'Thanks, everyone! Tomorrow morning let\'s hold a review and work out how to avoid this in future.', '组长'],
        ['好的，我今天把问题和原因写成文档，发到群里。', 'Hǎo de, wǒ jīntiān bǎ wèntí hé yuányīn xiěchéng wéndàng, fādào qún li.', 'Sure. Today I will write up the problem and the cause, and post it in the group.', '我']
      ],
      gloss: [['紧急', 'jǐnjí', 'urgent'], ['情况', 'qíngkuàng', 'situation'], ['付不了', 'fù bu liǎo', 'cannot pay'], ['大概', 'dàgài', 'about'], ['连接池', 'liánjiēchí', 'connection pool'], ['写错', 'xiěcuò', 'to write wrongly'], ['改', 'gǎi', 'to change'], ['重新', 'chóngxīn', 'again; anew'], ['保证', 'bǎozhèng', 'to make sure; to guarantee'], ['正常', 'zhèngcháng', 'normal'], ['付款', 'fùkuǎn', 'to pay'], ['恢复', 'huīfù', 'to recover'], ['避免', 'bìmiǎn', 'to avoid'], ['原因', 'yuányīn', 'cause'], ['群', 'qún', 'group chat']]
    },
    {
      id: 'scene-review', stage: 4, kind: 'work', zh: '代码审查', en: 'A code review', dialogue: true,
      lines: [
        ['你的合并请求我看了，整体思路没问题，有几个小地方想跟你讨论一下。', 'Nǐ de hébìng qǐngqiú wǒ kàn le, zhěngtǐ sīlù méi wèntí, yǒu jǐ ge xiǎo dìfang xiǎng gēn nǐ tǎolùn yíxià.', 'I looked at your merge request. The overall approach is fine; there are a few small things I would like to discuss.', '老陈'],
        ['好的，您说。', 'Hǎo de, nín shuō.', 'Sure, go ahead.', '我'],
        ['第一，这个函数太长了，一百多行，能不能拆成几个小函数？', 'Dì yī, zhège hánshù tài cháng le, yìbǎi duō háng, néng bu néng chāichéng jǐ ge xiǎo hánshù?', 'First, this function is too long, over a hundred lines. Could you split it into a few smaller ones?', '老陈'],
        ['可以，我把参数校验和数据处理分开。', 'Kěyǐ, wǒ bǎ cānshù jiàoyàn hé shùjù chǔlǐ fēnkāi.', 'Sure, I will separate the parameter validation from the data processing.', '我'],
        ['第二，这里没有处理异常。如果请求超时了，会怎么样？', 'Dì èr, zhèlǐ méiyǒu chǔlǐ yìcháng. Rúguǒ qǐngqiú chāoshí le, huì zěnmeyàng?', 'Second, there is no exception handling here. What happens if the request times out?', '老陈'],
        ['您说得对，我加一个重试，再加上日志。', 'Nín shuō de duì, wǒ jiā yí ge chóngshì, zài jiāshang rìzhì.', 'You are right. I will add a retry, plus logging.', '我'],
        ['第三，有些变量名不太清楚，最好让别人一看就懂。', 'Dì sān, yǒuxiē biànliàngmíng bú tài qīngchu, zuìhǎo ràng biérén yí kàn jiù dǒng.', 'Third, some variable names are unclear. Others should understand them at a glance.', '老陈'],
        ['好的。不过关于重试，我有一个问题：重试三次会不会让数据库压力太大？', 'Hǎo de. Búguò guānyú chóngshì, wǒ yǒu yí ge wèntí: chóngshì sān cì huì bu huì ràng shùjùkù yālì tài dà?', 'OK. But about the retry, one question: would three retries put too much load on the database?', '我'],
        ['好问题。重试之间加一点儿等待时间就行，每次翻倍。', 'Hǎo wèntí. Chóngshì zhījiān jiā yìdiǎnr děngdài shíjiān jiù xíng, měi cì fānbèi.', 'Good question. Just wait a little between retries, doubling the wait each time.', '老陈'],
        ['明白了。我今天改完，再提交一次，麻烦您再看一下。', 'Míngbai le. Wǒ jīntiān gǎiwán, zài tíjiāo yí cì, máfan nín zài kàn yíxià.', 'Got it. I will finish the changes today and submit again. Could you take another look then?', '我'],
        ['没问题。写得不错，继续加油！', 'Méi wèntí. Xiě de búcuò, jìxù jiāyóu!', 'No problem. Nicely done, keep it up!', '老陈']
      ],
      gloss: [['合并请求', 'hébìng qǐngqiú', 'merge request; pull request'], ['整体', 'zhěngtǐ', 'overall'], ['思路', 'sīlù', 'approach; line of thought'], ['行', 'háng', 'line (of code or text)'], ['拆', 'chāi', 'to split; to take apart'], ['校验', 'jiàoyàn', 'to validate'], ['处理', 'chǔlǐ', 'to handle; to process'], ['分开', 'fēnkāi', 'to separate'], ['重试', 'chóngshì', 'to retry'], ['变量名', 'biànliàngmíng', 'variable name'], ['最好', 'zuìhǎo', 'ideally; had better'], ['不过', 'búguò', 'but; however'], ['压力', 'yālì', 'pressure; load'], ['之间', 'zhījiān', 'between'], ['等待', 'děngdài', 'to wait'], ['翻倍', 'fānbèi', 'to double'], ['就行', 'jiù xíng', 'that will do'], ['不错', 'búcuò', 'pretty good'], ['继续', 'jìxù', 'to continue']]
    },
    {
      id: 'scene-interview', stage: 4, kind: 'work', zh: '技术面试', en: 'A technical interview', dialogue: true,
      lines: [
        ['你好，请先简单介绍一下你自己。', 'Nǐ hǎo, qǐng xiān jiǎndān jièshào yíxià nǐ zìjǐ.', 'Hello. Please start by briefly introducing yourself.', '面试官'],
        ['您好！我叫马克，做了五年后端开发，主要负责支付和订单系统。', 'Nín hǎo! Wǒ jiào Mǎkè, zuò le wǔ nián hòuduān kāifā, zhǔyào fùzé zhīfù hé dìngdān xìtǒng.', 'Hello! I am Mark. I have five years of back-end development, mainly on payment and order systems.', '我'],
        ['说说你最有挑战的一个项目吧。', 'Shuōshuo nǐ zuì yǒu tiǎozhàn de yí ge xiàngmù ba.', 'Tell me about your most challenging project.', '面试官'],
        ['去年我们的订单系统在大促的时候经常崩溃，我负责重构。', 'Qùnián wǒmen de dìngdān xìtǒng zài dàcù de shíhou jīngcháng bēngkuì, wǒ fùzé chónggòu.', 'Last year our order system kept crashing during big sales events, and I led the refactor.', '我'],
        ['我们加了缓存和消息队列，把下单的平均响应时间从两秒降到了两百毫秒。', 'Wǒmen jiā le huǎncún hé xiāoxi duìliè, bǎ xiàdān de píngjūn xiǎngyìng shíjiān cóng liǎng miǎo jiàngdào le liǎngbǎi háomiǎo.', 'We added caching and a message queue, and cut the average order response time from two seconds to two hundred milliseconds.', '我'],
        ['很好。在这个过程中，你遇到的最大困难是什么？', 'Hěn hǎo. Zài zhège guòchéng zhōng, nǐ yùdào de zuì dà kùnnan shì shénme?', 'Very good. What was the biggest difficulty along the way?', '面试官'],
        ['最难的是在不停服务的情况下迁移数据。我们分了三步，每一步都可以回滚。', 'Zuì nán de shì zài bù tíng fúwù de qíngkuàng xià qiānyí shùjù. Wǒmen fēn le sān bù, měi yí bù dōu kěyǐ huígǔn.', 'The hardest part was migrating data without stopping the service. We did it in three steps, and each one could be rolled back.', '我'],
        ['你为什么想离开现在的公司？', 'Nǐ wèishénme xiǎng líkāi xiànzài de gōngsī?', 'Why do you want to leave your current company?', '面试官'],
        ['我很感谢现在的团队，但是我想在更大的平台上挑战自己，也希望能在中国长期发展。', 'Wǒ hěn gǎnxiè xiànzài de tuánduì, dànshì wǒ xiǎng zài gèng dà de píngtái shang tiǎozhàn zìjǐ, yě xīwàng néng zài Zhōngguó chángqī fāzhǎn.', 'I am grateful to my current team, but I want to challenge myself on a bigger platform, and I hope to build a long-term career in China.', '我'],
        ['好的。你有什么问题想问我们吗？', 'Hǎo de. Nǐ yǒu shénme wèntí xiǎng wèn wǒmen ma?', 'OK. Do you have any questions for us?', '面试官'],
        ['有。请问团队现在用什么技术栈？新人入职以后有培训吗？', 'Yǒu. Qǐngwèn tuánduì xiànzài yòng shénme jìshùzhàn? Xīnrén rùzhí yǐhòu yǒu péixùn ma?', 'Yes. What tech stack does the team use? Is there training for new joiners?', '我']
      ],
      gloss: [['面试官', 'miànshìguān', 'interviewer'], ['挑战', 'tiǎozhàn', 'challenge; to challenge'], ['订单', 'dìngdān', 'order'], ['大促', 'dàcù', 'big sales event'], ['消息队列', 'xiāoxi duìliè', 'message queue'], ['下单', 'xiàdān', 'to place an order'], ['平均', 'píngjūn', 'average'], ['秒', 'miǎo', 'second'], ['降', 'jiàng', 'to drop; to lower'], ['毫秒', 'háomiǎo', 'millisecond'], ['过程', 'guòchéng', 'process'], ['困难', 'kùnnan', 'difficulty'], ['情况', 'qíngkuàng', 'situation; circumstances'], ['迁移', 'qiānyí', 'to migrate'], ['感谢', 'gǎnxiè', 'to be grateful'], ['平台', 'píngtái', 'platform'], ['长期', 'chángqī', 'long-term'], ['发展', 'fāzhǎn', 'to develop; career growth'], ['请问', 'qǐngwèn', 'may I ask'], ['新人', 'xīnrén', 'new joiner']]
    }
  ];
})(window.XE);
