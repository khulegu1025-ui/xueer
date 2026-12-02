/* 资源 Resources: what to watch, read and use at each stage, and why. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, D = XE.data;
  var f = { stage: null, type: 'all' };
  var STATUS = [['', 'Not started'], ['using', 'Using now'], ['done', 'Finished'], ['skip', 'Not for me']];

  function link(r) {
    if (r.url) return { href: r.url, label: 'Open site' };
    return { href: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(r.yt), label: 'Find on YouTube' };
  }
  function stagesText(st) {
    if (!st.length) return '';
    return st.length === 1 ? 'Stage ' + st[0] : 'Stages ' + st[0] + ' to ' + st[st.length - 1];
  }

  function itemHtml(r) {
    var l = link(r), s = S.state.resources[r.id] || '';
    return '<article class="res" id="res-' + r.id + '"><div>' +
      '<h3>' + U.esc(r.name) + '<span class="type">' + U.esc(D.resourceTypes[r.type] || r.type) + ', ' + stagesText(r.stages) + '</span></h3>' +
      '<p>' + U.esc(r.what) + '</p><p><b>Why:</b> ' + U.esc(r.why) + '</p><p><b>How to use it:</b> ' + U.esc(r.how) + '</p></div>' +
      '<div class="res-side"><a class="btn sm" href="' + U.esc(l.href) + '" target="_blank" rel="noopener noreferrer">' + l.label + '</a>' +
      '<select data-status="' + r.id + '" aria-label="Status for ' + U.esc(r.name) + '">' + STATUS.map(function (x) {
        return '<option value="' + x[0] + '"' + (x[0] === s ? ' selected' : '') + '>' + x[1] + '</option>';
      }).join('') + '</select></div></article>';
  }

  function listHtml() {
    var list = D.resources.filter(function (r) {
      if (f.stage != null && r.stages.indexOf(f.stage) < 0) return false;
      if (f.type !== 'all' && r.type !== f.type) return false;
      return true;
    });
    if (!list.length) return '<p class="muted">Nothing for this combination. Try "All types".</p>';
    return list.map(itemHtml).join('');
  }

  function lineupHtml() {
    var using = D.resources.filter(function (r) { return S.state.resources[r.id] === 'using'; });
    if (!using.length) return '<p class="muted small">Mark two or three things as "Using now" and they will show here. Fewer, used daily, beats many, used once.</p>';
    return '<ul class="ruled">' + using.map(function (r) {
      var l = link(r);
      return '<li class="spread"><span><b>' + U.esc(r.name) + '</b> <span class="small muted">' + U.esc(D.resourceTypes[r.type]) + '</span></span><a class="small" href="' + U.esc(l.href) + '" target="_blank" rel="noopener noreferrer">' + l.label + '</a></li>';
    }).join('') + '</ul>';
  }

  function paint(main) {
    var cur = S.state.profile.stage;
    var types = Object.keys(D.resourceTypes).filter(function (t) { return D.resources.some(function (r) { return r.type === t; }); });
    main.innerHTML = U.pageHead('资源', 'Resources', 'Channels, podcasts, readers, apps and people, chosen for each stage, with how to use each one.') +
      '<p class="measure muted">YouTube links open a search for the channel, because channel addresses change. Check that the channel name matches before you subscribe.</p>' +
      '<section aria-labelledby="h-lineup" style="margin-bottom:30px;max-width:760px"><h2 class="h" id="h-lineup">Your lineup</h2><div data-lineup>' + lineupHtml() + '</div></section>' +
      '<div class="toolbar"><span class="small muted">Stage</span><div class="chips">' +
        '<button class="chip" type="button" data-st="all" aria-pressed="' + (f.stage == null) + '">All</button>' +
        D.stages.map(function (s) { return '<button class="chip" type="button" data-st="' + s.id + '" aria-pressed="' + (f.stage === s.id) + '">' + s.id + (s.id === cur ? ' (you)' : '') + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="toolbar"><span class="small muted">Type</span><div class="chips">' +
        '<button class="chip" type="button" data-ty="all" aria-pressed="' + (f.type === 'all') + '">All types</button>' +
        types.map(function (t) { return '<button class="chip" type="button" data-ty="' + t + '" aria-pressed="' + (f.type === t) + '">' + U.esc(D.resourceTypes[t]) + '</button>'; }).join('') +
      '</div></div>' +
      '<div data-list>' + listHtml() + '</div>';
  }

  function render(main) {
    if (f.stage === null && !f._init) { f.stage = S.state.profile.stage; f._init = true; }
    paint(main);
    main.addEventListener('click', function (e) {
      var st = e.target.closest('[data-st]'), ty = e.target.closest('[data-ty]');
      if (!st && !ty) return;
      if (st) { var v = st.getAttribute('data-st'); f.stage = v === 'all' ? null : Number(v); }
      if (ty) f.type = ty.getAttribute('data-ty');
      paint(main);
      var sel = st ? '[data-st="' + st.getAttribute('data-st') + '"]' : '[data-ty="' + ty.getAttribute('data-ty') + '"]';
      var b = U.$(sel, main); if (b) b.focus();
    });
    main.addEventListener('change', function (e) {
      var id = e.target.getAttribute('data-status');
      if (!id) return;
      if (e.target.value) S.state.resources[id] = e.target.value; else delete S.state.resources[id];
      S.save();
      U.$('[data-lineup]', main).innerHTML = lineupHtml();
    });
  }

  XE.pages.resources = { title: 'Resources', render: render };
})(window.XE);
