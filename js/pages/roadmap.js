/* 路线 Roadmap: six stages, exit checks, live counts. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data;

  function stageHtml(s) {
    var cur = S.state.profile.stage;
    var done = s.checks.filter(function (c) { return S.state.milestones[c.id]; }).length;
    var cls = s.id === cur ? ' current' : (s.id < cur ? ' passed' : '');
    var counts = XE.srs.counts();
    var live = '';
    if (s.id === cur) {
      live = '<p class="small muted">Right now: ' + counts.words.toLocaleString('en') + ' of ' + s.words.toLocaleString('en') + ' words in review, ' +
        L.learnedCount().toLocaleString('en') + ' of ' + s.chars.toLocaleString('en') + ' characters learned.</p>';
    }
    var res = s.focus.map(function (id) { var r = D.resourceIndex[id]; return r ? U.esc(r.name) : ''; }).filter(Boolean).join(', ');
    return '<li class="stage' + cls + '" id="stage-' + s.id + '">' +
      '<div class="stage-mark tzg" aria-hidden="true">' + (s.id < cur ? '<span lang="zh-CN">过</span>' : s.id) + '</div>' +
      '<div>' +
        '<h2>Stage ' + s.id + ': ' + U.esc(s.en) + '<span class="zh" lang="zh-CN">' + s.zh + '</span></h2>' +
        '<p class="when">' + U.esc(s.when) + '. About ' + s.words.toLocaleString('en') + ' words and ' + s.chars.toLocaleString('en') + ' characters by the end.' + (s.id === cur ? ' <b style="color:var(--jade)">You are here.</b>' : '') + '</p>' +
        '<p class="measure">' + U.esc(s.summary) + '</p>' + live +
        '<div class="stage-body">' +
          '<div><h3 class="h">You will be able to</h3><ul style="padding-left:1.2em;margin:0">' + s.canDo.map(function (x) { return '<li>' + U.esc(x) + '</li>'; }).join('') + '</ul>' +
            '<p class="small muted" style="margin-top:10px">Main resources: ' + res + '. <a href="#/resources">All resources</a></p></div>' +
          '<div><h3 class="h">Exit checks</h3><ul class="checks">' + s.checks.map(function (c) {
            var d = S.state.milestones[c.id];
            return '<li><input type="checkbox" id="m-' + c.id + '" data-m="' + c.id + '"' + (d ? ' checked' : '') + '><label for="m-' + c.id + '">' + U.esc(c.text) + (d ? ' <span class="done-date">' + U.esc(U.fmtShort(d)) + '</span>' : '') + '</label></li>';
          }).join('') + '</ul>' +
          '<div class="meter" aria-hidden="true"><span style="width:' + Math.round(done / s.checks.length * 100) + '%"></span></div>' +
          '<p class="small muted" style="margin-top:4px">' + done + ' of ' + s.checks.length + ' done</p>' +
          (s.id !== cur ? '<button class="btn sm quiet" type="button" data-stage="' + s.id + '">Make this my current stage</button>' : '') +
          '</div>' +
        '</div>' +
      '</div></li>';
  }

  function paint(main) {
    main.innerHTML = U.pageHead('路线', 'Roadmap', 'Six stages from sound reset to advanced. Tick each exit check when it is honestly true.') +
      '<p class="note" style="margin-bottom:30px">Move on when most exit checks are true, not when a date arrives. Optional HSK checks are thermometers, not goals.</p>' +
      '<ol class="stages">' + D.stages.map(stageHtml).join('') + '</ol>';
  }

  function render(main) {
    paint(main);

    main.addEventListener('change', function (e) {
      var id = e.target.getAttribute('data-m');
      if (!id) return;
      if (e.target.checked) S.state.milestones[id] = U.today(); else delete S.state.milestones[id];
      S.save();
      var li = e.target.closest('.stage'), sid = Number(li.id.replace('stage-', ''));
      li.outerHTML = stageHtml(D.stages[sid]);
      var again = U.$('#m-' + id, main); if (again) again.focus();
    });
    main.addEventListener('click', function (e) {
      var b = e.target.closest('[data-stage]');
      if (!b) return;
      var n = Number(b.getAttribute('data-stage'));
      S.state.profile.stage = n;
      var rec = S.day(); delete rec.charQueue; rec.goal = L.goal();
      S.save();
      U.toast('You are now on Stage ' + n + ': ' + D.stages[n].en + '. Today\'s plan has been updated.');
      paint(main);
      var el = U.$('#stage-' + n, main); if (el) el.scrollIntoView({ block: 'start' });
    });
  }

  XE.pages.roadmap = { title: 'Roadmap', render: render };
})(window.XE);
