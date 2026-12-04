/* Writing checker: finds the mistakes learners make most in their first years of Chinese, explains each
   one in plain English and suggests a fix. It runs in the browser, instantly and offline.
   What it checks: wrong characters picked from the pinyin keyboard (再见 not 在见), 是 before adjectives,
   word order of time and place, 吗 with question words, measure words, 不 and 没, 的 and 得, 和, 也 and 都,
   比 comparisons, ages, punctuation. What it cannot do: tell whether a sentence says what you meant.
   Each rule only fires on a clear pattern; "Check this" marks the ones that are usually, not always, wrong. */
(function (XE) {
  'use strict';
  var U = XE.U;
  var G = {};

  function set(s) { var o = {}; s.split(/\s+/).forEach(function (w) { if (w) o[w] = true; }); return o; }

  var PRON = set('我 你 他 她 它 您 我们 你们 他们 她们 咱们 大家');
  var SUBJ = Object.assign(set('今天 明天 天气 这 那 这个 那个 这儿 那儿 中文 汉语 工作 生活 学习 北京 上海 中国 我妈妈 我爸爸 我朋友'), PRON);
  var ADJ = set('好 高 矮 大 小 忙 累 饿 渴 冷 热 贵 便宜 快 慢 难 容易 漂亮 好看 好吃 好喝 好听 高兴 开心 快乐 舒服 有意思 没意思 ' +
    '聪明 可爱 帅 远 近 新 旧 长 短 早 晚 干净 胖 瘦 年轻 重要 方便 安静 热闹 简单 有名 好玩 难过 生气 紧张 认真 努力 健康 幸福 ' +
    '无聊 辛苦 清楚 奇怪 危险 安全 不错 美 酷 棒 丑 脏 凉快 暖和 精彩 流利 厉害 忙碌 满意 着急 害怕 困 饱');
  var DEG = set('很 非常 太 真 特别 挺 比较 更 最 有点 有点儿 十分 相当 越来越');
  var DEG2 = set('很 非常 太 真 特别 挺 十分');
  var QW = set('什么 谁 哪 哪儿 哪里 哪个 哪些 几 多少 怎么 怎么样 为什么 什么时候 什么样');
  var EMBED = set('知道 不知道 明白 记得 忘了 告诉 问 想知道 确定 清楚 猜 看看');
  var TIME = set('今天 明天 昨天 后天 前天 每天 早上 上午 中午 下午 晚上 现在 周末 今年 明年 去年 刚才 以后 今晚 昨晚 ' +
    '星期一 星期二 星期三 星期四 星期五 星期六 星期天 星期日 周一 周二 周三 周四 周五 周六 周日');
  var PAST = set('昨天 前天 去年 刚才 上个月 上星期 上周 那天 上次 昨晚');
  var ACT = set('去 来 吃 喝 看 买 做 说 学 写 见 听 读 睡觉 吃饭 喝茶 上班 下班 上课 下课 回家 回 到 打 玩 玩儿 找 给 开 坐 走 跑 跑步 ' +
    '起床 洗澡 打电话 学习 工作 看书 唱歌 跳舞 游泳 旅游 旅行 见面 参加 用 拿 送 帮 帮助 告诉 问 打球 做饭 上网 休息');
  var VERB = Object.assign(set('是 有 喜欢 爱 想 要 会 能 觉得 知道 认识 住'), ACT);
  var PLACE = set('家 学校 公司 中国 北京 上海 美国 英国 日本 这儿 那儿 哪儿 这里 那里 哪里 饭店 餐厅 医院 商店 银行 机场 火车站 车站 ' +
    '办公室 图书馆 房间 超市 宿舍 酒店 宾馆 咖啡馆 公园 外面 里面 教室 大学 中学 小学 城市 国外 网上 家里');
  var ZAI_OK = set('住 放 坐 站 生 出生 写 停 躺 留 掉 挂 睡 长大 生活 发生 摆 走');
  var NUM = set('一 二 两 三 四 五 六 七 八 九 十 几 百 千 万');
  var DEM = set('这 那 哪 每');
  var MW_OF = { 书: '本', 猫: '只', 狗: '只', 车: '辆', 汽车: '辆', 电脑: '台', 衣服: '件', 电影: '部', 歌: '首', 椅子: '把', 桌子: '张', 老师: '位', 医生: '位' };
  var NOUN = Object.assign(set('人 朋友 学生 苹果 杯子 孩子 儿子 女儿 手机 东西 问题 房间 公司 学校 城市 国家 汉字 同学 同事 哥哥 姐姐 弟弟 妹妹 房子 菜 饭店 中国人'), MW_OF);
  var MW = set('个 本 杯 只 张 件 位 口 次 块 天 岁 种 辆 台 部 首 把 碗 瓶 双 斤 公斤 分钟 小时 个月 年 节 层 遍 条');
  var VERB_DE = set('说 写 跑 做 学 吃 唱 跳 走 睡 起 来 讲 读 念 打 玩 画 考 干 长 住 穿 笑 哭 学习 工作 准备 回答 练习 说话 唱歌 跳舞');
  var PART = set('了 吗 呢 啊 吧 呀 啦');
  var WITH = set('想 要 喜欢 爱 会 能 可以 愿意 打算 准备 常常 经常 一起 不 也 都 还 没 别 应该 得 去 来');

  var PLACE_RE = '(?:学校|公司|中国|北京|上海|这儿|那儿|哪儿|这里|那里|哪里|饭店|医院|商店|银行|机场|办公室|图书馆|房间|超市|宿舍|家)';

  /* ---------- Reading the text ---------- */

  /* Words with their positions, grouped into clauses (between commas) and sentences (between 。！？). */
  function parse(text) {
    var toks = [], pos = 0;
    XE.lex.segment(text).forEach(function (t) { toks.push({ t: t.t, han: t.han, w: t.w, s: pos, e: pos + t.t.length }); pos += t.t.length; });
    var clauses = [], cur = null, sent = 0;
    toks.forEach(function (t) {
      if (t.han) { if (!cur) { cur = { toks: [], sent: sent }; clauses.push(cur); } cur.toks.push(t); return; }
      if (/[，,、；;：:。！？!?.\n…]/.test(t.t)) {
        if (cur) cur.after = t;
        cur = null;
        if (/[。！？!?.\n]/.test(t.t)) sent++;
        return;
      }
      if (cur && t.t.trim()) cur.toks.push(t); // a name or number written in Latin letters stays in the clause
    });
    var sents = [];
    clauses.forEach(function (c) {
      c.s = c.toks[0].s; c.e = c.toks[c.toks.length - 1].e;
      (sents[c.sent] || (sents[c.sent] = { clauses: [] })).clauses.push(c);
    });
    sents = sents.filter(Boolean);
    sents.forEach(function (s) {
      s.toks = [].concat.apply([], s.clauses.map(function (c) { return c.toks; }));
      var last = s.clauses[s.clauses.length - 1];
      s.after = last.after ? last.after.t : '';
      s.afterTok = last.after || null;
      s.q = /[？?]/.test(s.after);
      s.s = s.clauses[0].s; s.e = last.e;
    });
    return { text: text, toks: toks, clauses: clauses, sents: sents };
  }

  function words(list) { return list.map(function (t) { return t.t; }).join(''); }
  function has(list, dict) { return list.some(function (t) { return dict[t.t]; }); }
  function idx(list, w) { for (var i = 0; i < list.length; i++) if (list[i].t === w) return i; return -1; }

  /* ---------- The rules ---------- */
  /* Each rule calls add(key, level, start, end, replacement or null, title, why).
     Levels: error (wrong), warn (usually wrong: check it), tip (style and punctuation). */

  function re(rx, fn) {
    return function (p, add) {
      var r = new RegExp(rx.source, 'g'), m;
      while ((m = r.exec(p.text))) { fn(m, add); if (!m[0].length) r.lastIndex++; }
    };
  }

  var RULES = [
    /* Wrong characters picked from the keyboard list */
    re(/在见/, function (m, add) { add('zaijian', 'error', m.index, m.index + 2, '再见', 'Wrong character: 再见', 'Goodbye is 再见. 再 (zài) means "again"; 在 (also zài) means "at" or "in". Both come up when you type zai, so check which one you picked.'); }),
    re(new RegExp('再(?=' + PLACE_RE + ')'), function (m, add) { add('zai-place', 'error', m.index, m.index + 1, '在', 'Wrong character: 在 for "at"', 'To say where someone or something is, use 在: 我在家. 再 means "again" (再见, 再说一次).'); }),
    re(/(请|明天|下次|以后|欢迎|有空)在(来|去|说|看|见)/, function (m, add) { var i = m.index + m[1].length; add('zai-again', 'error', i, i + 1, '再', 'Wrong character: 再 for "again"', '再 means "again" or "come back another time": 欢迎再来, 明天再说. 在 means "at" or "in".'); }),
    re(/以经|已后|已前|好象|做业|工做/, function (m, add) {
      var fix = { 以经: '已经', 已后: '以后', 已前: '以前', 好象: '好像', 做业: '作业', 工做: '工作' }[m[0]];
      add('typo', 'error', m.index, m.index + 2, fix, 'Wrong character', 'These sound the same, so the keyboard offers both. The word is written ' + fix + '.');
    }),
    re(/做(?=飞机|火车|公共汽车|汽车|地铁|出租车|船|车)/, function (m, add) { add('zuo-ride', 'error', m.index, m.index + 1, '坐', 'Wrong character: 坐 for riding', 'You 坐 (sit on) a bus, train or plane: 坐飞机, 坐地铁. 做 means "to do" or "to make".'); }),
    re(/坐(?=作业|饭|菜)/, function (m, add) { add('zuo-do', 'error', m.index, m.index + 1, '做', 'Wrong character: 做 for "do"', '做 means "to do" or "to make": 做作业, 做饭. 坐 means "to sit" or "to ride".'); }),
    re(/没是/, function (m, add) { add('mei-shi', 'error', m.index, m.index + 1, '不', '不是, never 没是', '是 is always made negative with 不: 我不是学生.'); }),
    re(/不有/, function (m, add) { add('bu-you', 'error', m.index, m.index + 1, '没', '没有, never 不有', '有 is always made negative with 没: 我没有时间.'); }),
    re(/两十|第两/, function (m, add) { add('liang-shi', 'error', m.index, m.index + 1, '二', '二 in numbers', 'In counting and in numbers like 二十 (20) and 第二 (second), 2 is 二. 两 is only for "two of something": 两个人.'); }),
    re(/叫是/, function (m, add) { add('jiao-shi', 'error', m.index + 1, m.index + 2, '', 'No 是 after 叫', '叫 already means "to be called": 我叫马克.'); }),
    re(/有(?=(?:[一二两三四五六七八九十几百]+|\d+)岁)/, function (m, add) { if (m.input[m.index - 1] === '没') return; add('you-age', 'error', m.index, m.index + 1, '', 'Ages do not use 有', 'Say an age with just the number and 岁: 我二十五岁. (有 here sounds like "I have 25 years".)'); }),
    re(/是(?=(?:[一二两三四五六七八九十几百]+|\d+)岁)/, function (m, add) { if (m.input[m.index - 1] === '不') return; add('shi-age', 'tip', m.index, m.index + 1, '', 'Ages usually skip 是', 'Chinese says ages without a verb: 我二十五岁. 是 is not wrong, just less natural.'); }),
    re(/(很多|一些|[一二两三四五六七八九十几]个)([一-鿿]{1,3}?)们/, function (m, add) {
      if (/[我你他她它咱]$/.test(m[2])) return; // 我们, 他们: the 们 belongs to a pronoun
      var i = m.index + m[0].length - 1;
      add('men', 'error', i, i + 1, '', 'No 们 after a number', '们 is not used when a number or 很多 already says there are several: 三个朋友, 很多人.');
    }),
    re(/(我|你|他|她|的|是|了|在|不|很|也|都|和|吗|呢|就|要|会)\1/, function (m, add) { add('double', 'error', m.index + 1, m.index + 2, '', 'Typed twice', 'You typed ' + m[1] + ' twice in a row.'); }),

    /* 是 with adjectives */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks;
        for (var i = 0; i < t.length; i++) {
          if (t[i].t !== '是' || (t[i - 1] && /^(不|也不|都不|就|还|真|只|总|老|可|要|于|但)$/.test(t[i - 1].t))) continue;
          var j = i + 1, deg = t[j] && DEG[t[j].t];
          if (deg) j++;
          var a = t[j];
          if (!a || !ADJ[a.t]) continue;
          var rest = t[j + 1];
          if (rest && !PART[rest.t]) continue; // 是好人, 是很好的书: the adjective describes a noun, which is fine
          add('shi-adj', 'error', t[i].s, t[i].e, deg ? '' : '很', 'No 是 before an adjective',
            'Adjectives work like verbs in Chinese, so they do not take 是. Use 很 (or 非常, 有点儿) instead: 我很好, not 我是好.');
        }
      });
    },

    /* A bare adjective: 我忙 sounds like a comparison ("I am the busy one") */
    function (p, add) {
      p.sents.forEach(function (s) {
        if (s.q) return;
        s.clauses.forEach(function (c) {
          var t = c.toks, n = t.length, a = t[n - 1];
          if (!a || !ADJ[a.t] || !SUBJ[t[0].t]) return;
          if (!(n === 2 || (n === 3 && /^(也|都|还|今天|现在|最近|每天)$/.test(t[1].t)))) return;
          add('bare-adj', 'tip', a.s, a.e, '很' + a.t, 'Add 很 before the adjective',
            'On its own, ' + words(t) + ' sounds like half of a comparison (as if you went on "…but you are not"). 很 makes it a plain statement: ' + words(t.slice(0, n - 1)) + '很' + a.t + '. Here 很 adds little "very".');
        });
      });
    },

    /* Two degree words */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks;
        for (var i = 0; i + 1 < t.length; i++) {
          if (DEG2[t[i].t] && DEG2[t[i + 1].t]) add('deg2', 'error', t[i].s, t[i].e, '', 'One degree word is enough', '很, 非常, 太 and 真 each mean "very"; use one: 非常好.');
        }
      });
    },

    /* 太 … 了 */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks, n = t.length;
        for (var i = 0; i + 1 < n; i++) {
          if (t[i].t !== '太' || !ADJ[t[i + 1].t] || i + 2 !== n || (t[i - 1] && t[i - 1].t === '不')) continue;
          add('tai-le', 'tip', t[i + 1].s, t[i + 1].e, t[i + 1].t + '了', '太 … 了', 'Exclamations with 太 end with 了: 太贵了！ (不太 is different: 不太好 needs no 了.)');
        }
      });
    },

    /* 吗 with a question word, or with 是不是 */
    function (p, add) {
      p.sents.forEach(function (s) {
        var t = s.toks, m = idx(t, '吗');
        if (m < 0) return;
        var q = -1;
        for (var i = 0; i < m; i++) if (QW[t[i].t]) { q = i; break; }
        if (q >= 0) {
          var embedded = t.slice(0, q).some(function (x) { return EMBED[x.t]; });
          var some = t[q - 1] && /^(点|点儿|一点儿|些|有)$/.test(t[q - 1].t); // 吃点什么吗, 有谁…吗: "anything", "anyone"
          if (!embedded && !some) add('ma-qw', 'error', t[m].s, t[m].e, '', 'No 吗 with ' + t[q].t, 'A question that already has a question word (什么, 哪儿, 谁, 几, 为什么…) does not take 吗: 你去哪儿？');
          return;
        }
        var str = words(t);
        if (/(.{1,2})[不没]\1/.test(str) || /有没有/.test(str)) add('ma-anota', 'error', t[m].s, t[m].e, '', 'No 吗 with 是不是', 'Questions like 是不是, 好不好 and 有没有 are already questions, so they do not take 吗: 你是不是老师？');
      });
    },

    /* 吗 in the middle, and a 吗 question ending with 。 */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks, m = idx(t, '吗');
        if (m >= 0 && m < t.length - 1 && t[m + 1].han) add('ma-end', 'warn', t[m].s, t[m].e, null, '吗 goes at the very end', '吗 turns the whole sentence into a question, so it comes last: 你今天好吗？');
      });
      p.sents.forEach(function (s) {
        var last = s.toks[s.toks.length - 1];
        if (last.t !== '吗' || !s.afterTok) return;
        var k = s.afterTok.t.search(/[。.]/);
        if (k >= 0) add('ma-q', 'tip', s.afterTok.s + k, s.afterTok.s + k + 1, '？', 'End a question with ？', 'A question with 吗 ends with a question mark: 你好吗？');
      });
    },

    /* 那 for 哪 in a question, and 马/妈 for 吗 */
    function (p, add) {
      p.sents.forEach(function (s) {
        if (!s.q) return;
        var t = s.toks, last = t[t.length - 1];
        if (last && (last.t === '马' || last.t === '妈')) add('ma-char', 'error', last.s, last.e, '吗', 'Wrong character: 吗', 'The question word at the end of a sentence is 吗 (ma, with the mouth radical 口). 马 is "horse" and 妈 is "mum".');
        if (has(t, QW) || idx(t, '吗') >= 0 || idx(t, '呢') >= 0) return;
        t.forEach(function (x, i) {
          // 你去那儿？ means "where", but 那个好？ ("that one is good?") can be fine, so not the first word
          if (i > 0 && /^那(儿|里|个|国|天|位|种|年|些)$/.test(x.t)) {
            add('na-which', 'warn', x.s, x.s + 1, '哪', 'Did you mean 哪 (which, where)?', 'In a question, "where" is 哪儿 and "which" is 哪个, with the mouth radical 口. 那 (nà) means "that".');
          }
        });
      });
    },

    /* 的 where 得 is meant: 说得很好 */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks;
        for (var i = 1; i + 1 < t.length; i++) {
          if (t[i].t !== '的' || !VERB_DE[t[i - 1].t]) continue;
          var n = t[i + 1].t;
          if (DEG[n] || ADJ[n] || n === '不' || n === '不太') add('de-de', 'warn', t[i].s, t[i].e, '得', 'Did you mean 得?', 'To say how well or how fast someone does something, use 得 after the verb: 他说得很好, 她跑得很快. 的 goes before a noun.');
        }
      });
    },

    /* 没 … 了 */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks;
        for (var i = 0; i < t.length; i++) {
          if (t[i].t !== '没' && t[i].t !== '没有') continue;
          var next = t[i + 1];
          if (!next || next.t === '了' || (t[i].t === '没有' && !ACT[next.t])) continue; // 没有时间了 ("no time left") is fine
          var le = -1;
          for (var j = i + 1; j < t.length; j++) if (t[j].t === '了') { le = j; break; }
          if (le >= 0) add('mei-le', 'error', t[le].s, t[le].e, '', 'No 了 with 没', '没 already says it did not happen, so it never takes 了: 我昨天没去.');
        }
      });
    },

    /* 不 for the past */
    function (p, add) {
      p.sents.forEach(function (s) {
        var t = s.toks;
        if (!has(t, PAST)) return;
        for (var i = 0; i + 1 < t.length; i++) {
          if (t[i].t === '不' && ACT[t[i + 1].t]) add('bu-past', 'warn', t[i].s, t[i].e, '没', '没 for the past', 'For something that did not happen, use 没, not 不: 我昨天没去. 不 is for now, habits and the future: 我明天不去.');
        }
      });
    },

    /* Measure words, and 二 before a measure word */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks;
        for (var i = 0; i + 1 < t.length; i++) {
          var a = t[i].t, b = t[i + 1].t;
          if ((NUM[a] || DEM[a]) && NOUN[b] && !(t[i - 1] && /^(第|星期|周)$/.test(t[i - 1].t))) {
            var mw = MW_OF[b] || '个';
            add('mw', NUM[a] ? 'error' : 'warn', t[i].s, t[i + 1].e, a + mw + b, 'Add a measure word',
              'Between a number (or 这, 那, 哪, 每) and a noun, Chinese needs a measure word: ' + a + mw + b + '. 个 works for most nouns; ' + (MW_OF[b] ? b + ' takes ' + mw + '.' : 'books take 本, animals 只.'));
          }
          if (a === '二' && MW[b] && !(t[i - 1] && /^(十|百|千|万|第|零)$/.test(t[i - 1].t)) && !(b === '年' && t[i + 2] && t[i + 2].t === '级')) {
            add('er-liang', 'error', t[i].s, t[i].e, '两', '两 before a measure word', 'For "two of something", use 两: 两个人, 两本书. 二 is for counting and in longer numbers (十二个).');
          }
        }
      });
    },

    /* Time words come before the verb */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks, n = t.length;
        if (n < 3) return;
        var k = TIME[t[n - 1].t] ? n - 1 : (n >= 4 && TIME[t[n - 2].t + t[n - 1].t] ? n - 2 : -1);
        if (k < 2) return;
        var before = t[k - 1].t;
        if (/^(是|到|从|的|在|每|喜欢|爱|讨厌|等|过|了)$/.test(before) || !has(t.slice(0, k), VERB)) return;
        var time = words(t.slice(k)), head = PRON[t[0].t] ? t[0].t : '', rest = words(t.slice(head ? 1 : 0, k));
        add('time-order', 'warn', c.s, c.e, head + time + rest, 'Time goes before the verb',
          'In Chinese, when something happens comes early in the sentence, right after the subject: 我明天去北京, not 我去北京明天.');
      });
    },

    /* Places come before the verb: 我在北京工作 */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks, z = -1;
        for (var i = 2; i < t.length; i++) if (t[i].t === '在') { z = i; }
        if (z < 2 || ZAI_OK[t[z - 1].t]) return;
        var place = t.slice(z + 1);
        if (!place.length || place.length > 3 || !PLACE[place[0].t]) return;
        if (!has(t.slice(0, z), VERB)) return;
        var head = PRON[t[0].t] ? t[0].t : '';
        var fixed = head + '在' + words(place) + words(t.slice(head ? 1 : 0, z));
        add('place-order', 'warn', c.s, c.e, fixed, 'Where goes before the verb',
          'Say where something happens before the action: ' + fixed + '. (Only a few verbs, like 住 and 放, take 在 after them: 我住在北京.)');
      });
    },

    /* 也, 都 and 还 go after the subject, before the verb */
    function (p, add) {
      p.sents.forEach(function (s) {
        var t = s.clauses[0].toks;
        if (t.length >= 2 && /^(也|都|还)$/.test(t[0].t) && PRON[t[1].t]) {
          add('ye-order', 'error', t[0].s, t[1].e, t[1].t + t[0].t, t[0].t + ' goes after the subject', t[0].t + ' sits between the subject and the verb: 我也喜欢, 我们都去.');
        }
      });
      p.clauses.forEach(function (c) {
        var t = c.toks, n = t.length;
        if (n >= 3 && t[n - 1].t === '也') add('ye-end', 'error', t[n - 1].s, t[n - 1].e, null, '也 never goes at the end', '"Too" in Chinese comes before the verb, not at the end: 我也喜欢 ("I like it too"). For "me too", say 我也是.');
      });
    },

    /* 比 comparisons do not take 很 */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks, b = idx(t, '比');
        if (b < 0) return;
        for (var i = b + 1; i < t.length; i++) {
          if (/^(很|非常|太|真)$/.test(t[i].t)) add('bi-hen', 'error', t[i].s, t[i].e, '', 'No 很 in a 比 comparison', 'With 比, the adjective stands alone: 我比他高. To say how much, add it after: 高一点儿, 高很多. 更 ("even more") also works: 我比他更高.');
        }
      });
    },

    /* 一点儿 before an adjective */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks;
        for (var i = 0; i + 1 < t.length; i++) {
          var two = t[i].t === '一' && t[i + 1].t === '点'; // 一点 may come out as two words
          var end = two ? i + 1 : i;
          if (!(two || /^(一点|一点儿)$/.test(t[i].t)) || !t[end + 1] || !ADJ[t[end + 1].t]) continue;
          if (i > 0 && !SUBJ[t[i - 1].t]) continue; // 快一点, 便宜一点儿: after an adjective it is fine
          add('yidian', 'warn', t[i].s, t[end].e, '有点儿', '有点儿 before an adjective', 'To say "a bit (too)" before an adjective, use 有点儿: 我有点儿累. 一点儿 goes after it: 便宜一点儿.');
        }
      });
    },

    /* 和 joins nouns, not actions or sentences */
    function (p, add) {
      p.clauses.forEach(function (c) {
        var t = c.toks, h = idx(t, '和');
        if (h < 1 || !has(t.slice(0, h), VERB)) return;
        // 我想和你去, 我喜欢和朋友玩: here 和 means "with", which is fine
        if (WITH[t[h - 1].t] || SUBJ[t[h - 1].t]) return;
        var a = t[h + 1], b = t[h + 2];
        if ((a && ACT[a.t]) || (a && PRON[a.t] && b && (VERB[b.t] || ADJ[b.t] || DEG[b.t]))) {
          add('he', 'warn', t[h].s, t[h].e, null, '和 joins things, not actions', '和 means "and" between nouns: 我和你, 苹果和香蕉. To join two actions or two sentences, use 也, 还 or a comma: 我喜欢看书，也喜欢跑步.');
        }
      });
    },

    /* Typing: punctuation, spaces, pinyin, characters outside the course */
    re(/([一-鿿])\s*([,.?!:;])/, function (m, add) {
      var map = { ',': '，', '.': '。', '?': '？', '!': '！', ':': '：', ';': '；' };
      var i = m.index + m[0].length - 1;
      add('punct', 'tip', i, i + 1, map[m[2]], 'Chinese punctuation', 'Chinese uses full-width marks: ，。？！ Your pinyin keyboard types them when it is in Chinese mode.');
    }),
    re(/([一-鿿]) +(?=[一-鿿])/, function (m, add) { add('space', 'tip', m.index + 1, m.index + m[0].length, '', 'No spaces in Chinese', 'Chinese is written without spaces between words.'); }),
    re(/[A-Za-zÀ-ž]*[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ][A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*|\b[a-z]+[1-5]\b/, function (m, add) {
      add('pinyin', 'tip', m.index, m.index + m[0].length, null, 'Pinyin instead of characters', 'Type the word in pinyin without tones and pick the characters from the keyboard list: xuexi → 学习.');
    }),
    function (p, add) {
      p.toks.forEach(function (t) {
        if (t.han && !t.w && t.t.length === 1 && !XE.lex.charPy(t.t)) add('unknown', 'tip', t.s, t.e, null, 'A character outside the course', 'This character is not in the course. If you typed it with pinyin, check that it is the one you meant.');
      });
    },
    function (p, add) {
      var text = p.text.replace(/\s+$/, ''), last = text.slice(-1);
      if (!last || !U.isHan(last)) return;
      var s = p.sents[p.sents.length - 1], q = s && (idx(s.toks, '吗') >= 0 || idx(s.toks, '呢') >= 0 || has(s.toks, QW));
      add('end', 'tip', text.length - 1, text.length, last + (q ? '？' : '。'), 'Finish with 。 or ？', 'End each sentence with 。, or with ？ when it is a question.');
    }
  ];

  var RANK = { error: 0, warn: 1, tip: 2 };

  function issues(text) {
    var p = parse(text), out = [];
    function add(key, level, s, e, to, title, why) { out.push({ key: key, level: level, s: s, e: e, from: text.slice(s, e), to: to, title: title, why: why }); }
    RULES.forEach(function (r) { try { r(p, add); } catch (err) { console.error(err); } });
    if (!/[一-鿿]/.test(text) && /[A-Za-z]/.test(text) && !out.length) {
      add('no-han', 'tip', 0, text.replace(/\s+$/, '').length, null, 'Type in Chinese characters', 'Switch to your pinyin keyboard, type the word in pinyin without tones and pick the characters from the list: xuexi → 学习.');
    }
    return { list: out, sentences: p.sents.length };
  }

  /* Apply every fix that does not overlap a more important one, then check again (fixes can reveal others). */
  function correct(text) {
    var cur = text;
    for (var round = 0; round < 4; round++) {
      var list = issues(cur).list.filter(function (x) { return x.to != null; })
        .sort(function (a, b) { return RANK[a.level] - RANK[b.level] || a.s - b.s; });
      var take = [];
      list.forEach(function (x) { if (!take.some(function (y) { return x.s < y.e && y.s < x.e; })) take.push(x); });
      if (!take.length) break;
      take.sort(function (a, b) { return b.s - a.s; }).forEach(function (x) { cur = cur.slice(0, x.s) + x.to + cur.slice(x.e); });
    }
    return cur;
  }

  /* Check a text: issues grouped by kind (numbered in reading order, mistakes first) and a suggested version. */
  G.check = function (text) {
    text = String(text || '');
    var r = issues(text), groups = {}, order = [];
    r.list.forEach(function (x) {
      var g = groups[x.key];
      if (!g) { g = groups[x.key] = { key: x.key, level: x.level, title: x.title, why: x.why, items: [] }; order.push(g); }
      g.items.push(x);
    });
    order.sort(function (a, b) { return RANK[a.level] - RANK[b.level] || a.items[0].s - b.items[0].s; });
    order.forEach(function (g, i) { g.n = i + 1; });
    var fixed = correct(text);
    // What the suggested version still gets wrong: the issues with no automatic fix.
    var left = [];
    issues(fixed).list.forEach(function (x) { if (x.to == null && left.indexOf(x.title) < 0) left.push(x.title); });
    return { text: text, groups: order, sentences: r.sentences, fixed: fixed, changed: fixed !== text, left: left };
  };

  var TAG = { error: 'Mistake', warn: 'Check this', tip: 'Tip' };

  function markedHtml(res) {
    var spans = [];
    res.groups.forEach(function (g) { g.items.forEach(function (x) { spans.push({ s: x.s, e: x.e, n: g.n, level: g.level }); }); });
    spans.sort(function (a, b) { return a.s - b.s || RANK[a.level] - RANK[b.level]; });
    var out = '', pos = 0, text = res.text;
    spans.forEach(function (x) {
      if (x.s < pos) return; // overlaps one already marked
      out += U.esc(text.slice(pos, x.s)) + '<mark class="gc-mark ' + x.level + '">' + U.esc(text.slice(x.s, x.e)) + '</mark><sup class="gc-sup ' + x.level + '">' + x.n + '</sup>';
      pos = x.e;
    });
    return (out + U.esc(text.slice(pos))).replace(/\n/g, '<br>');
  }

  /* The feedback panel. opts.use: show a button to put the suggested version in the box. */
  G.html = function (res, opts) {
    opts = opts || {};
    if (!res.text.trim()) return '<div class="gc"><p class="small muted">Write a sentence, then check it.</p></div>';
    var n = { error: 0, warn: 0, tip: 0 };
    res.groups.forEach(function (g) { n[g.level] += g.items.length; });
    var parts = [];
    if (n.error) parts.push(U.plural(n.error, 'mistake'));
    if (n.warn) parts.push(n.warn + ' to check');
    if (n.tip) parts.push(U.plural(n.tip, 'tip'));
    var sum = res.groups.length
      ? '<p class="gc-sum"><b>' + parts.join(', ') + '</b> in ' + U.plural(res.sentences, 'sentence') + '.</p>'
      : '<p class="gc-sum ok-line">No common mistakes found in ' + U.plural(Math.max(1, res.sentences), 'sentence') + '.</p>';
    return '<div class="gc" aria-live="polite">' + sum +
      (res.groups.length ? '<p class="gc-text zh" lang="zh-CN">' + markedHtml(res) + '</p>' +
        '<ol class="gc-list">' + res.groups.map(function (g) {
          var x = g.items[0];
          var fix = x.to != null ? '<p class="gc-fix"><span class="zh gc-from" lang="zh-CN">' + U.esc(x.from) + '</span><span aria-hidden="true">→</span><span class="sr-only">becomes</span><span class="zh gc-to" lang="zh-CN">' + (x.to ? U.esc(x.to) : '<i>remove it</i>') + '</span>' +
            (g.items.length > 1 ? ' <span class="small muted">(' + g.items.length + ' places)</span>' : '') + '</p>' : '';
          return '<li class="gc-item ' + g.level + '"><span class="gc-n" aria-hidden="true">' + g.n + '</span><div>' +
            '<p class="gc-title"><span class="gc-tag">' + TAG[g.level] + '</span> ' + U.esc(g.title) + '</p>' + fix +
            '<p class="gc-why">' + U.esc(g.why) + '</p></div></li>';
        }).join('') + '</ol>' : '') +
      (res.changed ? '<div class="gc-better"><p class="small muted">Suggested version</p><p class="zh" lang="zh-CN">' + U.esc(res.fixed).replace(/\n/g, '<br>') + '</p>' +
        (res.left.length ? '<p class="small gc-left">Still for you to fix: ' + res.left.map(U.esc).join('; ') + '.</p>' : '') +
        '<div class="row">' + (opts.use ? '<button class="btn sm" type="button" data-gc-use>Use this version</button>' : '') + U.speakBtn(res.fixed, 'Hear the suggested version') + '</div></div>' : '') +
      '<p class="small muted gc-note">This checker catches about 30 common beginner mistakes, instantly and offline. It cannot tell whether a sentence says what you meant, so for a full correction use "Copy correction request" with a tutor or an AI.</p>' +
    '</div>';
  };

  XE.grammar = G;
})(window.XE);
