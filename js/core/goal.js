/* The goal path: what you have done (hours by skill, words, characters, checks),
   how fast you are going, and when you will reach each milestone and the destination. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data;
  var G = {};
  G.SKILLS = ['listen', 'speak', 'read', 'write', 'study'];

  /* Cumulative hours, by skill and in total. */
  G.hours = function () {
    var m = { listen: 0, speak: 0, read: 0, write: 0, study: 0, other: 0 };
    Object.keys(S.state.days).forEach(function (k) {
      var sm = L.skillMinutes(S.state.days[k]);
      Object.keys(sm).forEach(function (s) { m[s] += sm[s]; });
    });
    var h = { total: 0 };
    Object.keys(m).forEach(function (s) { h[s] = m[s] / 60; h.total += m[s] / 60; });
    return h;
  };

  /* Tone-pair quiz accuracy over all pairs, counted once there are at least 40 answers. */
  G.pairs = function () {
    var n = 0, ok = 0;
    Object.keys(D.pairs || {}).forEach(function (k) { var s = S.state.toneStats[k]; if (s) { n += s.n || 0; ok += s.ok || 0; } });
    return { n: n, pct: n ? Math.round(ok / n * 100) : 0 };
  };

  G.snapshot = function () {
    var c = XE.srs.counts();
    return { h: G.hours(), words: c.words, chars: L.learnedCount(), pairs: G.pairs() };
  };

  G.value = function (snap, m) {
    if (m === 'words') return snap.words;
    if (m === 'chars') return snap.chars;
    if (m === 'hours') return snap.h.total;
    if (m === 'pairs') return snap.pairs.n >= 40 ? snap.pairs.pct : 0;
    return snap.h[m] || 0;
  };

  G.isDone = function (c, snap) {
    if (S.state.milestones[c.id]) return true;
    return !!(c.auto && snap && G.value(snap, c.auto.m) >= c.auto.n);
  };

  /* Stamp the date on measured checks the first time they are met. */
  G.syncAuto = function (snap) {
    var changed = false;
    D.stages.forEach(function (s) {
      s.checks.forEach(function (c) {
        if (c.auto && !S.state.milestones[c.id] && G.value(snap, c.auto.m) >= c.auto.n) { S.state.milestones[c.id] = U.today(); changed = true; }
      });
    });
    if (changed) S.save({ keepTime: true });
    return changed;
  };

  G.checkCounts = function (stageIds, snap) {
    var done = 0, total = 0;
    D.stages.forEach(function (s) {
      if (stageIds.indexOf(s.id) < 0) return;
      s.checks.forEach(function (c) { total++; if (G.isDone(c, snap)) done++; });
    });
    return { done: done, total: total };
  };

  /* ---------- Pace and projections ---------- */
  G.planned = function () { var i = D.intensities[S.state.profile.intensity] || D.intensities.standard; return i.minutes; };

  /* Average minutes a day over the last `days` days (or since the start date, if shorter). */
  G.pace = function (days) {
    days = days || 28;
    var t = U.today();
    var since = Math.max(1, U.daysBetween(S.state.profile.startDate, t) + 1);
    var n = Math.min(days, since), min = 0;
    for (var i = 0; i < n; i++) min += L.minutes(S.state.days[U.addDays(t, -i)]);
    return { perDay: min / n, days: n };
  };

  /* The rate used for dates: recent pace once there is a week of history and real study, otherwise the plan. */
  G.rate = function () {
    var p = G.pace(28);
    if (p.days >= 7 && p.perDay >= 5) return { perDay: p.perDay, source: 'pace' };
    return { perDay: G.planned(), source: 'plan' };
  };

  /* Date (YYYY-MM-DD) when total hours reach `target` at `perDay` minutes a day. null if never. */
  G.dateFor = function (target, current, perDay) {
    if (current >= target) return U.today();
    if (!perDay || perDay <= 0) return null;
    return U.addDays(U.today(), Math.ceil((target - current) * 60 / perDay));
  };

  /* Where the plan says you should be by now, at your chosen daily time. */
  G.expected = function () {
    var days = Math.max(1, U.daysBetween(S.state.profile.startDate, U.today()) + 1);
    return { days: days, hours: days * G.planned() / 60 };
  };

  G.status = function (snap) {
    var e = G.expected();
    if (e.days < 4) return { key: 'start', label: 'Just started', ratio: 1 };
    var r = e.hours ? snap.h.total / e.hours : 1;
    if (r >= 1.1) return { key: 'ahead', label: 'Ahead of plan', ratio: r };
    if (r >= 0.85) return { key: 'on', label: 'On track', ratio: r };
    return { key: 'behind', label: 'Behind plan', ratio: r };
  };

  /* Overall progress to the destination: the average of five measures, each capped at 100%. */
  G.overall = function (snap) {
    var dest = D.stages[D.destination.stage];
    var upto = D.stages.filter(function (s) { return s.id <= dest.id; }).map(function (s) { return s.id; });
    var cc = G.checkCounts(upto, snap);
    var parts = [
      { key: 'hours', label: 'Study time', v: snap.h.total / dest.hours },
      { key: 'listen', label: 'Listening', v: snap.h.listen / dest.skills.listen },
      { key: 'words', label: 'Words', v: snap.words / dest.words },
      { key: 'chars', label: 'Characters', v: snap.chars / dest.chars },
      { key: 'checks', label: 'Checks', v: cc.total ? cc.done / cc.total : 0 }
    ];
    parts.forEach(function (p) { p.v = Math.max(0, Math.min(1, p.v || 0)); });
    var avg = parts.reduce(function (a, p) { return a + p.v; }, 0) / parts.length;
    return { pct: Math.floor(avg * 1000) / 10, parts: parts, checks: cc };
  };

  /* Position on the path, 0 to stages.length - 1, by total hours, for the "you are here" marker. */
  G.position = function (hours) {
    var H = D.stages.map(function (s) { return s.hours; });
    for (var i = 0; i < H.length; i++) {
      if (hours < H[i]) {
        var lo = i === 0 ? 0 : H[i - 1];
        return Math.max(0, i - 1 + (hours - lo) / (H[i] - lo));
      }
    }
    return H.length - 1;
  };

  /* When each stage was reached (set when you move to it). */
  G.reached = function (id) { return S.state.milestones['reached-' + id] || null; };

  G.setStage = function (n) {
    var p = S.state.profile;
    if (n > p.stage) for (var i = p.stage + 1; i <= n; i++) if (!S.state.milestones['reached-' + i]) S.state.milestones['reached-' + i] = U.today();
    p.stage = n;
    var rec = S.day(); delete rec.charQueue; rec.goal = L.goal();
    S.save();
  };

  G.fmtMonth = function (key) { return key ? U.parseKey(key).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'not at this pace'; };
  G.fmtHours = function (h) { return h < 10 ? (Math.round(h * 10) / 10).toLocaleString('en') : Math.round(h).toLocaleString('en'); };

  XE.goal = G;
})(window.XE);
