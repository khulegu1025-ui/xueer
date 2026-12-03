/* Sound. Every word and every sentence can play from human recordings (audio-cmn, CC BY-SA): whole-word
   recordings where they exist, and the exact syllable (by pinyin) for every other character. Sentences
   can use the browser's Mandarin voice instead, when one works. Also microphone recording and optional
   speech recognition. */
(function (XE) {
  'use strict';
  var U = XE.U;
  var A = XE.data.audio || { base: '', words: '', syllables: '' };
  var WORDS = new Set(A.words ? A.words.split(' ') : []);
  var SYLS = new Set(A.syllables ? A.syllables.split(' ') : []);
  var synth = window.speechSynthesis;
  var SP = { voices: [], zh: [], voiceOk: null, recOk: null };

  SP.supported = !!synth;                         // browser voice exists at all
  SP.recordings = !!A.base && typeof Audio !== 'undefined';
  SP.wordCount = WORDS.size;
  SP.syllableCount = SYLS.size;

  function profile() { return XE.store.state.profile; }
  /* auto: recordings for words, the voice for sentences when one works. recordings: always recordings. voice: always the voice. */
  SP.mode = function () { var m = profile().audio; return m === 'recordings' || m === 'voice' ? m : 'auto'; };

  /* ---------- Voices ---------- */
  SP.init = function () {
    if (!synth) return;
    var load = function () {
      SP.voices = synth.getVoices();
      SP.zh = SP.voices.filter(function (v) { return /^(zh|cmn)/i.test(v.lang) && !/(HK|yue|MO)/i.test(v.lang); });
      document.dispatchEvent(new CustomEvent('xe:voices'));
    };
    load();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', load);
    else synth.onvoiceschanged = load;
  };

  SP.pick = function () {
    var want = profile().voiceURI;
    var zh = SP.zh;
    var v = zh.filter(function (x) { return x.voiceURI === want; })[0];
    if (v) return v;
    var mainland = zh.filter(function (x) { return /(CN|Hans)/i.test(x.lang); });
    return mainland.filter(function (x) { return /natural|online|xiaoxiao|yunxi|google/i.test(x.name); })[0] || mainland[0] || zh[0] || null;
  };

  function voicesReady() {
    if (!synth || SP.voices.length) return Promise.resolve();
    return new Promise(function (resolve) {
      var t = setTimeout(done, 1200);
      function done() { clearTimeout(t); document.removeEventListener('xe:voices', done); resolve(); }
      document.addEventListener('xe:voices', done);
    });
  }

  /* ---------- Which files say a text ---------- */
  function clean(text) { return String(text || '').replace(/[^\p{Script=Han}]/gu, ''); }
  function wordPath(w) { return 'hsk/cmn-' + encodeURIComponent(w) + '.mp3'; }

  /* One pinyin syllable with a tone mark, such as lǜ, to its file name, such as lv4. */
  function sylName(py) {
    var p = String(py || '').trim().toLowerCase();
    if (!p || /\s/.test(p)) return null;
    var t = U.toneOf(p), base = U.stripTones(p).replace(/[^a-zü]/g, '');
    if (base === 'r') base = 'er';                     // the 儿 of 一点儿
    if (!base) return null;
    var cands = [base.replace(/ü/g, 'v') + t];
    if (/^[jqxy]u/.test(base)) cands.push(base.replace(/^([jqxy])u/, '$1v') + t);
    if (t === 5) cands.push(base.replace(/ü/g, 'v') + '1');   // a few neutral-tone syllables have no file
    for (var i = 0; i < cands.length; i++) if (SYLS.has(cands[i])) return cands[i];
    return null;
  }
  function sylPath(name) { return 'syllabs/cmn-' + name + '.mp3'; }

  SP.hasRecording = function (text) { return WORDS.has(clean(text)); };

  /* The playlist for a text: recorded words of two or more characters where they exist, the exact syllable
     (from the pinyin) for every other character, and short pauses at punctuation. */
  SP.playlist = function (text, py) {
    text = String(text || '');
    var syl = XE.lex ? XE.lex.syllables(text, py) : [];
    var chars = Array.from(text), han = [], gaps = {};
    chars.forEach(function (c) {
      if (U.isHan(c)) han.push(c);
      else if (/[。！？!?；;]/.test(c)) gaps[han.length] = 420;
      else if (/[，,、：:…—]/.test(c) && !gaps[han.length]) gaps[han.length] = 220;
    });
    var out = [], i = 0, missing = 0;
    while (i < han.length) {
      if (gaps[i] && out.length) out.push({ pause: gaps[i] });
      var hit = 0;
      for (var n = Math.min(6, han.length - i); n >= 2; n--) {
        var stop = false;
        for (var k = i + 1; k < i + n; k++) if (gaps[k]) stop = true;   // never join across punctuation
        if (!stop && WORDS.has(han.slice(i, i + n).join(''))) { hit = n; break; }
      }
      if (hit) { out.push(wordPath(han.slice(i, i + hit).join(''))); i += hit; continue; }
      var f = sylName(syl[i]);
      if (f) out.push(sylPath(f));
      else if (WORDS.has(han[i])) out.push(wordPath(han[i]));
      else missing++;
      i++;
    }
    return { files: out, missing: missing, chars: han.length };
  };

  /* ---------- Playback ---------- */
  var player = null;
  var current = null;   // what is playing now: { done(result) }
  var seqId = 0;
  var cancelledAt = 0;
  var warm = [];        // recently preloaded files, so the next word starts without a gap

  function finish(me, result) { if (current === me) { current = null; me.done(result); } }

  SP.stop = function () {
    var c = current; current = null;
    seqId++;
    if (player) { player.onended = player.onerror = player.onplaying = null; try { player.pause(); } catch (e) { /* ignore */ } }
    if (synth && (synth.speaking || synth.pending)) { synth.cancel(); cancelledAt = Date.now(); }
    if (c) c.done('stop');
  };

  function preload(paths) {
    paths.forEach(function (p) {
      if (typeof p !== 'string' || warm.some(function (w) { return w.p === p; })) return;
      var a = new Audio();
      a.preload = 'auto';
      a.src = A.base + p;
      warm.push({ p: p, a: a });
    });
    while (warm.length > 40) warm.shift();
  }

  /* Resolves 'ok', 'fail' or 'stop'. A file that has not started within 8 seconds, or that never ends, fails. */
  function playFile(path, rate) {
    return new Promise(function (resolve) {
      if (!player) { player = new Audio(); player.preload = 'auto'; }
      var me = { done: function (r) { clearTimeout(loadT); clearTimeout(endT); resolve(r); } };
      var loadT = setTimeout(function () { finish(me, 'fail'); try { player.pause(); } catch (e) { /* ignore */ } }, 8000), endT = null;
      current = me;
      player.onplaying = function () {
        clearTimeout(loadT);
        var d = isFinite(player.duration) && player.duration > 0 ? player.duration : 4;
        clearTimeout(endT);
        endT = setTimeout(function () { finish(me, 'ok'); }, (d / (rate || 1)) * 1000 + 1500);
      };
      player.onended = function () { SP.recOk = true; finish(me, 'ok'); };
      player.onerror = function () { finish(me, 'fail'); };
      player.src = A.base + path;
      player.playbackRate = rate || 1;
      var p;
      try { p = player.play(); } catch (e) { finish(me, 'fail'); return; }
      if (p && p.catch) p.catch(function (err) { if (!err || err.name !== 'AbortError') finish(me, 'fail'); });
    });
  }

  /* Play a playlist. A file that fails is skipped, so one bad file never silences a sentence.
     Resolves 'ok' if anything played, 'fail' if nothing did, or 'stop'. */
  function playList(items, rate) {
    var id = ++seqId, i = 0, played = 0;
    preload(items.slice(0, 6));
    return new Promise(function (resolve) {
      function next() {
        if (id !== seqId) { resolve('stop'); return; }
        if (i >= items.length) { resolve(played ? 'ok' : 'fail'); return; }
        var it = items[i++];
        if (typeof it !== 'string') { setTimeout(next, it.pause / (rate || 1)); return; }
        preload(items.slice(i, i + 4));
        playFile(it, rate).then(function (r) {
          if (r === 'stop' || id !== seqId) { resolve('stop'); return; }
          if (r === 'ok') { played++; setTimeout(next, 70); }
          else next();
        });
      }
      next();
    });
  }

  /* Long text is cut at punctuation: Chrome's online voices stop after about 15 seconds. */
  function chunks(text) {
    var out = [], buf = '';
    String(text).split(/(?<=[。！？；!?;\n])/).forEach(function (s) {
      if ((buf + s).length > 60 && buf) { out.push(buf); buf = s; } else buf += s;
    });
    if (buf.trim()) out.push(buf);
    return out.length ? out : [String(text)];
  }

  /* Resolves 'ok', 'fail' (the voice never started) or 'stop'. A chunk that starts but never ends is moved past. */
  function sayVoice(text, rate) {
    return new Promise(function (resolve) {
      var me = { done: resolve };
      current = me;
      var parts = chunks(text), i = 0, started = false, guard = null;
      function next() {
        clearTimeout(guard);
        if (current !== me) return;
        if (i >= parts.length) { finish(me, 'ok'); return; }
        var part = parts[i++];
        var u = new SpeechSynthesisUtterance(part);
        SP._utterance = u; // keep a reference, or Chrome may drop the end event
        var v = SP.pick();
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'zh-CN';
        u.rate = rate;
        u.onstart = function () {
          started = true; SP.voiceOk = true;
          clearTimeout(guard);
          guard = setTimeout(function () { if (current === me) { synth.cancel(); cancelledAt = Date.now(); setTimeout(next, 120); } }, Math.max(4000, U.hanCount(part) * 420 / rate) + 4000);
        };
        u.onend = function () { started = true; next(); };
        u.onerror = function (e) {
          if (current !== me || e.error === 'interrupted' || e.error === 'canceled') return;
          clearTimeout(guard);
          finish(me, started ? 'ok' : 'fail');
        };
        try { synth.resume(); } catch (err) { /* ignore */ }
        synth.speak(u);
      }
      if (synth.speaking || synth.pending) { synth.cancel(); cancelledAt = Date.now(); }
      // Speaking straight after cancel() is silent in Chrome, so leave a short gap.
      setTimeout(next, Math.max(0, 100 - (Date.now() - cancelledAt)));
      setTimeout(function () {
        if (current === me && !started) { synth.cancel(); SP.voiceOk = false; finish(me, 'fail'); }
      }, 2500);
    });
  }

  var warned = {};
  function warnOnce(key, msg) { if (!warned[key]) { warned[key] = true; U.toast(msg); } }

  function voiceUsable() { return SP.supported && SP.voiceOk !== false && SP.zh.length > 0; }

  /* Play text. opts.py: its pinyin, so every character plays the right syllable. opts.rate: speed, where
     below 0.8 also slows recordings. Resolves 'ok', 'fail' or 'stop'. */
  SP.speak = function (text, opts) {
    opts = opts || {};
    text = String(text || '').trim();
    SP.stop();
    if (!text || !U.hanCount(text)) return Promise.resolve('fail');
    var mode = SP.mode();
    var rate = Number(opts.rate) || profile().rate || 0.85;
    var recRate = opts.rate && opts.rate < 0.8 ? 0.75 : 1;
    var n = U.hanCount(text);
    var sentence = n > 4 || /[，。！？,.!?；]/.test(text);

    function viaRecordings() {
      if (!SP.recordings) return Promise.resolve('fail');
      var pl = SP.playlist(text, opts.py);
      if (!pl.files.length) return Promise.resolve('fail');
      return playList(pl.files, recRate).then(function (r) {
        if (r === 'fail') { SP.recOk = false; warnOnce('norec', 'The recordings did not load. Check your internet connection.'); }
        return r;
      });
    }
    function viaVoice() {
      return voicesReady().then(function () { return voiceUsable() || mode === 'voice' ? sayVoice(text, rate) : 'fail'; });
    }

    // Words always play recordings unless you chose the voice; sentences use the voice when one works.
    if (mode === 'recordings' || (mode === 'auto' && !sentence) || !SP.supported) {
      return viaRecordings().then(function (r) { return r === 'fail' && SP.supported ? viaVoice() : r; });
    }
    return viaVoice().then(function (r) {
      if (r !== 'fail') return r;
      if (mode === 'auto' && SP.zh.length) warnOnce('novoice', 'The browser voice did not start, so sentences play from recordings. You can change this in Settings → Sound.');
      return viaRecordings();
    });
  };

  /* Speak lines one after another. Each line is a string or { text, py }. onLine(i) is called as each starts
     and onLine(-1) at the end. Returns a cancel function. */
  SP.speakSeq = function (lines, onLine, rate) {
    var cancelled = false, i = 0;
    function end() { if (onLine) onLine(-1); }
    function next() {
      if (cancelled || i >= lines.length) { end(); return; }
      if (onLine) onLine(i);
      var ln = lines[i], text = typeof ln === 'string' ? ln : ln.text, py = typeof ln === 'string' ? undefined : ln.py;
      SP.speak(text, { rate: rate, py: py }).then(function (r) {
        if (r === 'stop') { cancelled = true; end(); return; }
        i++; setTimeout(next, 350);
      });
    }
    next();
    return function () { cancelled = true; SP.stop(); };
  };

  /* ---------- Sound check ---------- */
  SP.testRecording = function () {
    SP.stop();
    if (!SP.recordings) return Promise.resolve('fail');
    return playList([wordPath('学习'), { pause: 300 }, sylPath('ma1'), sylPath('ma2'), sylPath('ma3'), sylPath('ma4')], 1).then(function (r) { SP.recOk = r === 'ok'; return r; });
  };
  SP.testVoice = function () {
    SP.stop();
    if (!SP.supported) return Promise.resolve('fail');
    SP.voiceOk = null;
    return voicesReady().then(function () { return sayVoice('你好，我在学习中文。', profile().rate || 0.85); });
  };
  SP.status = function () {
    var v = SP.pick();
    return { mode: SP.mode(), recordings: SP.recordings, recOk: SP.recOk, words: SP.wordCount, syllables: SP.syllableCount, supported: SP.supported, voice: v, zhCount: SP.zh.length, voiceOk: SP.voiceOk };
  };

  /* ---------- Microphone ---------- */
  SP.canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);

  SP.record = function () {
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var chunksIn = [];
      var rec = new MediaRecorder(stream);
      rec.ondataavailable = function (e) { if (e.data.size) chunksIn.push(e.data); };
      var done = new Promise(function (resolve) {
        rec.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          resolve(new Blob(chunksIn, { type: rec.mimeType || 'audio/webm' }));
        };
      });
      rec.start();
      return { stop: function () { if (rec.state !== 'inactive') rec.stop(); return done; } };
    });
  };

  /* ---------- Recognition (Chrome / Edge; audio is processed by the browser vendor) ---------- */
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  SP.canRecognize = !!Rec;
  SP.recognize = function () {
    return new Promise(function (resolve, reject) {
      var r = new Rec();
      r.lang = 'zh-CN';
      r.interimResults = false;
      r.maxAlternatives = 1;
      r.onresult = function (e) { resolve(e.results[0][0].transcript); };
      r.onerror = function (e) { reject(e.error || 'error'); };
      r.onend = function () { resolve(''); };
      r.start();
    });
  };

  /* Character-level comparison: which target characters were heard. */
  SP.compare = function (target, heard) {
    var t = Array.from(target).filter(U.isHan);
    var h = Array.from(heard || '').filter(U.isHan);
    var m = t.length, n = h.length, dp = [];
    for (var i = 0; i <= m; i++) { dp.push(new Array(n + 1).fill(0)); }
    for (i = m - 1; i >= 0; i--) for (var j = n - 1; j >= 0; j--) dp[i][j] = t[i] === h[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    var ok = new Array(m).fill(false); i = 0; j = 0;
    while (i < m && j < n) {
      if (t[i] === h[j]) { ok[i] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    var hits = ok.filter(Boolean).length;
    return { chars: t, ok: ok, score: m ? Math.round(hits / m * 100) : 0 };
  };

  XE.speech = SP;

  // One delegated listener for every play button on the site.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-say]');
    if (!b) return;
    e.preventDefault();
    b.classList.add('playing');
    SP.speak(b.getAttribute('data-say'), { py: b.getAttribute('data-py') || undefined, rate: Number(b.getAttribute('data-rate')) || undefined })
      .then(function () { b.classList.remove('playing'); });
  });
})(window.XE);
