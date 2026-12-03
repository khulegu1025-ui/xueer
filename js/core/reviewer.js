/* A review session that can run anywhere: on the Review page, or as a step inside Today.
   XE.reviewer.mount(host, { onFinish(summary), onQuit() }) returns { destroy }. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, R = XE.srs;
  var KIND = { w: 'Word: read it aloud', p: 'Say it in Chinese', c: 'Character: write it from memory' };
  var GRADES = [[1, 'Again', 'again'], [2, 'Hard', ''], [3, 'Good', ''], [4, 'Easy', '']];

  function blanked(c, words) {
    return words.slice(0, 4).map(function (w) { return w.split(c).join('＿'); }).join('　');
  }

  function mount(host, opts) {
    opts = opts || {};
    var q = R.queue();
    var sess = { queue: q, shown: false, done: 0, started: Date.now(), total: q.length, again: 0 };
    var pad = null, alive = true;

    function current() { return S.state.cards[sess.queue[0]]; }

    function showCard() {
      if (pad) { pad.destroy(); pad = null; }
      var c = current();
      if (!c) return finish();
      sess.shown = false;
      var front;
      if (c.kind === 'w') front = '<span class="zh rv-front" lang="zh-CN">' + U.esc(c.hz) + '</span>';
      else if (c.kind === 'p') front = '<span class="rv-front en">' + U.esc(c.en) + '</span>';
      else {
        var info = L.charInfo[c.hz] || {};
        front = '<span class="py" style="font-size:var(--s3)">' + U.esc(c.py) + '</span><span class="rv-extra" style="font-size:var(--s1)">' + U.esc(c.en) + '</span>' +
          (info.words && info.words.length ? '<span class="zh" lang="zh-CN" style="font-size:1.6rem;color:var(--ink-2)">' + U.esc(blanked(c.hz, info.words)) + '</span>' : '') +
          '<div class="rv-pad" data-pad></div>';
      }
      var pct = sess.total ? Math.round(sess.done / (sess.done + sess.queue.length) * 100) : 0;
      host.innerHTML = '<div class="review-stage">' +
        '<div class="rv-top"><span>' + sess.queue.length + ' left</span><span class="bar thin" aria-hidden="true"><span style="width:' + pct + '%"></span></span><span>' + sess.done + ' done</span><button class="linkish" type="button" data-rv-quit>' + (opts.quitLabel || 'End session') + '</button></div>' +
        '<div class="rv-card" aria-live="polite"><span class="rv-kind">' + KIND[c.kind] + (c.state === 'new' ? ', new card' : '') + '</span>' + front + '<div data-ans></div></div>' +
        '<div data-actions><button class="btn primary" type="button" data-rv-reveal style="margin-top:18px;min-width:220px">Reveal <span class="kbd">Space</span></button></div>' +
      '</div>';
      if (c.kind === 'c') {
        var box = U.$('[data-pad]', host);
        pad = XE.charKit.pad(box, c.hz, { size: 180, start: 'none' });
        var st = U.$('.wp-status', box); if (st) st.textContent = 'Write it from memory, then reveal. Each stroke is checked as you draw.';
        var outline = U.$('[data-wp="trace"]', box); if (outline) outline.remove();
        var w = U.$('[data-wp="watch"]', box); if (w) w.remove();
      }
      var rb = U.$('[data-rv-reveal]', host); if (rb && opts.focus !== false) rb.focus({ preventScroll: true });
    }

    function reveal() {
      if (sess.shown) return;
      sess.shown = true;
      var c = current();
      var ans = U.$('[data-ans]', host);
      var info = L.charInfo[c.hz] || {};
      var html = '<div class="rv-ans">';
      if (c.kind !== 'w') html += U.hz(c.hz, c.py);
      html += U.py(c.py) + (c.kind !== 'p' ? '<span class="en">' + U.esc(c.en) + '</span>' : '') + '</div>' +
        '<div class="row" style="justify-content:center">' + U.speakBtn(c.hz, null, null, c.py) + '</div>';
      if (c.kind === 'c') {
        if (info.words && info.words.length) html += '<p class="rv-extra zh" lang="zh-CN">' + U.esc(info.words.slice(0, 5).join('　')) + '</p>';
        html += XE.charKit.html(c.hz, { compact: true });
      }
      if (c.kind === 'w' && Array.from(c.hz).length === 1) html += XE.charKit.html(c.hz, { compact: true });
      ans.innerHTML = html;
      XE.charKit.paint(ans);
      if (c.kind === 'w') { var f = U.$('.rv-front', host); if (f) f.outerHTML = U.hz(c.hz, c.py, 'rv-front'); }
      if (S.state.profile.autoplay) XE.speech.speak(c.hz, { py: c.py });

      U.$('[data-actions]', host).innerHTML = '<div class="grades">' + GRADES.map(function (g) {
        var ivl = R.schedule(c, g[0]).ivl;
        return '<button class="btn ' + g[2] + '" type="button" data-rv-grade="' + g[0] + '">' + g[1] + ' <small>' + R.label(ivl) + ' <span class="kbd">' + g[0] + '</span></small></button>';
      }).join('') + '</div>';
      U.$('[data-rv-grade="3"]', host).focus({ preventScroll: true });
    }

    function grade(g) {
      if (!sess.shown) return;
      var c = current();
      var again = R.grade(c, g);
      sess.done++;
      sess.queue.shift();
      if (again) { sess.again++; sess.queue.splice(Math.min(sess.queue.length, 3), 0, c.id); }
      showCard();
    }

    function finish() {
      var mins = Math.max(1, Math.round((Date.now() - sess.started) / 60000));
      L.markTask('review');
      var summary = { done: sess.done, again: sess.again, minutes: mins };
      destroy();
      if (opts.onFinish) opts.onFinish(summary);
    }

    function onClick(e) {
      if (e.target.closest('[data-rv-reveal]')) return reveal();
      var g = e.target.closest('[data-rv-grade]');
      if (g) return grade(Number(g.getAttribute('data-rv-grade')));
      if (e.target.closest('[data-rv-quit]')) {
        var summary = { done: sess.done, again: sess.again, quit: true };
        destroy();
        if (opts.onQuit) opts.onQuit(summary);
      }
    }
    function onKey(e) {
      if (!alive || !host.isConnected) return;
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (!sess.shown && (e.key === ' ' || e.key === 'Enter') && !e.target.closest('button:not([data-rv-reveal])')) { e.preventDefault(); reveal(); }
      else if (sess.shown && /^[1-4]$/.test(e.key)) { e.preventDefault(); grade(Number(e.key)); }
    }
    function destroy() {
      if (!alive) return;
      alive = false;
      host.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      if (pad) { pad.destroy(); pad = null; }
    }

    host.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    if (!q.length) { finish(); return { destroy: destroy }; }
    showCard();
    return { destroy: destroy };
  }

  XE.reviewer = { mount: mount };
})(window.XE);
