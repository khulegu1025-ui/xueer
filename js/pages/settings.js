/* 设置 Settings: everything that shapes your daily session, saved as you change it.
   Today's session is rebuilt straight away, and every new day is built from these settings automatically. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data;
  var root = null;

  function seg(name, value, opts) {
    return '<div class="seg" role="radiogroup">' + opts.map(function (o) {
      return '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (String(value) === String(o[0]) ? ' checked' : '') + '><span>' + U.esc(o[1]) + '</span></label>';
    }).join('') + '</div>';
  }

  function previewHtml() {
    var list = L.tasks().filter(function (t) { return !t.bonus; });
    var p = S.state.profile;
    return '<h2 class="h">Your session</h2><p class="small muted">This is what Today will show, in this order. It updates as you change things.</p>' +
      '<ol class="preview-steps">' + list.map(function (t) { return '<li><span>' + U.esc(t.title) + '</span><span class="muted">' + t.minutes + ' min</span></li>'; }).join('') + '</ol>' +
      '<p class="preview-total"><b>' + L.goal() + ' minutes</b> a day. ' + p.newWords + ' new words and ' + p.newChars + ' new characters.</p>';
  }

  function skipHtml() {
    var p = S.state.profile, skip = p.skip || [];
    var i = { minimum: 0, standard: 1, intensive: 2 }[p.intensity]; if (i == null) i = 1;
    var all = D.plans[p.stage].filter(function (t) { return !t.bonus && t.min[i] > 0; });
    var words = L.wordsBefore();
    return all.map(function (t) {
      var later = t.unlock && words < t.unlock ? ', starts once you know ' + t.unlock + ' words (you know ' + words + ')' : '';
      return '<label class="check-row"><input type="checkbox" data-step="' + t.id + '"' + (skip.indexOf(t.id) < 0 ? ' checked' : '') + '> ' + U.esc(t.title) + ' <span class="muted small">' + t.min[i] + ' min' + later + '</span></label>';
    }).join('');
  }

  function paint() {
    var p = S.state.profile;
    root.innerHTML = U.pageHead('设置', 'Settings', 'Set this once. Changes save straight away, and every day\'s session is built from them automatically.') +
      '<p class="save-note" data-saved aria-live="polite">Saved automatically.</p>' +
      '<div class="settings">' +
        '<div class="settings-form">' +
          '<section class="set-group"><h2 class="h">Level and time</h2>' +
            '<label class="field">Your stage<span class="hint">Where you are now. Progress shows what each stage covers.</span><select data-set="stage">' + D.stages.map(function (s) {
              return '<option value="' + s.id + '"' + (s.id === p.stage ? ' selected' : '') + '>Stage ' + s.id + ': ' + U.esc(s.en) + '</option>';
            }).join('') + '</select></label>' +
            '<div class="field"><span>Time each day</span>' + seg('intensity', p.intensity, Object.keys(D.intensities).map(function (k) {
              return [k, D.intensities[k].label + ' (' + L.goal(p.stage, k) + ' min)'];
            })) + '</div>' +
            '<div class="field-row">' +
              '<label class="field">New words a day<input type="number" min="0" max="30" inputmode="numeric" data-set="newWords" value="' + p.newWords + '"></label>' +
              '<label class="field">New characters a day<input type="number" min="0" max="20" inputmode="numeric" data-set="newChars" value="' + p.newChars + '"></label>' +
              '<label class="field">New review cards a day<input type="number" min="0" max="80" inputmode="numeric" data-set="newCardsPerDay" value="' + p.newCardsPerDay + '"></label>' +
            '</div>' +
          '</section>' +

          '<section class="set-group"><h2 class="h">What to focus on</h2>' +
            '<div class="field"><span>Words and scenes first from</span>' + seg('focus', p.focus || 'balanced', [['balanced', 'Both'], ['work', 'Work and IT'], ['life', 'Daily life']]) + '</div>' +
            '<fieldset class="field"><legend>Steps in my session</legend><span class="hint">Turn off a step you do elsewhere, such as with a tutor.</span>' + skipHtml() + '</fieldset>' +
          '</section>' +

          '<section class="set-group"><h2 class="h">How things are shown</h2>' +
            '<div class="field"><span>Pinyin under sentences</span>' + seg('pinyin', p.pinyin === 'show' ? 'show' : 'tap', [['show', 'Always'], ['tap', 'Only when I tap']]) + '</div>' +
            '<label class="check-row"><input type="checkbox" data-set="handwriting"' + (p.handwriting !== false ? ' checked' : '') + '> Write new characters from memory, with every stroke checked</label>' +
            '<label class="check-row"><input type="checkbox" data-set="autoplay"' + (p.autoplay ? ' checked' : '') + '> Play the audio when a review card is revealed</label>' +
            '<label class="check-row"><input type="checkbox" data-set="production"' + (p.production ? ' checked' : '') + '> Production cards: once you know a word for a week, also ask me to say it from the English</label>' +
            '<label class="check-row"><input type="checkbox" data-set="toneColors"' + (p.toneColors ? ' checked' : '') + '> Colour characters by tone</label>' +
          '</section>' +

          '<section class="set-group"><h2 class="h">Dates</h2>' +
            '<div class="field-row">' +
              '<label class="field">I started on<input type="date" data-set="startDate" value="' + U.esc(p.startDate) + '" max="' + U.today() + '"></label>' +
              '<label class="field">Work-ready by (optional)<input type="date" data-set="targetDate" value="' + U.esc(p.targetDate || '') + '" min="' + U.addDays(U.today(), 1) + '"></label>' +
            '</div>' +
          '</section>' +

          '<section class="set-group"><h2 class="h">More</h2><ul class="link-list">' +
            '<li><a href="#/log/sound">Sound and voice</a>: recordings or browser voice, speed, and a sound check.</li>' +
            '<li><a href="#/log/backup">Backup and sync</a>: export your data or sync it to GitHub.</li>' +
            '<li><a href="#/plan">How the daily plan works</a>: the method behind each step.</li>' +
            '<li><a href="#/start">Redo the setup questions</a></li>' +
          '</ul></section>' +
        '</div>' +
        '<aside class="settings-preview" data-preview>' + previewHtml() + '</aside>' +
      '</div>';
  }

  function saved(what) {
    var p = S.state.profile;
    var rec = S.day(); rec.goal = L.goal();
    S.save();
    XE.daily.plan();   // rebuild today's session from the new settings
    var el = U.$('[data-saved]', root);
    if (el) el.textContent = (what ? what + ' saved. ' : 'Saved. ') + 'Today\'s session is updated.';
    var pv = U.$('[data-preview]', root); if (pv) pv.innerHTML = previewHtml();

  }

  function render(main) {
    root = main;
    paint();
    main.addEventListener('change', function (e) {
      var t = e.target, p = S.state.profile, k = t.getAttribute('data-set');
      if (t.name === 'intensity') { p.intensity = t.value; saved('Daily time'); var box = U.$('.set-group fieldset', root); if (box) box.innerHTML = '<legend>Steps in my session</legend><span class="hint">Turn off a step you do elsewhere, such as with a tutor.</span>' + skipHtml(); return; }
      if (t.name === 'focus') { p.focus = t.value; saved('Focus'); return; }
      if (t.name === 'pinyin') { p.pinyin = t.value; saved('Pinyin'); return; }
      var step = t.getAttribute('data-step');
      if (step) {
        var skip = (p.skip || []).filter(function (x) { return x !== step; });
        if (!t.checked) skip.push(step);
        var i = { minimum: 0, standard: 1, intensive: 2 }[p.intensity]; if (i == null) i = 1;
        var left = D.plans[p.stage].filter(function (x) { return !x.bonus && x.min[i] > 0 && skip.indexOf(x.id) < 0; }).length;
        if (!left) { t.checked = true; U.toast('Keep at least one step in your session.'); return; }
        p.skip = skip; saved('Steps');
        return;
      }
      if (!k) return;
      if (k === 'stage') {
        XE.goal.setStage(Number(t.value));
        p.skip = [];
        saved('Stage');
        var y = window.scrollY; paint(); window.scrollTo(0, y);
        var sel = U.$('[data-set="stage"]', root); if (sel) sel.focus();
        return;
      }
      if (k === 'newWords' || k === 'newChars' || k === 'newCardsPerDay') {
        var max = Number(t.max), v = Math.max(0, Math.min(max, Math.round(Number(t.value) || 0)));
        t.value = v; p[k] = v; saved();
        return;
      }
      if (k === 'startDate') {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(t.value) || t.value > U.today()) { t.value = p.startDate; U.toast('Pick a date up to today.'); return; }
        p.startDate = t.value; saved('Start date'); return;
      }
      if (k === 'targetDate') {
        if (t.value && t.value <= U.today()) { t.value = p.targetDate || ''; U.toast('Pick a date in the future.'); return; }
        p.targetDate = t.value || ''; saved('Target date'); return;
      }
      if (t.type === 'checkbox') { p[k] = t.checked; saved(); }
    });
  }

  XE.pages.settings = { title: 'Settings', render: render };
})(window.XE);
