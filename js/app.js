/* Router, navigation chrome, and start-up. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L;
  var current = null, currentName = null, renderedDay = null;
  /* Which sidebar item each page belongs to. */
  var SECTION = { review: 'practice', hanzi: 'practice', vocab: 'practice', speak: 'practice', read: 'practice', write: 'practice', work: 'practice', log: 'path', plan: 'resources' };

  function parse() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean).map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
    if (parts[0] === 'roadmap') parts[0] = 'path'; // old links
    var name = parts[0] && XE.pages[parts[0]] ? parts[0] : 'today';
    return { name: name, params: parts.slice(1) };
  }

  function render() {
    var r = parse();
    var page = XE.pages[r.name];
    if (current && current.leave) { try { current.leave(); } catch (e) { console.error(e); } }
    XE.speech.stop();
    var main = document.getElementById('main');
    var newSection = currentName !== r.name;
    // A fresh host per render, so listeners a page adds are discarded with it.
    main.innerHTML = '';
    var host = document.createElement('div');
    host.className = 'page page-' + r.name;
    main.appendChild(host);
    current = page; currentName = r.name; renderedDay = U.today();
    try { page.render(host, r.params); }
    catch (e) {
      console.error(e);
      host.innerHTML = '<p class="note warn">This page failed to load: ' + U.esc(e.message) + '. Your data is safe; try reloading.</p>';
    }
    document.title = (page.title || 'Today') + ' | 学而 Xué\'ér';
    var section = SECTION[r.name] || r.name;
    U.$$('[data-nav]').forEach(function (a) {
      var on = a.getAttribute('data-nav') === section;
      a.classList.toggle('on', on);
      if (a.getAttribute('data-nav') === r.name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (newSection) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
    closeRail();
  }

  function updateChrome() {
    var n = XE.srs.badge();
    U.$$('[data-due-badge]').forEach(function (el) {
      el.hidden = n === 0;
      el.textContent = el.classList.contains('due-mini') ? n + ' to review' : String(n);
      if (!el.classList.contains('due-mini')) el.setAttribute('aria-label', n + ' cards to review');
    });
    var left = L.tasks().filter(function (t) { return !t.bonus && (S.state.days[U.today()] || { tasks: {} }).tasks[t.id] == null; }).length;
    U.$$('[data-steps-badge]').forEach(function (el) {
      el.hidden = left === 0 || !S.state.profile.setup;
      el.textContent = el.classList.contains('due-mini') ? U.plural(left, 'step') + ' left today' : String(left);
      if (!el.classList.contains('due-mini')) el.setAttribute('aria-label', U.plural(left, 'step') + ' left today');
    });
    U.$$('[data-setup-only]').forEach(function (el) { el.hidden = !!S.state.profile.setup; });
    var ss = U.$('[data-save-state]');
    if (!ss) return;
    var b = S.state.backup, G = XE.sync, cls = '', text;
    if (G.busy) text = 'Syncing to GitHub';
    else if (G.ready()) {
      if (G.lastError) { cls = 'warn'; text = 'GitHub sync failed. Open backup'; }
      else if (G.dirty()) { cls = 'ok'; text = 'Saved here. Last GitHub sync ' + U.ago(b.lastSync); }
      else { cls = 'ok'; text = 'Synced to GitHub ' + U.ago(b.lastSync); }
    } else {
      var stale = !b.lastExport || (Date.now() - new Date(b.lastExport).getTime()) > 7 * 864e5;
      cls = stale ? 'warn' : 'ok';
      text = 'Saved in this browser. ' + (b.lastExport ? 'Backup ' + U.ago(b.lastExport) : 'No backup yet');
    }
    ss.className = 'save-state ' + cls;
    ss.innerHTML = '<span class="dot" aria-hidden="true"></span>' + U.esc(text);
  }

  /* Mobile navigation drawer */
  var rail, scrim, menuBtn;
  function openRail() { rail.classList.add('open'); scrim.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); var a = U.$('.nav a.on', rail) || U.$('.nav a', rail); if (a) a.focus(); }
  function closeRail() { if (!rail) return; rail.classList.remove('open'); scrim.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }

  function init() {
    S.load();
    L.buildCharInfo();
    XE.speech.init();
    XE.sync.startAuto();

    rail = U.$('#rail'); scrim = U.$('[data-scrim]'); menuBtn = U.$('.menu-btn');
    menuBtn.addEventListener('click', function () { if (rail.classList.contains('open')) closeRail(); else openRail(); });
    scrim.addEventListener('click', closeRail);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && rail.classList.contains('open')) { closeRail(); menuBtn.focus(); } });

    S.on(updateChrome);
    document.addEventListener('xe:sync', updateChrome);
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});

    if (!S.state.profile.setup && !location.hash) location.replace('#/start');
    window.addEventListener('hashchange', render);
    render();
    updateChrome();

    // Keep relative times fresh, and roll the Today page over at midnight.
    setInterval(function () {
      updateChrome();
      if (renderedDay !== U.today() && currentName === 'today') render();
    }, 60000);
  }

  XE.app = { render: render, updateChrome: updateChrome };
  init();
})(window.XE);
