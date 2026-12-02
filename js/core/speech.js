/* Text-to-speech with a Mandarin voice, microphone recording, and optional speech recognition. */
(function (XE) {
  'use strict';
  var U = XE.U;
  var SP = { voices: [], zh: [] };
  var synth = window.speechSynthesis;

  SP.supported = !!synth;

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
    var want = XE.store.state.profile.voiceURI;
    var zh = SP.zh;
    var v = zh.filter(function (x) { return x.voiceURI === want; })[0];
    if (v) return v;
    var mainland = zh.filter(function (x) { return /(CN|Hans)/i.test(x.lang); });
    return mainland.filter(function (x) { return /natural|online|xiaoxiao|yunxi|google/i.test(x.name); })[0] || mainland[0] || zh[0] || null;
  };

  SP.speak = function (text, opts) {
    opts = opts || {};
    if (!synth) { U.toast('This browser cannot play speech. Try Chrome or Edge.'); return Promise.resolve(); }
    synth.cancel();
    return new Promise(function (resolve) {
      var u = new SpeechSynthesisUtterance(text);
      var v = SP.pick();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'zh-CN';
      u.rate = opts.rate || XE.store.state.profile.rate || 0.85;
      u.onend = resolve; u.onerror = resolve;
      if (opts.onboundary) u.onboundary = opts.onboundary;
      synth.speak(u);
    });
  };

  SP.stop = function () { if (synth) synth.cancel(); };

  /* Speak a list of lines one after another. onLine(i) is called as each starts. Returns a cancel function. */
  SP.speakSeq = function (lines, onLine, rate) {
    var cancelled = false, i = 0;
    function next() {
      if (cancelled || i >= lines.length) { if (onLine) onLine(-1); return; }
      if (onLine) onLine(i);
      SP.speak(lines[i], { rate: rate }).then(function () { i++; setTimeout(next, 250); });
    }
    next();
    return function () { cancelled = true; SP.stop(); if (onLine) onLine(-1); };
  };

  /* ---------- Recording ---------- */
  SP.canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);

  SP.record = function () {
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var chunks = [];
      var rec = new MediaRecorder(stream);
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      var done = new Promise(function (resolve) {
        rec.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          resolve(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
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
    // Longest common subsequence to mark matches.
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
    SP.speak(b.getAttribute('data-say'), { rate: Number(b.getAttribute('data-rate')) || undefined });
  });
})(window.XE);
