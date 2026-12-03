/* Daily content: today's new words and characters, and the sentences for listening, shadowing and reading.
   Sentences are chosen from words you already know, and favour the words you met yesterday, today's new
   words and the cards due today, so each word comes back in context a day after you learn it.
   The plan is stored in the day record, so it stays the same all day, and is rebuilt when your settings change. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data;
  var DY = {}, VERSION = 3, tokCache = null, tokDict = null;

  var COUNTS = { listen: [4, 6, 8], shadow: [3, 4, 6], read: [5, 8, 10] };
  var IDX = { minimum: 0, standard: 1, intensive: 2 };
  /* Topics each focus puts first when choosing new words (within the same level). */
  var FOCUS = {
    work: ['office', 'tech', 'study', 'time', 'numbers'],
    life: ['life', 'food', 'travel', 'places', 'shop', 'health', 'daily'],
    balanced: []
  };

  function prof() { return S.state.profile; }
  function lvl() { var i = IDX[prof().intensity]; return i == null ? 1 : i; }

  /* Settings that shape the day. When this changes, today's plan is rebuilt. */
  DY.sig = function () {
    var p = prof();
    return [p.stage, p.intensity, p.newWords, p.newChars, p.focus || 'balanced', (p.skip || []).join(',')].join('|');
  };

  /* Words you know: every word in your reviews (new ones too: you have met them), plus names. */
  DY.known = function () {
    var set = new Set();
    XE.srs.active().forEach(function (c) { if (c.kind === 'w' || c.kind === 'p') set.add(c.hz); });
    (D.extraWords || []).forEach(function (w) { set.add(w[0]); });
    return set;
  };

  function tokKnown(t, known) {
    if (known.has(t.t)) return true;
    if (t.w && t.w.src === 'extra') return true;
    // A word outside the course lists (from a text's glossary, like 极了): known if each character is.
    var ch = Array.from(t.t);
    if (ch.length > 1 && (!t.w || (t.w.src !== 'core' && t.w.src !== 'mine'))) return ch.every(function (c) { return known.has(c); });
    return false;
  }

  /* Words of any text, and which of them you do not know yet. */
  DY.analyze = function (text, known) {
    known = known || DY.known();
    var toks = XE.lex.segment(text).filter(function (t) { return t.han; });
    var unknown = [];
    toks.forEach(function (t) { if (!tokKnown(t, known) && unknown.indexOf(t.t) < 0) unknown.push(t.t); });
    var nk = toks.filter(function (t) { return tokKnown(t, known); }).length;
    return { words: toks.map(function (t) { return t.t; }), unknown: unknown, pct: toks.length ? Math.round(nk / toks.length * 100) : 100 };
  };

  function sentToks() {
    var d = XE.lex.dict();
    if (tokCache && tokDict === d) return tokCache;
    tokDict = d;
    tokCache = (D.sentences || []).map(function (s) { return XE.lex.segment(s[0]).filter(function (t) { return t.han; }); });
    return tokCache;
  }

  /* The day you last added words before today, and the words added then. */
  DY.yesterdayWords = function () {
    var t = U.today(), prev = '';
    XE.srs.active().forEach(function (c) { if (c.kind === 'w' && !c.known && c.added < t && c.added > prev) prev = c.added; });
    if (!prev) return { date: null, words: [] };
    return { date: prev, words: XE.srs.active().filter(function (c) { return c.kind === 'w' && !c.known && c.added === prev; }).map(function (c) { return c.hz; }) };
  };

  /* Words chosen for today: ones already added today, then the next ones in course order. */
  function nextWords(n, skip) {
    var max = L.maxLevel(prof().stage), pref = FOCUS[prof().focus || 'balanced'] || [];
    return D.words.filter(function (w) { return w.lv <= max && !XE.srs.has('w', w.hz) && skip.indexOf(w.hz) < 0; })
      .map(function (w, i) { var f = pref.indexOf(w.topic); return { w: w, k: w.lv * 100 + (f < 0 ? 50 : f), i: i }; })
      .sort(function (a, b) { return a.k - b.k || a.i - b.i; })
      .slice(0, n).map(function (x) { return x.w.hz; });
  }

  function todayWords() {
    var t = U.today();
    var added = XE.srs.active().filter(function (c) { return c.kind === 'w' && !c.known && c.added === t; }).map(function (c) { return c.hz; });
    return added.concat(nextWords(Math.max(0, (prof().newWords || 0) - added.length), added));
  }

  function todayChars(rec) {
    var learned = (rec.chars || []).slice();
    var want = Math.max(0, (prof().newChars || 0) - learned.length);
    var more = L.charList().filter(function (c) { return !L.isLearned(c) && learned.indexOf(c) < 0; }).slice(0, want);
    return learned.concat(more);
  }

  /* Every sentence you can read (at most maxUnknown new words), scored by how well it uses today's
     target words. Sentences used in the last week score lower, so the same ones do not keep coming back. */
  function candidates(weights, known, taken, maxUnknown) {
    var toks = sentToks(), t = U.today(), use = S.state.sentUse || {}, seed = U.hashStr(t);
    var cands = [];
    toks.forEach(function (tk, i) {
      if (taken.has(i)) return;
      var unk = [], score = 0, hits = [];
      tk.forEach(function (x) {
        if (!tokKnown(x, known)) { if (unk.indexOf(x.t) < 0) unk.push(x.t); return; }
        var w = weights[x.t];
        if (w && hits.indexOf(x.t) < 0) { score += w; hits.push(x.t); }
      });
      if (unk.length > maxUnknown) return;
      var last = use[i];
      if (last && last < t && U.daysBetween(last, t) < 7) score -= 6;
      score -= unk.length * 3;
      score += ((seed + i * 7919) % 100) / 200; // stable tie-break for the day
      cands.push({ i: i, score: score, hits: hits, unk: unk });
    });
    return cands.sort(function (a, b) { return b.score - a.score; });
  }

  function pick(n, weights, known, taken, maxUnknown) {
    var cands = candidates(weights, known, taken, maxUnknown);
    var out = [], cover = {};
    for (var k = 0; k < cands.length && out.length < n; k++) {
      var c = cands[k];
      // Spread the target words over the day: skip a sentence whose words are all already used twice.
      if (c.hits.length && c.hits.every(function (h) { return (cover[h] || 0) >= 2; }) && cands.length - k > n - out.length) continue;
      c.hits.forEach(function (h) { cover[h] = (cover[h] || 0) + 1; });
      out.push(c);
      taken.add(c.i);
    }
    return out;
  }

  /* n sentences. First one for each word in need (yesterday's words) that is not covered yet, so every word
     you learned yesterday comes back today; then the best of the rest. */
  function pickSet(n, weights, known, taken, need) {
    var got = [], covered = {};
    if (need && need.length) {
      var easy = candidates(weights, known, taken, 1), harder = candidates(weights, known, taken, 2);
      var find = function (list, w) { return list.filter(function (x) { return !taken.has(x.i) && x.hits.indexOf(w) >= 0; })[0]; };
      need.forEach(function (w) {
        if (covered[w] || got.length >= n) return;
        var c = find(easy, w) || find(harder, w);
        if (!c) return;
        got.push(c); taken.add(c.i);
        c.hits.forEach(function (h) { covered[h] = true; });
      });
    }
    if (got.length < n) got = got.concat(pick(n - got.length, weights, known, taken, 0));
    if (got.length < n) got = got.concat(pick(n - got.length, weights, known, taken, 1));
    if (got.length < n) got = got.concat(pick(n - got.length, weights, known, taken, 2));
    return got.map(function (c) { return c.i; });
  }

  function chooseScene(stage) {
    var focus = prof().focus || 'balanced';
    var list = (D.readings || []).filter(function (t) { return t.kind && t.dialogue && t.stage <= Math.max(1, stage); });
    if (focus !== 'balanced') { var f = list.filter(function (t) { return t.kind === focus; }); if (f.length) list = f; }
    if (!list.length) return null;
    var done = S.state.reading || {};
    list.sort(function (a, b) { return ((done[a.id] || {}).count || 0) - ((done[b.id] || {}).count || 0) || (b.stage - a.stage); });
    var low = list.filter(function (t) { return ((done[t.id] || {}).count || 0) === ((done[list[0].id] || {}).count || 0); });
    return low[U.hashStr(U.today()) % low.length].id;
  }

  /* How much each word counts when choosing sentences: cards due today 3, words from the last week 2,
     then `second` 4 and `first` 5 (the words the day is about). */
  function weightsFor(first, second) {
    var t = U.today(), weights = {};
    XE.srs.active().forEach(function (c) {
      if (c.kind !== 'w' && c.kind !== 'p') return;
      if (c.state !== 'new' && c.due <= t) weights[c.hz] = Math.max(weights[c.hz] || 0, 3);
      else if (c.added && !c.known && U.daysBetween(c.added, t) <= 7) weights[c.hz] = Math.max(weights[c.hz] || 0, 2);
    });
    second.forEach(function (w) { weights[w] = 4; });
    first.forEach(function (w) { weights[w] = 5; });
    return weights;
  }

  function build(rec) {
    var t = U.today(), yw = DY.yesterdayWords();
    var words = todayWords(), chars = todayChars(rec);
    var known = DY.known();
    words.forEach(function (w) { known.add(w); });

    // Yesterday's words most, then today's new words.
    var weights = weightsFor(yw.words, words);

    var i = lvl(), taken = new Set();
    var listen = pickSet(COUNTS.listen[i], weights, known, taken, yw.words);
    var shadow = pickSet(COUNTS.shadow[i], weights, known, taken);
    // In the sound reset you know few words, so the reading is shorter.
    var read = pickSet(prof().stage === 0 ? [3, 4, 5][i] : COUNTS.read[i], weights, known, taken, yw.words);

    var use = S.state.sentUse || (S.state.sentUse = {});
    listen.concat(shadow, read).forEach(function (k) { if (!use[k] || use[k] < t) use[k] = t; });

    rec.charQueue = chars;
    return {
      v: VERSION, sig: DY.sig(), made: new Date().toISOString(),
      words: words, chars: chars, yesterday: yw.words, yesterdayDate: yw.date,
      listen: listen, shadow: shadow, read: read, scene: chooseScene(prof().stage),
      prompt: U.hashStr(t) % Math.max(1, ((D.prompts || {})[Math.min(prof().stage, 5)] || [1]).length)
    };
  }

  /* Today's plan. Built once a day and kept; rebuilt if your settings change. */
  DY.plan = function (force) {
    var rec = S.day();
    if (!force && rec.plan && rec.plan.v === VERSION && rec.plan.sig === DY.sig()) return rec.plan;
    rec.plan = build(rec);
    S.save();
    return rec.plan;
  };

  DY.rebuild = function () { return DY.plan(true); };

  /* A sentence from the bank as { hz, py, en, unknown: [...] }. */
  DY.sentence = function (i, known) {
    var s = (D.sentences || [])[i];
    if (!s) return null;
    var a = DY.analyze(s[0], known);
    return { i: i, hz: s[0], py: s[1], en: s[2], words: a.words, unknown: a.unknown };
  };

  /* Words of today's plan with their details. */
  DY.wordInfo = function (hz) {
    var w = L.word(hz) || XE.lex.word(hz) || { hz: hz, py: XE.lex.pinyin(hz), en: '' };
    return { hz: hz, py: w.py, en: w.en };
  };

  /* An example sentence for a word, made of words you know where possible. */
  DY.example = function (hz, known) {
    known = known || DY.known();
    known.add(hz);
    var toks = sentToks(), best = null;
    toks.forEach(function (tk, i) {
      if (!tk.some(function (x) { return x.t === hz; })) return;
      var unk = tk.filter(function (x) { return !tokKnown(x, known); }).length;
      var len = D.sentences[i][0].length;
      var sc = unk * 10 + Math.abs(len - 9) * 0.2;
      if (!best || sc < best.sc) best = { i: i, sc: sc };
    });
    return best ? DY.sentence(best.i, known) : null;
  };

  /* For the reading list: how much of a text you already know. */
  DY.textKnown = function (t, known) {
    return DY.analyze(t.lines.map(function (l) { return l[0]; }).join(''), known);
  };

  /* ---------- Keep going: more practice after the day's session ---------- */

  /* Words added to your reviews today (today's words and any extra ones), not words you already knew. */
  DY.addedToday = function () {
    var t = U.today();
    return XE.srs.active().filter(function (c) { return c.kind === 'w' && !c.known && c.added === t; }).map(function (c) { return c.hz; });
  };

  /* The next n new words after today's, in course order. Added today, they come back tomorrow
     with yesterday's words in listening and reading. */
  DY.moreWords = function (n) { return nextWords(n, DY.plan().words); };

  /* n more sentences made from words you know, none of them used today. Each of today's words gets
     a sentence first, then yesterday's. Returns sentence indices (fewer than n when your words run out). */
  DY.moreSentences = function (n) {
    var rec = S.day(), plan = DY.plan(), t = U.today();
    var today = DY.addedToday().concat(plan.words).filter(function (w, i, a) { return a.indexOf(w) === i; });
    var known = DY.known();
    today.forEach(function (w) { known.add(w); });
    var taken = new Set([].concat(plan.listen, plan.shadow, plan.read, rec.moreUsed || []));
    var got = pickSet(n, weightsFor(today, plan.yesterday || []), known, taken, today.concat(plan.yesterday || []));
    rec.moreUsed = (rec.moreUsed || []).concat(got);
    var use = S.state.sentUse || (S.state.sentUse = {});
    got.forEach(function (k) { if (!use[k] || use[k] < t) use[k] = t; });
    S.save();
    return got;
  };

  /* Level-1 words for "mark the words I already know" when you start with some Chinese. */
  DY.starterWords = function (n) {
    return D.words.filter(function (w) { return w.lv === 1 && !XE.srs.has('w', w.hz); }).slice(0, n || 60);
  };

  /* Words you already knew before starting: they join your reviews as known, first due in a week. */
  DY.markKnown = function (list) {
    var t = U.today();
    list.forEach(function (hz) {
      var w = L.word(hz);
      if (!w || XE.srs.has('w', hz)) return;
      var c = XE.srs.add('w', w.hz, w.py, w.en);
      c.state = 'review'; c.ivl = 7; c.reps = 1; c.last = t; c.due = U.addDays(t, 7); c.known = true;
      c.mod = new Date().toISOString();
    });
    S.save();
  };

  XE.daily = DY;
})(window.XE);
