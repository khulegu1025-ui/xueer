/* 口语 Speaking & listening: sounds, tones, tone pairs, shadowing, listening method and dictation. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data, SP = XE.speech;
  var TABS = [['guide', 'Sounds'], ['tones', 'Tones'], ['pairs', 'Tone pairs'], ['shadow', 'Shadowing'], ['listen', 'Listening']];
  var MA = ['mā', 'má', 'mǎ', 'mà', 'ma'];
  var root = null, tab = 'guide';
  var q1 = null, q2 = null, sh = null, dict = null;
  var pairMode = 'all';
  var onVoices = null;

  var PLAY_SVG = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M4 9h4l5-4.5v15L8 15H4z" fill="currentColor"/><path d="M16 8.5c1.3 1 2 2.2 2 3.5s-.7 2.5-2 3.5M18.6 6c2 1.6 3.1 3.7 3.1 6s-1.1 4.4-3.1 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  function sylBtn(hz, py, label) {
    return '<button class="syl-btn" type="button" data-say="' + U.esc(hz) + '" data-py="' + U.esc(py) + '" aria-label="Play ' + U.esc(py) + '">' +
      (label ? '<b>' + U.esc(label) + '</b>' : '') + U.hz(hz, py) + U.py(py) + '</button>';
  }

  function stat(key) { return S.state.toneStats[key] || { n: 0, ok: 0 }; }
  function record(key, right) {
    var s = S.state.toneStats[key] || (S.state.toneStats[key] = { n: 0, ok: 0 });
    s.n++; if (right) s.ok++;
  }
  function pct(s) { return s.n ? Math.round(s.ok / s.n * 100) : null; }
  function accBar(p) { return '<span class="acc-bar' + (p != null && p < 70 ? ' low' : '') + '"><span style="width:' + (p || 0) + '%"></span></span>'; }

  /* ---------- Sounds ---------- */
  function voiceLine() {
    var v = SP.pick();
    return 'Syllables and words play recordings of native speakers. ' +
      (v ? 'Sentences use the voice <b>' + U.esc(v.name) + '</b>.' : 'This browser has no Chinese voice, so sentences play word by word from the recordings.') +
      ' No sound? Run the sound check in <a href="#/log/sound">Settings → Sound and voice</a>.';
  }

  function guideTab() {
    return '<p class="lede">Every syllable is an initial, a final and a tone. There are only about 400 syllables, so a week of focused work on them pays off for years.</p>' +
      '<p class="note small" data-voice>' + voiceLine() + '</p>' +
      '<p class="measure muted small">Browser voices are fine for single words but flatten sentence melody. Use them to drill sounds; take rhythm from real people in videos.</p>' +

      '<section class="section"><h2 class="h">Initials</h2><p class="measure muted">The big difference from English is breath, not voice. p t k q ch c have a strong puff of air; b d g j zh z have none. Hold a tissue in front of your mouth: it should move only for the puffed ones.</p>' +
      '<div class="sound-groups">' + D.initials.map(function (g) {
        return '<div class="sound-group"><h3>' + U.esc(g.group) + '</h3><p>' + U.esc(g.note) + '</p><div class="syl-btns">' +
          g.items.map(function (x) { return sylBtn(x[1], x[2], x[0]); }).join('') + '</div></div>';
      }).join('') + '</div></section>' +

      '<section class="section"><h2 class="h">Finals</h2><div class="finals">' + D.finals.map(function (x) {
        return '<div class="final"><b>' + U.esc(x.f) + '</b>' + sylBtn(x.hz, x.py) + '<span class="tip">' + U.esc(x.tip) + '</span></div>';
      }).join('') + '</div></section>' +

      '<section class="section"><h2 class="h">Spelling rules that confuse everyone</h2><dl class="defs">' + D.spelling.map(function (x) {
        return '<dt>' + U.esc(x.t) + '</dt><dd>' + U.esc(x.d) + '</dd>';
      }).join('') + '</dl></section>' +

      '<section class="section"><h2 class="h">Tone changes</h2><p class="measure muted">Pinyin shows the dictionary tone. These are the changes native speakers make automatically. Learn to hear them, then copy them.</p>' +
      D.sandhi.map(function (x) {
        return '<div class="tone-row" style="grid-template-columns: minmax(10rem, 14rem) 1fr"><div><h3 style="font-size:1rem">' + U.esc(x.t) + '</h3><p class="small muted" style="margin:4px 0 0">' + U.esc(x.d) + '</p></div>' +
          '<div class="syl-btns">' + x.ex.map(function (e) {
            return '<span class="row" style="gap:4px">' + sylBtn(e[0], e[1]) + (e[2] ? '<span class="small muted">' + U.esc(e[2]) + '</span>' : '') + '</span>';
          }).join('') + '</div></div>';
      }).join('') + '</section>';
  }

  /* ---------- Tones ---------- */
  function contour(c, n) {
    var Y = function (l) { return 58 - (l - 1) * 12.5; };
    var grid = [1, 2, 3, 4, 5].map(function (l) { return '<line class="g" x1="4" x2="86" y1="' + Y(l) + '" y2="' + Y(l) + '"/>'; }).join('');
    var mark;
    if (!c) mark = '<circle cx="45" cy="' + Y(2.5) + '" r="4.5" style="fill:var(--t5)"/>';
    else {
      var d;
      if (c.length === 2) d = 'M12 ' + Y(c[0]) + ' L78 ' + Y(c[1]);
      else { var y0 = Y(c[0]), y1 = Y(c[1]), y2 = Y(c[2]); d = 'M12 ' + y0 + ' Q45 ' + (2 * y1 - (y0 + y2) / 2) + ' 78 ' + y2; }
      mark = '<path d="' + d + '" style="stroke:var(--t' + n + ')"/>';
    }
    return '<svg class="contour" viewBox="0 0 90 64" aria-hidden="true">' + grid + mark + '</svg>';
  }

  function tonesTab() {
    var all = [1, 2, 3, 4].map(function (n) { return stat('t' + n); });
    var tot = all.reduce(function (a, s) { return { n: a.n + s.n, ok: a.ok + s.ok }; }, { n: 0, ok: 0 });
    return '<p class="lede">Tones are part of the word, not decoration. 妈 mā and 马 mǎ are as different as "bat" and "bet". The lines show pitch from low (bottom) to high (top).</p>' +
      D.tones.map(function (t) {
        return '<div class="tone-row">' + contour(t.contour, t.n) + '<div><h3 style="font-size:1.0625rem"><span class="t' + t.n + '">' + t.name + '</span> <span class="muted" style="font-weight:400">' + U.esc(t.shape) + '</span></h3>' +
          '<p class="small" style="margin:4px 0 0;color:var(--ink-2)">' + U.esc(t.tip) + '</p><div class="syl-btns">' + t.set.map(function (s) { return sylBtn(s[0], s[1]); }).join('') + '</div></div></div>';
      }).join('') +
      '<div class="tone-row">' + contour(null) + '<div><h3 style="font-size:1.0625rem"><span class="t5">Neutral tone</span> <span class="muted" style="font-weight:400">Short and light</span></h3>' +
        '<p class="small" style="margin:4px 0 0;color:var(--ink-2)">No mark in pinyin. Say it quickly and softly; its pitch follows the syllable before it.</p><div class="syl-btns">' +
        [['妈妈', 'māma'], ['朋友', 'péngyou'], ['姐姐', 'jiějie'], ['谢谢', 'xièxie']].map(function (s) { return sylBtn(s[0], s[1]); }).join('') + '</div></div></div>' +

      '<section class="section quiz" aria-labelledby="h-q1"><h2 class="h" id="h-q1">Which tone is it?</h2>' +
        '<p class="muted small">Press play, then pick the tone. Keys: 1 to 4 to answer, Space to replay, Enter for the next one.' + (tot.n ? ' All-time accuracy: <b>' + pct(tot) + '%</b> over ' + tot.n + '.' : '') + '</p>' +
        '<div class="quiz-play"><button class="play-big" type="button" data-q1="play" aria-label="Play the syllable">' + PLAY_SVG + '</button><p data-q1score class="muted" style="margin:0">Press play to start.</p></div>' +
        '<div class="pair-grid" style="grid-template-columns:repeat(4,1fr)" role="group" aria-label="Tone choices">' + [1, 2, 3, 4].map(function (n) {
          return '<button class="btn" type="button" data-t1="' + n + '" aria-label="Tone ' + n + '">' + U.py(MA[n - 1]) + '</button>';
        }).join('') + '</div>' +
        '<div class="quiz-feedback" data-q1fb aria-live="polite"></div>' +
        '<button class="btn primary" type="button" data-q1="next" hidden>Next</button>' +
      '</section>';
  }

  function q1Pool() {
    var pool = [];
    D.tones.forEach(function (t) { t.set.forEach(function (s) { pool.push({ n: t.n, hz: s[0], py: s[1] }); }); });
    return pool;
  }
  function q1Next() {
    var pool = q1Pool(), it;
    do { it = U.pick(pool); } while (q1.item && pool.length > 1 && it.hz === q1.item.hz);
    q1.item = it; q1.answered = false;
    U.$$('[data-t1]', root).forEach(function (b) { b.classList.remove('right', 'wrong'); b.disabled = false; });
    U.$('[data-q1fb]', root).innerHTML = '';
    U.$('[data-q1="next"]', root).hidden = true;
    q1Score();
    SP.speak(it.hz, { py: it.py });
  }
  function q1Score() {
    U.$('[data-q1score]', root).textContent = q1.n ? 'This round: ' + q1.ok + ' of ' + q1.n + ' right' : 'Listen, then choose.';
  }
  function q1Answer(n) {
    if (!q1.item || q1.answered) return;
    q1.answered = true;
    var right = n === q1.item.n;
    q1.n++; if (right) q1.ok++;
    record('t' + q1.item.n, right);
    countForSounds();
    S.save();
    U.$$('[data-t1]', root).forEach(function (b) {
      var v = Number(b.getAttribute('data-t1'));
      if (v === q1.item.n) b.classList.add('right');
      else if (v === n) b.classList.add('wrong');
    });
    U.$('[data-q1fb]', root).innerHTML = '<p style="margin:0">' + (right ? 'Right. ' : 'It was tone ' + q1.item.n + '. ') + U.hz(q1.item.hz, q1.item.py) + ' ' + U.py(q1.item.py) + ' ' + U.speakBtn(q1.item.hz, null, null, q1.item.py) + '</p>';
    var nx = U.$('[data-q1="next"]', root); nx.hidden = false;
    q1Score();
  }

  /* ---------- Tone pairs ---------- */
  function pairLabel(k) { var p = k.split('-'); return MA[p[0] - 1] + ' ' + MA[p[1] - 1]; }
  function pairName(k) { var p = k.split('-'); return 'Tone ' + p[0] + ' then ' + (p[1] === '5' ? 'neutral' : 'tone ' + p[1]); }
  function pairKeys() {
    return Object.keys(D.pairs).filter(function (k) {
      var a = Number(k[0]), b = Number(k[2]);
      if (pairMode === 'p1') return a <= 2 && b !== 5;
      if (pairMode === 'p2') return a >= 3 || b === 5;
      return true;
    });
  }
  function pickPair() {
    var keys = pairKeys(), key;
    if (pairMode === 'weak') {
      var weights = keys.map(function (k) { var s = stat(k); var acc = s.n >= 3 ? s.ok / s.n : 0.5; return 0.15 + Math.pow(1 - acc, 1.5) * 2; });
      var sum = weights.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * sum;
      for (var i = 0; i < keys.length; i++) { r -= weights[i]; if (r <= 0) { key = keys[i]; break; } }
      key = key || keys[keys.length - 1];
    } else key = U.pick(keys);
    var w;
    do { w = U.pick(D.pairs[key]); } while (q2.item && D.pairs[key].length > 1 && w[0] === q2.item.w[0]);
    return { key: key, w: w };
  }

  function statsTable() {
    var keys = Object.keys(D.pairs);
    var tot = keys.reduce(function (a, k) { var s = stat(k); return { n: a.n + s.n, ok: a.ok + s.ok }; }, { n: 0, ok: 0 });
    if (!tot.n) return '<p class="muted">No answers yet. Your accuracy for each pair will show here and is saved with your record.</p>';
    return '<p>Overall: <b>' + pct(tot) + '%</b> over ' + tot.n + ' answers. Stage 0 exit test: 80%.</p>' +
      '<table class="tbl stat-table"><thead><tr><th scope="col">Pair</th><th scope="col">Example</th><th scope="col" class="num">Tries</th><th scope="col">Accuracy</th></tr></thead><tbody>' +
      keys.map(function (k) {
        var s = stat(k), p = pct(s), ex = D.pairs[k][0];
        return '<tr><td>' + U.py(pairLabel(k)) + '</td><td>' + U.hz(ex[0], ex[1]) + ' <span class="small muted">' + U.esc(ex[2]) + '</span></td><td class="num">' + s.n + '</td>' +
          '<td>' + (p == null ? '<span class="muted small">not tried</span>' : accBar(p) + ' <span class="small">' + p + '%</span>') + '</td></tr>';
      }).join('') + '</tbody></table>';
  }

  function pairsTab() {
    var modes = [['all', 'All pairs'], ['p1', 'Part 1: starts with tone 1 or 2'], ['p2', 'Part 2: tone 3 or 4, and neutral'], ['weak', 'My weakest pairs']];
    var cells = '';
    [1, 2, 3, 4].forEach(function (a) {
      [1, 2, 3, 4, 5].forEach(function (b) {
        var k = a + '-' + b;
        if (k === '3-3') cells += '<button class="btn" type="button" disabled title="Two third tones are said as 2-3" aria-label="Third then third: said as second then third">' + U.py('mǎ mǎ') + '</button>';
        else cells += '<button class="btn" type="button" data-pair="' + k + '" aria-label="' + pairName(k) + '"' + (pairKeys().indexOf(k) < 0 ? ' disabled' : '') + '>' + U.py(pairLabel(k)) + '</button>';
      });
    });
    return '<p class="lede">Chinese words are mostly two syllables, and tones sound different in pairs than alone. Nineteen pairs cover almost every two-syllable word (3 + 3 is said as 2 + 3). Train them until you can name the pair of any word you hear.</p>' +
      '<section class="quiz" aria-labelledby="h-q2"><h2 class="h" id="h-q2">Tone pair quiz</h2>' +
      '<div class="toolbar"><div class="chips">' + modes.map(function (m) { return '<button class="chip" type="button" data-pmode="' + m[0] + '" aria-pressed="' + (pairMode === m[0]) + '">' + m[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="quiz-play"><button class="play-big" type="button" data-q2="play" aria-label="Play the word">' + PLAY_SVG + '</button>' +
        '<div><p data-q2score style="margin:0">Press play to start.</p><p class="small muted" style="margin:0">Keys: type the two tones, such as 1 4 (5 or 0 for neutral). Space replays, Enter goes on. <span data-buf></span></p></div></div>' +
      '<div class="pair-grid" role="group" aria-label="Tone pairs">' + cells + '</div>' +
      '<div class="quiz-feedback" data-q2fb aria-live="polite"></div>' +
      '<button class="btn primary" type="button" data-q2="next" hidden>Next word</button></section>' +
      '<section class="section"><h2 class="h">Your accuracy by pair</h2><div data-stats>' + statsTable() + '</div></section>';
  }

  function q2Next() {
    q2.item = pickPair(); q2.answered = false; q2.buf = '';
    U.$$('[data-pair]', root).forEach(function (b) { b.classList.remove('right', 'wrong'); });
    U.$('[data-q2fb]', root).innerHTML = '';
    U.$('[data-buf]', root).textContent = '';
    U.$('[data-q2="next"]', root).hidden = true;
    q2Score();
    SP.speak(q2.item.w[0], { py: q2.item.w[1] });
  }
  function q2Score() {
    U.$('[data-q2score]', root).textContent = q2.n ? 'This round: ' + q2.ok + ' of ' + q2.n + ' right (' + Math.round(q2.ok / q2.n * 100) + '%)' : 'Listen, then choose the pair.';
  }
  function q2Answer(k) {
    if (!q2.item || q2.answered) return;
    q2.answered = true;
    var right = k === q2.item.key;
    q2.n++; if (right) q2.ok++;
    record(q2.item.key, right);
    countForSounds();
    S.save();
    U.$$('[data-pair]', root).forEach(function (b) {
      var v = b.getAttribute('data-pair');
      if (v === q2.item.key) b.classList.add('right');
      else if (v === k) b.classList.add('wrong');
    });
    var w = q2.item.w;
    U.$('[data-q2fb]', root).innerHTML = '<p style="margin:0">' + (right ? 'Right: ' : 'It was ' + pairName(q2.item.key).toLowerCase() + ': ') +
      U.hz(w[0], w[1]) + ' ' + U.py(w[1]) + ' <span class="muted">' + U.esc(w[2]) + '</span> ' + U.speakBtn(w[0], null, null, w[1]) + '</p>';
    U.$('[data-q2="next"]', root).hidden = false;
    U.$('[data-stats]', root).innerHTML = statsTable();
    q2Score();
  }

  /* Twenty quiz answers in a session tick the "sounds" block (Stage 0 only). */
  var answered = 0;
  function countForSounds() {
    answered++;
    if (answered === 20) {
      var had = S.day().tasks.sounds != null;
      L.markTask('sounds');
      if (!had && S.day().tasks.sounds != null) U.toast('20 answers: the sounds block is ticked for today.');
    }
  }

  /* ---------- Shadowing ---------- */
  function patternLines() {
    var out = [];
    D.patterns.slice().sort(function (a, b) { return a.stage - b.stage; }).forEach(function (p) {
      p.ex.forEach(function (x) { out.push({ zh: x[0], py: x[1], en: x[2], stage: p.stage }); });
    });
    return out;
  }
  function phraseLines() { return D.phrases.map(function (x) { return { zh: x[0], py: x[1], en: x[2] }; }); }
  function shList() { return sh.src === 'phrases' ? phraseLines() : sh.src === 'patterns' ? patternLines() : (sh.custom ? [sh.custom] : []); }

  function initShadow(param) {
    sh = { src: 'phrases', i: 0, custom: null, rec: null, url: null };
    if (param) {
      var ph = phraseLines(), pt = patternLines(), i;
      for (i = 0; i < ph.length; i++) if (ph[i].zh === param) { sh.i = i; return; }
      for (i = 0; i < pt.length; i++) if (pt[i].zh === param) { sh.src = 'patterns'; sh.i = i; return; }
      sh.src = 'custom'; sh.custom = { zh: param, py: '', en: '' };
    }
  }

  function shadowTab() {
    var list = shList(), cur = list[sh.i];
    var today = S.day().shadow || 0;
    var srcs = [['phrases', 'Survival phrases (' + D.phrases.length + ')'], ['patterns', 'Sentence patterns (' + patternLines().length + ')'], ['custom', 'Your own sentence']];
    return '<div class="shadow-box">' +
      '<p class="lede">Shadowing means speaking along with a recording, a fraction of a second behind it, copying the melody as much as the words. It trains your mouth and your ear at once.</p>' +
      '<div class="toolbar"><div class="chips">' + srcs.map(function (s) { return '<button class="chip" type="button" data-src="' + s[0] + '" aria-pressed="' + (sh.src === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div>' +
        '<span class="small muted">Shadowed today: <b data-shcount>' + today + '</b></span></div>' +
      (sh.src === 'custom' ? '<form class="stack" data-custom style="max-width:560px;margin-bottom:18px"><label class="field">Chinese sentence<input type="text" name="zh" lang="zh-CN" required value="' + U.esc(sh.custom ? sh.custom.zh : '') + '"></label>' +
        '<label class="field">Pinyin<span class="hint">Optional. Adds tone colours.</span><input type="text" name="py" value="' + U.esc(sh.custom ? sh.custom.py : '') + '"></label>' +
        '<button class="btn" type="submit">Use this sentence</button></form>' : '') +
      (cur ? '<div class="sent">' + U.hz(cur.zh, cur.py) + (cur.py ? U.py(cur.py) : '') + (cur.en ? '<span class="en">' + U.esc(cur.en) + '</span>' : '') + '</div>' +
        '<div class="row" style="margin-bottom:12px">' +
          '<button class="btn primary" type="button" data-say="' + U.esc(cur.zh) + '">Play</button>' +
          '<button class="btn" type="button" data-say="' + U.esc(cur.zh) + '" data-rate="0.6">Play slowly</button>' +
          (SP.canRecord ? '<button class="btn" type="button" data-act="rec">Record myself</button>' : '<span class="small muted">Recording needs a browser with microphone access.</span>') +
          (SP.canRecognize ? '<button class="btn quiet" type="button" data-act="check">Check my pronunciation</button>' : '') +
        '</div>' +
        '<div data-mine></div><div data-result aria-live="polite"></div>' +
        '<div class="spread" style="margin-top:18px"><div class="row">' +
          (list.length > 1 ? '<button class="btn sm quiet" type="button" data-act="prev"' + (sh.i === 0 ? ' disabled' : '') + '>Previous</button><span class="small muted">' + (sh.i + 1) + ' of ' + list.length + '</span><button class="btn sm quiet" type="button" data-act="nextsent"' + (sh.i >= list.length - 1 ? ' disabled' : '') + '>Next</button>' : '') +
        '</div><button class="btn sm" type="button" data-act="done">Done, count it' + (list.length > 1 ? ' and go on' : '') + '</button></div>'
        : '<p class="muted">Type a sentence above, or paste one from something you watched.</p>') +

      '<section class="section"><h2 class="h">The loop for each sentence</h2><ol class="steps">' +
        '<li><span><b>Listen three times</b> without reading. Notice where the voice rises, falls and pauses.</span></li>' +
        '<li><span><b>Mumble along three times</b>, just the melody, half a beat behind.</span></li>' +
        '<li><span><b>Speak with the text</b>, matching speed and tones. Exaggerate the tones at first.</span></li>' +
        '<li><span><b>Speak without the text</b>, looking away from the screen.</span></li>' +
        '<li><span><b>Record once and compare.</b> Fix the one thing that sounds most different, not everything.</span></li>' +
      '</ol></section>' +
      '<section class="section"><h2 class="h">Notes</h2><ul class="measure" style="padding-left:1.2em">' +
        '<li>The voice here is synthetic. From Stage 2, shadow real people: pick one minute of a video you already understand from Resources.</li>' +
        '<li>Recordings stay in this tab and are not saved or uploaded.</li>' +
        '<li>"Check my pronunciation" uses your browser\'s speech recognition, which sends the audio to the browser maker (Google for Chrome, Microsoft for Edge). It tells you which characters were recognised, which is a rough check of clarity, not a tone grade.</li>' +
      '</ul></section></div>';
  }

  function clearMine() {
    if (sh.url) { URL.revokeObjectURL(sh.url); sh.url = null; }
    var m = U.$('[data-mine]', root); if (m) m.innerHTML = '';
    var r = U.$('[data-result]', root); if (r) r.innerHTML = '';
  }
  function stopRec() {
    if (sh && sh.rec) { var r = sh.rec; sh.rec = null; return r.stop(); }
    return Promise.resolve(null);
  }

  function toggleRec(btn) {
    if (sh.rec) {
      btn.disabled = true;
      stopRec().then(function (blob) {
        btn.disabled = false;
        btn.textContent = 'Record again';
        if (!blob) return;
        sh.url = URL.createObjectURL(blob);
        var m = U.$('[data-mine]', root);
        if (m) m.innerHTML = '<p class="small muted" style="margin:0 0 4px">Your recording</p><audio controls src="' + sh.url + '"></audio>';
      });
      return;
    }
    clearMine();
    SP.stop();
    SP.record().then(function (handle) {
      sh.rec = handle;
      btn.innerHTML = '<span class="rec-dot" aria-hidden="true"></span> Stop recording';
    }).catch(function () {
      U.toast('The microphone is blocked. Allow it from the icon in the address bar, then try again.');
    });
  }

  function markChars(chars, ok) {
    return '<span class="heard" lang="zh-CN">' + chars.map(function (c, i) { return '<span class="' + (ok[i] ? 'hit' : 'miss') + '">' + U.esc(c) + '</span>'; }).join('') + '</span>';
  }

  function checkPron(btn) {
    var cur = shList()[sh.i]; if (!cur) return;
    var out = U.$('[data-result]', root);
    btn.disabled = true;
    out.innerHTML = '<p><span class="rec-dot" aria-hidden="true"></span> Listening. Say the sentence now.</p>';
    SP.recognize().then(function (heard) {
      btn.disabled = false;
      if (!heard) { out.innerHTML = '<p class="muted">Nothing was recognised. Speak a little louder and closer to the microphone.</p>'; return; }
      var r = SP.compare(cur.zh, heard);
      out.innerHTML = '<p style="margin:0 0 4px">' + markChars(r.chars, r.ok) + ' <b>' + r.score + '%</b> recognised</p>' +
        '<p class="small muted">Heard: <span lang="zh-CN">' + U.esc(heard) + '</span>. Red characters were not recognised: check their tone and initial, then try again.</p>';
    }).catch(function (err) {
      btn.disabled = false;
      out.innerHTML = '<p class="muted">' + (err === 'not-allowed' ? 'The microphone is blocked for this page.' : err === 'network' ? 'Speech recognition needs an internet connection.' : 'Speech recognition stopped (' + U.esc(err) + ').') + '</p>';
    });
  }

  /* ---------- Listening ---------- */
  function dictPool() {
    var st = Math.max(1, S.state.profile.stage || 0);
    var out = phraseLines();
    D.patterns.forEach(function (p) { if (p.stage <= st) p.ex.forEach(function (x) { out.push({ zh: x[0], py: x[1], en: x[2] }); }); });
    return out;
  }
  function lcs(t, h) {
    var m = t.length, n = h.length, dp = [], i, j;
    for (i = 0; i <= m; i++) dp.push(new Array(n + 1).fill(0));
    for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--) dp[i][j] = t[i] === h[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    var ok = new Array(m).fill(false); i = 0; j = 0;
    while (i < m && j < n) { if (t[i] === h[j]) { ok[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return ok;
  }
  function toSyl(s) {
    var clean = String(s).toLowerCase().replace(/v/g, 'ü').replace(/[0-9]/g, ' ');
    var syl = U.splitPinyin(clean);
    return syl ? syl.map(function (x) { return U.stripTones(x); }) : null;
  }

  function listenTab() {
    var st = S.state.profile.stage;
    return '<div class="cols" style="align-items:start"><div class="prose">' +
      '<p class="lede">You acquire a language by understanding messages in it. Duolingo gave you short sentences you can decode. What you need now is hours of speech you can follow without translating.</p>' +
      '<h2>How to pick what to listen to</h2>' +
      '<ul><li>You should understand roughly 70 to 90% from sound, pictures and context. Below that it is noise; above that it is review.</li>' +
      '<li>Content made for learners first (Stage 1 to 2), then native content with Chinese subtitles (Stage 3 and up).</li>' +
      '<li>Interest beats perfect level. A slightly hard video you enjoy is worth more than an easy one you skip.</li></ul>' +
      '<h2>The listening loop</h2><ol class="steps">' +
        '<li><span>Watch once for the gist. No pausing, no dictionary.</span></li>' +
        '<li><span>Watch again. Pause on one or two sentences you almost understood; add those words with their sentence under Vocabulary.</span></li>' +
        '<li><span>Re-listen to the audio only, while walking or doing chores, over the next days.</span></li>' +
        '<li><span>Shadow one minute of it once you understand it well.</span></li></ol>' +
      '<h2>How much</h2><p>Your current plan has <b>' + (L.tasks().filter(function (t) { return t.id === 'listen'; })[0] || { minutes: 0 }).minutes + ' minutes</b> of focused listening a day at Stage ' + st + '. Background listening (audio while you do other things) is extra and still helps once the content is familiar.</p>' +
      '<p><a class="btn" href="#/resources">See recommended channels and podcasts</a></p>' +
      '</div>' +
      '<section class="quiz" aria-labelledby="h-dict"><h2 class="h" id="h-dict">Dictation drill</h2>' +
        '<p class="small muted">Play the sentence, then type what you hear in characters or pinyin (tones are not checked). Replay as often as you need.</p>' +
        '<div class="quiz-play"><button class="play-big" type="button" data-dict="play" aria-label="Play the sentence">' + PLAY_SVG + '</button>' +
          '<button class="btn sm quiet" type="button" data-dict="slow">Play slowly</button></div>' +
        '<form data-dictform class="stack"><label class="field">What did you hear?<input type="text" name="ans" lang="zh-CN" autocomplete="off"></label>' +
          '<div class="row"><button class="btn primary" type="submit">Check</button><button class="btn quiet" type="button" data-dict="next">New sentence</button></div></form>' +
        '<div class="quiz-feedback" data-dictfb aria-live="polite"></div>' +
      '</section></div>';
  }

  function dictNew(play) {
    var pool = dictPool(), it;
    do { it = U.pick(pool); } while (dict.item && pool.length > 1 && it.zh === dict.item.zh);
    dict.item = it;
    var f = U.$('[data-dictform]', root); if (f) f.reset();
    U.$('[data-dictfb]', root).innerHTML = '';
    if (play) SP.speak(it.zh, { py: it.py });
  }
  function dictCheck(ans) {
    var it = dict.item; if (!it) return;
    ans = String(ans || '').trim();
    var res = '';
    if (U.hanCount(ans)) {
      var r = SP.compare(it.zh, ans);
      res = '<p style="margin:0 0 4px">' + markChars(r.chars, r.ok) + ' <b>' + r.score + '%</b></p>';
    } else if (ans) {
      var t = toSyl(it.py) || [], h = toSyl(ans);
      if (!h) res = '<p class="small muted">Could not read that as pinyin. Separate syllables with spaces if needed.</p>';
      else {
        var ok = lcs(t, h), hits = ok.filter(Boolean).length;
        var sy = U.splitPinyin(it.py) || [];
        res = '<p style="margin:0 0 4px" class="heard">' + sy.map(function (x, i) { return '<span class="' + (ok[i] ? 'hit' : 'miss') + '" style="font-family:var(--sans);font-size:1.1rem">' + U.esc(x) + '</span>'; }).join(' ') +
          ' <b style="font-family:var(--sans);font-size:1rem">' + (t.length ? Math.round(hits / t.length * 100) : 0) + '%</b></p>';
      }
    }
    U.$('[data-dictfb]', root).innerHTML = res +
      '<p style="margin:0">' + U.hz(it.zh, it.py) + ' ' + U.speakBtn(it.zh, null, null, it.py) + '<br>' + U.py(it.py) + '<br><span class="muted">' + U.esc(it.en) + '</span></p>';
  }

  /* ---------- Page ---------- */
  function paint() {
    var body = U.$('[data-body]', root);
    if (tab === 'guide') body.innerHTML = guideTab();
    if (tab === 'tones') body.innerHTML = tonesTab();
    if (tab === 'pairs') body.innerHTML = pairsTab();
    if (tab === 'shadow') body.innerHTML = shadowTab();
    if (tab === 'listen') body.innerHTML = listenTab();
  }

  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    var onControl = e.target.closest && e.target.closest('button, a');
    var q = tab === 'tones' ? q1 : tab === 'pairs' ? q2 : null;
    if (!q) return;
    if (e.key === ' ' && !onControl) {
      e.preventDefault();
      if (q.item) { if (tab === 'tones') SP.speak(q.item.hz, { py: q.item.py }); else SP.speak(q.item.w[0], { py: q.item.w[1] }); }
      else if (tab === 'tones') q1Next(); else q2Next();
    } else if (e.key === 'Enter' && !onControl && q.answered) {
      e.preventDefault();
      if (tab === 'tones') q1Next(); else q2Next();
    } else if (/^[0-5]$/.test(e.key) && q.item && !q.answered) {
      var d = e.key === '0' ? 5 : Number(e.key);
      if (tab === 'tones') { if (d >= 1 && d <= 4) q1Answer(d); return; }
      if (!q2.buf) {
        if (d === 5) return;
        q2.buf = String(d);
        U.$('[data-buf]', root).textContent = 'Typed: ' + d + ' then …';
      } else {
        var k = q2.buf + '-' + d;
        q2.buf = '';
        U.$('[data-buf]', root).textContent = '';
        if (k === '3-3') { U.toast('Two third tones are said as 2-3. Listen again.'); return; }
        if (U.$('[data-pair="' + k + '"]:not([disabled])', root)) q2Answer(k);
      }
    }
  }

  function render(main, params) {
    root = main;
    tab = TABS.map(function (t) { return t[0]; }).indexOf(params[0]) >= 0 ? params[0] : 'guide';
    q1 = { item: null, answered: false, n: 0, ok: 0 };
    q2 = { item: null, answered: false, n: 0, ok: 0, buf: '' };
    dict = { item: null };
    answered = 0;
    initShadow(tab === 'shadow' ? params[1] : null);

    main.innerHTML = U.pageHead('口语', 'Speaking & listening', 'Sounds, tones, tone pairs, shadowing and how to listen.') + U.tabs(TABS, tab, '#/speak') + '<div data-body></div>';
    paint();

    onVoices = function () { var v = U.$('[data-voice]', root); if (v) v.innerHTML = voiceLine(); };
    document.addEventListener('xe:voices', onVoices);
    document.addEventListener('keydown', onKey);

    main.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-q1]'))) {
        var a1 = t.getAttribute('data-q1');
        if (a1 === 'next' || !q1.item) q1Next(); else SP.speak(q1.item.hz, { py: q1.item.py });
        return;
      }
      if ((t = e.target.closest('[data-t1]'))) { if (!q1.item) { q1Next(); return; } q1Answer(Number(t.getAttribute('data-t1'))); return; }
      if ((t = e.target.closest('[data-q2]'))) {
        var a2 = t.getAttribute('data-q2');
        if (a2 === 'next' || !q2.item) q2Next(); else SP.speak(q2.item.w[0], { py: q2.item.w[1] });
        return;
      }
      if ((t = e.target.closest('[data-pair]'))) { if (!q2.item) { q2Next(); return; } q2Answer(t.getAttribute('data-pair')); return; }
      if ((t = e.target.closest('[data-pmode]'))) {
        pairMode = t.getAttribute('data-pmode');
        q2.item = null; paint();
        var c = U.$('[data-pmode="' + pairMode + '"]', root); if (c) c.focus();
        return;
      }
      if ((t = e.target.closest('[data-src]'))) {
        stopRec(); clearMine();
        sh.src = t.getAttribute('data-src');
        sh.i = sh.src === 'patterns' ? Math.max(0, patternLines().findIndex(function (x) { return x.stage >= Math.max(1, S.state.profile.stage); })) : 0;
        paint();
        var s = U.$('[data-src="' + sh.src + '"]', root); if (s) s.focus();
        return;
      }
      if ((t = e.target.closest('[data-act]'))) {
        var act = t.getAttribute('data-act');
        if (act === 'rec') toggleRec(t);
        if (act === 'check') checkPron(t);
        if (act === 'prev' || act === 'nextsent') {
          stopRec(); clearMine();
          sh.i = Math.max(0, Math.min(shList().length - 1, sh.i + (act === 'prev' ? -1 : 1)));
          paint();
          var nb = U.$('[data-act="' + act + '"]:not([disabled])', root) || U.$('[data-act="done"]', root); if (nb) nb.focus();
        }
        if (act === 'done') {
          var rec = S.day();
          rec.shadow = (rec.shadow || 0) + 1;
          S.save();
          if (rec.shadow >= 3) L.markTask('shadow');
          U.toast(rec.shadow === 3 ? '3 sentences shadowed: the shadowing block is ticked.' : 'Shadowed ' + U.plural(rec.shadow, 'sentence') + ' today.');
          stopRec(); clearMine();
          if (sh.i < shList().length - 1) sh.i++;
          paint();
          var db = U.$('[data-act="done"]', root); if (db) db.focus();
        }
        return;
      }
      if ((t = e.target.closest('[data-dict]'))) {
        var ad = t.getAttribute('data-dict');
        if (ad === 'next') { dictNew(true); var inp = U.$('[data-dictform] input', root); if (inp) inp.focus(); return; }
        if (!dict.item) dictNew(false);
        SP.speak(dict.item.zh, ad === 'slow' ? { rate: 0.6, py: dict.item.py } : { py: dict.item.py });
      }
    });

    main.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      if (e.target.hasAttribute('data-custom')) {
        var zh = String(fd.get('zh') || '').trim();
        if (!zh) return;
        var py = String(fd.get('py') || '').trim();
        if (py && XE.pages.vocab && XE.pages.vocab.numToMarks) py = XE.pages.vocab.numToMarks(py);
        stopRec(); clearMine();
        sh.custom = { zh: zh, py: py, en: '' }; sh.i = 0;
        paint();
      }
      if (e.target.hasAttribute('data-dictform')) {
        if (!dict.item) { dictNew(true); return; }
        dictCheck(fd.get('ans'));
      }
    });
  }

  function leave() {
    document.removeEventListener('keydown', onKey);
    if (onVoices) document.removeEventListener('xe:voices', onVoices);
    if (sh) { stopRec(); if (sh.url) URL.revokeObjectURL(sh.url); }
  }

  XE.pages.speak = { title: 'Speaking & listening', render: render, leave: leave };
})(window.XE);
