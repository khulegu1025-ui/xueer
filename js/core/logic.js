/* Plan logic: today's tasks, minutes, streaks, character queues, word queues. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, D = XE.data;
  var L = {};
  var IDX = { minimum: 0, standard: 1, intensive: 2 };

  L.stage = function (n) { return D.stages[n == null ? S.state.profile.stage : n]; };

  /* Today's steps (no stage given), or the routine of any stage. A step with `unlock` joins today's session
     only once you know that many words; it counts words from before today, so steps do not change mid-day. */
  L.tasks = function (stage, intensity) {
    var today = stage == null;
    stage = today ? S.state.profile.stage : stage;
    var i = IDX[intensity || S.state.profile.intensity];
    if (i == null) i = 1;
    var skip = S.state.profile.skip || [];
    var words = today ? L.wordsBefore() : 0;
    return D.plans[stage].filter(function (t) { return (t.bonus || t.min[i] > 0) && skip.indexOf(t.id) < 0 && !(today && t.unlock && words < t.unlock); })
      .map(function (t) { return Object.assign({}, t, { minutes: t.bonus ? 0 : t.min[i] }); });
  };

  /* Words in your reviews that were added before today (including ones you already knew). */
  L.wordsBefore = function () {
    if (!XE.srs) return 0;
    var t = U.today();
    return XE.srs.active().filter(function (c) { return c.kind === 'w' && c.added && c.added < t; }).length;
  };

  L.goal = function (stage, intensity) {
    return L.tasks(stage, intensity).reduce(function (s, t) { return s + t.minutes; }, 0);
  };

  /* Which skill each plan block trains. Used to count hours by skill. */
  L.SKILL = { review: 'study', chars: 'study', words: 'study', sounds: 'speak', shadow: 'speak', scene: 'speak', speak: 'speak', listen: 'listen', read: 'read', write: 'write' };

  function hasManual(rec) { return rec.manual != null && rec.manual !== ''; }
  L.extras = function (rec) { return ((rec && rec.extra) || []).filter(function (x) { return !x.deleted; }); };

  /* Minutes for a day: plan blocks ticked (or a manual total for days logged afterwards), plus other practice logged. */
  L.minutes = function (rec) {
    if (!rec) return 0;
    var m = 0;
    if (hasManual(rec)) m = Number(rec.manual) || 0;
    else Object.keys(rec.tasks || {}).forEach(function (k) { var v = rec.tasks[k]; if (typeof v === 'number') m += v; });
    L.extras(rec).forEach(function (x) { m += Number(x.min) || 0; });
    return m;
  };

  /* Minutes for a day split by skill. A manual total has no split and counts as "other". */
  L.skillMinutes = function (rec) {
    var out = { listen: 0, speak: 0, read: 0, write: 0, study: 0, other: 0 };
    if (!rec) return out;
    if (hasManual(rec)) out.other += Number(rec.manual) || 0;
    else Object.keys(rec.tasks || {}).forEach(function (k) {
      var v = rec.tasks[k];
      if (typeof v === 'number') out[L.SKILL[k] || 'other'] += v;
    });
    L.extras(rec).forEach(function (x) { out[out[x.skill] != null ? x.skill : 'other'] += Number(x.min) || 0; });
    return out;
  };

  /* Practice outside the plan: a drama, a tutor lesson, reading at work. */
  L.addExtra = function (key, skill, min, note) {
    var rec = S.day(key);
    rec.extra = rec.extra || [];
    rec.extra.push({ id: U.uid(), skill: skill, min: min, note: note || '', at: new Date().toISOString() });
    S.save();
  };
  L.removeExtra = function (key, id) {
    var rec = S.state.days[key];
    if (!rec || !rec.extra) return;
    rec.extra.forEach(function (x) { if (x.id === id) x.deleted = true; });
    S.save();
  };

  L.active = function (rec) {
    return !!rec && (L.minutes(rec) > 0 || rec.reviews > 0 || rec.shadow > 0 || (rec.chars && rec.chars.length > 0) || Object.keys(rec.tasks || {}).length > 0 || L.extras(rec).length > 0);
  };

  /* 0 = nothing, 1 = some study, 2 = goal met (80% of planned minutes). */
  L.level = function (rec) {
    if (!L.active(rec)) return 0;
    var g = rec.goal || L.goal();
    return L.minutes(rec) >= g * 0.8 ? 2 : 1;
  };

  L.streak = function () {
    var t = U.today();
    var k = L.active(S.state.days[t]) ? t : U.addDays(t, -1);
    var n = 0;
    while (L.active(S.state.days[k])) { n++; k = U.addDays(k, -1); }
    return n;
  };

  L.longest = function () {
    var keys = Object.keys(S.state.days).filter(function (k) { return L.active(S.state.days[k]); }).sort();
    var best = 0, run = 0, prev = null;
    keys.forEach(function (k) { run = (prev && U.addDays(prev, 1) === k) ? run + 1 : 1; best = Math.max(best, run); prev = k; });
    return best;
  };

  L.totals = function () {
    var days = 0, min = 0, reviews = 0;
    Object.keys(S.state.days).forEach(function (k) {
      var r = S.state.days[k];
      if (L.active(r)) { days++; min += L.minutes(r); reviews += r.reviews || 0; }
    });
    return { days: days, minutes: min, reviews: reviews };
  };

  L.dayNumber = function () { return Math.max(1, U.daysBetween(S.state.profile.startDate, U.today()) + 1); };

  /* ---------- Words ---------- */
  L.customWords = function () {
    return (S.state.custom || []).filter(function (w) { return !w.deleted; })
      .map(function (w) { return { hz: w.hz, py: w.py, en: w.en, note: w.note, lv: 9, topic: 'custom' }; });
  };
  L.allWords = function () { return D.words.concat(L.customWords()); };
  L.word = function (hz) {
    if (D.wordIndex[hz]) return D.wordIndex[hz];
    var c = L.customWords().filter(function (w) { return w.hz === hz; })[0];
    return c || null;
  };

  /* Highest word level offered as "today's words": level 4 (work, IT, life in China) from Stage 3. */
  L.maxLevel = function (stage) { return [1, 3, 3, 4, 4, 4][stage] || 3; };

  L.nextWords = function (n) {
    var max = L.maxLevel(S.state.profile.stage);
    return D.words.filter(function (w) { return w.lv <= max && !XE.srs.has('w', w.hz); })
      .sort(function (a, b) { return a.lv - b.lv; })
      .slice(0, n);
  };

  L.addWord = function (w) {
    XE.srs.add('w', w.hz, w.py, w.en);
    S.day().words = (S.day().words || 0) + 1;
  };

  L.addTodayWords = function () {
    var rec = S.day();
    var want = Math.max(0, S.state.profile.newWords - (rec.words || 0));
    var list = L.nextWords(want);
    list.forEach(L.addWord);
    S.save();
    return list;
  };

  /* ---------- Characters ---------- */
  L.charInfo = {};
  L.buildCharInfo = function () {
    var info = L.charInfo = {};
    if (XE.lex) XE.lex.reset();
    D.core.forEach(function (c) { info[c.hz] = { py: c.py, en: c.en, words: [], core: true }; });
    L.allWords().forEach(function (w) {
      var chars = Array.from(w.hz).filter(U.isHan);
      var syl = U.splitPinyin(w.py);
      if (!syl || syl.length !== chars.length) return;
      chars.forEach(function (c, i) {
        var x = info[c];
        if (!x) x = info[c] = { py: syl[i].toLowerCase(), en: '', words: [] };
        if (chars.length === 1) {
          if (!x.core) x.py = syl[0].toLowerCase();
          if (!x.en) x.en = w.en;
        }
        if (chars.length > 1 && x.words.indexOf(w.hz) < 0 && x.words.length < 12) x.words.push(w.hz);
      });
    });
  };

  L.charGroups = function () {
    var seen = new Set();
    var groups = [{ name: 'Core characters', note: 'With parts and memory hooks', chars: [] }];
    D.core.forEach(function (c) { if (!seen.has(c.hz)) { seen.add(c.hz); groups[0].chars.push(c.hz); } });
    [[1, 'Level 1 words'], [2, 'Level 2 words'], [3, 'Level 3 words'], [4, 'Level 4: work and life words'], [9, 'Your own words']].forEach(function (g) {
      var grp = { name: g[1], lv: g[0], chars: [] };
      L.allWords().filter(function (w) { return (w.lv || 9) === g[0]; }).forEach(function (w) {
        Array.from(w.hz).forEach(function (c) { if (U.isHan(c) && !seen.has(c)) { seen.add(c); grp.chars.push(c); } });
      });
      if (grp.chars.length) groups.push(grp);
    });
    return groups;
  };

  L.charList = function (stage) {
    stage = stage == null ? S.state.profile.stage : stage;
    var max = [0, 2, 3, 9, 9, 9][stage];
    var out = [];
    L.charGroups().forEach(function (g, i) { if (i === 0 || g.lv <= max) out = out.concat(g.chars); });
    return out;
  };

  L.isLearned = function (c) { return !!(S.state.chars[c] && S.state.chars[c].learned); };

  L.todayChars = function () {
    var rec = S.day();
    if (rec.charQueue && rec.charQueue.length) return rec.charQueue;
    var q = L.charList().filter(function (c) { return !L.isLearned(c); }).slice(0, S.state.profile.newChars);
    rec.charQueue = q;
    S.save();
    return q;
  };

  L.learnChar = function (c) {
    var ch = S.state.chars[c] || (S.state.chars[c] = { practice: 0 });
    if (!ch.learned) ch.learned = U.today();
    var rec = S.day();
    if (rec.chars.indexOf(c) < 0) rec.chars.push(c);
    var info = L.charInfo[c] || {};
    var en = info.en || (info.words && info.words.length ? 'as in ' + info.words.slice(0, 3).join('、') : '');
    XE.srs.add('c', c, info.py || '', en);
    S.save();
  };

  L.unlearnChar = function (c) {
    if (S.state.chars[c]) delete S.state.chars[c].learned;
    XE.srs.remove('c:' + c);
    var rec = S.day();
    rec.chars = (rec.chars || []).filter(function (x) { return x !== c; });
    S.save();
  };

  L.practiced = function (c) {
    var ch = S.state.chars[c] || (S.state.chars[c] = { practice: 0 });
    ch.practice = (ch.practice || 0) + 1;
    S.save();
  };

  L.learnedCount = function () { return Object.keys(S.state.chars).filter(L.isLearned).length; };

  /* ---------- Tasks ---------- */
  L.toggleTask = function (id, on) {
    var rec = S.day();
    if (on) {
      var t = L.tasks().filter(function (x) { return x.id === id; })[0];
      rec.tasks[id] = t ? t.minutes : 0;
    } else delete rec.tasks[id];
    rec.goal = L.goal();
    S.save();
  };

  /* Tick a task automatically (e.g. after finishing reviews), only if it is in today's plan. */
  L.markTask = function (id) {
    var rec = S.day();
    var inPlan = L.tasks().some(function (t) { return t.id === id && !t.bonus; });
    if (inPlan && rec.tasks[id] == null) L.toggleTask(id, true);
  };

  XE.L = L;
})(window.XE);
