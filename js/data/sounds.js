/* Pronunciation data: initials, finals, tones, tone pairs, tone changes. */
(function (XE) {
  XE.data.initials = [
    { group: 'Lips', note: 'p has a strong puff of air; b has none. Neither is "voiced" like English b.', items: [['b', '八', 'bā'], ['p', '怕', 'pà'], ['m', '妈', 'mā'], ['f', '发', 'fā']] },
    { group: 'Tongue tip', note: 't has a puff of air; d has none.', items: [['d', '大', 'dà'], ['t', '他', 'tā'], ['n', '你', 'nǐ'], ['l', '来', 'lái']] },
    { group: 'Back of tongue', note: 'k has a puff of air; g has none. h is rougher than English h, closer to the "ch" in Scottish "loch".', items: [['g', '哥', 'gē'], ['k', '看', 'kàn'], ['h', '好', 'hǎo']] },
    { group: 'Flat tongue, smile', note: 'Tongue tip down behind the lower teeth, lips spread. q has a puff of air. These are always followed by i or ü.', items: [['j', '鸡', 'jī'], ['q', '七', 'qī'], ['x', '西', 'xī']] },
    { group: 'Curled tongue', note: 'Curl the tongue tip up towards the roof of your mouth. ch has a puff of air. r is like a buzzing English "r" in "pleasure".', items: [['zh', '知', 'zhī'], ['ch', '吃', 'chī'], ['sh', '是', 'shì'], ['r', '日', 'rì']] },
    { group: 'Flat tongue, front', note: 'Tongue flat behind the upper teeth. z = "ds" in "kids"; c = "ts" in "cats" with a puff of air; s = s.', items: [['z', '字', 'zì'], ['c', '词', 'cí'], ['s', '四', 'sì']] }
  ];

  XE.data.finals = [
    { f: 'a', hz: '八', py: 'bā', tip: 'Open "ah", as in "father".' },
    { f: 'o', hz: '我', py: 'wǒ', tip: 'Rounded "aw", sliding from u: wo = "waw".' },
    { f: 'e', hz: '饿', py: 'è', tip: 'Not "eh". Say "uh" from the back of the throat with unrounded lips.' },
    { f: 'i', hz: '一', py: 'yī', tip: '"ee" as in "see".' },
    { f: '-i (zh ch sh r)', hz: '是', py: 'shì', tip: 'No real vowel: hold the curled-tongue buzz of the consonant.' },
    { f: '-i (z c s)', hz: '四', py: 'sì', tip: 'No real vowel: hold the flat buzz of the consonant, like a bee.' },
    { f: 'u', hz: '五', py: 'wǔ', tip: '"oo" as in "food", lips rounded and pushed forward.' },
    { f: 'ü', hz: '绿', py: 'lǜ', tip: 'Say "ee" and round your lips without moving your tongue.' },
    { f: 'ai', hz: '爱', py: 'ài', tip: 'As in "eye".' },
    { f: 'ei', hz: '美', py: 'měi', tip: 'As in "may".' },
    { f: 'ao', hz: '好', py: 'hǎo', tip: 'As in "how".' },
    { f: 'ou', hz: '走', py: 'zǒu', tip: 'As in "go".' },
    { f: 'ie', hz: '谢', py: 'xiè', tip: '"ee-eh": "yeah" said quickly.' },
    { f: 'üe', hz: '学', py: 'xué', tip: 'ü + "eh". Written ue after j q x y.' },
    { f: 'iu (iou)', hz: '六', py: 'liù', tip: 'Hidden o: say "lee-oh".' },
    { f: 'ui (uei)', hz: '对', py: 'duì', tip: 'Hidden e: say "dway".' },
    { f: 'an', hz: '三', py: 'sān', tip: 'Front n: tongue touches the ridge behind your teeth.' },
    { f: 'ang', hz: '上', py: 'shàng', tip: 'Back ng: mouth open, sound resonates in the back.' },
    { f: 'en', hz: '门', py: 'mén', tip: '"un" as in "under", ending in front n.' },
    { f: 'eng', hz: '朋', py: 'péng', tip: '"ung" as in "lung".' },
    { f: 'ian', hz: '天', py: 'tiān', tip: 'Sounds like "yen", not "yan".' },
    { f: 'in', hz: '新', py: 'xīn', tip: '"een" with front n.' },
    { f: 'ing', hz: '星', py: 'xīng', tip: '"eeng", the n moves to the back.' },
    { f: 'ong', hz: '红', py: 'hóng', tip: '"oong", lips rounded.' },
    { f: 'un (uen)', hz: '春', py: 'chūn', tip: 'Hidden e: "chwen". After j q x y, un = ün.' },
    { f: 'üan', hz: '远', py: 'yuǎn', tip: 'Sounds like "ywen". Written uan after j q x y.' },
    { f: 'er', hz: '二', py: 'èr', tip: 'Like American "are" with the tongue curled.' }
  ];

  XE.data.spelling = [
    { t: 'y and w', d: 'When a syllable starts with i, u or ü, it gets y or w: i → yi, ia → ya, u → wu, ua → wa, ü → yu.' },
    { t: 'The ü rule', d: 'After j, q, x and y, ü is written u but still pronounced ü: ju, qu, xu, yu. Only after n and l do you see the dots: nü, lü.' },
    { t: 'Shortened spellings', d: 'iou → iu (六 liù), uei → ui (对 duì), uen → un (春 chūn). The hidden vowel is still pronounced.' },
    { t: 'Where the tone mark goes', d: 'On a or e if present; on the o in ou; otherwise on the last vowel (liù, duì).' }
  ];

  XE.data.tones = [
    { n: 1, name: 'First tone', shape: 'High and flat', contour: [5, 5], tip: 'Sing a high note and hold it. Like a doctor asking you to say "aaah".', set: [['妈', 'mā'], ['八', 'bā'], ['汤', 'tāng'], ['衣', 'yī'], ['屋', 'wū']] },
    { n: 2, name: 'Second tone', shape: 'Rising', contour: [3, 5], tip: 'Rise from the middle like a surprised question: "What?"', set: [['麻', 'má'], ['拔', 'bá'], ['糖', 'táng'], ['姨', 'yí'], ['无', 'wú']] },
    { n: 3, name: 'Third tone', shape: 'Low, dipping', contour: [2, 1, 4], tip: 'Go low and creaky. In normal speech it usually stays low and does not rise back up.', set: [['马', 'mǎ'], ['把', 'bǎ'], ['躺', 'tǎng'], ['椅', 'yǐ'], ['五', 'wǔ']] },
    { n: 4, name: 'Fourth tone', shape: 'Falling sharply', contour: [5, 1], tip: 'A short, firm drop, like saying "No!" to a dog.', set: [['骂', 'mà'], ['爸', 'bà'], ['烫', 'tàng'], ['意', 'yì'], ['雾', 'wù']] }
  ];

  XE.data.sandhi = [
    { t: 'Two third tones in a row', d: 'The first becomes a second tone. You still write 3 + 3.', ex: [['你好', 'nǐ hǎo', 'said ní hǎo'], ['很好', 'hěn hǎo', 'said hén hǎo'], ['可以', 'kěyǐ', 'said kéyǐ']] },
    { t: 'The half-third tone', d: 'Before tones 1, 2, 4 and neutral, a third tone only goes low and stays there.', ex: [['老师', 'lǎoshī', 'low, then high'], ['好吃', 'hǎochī', 'low, then high']] },
    { t: '不 bù', d: 'Becomes bú before a fourth tone.', ex: [['不是', 'bú shì', 'not bù shì'], ['不要', 'bú yào', 'not bù yào'], ['不好', 'bù hǎo', 'unchanged']] },
    { t: '一 yī', d: 'Becomes yí before a fourth tone and yì before tones 1, 2 and 3. Stays yī when counting or at the end.', ex: [['一个', 'yí ge', 'before 4th'], ['一天', 'yì tiān', 'before 1st'], ['第一', 'dì-yī', 'unchanged']] },
    { t: 'The neutral tone', d: 'Short and light, its pitch depends on the syllable before it. Common in particles and the second half of many words.', ex: [['妈妈', 'māma', ''], ['朋友', 'péngyou', ''], ['谢谢', 'xièxie', '']] }
  ];

  /* Tone-pair bank: key "a-b" where 5 = neutral. 3-3 is left out because it is said as 2-3. */
  XE.data.pairs = {
    '1-1': [['飞机', 'fēijī', 'plane'], ['今天', 'jīntiān', 'today'], ['咖啡', 'kāfēi', 'coffee'], ['星期', 'xīngqī', 'week'], ['公司', 'gōngsī', 'company']],
    '1-2': [['中国', 'Zhōngguó', 'China'], ['欢迎', 'huānyíng', 'welcome'], ['新年', 'xīnnián', 'new year'], ['工人', 'gōngrén', 'worker'], ['生活', 'shēnghuó', 'life']],
    '1-3': [['铅笔', 'qiānbǐ', 'pencil'], ['身体', 'shēntǐ', 'body'], ['机场', 'jīchǎng', 'airport'], ['开始', 'kāishǐ', 'to begin'], ['发展', 'fāzhǎn', 'to develop']],
    '1-4': [['音乐', 'yīnyuè', 'music'], ['安静', 'ānjìng', 'quiet'], ['生日', 'shēngrì', 'birthday'], ['天气', 'tiānqì', 'weather'], ['车站', 'chēzhàn', 'station']],
    '1-5': [['妈妈', 'māma', 'mum'], ['东西', 'dōngxi', 'thing'], ['先生', 'xiānsheng', 'Mr.'], ['哥哥', 'gēge', 'older brother'], ['休息', 'xiūxi', 'to rest']],
    '2-1': [['明天', 'míngtiān', 'tomorrow'], ['房间', 'fángjiān', 'room'], ['时间', 'shíjiān', 'time'], ['南方', 'nánfāng', 'the south'], ['爬山', 'pá shān', 'to hike']],
    '2-2': [['银行', 'yínháng', 'bank'], ['学习', 'xuéxí', 'to study'], ['同学', 'tóngxué', 'classmate'], ['回答', 'huídá', 'to answer'], ['人民', 'rénmín', 'the people']],
    '2-3': [['牛奶', 'niúnǎi', 'milk'], ['苹果', 'píngguǒ', 'apple'], ['游泳', 'yóuyǒng', 'to swim'], ['没有', 'méiyǒu', 'not have'], ['词典', 'cídiǎn', 'dictionary']],
    '2-4': [['学校', 'xuéxiào', 'school'], ['同事', 'tóngshì', 'colleague'], ['节目', 'jiémù', 'programme'], ['迟到', 'chídào', 'to be late'], ['习惯', 'xíguàn', 'habit']],
    '2-5': [['朋友', 'péngyou', 'friend'], ['名字', 'míngzi', 'name'], ['孩子', 'háizi', 'child'], ['什么', 'shénme', 'what'], ['时候', 'shíhou', 'time']],
    '3-1': [['北京', 'Běijīng', 'Beijing'], ['老师', 'lǎoshī', 'teacher'], ['首都', 'shǒudū', 'capital'], ['小心', 'xiǎoxīn', 'careful'], ['手机', 'shǒujī', 'phone']],
    '3-2': [['美国', 'Měiguó', 'USA'], ['旅游', 'lǚyóu', 'to travel'], ['女儿', 'nǚ\'ér', 'daughter'], ['法国', 'Fǎguó', 'France'], ['起床', 'qǐchuáng', 'to get up']],
    '3-4': [['可是', 'kěshì', 'but'], ['礼物', 'lǐwù', 'gift'], ['考试', 'kǎoshì', 'exam'], ['比赛', 'bǐsài', 'match'], ['好看', 'hǎokàn', 'good-looking']],
    '3-5': [['喜欢', 'xǐhuan', 'to like'], ['椅子', 'yǐzi', 'chair'], ['姐姐', 'jiějie', 'older sister'], ['奶奶', 'nǎinai', 'grandma'], ['我们', 'wǒmen', 'we']],
    '4-1': [['面包', 'miànbāo', 'bread'], ['汽车', 'qìchē', 'car'], ['大家', 'dàjiā', 'everyone'], ['唱歌', 'chàng gē', 'to sing'], ['上班', 'shàngbān', 'to go to work']],
    '4-2': [['复习', 'fùxí', 'to review'], ['问题', 'wèntí', 'question'], ['去年', 'qùnián', 'last year'], ['练习', 'liànxí', 'to practise'], ['季节', 'jìjié', 'season']],
    '4-3': [['汉语', 'Hànyǔ', 'Chinese'], ['电脑', 'diànnǎo', 'computer'], ['跳舞', 'tiàowǔ', 'to dance'], ['字典', 'zìdiǎn', 'dictionary'], ['下雨', 'xià yǔ', 'to rain']],
    '4-4': [['再见', 'zàijiàn', 'goodbye'], ['电视', 'diànshì', 'TV'], ['现在', 'xiànzài', 'now'], ['睡觉', 'shuìjiào', 'to sleep'], ['大概', 'dàgài', 'probably']],
    '4-5': [['爸爸', 'bàba', 'dad'], ['谢谢', 'xièxie', 'thanks'], ['弟弟', 'dìdi', 'younger brother'], ['意思', 'yìsi', 'meaning'], ['漂亮', 'piàoliang', 'pretty']]
  };
})(window.XE);
