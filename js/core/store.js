/* Persistent state in localStorage, plus merge logic used by import and GitHub sync. */
(function (XE) {
  'use strict';
  var U = XE.U;
  var KEY = 'xueer.v1';
  var listeners = [];

  function defaults() {
    var now = new Date().toISOString();
    return {
      app: 'xueer', version: 1, createdAt: now, updatedAt: now,
      profile: {
        setup: false, startDate: U.today(), stage: 0, intensity: 'standard',
        newWords: 10, newChars: 5, newCardsPerDay: 20, production: false,
        toneColors: true, voiceURI: '', rate: 0.85, autoplay: true, autoSync: false,
        audio: 'auto',    // auto (recordings for words, voice for sentences) | recordings | voice
        targetDate: '',   // optional date to be work-ready by
        focus: 'balanced', // work | life | balanced: which topics and scenes come first
        pinyin: 'show',   // show | tap (hidden until you tap a line) | hide
        handwriting: true, // write new characters from memory, with each stroke checked
        skip: []          // plan blocks you have turned off
      },
      days: {},        // 'YYYY-MM-DD' -> day record
      cards: {},       // id -> review card
      chars: {},       // hanzi -> { learned, practice }
      milestones: {},  // check id -> date done
      reset: {},       // reset day number -> date done
      reading: {},     // text id -> { count, last }
      resources: {},   // resource id -> 'using' | 'done'
      journal: [],     // { id, date, prompt, text, fixed, learned, updatedAt }
      custom: [],      // { hz, py, en, note, added }
      toneStats: {},   // '1-4' -> { n, ok }
      sentUse: {},     // sentence index -> last day it was in a daily plan
      backup: { lastExport: null, lastSync: null }
    };
  }

  var S = { state: null, KEY: KEY };

  S.load = function () {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { S.storageError = e; }
    var d = defaults();
    if (!raw) { S.state = d; return; }
    try {
      var parsed = JSON.parse(raw);
      S.state = Object.assign(d, parsed);
      S.state.profile = Object.assign(defaults().profile, parsed.profile || {});
      S.state.backup = Object.assign(defaults().backup, parsed.backup || {});
    } catch (e) {
      // Keep the unreadable copy so nothing is lost, then start clean.
      try { localStorage.setItem(KEY + '.unreadable.' + Date.now(), raw); } catch (_) {}
      S.state = d;
      S.loadError = e;
    }
  };

  S.save = function (opts) {
    if (!(opts && opts.keepTime)) S.state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(KEY, JSON.stringify(S.state));
    } catch (e) {
      S.storageError = e;
      U.toast('Could not save: browser storage is full or blocked. Export a backup now.');
    }
    listeners.forEach(function (fn) { try { fn(); } catch (err) { console.error(err); } });
  };

  S.on = function (fn) { listeners.push(fn); };

  S.day = function (key) {
    key = key || U.today();
    var d = S.state.days[key];
    if (!d) {
      d = S.state.days[key] = { tasks: {}, manual: null, note: '', reviews: 0, newCards: 0, shadow: 0, reads: 0, chars: [], words: 0, goal: XE.L ? XE.L.goal() : 90 };
    }
    return d;
  };

  S.replace = function (next) {
    var d = defaults();
    S.state = Object.assign(d, next);
    S.state.profile = Object.assign(defaults().profile, next.profile || {});
    S.state.backup = Object.assign(defaults().backup, next.backup || {});
    S.save();
  };

  S.reset = function () { localStorage.removeItem(KEY); S.state = defaults(); S.save(); };

  S.exportJSON = function () {
    var copy = JSON.parse(JSON.stringify(S.state));
    return JSON.stringify(copy, null, 1);
  };

  S.isValid = function (obj) {
    return obj && typeof obj === 'object' && obj.app === 'xueer' && obj.days && obj.profile;
  };

  /* Merge another copy of the state into a clone of `a`. Nothing done on either side is lost. */
  S.merge = function (a, b) {
    var out = JSON.parse(JSON.stringify(a));
    if (!S.isValid(b)) return out;
    var bNewer = (b.updatedAt || '') > (a.updatedAt || '');
    if (bNewer) out.profile = Object.assign({}, a.profile, b.profile);
    if ((b.profile && b.profile.startDate) && b.profile.startDate < out.profile.startDate) out.profile.startDate = b.profile.startDate;

    Object.keys(b.days || {}).forEach(function (k) {
      var x = out.days[k], y = b.days[k];
      if (!x) { out.days[k] = y; return; }
      x.tasks = Object.assign({}, y.tasks, x.tasks);
      if (y.manual != null) x.manual = Math.max(x.manual || 0, y.manual);
      x.note = (y.note || '').length > (x.note || '').length ? y.note : x.note;
      ['reviews', 'newCards', 'shadow', 'reads', 'words'].forEach(function (f) { x[f] = Math.max(x[f] || 0, y[f] || 0); });
      x.chars = Array.from(new Set([].concat(x.chars || [], y.chars || [])));
      if (y.charQueue && !x.charQueue) x.charQueue = y.charQueue;
      if (y.plan && (!x.plan || (y.plan.made || '') > (x.plan.made || ''))) x.plan = y.plan;
      if (y.draft && !x.draft) x.draft = y.draft;
      if (y.moreUsed) x.moreUsed = Array.from(new Set([].concat(x.moreUsed || [], y.moreUsed)));
      // Other practice: union by id; a removal on either side wins.
      if (y.extra && y.extra.length) {
        var ex = {};
        (x.extra || []).forEach(function (e) { ex[e.id] = e; });
        y.extra.forEach(function (e) { if (!ex[e.id]) ex[e.id] = e; else if (e.deleted) ex[e.id].deleted = true; });
        x.extra = Object.keys(ex).map(function (id) { return ex[id]; });
      }
    });

    Object.keys(b.cards || {}).forEach(function (id) {
      var x = out.cards[id], y = b.cards[id];
      // Every change stamps `mod`, so the most recently touched copy wins (this also carries removals).
      if (!x || (y.mod || '') > (x.mod || '')) out.cards[id] = y;
    });

    ['milestones', 'reset'].forEach(function (f) {
      Object.keys(b[f] || {}).forEach(function (k) {
        if (!out[f][k] || b[f][k] < out[f][k]) out[f][k] = b[f][k];
      });
    });
    Object.keys(b.chars || {}).forEach(function (c) {
      var x = out.chars[c], y = b.chars[c];
      if (!x) out.chars[c] = y;
      else { x.practice = Math.max(x.practice || 0, y.practice || 0); if (y.learned && (!x.learned || y.learned < x.learned)) x.learned = y.learned; }
    });
    Object.keys(b.reading || {}).forEach(function (k) {
      var x = out.reading[k], y = b.reading[k];
      if (!x || (y.count || 0) > (x.count || 0)) out.reading[k] = y;
    });
    Object.keys(b.resources || {}).forEach(function (k) { if (bNewer || !out.resources[k]) out.resources[k] = b.resources[k]; });
    out.sentUse = out.sentUse || {};
    Object.keys(b.sentUse || {}).forEach(function (k) { if (!out.sentUse[k] || b.sentUse[k] > out.sentUse[k]) out.sentUse[k] = b.sentUse[k]; });
    Object.keys(b.toneStats || {}).forEach(function (k) {
      var x = out.toneStats[k], y = b.toneStats[k];
      if (!x || (y.n || 0) > (x.n || 0)) out.toneStats[k] = y;
    });

    var byId = {};
    (out.journal || []).forEach(function (j) { byId[j.id] = j; });
    (b.journal || []).forEach(function (j) {
      if (!byId[j.id] || (j.updatedAt || '') > (byId[j.id].updatedAt || '')) byId[j.id] = j;
    });
    out.journal = Object.keys(byId).map(function (k) { return byId[k]; }).sort(function (p, q) { return (q.date + q.id) > (p.date + p.id) ? 1 : -1; });

    var cw = {};
    (out.custom || []).forEach(function (w) { cw[w.hz] = w; });
    (b.custom || []).forEach(function (w) {
      var x = cw[w.hz];
      if (!x || (w.updatedAt || w.added || '') > (x.updatedAt || x.added || '')) cw[w.hz] = w;
    });
    out.custom = Object.keys(cw).map(function (k) { return cw[k]; });

    out.backup = Object.assign({}, a.backup);
    out.updatedAt = new Date().toISOString();
    return out;
  };

  XE.store = S;
})(window.XE);
