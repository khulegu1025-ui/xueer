/* 汉字 Characters: trainer, theory, components, lists. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data;
  var root = null, writer = null, cur = null, mode = 'today', lastChar = '学';
  var TABS = [['today', 'Trainer'], ['how', 'How characters work'], ['parts', 'Components'], ['lists', 'Character lists']];

  function exLinks(chars) {
    return Array.from(chars).map(function (c) { return '<a class="ex-link" lang="zh-CN" href="#/hanzi/' + encodeURIComponent(c) + '">' + c + '</a>'; }).join('');
  }

  /* ---------- Trainer ---------- */
  function queueNav(c) {
    var q = L.todayChars();
    if (!q.length || q.indexOf(c) < 0) return '';
    var n = q.filter(L.isLearned).length;
    return '<div class="queue-nav" aria-label="Today\'s characters">' + q.map(function (x) {
      return '<a class="qn tzg' + (x === c ? ' on' : '') + (L.isLearned(x) ? ' learned' : '') + '" lang="zh-CN" href="#/hanzi/' + encodeURIComponent(x) + '"' + (x === c ? ' aria-current="true"' : '') + ' aria-label="' + x + (L.isLearned(x) ? ', learned' : ', not learned yet') + '">' + x + '</a>';
    }).join('') + '<span class="muted small" style="margin-left:8px">Today: ' + n + ' of ' + q.length + ' learned</span></div>';
  }

  function nextChar(c) {
    var q = L.todayChars();
    var i = q.indexOf(c);
    if (i >= 0) { for (var k = 1; k <= q.length; k++) { var x = q[(i + k) % q.length]; if (!L.isLearned(x)) return x; } }
    var list = L.charList();
    var j = list.indexOf(c);
    for (var m = j + 1; m < list.length; m++) if (!L.isLearned(list[m])) return list[m];
    return null;
  }

  function infoHtml(c) {
    var info = L.charInfo[c] || {};
    var core = D.coreIndex[c];
    var ch = S.state.chars[c] || {};
    var words = (info.words || []).map(function (w) {
      var wd = L.word(w) || {};
      return '<span class="word-chip">' + U.hz(w, wd.py) + ' <span class="en">' + U.esc(wd.en || '') + '</span>' + U.speakBtn(w, null, null, wd.py) + '</span>';
    }).join('');
    var nxt = nextChar(c);
    return '<div class="char-head">' + U.hz(c, info.py) + (info.py ? U.py(info.py) : '') + U.speakBtn(c, null, null, info.py) + '</div>' +
      '<p class="char-meaning">' + U.esc(info.en || (words ? 'Meaning comes from the words below.' : 'Not in your word lists yet. Look it up in Pleco.')) + '</p>' +
      (XE.charKit.html(c) || (core ? '<p class="ck-why"><b>Parts:</b> <span class="zh" lang="zh-CN">' + U.esc(core.parts) + '</span>. ' + U.esc(core.hook) + '</p>' : '')) +
      '<dl class="kv">' +
        '<dt>Strokes</dt><dd data-nstrokes>…</dd>' +
        '<dt>Your practice</dt><dd>' + (ch.practice ? U.plural(ch.practice, 'time') + ' written from memory' : 'Not written from memory yet') + (ch.learned ? '. Learned ' + U.esc(U.fmtShort(ch.learned)) : '') + '</dd>' +
      '</dl>' +
      '<label class="field" style="margin-bottom:18px">Your own story for this character<span class="hint">Personal, silly and vivid works best. Saved automatically.</span><textarea rows="2" data-story>' + U.esc(ch.story || '') + '</textarea></label>' +
      '<h3 class="h">Stroke by stroke</h3><div class="strip" data-strip aria-label="Stroke order, one step per box"></div>' +
      (words ? '<h3 class="h" style="margin-top:18px">In words</h3><div class="word-chips">' + words + '</div>' : '') +
      '<div class="row" style="margin-top:22px">' +
        (ch.learned ? '<button class="btn" type="button" data-unlearn>Unmark learned</button>' : '<button class="btn primary" type="button" data-learn>Mark as learned</button>') +
        (nxt ? '<a class="btn quiet" href="#/hanzi/' + encodeURIComponent(nxt) + '">Next: <span lang="zh-CN" class="zh">' + nxt + '</span></a>' : '') +
      '</div>';
  }

  function trainerHtml(c) {
    return queueNav(c) +
      '<div class="trainer">' +
        '<div>' +
          '<form class="char-input" data-go><input type="text" lang="zh-CN" placeholder="Type or paste a character" aria-label="Character to practise" value="' + U.esc(c) + '"><button class="btn" type="submit">Go</button></form>' +
          '<div data-kpad></div>' +
          '<details style="margin-top:22px;max-width:320px"><summary class="small" style="cursor:pointer">The routine for each new character</summary>' +
            '<ol class="steps small" style="margin-top:10px"><li>Say it and read the meaning.</li><li>Find the parts and read (or write) the story.</li><li>Watch once. Trace once, to feel the flow.</li><li>Air-write it with your finger, saying the parts.</li><li>Write it from memory until you get it twice.</li><li>Mark it learned. It joins your reviews.</li></ol></details>' +
        '</div>' +
        '<div data-info>' + infoHtml(c) + '</div>' +
      '</div>';
  }

  /* Re-draw the info column, keeping a story being typed. */
  function refreshInfo() {
    var info = U.$('[data-info]', root);
    if (!info || U.$('textarea:focus', info)) return;
    var story = U.$('[data-story]', info).value;
    info.innerHTML = infoHtml(cur);
    U.$('[data-story]', info).value = story;
    XE.charKit.paint(info);
    reloadStrip();
  }

  function strip(data) {
    var box = U.$('[data-strip]', root);
    if (!box) return;
    var NS = 'http://www.w3.org/2000/svg';
    var tf = HanziWriter.getScalingTransform(60, 60, 5).transform;
    var ink = U.cssVar('--ink-3'), red = U.cssVar('--seal');
    box.innerHTML = '';
    data.strokes.forEach(function (_, i) {
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 60 60');
      var t = document.createElementNS(NS, 'title'); t.textContent = 'Stroke ' + (i + 1); svg.appendChild(t);
      var g = document.createElementNS(NS, 'g'); g.setAttribute('transform', tf); svg.appendChild(g);
      for (var k = 0; k <= i; k++) {
        var p = document.createElementNS(NS, 'path');
        p.setAttribute('d', data.strokes[k]);
        p.setAttribute('fill', k === i ? red : ink);
        g.appendChild(p);
      }
      box.appendChild(svg);
    });
  }

  function reloadStrip() {
    if (!window.HanziWriter) return;
    HanziWriter.loadCharacterData(cur).then(function (data) {
      var n = U.$('[data-nstrokes]', root); if (n) n.textContent = data.strokes.length;
      strip(data);
    }).catch(function () {});
  }

  function trainer(c) {
    cur = c; lastChar = c;
    var body = U.$('[data-body]', root);
    body.innerHTML = trainerHtml(c);
    if (writer) writer.destroy();
    var box = U.$('[data-kpad]', body);
    var size = Math.max(220, Math.min(320, (box.clientWidth || 320), window.innerWidth - 48));
    writer = XE.charKit.pad(box, c, {
      size: size, start: 'watch',
      onResult: function (r) {
        L.practiced(cur);
        var st = U.$('.wp-status', box);
        if (st && r.ok && !L.isLearned(cur)) st.textContent += ' You can mark it as learned.';
        refreshInfo();
      }
    });
    XE.charKit.paint(body);
    reloadStrip();
  }

  /* ---------- Theory ---------- */
  function howHtml() {
    return '<div class="prose"><p class="lede">You do not need to memorise thousands of random pictures. Characters are built from a few hundred reusable parts, most of them carrying either meaning or sound.</p>' +
      '<h2>Four ways characters are made</h2></div>' +
      '<dl class="defs">' + D.formation.map(function (f) {
        return '<dt>' + U.esc(f.name) + ' <span class="zh muted" lang="zh-CN">' + f.zh + '</span><br><span class="small muted" style="font-weight:400">' + U.esc(f.share) + '</span></dt><dd>' + U.esc(f.note) + ' ' + exLinks(f.ex) + '</dd>';
      }).join('') + '</dl>' +
      '<p class="note" style="margin-top:18px">Practical consequence: when you meet a new character, ask "which part gives the meaning, and which part gives the sound?" 妈, 吗, 骂 and 码 all contain 马 (mǎ) and all sound like "ma".</p>' +

      '<div class="prose"><h2>The 8 basic strokes</h2><p>Every character is written with variations of these. Click an example to see it written.</p></div>' +
      '<div class="stroke-list">' + D.strokes.map(function (s) {
        return '<div class="stroke-item"><span class="zh-big zh tzg" lang="zh-CN">' + s.zh + '</span><div><b>' + U.esc(s.en) + '</b> <span class="py muted">' + s.py + '</span><p class="small" style="margin:2px 0 4px;color:var(--ink-2)">' + U.esc(s.how) + '</p>' + exLinks(s.ex) + '</div></div>';
      }).join('') + '</div>' +

      '<div class="prose"><h2>Stroke order is a path, not a rule</h2><p>Stroke order exists because it is the shortest, smoothest route for your hand: each stroke ends near where the next begins. Follow it and your characters look natural, get faster, and stay readable when you write quickly.</p></div>' +
      '<dl class="defs">' + D.orderRules.map(function (r) { return '<dt>' + U.esc(r.rule) + '</dt><dd>' + U.esc(r.why) + ' ' + exLinks(r.ex) + '</dd>'; }).join('') + '</dl>' +

      '<div class="prose"><h2>The 8 shapes a character can take</h2><p>Recognising the layout tells you where to look for parts, and how much space each part gets.</p></div>' +
      '<dl class="defs">' + D.structures.map(function (s) { return '<dt>' + U.esc(s.name) + '</dt><dd>' + U.esc(s.note) + ' ' + exLinks(s.ex) + '</dd>'; }).join('') + '</dl>' +

      '<div class="prose"><h2>Write like a native, not like a photocopier</h2>' +
      '<p>Native writers do not think in strokes. They think in parts their hand has written thousands of times: 亻, 口 and 氵 are each one fluid gesture. So instead of copying rows of the same character, build those gestures and then assemble characters from them.</p></div>' +
      '<ol class="steps measure">' +
        '<li><span><b>See parts, not strokes.</b> 好 is 女 + 子. 想 is 木 + 目 + 心. Name the parts out loud.</span></li>' +
        '<li><span><b>Give it a story.</b> 休 (rest) is a person 亻 leaning on a tree 木. Your own story beats any textbook one. Write it in the trainer; it is saved with the character.</span></li>' +
        '<li><span><b>Watch once, trace once.</b> Only to learn the flow: where each stroke starts, which way it goes, where it hands over to the next.</span></li>' +
        '<li><span><b>Air-write it.</b> Chinese children practise 书空 (shūkōng): writing in the air with a finger while saying the parts. Big movements, eyes closed. It builds motor memory without paper.</span></li>' +
        '<li><span><b>Write from memory.</b> No model on screen. Check. If wrong, look for five seconds, hide it, try again. Two clean recalls is enough for today.</span></li>' +
        '<li><span><b>Write it inside words.</b> 好 becomes 你好, 很好, 好吃. Never 20 copies in a row: repetition without recall does not build memory.</span></li>' +
        '<li><span><b>Let your hand relax.</b> Once a character is in memory, allow strokes to flow into each other and corners to round off. If a Chinese reader could read it, it is right. That is how a personal, native-looking hand develops.</span></li>' +
      '</ol>' +
      '<div class="prose"><h3>Proportions in the 田字格</h3><p>Use the practice grid to judge balance, not to measure. A left-side part like 亻 or 氵 takes about a third of the width. Top parts like 艹 and 宀 are flat and wide. In an enclosure like 国, leave room inside before closing the frame.</p>' +
      '<h3>How much handwriting?</h3><p>Stages 0 and 1: handwrite every new character, because writing is the strongest memory anchor while your component library is small. From Stage 2: handwrite selectively and type daily with a pinyin keyboard. Reading recognition matters far more for fluency than handwriting speed.</p></div>';
  }

  function partsHtml(q) {
    q = (q || '').trim().toLowerCase();
    var list = D.components.filter(function (c) { return !q || c.c.indexOf(q) >= 0 || c.en.toLowerCase().indexOf(q) >= 0 || U.stripTones(c.py).indexOf(U.stripTones(q)) >= 0 || c.ex.indexOf(q) >= 0; });
    return '<div class="comp-grid">' + list.map(function (c) {
      return '<div class="comp"><span class="glyph tzg zh" lang="zh-CN">' + c.c + '</span><div><b>' + U.esc(c.en) + '</b> <span class="py muted small">' + c.py + '</span><div class="ex">' + exLinks(c.ex) + '</div></div></div>';
    }).join('') + '</div>' + (list.length ? '' : '<p class="muted">No component matches.</p>');
  }

  function listsHtml() {
    var groups = L.charGroups();
    var stageList = L.charList();
    return '<p class="measure muted">Your current stage covers ' + stageList.length + ' characters. Red corners are learned. Click any character to practise it.</p>' +
      groups.map(function (g) {
        var n = g.chars.filter(L.isLearned).length;
        return '<section class="section" style="margin-top:28px"><div class="spread"><h2 class="h" style="font-size:var(--s1)">' + U.esc(g.name) + '</h2><span class="small muted">' + n + ' of ' + g.chars.length + ' learned</span></div>' +
          '<div class="char-grid">' + g.chars.map(function (c) {
            return '<a class="cg tzg' + (L.isLearned(c) ? ' learned' : '') + '" lang="zh-CN" href="#/hanzi/' + encodeURIComponent(c) + '" title="' + U.esc((L.charInfo[c] || {}).py || '') + '">' + c + '</a>';
          }).join('') + '</div></section>';
      }).join('');
  }

  /* ---------- Page ---------- */
  function render(main, params) {
    root = main;
    var p0 = params[0] || 'today';
    var tab = ['how', 'parts', 'lists'].indexOf(p0) >= 0 ? p0 : 'today';
    var c = null;
    if (tab === 'today') {
      if (p0 === 'today') c = L.todayChars().filter(function (x) { return !L.isLearned(x); })[0] || L.todayChars()[0] || lastChar;
      else c = Array.from(p0).filter(U.isHan)[0] || lastChar;
    }
    main.innerHTML = U.pageHead('汉字', 'Characters', 'See parts, not strokes. Then write from memory.') + U.tabs(TABS, tab, '#/hanzi') + '<div data-body></div>';
    var body = U.$('[data-body]', main);
    if (tab === 'today') trainer(c);
    if (tab === 'how') body.innerHTML = howHtml();
    if (tab === 'parts') {
      body.innerHTML = '<div class="toolbar"><input type="search" data-filter placeholder="Filter by meaning, pinyin or character" aria-label="Filter components"><span class="muted small">' + D.components.length + ' components. Learn them on reset days 12 and 13.</span></div><div data-parts>' + partsHtml('') + '</div>';
    }
    if (tab === 'lists') body.innerHTML = listsHtml();

    main.addEventListener('click', function (e) {
      if (e.target.closest('[data-learn]')) {
        L.learnChar(cur);
        U.toast(cur + ' learned. It will come back in your reviews.');
        L.markTask('chars');
        var nx = nextChar(cur);
        refreshInfo();
        var qn = U.$('.queue-nav', root); if (qn) qn.outerHTML = queueNav(cur);
        if (nx) { var a = U.$('a[href="#/hanzi/' + encodeURIComponent(nx) + '"].btn', root); if (a) a.focus(); }
        return;
      }
      if (e.target.closest('[data-unlearn]')) {
        L.unlearnChar(cur);
        refreshInfo();
        var qn2 = U.$('.queue-nav', root); if (qn2) qn2.outerHTML = queueNav(cur);
      }
    });
    main.addEventListener('submit', function (e) {
      if (!e.target.hasAttribute('data-go')) return;
      e.preventDefault();
      var v = Array.from(U.$('input', e.target).value).filter(U.isHan)[0];
      if (!v) { U.toast('Type a Chinese character, for example 学.'); return; }
      history.replaceState(null, '', '#/hanzi/' + encodeURIComponent(v));
      trainer(v);
    });
    main.addEventListener('input', function (e) {
      if (e.target.hasAttribute('data-filter')) U.$('[data-parts]', root).innerHTML = partsHtml(e.target.value);
      if (e.target.hasAttribute('data-story')) saveStory(cur, e.target.value);
    });
  }

  var saveStory = U.debounce(function (c, v) {
    var ch = S.state.chars[c] || (S.state.chars[c] = { practice: 0 });
    ch.story = v;
    S.save();
  }, 500);

  XE.pages.hanzi = { title: 'Characters', render: render, leave: function () { if (writer) writer.destroy(); writer = null; } };
})(window.XE);
