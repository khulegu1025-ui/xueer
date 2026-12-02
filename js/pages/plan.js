/* 计划 Daily plan: routine per stage and intensity, the 14-day reset, weekly rhythm, long-term strategy. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data;
  var view = { stage: null };

  function routineHtml(stage) {
    var p = S.state.profile;
    var tasks = L.tasks(stage, p.intensity), i = 0;
    return '<ol class="tasks">' + tasks.map(function (t) {
      return '<li class="task' + (t.bonus ? ' bonus' : '') + '" style="grid-template-columns: 44px minmax(0,1fr) auto">' +
        '<span class="task-check" aria-hidden="true" style="cursor:default"></span>' +
        '<div><h3>' + (t.bonus ? '' : '<span class="num">' + (++i) + '</span>') + U.esc(t.title) + '</h3><p>' + U.esc(t.how) + '</p></div>' +
        '<div class="task-side"><span class="task-min">' + (t.bonus ? 'optional' : t.minutes + ' min') + '</span>' +
        (t.go && t.go !== 'words' ? '<a class="btn sm quiet" href="' + t.go + '">' + U.esc(t.goLabel) + '</a>' : '') + '</div></li>';
    }).join('') + '</ol>';
  }

  function resetHtml() {
    return '<section class="section" aria-labelledby="h-reset"><h2 class="h" id="h-reset">The 14-day sound reset</h2>' +
      '<p class="measure muted">One lesson a day for Stage 0. Tick each day when done. If a day feels easy, still do its drill: the point is automatic, not just familiar.</p>' +
      '<ol class="reset">' + D.reset.map(function (r) {
        var d = S.state.reset[r.d];
        return '<li class="' + (d ? 'done' : '') + '"><span class="dnum tzg">' + r.d + '</span><div>' +
          '<h3>' + U.esc(r.title) + '</h3><p>' + U.esc(r.do) + '</p>' +
          '<div class="row"><a class="btn sm quiet" href="' + r.tool + '">Open the tool</a>' +
          '<label class="check-row small"><input type="checkbox" data-reset="' + r.d + '"' + (d ? ' checked' : '') + '> Done' + (d ? ' on ' + U.esc(U.fmtShort(d)) : '') + '</label></div>' +
        '</div></li>';
      }).join('') + '</ol></section>';
  }

  function defs(list) {
    return '<dl class="defs">' + list.map(function (x) { return '<dt>' + U.esc(x.t || x.day) + '</dt><dd>' + U.esc(x.d || x.what) + '</dd>'; }).join('') + '</dl>';
  }

  function paint(main) {
    var p = S.state.profile;
    var stage = view.stage == null ? p.stage : view.stage;
    var s = D.stages[stage];
    main.innerHTML = U.pageHead('计划', 'Daily plan', 'What to do every day, in what order, and why.') +
      '<div class="toolbar"><span class="muted small">Stage</span><div class="chips">' + D.stages.map(function (x) {
        return '<button class="chip" type="button" data-view="' + x.id + '" aria-pressed="' + (x.id === stage) + '">' + x.id + ' ' + U.esc(x.en) + (x.id === p.stage ? ' (you)' : '') + '</button>';
      }).join('') + '</div></div>' +
      '<div class="toolbar"><span class="muted small">Intensity</span><div class="seg">' + Object.keys(D.intensities).map(function (k) {
        return '<label><input type="radio" name="int" value="' + k + '"' + (p.intensity === k ? ' checked' : '') + '><span>' + D.intensities[k].label + '</span></label>';
      }).join('') + '</div><span class="muted small">' + U.esc(D.intensities[p.intensity].note) + '</span></div>' +

      '<section aria-labelledby="h-routine"><div class="spread"><h2 class="h" id="h-routine">Stage ' + s.id + ' routine: about ' + L.goal(stage, p.intensity) + ' minutes</h2>' +
        (stage === p.stage ? '<a class="small" href="#/today">Do it on the Today page</a>' : '') + '</div>' +
        '<p class="measure muted">Do the blocks in this order. Reviews come first because they are due today; listening comes in the middle so you are fresh for it.</p>' +
        routineHtml(stage) + '</section>' +

      (stage === 0 ? resetHtml() : '') +

      '<section class="section" aria-labelledby="h-week"><h2 class="h" id="h-week">The week</h2>' + defs(D.week) + '</section>' +
      '<section class="section" aria-labelledby="h-rules"><h2 class="h" id="h-rules">Rules for real life</h2>' + defs(D.rules) + '</section>' +
      '<section class="section" aria-labelledby="h-long"><h2 class="h" id="h-long">Long-term strategy</h2>' +
        '<p class="measure muted">Daily work is above. These are the things that steer it over months.</p>' + defs(D.longTerm) + '</section>';
  }

  function render(main, params) {
    view.stage = params[0] != null && D.stages[Number(params[0])] ? Number(params[0]) : null;
    paint(main);
    main.addEventListener('click', function (e) {
      var b = e.target.closest('[data-view]');
      if (b) { view.stage = Number(b.getAttribute('data-view')); paint(main); var c = U.$('[data-view="' + view.stage + '"]', main); if (c) c.focus(); }
    });
    main.addEventListener('change', function (e) {
      if (e.target.name === 'int') {
        S.state.profile.intensity = e.target.value;
        S.day().goal = L.goal();
        S.save();
        paint(main);
        U.toast('Daily intensity set to ' + D.intensities[e.target.value].label.toLowerCase() + '.');
        var r = U.$('input[name="int"][value="' + e.target.value + '"]', main); if (r) r.focus();
      }
      var rd = e.target.getAttribute('data-reset');
      if (rd) {
        if (e.target.checked) { S.state.reset[rd] = U.today(); L.markTask('sounds'); } else delete S.state.reset[rd];
        S.save();
        paint(main);
        var cb = U.$('[data-reset="' + rd + '"]', main); if (cb) cb.focus();
      }
    });
  }

  XE.pages.plan = { title: 'Daily plan', render: render };
})(window.XE);
