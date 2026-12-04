/* 写作 Writing: a daily prompt, a journal with corrections, and how to type Chinese. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data, SP = XE.speech;
  var DRAFT = 'xueer.draft';
  var root = null, offset = 0, checking = false;
  var TARGET = [20, 50, 100, 180, 300, 450];
  var LEVEL = ['a complete beginner', 'a beginner (around HSK 1 to 2)', 'a lower intermediate learner (around HSK 3)', 'an intermediate learner (around HSK 4)', 'an upper intermediate learner (around HSK 5)', 'an advanced learner (HSK 6 and above)'];
  var METHOD = [
    ['Stage 0', 'Copy a sentence from the patterns and change one word. Type it with the pinyin keyboard so you learn to pick characters.'],
    ['Stage 1', 'Answer the prompt in 3 to 5 short sentences using the hint. Say it out loud before you type it.'],
    ['Stage 2', 'A short diary entry most days. Get it corrected twice a week by a tutor, a language partner or an AI, then copy the corrected version once.'],
    ['Stage 3', 'Retell what you watched, write messages to partners, explain your opinion. Use joining words: 因为, 所以, 虽然, 但是, 而且.'],
    ['Stage 4 and 5', 'Imitate native texts: copy a paragraph you like, then write your own on another topic with the same structure.']
  ];

  function stage() { return S.state.profile.stage || 0; }
  function prompts() { return D.prompts[stage()] || D.prompts[1]; }
  function todayPrompt() {
    var list = prompts();
    return list[(L.dayNumber() + offset) % list.length];
  }
  function getDraft() { try { return localStorage.getItem(DRAFT) || ''; } catch (e) { return ''; } }
  function setDraft(v) { try { if (v) localStorage.setItem(DRAFT, v); else localStorage.removeItem(DRAFT); } catch (e) { /* storage blocked */ } }

  function correctionRequest(promptText, body) {
    return 'I am ' + LEVEL[stage()] + ' learning Mandarin Chinese. Please correct my writing below.\n' +
      '1. Give the corrected version in simplified Chinese. Keep my meaning and change as little as possible.\n' +
      '2. List each mistake with a short explanation in English.\n' +
      '3. Show one more natural way a native speaker would say it.\n' +
      '4. Add pinyin for any word you introduce that is above my level.\n\n' +
      (promptText ? 'Prompt: ' + promptText + '\n\n' : '') + 'My text:\n' + body;
  }

  function entries() { return (S.state.journal || []).filter(function (j) { return !j.deleted; }); }

  function entryHtml(j) {
    return '<article class="entry" data-entry="' + U.esc(j.id) + '">' +
      '<div class="spread"><h3 style="font-size:1rem">' + U.esc(U.fmtDate(j.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })) + ' <span class="small muted" style="font-weight:400">' + U.hanCount(j.text) + ' characters</span></h3>' +
        '<div class="row"><button class="btn sm quiet" type="button" data-copy="' + U.esc(j.id) + '">Copy correction request</button>' +
        '<button class="btn sm quiet" type="button" data-del="' + U.esc(j.id) + '">Delete</button></div></div>' +
      (j.prompt ? '<p class="small muted" style="margin:4px 0 0">' + U.esc(j.prompt) + '</p>' : '') +
      '<div class="zh-text" lang="zh-CN">' + U.esc(j.text) + '</div>' +
      (j.fixed ? '<div class="fixed"><p class="small muted" style="margin:0">Corrected</p><div class="zh-text" lang="zh-CN">' + U.esc(j.fixed) + '</div></div>' : '') +
      (j.learned ? '<p class="small"><b>What I learned:</b> ' + U.esc(j.learned) + '</p>' : '') +
      '<details><summary>' + (j.fixed ? 'Edit correction' : 'Add the corrected version') + '</summary>' +
        '<form class="stack" data-fix="' + U.esc(j.id) + '" style="margin-top:10px;max-width:70ch">' +
          '<label class="field">Corrected version<textarea name="fixed" rows="4" lang="zh-CN">' + U.esc(j.fixed || '') + '</textarea></label>' +
          '<label class="field">What I learned<span class="hint">One or two points to remember, in your own words.</span><textarea name="learned" rows="2">' + U.esc(j.learned || '') + '</textarea></label>' +
          '<button class="btn sm" type="submit">Save correction</button>' +
        '</form></details></article>';
  }

  function listHtml() {
    var es = entries();
    if (!es.length) return '<p class="muted">Nothing written yet. Your first entry will show here, newest first.</p>';
    var chars = es.reduce(function (a, j) { return a + U.hanCount(j.text); }, 0);
    var fixed = es.filter(function (j) { return j.fixed; }).length;
    return '<p class="muted small">' + U.plural(es.length, 'entry', 'entries') + ', ' + chars + ' characters written, ' + fixed + ' corrected.</p>' + es.map(entryHtml).join('');
  }

  function counterText(v) {
    var n = U.hanCount(v);
    return n + ' characters. Aim for about ' + TARGET[stage()] + ' at Stage ' + stage() + '.';
  }

  function paintPrompt() {
    var p = todayPrompt();
    var box = U.$('[data-prompt]', root);
    box.innerHTML = '<p class="p">' + U.esc(p.p) + '</p><p class="hint" lang="zh-CN">' + U.esc(p.hint) + '</p>';
  }

  function render(main) {
    root = main; offset = 0;
    var st = Math.max(1, Math.min(4, stage()));
    var pats = D.patterns.filter(function (x) { return x.stage === st; });
    var pick = pats.length ? [0, 1, 2].map(function (i) { return pats[(L.dayNumber() * 3 + i) % pats.length]; }).filter(function (x, i, a) { return a.indexOf(x) === i; }) : [];
    var draft = getDraft();

    main.innerHTML = U.pageHead('写作', 'Writing', 'One short piece a day. Say it, type it, get it corrected, learn from the corrections.') +
      '<div class="cols write-cols">' +
      '<section aria-labelledby="h-today"><h2 class="h" id="h-today">Today\'s prompt</h2>' +
        '<div class="prompt-box" data-prompt></div>' +
        '<p class="small muted">Answer it out loud first for two minutes; that is your speaking practice. Then write it.</p>' +
        (pick.length ? '<p class="small">Patterns to try: ' + pick.map(function (x) { return '<a href="#/vocab/patterns" lang="zh-CN" class="zh" style="margin-right:10px">' + U.esc(x.form) + '</a>'; }).join('') + '</p>' : '') +
        '<form data-entry-form class="stack">' +
          '<label class="field"><span class="sr">Your text</span><textarea name="text" rows="8" lang="zh-CN" style="font-family:var(--kai);font-size:1.3rem;line-height:1.7" placeholder="在这里写…">' + U.esc(draft) + '</textarea></label>' +
          '<p class="counter" data-counter aria-live="polite">' + counterText(draft) + '</p>' +
          '<div class="row"><button class="btn" type="button" data-act="check">Check my writing</button>' +
          '<button class="btn primary" type="submit">Save entry</button>' +
          '<button class="btn" type="button" data-act="copynew">Copy correction request</button>' +
          '<button class="btn quiet" type="button" data-act="say">Read it aloud</button>' +
          '<button class="btn quiet" type="button" data-act="another">Another prompt</button></div>' +
        '</form>' +
        '<div data-gc></div>' +
        '<p class="small muted" style="margin-top:10px">"Check my writing" marks common mistakes straight away and explains each one. The draft is kept in this browser until you save. "Copy correction request" puts your text and clear instructions on the clipboard, ready to paste into a tutor chat or an AI assistant for a full correction.</p>' +
      '</section>' +
      '<aside><h2 class="h">How to type Chinese</h2><dl class="defs" style="grid-template-columns:1fr;gap:4px">' +
        '<dt>Windows</dt><dd>Settings → Time &amp; language → Language &amp; region → Add a language → Chinese (Simplified, China). It includes Microsoft Pinyin. Switch keyboards with Windows key + Space.</dd>' +
        '<dt>Mac</dt><dd>System Settings → Keyboard → Input Sources → Edit → + → Chinese, Simplified → Pinyin - Simplified. Switch with Control + Space.</dd>' +
        '<dt>Phone</dt><dd>Add the Chinese (Simplified) pinyin keyboard. Add the handwriting keyboard too: it is the fastest way to look up a character you cannot pronounce.</dd>' +
        '<dt>How to use it</dt><dd>Type whole words in pinyin without tones (xuexi, not xue2xi2) and pick from the list. Choosing the right characters from the candidates is good recognition practice.</dd>' +
      '</dl>' +
      '<h2 class="h" style="margin-top:28px">Writing by stage</h2><dl class="defs" style="grid-template-columns:1fr;gap:4px">' +
        METHOD.map(function (m) { return '<dt>' + m[0] + '</dt><dd>' + U.esc(m[1]) + '</dd>'; }).join('') +
      '</dl></aside></div>' +
      '<section class="section" aria-labelledby="h-journal"><h2 class="h" id="h-journal">Journal</h2><div data-list>' + listHtml() + '</div></section>';
    paintPrompt();

    var ta = U.$('textarea[name="text"]', root);
    checking = false;
    function paintGc() { var box = U.$('[data-gc]', root); if (box) box.innerHTML = checking ? XE.grammar.html(XE.grammar.check(ta.value), { use: true }) : ''; }
    var saveDraft = U.debounce(function () { setDraft(ta.value); }, 400);
    var recheck = U.debounce(paintGc, 400);
    ta.addEventListener('input', function () { U.$('[data-counter]', root).textContent = counterText(ta.value); saveDraft(); if (checking) recheck(); });

    main.addEventListener('click', function (e) {
      if (e.target.closest('[data-gc-use]')) {
        ta.value = XE.grammar.check(ta.value).fixed;
        setDraft(ta.value);
        U.$('[data-counter]', root).textContent = counterText(ta.value);
        paintGc();
        U.toast('Your text now uses the suggested version. Read it aloud once, then save it.');
        return;
      }
      var a = e.target.closest('[data-act]');
      if (a) {
        var act = a.getAttribute('data-act');
        if (act === 'check') { checking = true; paintGc(); var box = U.$('[data-gc]', root); if (box) box.scrollIntoView({ block: 'nearest', behavior: U.reducedMotion() ? 'auto' : 'smooth' }); }
        if (act === 'another') { offset++; paintPrompt(); }
        if (act === 'say') { if (ta.value.trim()) SP.speak(ta.value.trim()); else U.toast('Write something first.'); }
        if (act === 'copynew') {
          if (!ta.value.trim()) { U.toast('Write something first.'); return; }
          U.copy(correctionRequest(todayPrompt().p, ta.value.trim())).then(function () { U.toast('Copied. Paste it into a tutor chat or AI assistant.'); });
        }
        return;
      }
      var c = e.target.closest('[data-copy]');
      if (c) {
        var j = entries().filter(function (x) { return x.id === c.getAttribute('data-copy'); })[0];
        if (j) U.copy(correctionRequest(j.prompt, j.text)).then(function () { U.toast('Copied the correction request.'); });
        return;
      }
      var d = e.target.closest('[data-del]');
      if (d) {
        if (!confirm('Delete this journal entry? It is removed from this browser and, after the next sync, from GitHub.')) return;
        S.state.journal.forEach(function (x) { if (x.id === d.getAttribute('data-del')) { x.deleted = true; x.text = ''; x.fixed = ''; x.learned = ''; x.updatedAt = new Date().toISOString(); } });
        S.save();
        U.$('[data-list]', root).innerHTML = listHtml();
      }
    });

    main.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      if (e.target.hasAttribute('data-entry-form')) {
        var txt = String(fd.get('text') || '').trim();
        if (!txt) { U.toast('Write something first.'); return; }
        S.state.journal.unshift({ id: U.uid(), date: U.today(), prompt: todayPrompt().p, text: txt, fixed: '', learned: '', updatedAt: new Date().toISOString() });
        S.save();
        L.markTask('write');
        setDraft('');
        ta.value = '';
        checking = false; paintGc();
        U.$('[data-counter]', root).textContent = counterText('');
        U.$('[data-list]', root).innerHTML = listHtml();
        U.toast('Saved to your journal.');
        return;
      }
      var id = e.target.getAttribute('data-fix');
      if (id) {
        S.state.journal.forEach(function (x) {
          if (x.id === id) { x.fixed = String(fd.get('fixed') || '').trim(); x.learned = String(fd.get('learned') || '').trim(); x.updatedAt = new Date().toISOString(); }
        });
        S.save();
        U.$('[data-list]', root).innerHTML = listHtml();
        U.toast('Correction saved.');
      }
    });
  }

  XE.pages.write = { title: 'Writing', render: render };
})(window.XE);
