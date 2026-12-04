/* 今天 Today: the whole day's study as one guided session, from the first step to the last.
   Every step runs here, so there is no jumping between pages. The content comes from XE.daily:
   today's words and characters, and sentences built from words you already know. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data, DY = XE.daily, SP = XE.speech, K = XE.charKit;
  var root = null, open = null, live = [], st = {}, recorder = null, cancelSeq = null;
  var ks = null; // "Keep going" state once the session is done: { kind, words, idx, quiz, added, shown, py, readPy, readEn } or { note }

  /* ---------- Helpers ---------- */
  function rec() { return S.day(); }
  function isDone(id) { return rec().tasks[id] != null; }
  function steps() { return L.tasks().filter(function (t) { return !t.bonus; }); }
  function firstOpen(after) {
    var list = steps(), start = after ? list.map(function (t) { return t.id; }).indexOf(after) + 1 : 0;
    var c = XE.srs.counts();
    var rest = list.slice(start).concat(list.slice(0, start)).filter(function (t) {
      return !isDone(t.id) && !(t.id === 'review' && !c.due && !c.newToday); // nothing to review: start with the next step
    });
    return rest.length ? rest[0].id : null;
  }
  function pyMode() { return S.state.profile.pinyin || 'show'; }
  function knownToday() { var k = DY.known(); DY.plan().words.forEach(function (w) { k.add(w); }); return k; }
  function sentences(list) { var k = knownToday(); return list.map(function (i) { return DY.sentence(i, k); }).filter(Boolean); }

  function stopSeq() { if (cancelSeq) { var c = cancelSeq; cancelSeq = null; c(); } }
  function stopRecording() {
    if (!recorder) return Promise.resolve(null);
    var r = recorder; recorder = null;
    return r.handle.stop().then(function (blob) { return { blob: blob, key: r.key }; });
  }
  function cleanup() {
    live.forEach(function (x) { try { x.destroy(); } catch (e) { /* already gone */ } });
    live = [];
    stopSeq();
    stopRecording();
    SP.stop();
  }

  /* Chinese text with the words you do not know yet underlined. */
  function zhHtml(s) {
    var unk = s.unknown || [];
    return '<span class="zh" lang="zh-CN">' + XE.lex.segment(s.hz).map(function (t) {
      return t.han && unk.indexOf(t.t) >= 0 ? '<span class="nw">' + U.esc(t.t) + '</span>' : U.esc(t.t);
    }).join('') + '</span>';
  }
  function newWordsNote(list) {
    var all = [];
    list.forEach(function (s) { (s.unknown || []).forEach(function (w) { if (all.indexOf(w) < 0) all.push(w); }); });
    if (!all.length) return '';
    return '<p class="nw-note"><span class="muted">New here:</span> ' + all.map(function (w) {
      var d = DY.wordInfo(w);
      return '<span class="nw-gloss"><span class="nw zh" lang="zh-CN">' + U.esc(w) + '</span> ' + U.esc(d.py || '') + (d.en ? ', ' + U.esc(d.en) : '') + '</span>';
    }).join('') + '</p>';
  }
  function pyLine(py, key) {
    var m = pyMode();
    if (m === 'show' || st['py:' + key]) return '<p class="sl-py">' + U.esc(py) + '</p>';
    return '<p class="sl-py"><button class="linkish small" type="button" data-showpy="' + key + '">Show pinyin</button></p>';
  }
  function playBtns(s, label) {
    return '<span class="sl-play">' + U.speakBtn(s.hz, label || 'Play', null, s.py) +
      '<button class="btn sm quiet" type="button" data-say="' + U.esc(s.hz) + '" data-py="' + U.esc(s.py) + '" data-rate="0.6" aria-label="Play slowly">Slow</button></span>';
  }
  function moreHtml(t, label) {
    return '<details class="step-more"><summary>' + U.esc(label || 'Going further') + '</summary><p>' + U.esc(t.how) + '</p>' +
      (t.go && t.go.charAt(0) === '#' && t.go !== '#/today' ? '<p><a href="' + t.go + '">' + U.esc(t.goLabel) + '</a> (opens another page)</p>' : '') + '</details>';
  }
  function nextResetDay() {
    for (var i = 0; i < D.reset.length; i++) if (!S.state.reset[D.reset[i].d]) return D.reset[i];
    return null;
  }

  /* ---------- One-line summaries for closed steps ---------- */
  function summary(t) {
    var plan = DY.plan(), r = rec();
    switch (t.id) {
      case 'review': var c = XE.srs.counts(); return c.due + c.newToday ? U.plural(c.due, 'card') + ' due, ' + c.newToday + ' new.' : (r.reviews ? U.plural(r.reviews, 'review') + ' done.' : 'Nothing due.');
      case 'sounds': var d = nextResetDay(); return d ? 'Day ' + d.d + ': ' + U.esc(d.title) + '.' : 'All 14 days done.';
      case 'chars': return plan.chars.length ? '<span class="zh" lang="zh-CN">' + U.esc(plan.chars.join(' ')) + '</span>, ' + plan.chars.filter(L.isLearned).length + ' of ' + plan.chars.length + ' learned.' : 'None today.';
      case 'words': var added = plan.words.filter(function (w) { return XE.srs.has('w', w); }).length; return plan.words.length ? U.plural(plan.words.length, 'new word') + (added ? ', ' + added + ' added.' : '.') : 'No new words today.';
      case 'listen': return U.plural(plan.listen.length, 'sentence') + ' from your words, audio first.';
      case 'shadow': return U.plural(plan.shadow.length, 'sentence') + (r.shadow ? ', ' + U.plural(r.shadow, 'recording') + ' so far.' : '.');
      case 'scene': var sc = scene(); return sc ? U.esc(sc.en) + '.' : 'No scene for this stage.';
      case 'speak': return 'Talk about: ' + U.esc((prompt() || {}).p || 'your day') ;
      case 'read': var a = readStats(); return U.plural(plan.read.length, 'sentence') + ', ' + a.pct + '% words you know.';
      case 'write': var tw = writeTargets(); return tw.length ? 'Use: <span class="zh" lang="zh-CN">' + U.esc(tw.join(' ')) + '</span>' : 'A few sentences about your day.';
    }
    return '';
  }

  /* ---------- Step bodies ---------- */
  var BODY = {
    review: function () {
      var c = XE.srs.counts(), n = c.due + c.newToday, r = rec();
      if (st.reviewSum) {
        var s = st.reviewSum;
        return '<p class="ok-line">' + (s.quit ? 'Stopped after ' : 'Done: ') + U.plural(s.done, 'answer') + (s.again ? ', ' + s.again + ' came back for another try.' : '.') + '</p>' +
          (n ? '<p><button class="btn" type="button" data-review-start>Keep going: ' + U.plural(n, 'card') + '</button></p>' : '');
      }
      if (!n) return '<p>' + (c.total ? 'Nothing is due right now.' + (r.reviews ? ' You did ' + U.plural(r.reviews, 'review') + ' today.' : '') : 'Your deck is empty. It fills up as you learn today\'s words and characters below.') + '</p>';
      return '<p>Answer each card from memory, out loud, before you reveal it.</p>' +
        '<div data-reviewer><div class="row"><button class="btn primary" type="button" data-review-start>Start: ' + U.plural(n, 'card') + '</button><span class="small muted">Space reveals, 1 to 4 grades.</span></div></div>';
    },

    sounds: function () {
      var d = nextResetDay();
      if (!d) return '<p>All 14 reset days are done. Take the exit test, then move to Stage 1 in Progress.</p>';
      return '<h3 class="step-h">Day ' + d.d + ' of 14: ' + U.esc(d.title) + '</h3><p class="measure">' + U.esc(d.do) + '</p>' +
        '<div class="row"><a class="btn" href="' + d.tool + '">Open the drill</a><button class="btn primary" type="button" data-reset-done="' + d.d + '">I did day ' + d.d + '</button></div>' +
        '<p class="small muted">The drill opens on its own page. Come back here with Today in the menu.</p>';
    },

    chars: function () {
      var plan = DY.plan(), q = plan.chars, p = S.state.profile;
      if (!q.length) return '<p>No new characters today. They now arrive through your words.</p>';
      var cur = st.char && q.indexOf(st.char) >= 0 ? st.char : (q.filter(function (c) { return !L.isLearned(c); })[0] || null);
      st.char = cur;
      var n = q.filter(L.isLearned).length;
      var chips = '<div class="char-queue" aria-label="Today\'s characters">' + q.map(function (c) {
        return '<button type="button" class="cq zh' + (L.isLearned(c) ? ' learned' : '') + (c === cur ? ' on' : '') + '" data-char="' + U.esc(c) + '" lang="zh-CN" aria-pressed="' + (c === cur) + '" aria-label="' + c + (L.isLearned(c) ? ', learned' : '') + '">' + c + '</button>';
      }).join('') + '<span class="small muted">' + n + ' of ' + q.length + ' learned</span></div>';
      if (!cur) return chips + '<p class="ok-line">All ' + q.length + ' learned. They are in your reviews now.</p>';
      var info = L.charInfo[cur] || {};
      var words = (info.words || []).slice(0, 4).map(function (w) {
        var wd = L.word(w) || {};
        return '<span class="word-chip">' + U.hz(w, wd.py) + ' <span class="en">' + U.esc(wd.en || '') + '</span>' + U.speakBtn(w, null, null, wd.py) + '</span>';
      }).join('');
      var learned = L.isLearned(cur);
      return chips +
        '<div class="char-learn">' +
          '<div class="cl-head">' + U.hz(cur, info.py, 'cl-big') + '<div>' + (info.py ? U.py(info.py) : '') + ' ' + U.speakBtn(cur, null, null, info.py) +
            '<p class="cl-en">' + U.esc(info.en || (info.words && info.words.length ? 'as in ' + info.words.slice(0, 3).join('、') : '')) + '</p></div></div>' +
          K.html(cur) +
          (words ? '<p class="small muted cl-label">In words</p><div class="word-chips">' + words + '</div>' : '') +
          (p.handwriting !== false ? '<p class="small muted cl-label">Write it</p><div data-charpad></div>' : '') +
          '<div class="row cl-actions">' +
            (learned ? '<span class="ok-line">Learned.</span>' : (p.handwriting !== false ? '<button class="btn quiet" type="button" data-char-learn>I already know it</button>' : '<button class="btn primary" type="button" data-char-learn>Got it: next character</button>')) +
            (learned ? nextCharBtn(q, cur) : '') +
          '</div>' +
        '</div>';
    },

    words: function (t) {
      var plan = DY.plan(), list = plan.words.map(DY.wordInfo);
      if (st.starter) return starterHtml();
      if (st.quiz) return quizHtml(st.quiz, '<div class="row"><button class="btn quiet" type="button" data-quiz-again>Check again</button></div>');
      if (!list.length) {
        return S.state.profile.stage >= 4 ? '<p>' + U.esc(t.how) + '</p><p><a class="btn" href="#/vocab/add">Add your own words</a></p>' : '<p>No new words left at this level. Add your own on the Vocabulary page, or move up a stage in Progress.</p>';
      }
      var known = knownToday(), inDeck = list.filter(function (w) { return XE.srs.has('w', w.hz); }).length;
      var small = XE.srs.counts().words < 10 && S.state.profile.stage <= 1;
      return '<p>Hear each word, say it three times, then read the example. Examples use words you know where possible; any other new word is underlined.</p>' +
        (small ? '<p class="small"><button class="linkish" type="button" data-starter>Already know some Chinese? Mark the words you know</button> so they are not taught again.</p>' : '') +
        '<ul class="nw-list">' + list.map(function (w) {
          var ex = DY.example(w.hz, new Set(known)), has = XE.srs.has('w', w.hz);
          return '<li class="nw-item' + (has ? ' added' : '') + '"><div class="nw-word">' + U.hz(w.hz, w.py, 'nw-hz') + U.speakBtn(w.hz, null, null, w.py) + '</div>' +
            '<div class="nw-detail">' + U.py(w.py) + ' <span class="en">' + U.esc(w.en) + '</span>' +
            (ex ? '<p class="nw-ex">' + U.speakBtn(ex.hz, 'Play the example', null, ex.py) + zhHtml(ex) + ' <span class="muted small">' + U.esc(ex.en) + '</span></p>' : '') + '</div>' +
            (has ? '<span class="small muted">In review</span>' : '<button class="btn sm quiet" type="button" data-knowword="' + U.esc(w.hz) + '">I know this</button>') + '</li>';
        }).join('') + '</ul>' +
        '<div class="row"><button class="btn primary" type="button" data-words-add>' + (inDeck === list.length ? 'Quick check' : 'Add ' + U.plural(list.length - inDeck, 'word') + ' and check') + '</button>' +
        '<button class="btn quiet" type="button" data-seq="words">Play all words</button></div>';
    },

    listen: function (t) {
      var items = sentences(DY.plan().listen);
      if (!items.length) return '<p>No sentences yet. Learn today\'s words first.</p>' + moreHtml(t);
      return '<p>Listen first and try to understand each sentence before you look. Yesterday\'s and today\'s words come back here.</p>' +
        '<div class="row"><button class="btn" type="button" data-seq="listen">Play all</button></div>' +
        '<ol class="sl-list">' + items.map(function (s, k) {
          var key = 'listen' + k, shown = st['show:' + key];
          return '<li class="sl" data-line="' + key + '">' + playBtns(s, 'Play sentence ' + (k + 1)) + '<div class="sl-text">' +
            (shown ? '<p class="sl-zh">' + zhHtml(s) + '</p>' + pyLine(s.py, key) + '<p class="sl-en">' + U.esc(s.en) + '</p>'
              : '<button class="linkish" type="button" data-show="' + key + '">I listened. Show the text</button>') + '</div></li>';
        }).join('') + '</ol>' + newWordsNote(items.filter(function (s, k) { return st['show:listen' + k]; })) +
        moreHtml(t, 'Then: longer listening');
    },

    shadow: function (t) {
      var items = sentences(DY.plan().shadow);
      if (!items.length) return '<p>No sentences yet.</p>';
      return '<p>For each sentence: listen three times, mumble along, say it with the audio, then say it alone. Record once and compare.</p>' +
        (SP.canRecord ? '' : '<p class="note warn small">This browser cannot record. Say the sentences aloud anyway.</p>') +
        '<ol class="sl-list">' + items.map(function (s, k) {
          var key = 'shadow' + k;
          return '<li class="sl" data-line="' + key + '">' + playBtns(s, 'Play sentence ' + (k + 1)) + '<div class="sl-text"><p class="sl-zh">' + zhHtml(s) + '</p>' + pyLine(s.py, key) + '<p class="sl-en">' + U.esc(s.en) + '</p>' +
            '<p class="row sl-rec">' + (SP.canRecord ? '<button class="btn sm" type="button" data-rec="' + k + '">Record</button>' : '') +
              (SP.canRecognize ? '<button class="btn sm quiet" type="button" data-score="' + k + '">Say it for a score</button>' : '') + '</p>' +
            '<div data-recout="' + k + '"></div></div></li>';
        }).join('') + '</ol>' + newWordsNote(items);
    },

    scene: function (t) {
      var sc = scene();
      if (!sc) return '<p>No scene at this stage yet.</p>' + moreHtml(t);
      return sceneHtml(sc) + moreHtml(t, 'Tutor sessions');
    },

    speak: function (t) {
      var pr = prompt() || { p: 'Talk about your day.' }, plan = DY.plan();
      var words = plan.yesterday.concat(plan.words).filter(function (w, i, a) { return a.indexOf(w) === i; }).slice(0, 6);
      return '<p>Talk out loud for ' + t.minutes + ' minutes. Short, simple sentences are fine. Record yourself and listen back once.</p>' +
        '<p class="speak-topic"><b>Topic:</b> ' + U.esc(pr.p) + (pr.hint ? ' <span class="zh muted" lang="zh-CN">' + U.esc(pr.hint) + '</span>' : '') + '</p>' +
        (words.length ? '<p class="small muted">Try to use</p><div class="word-chips">' + words.map(function (w) { var d = DY.wordInfo(w); return '<span class="word-chip">' + U.hz(w, d.py) + ' <span class="en">' + U.esc(d.en) + '</span></span>'; }).join('') + '</div>' : '') +
        (SP.canRecord ? '<p class="row"><button class="btn" type="button" data-rec="talk">Record</button></p><div data-recout="talk"></div>' : '') +
        moreHtml(t, 'Tutor and exchange sessions');
    },

    read: function (t) {
      var items = sentences(DY.plan().read), a = readStats();
      if (!items.length) return '<p>No reading yet: learn some words first.</p>';
      var showPy = st.readPy != null ? st.readPy : pyMode() === 'show', showEn = !!st.readEn;
      var next = nextText();
      return '<p>Today\'s reading is built from words you know (' + a.pct + '%). ' +
          (S.state.profile.stage === 0 ? 'Play each line and read along, then read them all aloud on your own.' : 'Read it silently, then listen, then read it aloud.') + '</p>' +
        '<div class="row"><button class="btn" type="button" data-seq="read">Play all</button>' +
          '<button class="btn quiet" type="button" data-toggle="readPy" aria-pressed="' + showPy + '">Pinyin</button>' +
          '<button class="btn quiet" type="button" data-toggle="readEn" aria-pressed="' + showEn + '">English</button></div>' +
        '<div class="reading-today">' + items.map(function (s, k) {
          return '<div class="rt-line" data-line="read' + k + '">' + U.speakBtn(s.hz, 'Play line ' + (k + 1), null, s.py) + '<div><p class="sl-zh">' + zhHtml(s) + '</p>' +
            (showPy ? '<p class="sl-py">' + U.esc(s.py) + '</p>' : '') + (showEn ? '<p class="sl-en">' + U.esc(s.en) + '</p>' : '') + '</div></div>';
        }).join('') + '</div>' + newWordsNote(items) +
        (next ? '<details class="step-more"><summary>Want more? A graded text at your level</summary><p><a href="#/read/' + encodeURIComponent(next.t.id) + '"><span lang="zh-CN">' + U.esc(next.t.zh) + '</span> ' + U.esc(next.t.en) + '</a>: ' + next.pct + '% words you know.</p></details>' : '');
    },

    write: function () {
      var tw = writeTargets(), draft = rec().draft || '', p = S.state.profile;
      var hc = p.handwriting !== false ? handChar() : null;
      return '<p>Write ' + (tw.length >= 3 ? 'three' : 'a few') + ' short sentences' + (tw.length ? ', each using one of these words. They light up as you use them.' : ' about your day.') + '</p>' +
        (tw.length ? '<div class="word-chips" data-targets>' + tw.map(function (w) { var d = DY.wordInfo(w); return '<span class="word-chip tw' + (draft.indexOf(w) >= 0 ? ' used' : '') + '" data-tw="' + U.esc(w) + '">' + U.hz(w, d.py) + ' <span class="en">' + U.esc(d.en) + '</span></span>'; }).join('') + '</div>' : '') +
        '<label class="field"><span class="sr-only">Your sentences</span><textarea rows="4" lang="zh-CN" data-draft placeholder="我今天…">' + U.esc(draft) + '</textarea></label>' +
        '<div class="row"><button class="btn" type="button" data-gc-check aria-pressed="' + !!st.gc + '">Check my writing</button>' +
          '<button class="btn primary" type="button" data-journal-save>Save to my journal</button><button class="btn quiet" type="button" data-say-draft>Hear it</button></div>' +
        '<div data-gc>' + (st.gc ? XE.grammar.html(XE.grammar.check(draft), { use: true }) : '') + '</div>' +
        (hc ? '<h3 class="step-h">Handwriting check</h3><p>Write this character from yesterday from memory: <b>' + U.esc(hc.py) + '</b>, ' + U.esc(hc.en) + '.</p><div data-handpad data-c="' + U.esc(hc.c) + '"></div>' : '');
    }
  };

  function nextCharBtn(q, cur) {
    var rest = q.filter(function (c) { return !L.isLearned(c) && c !== cur; });
    return rest.length ? '<button class="btn primary" type="button" data-char="' + U.esc(rest[0]) + '">Next: <span class="zh" lang="zh-CN">' + rest[0] + '</span></button>' : '<button class="btn primary" type="button" data-finish="chars">All learned: next step</button>';
  }

  /* ---------- Words: quick check and starter ---------- */
  /* A multiple-choice check on z.items; `end` is shown under the score when it is over. */
  function quizHtml(z, end) {
    if (z.i >= z.items.length) {
      return '<p class="ok-line">' + z.right + ' of ' + z.items.length + ' right.' + (z.right < z.items.length ? ' The ones you missed come up again in your reviews.' : '') + '</p>' + (end || '');
    }
    var w = z.items[z.i];
    return '<p class="small muted">Quick check ' + (z.i + 1) + ' of ' + z.items.length + ': what does it mean?</p>' +
      '<div class="quiz-q">' + U.hz(w.hz, z.answered ? w.py : '', 'nw-hz') + U.speakBtn(w.hz, null, null, w.py) + (z.answered ? U.py(w.py) : '') + '</div>' +
      '<div class="quiz-opts">' + z.opts.map(function (o, k) {
        var cls = z.answered ? (o === w.en ? ' right' : (k === z.picked ? ' wrong' : '')) : '';
        return '<button class="btn quiz-opt' + cls + '" type="button" data-opt="' + k + '"' + (z.answered ? ' disabled' : '') + '>' + U.esc(o) + '</button>';
      }).join('') + '</div>' +
      (z.answered ? '<div class="row"><span class="' + (z.ok ? 'ok-line' : 'bad-line') + '">' + (z.ok ? 'Right.' : 'It means: ' + U.esc(w.en)) + '</span><button class="btn primary" type="button" data-quiz-next>Next</button></div>' : '');
  }
  function quizSetup(z) {
    var w = z.items[z.i];
    if (!w) return;
    var pool = D.words.filter(function (x) { return x.hz !== w.hz && x.en !== w.en; });
    var opts = [w.en];
    while (opts.length < 4 && pool.length) { var o = U.pick(pool).en; if (opts.indexOf(o) < 0) opts.push(o); }
    z.opts = U.shuffle(opts); z.answered = false; z.picked = -1; z.ok = false;
  }
  /* Record an answer and play the word. A missed new word is due today, so it comes up in reviews. */
  function answerQuiz(z, pick) {
    var w = z.items[z.i];
    z.answered = true; z.picked = pick; z.ok = z.opts[pick] === w.en;
    if (z.ok) z.right++;
    else { var card = S.state.cards['w:' + w.hz]; if (card && card.state === 'new') { card.due = U.today(); S.save(); } }
    SP.speak(w.hz, { py: w.py });
  }
  function startQuiz() {
    var items = U.shuffle(DY.plan().words.map(DY.wordInfo).filter(function (w) { return XE.srs.has('w', w.hz); }));
    st.quiz = { items: items, i: 0, right: 0 };
    quizSetup(st.quiz);
  }
  function starterHtml() {
    var list = DY.starterWords(80);
    return '<p>Tick every word you already know well. They join your reviews as known, first coming back in a week, and new words start after them.</p>' +
      '<form data-starter-form><div class="starter-grid">' + list.map(function (w) {
        return '<label class="starter-item"><input type="checkbox" name="w" value="' + U.esc(w.hz) + '"><span class="zh" lang="zh-CN">' + U.esc(w.hz) + '</span><span class="small muted">' + U.esc(w.en) + '</span></label>';
      }).join('') + '</div><div class="row"><button class="btn primary" type="submit">Save the words I know</button><button class="btn quiet" type="button" data-starter-cancel>Cancel</button></div></form>';
  }

  /* ---------- Reading and writing helpers ---------- */
  function readStats() {
    var k = knownToday(), words = 0, unknown = 0;
    DY.plan().read.forEach(function (i) { var s = DY.sentence(i, k); if (s) { words += s.words.length; unknown += s.words.filter(function (w) { return s.unknown.indexOf(w) >= 0; }).length; } });
    return { pct: words ? Math.round((words - unknown) / words * 100) : 100 };
  }
  function nextText() {
    var k = DY.known(), best = null, stage = S.state.profile.stage;
    (D.readings || []).forEach(function (t) {
      if (t.kind || (S.state.reading[t.id] || {}).count) return;
      if (t.stage > stage + 1) return;
      var a = DY.textKnown(t, k);
      if (!best || a.pct > best.pct) best = { t: t, pct: a.pct };
    });
    return best && best.pct >= 60 ? best : null;
  }
  function writeTargets() {
    var plan = DY.plan();
    return (plan.yesterday.length ? plan.yesterday : plan.words).slice(0, 5);
  }
  /* Writing checker: feedback under the box, kept up to date as you edit once you have asked for it. */
  function paintGc() {
    var box = U.$('[data-gc]', root), ta = U.$('[data-draft]', root);
    if (box && ta) box.innerHTML = XE.grammar.html(XE.grammar.check(ta.value), { use: true });
  }
  function markTargets(v) {
    U.$$('[data-tw]', root).forEach(function (el) { el.classList.toggle('used', v.indexOf(el.getAttribute('data-tw')) >= 0); });
  }
  function handChar() {
    var plan = DY.plan(), pool = [];
    plan.yesterday.forEach(function (w) { Array.from(w).forEach(function (c) { if (U.isHan(c) && L.isLearned(c) && pool.indexOf(c) < 0) pool.push(c); }); });
    if (!pool.length) {
      var y = U.addDays(U.today(), -1);
      Object.keys(S.state.chars).forEach(function (c) { var l = S.state.chars[c].learned; if (l && l >= U.addDays(y, -6) && l <= y) pool.push(c); });
    }
    if (!pool.length) return null;
    var c = pool[U.hashStr(U.today()) % pool.length], info = L.charInfo[c] || {};
    return { c: c, py: info.py || '', en: info.en || (info.words || []).slice(0, 2).join('、') };
  }
  function prompt() {
    var list = (D.prompts || {})[Math.min(S.state.profile.stage, 5)] || [];
    return list[DY.plan().prompt % Math.max(1, list.length)] || null;
  }

  /* ---------- Scene role-play ---------- */
  function scene() { var id = DY.plan().scene; return (D.readings || []).filter(function (t) { return t.id === id; })[0] || null; }
  function speakers(t) { var w = []; t.lines.forEach(function (l) { if (l[3] && w.indexOf(l[3]) < 0) w.push(l[3]); }); return w; }
  function sceneHtml(t) {
    var who = speakers(t);
    var p = st.play && st.play.id === t.id ? st.play : (st.play = { id: t.id, me: who.indexOf('我') >= 0 ? '我' : who.indexOf('马克') >= 0 ? '马克' : who[0], i: -1, shown: {} });
    var head = '<h3 class="step-h"><span lang="zh-CN">' + U.esc(t.zh) + '</span> ' + U.esc(t.en) + '</h3>' +
      '<p>The app plays the other side. For your lines you see the English: say the Chinese aloud, then check.</p>' +
      '<div class="row"><span class="small muted">Your part</span><div class="chips">' + who.map(function (w) {
        return '<button class="chip" type="button" data-me="' + U.esc(w) + '" aria-pressed="' + (w === p.me) + '" lang="zh-CN">' + U.esc(w) + '</button>';
      }).join('') + '</div><button class="btn ' + (p.i < 0 ? 'primary' : 'quiet') + '" type="button" data-rp="start">' + (p.i < 0 ? 'Start' : 'Start again') + '</button></div>';
    var lines = '';
    for (var i = 0; i <= Math.min(p.i, t.lines.length - 1); i++) {
      var l = t.lines[i], mine = l[3] === p.me, reveal = !mine || p.shown[i];
      lines += '<li class="rp-line' + (mine ? ' mine' : '') + (i === p.i ? ' now' : '') + '"><span class="who" lang="zh-CN">' + U.esc(mine ? '你 (' + l[3] + ')' : l[3]) + '</span><div>' +
        (reveal ? '<p class="wl-zh">' + U.hz(l[0], l[1]) + ' ' + U.speakBtn(l[0], 'Play this line', null, l[1]) + '</p>' + pyLine(l[1], 'rp' + i) + '<p class="wl-en">' + U.esc(l[2]) + '</p>'
          : '<p class="wl-en"><b>Say in Chinese:</b> ' + U.esc(l[2]) + '</p>') + '</div></li>';
    }
    var next = '';
    if (p.i >= t.lines.length) next = '<p class="ok-line">Scene done. Play the other part, or change one detail and say your lines again.</p><div class="row"><button class="btn" type="button" data-rp="swap">Play the other part</button></div>';
    else if (p.i >= 0) {
      var cur = t.lines[p.i], mineNow = cur[3] === p.me;
      next = mineNow && !p.shown[p.i] ? '<div class="row"><button class="btn primary" type="button" data-rp="reveal">I said it. Check</button><span class="small muted">Say it aloud first.</span></div>'
        : '<div class="row"><button class="btn primary" type="button" data-rp="next">' + (p.i === t.lines.length - 1 ? 'Finish' : 'Next line') + '</button><button class="btn quiet" type="button" data-rp="again">Hear it again</button></div>';
    }
    return head + (p.i >= 0 ? '<ol class="rp" aria-live="polite">' + lines + '</ol>' : '') + '<div data-rp-next>' + next + '</div>';
  }

  /* ---------- Page parts ---------- */
  function headHtml() {
    var list = steps(), done = list.filter(function (t) { return isDone(t.id); }).length;
    var r = S.state.days[U.today()], min = L.minutes(r), goal = L.goal(), pct = Math.min(100, Math.round(min / Math.max(1, goal) * 100));
    var streak = L.streak();
    return '<div class="sess-head">' +
      '<p class="sess-count"><b>' + done + ' of ' + list.length + ' steps</b> done. ' + min + ' of ' + goal + ' minutes.' + (streak ? ' ' + streak + '-day streak.' : '') + '</p>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + goal + '" aria-valuenow="' + min + '" aria-label="Minutes studied today"><span style="width:' + pct + '%"></span></div>' +
      '<ol class="sess-map" aria-label="Steps">' + list.map(function (t, i) {
        var d = isDone(t.id);
        return '<li><button type="button" class="' + (d ? 'done' : '') + (open === t.id ? ' on' : '') + '" data-jump="' + t.id + '" title="' + U.esc(t.title) + '" aria-label="Step ' + (i + 1) + ': ' + U.esc(t.title) + (d ? ', done' : '') + '">' + (i + 1) + '</button></li>';
      }).join('') + '</ol></div>';
  }

  function stepHtml(t, i) {
    var done = isDone(t.id), isOpen = open === t.id;
    return '<li class="step' + (done ? ' done' : '') + (isOpen ? ' open' : '') + '" id="step-' + t.id + '">' +
      '<div class="step-head">' +
        '<span class="step-num" aria-hidden="true">' + (done ? U.seal('完', t.id + U.today()) : (i + 1)) + '</span>' +
        '<button class="step-title" type="button" data-open="' + t.id + '" aria-expanded="' + isOpen + '">' +
          '<span class="st-name">' + U.esc(t.title) + '</span><span class="st-meta">' + t.minutes + ' min. ' + summary(t) + '</span></button>' +
        '<button class="step-check" type="button" data-check="' + t.id + '" aria-pressed="' + done + '" aria-label="' + U.esc(t.title) + ': ' + (done ? 'done. Press to undo' : 'mark done') + '">' + (done ? 'Done' : 'Mark done') + '</button>' +
      '</div>' +
      (isOpen ? '<div class="step-body" data-body="' + t.id + '">' + BODY[t.id](t) +
        '<div class="step-foot"><button class="btn ' + (done ? '' : 'primary') + '" type="button" data-finish="' + t.id + '">' + (done ? 'Next step' : 'Done: next step') + '</button></div></div>' : '') +
    '</li>';
  }

  function doneHtml() {
    var list = steps();
    if (!list.length || list.some(function (t) { return !isDone(t.id); })) return '';
    var tomorrow = XE.srs.active().filter(function (x) { return x.state !== 'new' && x.due === U.addDays(U.today(), 1); }).length;
    return '<div class="day-done">' + U.seal('完', 'day' + U.today()) + '<div><h2>Today is done.</h2>' +
      '<p>Tomorrow: ' + U.plural(tomorrow, 'card') + ' due, and today\'s words come back in tomorrow\'s listening and reading. Your next plan is ready when you open Today tomorrow.</p></div></div>' +
      keepHtml();
  }

  /* ---------- Keep going: more practice once every step is done ---------- */
  var KEEP = {
    words: { title: '5 more words', text: 'Learn the next five now, with a quick check. They come back in tomorrow\'s listening and reading.', skill: 'study', min: 5, log: '5 more words' },
    listen: { title: 'More listening', text: 'New sentences made from words you know. Listen first, then check the text.', skill: 'listen', min: 5, log: 'more listening' },
    read: { title: 'More reading', text: 'New sentences to read, hear and read aloud, made from words you know.', skill: 'read', min: 5, log: 'more reading' },
    quiz: { title: 'Quiz today\'s words', text: 'Hear each of today\'s and yesterday\'s words and pick its meaning.', skill: 'study', min: 3, log: 'word quiz' }
  };

  function quizWords() {
    var plan = DY.plan();
    return DY.addedToday().concat(plan.yesterday || []).filter(function (w, i, a) { return a.indexOf(w) === i && XE.srs.has('w', w); });
  }

  function keepHtml() {
    var body = ks && ks.kind ? keepBodyHtml() : keepMenuHtml();
    return '<section class="keep" data-keep aria-labelledby="h-keep">' + body + '</section>';
  }

  function keepMenuHtml() {
    var opts = [];
    if (DY.moreWords(1).length) opts.push('words');
    opts.push('listen', 'read');
    if (quizWords().length >= 2) opts.push('quiz');
    var next = nextText();
    return '<h2 class="h" id="h-keep" tabindex="-1">Keep going</h2>' +
      '<p class="muted measure">Want more today? Pick one. The minutes are added to today\'s log when you finish.</p>' +
      (ks && ks.note ? '<p class="keep-note ' + (ks.ok ? 'ok-line' : '') + '" role="status">' + U.esc(ks.note) + '</p>' : '') +
      '<div class="keep-grid">' + opts.map(function (k) {
        var o = KEEP[k];
        return '<button type="button" class="keep-opt" data-kgo="' + k + '"><b>' + U.esc(o.title) + '</b><span>' + U.esc(o.text) + '</span><span class="keep-min">About ' + o.min + ' min</span></button>';
      }).join('') +
      (next ? '<a class="keep-opt" href="#/read/' + encodeURIComponent(next.t.id) + '"><b>A graded text</b><span><span class="zh" lang="zh-CN">' + U.esc(next.t.zh) + '</span> ' + U.esc(next.t.en) + ': ' + next.pct + '% words you know.</span><span class="keep-min">Opens the reader</span></a>' : '') +
      '</div>';
  }

  function keepBodyHtml() {
    var o = KEEP[ks.kind];
    var head = '<div class="keep-head"><h2 class="h" id="h-keep" tabindex="-1">' + U.esc(o.title) + '</h2><button class="btn sm quiet" type="button" data-kback>Back to the list</button></div>';
    var doneBtn = '<button class="btn primary" type="button" data-kdone>Done: log ' + o.min + ' min</button>';

    if (ks.kind === 'words') {
      if (ks.quiz) return head + quizHtml(ks.quiz, '<div class="row">' + doneBtn + '</div>');
      return head + '<p>Hear each word and say it three times, then read the example.</p>' +
        '<ul class="nw-list">' + ks.words.map(function (w, k) {
          var ex = DY.example(w.hz, knownToday());
          return '<li class="nw-item" data-line="k' + k + '"><div class="nw-word">' + U.hz(w.hz, w.py, 'nw-hz') + U.speakBtn(w.hz, null, null, w.py) + '</div>' +
            '<div class="nw-detail">' + U.py(w.py) + ' <span class="en">' + U.esc(w.en) + '</span>' +
            (ex ? '<p class="nw-ex">' + U.speakBtn(ex.hz, 'Play the example', null, ex.py) + zhHtml(ex) + ' <span class="muted small">' + U.esc(ex.en) + '</span></p>' : '') + '</div></li>';
        }).join('') + '</ul>' +
        '<div class="row"><button class="btn primary" type="button" data-kadd>Add ' + U.plural(ks.words.length, 'word') + ' and check</button>' +
        '<button class="btn quiet" type="button" data-kseq>Play all words</button></div>';
    }

    if (ks.kind === 'quiz') return head + quizHtml(ks.quiz, '<div class="row">' + doneBtn + '</div>');

    var items = sentences(ks.idx);
    if (ks.kind === 'listen') {
      return head + '<p>Listen first and try to understand each sentence before you look.</p>' +
        '<div class="row"><button class="btn" type="button" data-kseq>Play all</button></div>' +
        '<ol class="sl-list">' + items.map(function (s, k) {
          var shown = ks.shown[k];
          return '<li class="sl" data-line="k' + k + '">' + playBtns(s, 'Play sentence ' + (k + 1)) + '<div class="sl-text">' +
            (shown ? '<p class="sl-zh">' + zhHtml(s) + '</p>' + keepPy(s.py, k) + '<p class="sl-en">' + U.esc(s.en) + '</p>'
              : '<button class="linkish" type="button" data-kshow="' + k + '">I listened. Show the text</button>') + '</div></li>';
        }).join('') + '</ol>' + newWordsNote(items.filter(function (s, k) { return ks.shown[k]; })) +
        '<div class="row">' + doneBtn + '</div>';
    }

    // More reading
    var showPy = ks.readPy != null ? ks.readPy : pyMode() === 'show', showEn = !!ks.readEn;
    return head + '<p>Read each line, then play it and read it aloud.</p>' +
      '<div class="row"><button class="btn" type="button" data-kseq>Play all</button>' +
        '<button class="btn quiet" type="button" data-ktoggle="readPy" aria-pressed="' + showPy + '">Pinyin</button>' +
        '<button class="btn quiet" type="button" data-ktoggle="readEn" aria-pressed="' + showEn + '">English</button></div>' +
      '<div class="reading-today">' + items.map(function (s, k) {
        return '<div class="rt-line" data-line="k' + k + '">' + U.speakBtn(s.hz, 'Play line ' + (k + 1), null, s.py) + '<div><p class="sl-zh">' + zhHtml(s) + '</p>' +
          (showPy ? '<p class="sl-py">' + U.esc(s.py) + '</p>' : '') + (showEn ? '<p class="sl-en">' + U.esc(s.en) + '</p>' : '') + '</div></div>';
      }).join('') + '</div>' + newWordsNote(items) +
      '<div class="row">' + doneBtn + '</div>';
  }

  function keepPy(py, k) {
    if (pyMode() === 'show' || ks.py[k]) return '<p class="sl-py">' + U.esc(py) + '</p>';
    return '<p class="sl-py"><button class="linkish small" type="button" data-kpy="' + k + '">Show pinyin</button></p>';
  }

  function paintKeep(focusHead) {
    stopSeq(); SP.stop();
    var box = U.$('[data-done]', root);
    if (!box) return;
    box.innerHTML = doneHtml();
    if (focusHead) {
      var h = U.$('#h-keep', root);
      if (h) { h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'start', behavior: U.reducedMotion() ? 'auto' : 'smooth' }); }
    }
  }

  function startKeep(kind) {
    if (kind === 'words') {
      var words = DY.moreWords(5).map(DY.wordInfo);
      ks = words.length ? { kind: 'words', words: words } : { note: 'No new words left at this level. Add your own on the Vocabulary page.' };
    } else if (kind === 'quiz') {
      var items = U.shuffle(quizWords().map(DY.wordInfo)).slice(0, 15);
      ks = { kind: 'quiz', quiz: { items: items, i: 0, right: 0 } };
      quizSetup(ks.quiz);
    } else {
      var idx = DY.moreSentences(6);
      ks = idx.length ? { kind: kind, idx: idx, shown: {}, py: {} }
        : { note: 'Your words cannot make any new sentences today. Learn 5 more words, then try again.' };
    }
    paintKeep(true);
  }

  /* Clicks inside the Keep going panel. Returns true when handled. */
  function keepClick(t) {
    var a;
    if ((a = t.closest('[data-kgo]'))) { startKeep(a.getAttribute('data-kgo')); return true; }
    if (t.closest('[data-kback]')) { ks = null; paintKeep(true); return true; }
    if (!ks || !ks.kind) return false;
    if (t.closest('[data-kdone]')) {
      var o = KEEP[ks.kind];
      L.addExtra(U.today(), o.skill, o.min, 'Keep going: ' + o.log);
      if (ks.kind === 'read') { rec().reads = (rec().reads || 0) + 1; S.save(); }
      ks = { note: 'Logged ' + o.min + ' min of ' + D.skills[o.skill].en.toLowerCase() + '. Pick another, or stop here.', ok: true };
      U.$('[data-extra-list]', root).innerHTML = extraListHtml();
      refreshHead(); paintKeep(true);
      return true;
    }
    if (t.closest('[data-kadd]')) {
      var n = 0;
      ks.words.forEach(function (w) { if (!XE.srs.has('w', w.hz)) { var x = L.word(w.hz); if (x) { L.addWord(x); n++; } } });
      S.save();
      if (n) U.toast('Added ' + U.plural(n, 'word') + ' to your reviews.');
      ks.quiz = { items: U.shuffle(ks.words.slice()), i: 0, right: 0 };
      quizSetup(ks.quiz); paintKeep();
      var first = U.$('[data-keep] [data-opt]', root); if (first) first.focus();
      return true;
    }
    if ((a = t.closest('[data-kshow]'))) { ks.shown[a.getAttribute('data-kshow')] = true; paintKeep(); return true; }
    if ((a = t.closest('[data-kpy]'))) { ks.py[a.getAttribute('data-kpy')] = true; paintKeep(); return true; }
    if ((a = t.closest('[data-ktoggle]'))) { ks[a.getAttribute('data-ktoggle')] = a.getAttribute('aria-pressed') !== 'true'; paintKeep(); return true; }
    if ((a = t.closest('[data-kseq]'))) {
      var lines = ks.kind === 'words' ? ks.words.map(function (w) { return { text: w.hz, py: w.py }; })
        : sentences(ks.idx).map(function (s) { return { text: s.hz, py: s.py }; });
      runSeq(lines, 'k', a);
      return true;
    }
    var z = ks.quiz;
    if (z && (a = t.closest('[data-opt]')) && !z.answered) { answerQuiz(z, Number(a.getAttribute('data-opt'))); paintKeep(); focusIn('[data-keep] [data-quiz-next]'); return true; }
    if (z && t.closest('[data-quiz-next]')) { z.i++; quizSetup(z); paintKeep(); focusIn('[data-keep] [data-opt]', '[data-keep] [data-kdone]'); return true; }
    return false;
  }

  function focusIn() {
    for (var i = 0; i < arguments.length; i++) { var el = U.$(arguments[i], root); if (el) { el.focus(); return; } }
  }

  function bonusHtml() {
    var b = L.tasks().filter(function (t) { return t.bonus; })[0];
    if (!b) return '';
    var on = isDone(b.id);
    return '<p class="bonus-line"><label class="check-row small"><input type="checkbox" data-bonus="' + b.id + '"' + (on ? ' checked' : '') + '> ' + U.esc(b.title) + ': ' + U.esc(b.how) + '</label></p>';
  }

  function bannerHtml() {
    var p = S.state.profile, b = S.state.backup;
    if (!p.setup) return '<div class="banner info"><p>First time here? Answer a few questions so your plan fits you. It takes two minutes.</p><a class="btn sm primary" href="#/start">Set up my plan</a></div>';
    var active = L.totals().days;
    var lastSafe = [b.lastExport, b.lastSync].filter(Boolean).sort().pop();
    if (active >= 3 && (!lastSafe || Date.now() - new Date(lastSafe).getTime() > 7 * 864e5)) {
      return '<div class="banner"><p>Your history only lives in this browser. ' + (lastSafe ? 'Last backup was ' + U.ago(lastSafe) + '.' : 'You have not backed it up yet.') + '</p><a class="btn sm" href="#/log/backup">Back up now</a></div>';
    }
    return '';
  }

  function goalHtml() {
    var G = XE.goal, snap = G.snapshot(), ov = G.overall(snap), stt = G.status(snap), stage = L.stage();
    var eta = G.dateFor(D.destination.hours, snap.h.total, G.rate().perDay);
    return '<a class="goal-strip" href="#/path" aria-label="Your goal: ' + Math.floor(ov.pct) + '% of the way to working in Mandarin">' +
      '<span class="gs-pct"><b>' + (ov.pct < 10 ? ov.pct.toFixed(1) : Math.floor(ov.pct)) + '</b>%</span>' +
      '<span class="gs-text"><span class="gs-goal"><span lang="zh-CN">' + U.esc(D.destination.zh) + '</span> Work and live in Mandarin</span>' +
        '<span class="gs-sub">Stage ' + stage.id + ': ' + U.esc(stage.en) + ', ' + G.fmtHours(snap.h.total) + ' of ' + stage.hours + ' hours. Work-ready around ' + U.esc(G.fmtMonth(eta)) + '.</span></span>' +
      '<span class="pill ' + stt.key + '">' + U.esc(stt.label) + '</span></a>';
  }

  function extraListHtml() {
    var list = L.extras(S.state.days[U.today()]);
    if (!list.length) return '<p class="small muted">A drama episode, a tutor lesson, a meeting held in Chinese: log it here and it counts towards your hours.</p>';
    return '<ul class="extra-list">' + list.map(function (x) {
      return '<li><span class="skill-tag ' + U.esc(x.skill) + '">' + U.esc((D.skills[x.skill] || { en: 'Other' }).en) + '</span><b>' + Number(x.min) + ' min</b><span class="muted">' + U.esc(x.note || '') + '</span>' +
        '<button class="btn sm quiet" type="button" data-unextra="' + U.esc(x.id) + '" aria-label="Remove ' + Number(x.min) + ' minutes of ' + U.esc(x.skill) + '">Remove</button></li>';
    }).join('') + '</ul>';
  }

  function logHtml() {
    var r = rec();
    return '<details class="section log-box"' + (L.extras(r).length || r.note ? ' open' : '') + '><summary><h2 class="h">Log other practice and notes</h2></summary>' +
      '<div data-extra-list>' + extraListHtml() + '</div>' +
      '<form class="extra-form" data-extra>' +
        '<label class="field">Skill<select name="skill">' + XE.goal.SKILLS.map(function (k) { return '<option value="' + k + '">' + U.esc(D.skills[k].en) + '</option>'; }).join('') + '</select></label>' +
        '<label class="field">Minutes<input type="number" name="min" min="1" max="600" inputmode="numeric" required placeholder="30"></label>' +
        '<label class="field grow">What you did<input type="text" name="note" maxlength="120" placeholder="e.g. 2 episodes of a drama with Chinese subtitles"></label>' +
        '<button class="btn sm" type="submit">Log practice</button>' +
      '</form>' +
      '<div class="form-grid" style="margin-top:18px">' +
        '<label class="field">Minutes today<span class="hint">Counted from finished steps. Type a number to override.</span><input type="number" min="0" max="900" inputmode="numeric" data-manual placeholder="' + L.minutes(Object.assign({}, r, { manual: null })) + '" value="' + (r.manual != null ? U.esc(r.manual) : '') + '"></label>' +
        '<label class="field" style="grid-column: span 2">Note for today<span class="hint">What you watched, what was hard, what clicked.</span><textarea rows="2" data-note>' + U.esc(r.note || '') + '</textarea></label>' +
      '</div></details>';
  }

  /* ---------- Painting ---------- */
  function paintSession(scrollId) {
    cleanup();
    U.$('[data-head]', root).innerHTML = headHtml();
    U.$('[data-session]', root).innerHTML = steps().map(stepHtml).join('');
    U.$('[data-done]', root).innerHTML = doneHtml();
    U.$('[data-goal]', root).innerHTML = goalHtml();
    mountOpen();
    if (scrollId) {
      var el = U.$('#step-' + scrollId, root);
      if (el) { el.scrollIntoView({ block: 'start', behavior: U.reducedMotion() ? 'auto' : 'smooth' }); var b = U.$('.step-title', el); if (b) b.focus({ preventScroll: true }); }
    }
  }

  /* Re-draw only the open step's body (keeps the page still). */
  function paintBody() {
    var body = open && U.$('[data-body="' + open + '"]', root);
    if (!body) return paintSession();
    cleanup();
    var t = steps().filter(function (x) { return x.id === open; })[0];
    var foot = U.$('.step-foot', body);
    body.innerHTML = BODY[t.id](t) + (foot ? foot.outerHTML : '');
    var head = U.$('#step-' + open + ' .st-meta', root); if (head) head.innerHTML = t.minutes + ' min. ' + summary(t);
    mountOpen();
  }

  function mountOpen() {
    var body = open && U.$('[data-body="' + open + '"]', root);
    if (!body) return;
    K.paint(body);
    if (open === 'chars' && st.char && S.state.profile.handwriting !== false) {
      var box = U.$('[data-charpad]', body), c = st.char;
      if (box) live.push(K.pad(box, c, {
        size: 220, start: L.isLearned(c) ? 'none' : 'watch',
        onResult: function (r) {
          L.practiced(c);
          if (r.ok && !L.isLearned(c)) {
            L.learnChar(c);
            var q = DY.plan().chars;
            var acts = U.$('.cl-actions', body);
            if (acts) acts.innerHTML = '<span class="ok-line">Learned. It joins your reviews.</span>' + nextCharBtn(q, c);
            var chip = U.$('.cq[data-char="' + c + '"]', body); if (chip) chip.classList.add('learned');
            if (q.every(L.isLearned)) L.markTask('chars');
            refreshHead();
          }
        }
      }));
    }
    if (open === 'write') {
      var hp = U.$('[data-handpad]', body);
      if (hp) live.push(K.pad(hp, hp.getAttribute('data-c'), { size: 200, start: 'none', onResult: function () { L.practiced(hp.getAttribute('data-c')); } }));
    }
  }

  function refreshHead() {
    U.$('[data-head]', root).innerHTML = headHtml();
    var t = steps().filter(function (x) { return x.id === open; })[0];
    var head = t && U.$('#step-' + open + ' .st-meta', root); if (head) head.innerHTML = t.minutes + ' min. ' + summary(t);
  }

  /* Finish a step and open the next one that is not done. */
  function finishStep(id) {
    if (!isDone(id)) L.toggleTask(id, true);
    if (id === 'read') { rec().reads = (rec().reads || 0) + 1; S.save(); }
    open = firstOpen(id);
    st = {};
    paintSession(open);
    if (!open) { var dd = U.$('[data-done]', root); if (dd) dd.scrollIntoView({ block: 'center', behavior: U.reducedMotion() ? 'auto' : 'smooth' }); }
  }

  function playSeq(kind, btn) {
    var plan = DY.plan(), lines;
    if (kind === 'words') lines = plan.words.map(function (w) { var d = DY.wordInfo(w); return { text: w, py: d.py }; });
    else lines = sentences(plan[kind]).map(function (s) { return { text: s.hz, py: s.py }; });
    runSeq(lines, kind, btn);
  }

  /* Play lines one after another, highlighting [data-line="<prefix><n>"]. A second press stops. */
  function runSeq(lines, prefix, btn) {
    if (cancelSeq) { stopSeq(); btn.textContent = btn.getAttribute('data-label') || 'Play all'; return; }
    btn.setAttribute('data-label', btn.textContent);
    btn.textContent = 'Stop';
    cancelSeq = SP.speakSeq(lines, function (i) {
      U.$$('[data-line].on', root).forEach(function (x) { x.classList.remove('on'); });
      if (i < 0) { cancelSeq = null; btn.textContent = btn.getAttribute('data-label') || 'Play all'; return; }
      var ln = U.$('[data-line="' + prefix + i + '"]', root);
      if (ln) ln.classList.add('on');
    });
  }

  function toggleRecord(btn, key) {
    if (recorder && recorder.key === key) {
      stopRecording().then(function (res) {
        btn.textContent = 'Record again';
        if (!res || !res.blob) return;
        var out = U.$('[data-recout="' + key + '"]', root);
        if (out) out.innerHTML = '<audio controls src="' + URL.createObjectURL(res.blob) + '"></audio>';
        var r = rec(); if (key !== 'talk') { r.shadow = (r.shadow || 0) + 1; S.save(); refreshHead(); }
      });
      return;
    }
    stopRecording().then(function () {
      SP.stop();
      return SP.record().then(function (handle) {
        recorder = { handle: handle, key: key };
        U.$$('[data-rec]', root).forEach(function (b) { if (b !== btn && b.textContent === 'Stop') b.textContent = 'Record'; });
        btn.textContent = 'Stop';
        setTimeout(function () { if (recorder && recorder.key === key) toggleRecord(btn, key); }, key === 'talk' ? 300000 : 30000);
      });
    }).catch(function () { U.toast('Recording needs microphone access. Allow it in the address bar and try again.'); });
  }

  function scoreLine(k, btn) {
    var s = sentences(DY.plan().shadow)[k];
    if (!s) return;
    SP.stop();
    btn.disabled = true; btn.textContent = 'Listening…';
    SP.recognize().then(function (heard) {
      btn.disabled = false; btn.textContent = 'Say it for a score';
      var out = U.$('[data-recout="' + k + '"]', root);
      if (!out) return;
      if (!heard) { out.innerHTML = '<p class="small bad-line">Nothing heard. Speak a little louder and try again.</p>'; return; }
      var c = SP.compare(s.hz, heard);
      out.innerHTML = '<p class="heard">' + c.chars.map(function (ch, i) { return '<span class="' + (c.ok[i] ? 'hit' : 'miss') + '" lang="zh-CN">' + U.esc(ch) + '</span>'; }).join('') +
        ' <b>' + c.score + '%</b></p><p class="small muted">Heard: <span lang="zh-CN">' + U.esc(heard) + '</span>. Red characters were not recognised: replay the model and focus on them.</p>';
    }).catch(function () { btn.disabled = false; btn.textContent = 'Say it for a score'; U.toast('Speech recognition needs microphone access, in Chrome or Edge.'); });
  }

  /* ---------- Events ---------- */
  function onClick(e) {
    var t = e.target, a;
    if (t.closest('[data-keep]')) { keepClick(t); return; } // play buttons inside it are handled by XE.speech
    if ((a = t.closest('[data-open]'))) { var id = a.getAttribute('data-open'); open = open === id ? null : id; st = {}; paintSession(open); return; }
    if ((a = t.closest('[data-jump]'))) { open = a.getAttribute('data-jump'); st = {}; paintSession(open); return; }
    if ((a = t.closest('[data-check]'))) {
      var cid = a.getAttribute('data-check');
      if (isDone(cid)) { L.toggleTask(cid, false); paintSession(); var again = U.$('[data-check="' + cid + '"]', root); if (again) again.focus(); }
      else finishStep(cid);
      return;
    }
    if ((a = t.closest('[data-finish]'))) { finishStep(a.getAttribute('data-finish')); return; }
    if ((a = t.closest('[data-seq]'))) { playSeq(a.getAttribute('data-seq'), a); return; }
    if ((a = t.closest('[data-show]'))) { st['show:' + a.getAttribute('data-show')] = true; paintBody(); return; }
    if ((a = t.closest('[data-showpy]'))) { st['py:' + a.getAttribute('data-showpy')] = true; paintBody(); return; }
    if ((a = t.closest('[data-toggle]'))) { var k = a.getAttribute('data-toggle'); st[k] = a.getAttribute('aria-pressed') !== 'true'; paintBody(); return; }

    // Review
    if (t.closest('[data-review-start]')) {
      var box = U.$('[data-reviewer]', root) || U.$('[data-body="review"]', root);
      st.reviewSum = null;
      live.push(XE.reviewer.mount(box, {
        quitLabel: 'Pause',
        onFinish: function (sum) { st.reviewSum = sum; finishStep('review'); },
        onQuit: function (sum) { st.reviewSum = sum; paintBody(); refreshHead(); }
      }));
      return;
    }
    // Sounds
    if ((a = t.closest('[data-reset-done]'))) { S.state.reset[a.getAttribute('data-reset-done')] = U.today(); S.save(); finishStep('sounds'); return; }
    // Characters
    if ((a = t.closest('[data-char]'))) { st.char = a.getAttribute('data-char'); paintBody(); return; }
    if (t.closest('[data-char-learn]')) {
      L.learnChar(st.char);
      var q = DY.plan().chars;
      if (q.every(L.isLearned)) L.markTask('chars');
      var rest = q.filter(function (c) { return !L.isLearned(c); });
      st.char = rest[0] || st.char;
      paintBody(); refreshHead();
      return;
    }
    // Words
    if ((a = t.closest('[data-knowword]'))) { DY.markKnown([a.getAttribute('data-knowword')]); DY.rebuild(); U.toast('Marked as known. Another word takes its place.'); paintBody(); return; }
    if (t.closest('[data-starter]')) { st.starter = true; paintBody(); return; }
    if (t.closest('[data-starter-cancel]')) { st.starter = false; paintBody(); return; }
    if (t.closest('[data-words-add]')) {
      var plan = DY.plan(), n = 0;
      plan.words.forEach(function (hz) { if (!XE.srs.has('w', hz)) { var w = L.word(hz); if (w) { L.addWord(w); n++; } } });
      S.save();
      if (n) U.toast('Added ' + U.plural(n, 'word') + ' to your reviews.');
      startQuiz(); paintBody(); refreshHead();
      return;
    }
    if ((a = t.closest('[data-opt]')) && st.quiz && !st.quiz.answered) {
      answerQuiz(st.quiz, Number(a.getAttribute('data-opt')));
      paintBody();
      var nb = U.$('[data-quiz-next]', root); if (nb) nb.focus();
      return;
    }
    if (t.closest('[data-quiz-next]')) { st.quiz.i++; quizSetup(st.quiz); paintBody(); var o = U.$('[data-opt]', root) || U.$('[data-finish="words"]', root); if (o) o.focus(); return; }
    if (t.closest('[data-quiz-again]')) { startQuiz(); paintBody(); return; }
    // Shadowing and speaking
    if ((a = t.closest('[data-rec]'))) { toggleRecord(a, a.getAttribute('data-rec')); return; }
    if ((a = t.closest('[data-score]'))) { scoreLine(Number(a.getAttribute('data-score')), a); return; }
    // Scene
    if ((a = t.closest('[data-me]'))) { st.play.me = a.getAttribute('data-me'); st.play.i = -1; st.play.shown = {}; SP.stop(); paintBody(); return; }
    if ((a = t.closest('[data-rp]'))) { rolePlay(a.getAttribute('data-rp')); return; }
    // Writing
    if (t.closest('[data-journal-save]')) {
      var ta = U.$('[data-draft]', root), txt = ta ? ta.value.trim() : '';
      if (!txt) { U.toast('Write a sentence first.'); return; }
      S.state.journal.unshift({ id: U.uid(), date: U.today(), prompt: 'Using: ' + writeTargets().join(' '), text: txt, fixed: '', learned: '', updatedAt: new Date().toISOString() });
      rec().draft = '';
      S.save();
      U.toast('Saved to your journal. Get it corrected on the Writing page.');
      finishStep('write');
      return;
    }
    if (t.closest('[data-gc-check]')) {
      st.gc = true; paintGc();
      var cb = U.$('[data-gc-check]', root); if (cb) cb.setAttribute('aria-pressed', 'true');
      var gcBox = U.$('[data-gc]', root); if (gcBox) gcBox.scrollIntoView({ block: 'nearest', behavior: U.reducedMotion() ? 'auto' : 'smooth' });
      return;
    }
    if (t.closest('[data-gc-use]')) {
      var dta = U.$('[data-draft]', root);
      if (!dta) return;
      var better = XE.grammar.check(dta.value).fixed;
      dta.value = better; S.day().draft = better; S.save();
      markTargets(better); paintGc();
      U.toast('Your text now uses the suggested version. Read it aloud once, then save it.');
      return;
    }
    if (t.closest('[data-say-draft]')) { var d = U.$('[data-draft]', root); if (d && d.value.trim()) SP.speak(d.value.trim()); else U.toast('Write something first.'); return; }
    // Log
    if ((a = t.closest('[data-unextra]'))) { L.removeExtra(U.today(), a.getAttribute('data-unextra')); U.$('[data-extra-list]', root).innerHTML = extraListHtml(); refreshHead(); }
  }

  function rolePlay(act) {
    var t = scene(), p = st.play;
    if (!t || !p) return;
    function speakCur() { var l = t.lines[p.i]; if (l && (l[3] !== p.me || p.shown[p.i])) SP.speak(l[0], { py: l[1] }); }
    if (act === 'start') { SP.stop(); p.i = 0; p.shown = {}; paintBody(); speakCur(); }
    if (act === 'reveal') { p.shown[p.i] = true; paintBody(); speakCur(); }
    if (act === 'again') speakCur();
    if (act === 'next') {
      SP.stop(); p.i++;
      if (p.i >= t.lines.length) {
        var r = S.state.reading[t.id] || (S.state.reading[t.id] = { count: 0, last: null });
        r.count++; r.last = U.today(); S.save();
        L.markTask('scene'); refreshHead();
      }
      paintBody(); speakCur();
    }
    if (act === 'swap') { var who = speakers(t); p.me = who[(who.indexOf(p.me) + 1) % who.length]; p.i = 0; p.shown = {}; paintBody(); speakCur(); }
    var now = U.$('.rp-line.now', root); if (now) now.scrollIntoView({ block: 'nearest', behavior: U.reducedMotion() ? 'auto' : 'smooth' });
    var btn = U.$('[data-rp-next] .btn.primary', root); if (btn) btn.focus({ preventScroll: true });
  }

  function render(main) {
    root = main; st = {}; ks = null;
    DY.plan();
    open = firstOpen();
    var stage = L.stage();
    var sub = U.esc(U.fmtDate(U.today())) + '. Day ' + L.dayNumber() + ', Stage ' + stage.id + ': ' + U.esc(stage.en) + '. Work through the steps in order; each one opens here.';
    main.innerHTML = U.pageHead('今天', 'Today', sub) + bannerHtml() +
      '<div data-head></div><ol class="session" data-session></ol><div data-done></div>' + bonusHtml() +
      '<div data-goal></div>' + logHtml();
    paintSession();

    main.addEventListener('click', onClick);
    main.addEventListener('change', function (e) {
      var b = e.target.getAttribute('data-bonus');
      if (b) { L.toggleTask(b, e.target.checked); refreshHead(); return; }
      if (e.target.hasAttribute('data-manual')) {
        var v = e.target.value.trim();
        S.day().manual = v === '' ? null : Math.max(0, Math.min(900, Number(v) || 0));
        S.day().goal = L.goal(); S.save(); refreshHead();
      }
    });
    var saveNote = U.debounce(function (v) { S.day().note = v; S.save(); }, 500);
    var saveDraft = U.debounce(function (v) { S.day().draft = v; S.save(); }, 500);
    var recheck = U.debounce(function () { if (st.gc && open === 'write') paintGc(); }, 400);
    main.addEventListener('input', function (e) {
      if (e.target.hasAttribute('data-note')) saveNote(e.target.value);
      if (e.target.hasAttribute('data-draft')) {
        var v = e.target.value; saveDraft(v);
        markTargets(v);
        recheck(); // once you have checked, the feedback follows your edits
      }
    });
    main.addEventListener('submit', function (e) {
      if (e.target.hasAttribute('data-starter-form')) {
        e.preventDefault();
        var list = new FormData(e.target).getAll('w').map(String);
        DY.markKnown(list); DY.rebuild(); st.starter = false;
        U.toast(list.length ? 'Marked ' + U.plural(list.length, 'word') + ' as known.' : 'Nothing marked.');
        paintBody(); refreshHead();
        return;
      }
      if (!e.target.hasAttribute('data-extra')) return;
      e.preventDefault();
      var fd = new FormData(e.target), min = Math.round(Number(fd.get('min')) || 0);
      if (min < 1 || min > 600) { U.toast('Enter minutes between 1 and 600.'); return; }
      var skill = String(fd.get('skill'));
      L.addExtra(U.today(), skill, min, String(fd.get('note') || '').trim());
      e.target.reset(); U.$('select', e.target).value = skill;
      U.$('[data-extra-list]', root).innerHTML = extraListHtml();
      refreshHead();
      U.toast('Logged ' + min + ' min of ' + D.skills[skill].en.toLowerCase() + '.');
    });
  }

  XE.pages.today = { title: 'Today', render: render, leave: function () { cleanup(); } };
})(window.XE);
