/* 今天 Today: the daily driver. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data;
  var root, writer = null;

  function cotdChar() {
    var q = L.todayChars();
    var c = q.filter(function (x) { return !L.isLearned(x); })[0] || q[0];
    if (!c) {
      var learned = Object.keys(S.state.chars).filter(L.isLearned);
      c = learned.length ? learned[U.hashStr(U.today()) % learned.length] : '学';
    }
    return c;
  }

  function nextResetDay() {
    for (var i = 0; i < D.reset.length; i++) if (!S.state.reset[D.reset[i].d]) return D.reset[i];
    return null;
  }

  function taskHtml(t, i, rec) {
    var done = rec.tasks[t.id] != null;
    var p = S.state.profile, extra = '', action = '';
    if (t.id === 'review') {
      var c = XE.srs.counts();
      extra = (c.due || c.newToday) ? U.plural(c.due, 'card') + ' due, ' + c.newToday + ' new waiting.' : 'Nothing waiting right now. ' + (rec.reviews ? U.plural(rec.reviews, 'review') + ' done today.' : '');
    }
    if (t.id === 'words') extra = (rec.words || 0) + ' of ' + p.newWords + ' added today.';
    if (t.id === 'chars') {
      var q = L.todayChars();
      var n = q.filter(L.isLearned).length;
      extra = n + ' of ' + q.length + ' learned: <span class="zh" lang="zh-CN">' + U.esc(q.join(' ')) + '</span>';
    }
    if (t.id === 'sounds') { var nd = nextResetDay(); extra = nd ? 'Up next: day ' + nd.d + ', ' + U.esc(nd.title) + '.' : 'All 14 reset days done. Move to Stage 1 on Goal & path.'; }
    if (t.id === 'shadow') extra = U.plural(rec.shadow || 0, 'recording') + ' today.';
    if (t.id === 'read' && rec.reads) extra = U.plural(rec.reads, 'text') + ' read today.';

    if (t.go === 'words') {
      var full = (rec.words || 0) >= p.newWords;
      action = '<button class="btn sm" type="button" data-act="add-words"' + (full ? ' disabled' : '') + '>' + (full ? 'Added' : U.esc(t.goLabel)) + '</button>';
    } else if (t.go) action = '<a class="btn sm quiet" href="' + t.go + '">' + U.esc(t.goLabel) + '</a>';

    return '<li class="task' + (done ? ' done' : '') + (t.bonus ? ' bonus' : '') + '">' +
      '<button class="task-check" type="button" data-task="' + t.id + '" aria-pressed="' + done + '" aria-label="' + U.esc(t.title) + ': ' + (done ? 'done' : 'not done') + '">' + (done ? U.seal('完', t.id + U.today()) : '') + '</button>' +
      '<div><h3>' + (t.bonus ? '' : '<span class="num">' + (i + 1) + '</span>') + U.esc(t.title) + '</h3><p>' + U.esc(t.how) + '</p>' + (extra ? '<p class="meta">' + extra + '</p>' : '') + '</div>' +
      '<div class="task-side"><span class="task-min">' + (t.bonus ? 'optional' : t.minutes + ' min') + '</span>' + action + '</div></li>';
  }

  function tasksHtml() {
    var rec = S.day(), i = 0;
    return L.tasks().map(function (t) { return taskHtml(t, t.bonus ? -1 : i++, rec); }).join('');
  }

  function progressHtml() {
    var rec = S.state.days[U.today()];
    var min = L.minutes(rec), goal = L.goal(), pct = Math.min(100, Math.round(min / goal * 100));
    var st = L.streak(), stage = L.stage(), p = S.state.profile;
    var met = min >= goal * 0.8;
    return '<div class="progress-line">' +
      '<span class="big">' + min + ' of ' + goal + ' minutes</span>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + goal + '" aria-valuenow="' + min + '" aria-label="Minutes studied today"><span style="width:' + pct + '%"></span></div>' +
      '<p class="muted small">' + (met ? 'Goal met. Today gets a seal on your wall.' : 'Reach ' + Math.ceil(goal * 0.8) + ' minutes to earn today\'s seal.') +
      ' Stage ' + stage.id + ', ' + D.intensities[p.intensity].label.toLowerCase() + ' plan.</p></div>' +
      '<p class="streak-line">' + (st ? U.seal('习', 'streak') : '') + '<span>' + (st ? '<b>' + st + '-day streak.</b> ' : 'No streak yet. Tick one task to start it. ') + 'Longest: ' + L.longest() + '.</span></p>';
  }

  function wallHtml() {
    var today = U.today(), weeks = 26;
    var dow = (U.parseKey(today).getDay() + 6) % 7; // Monday = 0
    var start = U.addDays(today, -dow - (weeks - 1) * 7);
    var html = '', prevMonth = -1, studied = 0;
    for (var w = 0; w < weeks; w++) {
      var colStart = U.addDays(start, w * 7);
      var m = U.parseKey(colStart).getMonth();
      var label = '';
      if (m !== prevMonth) { label = U.parseKey(colStart).toLocaleDateString('en-GB', { month: 'short' }); prevMonth = m; }
      html += '<span class="mlabel" aria-hidden="true">' + label + '</span>';
      for (var i = 0; i < 7; i++) {
        var k = U.addDays(colStart, i);
        var rec = S.state.days[k], lv = L.level(rec), future = k > today;
        if (lv) studied++;
        var title = U.fmtShort(k) + (lv ? ': ' + L.minutes(rec) + ' min' : (future ? '' : ': no study'));
        var inner = lv === 2 ? U.seal('学', k) : (lv === 1 ? '<span lang="zh-CN">习</span>' : '');
        html += '<span class="wc' + (lv ? ' l' + lv : '') + (k === today ? ' now' : '') + (future ? ' future' : '') + '" title="' + U.esc(title) + '">' + inner + '</span>';
      }
    }
    return '<div class="wall-wrap"><div class="wall" role="img" aria-label="Study wall: ' + studied + ' days studied in the last 26 weeks">' + html + '</div></div>' +
      '<div class="wall-legend"><span><span class="wc"></span>No study</span><span><span class="wc l1"><span lang="zh-CN">习</span></span>Some study</span><span><span class="wc l2">' + U.seal('学', 'legend') + '</span>Goal met</span></div>';
  }

  function factsHtml() {
    var t = L.totals(), c = XE.srs.counts();
    var items = [
      [U.hours(t.minutes), 'total study time'],
      [t.days, 'days studied'],
      [c.words, 'words in review'],
      [L.learnedCount(), 'characters learned'],
      [c.mature, 'cards you know well'],
      [(S.state.journal || []).filter(function (j) { return !j.deleted; }).length, 'journal entries']
    ];
    return '<ul class="facts">' + items.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul>';
  }

  function bannerHtml() {
    var p = S.state.profile, b = S.state.backup;
    if (!p.setup) return '<div class="banner info"><p>New here? Read your diagnosis and set your stage and daily time first.</p><a class="btn sm primary" href="#/start">Start here</a></div>';
    var active = L.totals().days;
    var lastSafe = [b.lastExport, b.lastSync].filter(Boolean).sort().pop();
    if (active >= 3 && (!lastSafe || Date.now() - new Date(lastSafe).getTime() > 7 * 864e5)) {
      return '<div class="banner"><p>Your history only lives in this browser. ' + (lastSafe ? 'Last backup was ' + U.ago(lastSafe) + '.' : 'You have not backed it up yet.') + '</p><a class="btn sm" href="#/log/backup">Back up now</a></div>';
    }
    return '';
  }

  /* The destination, always one click away. */
  function goalHtml() {
    var G = XE.goal, snap = G.snapshot(), ov = G.overall(snap), st = G.status(snap), stage = L.stage();
    var eta = G.dateFor(D.destination.hours, snap.h.total, G.rate().perDay);
    var next = D.stages[Math.min(stage.id + 1, D.stages.length - 1)];
    return '<a class="goal-strip" href="#/path" aria-label="Goal and path: ' + Math.floor(ov.pct) + '% of the way to working in Mandarin">' +
      '<span class="gs-pct"><b>' + (ov.pct < 10 ? ov.pct.toFixed(1) : Math.floor(ov.pct)) + '</b>%</span>' +
      '<span class="gs-text"><span class="gs-goal"><span lang="zh-CN">' + U.esc(D.destination.zh) + '</span> Work and live in Mandarin</span>' +
        '<span class="gs-sub">Stage ' + stage.id + ': ' + U.esc(stage.en) + ', ' + G.fmtHours(snap.h.total) + ' of ' + stage.hours + ' hours. Next: ' + U.esc(next.en) + '. Work-ready around ' + U.esc(G.fmtMonth(eta)) + '.</span></span>' +
      '<span class="pill ' + st.key + '">' + U.esc(st.label) + '</span></a>';
  }

  function extraListHtml() {
    var list = L.extras(S.state.days[U.today()]);
    if (!list.length) return '<p class="small muted">Nothing logged yet today. A drama episode, a tutor lesson, a meeting held in Chinese: log it here and it counts towards your hours.</p>';
    return '<ul class="extra-list">' + list.map(function (x) {
      return '<li><span class="skill-tag ' + U.esc(x.skill) + '">' + U.esc((D.skills[x.skill] || { en: 'Other' }).en) + '</span><b>' + Number(x.min) + ' min</b><span class="muted">' + U.esc(x.note || '') + '</span>' +
        '<button class="btn sm quiet" type="button" data-unextra="' + U.esc(x.id) + '" aria-label="Remove ' + Number(x.min) + ' minutes of ' + U.esc(x.skill) + '">Remove</button></li>';
    }).join('') + '</ul>';
  }

  function extraHtml() {
    return '<section class="section" aria-labelledby="h-extra"><h2 class="h" id="h-extra">Other practice today</h2>' +
      '<div data-extra-list>' + extraListHtml() + '</div>' +
      '<form class="extra-form" data-extra>' +
        '<label class="field">Skill<select name="skill">' + XE.goal.SKILLS.map(function (k) { return '<option value="' + k + '">' + U.esc(D.skills[k].en) + '</option>'; }).join('') + '</select></label>' +
        '<label class="field">Minutes<input type="number" name="min" min="1" max="600" inputmode="numeric" required placeholder="30"></label>' +
        '<label class="field grow">What you did<input type="text" name="note" maxlength="120" placeholder="e.g. 2 episodes of 漫长的季节 with Chinese subtitles"></label>' +
        '<button class="btn sm" type="submit">Log practice</button>' +
      '</form></section>';
  }

  function drawCharacter() {
    var pad = U.$('#cotd-pad', root);
    if (!pad || !window.HanziWriter) return;
    var c = pad.getAttribute('data-c');
    var still = U.reducedMotion();
    try {
      writer = HanziWriter.create(pad, c, {
        width: pad.clientWidth, height: pad.clientHeight, padding: 12,
        showOutline: true, showCharacter: still,
        strokeColor: U.cssVar('--ink'), outlineColor: U.cssVar('--line'), radicalColor: U.cssVar('--jade'),
        strokeAnimationSpeed: 1.1, delayBetweenStrokes: 160,
        onLoadCharDataError: function () { pad.innerHTML = '<span class="zh" style="font-size:110px;line-height:168px;display:block;text-align:center">' + U.esc(c) + '</span>'; }
      });
      if (!still) setTimeout(function () { if (writer) writer.animateCharacter(); }, 350);
    } catch (e) { console.error(e); }
  }

  function render(main) {
    root = main;
    var p = S.state.profile, stage = L.stage();
    var c = cotdChar(), info = L.charInfo[c] || {};
    var sub = U.esc(U.fmtDate(U.today())) + '. Day ' + L.dayNumber() + ' of your plan, Stage ' + stage.id + ': ' + U.esc(stage.en) + '.';
    var rec = S.day();

    main.innerHTML = U.pageHead('今天', 'Today', sub) + bannerHtml() + '<div data-goal>' + goalHtml() + '</div>' +
      '<div class="today-top">' +
        '<div class="cotd">' +
          '<div class="cotd-pad mzg" id="cotd-pad" data-c="' + U.esc(c) + '" role="img" aria-label="Stroke order of ' + U.esc(c) + '" title="Click to replay"></div>' +
          '<div class="cotd-meta"><p class="small muted">Character of the day</p>' +
            '<p>' + U.hz(c, info.py, 'zh-big') + ' ' + U.py(info.py || '') + ' ' + U.speakBtn(c) + '</p>' +
            '<p>' + U.esc(info.en || (info.words || []).slice(0, 2).join('、')) + '</p>' +
            '<a href="#/hanzi/' + encodeURIComponent(c) + '">Practise it</a></div>' +
        '</div>' +
        '<div data-progress>' + progressHtml() + '</div>' +
      '</div>' +
      '<section aria-labelledby="h-tasks"><div class="spread"><h2 class="h" id="h-tasks">Today\'s plan</h2><a class="small" href="#/plan">How this plan works</a></div>' +
        '<ol class="tasks" data-tasks>' + tasksHtml() + '</ol>' +
        '<div class="form-grid" style="margin-top:20px">' +
          '<label class="field">Minutes today<span class="hint">Counted from ticked tasks. Type a number to override.</span><input type="number" min="0" max="900" inputmode="numeric" data-manual placeholder="' + L.minutes(Object.assign({}, rec, { manual: null })) + '" value="' + (rec.manual != null ? U.esc(rec.manual) : '') + '"></label>' +
          '<label class="field" style="grid-column: span 2">Note for today<span class="hint">What you watched, what was hard, what clicked.</span><textarea rows="2" data-note>' + U.esc(rec.note || '') + '</textarea></label>' +
        '</div>' +
      '</section>' + extraHtml() +
      '<section class="section" aria-labelledby="h-wall"><h2 class="h" id="h-wall">Practice sheet</h2>' + wallHtml() + '</section>' +
      '<section class="section" aria-labelledby="h-facts"><h2 class="h" id="h-facts">So far</h2>' + factsHtml() + '</section>';

    drawCharacter();
    U.$('#cotd-pad', main).addEventListener('click', function () { if (writer) { writer.showOutline(); writer.animateCharacter(); } });

    main.addEventListener('click', function (e) {
      var tb = e.target.closest('[data-task]');
      if (tb) {
        var id = tb.getAttribute('data-task');
        L.toggleTask(id, S.day().tasks[id] == null);
        refresh();
        var again = U.$('[data-task="' + id + '"]', main);
        if (again) again.focus();
        return;
      }
      var ux = e.target.closest('[data-unextra]');
      if (ux) { L.removeExtra(U.today(), ux.getAttribute('data-unextra')); refresh(); var f = U.$('[data-extra] select', main); if (f) f.focus(); return; }
      if (e.target.closest('[data-act="add-words"]')) {
        var list = L.addTodayWords();
        if (!list.length) U.toast('No more words at this level. Add your own on the Vocabulary page.');
        else { L.markTask('words'); U.toast('Added ' + U.plural(list.length, 'word') + ' to review: ' + list.map(function (w) { return w.hz; }).join(' ')); }
        refresh();
      }
    });

    U.$('[data-extra]', main).addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target), min = Math.round(Number(fd.get('min')) || 0);
      if (min < 1 || min > 600) { U.toast('Enter minutes between 1 and 600.'); return; }
      var skill = String(fd.get('skill'));
      L.addExtra(U.today(), skill, min, String(fd.get('note') || '').trim());
      e.target.reset(); U.$('select', e.target).value = skill;
      refresh();
      U.toast('Logged ' + min + ' min of ' + D.skills[skill].en.toLowerCase() + '.');
    });

    var saveNote = U.debounce(function (v) { S.day().note = v; S.save(); }, 500);
    U.$('[data-note]', main).addEventListener('input', function (e) { saveNote(e.target.value); });
    U.$('[data-manual]', main).addEventListener('change', function (e) {
      var v = e.target.value.trim();
      S.day().manual = v === '' ? null : Math.max(0, Math.min(900, Number(v) || 0));
      S.day().goal = L.goal();
      S.save();
      refresh();
    });
  }

  function refresh() {
    U.$('[data-tasks]', root).innerHTML = tasksHtml();
    U.$('[data-progress]', root).innerHTML = progressHtml();
    U.$('[data-goal]', root).innerHTML = goalHtml();
    U.$('[data-extra-list]', root).innerHTML = extraListHtml();
    var wall = U.$('#h-wall', root).parentNode;
    wall.innerHTML = '<h2 class="h" id="h-wall">Practice sheet</h2>' + wallHtml();
    var facts = U.$('#h-facts', root).parentNode;
    facts.innerHTML = '<h2 class="h" id="h-facts">So far</h2>' + factsHtml();
    var m = U.$('[data-manual]', root);
    if (m && S.day().manual == null) m.placeholder = L.minutes(S.day());
  }

  XE.pages.today = { title: 'Today', render: render, leave: function () { writer = null; } };
})(window.XE);
