/* 复习 Review: spaced repetition sessions. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, R = XE.srs;
  var root = null, sess = null, keyHandler = null, pad = null;
  var KIND = { w: 'Word: read it aloud', p: 'Production: say it in Chinese', c: 'Character: write it from memory' };
  var GRADES = [[1, 'Again', 'again'], [2, 'Hard', ''], [3, 'Good', ''], [4, 'Easy', '']];

  function blanked(c, words) {
    return words.slice(0, 4).map(function (w) { return w.split(c).join('＿'); }).join('　');
  }

  /* ---------- Overview ---------- */
  function overview() {
    sess = null;
    var c = R.counts(), p = S.state.profile, t = U.today();
    var forecast = [];
    for (var i = 1; i <= 7; i++) {
      var k = U.addDays(t, i);
      forecast.push([k, R.active().filter(function (x) { return x.state !== 'new' && x.due === k; }).length]);
    }
    var total = c.due + c.newToday;
    root.innerHTML = U.pageHead('复习', 'Review', 'Each card comes back just before you would forget it. Answer from memory, out loud, before you reveal.') +
      '<ul class="facts" style="margin-bottom:26px">' +
        '<li><b>' + c.due + '</b><span>due now</span></li>' +
        '<li><b>' + c.newToday + '</b><span>new for today</span></li>' +
        '<li><b>' + c.total + '</b><span>cards in your deck</span></li>' +
        '<li><b>' + c.mature + '</b><span>known well (3 weeks or more)</span></li>' +
      '</ul>' +
      (total ? '<div class="row"><button class="btn primary" type="button" data-start>Start review: ' + U.plural(total, 'card') + '</button><span class="muted small">Keys: Space to reveal, 1 to 4 to grade.</span></div>'
        : '<div class="banner info"><p>' + (c.total ? 'All done for now. New cards unlock tomorrow, or raise the daily limit below.' : 'Your deck is empty. Add today\'s words or learn some characters first.') + '</p>' +
          '<div class="row"><a class="btn sm" href="#/vocab">Add words</a><a class="btn sm quiet" href="#/hanzi/today">Learn characters</a></div></div>') +

      '<section class="section" aria-labelledby="h-next"><h2 class="h" id="h-next">Next 7 days</h2><ul class="facts">' +
        forecast.map(function (f) { return '<li><b>' + f[1] + '</b><span>' + U.esc(U.fmtDate(f[0], { weekday: 'short', day: 'numeric' })) + '</span></li>'; }).join('') +
      '</ul></section>' +

      '<section class="section" aria-labelledby="h-opts"><h2 class="h" id="h-opts">Options</h2><div class="stack" style="max-width:760px">' +
        '<label class="field" style="max-width:260px">New cards a day<input type="number" min="0" max="80" value="' + p.newCardsPerDay + '" data-opt="newCardsPerDay"></label>' +
        '<label class="check-row"><input type="checkbox" data-opt="autoplay"' + (p.autoplay ? ' checked' : '') + '> Play the audio when a card is revealed</label>' +
        '<label class="check-row"><input type="checkbox" data-opt="production"' + (p.production ? ' checked' : '') + '> Production cards: once you recognise a word for a week, also ask me to say it from the English. Recommended from Stage 1.</label>' +
        (p.production ? '<div><button class="btn sm" type="button" data-prod>Create production cards for words I already know</button></div>' : '') +
      '</div></section>' +

      '<section class="section"><details><summary class="h" style="cursor:pointer;font-weight:600">Browse your deck (' + c.total + ')</summary>' +
        '<div class="toolbar" style="margin-top:14px"><input type="search" placeholder="Search hanzi, pinyin or meaning" data-q aria-label="Search cards"></div>' +
        '<div data-deck></div></details></section>';
    deckList('');
  }

  function deckList(q) {
    var box = U.$('[data-deck]', root);
    if (!box) return;
    q = U.stripTones(q.trim().toLowerCase());
    var all = R.active().filter(function (c) {
      if (!q) return true;
      return c.hz.indexOf(q) >= 0 || U.stripTones(c.py).replace(/\s/g, '').indexOf(q.replace(/\s/g, '')) >= 0 || (c.en || '').toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return a.added < b.added ? 1 : -1; });
    var shown = all.slice(0, 200);
    box.innerHTML = '<table class="tbl"><thead><tr><th>Card</th><th>Type</th><th>Next</th><th></th></tr></thead><tbody>' +
      shown.map(function (c) {
        return '<tr><td>' + U.hz(c.hz, c.py) + ' <span class="py">' + U.esc(c.py) + '</span> <span class="muted">' + U.esc(c.en) + '</span></td>' +
          '<td class="small muted">' + ({ w: 'word', p: 'production', c: 'character' }[c.kind]) + '</td>' +
          '<td class="small nowrap">' + (c.state === 'new' ? 'new' : U.esc(U.fmtShort(c.due))) + '</td>' +
          '<td><button class="btn sm quiet" type="button" data-remove="' + U.esc(c.id) + '">Remove</button></td></tr>';
      }).join('') + '</tbody></table>' +
      (all.length > shown.length ? '<p class="small muted">Showing 200 of ' + all.length + '. Search to narrow down.</p>' : '');
  }

  /* ---------- Session ---------- */
  function start() {
    var q = R.queue();
    if (!q.length) return overview();
    sess = { queue: q, shown: false, done: 0, started: Date.now(), total: q.length, again: 0 };
    showCard();
  }

  function current() { return S.state.cards[sess.queue[0]]; }

  function showCard() {
    pad = null;
    var c = current();
    if (!c) return finish();
    sess.shown = false;
    var front;
    if (c.kind === 'w') front = '<span class="zh rv-front" lang="zh-CN">' + U.esc(c.hz) + '</span>';
    else if (c.kind === 'p') front = '<span class="rv-front en">' + U.esc(c.en) + '</span>';
    else {
      var info = L.charInfo[c.hz] || {};
      front = '<span class="py" style="font-size:var(--s3)">' + U.esc(c.py) + '</span><span class="rv-extra" style="font-size:var(--s1)">' + U.esc(c.en) + '</span>' +
        (info.words && info.words.length ? '<span class="zh" lang="zh-CN" style="font-size:1.6rem;color:var(--ink-2)">' + U.esc(blanked(c.hz, info.words)) + '</span>' : '') +
        '<div class="rv-mini-pad mzg" data-pad hidden></div>' +
        '<button class="btn sm quiet" type="button" data-write>Write it on the pad</button>';
    }
    root.innerHTML = '<div class="review-stage">' +
      '<div class="rv-top"><span>' + (sess.queue.length) + ' left</span><span>' + sess.done + ' done</span><a href="#/review" data-quit>End session</a></div>' +
      '<div class="rv-card" aria-live="polite"><span class="rv-kind">' + KIND[c.kind] + (c.state === 'new' ? ', new card' : '') + '</span>' + front + '<div data-ans></div></div>' +
      '<div data-actions><button class="btn primary" type="button" data-reveal style="margin-top:18px;min-width:220px">Reveal <span class="kbd">Space</span></button></div>' +
    '</div>';
    var rb = U.$('[data-reveal]', root); if (rb) rb.focus();
  }

  function reveal() {
    if (!sess || sess.shown) return;
    sess.shown = true;
    var c = current();
    var ans = U.$('[data-ans]', root);
    var info = L.charInfo[c.hz] || {};
    var html = '<div class="rv-ans">';
    if (c.kind !== 'w') html += U.hz(c.hz, c.py);
    html += U.py(c.py) + (c.kind !== 'p' ? '<span class="en">' + U.esc(c.en) + '</span>' : '') + '</div>' +
      '<div class="row" style="justify-content:center">' + U.speakBtn(c.hz) + (c.kind !== 'p' ? '' : '') + '<a class="small" href="#/hanzi/' + encodeURIComponent(Array.from(c.hz)[0]) + '">Strokes</a></div>';
    if (c.kind === 'c' && info.words && info.words.length) html += '<p class="rv-extra zh" lang="zh-CN">' + U.esc(info.words.slice(0, 5).join('　')) + '</p>';
    ans.innerHTML = html;
    if (c.kind === 'w') { var f = U.$('.rv-front', root); if (f) f.outerHTML = U.hz(c.hz, c.py, 'rv-front'); }
    if (c.kind === 'c') {
      if (pad) { try { pad.cancelQuiz(); pad.showCharacter(); pad.showOutline(); } catch (e) {} }
      else drawPad(c.hz, 'animate');
      var wb = U.$('[data-write]', root); if (wb) wb.remove();
    }
    if (S.state.profile.autoplay) XE.speech.speak(c.hz, { py: c.py });

    U.$('[data-actions]', root).innerHTML = '<div class="grades">' + GRADES.map(function (g) {
      var ivl = R.schedule(c, g[0]).ivl;
      return '<button class="btn ' + g[2] + '" type="button" data-grade="' + g[0] + '">' + g[1] + ' <small>' + R.label(ivl) + ' <span class="kbd">' + g[0] + '</span></small></button>';
    }).join('') + '</div>';
    U.$('[data-grade="3"]', root).focus();
  }

  function drawPad(ch, mode) {
    var box = U.$('[data-pad]', root);
    if (!box || !window.HanziWriter) return;
    box.hidden = false;
    pad = HanziWriter.create(box, ch, {
      width: 160, height: 160, padding: 10, showCharacter: false, showOutline: mode === 'animate',
      strokeColor: U.cssVar('--ink'), outlineColor: U.cssVar('--line'), drawingColor: U.cssVar('--ink'), highlightColor: U.cssVar('--jade'),
      drawingWidth: 7, strokeAnimationSpeed: 1.3, delayBetweenStrokes: 120
    });
    if (mode === 'animate') pad.animateCharacter();
    else pad.quiz({ showHintAfterMisses: 3, onComplete: function (d) { U.toast(d.totalMistakes ? 'Done with ' + U.plural(d.totalMistakes, 'mistake') + '.' : 'Perfect from memory.'); } });
  }

  function grade(g) {
    if (!sess || !sess.shown) return;
    var c = current();
    var again = R.grade(c, g);
    sess.done++;
    sess.queue.shift();
    if (again) { sess.again++; sess.queue.splice(Math.min(sess.queue.length, 3), 0, c.id); }
    showCard();
  }

  function finish() {
    var mins = Math.max(1, Math.round((Date.now() - sess.started) / 60000));
    L.markTask('review');
    var c = R.counts();
    root.innerHTML = '<div class="review-stage"><div class="rv-card">' + U.seal('完', 'review' + U.today()).replace('class="seal"', 'class="seal" style="--size:64px;font-size:40px"') +
      '<h2 style="margin-top:10px">Session done</h2><p>' + U.plural(sess.done, 'answer') + ' in about ' + U.plural(mins, 'minute') + '. ' +
      (sess.again ? sess.again + ' came back for another try, which is exactly how memory gets built.' : 'No misses.') + '</p>' +
      '<p class="muted">Tomorrow: ' + U.plural(R.active().filter(function (x) { return x.state !== 'new' && x.due === U.addDays(U.today(), 1); }).length, 'card') + ' due.</p>' +
      '<div class="row" style="justify-content:center"><a class="btn primary" href="#/today">Back to today</a>' + (c.due + c.newToday ? '<button class="btn" type="button" data-start>Keep going (' + (c.due + c.newToday) + ')</button>' : '') + '</div>' +
      '</div></div>';
    sess = null;
  }

  function render(main) {
    root = main;
    overview();

    main.addEventListener('click', function (e) {
      if (e.target.closest('[data-start]')) return start();
      if (e.target.closest('[data-reveal]')) return reveal();
      var g = e.target.closest('[data-grade]');
      if (g) return grade(Number(g.getAttribute('data-grade')));
      if (e.target.closest('[data-quit]')) { e.preventDefault(); return overview(); }
      if (e.target.closest('[data-write]')) { e.target.closest('[data-write]').remove(); drawPad(current().hz, 'quiz'); return; }
      if (e.target.closest('[data-prod]')) { var n = R.addProductionForKnown(); U.toast(n ? 'Added ' + U.plural(n, 'production card') + '.' : 'No words are ready yet (they need a week of successful reviews).'); return overview(); }
      var rm = e.target.closest('[data-remove]');
      if (rm) {
        R.remove(rm.getAttribute('data-remove'));
        S.save();
        U.toast('Removed from your deck.');
        deckList((U.$('[data-q]', root) || {}).value || '');
      }
    });
    main.addEventListener('change', function (e) {
      var k = e.target.getAttribute('data-opt');
      if (!k) return;
      var p = S.state.profile;
      if (k === 'newCardsPerDay') p.newCardsPerDay = Math.max(0, Math.min(80, Number(e.target.value) || 0));
      else p[k] = e.target.checked;
      S.save();
      if (k !== 'autoplay') overview();
    });
    main.addEventListener('input', U.debounce(function (e) {
      if (e.target.hasAttribute('data-q')) deckList(e.target.value);
    }, 200));

    keyHandler = function (e) {
      if (!sess) return;
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (!sess.shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); reveal(); }
      else if (sess.shown && /^[1-4]$/.test(e.key)) { e.preventDefault(); grade(Number(e.key)); }
    };
    document.addEventListener('keydown', keyHandler);
  }

  XE.pages.review = {
    title: 'Review', render: render,
    leave: function () { document.removeEventListener('keydown', keyHandler); sess = null; pad = null; }
  };
})(window.XE);
