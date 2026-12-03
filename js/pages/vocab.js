/* 词汇 Vocabulary: word lists, sentence patterns, your own words. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data, R = XE.srs;
  var root = null;
  var f = { q: '', lv: '0', topic: 'all' };
  var pstage = null;
  var TABS = [['words', 'Word lists'], ['patterns', 'Sentence patterns'], ['add', 'Add your own']];

  /* Convert tone numbers to marks: "xue2xi2" -> "xuéxí", "nv3er2" -> "nǚ'ér". */
  var MARK = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  function numToMarks(s) {
    return String(s).replace(/u:/gi, 'ü').replace(/([a-zA-ZüÜvV]+)([1-5])/g, function (_, syl, t, off, str) {
      // A syllable starting with a, o or e inside a word needs an apostrophe (xī'ān, nǚ'ér).
      var apos = off > 0 && /[1-5]/.test(str[off - 1]) && /^[aoe]/i.test(syl) ? '\'' : '';
      return apos + mark(syl, Number(t));
    });
  }
  function mark(syl, t) {
      syl = syl.replace(/v/g, 'ü').replace(/V/g, 'Ü');
      if (t === 5) return syl;
      var low = syl.toLowerCase(), idx = -1;
      if (low.indexOf('a') >= 0) idx = low.indexOf('a');
      else if (low.indexOf('e') >= 0) idx = low.indexOf('e');
      else if (low.indexOf('ou') >= 0) idx = low.indexOf('o');
      else { for (var i = low.length - 1; i >= 0; i--) if ('aeiouü'.indexOf(low[i]) >= 0) { idx = i; break; } }
      if (idx < 0) return syl;
      var ch = low[idx], marked = MARK[ch][t - 1];
      if (syl[idx] !== ch) marked = marked.toUpperCase();
      return syl.slice(0, idx) + marked + syl.slice(idx + 1);
  }

  function rowHtml(w) {
    var inDeck = R.has('w', w.hz);
    return '<li>' + U.hz(w.hz, w.py) + U.py(w.py) +
      '<span class="en">' + U.esc(w.en) + (w.lv && w.lv < 9 ? '<span class="lv" title="Level">L' + w.lv + '</span>' : '') + (w.note ? '<br><span class="small muted">' + U.esc(w.note) + '</span>' : '') + '</span>' +
      '<span class="acts">' + U.speakBtn(w.hz, null, null, w.py) +
        (inDeck ? '<span class="in-deck">In review</span>' : '<button class="btn sm quiet" type="button" data-add="' + U.esc(w.hz) + '">Add</button>') +
      '</span></li>';
  }

  function matches(w) {
    if (f.lv !== '0' && String(w.lv) !== f.lv) return false;
    if (f.topic !== 'all' && w.topic !== f.topic) return false;
    if (!f.q) return true;
    var q = f.q.toLowerCase().trim();
    var qp = U.stripTones(q).replace(/\s|'/g, '');
    return w.hz.indexOf(q) >= 0 || U.stripTones(w.py).replace(/\s|'/g, '').indexOf(qp) >= 0 || w.en.toLowerCase().indexOf(q) >= 0;
  }

  function listHtml() {
    var words = L.allWords().filter(matches);
    var groups = [];
    var topics = D.topics.concat([{ id: 'custom', en: 'Your own words', zh: '我的' }]);
    topics.forEach(function (t) {
      var ws = words.filter(function (w) { return w.topic === t.id; });
      if (ws.length) groups.push([t, ws]);
    });
    if (!groups.length) return '<p class="muted">No words match. Try fewer filters, or add it yourself under "Add your own".</p>';
    return groups.map(function (g) {
      var notIn = g[1].filter(function (w) { return !R.has('w', w.hz); }).length;
      return '<div class="topic-head"><h2>' + U.esc(g[0].en) + '<span class="zh" lang="zh-CN">' + U.esc(g[0].zh) + '</span></h2>' +
        (notIn ? '<button class="btn sm quiet" type="button" data-addall="' + g[0].id + '">Add all ' + notIn + ' to review</button>' : '<span class="in-deck">All in review</span>') + '</div>' +
        '<ul class="wl">' + g[1].map(rowHtml).join('') + '</ul>';
    }).join('');
  }

  function wordsTab(body) {
    var inDeck = D.words.filter(function (w) { return R.has('w', w.hz); }).length;
    var left = Math.max(0, S.state.profile.newWords - (S.day().words || 0));
    var next = L.nextWords(left).length;
    body.innerHTML = '<div class="banner info"><p><b>' + inDeck + '</b> of ' + D.words.length + ' core words are in your review deck. The order below is by topic; "today\'s words" follows frequency level.</p>' +
        (next ? '<button class="btn sm primary" type="button" data-today>Add today\'s ' + next + ' words</button>' : '<span class="in-deck">Today\'s new words are added</span>') + '</div>' +
      '<div class="toolbar">' +
        '<input type="search" placeholder="Search: 学, xue, study" value="' + U.esc(f.q) + '" data-f="q" aria-label="Search words">' +
        '<select data-f="lv" aria-label="Level"><option value="0">All levels</option><option value="1"' + (f.lv === '1' ? ' selected' : '') + '>Level 1</option><option value="2"' + (f.lv === '2' ? ' selected' : '') + '>Level 2</option><option value="3"' + (f.lv === '3' ? ' selected' : '') + '>Level 3</option><option value="9"' + (f.lv === '9' ? ' selected' : '') + '>Your own</option></select>' +
        '<select data-f="topic" aria-label="Topic"><option value="all">All topics</option>' + D.topics.map(function (t) { return '<option value="' + t.id + '"' + (f.topic === t.id ? ' selected' : '') + '>' + U.esc(t.en) + '</option>'; }).join('') + '<option value="custom"' + (f.topic === 'custom' ? ' selected' : '') + '>Your own words</option></select>' +
      '</div>' +
      '<p class="small muted">How to learn a new word: hear it, say it three times with exaggerated tones, then make one sentence with it out loud. Level 1 to 3 roughly match old HSK 1 to 3.</p>' +
      '<div data-list>' + listHtml() + '</div>';
  }

  function patternsTab(body) {
    var st = pstage == null ? Math.max(1, Math.min(4, S.state.profile.stage || 1)) : pstage;
    var list = D.patterns.filter(function (p) { return p.stage === st; });
    body.innerHTML = '<p class="measure muted">Grammar in Chinese is mostly word order and a few small words. Learn each pattern through its examples: listen, shadow, then make your own sentence with it.</p>' +
      '<div class="toolbar"><div class="chips">' + [1, 2, 3, 4].map(function (n) {
        return '<button class="chip" type="button" data-pst="' + n + '" aria-pressed="' + (n === st) + '">Stage ' + n + ' (' + D.patterns.filter(function (p) { return p.stage === n; }).length + ')</button>';
      }).join('') + '</div></div>' +
      list.map(function (p) {
        return '<div class="pattern"><div><h3 lang="zh-CN">' + U.esc(p.form) + '</h3><p class="pn">' + U.esc(p.note) + '</p></div><div>' +
          p.ex.map(function (x) {
            return '<div class="ex-line">' + U.speakBtn(x[0], null, null, x[1]) + U.hz(x[0], x[1]) + U.py(x[1]) + '<span class="en">' + U.esc(x[2]) + ' <a class="small" href="#/speak/shadow/' + encodeURIComponent(x[0]) + '">Shadow this</a></span></div>';
          }).join('') + '</div></div>';
      }).join('');
  }

  function addTab(body) {
    var mine = (S.state.custom || []).filter(function (w) { return !w.deleted; });
    body.innerHTML = '<div class="cols" style="max-width:1000px"><div>' +
      '<h2 class="h">Add a word</h2><p class="small muted">From Stage 2, most new words should come from what you watch and read. Save the sentence you met it in.</p>' +
      '<form data-addform class="stack">' +
        '<label class="field">Chinese<input type="text" name="hz" lang="zh-CN" required placeholder="例如 发现"></label>' +
        '<label class="field">Pinyin<span class="hint">Tone numbers are fine: fa1xian4 becomes fāxiàn</span><input type="text" name="py" required data-pyin></label>' +
        '<label class="field">Meaning<input type="text" name="en" required></label>' +
        '<label class="field">Sentence or note<span class="hint">Optional. Where you met it.</span><input type="text" name="note" lang="zh-CN"></label>' +
        '<div class="row"><button class="btn primary" type="submit">Add to my words and review</button></div>' +
      '</form></div>' +
      '<div><h2 class="h">Paste a list</h2><p class="small muted">One word per line: Chinese, pinyin, meaning, separated by tabs or |. Works with most Pleco and spreadsheet exports.</p>' +
      '<form data-paste class="stack"><textarea rows="8" name="lines" lang="zh-CN" placeholder="发现 | fa1xian4 | to discover&#10;习惯 | xíguàn | habit"></textarea><button class="btn" type="submit">Import list</button></form></div></div>' +
      '<section class="section"><h2 class="h">Your words (' + mine.length + ')</h2>' +
      (mine.length ? '<ul class="wl">' + mine.map(function (w) {
        return '<li>' + U.hz(w.hz, w.py) + U.py(w.py) + '<span class="en">' + U.esc(w.en) + (w.note ? '<br><span class="small muted zh">' + U.esc(w.note) + '</span>' : '') + '</span>' +
          '<span class="acts">' + U.speakBtn(w.hz, null, null, w.py) + '<button class="btn sm quiet" type="button" data-del="' + U.esc(w.hz) + '">Delete</button></span></li>';
      }).join('') + '</ul>' : '<p class="muted">None yet.</p>') + '</section>';
  }

  function addCustom(hz, py, en, note) {
    hz = hz.trim(); py = numToMarks(py.trim()); en = en.trim();
    if (!hz || !py || !en) return false;
    // Already a core word: put that one in review instead of making a duplicate.
    if (D.wordIndex[hz]) { if (!R.has('w', hz)) L.addWord(D.wordIndex[hz]); return true; }
    var now = new Date().toISOString();
    var list = S.state.custom;
    var ex = list.filter(function (w) { return w.hz === hz; })[0];
    if (ex) { ex.py = py; ex.en = en; ex.note = note || ex.note || ''; ex.deleted = false; ex.updatedAt = now; }
    else list.push({ hz: hz, py: py, en: en, note: note || '', added: U.today(), updatedAt: now });
    R.add('w', hz, py, en);
    var rec = S.day(); rec.words = (rec.words || 0) + 1;
    return true;
  }

  function paintBody(tab) {
    var body = U.$('[data-body]', root);
    if (tab === 'words') wordsTab(body);
    if (tab === 'patterns') patternsTab(body);
    if (tab === 'add') addTab(body);
  }

  function render(main, params) {
    root = main;
    var tab = TABS.map(function (t) { return t[0]; }).indexOf(params[0]) >= 0 ? params[0] : 'words';
    main.innerHTML = U.pageHead('词汇', 'Vocabulary', 'High-frequency words by topic, the sentence patterns that hold them together, and your own words.') + U.tabs(TABS, tab, '#/vocab') + '<div data-body></div>';
    paintBody(tab);

    main.addEventListener('click', function (e) {
      var a = e.target.closest('[data-add]');
      if (a) {
        var w = L.word(a.getAttribute('data-add'));
        if (w) { L.addWord(w); S.save(); a.outerHTML = '<span class="in-deck">In review</span>'; }
        return;
      }
      var all = e.target.closest('[data-addall]');
      if (all) {
        var tid = all.getAttribute('data-addall');
        var n = 0;
        L.allWords().filter(function (w) { return w.topic === tid && matches(w) && !R.has('w', w.hz); }).forEach(function (w) { L.addWord(w); n++; });
        S.save();
        U.toast('Added ' + U.plural(n, 'word') + ' to review. They are introduced ' + S.state.profile.newCardsPerDay + ' new cards a day at most.');
        U.$('[data-list]', root).innerHTML = listHtml();
        return;
      }
      if (e.target.closest('[data-today]')) {
        var list = L.addTodayWords();
        if (list.length) { L.markTask('words'); U.toast('Added: ' + list.map(function (x) { return x.hz; }).join(' ')); }
        else U.toast('You already added today\'s words, or this level is complete.');
        paintBody('words');
        return;
      }
      var ps = e.target.closest('[data-pst]');
      if (ps) { pstage = Number(ps.getAttribute('data-pst')); paintBody('patterns'); var c = U.$('[data-pst="' + pstage + '"]', root); if (c) c.focus(); return; }
      var del = e.target.closest('[data-del]');
      if (del) {
        var hz = del.getAttribute('data-del');
        if (!confirm('Delete "' + hz + '" from your words and your review deck?')) return;
        S.state.custom.forEach(function (w) { if (w.hz === hz) { w.deleted = true; w.updatedAt = new Date().toISOString(); } });
        R.remove('w:' + hz); R.remove('p:' + hz);
        S.save(); L.buildCharInfo();
        paintBody('add');
      }
    });

    main.addEventListener('input', U.debounce(function (e) {
      var k = e.target.getAttribute('data-f');
      if (k === 'q') { f.q = e.target.value; U.$('[data-list]', root).innerHTML = listHtml(); }
    }, 180));
    main.addEventListener('change', function (e) {
      var k = e.target.getAttribute('data-f');
      if (k === 'lv' || k === 'topic') { f[k] = e.target.value; U.$('[data-list]', root).innerHTML = listHtml(); }
      if (e.target.hasAttribute('data-pyin')) e.target.value = numToMarks(e.target.value);
    });
    main.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      if (e.target.hasAttribute('data-addform')) {
        if (addCustom(fd.get('hz'), fd.get('py'), fd.get('en'), fd.get('note'))) {
          S.save(); L.buildCharInfo();
          U.toast('Added ' + fd.get('hz').trim() + ' to your words and review.');
          paintBody('add');
          U.$('input[name="hz"]', root).focus();
        }
      }
      if (e.target.hasAttribute('data-paste')) {
        var ok = 0, bad = 0;
        String(fd.get('lines') || '').split(/\r?\n/).forEach(function (line) {
          if (!line.trim()) return;
          var p = line.split(/\t|\|/).map(function (s) { return s.trim(); });
          if (p.length >= 3 && addCustom(p[0], p[1], p.slice(2).join(', '), '')) ok++; else bad++;
        });
        S.save(); L.buildCharInfo();
        U.toast('Imported ' + U.plural(ok, 'word') + (bad ? '. Skipped ' + bad + ' line' + (bad === 1 ? '' : 's') + ' without three parts.' : '.'));
        paintBody('add');
      }
    });
  }

  XE.pages.vocab = { title: 'Vocabulary', render: render, numToMarks: numToMarks };
})(window.XE);
