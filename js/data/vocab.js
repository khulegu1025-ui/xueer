/* High-frequency vocabulary, organised by topic.
   Level 1 ≈ old HSK 1, level 2 ≈ old HSK 2, level 3 ≈ old HSK 3.
   Format per line: hanzi | pinyin | meaning | level */
(function (XE) {
  function T(id, en, zh, raw) {
    const words = raw.trim().split('\n').map(function (line) {
      const p = line.split('|').map(function (s) { return s.trim(); });
      return { hz: p[0], py: p[1], en: p[2], lv: Number(p[3]), topic: id };
    });
    return { id: id, en: en, zh: zh, words: words };
  }

  XE.data.topics = [
    T('greet', 'Greetings & essentials', '问候', `
你好|nǐ hǎo|hello|1
再见|zàijiàn|goodbye|1
谢谢|xièxie|thank you|1
不客气|bú kèqi|you're welcome|1
对不起|duìbuqǐ|sorry|1
没关系|méi guānxi|it doesn't matter; no problem|1
请|qǐng|please; to invite|1
喂|wéi|hello? (on the phone)|1
欢迎|huānyíng|to welcome|2
是|shì|to be (A is B)|1
不|bù|not; no|1
有|yǒu|to have; there is|1
没有|méiyǒu|not have; there isn't; didn't|1
叫|jiào|to be called; to call|1
名字|míngzi|name|1
姓|xìng|surname; to be surnamed|2
认识|rènshi|to know (a person); to recognise|1
高兴|gāoxìng|happy; glad|1
吗|ma|(yes/no question particle)|1
呢|ne|(particle: "and you?"; ongoing action)|1
吧|ba|(particle: suggestion; "I suppose")|2
啊|a|(particle: softens, exclaims)|3
好|hǎo|good; well; OK|1
对|duì|correct; right; towards|2
错|cuò|wrong; mistake|2
知道|zhīdào|to know (a fact)|2
懂|dǒng|to understand|2
明白|míngbai|to understand; clear|3
意思|yìsi|meaning|2
问题|wèntí|question; problem|2
帮助|bāngzhù|to help; help|2
帮忙|bāngmáng|to do a favour; help out|3
`),
    T('people', 'People & family', '人和家', `
我|wǒ|I; me|1
你|nǐ|you|1
您|nín|you (polite)|2
他|tā|he; him|1
她|tā|she; her|1
它|tā|it|2
我们|wǒmen|we; us|1
大家|dàjiā|everyone|2
自己|zìjǐ|oneself|3
别人|biérén|other people|3
人|rén|person|1
男|nán|male|2
女|nǚ|female|2
爸爸|bàba|dad|1
妈妈|māma|mum|1
儿子|érzi|son|1
女儿|nǚ'ér|daughter|1
哥哥|gēge|older brother|2
姐姐|jiějie|older sister|2
弟弟|dìdi|younger brother|2
妹妹|mèimei|younger sister|2
孩子|háizi|child|2
丈夫|zhàngfu|husband|2
妻子|qīzi|wife|2
爷爷|yéye|grandpa (father's side)|3
奶奶|nǎinai|grandma (father's side)|3
叔叔|shūshu|uncle|3
阿姨|āyí|aunt; auntie|3
朋友|péngyou|friend|1
同学|tóngxué|classmate|1
同事|tóngshì|colleague|3
邻居|línjū|neighbour|3
先生|xiānsheng|Mr.; husband|1
小姐|xiǎojiě|Miss; young lady|1
客人|kèrén|guest|3
家|jiā|home; family|1
结婚|jiéhūn|to get married|3
年轻|niánqīng|young|3
老|lǎo|old|3
`),
    T('numbers', 'Numbers & measure words', '数字', `
一|yī|one|1
二|èr|two|1
三|sān|three|1
四|sì|four|1
五|wǔ|five|1
六|liù|six|1
七|qī|seven|1
八|bā|eight|1
九|jiǔ|nine|1
十|shí|ten|1
零|líng|zero|2
两|liǎng|two (before a measure word)|2
百|bǎi|hundred|2
千|qiān|thousand|2
万|wàn|ten thousand|3
半|bàn|half|3
几|jǐ|how many (small number); a few|1
多少|duōshao|how many; how much|1
第一|dì-yī|first|2
个|gè|(general measure word)|1
本|běn|(measure word for books)|1
块|kuài|yuan (spoken); piece|1
些|xiē|some; a few|1
件|jiàn|(measure word for clothes, matters)|2
次|cì|time (occurrence)|2
双|shuāng|pair|3
条|tiáo|(measure word for long thin things)|3
张|zhāng|(measure word for flat things)|3
辆|liàng|(measure word for vehicles)|3
位|wèi|(polite measure word for people)|3
种|zhǒng|kind; type|3
层|céng|floor; layer|3
段|duàn|section; period|3
口|kǒu|mouth; (measure word for family members)|3
公斤|gōngjīn|kilogram|3
元|yuán|yuan (formal)|3
角|jiǎo|0.1 yuan; corner|3
分|fēn|minute; point; 0.01 yuan|3
`),
    T('time', 'Time & dates', '时间', `
今天|jīntiān|today|1
明天|míngtiān|tomorrow|1
昨天|zuótiān|yesterday|1
年|nián|year|1
去年|qùnián|last year|2
月|yuè|month; moon|1
日|rì|day; date (written)|2
号|hào|date (spoken); number|1
星期|xīngqī|week|1
周末|zhōumò|weekend|3
现在|xiànzài|now|1
时候|shíhou|time; moment|1
时间|shíjiān|time|2
小时|xiǎoshí|hour|2
分钟|fēnzhōng|minute|1
点|diǎn|o'clock; a little; dot|1
刻|kè|quarter (of an hour)|3
早上|zǎoshang|morning|2
上午|shàngwǔ|late morning; a.m.|1
中午|zhōngwǔ|noon|1
下午|xiàwǔ|afternoon|1
晚上|wǎnshang|evening|2
以前|yǐqián|before; in the past|3
刚才|gāngcái|just now|3
马上|mǎshàng|right away|3
已经|yǐjīng|already|2
最近|zuìjìn|recently|3
一会儿|yíhuìr|a moment|3
生日|shēngrì|birthday|2
节日|jiérì|festival; holiday|3
季节|jìjié|season|3
春|chūn|spring|3
夏|xià|summer|3
秋|qiū|autumn|3
冬|dōng|winter|3
过去|guòqù|the past; to pass by|3
久|jiǔ|long (time)|3
先|xiān|first; before|3
然后|ránhòu|then; after that|3
终于|zhōngyú|finally|3
突然|tūrán|suddenly|3
`),
    T('food', 'Food & drink', '吃喝', `
吃|chī|to eat|1
喝|hē|to drink|1
米饭|mǐfàn|cooked rice|1
菜|cài|dish; vegetable|1
茶|chá|tea|1
水|shuǐ|water|1
咖啡|kāfēi|coffee|2
牛奶|niúnǎi|milk|2
果汁|guǒzhī|fruit juice|3
啤酒|píjiǔ|beer|3
饮料|yǐnliào|drink; beverage|3
水果|shuǐguǒ|fruit|1
苹果|píngguǒ|apple|1
西瓜|xīguā|watermelon|2
香蕉|xiāngjiāo|banana|3
鸡蛋|jīdàn|egg|2
面条|miàntiáo|noodles|2
面包|miànbāo|bread|3
蛋糕|dàngāo|cake|3
羊肉|yángròu|mutton; lamb|2
鱼|yú|fish|2
饭店|fàndiàn|restaurant; hotel|1
菜单|càidān|menu|3
服务员|fúwùyuán|waiter; attendant|2
杯子|bēizi|cup; glass|1
碗|wǎn|bowl|3
盘子|pánzi|plate|3
筷子|kuàizi|chopsticks|3
好吃|hǎochī|tasty|2
甜|tián|sweet|3
饿|è|hungry|3
渴|kě|thirsty|3
饱|bǎo|full (after eating)|3
新鲜|xīnxiān|fresh|3
`),
    T('places', 'Places & directions', '地方', `
中国|Zhōngguó|China|1
北京|Běijīng|Beijing|1
国家|guójiā|country|3
城市|chéngshì|city|3
学校|xuéxiào|school|1
医院|yīyuàn|hospital|1
商店|shāngdiàn|shop|1
超市|chāoshì|supermarket|3
银行|yínháng|bank|3
宾馆|bīnguǎn|hotel|2
公园|gōngyuán|park|3
图书馆|túshūguǎn|library|3
机场|jīchǎng|airport|2
办公室|bàngōngshì|office|3
洗手间|xǐshǒujiān|toilet; restroom|3
地方|dìfang|place|3
街道|jiēdào|street|3
路|lù|road|2
哪儿|nǎr|where|1
这|zhè|this|1
那|nà|that|1
哪|nǎ|which|1
里|lǐ|inside|1
上|shàng|up; on; previous|1
下|xià|down; under; next|1
前面|qiánmiàn|in front|1
后面|hòumiàn|behind|1
左边|zuǒbian|left side|2
右边|yòubian|right side|2
旁边|pángbiān|beside|2
中间|zhōngjiān|middle; between|3
外|wài|outside|2
附近|fùjìn|nearby|3
东|dōng|east|3
南|nán|south|3
西|xī|west|3
北方|běifāng|the north|3
远|yuǎn|far|2
近|jìn|near|2
离|lí|away from (distance)|2
往|wǎng|towards|2
在|zài|at; in; to be (somewhere)|1
住|zhù|to live; to stay|1
地图|dìtú|map|3
世界|shìjiè|world|3
河|hé|river|3
`),
    T('travel', 'Transport & travel', '交通', `
去|qù|to go|1
来|lái|to come|1
回|huí|to return|1
到|dào|to arrive; to|2
走|zǒu|to walk; to leave|2
出|chū|to go out|2
进|jìn|to enter|2
坐|zuò|to sit; to take (bus, plane)|1
开|kāi|to open; to drive|1
骑|qí|to ride|3
出租车|chūzūchē|taxi|1
飞机|fēijī|plane|1
公共汽车|gōnggòng qìchē|bus|2
地铁|dìtiě|subway; metro|3
船|chuán|boat|3
票|piào|ticket|2
旅游|lǚyóu|to travel; tourism|2
护照|hùzhào|passport|3
行李箱|xínglixiāng|suitcase|3
司机|sījī|driver|3
起飞|qǐfēi|to take off|3
迟到|chídào|to be late|3
离开|líkāi|to leave|3
经过|jīngguò|to pass by; through|3
留学|liúxué|to study abroad|3
接|jiē|to pick up; to receive|3
送|sòng|to give (gift); to see off|2
带|dài|to bring; to take along|3
搬|bān|to move (house, objects)|3
`),
    T('daily', 'Home & daily routine', '日常', `
起床|qǐchuáng|to get up|2
睡觉|shuìjiào|to sleep; go to bed|1
洗|xǐ|to wash|2
洗澡|xǐzǎo|to shower; bathe|3
刷牙|shuāyá|to brush teeth|3
休息|xiūxi|to rest|2
打扫|dǎsǎo|to clean|3
房间|fángjiān|room|2
门|mén|door|2
桌子|zhuōzi|table; desk|1
椅子|yǐzi|chair|1
电视|diànshì|television|1
电脑|diànnǎo|computer|1
手机|shǒujī|mobile phone|2
冰箱|bīngxiāng|fridge|3
空调|kōngtiáo|air conditioner|3
灯|dēng|lamp; light|3
电梯|diàntī|lift; elevator|3
楼|lóu|building; floor|3
衣服|yīfu|clothes|1
衬衫|chènshān|shirt|3
裤子|kùzi|trousers|3
裙子|qúnzi|skirt|3
帽子|màozi|hat|3
皮鞋|píxié|leather shoes|3
穿|chuān|to wear|2
伞|sǎn|umbrella|3
手表|shǒubiǎo|watch|2
照片|zhàopiàn|photo|3
照相机|zhàoxiàngjī|camera|3
东西|dōngxi|thing; stuff|1
干净|gānjìng|clean|3
习惯|xíguàn|habit; to be used to|3
上网|shàngwǎng|to go online|3
打电话|dǎ diànhuà|to make a phone call|1
电子邮件|diànzǐ yóujiàn|email|3
信|xìn|letter|3
报纸|bàozhǐ|newspaper|2
新闻|xīnwén|news|3
`),
    T('study', 'Study & work', '学习工作', `
学习|xuéxí|to study|1
学生|xuésheng|student|1
老师|lǎoshī|teacher|1
教室|jiàoshì|classroom|2
课|kè|class; lesson|2
书|shū|book|1
字|zì|character; word|1
写|xiě|to write|1
读|dú|to read (aloud); to study|1
听|tīng|to listen|1
说|shuō|to speak; to say|1
汉语|Hànyǔ|Chinese (language)|1
中文|Zhōngwén|Chinese (language)|3
词典|cídiǎn|dictionary|3
字典|zìdiǎn|character dictionary|3
句子|jùzi|sentence|3
题|tí|question (in a test)|2
考试|kǎoshì|exam; to take an exam|2
成绩|chéngjì|grade; result|3
复习|fùxí|to review|3
练习|liànxí|to practise; exercise|3
作业|zuòyè|homework|3
年级|niánjí|grade; year (school)|3
班|bān|class; team|3
黑板|hēibǎn|blackboard|3
铅笔|qiānbǐ|pencil|2
笔记本|bǐjìběn|notebook; laptop|3
数学|shùxué|maths|3
历史|lìshǐ|history|3
文化|wénhuà|culture|3
水平|shuǐpíng|level; standard|3
提高|tígāo|to improve; raise|3
认真|rènzhēn|serious; conscientious|3
努力|nǔlì|to work hard|3
工作|gōngzuò|work; job; to work|1
上班|shàngbān|to go to work|2
公司|gōngsī|company|2
经理|jīnglǐ|manager|3
会议|huìyì|meeting|3
医生|yīshēng|doctor|1
校长|xiàozhǎng|headmaster|3
请假|qǐngjià|to ask for leave|3
完成|wánchéng|to complete|3
开始|kāishǐ|to begin|2
结束|jiéshù|to end|3
准备|zhǔnbèi|to prepare|2
`),
    T('shop', 'Shopping & money', '买东西', `
买|mǎi|to buy|1
卖|mài|to sell|2
钱|qián|money|1
贵|guì|expensive|2
便宜|piányi|cheap|2
一共|yígòng|altogether|3
换|huàn|to change; exchange|3
试|shì|to try|3
颜色|yánsè|colour|2
红|hóng|red|2
白|bái|white|2
黑|hēi|black|2
蓝|lán|blue|3
绿|lǜ|green|3
黄|huáng|yellow|3
大|dà|big|1
小|xiǎo|small|1
长|cháng|long|2
短|duǎn|short|3
新|xīn|new|2
旧|jiù|old (things)|3
要|yào|to want; will; need|2
给|gěi|to give; for|2
找|zhǎo|to look for; give change|2
用|yòng|to use|3
花|huā|flower; to spend|3
`),
    T('health', 'Health & body', '身体', `
身体|shēntǐ|body; health|2
生病|shēngbìng|to get ill|2
药|yào|medicine|2
疼|téng|painful; to hurt|3
发烧|fāshāo|to have a fever|3
感冒|gǎnmào|cold; to catch a cold|3
累|lèi|tired|2
舒服|shūfu|comfortable|3
健康|jiànkāng|healthy|3
检查|jiǎnchá|to check; examine|3
眼睛|yǎnjing|eye|2
鼻子|bízi|nose|3
耳朵|ěrduo|ear|3
脸|liǎn|face|3
头发|tóufa|hair|3
腿|tuǐ|leg|3
脚|jiǎo|foot|3
运动|yùndòng|sport; to exercise|2
锻炼|duànliàn|to work out|3
跑步|pǎobù|to run; jog|2
胖|pàng|fat|3
瘦|shòu|thin|3
高|gāo|tall; high|2
矮|ǎi|short (height)|3
个子|gèzi|height; build|3
`),
    T('nature', 'Weather & nature', '天气', `
天气|tiānqì|weather|1
冷|lěng|cold|1
热|rè|hot|1
下雨|xià yǔ|to rain|1
雪|xuě|snow|2
晴|qíng|sunny|2
阴|yīn|cloudy; overcast|2
刮风|guā fēng|to be windy|3
太阳|tàiyáng|sun|3
月亮|yuèliang|moon|3
树|shù|tree|3
草|cǎo|grass|3
花园|huāyuán|garden|3
环境|huánjìng|environment|3
动物|dòngwù|animal|3
猫|māo|cat|1
狗|gǒu|dog|1
鸟|niǎo|bird|3
马|mǎ|horse|3
熊猫|xióngmāo|panda|3
`),
    T('fun', 'Hobbies & free time', '爱好', `
喜欢|xǐhuan|to like|1
爱|ài|to love|1
爱好|àihào|hobby|3
兴趣|xìngqù|interest|3
感兴趣|gǎn xìngqù|to be interested|3
玩|wán|to play; have fun|2
看|kàn|to look; watch; read|1
看见|kànjiàn|to see|1
电影|diànyǐng|film|1
音乐|yīnyuè|music|3
唱歌|chàng gē|to sing|2
跳舞|tiàowǔ|to dance|2
游泳|yóuyǒng|to swim|2
打篮球|dǎ lánqiú|to play basketball|2
踢足球|tī zúqiú|to play football|2
爬山|pá shān|to hike; climb mountains|3
比赛|bǐsài|match; competition|3
体育|tǐyù|sports; PE|3
游戏|yóuxì|game|3
节目|jiémù|programme; show|3
故事|gùshi|story|3
画|huà|to draw; painting|3
聊天|liáotiān|to chat|3
见面|jiànmiàn|to meet|3
参加|cānjiā|to take part|3
礼物|lǐwù|gift|3
快乐|kuàilè|happy|2
笑|xiào|to laugh; smile|2
`),
    T('feel', 'Feelings & descriptions', '感觉', `
难过|nánguò|sad|3
生气|shēngqì|angry|3
害怕|hàipà|afraid|3
担心|dānxīn|to worry|3
放心|fàngxīn|to be at ease|3
着急|zháojí|anxious; in a hurry|3
满意|mǎnyì|satisfied|3
哭|kū|to cry|3
忙|máng|busy|2
漂亮|piàoliang|pretty|1
可爱|kě'ài|cute|3
聪明|cōngming|clever|3
热情|rèqíng|warm; enthusiastic|3
奇怪|qíguài|strange|3
安静|ānjìng|quiet|3
简单|jiǎndān|simple|3
容易|róngyì|easy|3
难|nán|difficult|3
方便|fāngbiàn|convenient|3
重要|zhòngyào|important|3
有名|yǒumíng|famous|3
特别|tèbié|special; especially|3
清楚|qīngchu|clear|3
坏|huài|bad; broken|3
快|kuài|fast|2
慢|màn|slow|2
多|duō|many; much|1
少|shǎo|few; little|1
真|zhēn|really; true|2
一样|yíyàng|the same|3
`),
    T('verbs', 'Core verbs', '动词', `
做|zuò|to do; to make|1
想|xiǎng|to think; to want; to miss|1
会|huì|can (learned skill); will|1
能|néng|can (able to)|1
可以|kěyǐ|can (allowed); may|2
应该|yīnggāi|should|3
必须|bìxū|must|3
觉得|juéde|to feel; to think|2
认为|rènwéi|to believe; to consider|3
希望|xīwàng|to hope|2
相信|xiāngxìn|to believe; trust|3
记得|jìde|to remember|3
忘记|wàngjì|to forget|3
发现|fāxiàn|to discover; notice|3
决定|juédìng|to decide|3
打算|dǎsuan|to plan; intend|3
告诉|gàosu|to tell|2
问|wèn|to ask|2
回答|huídá|to answer|2
介绍|jièshào|to introduce|2
让|ràng|to let; to make (someone do)|2
等|děng|to wait|2
拿|ná|to take; hold|3
放|fàng|to put; place|3
借|jiè|to borrow; lend|3
关|guān|to close; turn off|3
跟|gēn|with; to follow|3
选择|xuǎnzé|to choose|3
需要|xūyào|to need|3
愿意|yuànyì|to be willing|3
同意|tóngyì|to agree|3
照顾|zhàogù|to take care of|3
关心|guānxīn|to care about|3
了解|liǎojiě|to understand; find out|3
解决|jiějué|to solve|3
遇到|yùdào|to run into; encounter|3
讲|jiǎng|to tell; explain|3
教|jiāo|to teach|3
说话|shuōhuà|to speak; talk|2
站|zhàn|to stand; station|3
完|wán|to finish|2
影响|yǐngxiǎng|to influence; effect|3
注意|zhùyì|to pay attention|3
小心|xiǎoxīn|to be careful|3
祝|zhù|to wish|3
`),
    T('grammar', 'Grammar & linking words', '虚词', `
的|de|(possessive / describing particle)|1
了|le|(completed action; change of state)|1
过|guo|(experience: have done)|2
着|zhe|(ongoing state)|2
得|de|(links verb to how well it's done)|2
地|de|(turns adjective into adverb)|3
和|hé|and (between nouns)|1
很|hěn|very|1
太|tài|too; extremely|1
非常|fēicháng|extremely|2
最|zuì|most|2
更|gèng|even more|3
比较|bǐjiào|relatively; to compare|3
都|dōu|all; both|1
也|yě|also|2
还|hái|still; also|2
再|zài|again (future)|2
又|yòu|again (past)|3
就|jiù|then; right away; just|2
才|cái|only then; not until|3
只|zhǐ|only|3
一起|yìqǐ|together|2
一定|yídìng|certainly|3
一直|yìzhí|all along; straight|3
经常|jīngcháng|often|3
总是|zǒngshì|always|3
正在|zhèngzài|in the middle of (doing)|2
当然|dāngrán|of course|3
其实|qíshí|actually|3
几乎|jīhū|almost|3
比|bǐ|than (comparison)|2
从|cóng|from|2
向|xiàng|towards|3
为|wèi|for|3
为了|wèile|in order to|3
关于|guānyú|about; concerning|3
除了|chúle|except; besides|3
被|bèi|by (passive)|3
把|bǎ|(moves the object before the verb)|3
因为|yīnwèi|because|2
所以|suǒyǐ|so; therefore|2
虽然|suīrán|although|2
但是|dànshì|but|2
如果|rúguǒ|if|3
或者|huòzhě|or (statements)|3
还是|háishi|or (questions); still|3
别|bié|don't|2
什么|shénme|what|1
谁|shéi|who|1
怎么|zěnme|how|1
怎么样|zěnmeyàng|how about; how is it|1
为什么|wèishénme|why|2
多么|duōme|how (exclamation)|3
每|měi|every|2
其他|qítā|other|3
一下|yíxià|a bit; briefly|2
一点儿|yìdiǎnr|a little|1
一般|yìbān|usually; ordinary|3
一边|yìbiān|while (doing two things)|3
越|yuè|the more…|3
像|xiàng|to resemble; like|3
极|jí|extremely|3
`)
  ];

  // Flat list and lookup by hanzi.
  XE.data.words = [];
  XE.data.wordIndex = {};
  XE.data.topics.forEach(function (t) {
    t.words.forEach(function (w) {
      if (!XE.data.wordIndex[w.hz]) {
        XE.data.wordIndex[w.hz] = w;
        XE.data.words.push(w);
      }
    });
  });
})(window.XE);
