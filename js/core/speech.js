/* Sound. Words and syllables play human recordings (audio-cmn, CC BY-SA); sentences use the browser's
   Mandarin voice, and fall back to recorded words one by one when there is no working voice.
   Also microphone recording and optional speech recognition. */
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

  /* ---------- Recording lookup ---------- */
  function clean(text) { return String(text || '').replace(/[^\p{Script=Han}]/gu, ''); }
  function wordPath(w) { return 'hsk/cmn-' + encodeURIComponent(w) + '.mp3'; }

  /* One pinyin syllable with a tone mark, such as lǜ, to its file name, such as lv4. */
  function sylName(py) {
    var p = String(py || '').trim();
    if (!p || /\s/.test(p)) return null;
    var t = U.toneOf(p), base = U.stripTones(p).replace(/[^a-zü]/g, '');
    if (!base) return null;
    var cands = [base.replace(/ü/g, 'v') + t];
    if (/^[jqxy]u/.test(base)) cands.push(base.replace(/^([jqxy])u/, '$1v') + t);
    for (var i = 0; i < cands.length; i++) if (SYLS.has(cands[i])) return cands[i];
    return null;
  }

  SP.hasRecording = function (text) { return WORDS.has(clean(text)); };

  /* Split a sentence into the longest recorded words, left to right. */
  SP.segment = function (text) {
    var ch = Array.from(clean(text)), parts = [], missing = 0, i = 0;
    while (i < ch.length) {
      var hit = 0;
      for (var n = Math.min(5, ch.length - i); n >= 1; n--) {
        if (WORDS.has(ch.slice(i, i + n).join(''))) { hit = n; break; }
      }
      if (hit) { parts.push(ch.slice(i, i + hit).join('')); i += hit; }
      else { missing++; i++; }
    }
    return { parts: parts, missing: missing };
  };

  /* ---------- Playback ---------- */
  var player = null;
  var current = null;   // what is playing now: { done(result) }
  var seqId = 0;

  function finish(me, result) { if (current === me) { current = null; me.done(result); } }

  SP.stop = function () {
    var c = current; current = null;
    seqId++;
    if (player) { player.onended = player.onerror = null; try { player.pause(); } catch (e) { /* ignore */ } }
    if (synth && (synth.speaking || synth.pending)) { synth.cancel(); cancelledAt = Date.now(); }
    if (c) c.done('stop');
  };
  var cancelledAt = 0;

  /* Resolves 'ok', 'fail' or 'stop'. */
  function playFile(path, rate) {
    return new Promise(function (resolve) {
      if (!player) { player = new Audio(); player.preload = 'auto'; }
      var me = { done: resolve };
      current = me;
      player.onended = function () { SP.recOk = true; finish(me, 'ok'); };
      player.onerror = function () { finish(me, 'fail'); };
      player.src = A.base + path;
      player.playbackRate = rate || 1;
      var p;
      try { p = player.play(); } catch (e) { finish(me, 'fail'); return; }
      if (p && p.catch) p.catch(function (err) { if (!err || err.name !== 'AbortError') finish(me, 'fail'); });
    });
  }

  function playParts(parts, rate) {
    var id = ++seqId, i = 0;
    return new Promise(function (resolve) {
      function next(prev) {
        if (prev === 'stop' || id !== seqId) { resolve('stop'); return; }
        if (prev === 'fail') { resolve(i > 1 ? 'ok' : 'fail'); return; }
        if (i >= parts.length) { resolve('ok'); return; }
        var path = parts[i++];
        playFile(path, rate).then(function (r) {
          if (r === 'ok' && i < parts.length) setTimeout(function () { next(id === seqId ? r : 'stop'); }, 90);
          else next(r);
        });
      }
      next('ok');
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

  /* Resolves 'ok', 'fail' (the voice never started) or 'stop'. */
  function sayVoice(text, rate) {
    return new Promise(function (resolve) {
      var me = { done: resolve };
      current = me;
      var parts = chunks(text), i = 0, started = false;
      function next() {
        if (current !== me) return;
        if (i >= parts.length) { finish(me, 'ok'); return; }
        var u = new SpeechSynthesisUtterance(parts[i++]);
        SP._utterance = u; // keep a reference, or Chrome may drop the end event
        var v = SP.pick();
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'zh-CN';
        u.rate = rate;
        u.onstart = function () { started = true; SP.voiceOk = true; };
        u.onend = function () { started = true; next(); };
        u.onerror = function (e) {
          if (current !== me || e.error === 'interrupted' || e.error === 'canceled') return;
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
      }, 3000);
    });
  }

  var warned = {};
  function warnOnce(key, msg) { if (!warned[key]) { warned[key] = true; U.toast(msg); } }

  function voiceUsable() { return SP.supported && SP.voiceOk !== false && (SP.zh.length > 0 || SP.mode() === 'voice'); }

  function wordByWord(text, recRate) {
    var seg = SP.segment(text);
    if (!seg.parts.length) return Promise.resolve('fail');
    return playParts(seg.parts.map(wordPath), recRate);
  }

  /* Play text. opts.py: its pinyin, used to pick the exact syllable recording for single characters.
     opts.rate: voice speed; below 0.8 also slows recordings. Resolves 'ok', 'fail' or 'stop'. */
  SP.speak = function (text, opts) {
    opts = opts || {};
    text = String(text || '').trim();
    SP.stop();
    if (!text) return Promise.resolve('fail');
    var mode = SP.mode();
    var rate = Number(opts.rate) || profile().rate || 0.85;
    var recRate = opts.rate && opts.rate < 0.8 ? 0.75 : 1;
    var han = clean(text);
    var file = null;

    if (SP.recordings && mode !== 'voice' && han) {
      var syl = Array.from(han).length === 1 && opts.py ? sylName(opts.py) : null;
      if (syl) file = 'syllabs/cmn-' + syl + '.mp3';
      else if (WORDS.has(han)) file = wordPath(han);
    }

    function viaVoice() {
      return voicesReady().then(function () {
        if (!voiceUsable()) return 'fail';
        return sayVoice(text, rate);
      });
    }
    function fallbackFromVoice(r) {
      if (r !== 'fail') return r;
      if (SP.recordings && mode !== 'voice') {
        warnOnce('novoice', SP.zh.length ? 'The browser voice did not start, so sentences play as recorded words. Check Log & backup → Settings → Sound.' : 'No Chinese voice in this browser, so sentences play as recorded words. For a natural voice, see Log & backup → Settings → Sound.');
        return wordByWord(text, recRate);
      }
      warnOnce('silent', 'No Chinese voice could play this. Open Log & backup → Settings → Sound to fix it.');
      return r;
    }

    if (file) {
      return playFile(file, recRate).then(function (r) {
        if (r !== 'fail') return r;
        SP.recOk = false;
        warnOnce('norec', 'Recordings did not load (are you offline?). Using the browser voice.');
        return viaVoice().then(function (v) { if (v === 'fail') warnOnce('silent', 'No sound could play. Open Log & backup → Settings → Sound.'); return v; });
      });
    }
    if (mode === 'recordings' && SP.recordings) return wordByWord(text, recRate).then(function (r) { return r === 'fail' ? viaVoice() : r; });
    return viaVoice().then(fallbackFromVoice);
  };

  /* Speak lines one after another. onLine(i) is called as each starts and onLine(-1) at the end. Returns a cancel function. */
  SP.speakSeq = function (lines, onLine, rate) {
    var cancelled = false, i = 0;
    function end() { if (onLine) onLine(-1); }
    function next() {
      if (cancelled || i >= lines.length) { end(); return; }
      if (onLine) onLine(i);
      SP.speak(lines[i], { rate: rate }).then(function (r) {
        if (r === 'stop') { cancelled = true; end(); return; }
        i++; setTimeout(next, 250);
      });
    }
    next();
    return function () { cancelled = true; SP.stop(); };
  };

  /* ---------- Sound check ---------- */
  SP.testRecording = function () { SP.stop(); return SP.recordings ? playFile(wordPath('学习'), 1).then(function (r) { SP.recOk = r === 'ok'; return r; }) : Promise.resolve('fail'); };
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
    SP.speak(b.getAttribute('data-say'), { py: b.getAttribute('data-py') || undefined, rate: Number(b.getAttribute('data-rate')) || undefined });
  });
})(window.XE);
