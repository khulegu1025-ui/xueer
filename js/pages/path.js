/* 进度 Progress: the study wall, the destination, the six milestones, where you are, how fast you are going, and when you arrive. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, D = XE.data, G = XE.goal, L = XE.L;
  var MARK = ['音', '存', '活', '班', '工', '精'];
  var AREA = { life: 'Life', work: 'Work', skill: 'Skill' };
  var root = null;

  function num(n) { return Math.round(n).toLocaleString('en'); }
  function pctOf(v, t) { return t ? Math.max(0, Math.min(100, v / t * 100)) : 0; }

  /* ---------- Destination ---------- */
  function destHtml(snap) {
    var dest = D.destination, ov = G.overall(snap), st = G.status(snap), rate = G.rate();
    var eta = G.dateFor(dest.hours, snap.h.total, rate.perDay);
    return '<section class="dest-hero" aria-labelledby="h-dest">' +
      '<div><p class="dest-k" id="h-dest">Destination</p>' +
        '<p class="dest-zh" lang="zh-CN">' + U.esc(dest.zh) + '</p>' +
        '<p class="dest-en">' + U.esc(dest.en) + '</p>' +
        '<p class="dest-lvl">' + U.esc(dest.level) + '. ' + num(dest.hours) + ' hours of practice.</p></div>' +
      '<div class="dest-num"><b>' + (ov.pct < 10 ? ov.pct.toFixed(1) : Math.floor(ov.pct)) + '<small>%</small></b><span>of the way there</span>' +
        '<span class="pill ' + st.key + '">' + U.esc(st.label) + '</span>' +
        '<span class="dest-eta">Arrive around <b>' + U.esc(G.fmtMonth(eta)) + '</b><br><span class="muted small">' + (rate.source === 'pace' ? 'at your last 4 weeks\' pace' : 'at your planned ' + G.planned() + ' minutes a day') + '</span></span></div>' +
    '</section>';
  }

  /* ---------- The track ---------- */
  function trackHtml(snap) {
    var cur = S.state.profile.stage, rate = G.rate(), destId = D.destination.stage;
    var p = G.position(snap.h.total) / (D.stages.length - 1);
    return '<div class="track-wrap"><ol class="track" style="--p:' + p.toFixed(4) + '" aria-label="Milestones">' +
      '<li class="fill" aria-hidden="true"></li><li class="here" aria-hidden="true"><span>You: ' + G.fmtHours(snap.h.total) + ' h</span></li>' +
      D.stages.map(function (s) {
        var passed = s.id < cur, isCur = s.id === cur, isDest = s.id === destId;
        var when;
        if (passed) { var r = G.reached(s.id + 1); when = r ? 'Done ' + U.fmtShort(r) : 'Done'; }
        else { var d = G.dateFor(s.hours, snap.h.total, rate.perDay); when = snap.h.total >= s.hours ? 'Hours reached' : '~ ' + (d ? U.parseKey(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : '?'); }
        return '<li class="' + (passed ? 'passed' : '') + (isCur ? ' current' : '') + (isDest ? ' dest' : '') + '">' +
          '<a class="node' + (passed ? '' : ' tzg') + '" href="#stage-' + s.id + '" data-jump="' + s.id + '" lang="zh-CN" aria-label="Stage ' + s.id + ': ' + U.esc(s.en) + (isCur ? ', you are here' : '') + (isDest ? ', your destination' : '') + '">' + (passed ? '过' : MARK[s.id]) + '</a>' +
          '<span class="nm">' + U.esc(s.en) + '</span>' +
          '<span class="nz" lang="zh-CN">' + s.zh + '</span>' +
          '<span class="meta">' + num(s.hours) + ' h<br>' + U.esc(when) + '</span>' +
          (isCur ? '<span class="flag">You are here</span>' : isDest ? '<span class="flag dest">Your goal</span>' : '') +
        '</li>';
      }).join('') + '</ol></div>';
  }

  /* ---------- Measures for the current milestone ---------- */
  function row(label, sub, v, target, destT, unit, expected) {
    var w = pctOf(v, target);
    return '<div class="mrow"><div class="ml">' + U.esc(label) + (sub ? '<small>' + U.esc(sub) + '</small>' : '') + '</div>' +
      '<div class="bar" role="img" aria-label="' + U.esc(label) + ': ' + Math.round(w) + '% of this milestone"><span style="width:' + w.toFixed(1) + '%"></span>' +
        (expected != null ? '<i style="left:' + pctOf(expected, target).toFixed(1) + '%" title="Where the plan expected you today"></i>' : '') + '</div>' +
      '<div class="mv"><b>' + (unit === 'h' ? G.fmtHours(v) : num(v)) + '</b> / ' + num(target) + (unit ? ' ' + unit : '') + '<small>Goal: ' + num(destT) + (unit ? ' ' + unit : '') + '</small></div></div>';
  }

  function measuresHtml(snap) {
    var s = D.stages[S.state.profile.stage], dest = D.stages[D.destination.stage], ex = G.expected();
    var h = snap.h;
    return '<section class="section" aria-labelledby="h-now"><h2 class="h" id="h-now">Stage ' + s.id + ': ' + U.esc(s.en) + ' <span class="zh muted" lang="zh-CN" style="font-weight:400">' + s.zh + '</span></h2>' +
      '<p class="lede" style="margin-top:-6px">' + U.esc(s.goal) + '</p>' +
      '<div class="measures">' +
        row('Study time', 'all practice', h.total, s.hours, dest.hours, 'h', Math.min(ex.hours, s.hours)) +
        G.SKILLS.map(function (k) { return row(D.skills[k].en, D.skills[k].note, h[k], s.skills[k] || 0, dest.skills[k], 'h'); }).join('') +
        row('Words in review', '', snap.words, s.words, dest.words, '') +
        row('Characters learned', '', snap.chars, s.chars, dest.chars, '') +
      '</div>' +
      '<p class="small muted" style="margin-top:10px">Bars fill towards the end of this stage. The thin line on study time is where your plan expected you today. ' +
        (h.other > 0 ? G.fmtHours(h.other) + ' h logged as day totals count towards study time but no single skill. ' : '') +
        'Log practice outside this site on <a href="#/today">Today</a> so it counts.</p>' +
    '</section>';
  }

  /* ---------- Checks ---------- */
  function checkHtml(c, snap) {
    var done = G.isDone(c, snap), d = S.state.milestones[c.id];
    var auto = c.auto ? G.value(snap, c.auto.m) : null;
    var autoText = c.auto ? (c.auto.m === 'pairs' ? (snap.pairs.n >= 40 ? snap.pairs.pct + '% now' : snap.pairs.n + ' of 40 answers so far') : (c.auto.m === 'words' || c.auto.m === 'chars' ? num(auto) : G.fmtHours(auto) + ' h') + ' now') : '';
    return '<li class="' + (done ? 'is-done' : '') + '"><input type="checkbox" id="m-' + c.id + '" data-m="' + c.id + '"' + (done ? ' checked' : '') + (c.auto ? ' disabled' : '') + '>' +
      '<label for="m-' + c.id + '">' + U.esc(c.text) + ' <span class="area ' + c.area + '">' + AREA[c.area] + '</span>' +
      (c.auto ? ' <span class="done-date">Measured: ' + U.esc(autoText) + '</span>' : '') +
      (d ? ' <span class="done-date">' + U.esc(U.fmtShort(d)) + '</span>' : '') + '</label></li>';
  }

  function stageHtml(s, snap) {
    var cur = S.state.profile.stage, destId = D.destination.stage;
    var done = s.checks.filter(function (c) { return G.isDone(c, snap); }).length;
    var cls = s.id === cur ? ' current' : (s.id < cur ? ' passed' : '');
    var res = s.focus.map(function (id) { var r = D.resourceIndex[id]; return r ? U.esc(r.name) : ''; }).filter(Boolean).join(', ');
    var open = s.id === cur;
    return '<li class="stage' + cls + '" id="stage-' + s.id + '">' +
      '<div class="stage-mark tzg" aria-hidden="true">' + (s.id < cur ? '<span lang="zh-CN">过</span>' : '<span lang="zh-CN">' + MARK[s.id] + '</span>') + '</div>' +
      '<div><details' + (open ? ' open' : '') + '><summary>' +
        '<h2>Stage ' + s.id + ': ' + U.esc(s.en) + '<span class="zh" lang="zh-CN">' + s.zh + '</span>' + (s.id === destId ? ' <span class="pill dest">Destination</span>' : '') + '</h2>' +
        '<p class="when">' + U.esc(s.when) + ' at 90 minutes a day. ' + num(s.hours) + ' hours, ' + num(s.words) + ' words and ' + num(s.chars) + ' characters by the end. ' +
          done + ' of ' + s.checks.length + ' checks done.' + (s.id === cur ? ' <b style="color:var(--jade)">You are here.</b>' : '') + '</p>' +
        '<p class="measure">' + U.esc(s.summary) + '</p></summary>' +
        '<div class="stage-body">' +
          '<div><h3 class="h">You will be able to</h3><ul style="padding-left:1.2em;margin:0">' + s.canDo.map(function (x) { return '<li>' + U.esc(x) + '</li>'; }).join('') + '</ul>' +
            '<p class="small muted" style="margin-top:10px">Main resources: ' + res + '. <a href="#/resources">All resources</a></p></div>' +
          '<div><h3 class="h">Checks</h3><ul class="checks">' + s.checks.map(function (c) { return checkHtml(c, snap); }).join('') + '</ul>' +
            '<div class="meter" aria-hidden="true"><span style="width:' + Math.round(done / s.checks.length * 100) + '%"></span></div>' +
            '<p class="small muted" style="margin-top:4px">' + done + ' of ' + s.checks.length + ' done</p>' +
            (s.id !== cur ? '<button class="btn sm quiet" type="button" data-stage="' + s.id + '">Make this my current stage</button>' : '') +
          '</div>' +
        '</div></details></div></li>';
  }

  /* ---------- Pace ---------- */
  function paceHtml(snap) {
    var p = G.pace(28), planned = G.planned(), rate = G.rate(), dest = D.destination;
    var s = D.stages[S.state.profile.stage];
    var next = G.dateFor(s.hours, snap.h.total, rate.perDay);
    var atPace = p.days >= 7 && p.perDay >= 5 ? G.dateFor(dest.hours, snap.h.total, p.perDay) : null;
    var atPlan = G.dateFor(dest.hours, snap.h.total, planned);
    var td = S.state.profile.targetDate, need = '';
    if (td && td > U.today()) {
      var left = U.daysBetween(U.today(), td);
      var per = Math.max(0, (dest.hours - snap.h.total) * 60 / left);
      need = 'To be work-ready by <b>' + U.esc(U.fmtShort(td)) + '</b> you need about <b>' + num(per) + ' minutes a day</b>' + (per > 240 ? '. That is more than most people can keep up; consider a later date or living in Chinese.' : per > planned ? ', more than your plan of ' + planned + '. Raise your daily time on the <a href="#/plan">Daily plan</a>.' : ', within your plan of ' + planned + '.');
    } else if (td) need = 'Your target date has passed. Pick a new one.';
    return '<section class="section" aria-labelledby="h-pace"><h2 class="h" id="h-pace">Pace and dates</h2>' +
      '<ul class="facts">' +
        '<li><b>' + (p.days >= 1 ? num(p.perDay) + ' min a day' : 'No data yet') + '</b><span>Your average, last ' + U.plural(p.days, 'day') + '</span></li>' +
        '<li><b>' + planned + ' min a day</b><span>Your plan (' + U.esc(D.intensities[S.state.profile.intensity].label) + ')</span></li>' +
        '<li><b>' + U.esc(G.fmtMonth(next)) + '</b><span>End of Stage ' + s.id + ' (' + num(s.hours) + ' h)</span></li>' +
        '<li><b>' + U.esc(atPace ? G.fmtMonth(atPace) : 'After a week of data') + '</b><span>Work-ready at your pace</span></li>' +
        '<li><b>' + U.esc(G.fmtMonth(atPlan)) + '</b><span>Work-ready at your plan</span></li>' +
      '</ul>' +
      '<form class="row" data-target style="margin-top:20px;gap:12px;align-items:end"><label class="field">Work-ready by (optional)<input type="date" name="target" min="' + U.addDays(U.today(), 30) + '" value="' + U.esc(td || '') + '"></label>' +
        '<button class="btn sm" type="submit">Set date</button>' + (td ? '<button class="btn sm quiet" type="button" data-act="cleartarget">Clear</button>' : '') + '</form>' +
      (need ? '<p class="measure" style="margin-top:10px">' + need + '</p>' : '<p class="small muted measure" style="margin-top:10px">' + U.esc(dest.why) + '</p>') +
    '</section>';
  }

  /* ---------- Page ---------- */
  /* The study wall: one square per day for the last 26 weeks. */
  function wallHtml() {
    var today = U.today(), weeks = 26;
    var dow = (U.parseKey(today).getDay() + 6) % 7; // Monday = 0
    var start = U.addDays(today, -dow - (weeks - 1) * 7);
    var html = '', prevMonth = -1, studied = 0;
    for (var w = 0; w < weeks; w++) {
      var colStart = U.addDays(start, w * 7);
      var m = U.parseKey(colStart).getMonth(), label = '';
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
      [U.hours(t.minutes), 'total study time'], [t.days, 'days studied'], [L.streak() + ' days', 'current streak, longest ' + L.longest()],
      [c.words, 'words in review'], [L.learnedCount(), 'characters learned'], [c.mature, 'cards you know well'],
      [(S.state.journal || []).filter(function (j) { return !j.deleted; }).length, 'journal entries']
    ];
    return '<ul class="facts" style="margin-top:22px">' + items.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul>';
  }

  function paint() {
    var snap = G.snapshot();
    G.syncAuto(snap);
    var cur = D.stages[S.state.profile.stage];
    var curChecks = cur.checks.filter(function (c) { return !G.isDone(c, snap); });
    root.innerHTML = U.pageHead('进度', 'Progress', 'Where you are going, where you are now, and when you will get there.') +
      destHtml(snap) +
      '<section class="section" aria-labelledby="h-wall"><div class="spread"><h2 class="h" id="h-wall">Practice sheet</h2><a class="small" href="#/log">History and past days</a></div>' + wallHtml() + factsHtml() + '</section>' +
      trackHtml(snap) + measuresHtml(snap) +
      '<section class="section" aria-labelledby="h-todo"><h2 class="h" id="h-todo">Still to do in this stage</h2>' +
        (curChecks.length ? '<ul class="checks measure">' + curChecks.map(function (c) { return checkHtml(c, snap); }).join('') + '</ul>' : '<p>Every check in this stage is done. Move on when it feels true: <button class="btn sm primary" type="button" data-stage="' + Math.min(cur.id + 1, D.stages.length - 1) + '">Start Stage ' + Math.min(cur.id + 1, D.stages.length - 1) + '</button></p>') +
        '<p class="small muted" style="margin-top:10px">Tick a check when it is honestly true. Measured checks tick themselves. Career steps for the job search are on <a href="#/work/career">Work &amp; life</a>.</p></section>' +
      paceHtml(snap) +
      '<section class="section" aria-labelledby="h-all"><h2 class="h" id="h-all">All stages</h2>' +
        '<p class="note" style="margin-bottom:26px">Move on when most checks are true, not when a date arrives. Dates are estimates from your hours.</p>' +
        '<ol class="stages">' + D.stages.map(function (s) { return stageHtml(s, snap); }).join('') + '</ol></section>';
  }

  function render(main) {
    root = main;
    paint();

    main.addEventListener('change', function (e) {
      var id = e.target.getAttribute('data-m');
      if (!id) return;
      if (e.target.checked) S.state.milestones[id] = U.today(); else delete S.state.milestones[id];
      S.save();
      var y = window.scrollY;
      paint();
      window.scrollTo(0, y);
      var again = U.$('#m-' + id, main); if (again) again.focus();
    });
    main.addEventListener('click', function (e) {
      var j = e.target.closest('[data-jump]');
      if (j) {
        e.preventDefault();
        var st = U.$('#stage-' + j.getAttribute('data-jump'), main);
        if (st) { var d = U.$('details', st); if (d) d.open = true; st.scrollIntoView({ block: 'start', behavior: U.reducedMotion() ? 'auto' : 'smooth' }); }
        return;
      }
      if (e.target.closest('[data-act="cleartarget"]')) { S.state.profile.targetDate = ''; S.save(); paint(); return; }
      var b = e.target.closest('[data-stage]');
      if (!b) return;
      var n = Number(b.getAttribute('data-stage'));
      G.setStage(n);
      U.toast('You are now on Stage ' + n + ': ' + D.stages[n].en + '. Today\'s plan has been updated.');
      paint();
      var el = U.$('#stage-' + n, main); if (el) el.scrollIntoView({ block: 'start' });
    });
    main.addEventListener('submit', function (e) {
      if (!e.target.hasAttribute('data-target')) return;
      e.preventDefault();
      var v = String(new FormData(e.target).get('target') || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v <= U.today()) { U.toast('Pick a date in the future.'); return; }
      S.state.profile.targetDate = v; S.save();
      var y = window.scrollY; paint(); window.scrollTo(0, y);
      U.toast('Target date saved.');
    });
  }

  XE.pages.path = { title: 'Progress', render: render };
})(window.XE);
