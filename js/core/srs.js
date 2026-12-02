/* Spaced repetition (SM-2 style, four buttons). Card kinds: w = word recognition, p = word production, c = character. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store;
  var R = {};
  var MAX_IVL = 365;

  function stamp(c) { c.mod = new Date().toISOString(); }

  R.add = function (kind, hz, py, en) {
    var id = kind + ':' + hz;
    var c = S.state.cards[id];
    if (c && !c.removed) return c;
    c = S.state.cards[id] = {
      id: id, kind: kind, hz: hz, py: py || '', en: en || '',
      added: U.today(), due: U.today(), ivl: 0, ease: 2.5, reps: 0, lapses: 0, last: null, state: 'new'
    };
    stamp(c);
    return c;
  };

  R.remove = function (id) {
    var c = S.state.cards[id];
    if (c) { c.removed = true; stamp(c); }
  };

  R.has = function (kind, hz) { var c = S.state.cards[kind + ':' + hz]; return !!(c && !c.removed); };

  R.active = function () {
    var out = [];
    Object.keys(S.state.cards).forEach(function (k) { var c = S.state.cards[k]; if (!c.removed) out.push(c); });
    return out;
  };

  R.newLeft = function () { return Math.max(0, S.state.profile.newCardsPerDay - (S.day().newCards || 0)); };

  R.queue = function () {
    var t = U.today();
    var all = R.active();
    var due = U.shuffle(all.filter(function (c) { return c.state !== 'new' && c.due <= t; }))
      .sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : 0; });
    var fresh = all.filter(function (c) { return c.state === 'new'; })
      .sort(function (a, b) { return a.added < b.added ? -1 : a.added > b.added ? 1 : 0; })
      .slice(0, R.newLeft());
    var q = [], i = 0, j = 0;
    while (i < due.length || j < fresh.length) {
      for (var k = 0; k < 3 && i < due.length; k++) q.push(due[i++]);
      if (j < fresh.length) q.push(fresh[j++]);
    }
    return q.map(function (c) { return c.id; });
  };

  R.counts = function () {
    var t = U.today(), all = R.active();
    var due = 0, fresh = 0, mature = 0, words = 0, chars = 0;
    all.forEach(function (c) {
      if (c.state === 'new') fresh++;
      else if (c.due <= t) due++;
      if ((c.ivl || 0) >= 21) mature++;
      if (c.kind === 'w') words++;
      if (c.kind === 'c') chars++;
    });
    return { due: due, fresh: fresh, newToday: Math.min(fresh, R.newLeft()), total: all.length, mature: mature, words: words, chars: chars };
  };

  R.badge = function () { var c = R.counts(); return c.due + c.newToday; };

  R.schedule = function (c, g) {
    var ivl = c.ivl || 0, ease = c.ease || 2.5;
    if (c.state === 'new' || c.state === 'learning') {
      if (g === 1) return { ivl: 0, ease: ease, state: 'learning' };
      if (g === 2) return { ivl: 1, ease: Math.max(1.3, ease - 0.15), state: 'review' };
      if (g === 3) return { ivl: 1, ease: ease, state: 'review' };
      return { ivl: 4, ease: ease + 0.15, state: 'review' };
    }
    if (g === 1) return { ivl: 0, ease: Math.max(1.3, ease - 0.2), state: 'learning', lapse: true };
    if (g === 2) return { ivl: Math.min(MAX_IVL, Math.max(1, Math.round(ivl * 1.2))), ease: Math.max(1.3, ease - 0.15), state: 'review' };
    if (g === 3) return { ivl: Math.min(MAX_IVL, Math.max(ivl + 1, Math.round(ivl * ease))), ease: ease, state: 'review' };
    return { ivl: Math.min(MAX_IVL, Math.max(ivl + 2, Math.round(ivl * ease * 1.3))), ease: ease + 0.15, state: 'review' };
  };

  R.label = function (d) {
    if (d <= 0) return 'again today';
    if (d < 14) return d + ' d';
    if (d < 60) return Math.round(d / 7) + ' wk';
    if (d < 365) return Math.round(d / 30) + ' mo';
    return Math.round(d / 365 * 10) / 10 + ' yr';
  };

  /* Apply a grade. Returns true if the card should come back in this session. */
  R.grade = function (c, g) {
    var wasNew = c.state === 'new';
    var s = R.schedule(c, g);
    var ivl = s.ivl;
    if (ivl >= 7) ivl = Math.max(1, Math.round(ivl * (0.95 + Math.random() * 0.1)));
    c.ivl = ivl; c.ease = Math.round(s.ease * 100) / 100; c.state = s.state;
    c.reps = (c.reps || 0) + 1;
    if (s.lapse) c.lapses = (c.lapses || 0) + 1;
    c.last = U.today();
    c.due = U.addDays(U.today(), ivl);
    stamp(c);
    var rec = S.day();
    rec.reviews = (rec.reviews || 0) + 1;
    if (wasNew) rec.newCards = (rec.newCards || 0) + 1;

    // A word you recognise reliably (a week or more) gets a production card, if turned on.
    if (c.kind === 'w' && ivl >= 7 && S.state.profile.production && !R.has('p', c.hz)) R.add('p', c.hz, c.py, c.en);
    S.save();
    return ivl === 0;
  };

  R.addProductionForKnown = function () {
    var n = 0;
    R.active().forEach(function (c) {
      if (c.kind === 'w' && (c.ivl || 0) >= 7 && !R.has('p', c.hz)) { R.add('p', c.hz, c.py, c.en); n++; }
    });
    S.save();
    return n;
  };

  XE.srs = R;
})(window.XE);
