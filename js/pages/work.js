/* 职场 Work & life: scenes with role-play, phrases, tech talk, interview practice and career steps,
   for working as an engineer and living in China in Mandarin. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, D = XE.data, L = XE.L, SP = XE.speech;
  var TABS = [['scenes', 'Scenes'], ['phrases', 'Phrases'], ['talk', 'Tech talk'], ['interview', 'Interview'], ['career', 'Career steps']];
  var root = null, recorder = null, recTimer = null, play = null;

  function lineItem(zh, py, en, note) {
    return '<li class="wline"><p class="wl-zh">' + U.hz(zh, py) + ' ' + U.speakBtn(zh, null, null, py) + '</p><p class="wl-py">' + U.esc(py) + '</p><p class="wl-en">' + U.esc(en) + '</p>' +
      (note ? '<p class="small muted">' + U.esc(note) + '</p>' : '') + '</li>';
  }

  function scenes() { return D.readings.filter(function (t) { return t.kind; }); }

  /* ---------- Tabs ---------- */
  function scenesHtml() {
    var list = scenes();
    function group(kind, title, sub) {
      return '<section class="section"><h2 class="h">' + title + '</h2><p class="small muted">' + sub + '</p><ul class="scene-list">' + list.filter(function (t) { return t.kind === kind; }).map(function (t) {
        var r = S.state.reading[t.id];
        return '<li><div><a href="#/read/' + encodeURIComponent(t.id) + '"><span class="zh" lang="zh-CN">' + U.esc(t.zh) + '</span> ' + U.esc(t.en) + '</a>' +
          '<span class="small muted">Stage ' + t.stage + (r ? '. Done ' + U.plural(r.count, 'time') : '') + '</span></div>' +
          '<div class="row">' + (t.dialogue ? '<a class="btn sm" href="#/work/play/' + encodeURIComponent(t.id) + '">Role-play</a>' : '') +
          '<a class="btn sm quiet" href="#/read/' + encodeURIComponent(t.id) + '">Read</a></div></li>';
      }).join('') + '</ul></section>';
    }
    return '<p class="lede measure">Read a scene first. Then role-play it: the app says the other person\'s lines, and you say yours aloud before you check. Change the details to fit your real life and job.</p>' +
      group('life', 'Living in China', 'Taxis, parcels, renting, the doctor.') +
      group('work', 'At work', 'Your first day, stand-ups, team chat, incidents, weekly reports, code review, interviews.');
  }

  function phrasesHtml() {
    function sec(kind, title) {
      return '<h2 class="h" style="margin-top:28px">' + title + '</h2>' + D.workPhrases.filter(function (g) { return g.kind === kind; }).map(function (g) {
        return '<details class="phrase-group"' + (g.stage <= S.state.profile.stage + 1 ? ' open' : '') + '><summary><b>' + U.esc(g.en) + '</b> <span class="zh muted" lang="zh-CN">' + U.esc(g.zh) + '</span> <span class="small muted">Stage ' + g.stage + ', ' + U.plural(g.items.length, 'phrase') + '</span></summary>' +
          (g.note ? '<p class="small muted">' + U.esc(g.note) + '</p>' : '') +
          '<ul class="wlines">' + g.items.map(function (x) { return lineItem(x[0], x[1], x[2]); }).join('') + '</ul></details>';
      }).join('');
    }
    return '<p class="lede measure">Ready-made sentences for the situations you will meet most. Play each one, say it back, and add the ones you need to review from the Reading page or Vocabulary.</p>' +
      sec('work', 'At work') + sec('life', 'Daily life');
  }

  function talkHtml() {
    return '<p class="lede measure">How engineers in China really talk: English terms dropped into Chinese sentences. Knowing these makes meetings far easier to follow.</p><ul class="wlines">' +
      D.techTalk.map(function (x) { return lineItem(x.zh, x.py, x.en, x.note); }).join('') + '</ul>';
  }

  function interviewHtml() {
    return '<p class="lede measure">Play a question, then answer aloud for about a minute while recording. Listen back and write down the words you were missing.</p>' +
      (SP.canRecord ? '' : '<p class="note warn small">This browser cannot record. You can still answer aloud.</p>') + '<ul class="wlines">' +
      D.interview.map(function (x, i) {
        return '<li class="wline"><p class="wl-zh">' + U.hz(x[0], x[1]) + ' ' + U.speakBtn(x[0], null, null, x[1]) + '</p><p class="wl-py">' + U.esc(x[1]) + '</p><p class="wl-en">' + U.esc(x[2]) + '</p>' +
          (SP.canRecord ? '<p class="row"><button class="btn sm quiet" type="button" data-rec="' + i + '">Record my answer</button><span data-out="' + i + '"></span></p>' : '') + '</li>';
      }).join('') + '</ul>';
  }

  function careerHtml() {
    var done = D.career.filter(function (c) { return S.state.milestones[c.id]; }).length;
    return '<p class="lede measure">Steps towards a job where you work in Mandarin, in the order that makes sense. ' + done + ' of ' + D.career.length + ' done.</p><ul class="checks measure">' +
      D.career.map(function (c) {
        var d = S.state.milestones[c.id];
        return '<li class="' + (d ? 'is-done' : '') + '"><input type="checkbox" id="m-' + c.id + '" data-m="' + c.id + '"' + (d ? ' checked' : '') + '>' +
          '<label for="m-' + c.id + '">' + U.esc(c.text) + ' <span class="area work">Stage ' + c.stage + '</span>' + (d ? ' <span class="done-date">' + U.esc(U.fmtShort(d)) + '</span>' : '') +
          '<br><span class="small muted">' + U.esc(c.how) + '</span></label></li>';
      }).join('') + '</ul>';
  }

  var BODY = { scenes: scenesHtml, phrases: phrasesHtml, talk: talkHtml, interview: interviewHtml, career: careerHtml };

  /* ---------- Role-play ---------- */
  function speakers(t) {
    var out = [];
    t.lines.forEach(function (l) { if (l[3] && out.indexOf(l[3]) < 0) out.push(l[3]); });
    return out;
  }

  function playView(t) {
    var who = speakers(t);
    if (!play || play.id !== t.id) play = { id: t.id, me: who.indexOf('我') >= 0 ? '我' : who.indexOf('马克') >= 0 ? '马克' : who[0], hide: false, i: -1, shown: {} };
    var head = '<p class="small"><a href="#/work/scenes">All scenes</a></p>' +
      U.pageHead('练', 'Role-play: ' + t.en, '<span lang="zh-CN">' + U.esc(t.zh) + '</span>. Stage ' + t.stage + '.');
    var setup = '<div class="rp-setup"><fieldset class="rp-roles"><legend>Your part</legend>' + who.map(function (w) {
        return '<label class="chip"><input type="radio" name="me" value="' + U.esc(w) + '"' + (w === play.me ? ' checked' : '') + '> <span lang="zh-CN">' + U.esc(w) + '</span></label>';
      }).join('') + '</fieldset>' +
      '<label class="check-row small"><input type="checkbox" data-hide' + (play.hide ? ' checked' : '') + '> Show only English for my lines (harder)</label>' +
      '<div class="row"><button class="btn primary" type="button" data-rp="start">' + (play.i < 0 ? 'Start' : 'Start again') + '</button>' +
      '<a class="btn quiet" href="#/read/' + encodeURIComponent(t.id) + '">Read it first</a></div></div>';
    return head + setup + '<ol class="rp" data-rp-list aria-live="polite">' + rpLines(t) + '</ol><div data-rp-next>' + rpNext(t) + '</div>';
  }

  function rpLines(t) {
    if (play.i < 0) return '';
    var out = '';
    for (var i = 0; i <= Math.min(play.i, t.lines.length - 1); i++) {
      var l = t.lines[i], mine = l[3] === play.me, reveal = !mine || play.shown[i];
      out += '<li class="rp-line' + (mine ? ' mine' : '') + (i === play.i ? ' now' : '') + '"><span class="who" lang="zh-CN">' + U.esc(mine ? '你 (' + l[3] + ')' : l[3]) + '</span><div>' +
        (reveal ? '<p class="wl-zh">' + U.hz(l[0], l[1]) + ' ' + U.speakBtn(l[0], 'Play this line', null, l[1]) + '</p><p class="wl-py">' + U.esc(l[1]) + '</p><p class="wl-en">' + U.esc(l[2]) + '</p>'
          : '<p class="wl-en"><b>Say in Chinese:</b> ' + U.esc(l[2]) + '</p>' + (play.hide ? '' : '<p class="wl-zh rp-hint" lang="zh-CN">' + U.esc(l[0]) + '</p>')) +
        '</div></li>';
    }
    return out;
  }

  function rpNext(t) {
    if (play.i < 0) return '';
    if (play.i >= t.lines.length) return '<div class="rp-done"><p><b>Scene done.</b> Run it again in the other part, or change one detail (a time, a name, a bug) and say your lines with it.</p>' +
      '<div class="row"><button class="btn" type="button" data-rp="swap">Play the other part</button><a class="btn quiet" href="#/work/scenes">Back to scenes</a></div></div>';
    var l = t.lines[play.i], mine = l[3] === play.me;
    if (mine && !play.shown[play.i]) return '<div class="row rp-actions"><button class="btn primary" type="button" data-rp="reveal">I said it. Check</button><span class="small muted">Say it aloud first.</span></div>';
    return '<div class="row rp-actions"><button class="btn primary" type="button" data-rp="next">' + (play.i === t.lines.length - 1 ? 'Finish' : 'Next line') + '</button>' +
      '<button class="btn quiet" type="button" data-rp="again">Hear it again</button></div>';
  }

  function rpPaint(t, speakIt) {
    U.$('[data-rp-list]', root).innerHTML = rpLines(t);
    U.$('[data-rp-next]', root).innerHTML = rpNext(t);
    var now = U.$('.rp-line.now', root);
    if (now) now.scrollIntoView({ block: 'nearest', behavior: U.reducedMotion() ? 'auto' : 'smooth' });
    var btn = U.$('[data-rp-next] .btn.primary', root); if (btn) btn.focus({ preventScroll: true });
    if (speakIt && play.i < t.lines.length) {
      var l = t.lines[play.i];
      if (l[3] !== play.me || play.shown[play.i]) SP.speak(l[0], { py: l[1] });
    }
  }

  function rpFinish(t) {
    var r = S.state.reading[t.id] || (S.state.reading[t.id] = { count: 0, last: null });
    r.count++; r.last = U.today();
    S.save();
    L.markTask('scene');
    U.toast('Scene done (' + U.plural(r.count, 'time') + '). Today\'s scene block is ticked if it is in your plan.');
  }

  function stopRec() {
    if (recTimer) { clearTimeout(recTimer); recTimer = null; }
    if (recorder) { var r = recorder; recorder = null; return r.handle.stop().then(function (blob) { return { blob: blob, i: r.i }; }); }
    return Promise.resolve(null);
  }

  function showRec(res) {
    if (!res || !res.blob) return;
    var out = U.$('[data-out="' + res.i + '"]', root), b = U.$('[data-rec="' + res.i + '"]', root);
    if (out) out.innerHTML = '<audio controls src="' + URL.createObjectURL(res.blob) + '"></audio>';
    if (b) b.textContent = 'Record again';
  }

  /* ---------- Page ---------- */
  function render(main, params) {
    root = main;
    var tab = params[0] === 'play' ? 'play' : BODY[params[0]] ? params[0] : 'scenes';
    var t = tab === 'play' ? scenes().filter(function (x) { return x.id === params[1] && x.dialogue; })[0] : null;
    if (tab === 'play' && !t) tab = 'scenes';

    function paint() {
      if (tab === 'play') { main.innerHTML = playView(t); return; }
      main.innerHTML = U.pageHead('职场', 'Work & life', 'The Mandarin you need to work as an IT engineer and live in China.') +
        U.tabs(TABS, tab, '#/work') + '<div class="work-body">' + BODY[tab]() + '</div>';
    }
    paint();

    main.addEventListener('change', function (e) {
      var id = e.target.getAttribute('data-m');
      if (id) {
        if (e.target.checked) S.state.milestones[id] = U.today(); else delete S.state.milestones[id];
        S.save(); var y = window.scrollY; paint(); window.scrollTo(0, y);
        var again = U.$('#m-' + id, main); if (again) again.focus({ preventScroll: true });
        return;
      }
      if (e.target.name === 'me') { play.me = e.target.value; play.i = -1; play.shown = {}; SP.stop(); rpPaint(t); U.$('[data-rp="start"]', main).textContent = 'Start'; }
      if (e.target.hasAttribute('data-hide')) { play.hide = e.target.checked; if (play.i >= 0) rpPaint(t); }
    });

    main.addEventListener('click', function (e) {
      var rp = e.target.closest('[data-rp]');
      if (rp && t) {
        var a = rp.getAttribute('data-rp');
        if (a === 'start') { SP.stop(); play.i = 0; play.shown = {}; rp.textContent = 'Start again'; rpPaint(t, true); }
        if (a === 'reveal') { play.shown[play.i] = true; rpPaint(t, true); }
        if (a === 'again') SP.speak(t.lines[play.i][0], { py: t.lines[play.i][1] });
        if (a === 'next') {
          SP.stop();
          play.i++;
          if (play.i >= t.lines.length) rpFinish(t);
          rpPaint(t, true);
        }
        if (a === 'swap') {
          var who = speakers(t), k = who.indexOf(play.me);
          play.me = who[(k + 1) % who.length]; play.i = 0; play.shown = {};
          paint(); rpPaint(t, true);
        }
        return;
      }
      var b = e.target.closest('[data-rec]');
      if (!b) return;
      var i = b.getAttribute('data-rec');
      if (recorder && recorder.i === i) { stopRec().then(showRec); return; }
      stopRec().then(function (res) {
        showRec(res);
        SP.stop();
        return SP.record().then(function (handle) {
          recorder = { handle: handle, i: i };
          b.textContent = 'Stop recording';
          recTimer = setTimeout(function () { stopRec().then(showRec); }, 90000);
        });
      }).catch(function () { U.toast('Recording needs microphone access. Allow it in the address bar and try again.'); b.textContent = 'Record my answer'; });
    });
  }

  function leave() { stopRec(); }

  XE.pages.work = { title: 'Work & life', render: render, leave: leave };
})(window.XE);
