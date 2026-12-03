/* Lexicon: one dictionary for splitting text into words, finding the pinyin of any character,
   and telling which words of a text you already know. Used by sound, reading and the daily plan. */
(function (XE) {
  'use strict';
  var U = XE.U, D = XE.data;
  var X = {}, dict = null, maxLen = 1;

  function add(hz, py, en, src) {
    if (!hz || !py || dict[hz]) return;
    var syl = U.splitPinyin(py, U.latinWords(hz));
    if (!syl || syl.length !== U.hanCount(hz)) return;
    dict[hz] = { hz: hz, py: py, en: en || '', src: src, syl: syl };
    var n = Array.from(hz).length;
    if (n > maxLen) maxLen = n;
  }

  /* Rebuild after your own words change. */
  X.reset = function () { dict = null; };

  X.dict = function () {
    if (dict) return dict;
    dict = {}; maxLen = 1;
    (D.words || []).forEach(function (w) { add(w.hz, w.py, w.en, 'core'); });
    if (XE.L && XE.store && XE.store.state) XE.L.customWords().forEach(function (w) { add(w.hz, w.py, w.en, 'mine'); });
    (D.readings || []).forEach(function (t) { (t.gloss || []).forEach(function (g) { add(g[0], g[1], g[2], 'gloss'); }); });
    (D.extraWords || []).forEach(function (w) { add(w[0], w[1], w[2], 'extra'); });
    (D.core || []).forEach(function (c) { add(c.hz, c.py, c.en, 'char'); });
    return dict;
  };

  X.word = function (hz) { return X.dict()[hz] || null; };

  /* Pinyin for one character, from the word lists, the character data, or the etymology data. */
  X.charPy = function (c) {
    var d = X.dict()[c];
    if (d) return d.syl[0];
    var info = XE.L && XE.L.charInfo && XE.L.charInfo[c];
    if (info && info.py) return info.py;
    var e = D.ety && D.ety[c];
    if (e && e.p) return e.p.split(',')[0];
    return '';
  };

  /* Split text into tokens: the longest known word at each point, single characters otherwise. */
  X.segment = function (text) {
    var d = X.dict(), ch = Array.from(String(text || '')), out = [], i = 0;
    while (i < ch.length) {
      if (!U.isHan(ch[i])) {
        var j = i;
        while (j < ch.length && !U.isHan(ch[j])) j++;
        out.push({ t: ch.slice(i, j).join(''), han: false });
        i = j; continue;
      }
      var hit = null;
      for (var n = Math.min(maxLen, ch.length - i); n >= 1; n--) {
        var sub = ch.slice(i, i + n);
        if (n > 1 && !sub.every(U.isHan)) continue;
        if (d[sub.join('')]) { hit = sub.join(''); break; }
      }
      if (!hit) hit = ch[i];
      out.push({ t: hit, han: true, w: d[hit] || null });
      i += Array.from(hit).length;
    }
    return out;
  };

  /* The Chinese words in text, in order (no punctuation or Latin). */
  X.words = function (text) {
    return X.segment(text).filter(function (t) { return t.han; }).map(function (t) { return t.t; });
  };

  /* One syllable per Han character of text. Uses the given pinyin when it lines up; otherwise builds it
     from the dictionary, writing out the tone changes of 一 and 不 the way the course does. */
  X.syllables = function (text, py) {
    var n = U.hanCount(text);
    if (py) {
      var given = U.splitPinyin(py, U.latinWords(text));
      if (given && given.length === n) return given.map(function (s) { return s.toLowerCase(); });
    }
    var out = [], solo = [], toks = X.segment(text);
    toks.forEach(function (tok, ti) {
      if (!tok.han) return;
      var one = Array.from(tok.t).length === 1;
      if (tok.w) tok.w.syl.forEach(function (s) { out.push(s.toLowerCase()); solo.push(one ? { c: tok.t, prev: toks[ti - 1], next: toks[ti + 1] } : null); });
      else Array.from(tok.t).forEach(function (c) { out.push(X.charPy(c).toLowerCase()); solo.push({ c: c, prev: one ? toks[ti - 1] : null, next: one ? toks[ti + 1] : null }); });
    });
    var NUM = /[一二两三四五六七八九十几这那哪每半上下]$/;
    for (var i = 0; i < out.length; i++) {
      var s = solo[i];
      if (!s) continue;
      var next = out[i + 1] ? U.toneOf(out[i + 1]) : 0;
      var afterHan = s.prev && s.prev.han, endish = !s.next || !s.next.han || s.next.t === '的';
      if (s.c === '不') out[i] = next === 4 ? 'bú' : 'bù';
      else if (s.c === '一' && (afterHan && /[零十百千万第]$/.test(s.prev.t) || s.next && /^[月号日〇零]/.test(s.next.t))) out[i] = 'yī';
      else if (s.c === '一') out[i] = next === 4 ? 'yí' : (next >= 1 && next <= 3 && s.next && s.next.han ? 'yì' : 'yī');
      else if (s.c === '个' && afterHan && NUM.test(s.prev.t)) out[i] = 'ge';
      else if (s.c === '只' && afterHan && /[一二两三四五六七八九十几这那哪每]$/.test(s.prev.t)) out[i] = 'zhī';
      else if (s.c === '里' && afterHan) out[i] = 'li';
      else if (s.c === '上' && afterHan && endish) out[i] = 'shang';
    }
    return out;
  };

  /* Pinyin for a whole text, spaced by word. */
  X.pinyin = function (text) {
    var syl = X.syllables(text), k = 0;
    return X.segment(text).map(function (tok) {
      if (!tok.han) return tok.t.trim();
      var n = Array.from(tok.t).length, s = syl.slice(k, k + n).join('');
      k += n;
      return s;
    }).filter(Boolean).join(' ');
  };

  XE.lex = X;
})(window.XE);
