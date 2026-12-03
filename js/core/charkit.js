/* Character kit: why a character means what it means (its parts, and which part gives meaning or sound),
   the character drawn with each part in its own colour, and a writing pad that checks every stroke. */
(function (XE) {
  'use strict';
  var U = XE.U, D = XE.data, L = XE.L;
  var K = {};
  var NS = 'http://www.w3.org/2000/svg';
  var PART_VARS = ['--part-a', '--part-b', '--part-c'];
  var LAYOUT = {
    '⿰': 'left and right', '⿱': 'top and bottom', '⿲': 'left, middle and right', '⿳': 'top, middle and bottom',
    '⿴': 'one part inside a frame', '⿵': 'a frame open at the bottom', '⿶': 'a frame open at the top',
    '⿷': 'a frame open on the right', '⿸': 'wrapped from the top left', '⿹': 'wrapped from the top right',
    '⿺': 'wrapped from the bottom left', '⿻': 'overlapping parts'
  };

  function first(s) { return String(s || '').split(/[;,]/)[0].trim(); }

  /* What one part means and sounds like. Curated component names first, then word lists, then the dictionary. */
  K.partInfo = function (p) {
    var comp = (D.components || []).filter(function (c) { return c.c === p; })[0];
    var info = L.charInfo[p] || {};
    var e = (D.ety || {})[p] || {};
    var py = (comp && comp.py) || info.py || first(e.p);
    var en = (comp && comp.en) || info.en || first(e.e);
    return { c: p, py: py || '', en: en || '' };
  };

  /* Everything known about how c is built. */
  K.info = function (c) {
    var e = (D.ety || {})[c] || null, core = (D.coreIndex || {})[c], info = L.charInfo[c] || {};
    var out = {
      c: c, py: info.py || (e ? first(e.p) : ''), en: info.en || (e ? e.e : '') || '',
      type: e ? e.t || '' : '', hint: e ? e.h || '' : '', layout: e && e.o ? LAYOUT[e.o] || '' : '',
      hook: core ? core.hook : '', coreParts: core ? core.parts : '', parts: [], k: e ? e.k || '' : ''
    };
    if (e && e.q) {
      out.parts = e.q.map(function (q, i) {
        var glyphs = Array.from(q);
        var role = '';
        if (e.t === 's') role = e.m && q.indexOf(e.m) >= 0 ? 'meaning' : (e.s && q.indexOf(e.s) >= 0 ? 'sound' : '');
        else if (e.t === 'i') role = 'meaning';
        var pi = glyphs.length === 1 ? K.partInfo(q) : { c: q, py: '', en: glyphs.map(function (g) { return K.partInfo(g).en; }).filter(Boolean).join(' + ') };
        return { c: q, py: pi.py, en: pi.en, role: role, color: PART_VARS[i] || PART_VARS[2] };
      });
    }
    return out;
  };

  /* One plain sentence on why the character means what it means. */
  K.why = function (x) {
    var m = x.parts.filter(function (p) { return p.role === 'meaning'; })[0];
    var s = x.parts.filter(function (p) { return p.role === 'sound'; })[0];
    if (x.type === 's' && m && s) {
      var same = s.py && x.py && U.stripTones(s.py) === U.stripTones(x.py);
      return m.c + ' (' + (m.en || 'its meaning') + ') says what it is about. ' + s.c + ' (' + s.py + ') gives the sound' +
        (same ? (s.py === x.py ? ': it is said exactly the same.' : ': same syllable, different tone.') : ': a sound hint, close but not exact, because pronunciations have shifted over the centuries.');
    }
    if (x.type === 'i') return 'Both parts carry meaning, and together they make the idea' + (x.hint ? ': ' + x.hint.replace(/\.$/, '') + '.' : '.');
    if (x.type === 'g') return 'It began as a drawing' + (x.hint ? ': ' + x.hint.replace(/\.$/, '').replace(/^./, function (ch) { return ch.toLowerCase(); }) + '.' : ' of the thing itself.');
    if (x.parts.length) return 'Built from ' + x.parts.map(function (p) { return p.c; }).join(' and ') + (x.hint ? '. ' + x.hint : '.');
    return x.hint || '';
  };

  var TYPE = { g: 'Picture', i: 'Meaning + meaning', s: 'Meaning + sound' };
  var ROLE = { meaning: 'meaning', sound: 'sound' };

  /* The visual equation: parts (each in its colour) = character, then why. opts.compact for review cards. */
  K.html = function (c, opts) {
    opts = opts || {};
    var x = K.info(c);
    if (!x.parts.length && !x.hint && !x.hook) return '';
    var eq = '';
    if (x.parts.length) {
      eq = '<div class="ck-eq" role="img" aria-label="' + U.esc(x.parts.map(function (p) { return p.c + (p.en ? ' ' + p.en : ''); }).join(' plus ') + ' makes ' + c) + '">' +
        x.parts.map(function (p, i) {
          return (i ? '<span class="ck-op" aria-hidden="true">+</span>' : '') +
            '<span class="ck-part" style="--pc:var(' + p.color + ')"><span class="ck-glyph zh" lang="zh-CN">' + U.esc(p.c) + '</span>' +
            '<span class="ck-en">' + U.esc(p.en || '?') + '</span>' + (p.py ? '<span class="ck-py">' + U.esc(p.py) + '</span>' : '') +
            (p.role ? '<span class="ck-role ' + p.role + '">' + ROLE[p.role] + '</span>' : '') + '</span>';
        }).join('') +
        '<span class="ck-op" aria-hidden="true">=</span>' +
        '<span class="ck-result"><span class="ck-svg" data-ck-color="' + U.esc(c) + '"><span class="zh" lang="zh-CN">' + U.esc(c) + '</span></span>' +
        '<span class="ck-en">' + U.esc(first(x.en) || '') + '</span></span></div>';
    }
    var why = K.why(x);
    return '<div class="ck' + (opts.compact ? ' compact' : '') + '">' + eq +
      '<p class="ck-why">' + (x.type ? '<b>' + TYPE[x.type] + '.</b> ' : '') + U.esc(why) + '</p>' +
      (x.hook && !opts.compact ? '<p class="ck-hook"><b>Memory hook.</b> ' + U.esc(x.hook) + '</p>' : '') +
      (x.layout && !opts.compact ? '<p class="ck-meta">Shape: ' + U.esc(x.layout) + '. Colours show which strokes belong to which part.</p>' : '') +
      '</div>';
  };

  /* Draw the character with each part's strokes in that part's colour, into every [data-ck-color] in host. */
  K.paint = function (host) {
    if (!window.HanziWriter) return;
    U.$$('[data-ck-color]', host).forEach(function (box) {
      var c = box.getAttribute('data-ck-color'), e = (D.ety || {})[c];
      if (!e || !e.k) return;
      HanziWriter.loadCharacterData(c).then(function (data) {
        if (!box.isConnected) return;
        var size = 88, tf = HanziWriter.getScalingTransform(size, size, 4).transform;
        var svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
        svg.setAttribute('aria-hidden', 'true');
        var g = document.createElementNS(NS, 'g'); g.setAttribute('transform', tf); svg.appendChild(g);
        data.strokes.forEach(function (d, i) {
          var p = document.createElementNS(NS, 'path');
          var part = e.k.charAt(i);
          p.setAttribute('d', d);
          p.setAttribute('fill', part === '-' || part === '' ? U.cssVar('--ink') : U.cssVar(PART_VARS[Number(part)] || '--ink'));
          g.appendChild(p);
        });
        box.innerHTML = '';
        box.appendChild(svg);
      }).catch(function () { /* keep the plain character */ });
    });
  };

  /* ---------- Writing pad with instant feedback ----------
     K.pad(host, c, { size, onResult({ mistakes, ok, strokes }), start: 'watch' | 'write' })
     Returns { destroy, write, watch }. */
  K.pad = function (host, c, opts) {
    opts = opts || {};
    var size = opts.size || 240, writer = null, n = 0, alive = true;
    host.innerHTML = '<div class="wp">' +
      '<div class="wp-pad mzg" style="width:' + size + 'px;height:' + size + 'px" role="img" aria-label="Writing pad for ' + U.esc(c) + '"></div>' +
      '<div class="wp-side">' +
        '<ol class="wp-dots" aria-label="Strokes"></ol>' +
        '<p class="wp-status" aria-live="polite">Watch it once, then write it from memory. Each stroke is checked as you draw.</p>' +
        '<div class="row">' +
          '<button class="btn sm" type="button" data-wp="watch">Watch</button>' +
          '<button class="btn sm primary" type="button" data-wp="write">Write from memory</button>' +
          '<button class="btn sm quiet" type="button" data-wp="trace">Trace</button>' +
        '</div>' +
      '</div></div>';
    var padEl = U.$('.wp-pad', host), dots = U.$('.wp-dots', host), status = U.$('.wp-status', host);

    function say(msg, cls) { status.textContent = msg; status.className = 'wp-status' + (cls ? ' ' + cls : ''); }
    function paintDots(state) {
      dots.innerHTML = '';
      for (var i = 0; i < n; i++) {
        var li = document.createElement('li');
        li.className = state[i] || '';
        li.title = 'Stroke ' + (i + 1);
        dots.appendChild(li);
      }
    }

    if (!window.HanziWriter) {
      padEl.innerHTML = '<span class="zh wp-fallback" lang="zh-CN">' + U.esc(c) + '</span>';
      say('The stroke checker did not load. Check your connection and reload. You can still write it on paper.', 'bad');
      return { destroy: function () {}, write: function () {}, watch: function () {} };
    }

    writer = HanziWriter.create(padEl, c, {
      width: size, height: size, padding: 14, showOutline: true, showCharacter: false,
      strokeColor: U.cssVar('--ink'), radicalColor: U.cssVar('--part-a'), outlineColor: U.cssVar('--line'),
      drawingColor: U.cssVar('--ink'), highlightColor: U.cssVar('--jade'), drawingWidth: 9,
      strokeAnimationSpeed: 1.1, delayBetweenStrokes: 180,
      onLoadCharDataSuccess: function (data) {
        n = data.strokes.length; paintDots([]);
        if (opts.start === 'write') write(); else if (opts.start !== 'none' && !U.reducedMotion()) watch();
      },
      onLoadCharDataError: function () { say('No stroke data for ' + c + '. Write it on paper instead.', 'bad'); }
    });

    function watch() {
      if (!writer) return;
      try { writer.cancelQuiz(); } catch (e) { /* not quizzing */ }
      writer.showOutline();
      say('Watch the order and direction of each stroke.');
      writer.animateCharacter();
    }

    function quiz(trace) {
      if (!writer) return;
      try { writer.cancelQuiz(); } catch (e) { /* not quizzing */ }
      var state = [], misses = 0;
      paintDots(state);
      if (trace) writer.showOutline(); else writer.hideOutline();
      writer.hideCharacter();
      say(trace ? 'Trace over the outline.' : 'Write it from memory. Stroke 1 of ' + n + '.');
      writer.quiz({
        showHintAfterMisses: trace ? 1 : 2, leniency: 1.15, highlightOnComplete: true,
        onMistake: function (d) {
          misses++;
          state[d.strokeNum] = 'miss'; paintDots(state);
          say('Stroke ' + (d.strokeNum + 1) + ' is not right: check where it starts and which way it goes.' + (d.mistakesOnStroke >= 2 ? ' The hint shows it.' : ''), 'bad');
        },
        onCorrectStroke: function (d) {
          state[d.strokeNum] = state[d.strokeNum] === 'miss' ? 'fixed' : 'ok'; paintDots(state);
          if (d.strokesRemaining) say('Stroke ' + (d.strokeNum + 1) + ' correct. ' + U.plural(d.strokesRemaining, 'stroke') + ' to go.', 'good');
        },
        onComplete: function (d) {
          if (!alive) return;
          var m = d.totalMistakes, ok = m <= 2;
          writer.showCharacter();
          if (trace) { say('Traced. Now write it from memory.', 'good'); return; }
          say(m === 0 ? 'Correct, from memory. Every stroke right.' : ok ? 'Correct, with ' + U.plural(m, 'slip') + '. Write it once more to make it stick.' : 'Not yet: ' + U.plural(m, 'mistake') + '. Watch it once, then write it again.', ok ? 'good' : 'bad');
          if (opts.onResult) opts.onResult({ mistakes: m, ok: ok, strokes: n });
        }
      });
    }
    function write() { quiz(false); }

    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-wp]');
      if (!b) return;
      var a = b.getAttribute('data-wp');
      if (a === 'watch') watch();
      if (a === 'write') write();
      if (a === 'trace') quiz(true);
    });

    return { destroy: function () { alive = false; writer = null; }, write: write, watch: watch };
  };

  XE.charKit = K;
})(window.XE);
