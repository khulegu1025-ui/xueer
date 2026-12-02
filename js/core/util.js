/* Shared helpers: escaping, dates, DOM, pinyin parsing and tone colouring. */
(function (XE) {
  'use strict';
  var U = {};

  U.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  U.$ = function (sel, root) { return (root || document).querySelector(sel); };
  U.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Dates (always local time, keyed YYYY-MM-DD) ---------- */
  function pad(n) { return String(n).padStart(2, '0'); }
  U.dateKey = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  U.today = function () { return U.dateKey(new Date()); };
  U.parseKey = function (k) { var p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  U.addDays = function (k, n) { var d = U.parseKey(k); d.setDate(d.getDate() + n); return U.dateKey(d); };
  U.daysBetween = function (a, b) { return Math.round((U.parseKey(b) - U.parseKey(a)) / 86400000); };
  U.fmtDate = function (k, opts) {
    return U.parseKey(k).toLocaleDateString('en-GB', opts || { weekday: 'long', day: 'numeric', month: 'long' });
  };
  U.fmtShort = function (k) { return U.fmtDate(k, { day: 'numeric', month: 'short', year: 'numeric' }); };
  U.ago = function (iso) {
    if (!iso) return 'never';
    var s = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return Math.round(s / 60) + ' min ago';
    if (s < 86400) return Math.round(s / 3600) + ' h ago';
    return Math.round(s / 86400) + ' days ago';
  };
  U.hours = function (min) {
    if (min < 60) return min + ' min';
    var h = Math.floor(min / 60), m = min % 60;
    return h + ' h' + (m ? ' ' + m + ' min' : '');
  };

  /* ---------- Misc ---------- */
  U.hashStr = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  U.uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
  U.debounce = function (fn, ms) { var t; return function () { var a = arguments, self = this; clearTimeout(t); t = setTimeout(function () { fn.apply(self, a); }, ms); }; };
  U.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  U.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  U.isHan = function (ch) { return /\p{Script=Han}/u.test(ch); };
  U.hanCount = function (s) { var n = 0; for (var ch of String(s || '')) if (U.isHan(ch)) n++; return n; };
  U.plural = function (n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); };
  U.reducedMotion = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  U.cssVar = function (name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); };

  U.toast = function (msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(U._toastT);
    U._toastT = setTimeout(function () { el.classList.remove('show'); }, 2600);
  };

  U.download = function (name, text, mime) {
    var blob = new Blob([text], { type: mime || 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  U.copy = function (text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } finally { ta.remove(); }
    return Promise.resolve();
  };

  /* ---------- Pinyin ---------- */
  var SYL = ('a ai an ang ao e ei en eng er o ou ' +
    'yi ya yao ye you yan yin yang ying yong yu yue yuan yun wu wa wo wai wei wan wen wang weng ' +
    'ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ' +
    'pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu ' +
    'ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu ' +
    'fa fan fang fei fen feng fo fou fu ' +
    'da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo ' +
    'ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo ' +
    'na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nü nüe ' +
    'la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lü lüe ' +
    'ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ' +
    'ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo ' +
    'ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ' +
    'ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ' +
    'qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ' +
    'xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ' +
    'zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo ' +
    'cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ' +
    'sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo ' +
    'ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo ' +
    'za zai zan zang zao ze zei zen zeng zi zong zou zu zuan zui zun zuo ' +
    'ca cai can cang cao ce cen ceng ci cong cou cu cuan cui cun cuo ' +
    'sa sai san sang sao se sen seng si song sou su suan sui sun suo').split(/\s+/);
  U.SYLLABLES = new Set(SYL);
  var MARKS = { '̄': 1, '́': 2, '̌': 3, '̀': 4 };

  U.baseChar = function (c) {
    return c.normalize('NFD').replace(/[̀́̄̌]/g, '').normalize('NFC').toLowerCase();
  };
  U.stripTones = function (s) { return Array.from(String(s || '')).map(U.baseChar).join(''); };
  U.toneOf = function (syl) {
    var d = String(syl).normalize('NFD');
    for (var i = 0; i < d.length; i++) if (MARKS[d[i]]) return MARKS[d[i]];
    return 5;
  };

  function seg(base, i, first) {
    if (i === base.length) return [];
    for (var L = Math.min(6, base.length - i); L >= 1; L--) {
      var sub = base.slice(i, i + L);
      var ok = U.SYLLABLES.has(sub) || (sub === 'r' && !first && i + L === base.length);
      if (!ok) continue;
      if (!first && /^[aoe]/.test(sub)) continue; // vowel-initial syllables need an apostrophe
      var rest = seg(base, i + L, false);
      if (rest) return [[i, i + L]].concat(rest);
    }
    return null;
  }

  /* Split one written word (no spaces) into syllables, keeping the original marks. */
  U.segmentWord = function (word) {
    var chars = Array.from(word.normalize('NFC'));
    var base = chars.map(U.baseChar).join('');
    if (base.length !== chars.length) return null;
    var r = seg(base, 0, true);
    if (!r) return null;
    return r.map(function (p) { return chars.slice(p[0], p[1]).join(''); });
  };

  /* English words written inside Chinese text, such as bug or PR, lower-cased. */
  U.latinWords = function (s) { return (String(s || '').match(/[A-Za-z]+/g) || []).map(function (w) { return w.toLowerCase(); }); };

  /* Split a pinyin string into syllables (punctuation dropped). Returns null if it cannot be parsed.
     skip: English words that appear as-is in the Chinese text (see U.latinWords); they are not syllables. */
  U.splitPinyin = function (py, skip) {
    var out = [];
    var chunks = String(py || '').normalize('NFC').split(/[\s'’\-·]+/);
    for (var i = 0; i < chunks.length; i++) {
      var w = chunks[i].replace(/[^\p{L}]/gu, '');
      if (!w) continue;
      if (skip && skip.indexOf(w.toLowerCase()) >= 0) continue;
      var s = U.segmentWord(w);
      if (!s) return null;
      out = out.concat(s);
    }
    return out;
  };

  function toneOn() { return !XE.store || !XE.store.state || XE.store.state.profile.toneColors !== false; }

  /* Hanzi, coloured by tone when the pinyin lines up with the characters. */
  U.hz = function (hz, py, cls) {
    var chars = Array.from(String(hz || ''));
    var n = chars.filter(U.isHan).length;
    var syl = (py && toneOn()) ? U.splitPinyin(py, U.latinWords(hz)) : null;
    if (!syl || syl.length !== n) syl = null;
    var k = 0;
    var inner = chars.map(function (c) {
      if (syl && U.isHan(c)) return '<span class="t' + U.toneOf(syl[k++]) + '">' + U.esc(c) + '</span>';
      return U.esc(c);
    }).join('');
    return '<span class="zh' + (cls ? ' ' + cls : '') + '" lang="zh-CN">' + inner + '</span>';
  };

  /* Pinyin with each syllable coloured by tone. */
  U.py = function (py, cls) {
    var html;
    if (!toneOn()) html = U.esc(py);
    else {
      html = String(py || '').split(/(\s+)/).map(function (tok) {
        if (!tok || /^\s+$/.test(tok)) return tok;
        return tok.split(/(['’\-])/).map(function (p) {
          if (/^['’\-]$/.test(p)) return U.esc(p);
          var m = p.match(/^([^\p{L}]*)(\p{L}+)([^\p{L}]*)$/u);
          if (!m) return U.esc(p);
          var s = U.segmentWord(m[2]);
          if (!s) return U.esc(p);
          return U.esc(m[1]) + s.map(function (x) { return '<span class="t' + U.toneOf(x) + '">' + U.esc(x) + '</span>'; }).join('') + U.esc(m[3]);
        }).join('');
      }).join('');
    }
    return '<span class="py' + (cls ? ' ' + cls : '') + '">' + html + '</span>';
  };

  /* ---------- Shared markup ---------- */
  U.gridTitle = function (zh) {
    return '<span class="gt" lang="zh-CN" aria-hidden="true">' + Array.from(zh).map(function (c) { return '<span class="gz">' + c + '</span>'; }).join('') + '</span>';
  };
  U.pageHead = function (zh, en, sub) {
    return '<header class="ph">' + U.gridTitle(zh) + '<div class="ph-text"><h1>' + U.esc(en) + '</h1>' + (sub ? '<p class="ph-sub">' + sub + '</p>' : '') + '</div></header>';
  };
  U.seal = function (ch, seed) {
    var r = ((U.hashStr(String(seed || ch)) % 7) - 3);
    return '<span class="seal" style="--rot:' + r + 'deg" lang="zh-CN">' + U.esc(ch) + '</span>';
  };
  /* A play button. py (optional) lets single characters play the exact syllable recording. */
  U.speakBtn = function (text, label, rate, py) {
    return '<button class="icon-btn" type="button" data-say="' + U.esc(text) + '"' + (rate ? ' data-rate="' + rate + '"' : '') + (py ? ' data-py="' + U.esc(py) + '"' : '') + ' aria-label="' + U.esc(label || ('Play ' + text)) + '" title="Play">' +
      '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor"/><path d="M13 6.5c1.2 1 1.8 2.2 1.8 3.5s-.6 2.5-1.8 3.5M15.2 4.5c1.8 1.5 2.8 3.4 2.8 5.5s-1 4-2.8 5.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>';
  };
  U.tabs = function (items, active, base) {
    return '<nav class="tabs" aria-label="Sections">' + items.map(function (t) {
      return '<a href="' + base + '/' + t[0] + '" class="tab' + (t[0] === active ? ' on' : '') + '"' + (t[0] === active ? ' aria-current="page"' : '') + '>' + U.esc(t[1]) + '</a>';
    }).join('') + '</nav>';
  };

  XE.U = U;
})(window.XE);
