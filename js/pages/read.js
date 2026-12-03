/* 阅读 Reading: graded texts with tap-to-look-up, read-aloud, and the reading ladder. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data, SP = XE.speech, R = XE.srs;
  var root = null, text = null, dict = null, pop = null, cancelSeq = null;
  var view = { py: true, en: false };

  var LADDER = [
    { st: '1', what: 'The graded texts on this page, then Du Chinese beginner stories.', how: 'Read each text three times: once with pinyin, once without, once aloud with the audio.' },
    { st: '2', what: 'Du Chinese intermediate, Mandarin Companion level 1, Chinese Breeze 300 to 500 words.', how: 'Extensive reading: 98% known words, keep moving, look up only what blocks the story.' },
    { st: '3', what: 'Mandarin Companion level 2, Chinese Breeze 750 to 1100, Slow Chinese transcripts.', how: 'One graded book a month. Mine one sentence a day into your words.' },
    { st: '4', what: 'First native books: children\'s and young-adult novels, comics, web articles. Read with Pleco\'s reader.', how: 'Read things you would read in English. A chapter a day beats an hour once a week.' },
    { st: '5', what: 'Novels, news, essays, and anything you care about.', how: 'Reading becomes a source of vocabulary, not a task. Add notes in Chinese.' }
  ];

  /* ---------- Dictionary for segmentation ---------- */
  function buildDict(t) {
    var d = {};
    L.allWords().forEach(function (w) { d[w.hz] = { hz: w.hz, py: w.py, en: w.en, src: w.topic === 'custom' ? 'mine' : 'core' }; });
    if (t) (t.gloss || []).forEach(function (g) { if (!d[g[0]]) d[g[0]] = { hz: g[0], py: g[1], en: g[2], src: 'gloss' }; });
    return d;
  }

  /* Greedy longest match, up to 4 characters. Non-Han runs pass through. */
  function segment(s) {
    var chars = Array.from(s), out = [], i = 0;
    while (i < chars.length) {
      if (!U.isHan(chars[i])) { var j = i; while (j < chars.length && !U.isHan(chars[j])) j++; out.push({ t: chars.slice(i, j).join(''), han: false }); i = j; continue; }
      var hit = null;
      for (var n = Math.min(4, chars.length - i); n >= 1; n--) {
        var sub = chars.slice(i, i + n).join('');
        if (dict[sub]) { hit = sub; break; }
      }
      if (!hit) hit = chars[i];
      out.push({ t: hit, han: true });
      i += Array.from(hit).length;
    }
    return out;
  }

  function lineHtml(ln, idx, dialogue) {
    var syl = XE.store.state.profile.toneColors !== false ? U.splitPinyin(ln[1], U.latinWords(ln[0])) : null;
    if (syl && syl.length !== U.hanCount(ln[0])) syl = null;
    var k = 0;
    var zh = segment(ln[0]).map(function (tok) {
      if (!tok.han) return U.esc(tok.t);
      var inner = Array.from(tok.t).map(function (c) { return syl ? '<span class="t' + U.toneOf(syl[k++]) + '">' + U.esc(c) + '</span>' : U.esc(c); }).join('');
      return '<span class="w" role="button" tabindex="0" data-w="' + U.esc(tok.t) + '" data-line="' + idx + '">' + inner + '</span>';
    }).join('');
    return '<div class="line' + (dialogue ? ' dialogue' : '') + '" data-l="' + idx + '">' +
      (dialogue ? '<span class="who" lang="zh-CN">' + U.esc(ln[3] || '') + '</span>' : '') +
      '<div class="body"><span class="zh" lang="zh-CN">' + zh + '</span> ' + U.speakBtn(ln[0], 'Play this line', null, ln[1]) +
      '<span class="py">' + U.esc(ln[1]) + '</span><span class="en">' + U.esc(ln[2]) + '</span></div></div>';
  }

  /* ---------- Popover ---------- */
  function closePop() {
    if (pop) { pop.remove(); pop = null; }
    U.$$('.w.sel', root).forEach(function (w) { w.classList.remove('sel'); });
  }

  function popHtml(hz, lineIdx) {
    var e = dict[hz];
    var info = !e && Array.from(hz).length === 1 ? L.charInfo[hz] : null;
    var py = e ? e.py : info ? info.py : '';
    var en = e ? e.en : info ? (info.en || (info.words.length ? 'as in ' + info.words.slice(0, 3).join('、') : '')) : '';
    var inDeck = R.has('w', hz);
    var html = '<div>' + U.hz(hz, py) + ' ' + U.speakBtn(hz, null, null, py) + '</div>' +
      (py ? U.py(py) : '') + '<span class="en">' + (en ? U.esc(en) : 'Not in the built-in lists.') + '</span><div class="row">';
    if (e || py) html += inDeck ? '<span class="in-deck">In review</span>' : '<button class="btn sm primary" type="button" data-addw="' + U.esc(hz) + '" data-line="' + lineIdx + '">Add to review</button>';
    if (Array.from(hz).length === 1) html += '<a class="btn sm quiet" href="#/hanzi/' + encodeURIComponent(hz) + '">Write it</a>';
    else html += Array.from(hz).map(function (c) { return '<a class="btn sm quiet" lang="zh-CN" href="#/hanzi/' + encodeURIComponent(c) + '" title="Practise ' + U.esc(c) + '">' + U.esc(c) + '</a>'; }).join('');
    if (!e) html += '<a class="btn sm quiet" href="https://www.mdbg.net/chinese/dictionary?wdqb=' + encodeURIComponent(hz) + '" target="_blank" rel="noopener noreferrer">MDBG</a>';
    return html + '</div>';
  }

  function openPop(el) {
    closePop();
    el.classList.add('sel');
    pop = document.createElement('div');
    pop.className = 'pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Word details');
    pop.innerHTML = popHtml(el.getAttribute('data-w'), el.getAttribute('data-line'));
    document.body.appendChild(pop);
    var r = el.getBoundingClientRect();
    var w = pop.offsetWidth;
    pop.style.left = Math.max(8, Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - w - 8)) + 'px';
    pop.style.top = (r.bottom + window.scrollY + 8) + 'px';
    pop.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-addw]');
      if (b) {
        var hz = b.getAttribute('data-addw');
        addFromText(hz, Number(b.getAttribute('data-line')));
        b.outerHTML = '<span class="in-deck">In review</span>';
      }
      if (ev.target.closest('a[href^="#/"]')) closePop();
    });
  }

  /* Adding a word met in a text saves the sentence with it (sentence mining). */
  function addFromText(hz, lineIdx) {
    var e = dict[hz];
    var info = L.charInfo[hz];
    var py = e ? e.py : info ? info.py : '';
    var en = e ? e.en : info ? (info.en || '') : '';
    var core = L.word(hz);
    if (core) L.addWord(core);
    else {
      var now = new Date().toISOString();
      var note = text && text.lines[lineIdx] ? text.lines[lineIdx][0] : '';
      var ex = S.state.custom.filter(function (w) { return w.hz === hz; })[0];
      if (ex) { ex.deleted = false; ex.updatedAt = now; }
      else S.state.custom.push({ hz: hz, py: py, en: en, note: note, added: U.today(), updatedAt: now });
      R.add('w', hz, py, en);
      var rec = S.day(); rec.words = (rec.words || 0) + 1;
      L.buildCharInfo();
      dict[hz] = dict[hz] || { hz: hz, py: py, en: en, src: 'mine' };
    }
    S.save();
    U.toast('Added ' + hz + ' to review' + (core ? '.' : ', with its sentence.'));
  }

  /* ---------- Views ---------- */
  function listView(main) {
    var groups = {};
    D.readings.forEach(function (t) { (groups[t.stage] = groups[t.stage] || []).push(t); });
    var known = XE.daily.known();
    main.innerHTML = U.pageHead('阅读', 'Reading', 'Graded texts written for this course, and a ladder of what to read next. Start with the ones where you know the most words.') +
      '<div class="cols" style="align-items:start"><div>' +
      Object.keys(groups).map(function (st) {
        return '<section class="section" style="margin-top:0;margin-bottom:28px"><h2 class="h">Stage ' + st + ' texts</h2><ul class="text-list">' + groups[st].map(function (t) {
          var r = S.state.reading[t.id];
          var chars = t.lines.reduce(function (a, l) { return a + U.hanCount(l[0]); }, 0);
          var pct = XE.daily.textKnown(t, known).pct;
          chars += ' characters, ' + pct + '% words you know';
          return '<li><a class="tt" href="#/read/' + t.id + '"><span class="zh" lang="zh-CN">' + U.esc(t.zh) + '</span>' + U.esc(t.en) + (t.kind ? ' <span class="area ' + t.kind + '">' + (t.kind === 'work' ? 'Work' : 'Life') + '</span>' : '') + '</a>' +
            '<span class="read-mark row small muted">' + (r ? U.seal('读', t.id) + ' Read ' + U.plural(r.count, 'time') + '. ' : '') + chars + '</span></li>';
        }).join('') + '</ul></section>';
      }).join('') +
      '<p class="small muted">Tap any word in a text to see it, hear it, and add it to review with its sentence. These are short on purpose: read each one several times.</p></div>' +
      '<section aria-labelledby="h-ladder"><h2 class="h" id="h-ladder">The reading ladder</h2>' +
      '<p class="muted measure">Reading speed comes from volume of easy text, not from struggling through hard text. Move up a rung when the current one feels comfortable.</p>' +
      '<ol class="ruled" style="list-style:none">' + LADDER.map(function (x) {
        return '<li><b>Stage ' + x.st + '.</b> ' + U.esc(x.what) + '<br><span class="small muted">' + U.esc(x.how) + '</span></li>';
      }).join('') + '</ol><p style="margin-top:14px"><a class="btn sm quiet" href="#/resources">Readers and apps in Resources</a></p></section></div>';
  }

  function readerView(main) {
    var t = text, r = S.state.reading[t.id];
    var idx = D.readings.indexOf(t), next = D.readings[idx + 1];
    main.innerHTML = '<p class="small"><a href="#/read">All texts</a></p>' +
      '<header class="ph" style="margin-bottom:12px"><div class="ph-text"><h1><span class="zh" lang="zh-CN" style="font-weight:400;margin-right:12px">' + U.esc(t.zh) + '</span>' + U.esc(t.en) + '</h1>' +
      '<p class="ph-sub">Stage ' + t.stage + (r ? '. Read ' + U.plural(r.count, 'time') + ', last on ' + U.esc(U.fmtShort(r.last)) : '') + '</p></div></header>' +
      '<div class="reader' + (view.py ? '' : ' hide-py') + (view.en ? '' : ' hide-en') + '">' +
      '<div class="reader-tools">' +
        '<button class="btn sm" type="button" data-act="play">Play all</button>' +
        '<label class="check-row small"><input type="checkbox" data-view="py"' + (view.py ? ' checked' : '') + '> Pinyin</label>' +
        '<label class="check-row small"><input type="checkbox" data-view="en"' + (view.en ? ' checked' : '') + '> English</label>' +
        (t.kind && t.dialogue ? '<a class="btn sm" href="#/work/play/' + encodeURIComponent(t.id) + '" style="margin-left:auto">Role-play</a>' : '') +
        '<button class="btn sm primary" type="button" data-act="done"' + (t.kind && t.dialogue ? '' : ' style="margin-left:auto"') + '>Mark as read</button>' +
      '</div>' +
      t.lines.map(function (ln, i) { return lineHtml(ln, i, t.dialogue); }).join('') +
      '</div>' +
      '<section class="section"><h2 class="h">New words in this text</h2><ul class="gloss">' + (t.gloss || []).map(function (g) {
        return '<li>' + U.hz(g[0], g[1]) + U.py(g[1]) + '<span class="en">' + U.esc(g[2]) + '</span>' + U.speakBtn(g[0], null, null, g[1]) + '</li>';
      }).join('') + '</ul></section>' +
      '<section class="section"><h2 class="h">Three passes</h2><ol class="steps measure">' +
        '<li><span>Read with pinyin on. Tap words you do not know.</span></li>' +
        '<li><span>Turn pinyin off and read again while the audio plays.</span></li>' +
        '<li><span>Read it aloud yourself, then retell it in three sentences on the <a href="#/write">Writing</a> page or out loud.</span></li>' +
      '</ol>' + (next ? '<p style="margin-top:18px"><a class="btn quiet" href="#/read/' + next.id + '">Next text: <span lang="zh-CN" class="zh">' + U.esc(next.zh) + '</span></a></p>' : '') + '</section>';
  }

  function stopPlay() {
    if (cancelSeq) { var c = cancelSeq; cancelSeq = null; c(); }
  }

  function render(main, params) {
    root = main;
    text = params[0] ? D.readings.filter(function (t) { return t.id === params[0]; })[0] : null;
    if (!text) { listView(main); return; }
    dict = buildDict(text);
    readerView(main);

    main.addEventListener('click', function (e) {
      var w = e.target.closest('.w');
      if (w) { if (w.classList.contains('sel') && pop) closePop(); else openPop(w); return; }
      var a = e.target.closest('[data-act]');
      if (!a) return;
      var act = a.getAttribute('data-act');
      if (act === 'play') {
        if (cancelSeq) { stopPlay(); return; }
        a.textContent = 'Stop';
        cancelSeq = SP.speakSeq(text.lines.map(function (l) { return { text: l[0], py: l[1] }; }), function (i) {
          U.$$('.line.on', root).forEach(function (x) { x.classList.remove('on'); });
          if (i < 0) { cancelSeq = null; var b = U.$('[data-act="play"]', root); if (b) b.textContent = 'Play all'; return; }
          var ln = U.$('[data-l="' + i + '"]', root);
          if (ln) { ln.classList.add('on'); ln.scrollIntoView({ block: 'center', behavior: U.reducedMotion() ? 'auto' : 'smooth' }); }
        });
      }
      if (act === 'done') {
        var r = S.state.reading[text.id] || (S.state.reading[text.id] = { count: 0, last: null });
        r.count++; r.last = U.today();
        var rec = S.day(); rec.reads = (rec.reads || 0) + 1;
        S.save();
        L.markTask('read');
        U.toast('Marked as read (' + U.plural(r.count, 'time') + ').');
        var sub = U.$('.ph-sub', root); if (sub) sub.textContent = 'Stage ' + text.stage + '. Read ' + U.plural(r.count, 'time') + ', last on ' + U.fmtShort(r.last);
      }
    });
    main.addEventListener('keydown', function (e) {
      var w = e.target.closest && e.target.closest('.w');
      if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPop(w); var f = pop && pop.querySelector('button, a'); if (f) f.focus(); }
    });
    main.addEventListener('change', function (e) {
      var v = e.target.getAttribute('data-view');
      if (!v) return;
      view[v] = e.target.checked;
      U.$('.reader', root).classList.toggle('hide-' + v, !e.target.checked);
    });
    document.addEventListener('click', outside, true);
    document.addEventListener('keydown', escKey);
  }

  function outside(e) {
    if (!pop) return;
    if (pop.contains(e.target) || (e.target.closest && e.target.closest('.w'))) return;
    closePop();
  }
  function escKey(e) {
    if (e.key === 'Escape' && pop) {
      var sel = U.$('.w.sel', root);
      closePop();
      if (sel) sel.focus();
    }
  }

  function leave() {
    stopPlay(); closePop();
    document.removeEventListener('click', outside, true);
    document.removeEventListener('keydown', escKey);
  }

  XE.pages.read = { title: 'Reading', render: render, leave: leave };
})(window.XE);
