/* 记录 Record: history and charts, backup and GitHub sync, settings. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data, SP = XE.speech, G = XE.sync, R = XE.srs;
  var TABS = [['history', 'History'], ['backup', 'Backup & sync'], ['settings', 'Settings']];
  var root = null, tab = 'history', showAll = false, onResize = null, onVoices = null;

  /* ---------- History ---------- */
  function taskTitles() {
    var m = {};
    Object.keys(D.plans).forEach(function (st) { D.plans[st].forEach(function (t) { if (!m[t.id]) m[t.id] = t.title; }); });
    (D.plans[S.state.profile.stage] || []).forEach(function (t) { m[t.id] = t.title; });
    return m;
  }

  function niceStep(raw) {
    var steps = [5, 10, 15, 30, 60, 90, 120, 180, 240, 360];
    for (var i = 0; i < steps.length; i++) if (steps[i] >= raw) return steps[i];
    return Math.ceil(raw / 60) * 60;
  }

  function barPath(x, y, w, base) {
    var h = base - y, r = Math.min(4, h, w / 2);
    if (h <= 0) return '';
    return 'M' + x + ' ' + base + 'V' + (y + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w) + ' ' + (y + r) + 'V' + base + 'Z';
  }

  function chartSvg(W) {
    var H = 230, m = { l: 44, r: 58, t: 18, b: 30 };
    var keys = [];
    for (var i = 29; i >= 0; i--) keys.push(U.addDays(U.today(), -i));
    var vals = keys.map(function (k) { return L.minutes(S.state.days[k]); });
    var goal = L.goal();
    var top = Math.max(goal * 1.15, Math.max.apply(null, vals), 20);
    var step = niceStep(top / 4);
    var max = Math.ceil(top / step) * step;
    var iw = W - m.l - m.r, ih = H - m.t - m.b, slot = iw / keys.length;
    var bw = Math.max(3, Math.min(18, slot * 0.62));
    var base = m.t + ih;
    var y = function (v) { return m.t + ih - (v / max) * ih; };
    var out = '';
    for (var v = 0; v <= max; v += step) {
      out += '<line class="' + (v === 0 ? 'axis' : 'gridl') + '" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/>' +
        '<text x="' + (m.l - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + '</text>';
    }
    out += '<text x="' + (m.l - 8) + '" y="' + (m.t - 6) + '" text-anchor="end">min</text>';
    keys.forEach(function (k, i) {
      var cx = m.l + slot * i + slot / 2, val = vals[i];
      var rec = S.state.days[k];
      var g = rec && rec.goal ? rec.goal : goal;
      var label = U.fmtDate(k, { weekday: 'short', day: 'numeric', month: 'short' }) + ': ' + (val ? U.hours(val) + (val >= g * 0.8 ? ', goal met' : ' of ' + g + ' min goal') : (L.active(rec) ? 'some study, no minutes logged' : 'no study'));
      out += '<g class="col" tabindex="0" role="img" aria-label="' + U.esc(label) + '" data-tip="' + U.esc(label) + '" data-x="' + cx + '" data-y="' + (val ? y(val) : base) + '">' +
        '<rect class="hit" x="' + (m.l + slot * i) + '" y="' + m.t + '" width="' + slot + '" height="' + ih + '"/>' +
        (val ? '<path class="bar" d="' + barPath(cx - bw / 2, y(Math.min(val, max)), bw, base) + '"/>' : '') + '</g>';
      if ((keys.length - 1 - i) % 7 === 0) {
        out += '<text x="' + cx + '" y="' + (H - 10) + '" text-anchor="middle">' + (i === keys.length - 1 ? 'Today' : U.esc(U.fmtDate(k, { day: 'numeric', month: 'short' }))) + '</text>';
      }
    });
    out += '<line class="goal" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + y(goal) + '" y2="' + y(goal) + '"/>' +
      '<text class="goal-label" x="' + (W - m.r + 6) + '" y="' + (y(goal) - 3) + '">Goal</text>' +
      '<text class="goal-label" x="' + (W - m.r + 6) + '" y="' + (y(goal) + 10) + '">' + goal + ' min</text>';
    return '<svg class="chart" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Minutes studied per day, last 30 days">' + out + '</svg>';
  }

  function paintChart() {
    var wrap = U.$('[data-chart]', root);
    if (!wrap) return;
    var W = Math.max(320, Math.min(820, wrap.clientWidth || 820));
    wrap.innerHTML = chartSvg(W) + '<div class="chart-tip" hidden></div>';
  }

  function showTip(g) {
    var tip = U.$('.chart-tip', root);
    if (!tip) return;
    tip.textContent = g.getAttribute('data-tip');
    tip.hidden = false;
    var half = tip.offsetWidth / 2, wrapW = tip.parentNode.clientWidth;
    tip.style.left = Math.max(half, Math.min(wrapW - half, Number(g.getAttribute('data-x')))) + 'px';
    tip.style.top = (Number(g.getAttribute('data-y')) - 8) + 'px';
  }
  function hideTip() { var tip = U.$('.chart-tip', root); if (tip) tip.hidden = true; }

  function months() {
    var by = {};
    Object.keys(S.state.days).forEach(function (k) {
      var rec = S.state.days[k];
      if (!L.active(rec)) return;
      var mk = k.slice(0, 7);
      var x = by[mk] || (by[mk] = { days: 0, min: 0, met: 0, reviews: 0 });
      x.days++; x.min += L.minutes(rec); x.reviews += rec.reviews || 0;
      if (L.level(rec) === 2) x.met++;
    });
    return Object.keys(by).sort().reverse().map(function (k) { return [k, by[k]]; });
  }

  function historyTab() {
    var t = L.totals(), c = R.counts();
    var readCount = Object.keys(S.state.reading).reduce(function (a, k) { return a + (S.state.reading[k].count || 0); }, 0);
    var journal = (S.state.journal || []).filter(function (j) { return !j.deleted; }).length;
    var facts = [
      ['Day ' + L.dayNumber(), 'since ' + U.fmtShort(S.state.profile.startDate)],
      [t.days, 'days studied'], [U.hours(t.minutes), 'total time'],
      [L.streak(), 'day streak'], [L.longest(), 'longest streak'],
      [t.reviews, 'reviews done'], [c.words, 'words in review'], [L.learnedCount(), 'characters learned'],
      [readCount, 'texts read'], [journal, 'journal entries']
    ];
    var titles = taskTitles();
    var keys = Object.keys(S.state.days).filter(function (k) { return L.active(S.state.days[k]); }).sort().reverse();
    var shown = showAll ? keys : keys.slice(0, 60);
    var ms = months();

    return '<ul class="facts" style="margin-bottom:34px">' + facts.map(function (f) { return '<li><b>' + U.esc(f[0]) + '</b><span>' + U.esc(f[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<section aria-labelledby="h-chart"><h2 class="h" id="h-chart">Last 30 days</h2>' +
        '<p class="small muted" style="margin-top:-6px">Minutes per day against your current goal. Hover or focus a day for details; the table below has every day.</p>' +
        '<div class="chart-wrap" data-chart></div></section>' +
      (ms.length ? '<section class="section" aria-labelledby="h-months"><h2 class="h" id="h-months">By month</h2>' +
        '<div style="overflow-x:auto"><table class="tbl stat-table" style="max-width:760px"><thead><tr><th scope="col">Month</th><th scope="col" class="num">Days studied</th><th scope="col" class="num">Goal met</th><th scope="col" class="num">Total time</th><th scope="col" class="num">Per study day</th><th scope="col" class="num">Reviews</th></tr></thead><tbody>' +
        ms.map(function (x) {
          var d = U.parseKey(x[0] + '-01');
          return '<tr><td>' + U.esc(d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })) + '</td><td class="num">' + x[1].days + '</td><td class="num">' + x[1].met + '</td><td class="num">' + U.hours(x[1].min) + '</td><td class="num">' + Math.round(x[1].min / x[1].days) + ' min</td><td class="num">' + x[1].reviews + '</td></tr>';
        }).join('') + '</tbody></table></div></section>' : '') +

      '<section class="section" aria-labelledby="h-days"><div class="spread"><h2 class="h" id="h-days">Every study day</h2><span class="small muted">' + U.plural(keys.length, 'day') + '</span></div>' +
      (keys.length ? '<div style="overflow-x:auto"><table class="tbl history"><thead><tr><th scope="col">Date</th><th scope="col" class="num">Time</th><th scope="col"><span class="sr">Goal</span></th><th scope="col">Done</th><th scope="col" class="num">Reviews</th><th scope="col">New characters</th><th scope="col">Note</th></tr></thead><tbody>' +
        shown.map(function (k) {
          var r = S.state.days[k], lv = L.level(r);
          var done = Object.keys(r.tasks || {}).map(function (id) { return '<span class="tag">' + U.esc(titles[id] || id) + '</span>'; }).join('');
          return '<tr><td class="nowrap">' + U.esc(U.fmtDate(k, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })) + '</td>' +
            '<td class="num nowrap">' + U.hours(L.minutes(r)) + (r.manual != null && r.manual !== '' ? ' <span class="small muted" title="Entered by hand">*</span>' : '') + '</td>' +
            '<td>' + (lv === 2 ? U.seal('学', k) : '<span style="opacity:.55">' + U.seal('习', k) + '</span>') + '<span class="sr">' + (lv === 2 ? 'Goal met' : 'Some study') + '</span></td>' +
            '<td>' + (done || '<span class="small muted">none ticked</span>') + '</td><td class="num">' + (r.reviews || 0) + '</td>' +
            '<td lang="zh-CN" class="zh">' + U.esc((r.chars || []).join(' ')) + '</td><td class="small">' + U.esc(r.note || '') + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        (keys.length > 60 ? '<p><button class="btn sm quiet" type="button" data-act="all">' + (showAll ? 'Show the latest 60' : 'Show all ' + keys.length + ' days') + '</button></p>' : '') +
        '<p class="small muted">* time entered by hand. 学 means the goal was met (80% of planned minutes); 习 means some study.</p>'
        : '<p class="muted">No study days yet. Tick a block on the Today page and it shows up here.</p>') + '</section>' +

      '<section class="section" aria-labelledby="h-past"><h2 class="h" id="h-past">Log a past day</h2>' +
        '<p class="small muted measure">Studied but forgot to log it? Pick a skill to add the minutes to that day\'s hours for that skill. Leave it on "Whole day" to set the day\'s total instead.</p>' +
        '<form class="form-grid" data-past style="align-items:end">' +
          '<label class="field">Date<input type="date" name="date" required max="' + U.today() + '" value="' + U.addDays(U.today(), -1) + '"></label>' +
          '<label class="field">Skill<select name="skill"><option value="">Whole day (total)</option>' + XE.goal.SKILLS.map(function (k) { return '<option value="' + k + '">' + U.esc(D.skills[k].en) + '</option>'; }).join('') + '</select></label>' +
          '<label class="field">Minutes<input type="number" name="min" min="0" max="900" required></label>' +
          '<label class="field">Note<input type="text" name="note" maxlength="200"></label>' +
          '<div><button class="btn" type="submit">Save day</button></div>' +
        '</form></section>';
  }

  /* ---------- Backup & sync ---------- */
  function backupTab() {
    var b = S.state.backup, c = G.config(), hasToken = !!G.token();
    return '<div class="cols" style="align-items:start">' +
      '<section aria-labelledby="h-file"><h2 class="h" id="h-file">Backup file</h2>' +
        '<p class="measure">Everything you do is saved in this browser. Clearing site data, a different browser, or a new computer starts empty, so keep a copy. ' +
        'Last download: <b>' + (b.lastExport ? U.esc(U.ago(b.lastExport)) : 'never') + '</b>.</p>' +
        '<div class="row"><button class="btn primary" type="button" data-act="export">Download backup</button></div>' +
        '<h3 style="margin:26px 0 8px;font-size:1rem">Restore from a file</h3>' +
        '<form class="stack" data-import>' +
          '<input type="file" name="file" accept=".json,application/json" required aria-label="Backup file">' +
          '<div class="seg" role="radiogroup" aria-label="How to restore"><label><input type="radio" name="mode" value="merge" checked><span>Merge with this browser</span></label><label><input type="radio" name="mode" value="replace"><span>Replace this browser</span></label></div>' +
          '<p class="small muted" style="margin:0">Merge keeps the most recent version of everything from both. Replace throws away what is in this browser.</p>' +
          '<button class="btn" type="submit">Restore</button>' +
        '</form>' +
      '</section>' +

      '<section aria-labelledby="h-gh"><h2 class="h" id="h-gh">Sync to GitHub</h2>' +
        '<p class="measure">Saves your record as a JSON file in a GitHub repository, so it survives on any device. Each sync is a commit named after your day, for example "Study log ' + U.today() + ': 45 min, streak 12".</p>' +
        '<form class="stack" data-gh autocomplete="off">' +
          '<div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr))">' +
            '<label class="field">Owner<span class="hint">Your GitHub username</span><input type="text" name="owner" value="' + U.esc(c.owner) + '" spellcheck="false"></label>' +
            '<label class="field">Repository<span class="hint">For example chinese-progress</span><input type="text" name="repo" value="' + U.esc(c.repo) + '" spellcheck="false"></label>' +
            '<label class="field">Branch<input type="text" name="branch" value="' + U.esc(c.branch) + '" spellcheck="false"></label>' +
            '<label class="field">File path<input type="text" name="path" value="' + U.esc(c.path) + '" spellcheck="false"></label>' +
          '</div>' +
          '<label class="field">Access token<span class="hint">' + (hasToken ? 'A token is saved in this browser. Leave empty to keep it.' : 'Fine-grained token, see the steps below.') + '</span>' +
            '<input type="password" name="token" autocomplete="new-password" spellcheck="false" placeholder="' + (hasToken ? 'Saved' : 'github_pat_…') + '"></label>' +
          '<div class="row"><button class="btn primary" type="submit">Save settings</button>' +
            '<button class="btn" type="button" data-act="test">Test connection</button>' +
            '<button class="btn" type="button" data-act="sync">Sync now</button>' +
            '<button class="btn quiet" type="button" data-act="pull">Load from GitHub</button>' +
            (hasToken ? '<button class="btn quiet" type="button" data-act="forget">Remove token</button>' : '') + '</div>' +
          '<label class="check-row"><input type="checkbox" data-set="autoSync"' + (S.state.profile.autoSync ? ' checked' : '') + '> Sync automatically (a few minutes after changes, and when you leave the page)</label>' +
        '</form>' +
        '<p data-ghstatus aria-live="polite" class="small" style="margin-top:10px">' + ghStatus() + '</p>' +
        '<details style="margin-top:14px"><summary>How to set it up (5 minutes)</summary><ol class="steps" style="margin-top:10px">' +
          '<li><span>Create a <b>private</b> repository on GitHub for your data, for example <code>chinese-progress</code>. Keep it separate from the public repository that hosts this site.</span></li>' +
          '<li><span>Go to GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.</span></li>' +
          '<li><span>Repository access: Only select repositories → pick the data repository. Permissions → Repository permissions → Contents: Read and write. Nothing else.</span></li>' +
          '<li><span>Choose an expiry (for example 1 year), generate, and paste the token above. Then Save settings, Test connection, Sync now.</span></li>' +
          '<li><span>On a new device: fill in the same settings and press Load from GitHub.</span></li>' +
        '</ol></details>' +
        '<p class="note warn small" style="margin-top:14px">The token is stored only in this browser\'s local storage. It is never put in backup files or in the synced file. Anyone who uses this browser profile could use it, so do not set it up on a shared computer. If the data repository is public, your journal and notes are public too.</p>' +
      '</section></div>';
  }

  function ghStatus() {
    var b = S.state.backup;
    if (G.busy) return 'Syncing…';
    if (G.lastError) return '<span style="color:var(--seal)">Last sync failed: ' + U.esc(G.lastError) + '</span>';
    if (!G.ready()) return 'Not set up.';
    return b.lastSync ? 'Last synced ' + U.esc(U.ago(b.lastSync)) + (G.dirty() ? ', with changes since.' : ', up to date.') : 'Set up, not synced yet.';
  }
  function setStatus(html) { var el = U.$('[data-ghstatus]', root); if (el) el.innerHTML = html; }

  /* ---------- Settings ---------- */
  function voiceOptions() {
    var cur = S.state.profile.voiceURI;
    return '<option value="">Automatic (best available)</option>' + SP.zh.map(function (v) {
      return '<option value="' + U.esc(v.voiceURI) + '"' + (v.voiceURI === cur ? ' selected' : '') + '>' + U.esc(v.name + ' (' + v.lang + ')') + '</option>';
    }).join('');
  }

  var soundResult = { rec: null, voice: null };
  function soundHtml() {
    var st = SP.status();
    function res(v) { return v == null ? '<span class="muted">Not tested</span>' : v === 'ok' ? '<span class="ok-text">Played. If you heard it, it works.</span>' : v === 'busy' ? '<span class="muted">Playing…</span>' : '<span class="warn-text">No sound came through.</span>'; }
    return '<div class="sc-row"><div><b>Recordings</b><span class="small muted">' + st.words.toLocaleString('en') + ' words and ' + st.syllables.toLocaleString('en') + ' syllables, loaded from cdn.jsdelivr.net when played.</span></div>' +
        '<button class="btn sm" type="button" data-act="test-rec">Play 学习</button><span data-res="rec">' + res(soundResult.rec) + '</span></div>' +
      '<div class="sc-row"><div><b>Browser voice</b><span class="small muted">' + (st.voice ? U.esc(st.voice.name) + ' (' + U.esc(st.voice.lang) + ')' : st.supported ? 'No Chinese voice in this browser.' : 'This browser has no speech voice.') + '</span></div>' +
        '<button class="btn sm" type="button" data-act="test-voice"' + (st.supported ? '' : ' disabled') + '>Play a sentence</button><span data-res="voice">' + res(soundResult.voice) + '</span></div>' +
      (st.voice ? '' : '<details class="small" style="margin-top:8px"><summary>How to add a Chinese voice</summary><ul style="margin:8px 0 0;padding-left:1.2em">' +
        '<li>Windows: Settings → Time &amp; language → Speech → Add voices → Chinese (Simplified, China). Restart the browser.</li>' +
        '<li>Mac: System Settings → Accessibility → Spoken Content → System voice → Manage voices → Chinese (Mandarin, China).</li>' +
        '<li>Android: Settings → Text-to-speech → install Chinese voice data. iPhone: Settings → Accessibility → Spoken Content → Voices → Chinese.</li>' +
        '<li>Microsoft Edge has natural Chinese voices built in.</li></ul></details>') +
      '<p class="small muted" style="margin-top:6px">No sound at all? Check the tab is not muted and the device volume is up.</p>';
  }
  function paintSound() { var el = U.$('[data-sound]', root); if (el) el.innerHTML = soundHtml(); }

  function settingsTab() {
    var p = S.state.profile;
    return '<div class="stack" style="max-width:820px">' +
      '<section aria-labelledby="h-voice"><h2 class="h" id="h-voice">Sound</h2>' +
        '<p class="small muted measure">Words and single syllables play recordings of native speakers. Sentences use your browser\'s Chinese voice, or the recordings word by word when there is no voice.</p>' +
        '<div class="sound-check" data-sound>' + soundHtml() + '</div>' +
        '<div class="form-grid" style="margin-top:16px">' +
        '<label class="field">Sound source<select data-set="audio">' +
          [['auto', 'Automatic (recordings for words, voice for sentences)'], ['recordings', 'Recordings only (word by word)'], ['voice', 'Browser voice only']].map(function (o) { return '<option value="' + o[0] + '"' + (SP.mode() === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
        '<label class="field">Chinese voice<select data-set="voiceURI">' + voiceOptions() + '</select></label>' +
        '<label class="field">Voice speed <output data-rate-out>' + p.rate + '</output><input type="range" min="0.5" max="1.1" step="0.05" value="' + p.rate + '" data-set="rate"></label>' +
      '</div></section>' +

      '<section class="section" aria-labelledby="h-disp"><h2 class="h" id="h-disp">Display and review</h2><div class="stack">' +
        '<label class="check-row"><input type="checkbox" data-set="toneColors"' + (p.toneColors !== false ? ' checked' : '') + '> <span>Colour characters and pinyin by tone: ' +
          '<span class="t1">1 high</span>, <span class="t2">2 rising</span>, <span class="t3">3 low</span>, <span class="t4">4 falling</span>, <span class="t5">neutral</span></span></label>' +
        '<label class="check-row"><input type="checkbox" data-set="autoplay"' + (p.autoplay ? ' checked' : '') + '> Play audio automatically in reviews</label>' +
        '<label class="check-row"><input type="checkbox" data-set="production"' + (p.production ? ' checked' : '') + '> Add English to Chinese cards for words you know well (recall practice)</label>' +
      '</div></section>' +

      '<section class="section" aria-labelledby="h-nums"><h2 class="h" id="h-nums">Daily numbers</h2><div class="form-grid">' +
        '<label class="field">New words a day<input type="number" min="0" max="40" value="' + p.newWords + '" data-set="newWords"></label>' +
        '<label class="field">New characters a day<input type="number" min="0" max="20" value="' + p.newChars + '" data-set="newChars"></label>' +
        '<label class="field">New review cards a day<span class="hint">Caps how fast added words enter review</span><input type="number" min="0" max="100" value="' + p.newCardsPerDay + '" data-set="newCardsPerDay"></label>' +
        '<label class="field">Start date<span class="hint">Day 1 of this plan</span><input type="date" max="' + U.today() + '" value="' + U.esc(p.startDate) + '" data-set="startDate"></label>' +
      '</div><p class="small muted" style="margin-top:10px">Stage is set on the <a href="#/path">Goal &amp; path</a> page; daily time on the <a href="#/plan">Daily plan</a>.</p></section>' +

      '<section class="section danger-zone" aria-labelledby="h-reset"><h2 class="h" id="h-reset" style="font-size:var(--s1)">Erase everything</h2>' +
        '<p class="small">Deletes all progress in this browser. Download a backup first. It does not touch a GitHub copy.</p>' +
        '<button class="btn danger" type="button" data-act="reset">Erase all progress in this browser</button></section>' +
      '</div>';
  }

  /* ---------- Page ---------- */
  function paint() {
    var body = U.$('[data-body]', root);
    if (tab === 'history') { body.innerHTML = historyTab(); paintChart(); }
    if (tab === 'backup') body.innerHTML = backupTab();
    if (tab === 'settings') body.innerHTML = settingsTab();
  }

  function cleanRepo(owner, repo) {
    owner = owner.trim().replace(/^@/, ''); repo = repo.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/, '');
    if (repo.indexOf('/') > 0) { var p = repo.split('/'); owner = owner || p[0]; repo = p[1]; }
    return { owner: owner, repo: repo };
  }

  function afterDataChange(msg) {
    L.buildCharInfo();
    XE.app.updateChrome();
    paint();
    if (msg) U.toast(msg);
  }

  function render(main, params) {
    root = main;
    tab = TABS.map(function (t) { return t[0]; }).indexOf(params[0]) >= 0 ? params[0] : 'history';
    main.innerHTML = U.pageHead('记录', 'Log & backup', 'Every day you study, kept safe: history, backups and settings.') + U.tabs(TABS, tab, '#/log') + '<div data-body></div>';
    paint();

    onResize = U.debounce(function () { if (tab === 'history') paintChart(); }, 150);
    window.addEventListener('resize', onResize);
    onVoices = function () { var s = U.$('select[data-set="voiceURI"]', root); if (s) s.innerHTML = voiceOptions(); paintSound(); };
    document.addEventListener('xe:voices', onVoices);

    main.addEventListener('mouseover', function (e) { var g = e.target.closest && e.target.closest('.chart .col'); if (g) showTip(g); });
    main.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest('.chart .col') && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.chart .col'))) hideTip(); });
    main.addEventListener('focusin', function (e) { var g = e.target.closest && e.target.closest('.chart .col'); if (g) showTip(g); else hideTip(); });

    main.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]');
      if (!a) return;
      var act = a.getAttribute('data-act');
      if (act === 'all') { showAll = !showAll; paint(); return; }
      if (act === 'test-rec' || act === 'test-voice') {
        var which = act === 'test-rec' ? 'rec' : 'voice';
        soundResult[which] = 'busy'; paintSound();
        (which === 'rec' ? SP.testRecording() : SP.testVoice()).then(function (res) { soundResult[which] = res === 'ok' ? 'ok' : 'fail'; paintSound(); });
        return;
      }
      if (act === 'export') {
        S.state.backup.lastExport = new Date().toISOString();
        S.save({ keepTime: true });
        U.download('xueer-progress-' + U.today() + '.json', S.exportJSON());
        paint();
        U.toast('Backup downloaded. Keep it somewhere safe, such as cloud storage.');
      }
      if (act === 'test') {
        if (!G.ready()) { setStatus('Fill in owner, repository and token, then Save settings.'); return; }
        setStatus('Testing…');
        G.test().then(function (info) {
          setStatus('Connected to <b>' + U.esc(info.name) + '</b>. ' + (info.private ? 'Private repository.' : '<span style="color:var(--seal)">This repository is public: anyone can read your record.</span>') +
            (info.push === false ? ' <span style="color:var(--seal)">The token cannot write here.</span>' : ''));
        }).catch(function (err) { setStatus('<span style="color:var(--seal)">' + U.esc(err.message) + '</span>'); });
      }
      if (act === 'sync') {
        setStatus('Syncing…');
        G.sync().then(function () { afterDataChange('Synced to GitHub.'); }).catch(function (err) { setStatus('<span style="color:var(--seal)">' + U.esc(err.message) + '</span>'); });
      }
      if (act === 'pull') {
        if (!G.ready()) { setStatus('Fill in owner, repository and token, then Save settings.'); return; }
        if (!confirm('Replace everything in this browser with the copy on GitHub? Use Sync now instead if this browser has progress you want to keep.')) return;
        setStatus('Loading…');
        G.pullReplace().then(function () { afterDataChange('Loaded your record from GitHub.'); }).catch(function (err) { setStatus('<span style="color:var(--seal)">' + U.esc(err.message) + '</span>'); });
      }
      if (act === 'forget') {
        if (!confirm('Remove the saved token from this browser? Sync stops until you add one again.')) return;
        G.setToken('');
        paint();
        U.toast('Token removed from this browser.');
      }
      if (act === 'reset') {
        var typed = prompt('This erases all progress in this browser and cannot be undone. Type DELETE to confirm.');
        if (typed !== 'DELETE') { if (typed != null) U.toast('Nothing was erased.'); return; }
        S.reset();
        try { localStorage.removeItem('xueer.draft'); } catch (err) { /* ignore */ }
        location.hash = '#/start';
      }
    });

    main.addEventListener('change', function (e) {
      var k = e.target.getAttribute('data-set');
      if (!k) return;
      var p = S.state.profile, el = e.target;
      if (el.type === 'checkbox') p[k] = el.checked;
      else if (el.type === 'number') { var n = Math.round(Number(el.value)); if (isNaN(n)) return; p[k] = Math.max(Number(el.min) || 0, Math.min(Number(el.max) || 999, n)); el.value = p[k]; }
      else if (k === 'rate') p[k] = Number(el.value);
      else if (k === 'startDate') { if (!/^\d{4}-\d{2}-\d{2}$/.test(el.value) || el.value > U.today()) return; p[k] = el.value; }
      else p[k] = el.value;
      S.save();
      if (k === 'autoSync' && p.autoSync && !G.ready()) U.toast('Auto-sync starts once owner, repository and token are saved.');
      else U.toast('Saved.');
    });
    main.addEventListener('input', function (e) {
      if (e.target.getAttribute('data-set') === 'rate') { var o = U.$('[data-rate-out]', root); if (o) o.textContent = e.target.value; }
    });

    main.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, fd = new FormData(f);
      if (f.hasAttribute('data-past')) {
        var k = String(fd.get('date') || ''), min = Math.round(Number(fd.get('min')));
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || k > U.today() || isNaN(min) || min < 0) { U.toast('Check the date and minutes.'); return; }
        var note = String(fd.get('note') || '').trim(), skill = String(fd.get('skill') || '');
        if (skill) {
          if (min < 1) { U.toast('Enter at least 1 minute.'); return; }
          L.addExtra(k, skill, min, note);
        } else {
          var rec = S.day(k);
          rec.manual = min;
          if (note) rec.note = note;
          S.save();
        }
        paint();
        U.toast('Saved ' + U.hours(min) + ' for ' + U.fmtShort(k) + '.');
      }
      if (f.hasAttribute('data-import')) {
        var file = f.elements.file.files[0], mode = fd.get('mode');
        if (!file) return;
        file.text().then(function (txt) {
          var data;
          try { data = JSON.parse(txt); } catch (err) { U.toast('That file is not valid JSON.'); return; }
          if (!S.isValid(data)) { U.toast('That is not a 学而 backup file.'); return; }
          if (mode === 'replace') {
            if (!confirm('Replace everything in this browser with this file?')) return;
            S.replace(data);
            afterDataChange('Restored from the file.');
          } else {
            S.state = S.merge(S.state, data);
            S.save();
            afterDataChange('Merged the file with this browser.');
          }
        });
      }
      if (f.hasAttribute('data-gh')) {
        var r = cleanRepo(String(fd.get('owner') || ''), String(fd.get('repo') || ''));
        var path = String(fd.get('path') || '').trim().replace(/^\/+/, '') || 'progress/xueer-progress.json';
        if (!/\.json$/i.test(path)) path += '.json';
        G.setConfig({ owner: r.owner, repo: r.repo, branch: String(fd.get('branch') || '').trim() || 'main', path: path });
        var tok = String(fd.get('token') || '').trim();
        if (tok) G.setToken(tok);
        paint();
        XE.app.updateChrome();
        U.toast(G.ready() ? 'Saved. Test the connection, then sync.' : 'Saved. Add the missing fields to start syncing.');
      }
    });
  }

  function leave() {
    if (onResize) window.removeEventListener('resize', onResize);
    if (onVoices) document.removeEventListener('xe:voices', onVoices);
  }

  XE.pages.log = { title: 'Log & backup', render: render, leave: leave };
})(window.XE);
