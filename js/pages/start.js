/* 开始 Start here: diagnosis, method, placement, settings. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L, D = XE.data;

  var CHECKS = [
    ['a', 'I can read an unfamiliar pinyin syllable (say qiǒng or zhuài) aloud without hesitating.'],
    ['b', 'Without looking, I can hear whether someone said mǎ or mà.'],
    ['c', 'I know what 氵 and 讠 mean when I see them inside a character.'],
    ['d', 'I can write 20 characters from memory.'],
    ['e', 'I can follow a slow children\'s story in Chinese without English subtitles.'],
    ['f', 'I can talk about my day for 2 minutes without stopping.']
  ];

  function recommend(sel) {
    if (!(sel.a && sel.b)) return { stage: 0, why: 'Your sound foundation needs the 14-day reset first. Everything else (listening, speaking, even remembering words) sits on top of pinyin and tones.' };
    if (sel.e && sel.f && sel.c && sel.d) return { stage: 2, why: 'You have the basics in place. Start at Elementary and lean on reading and conversation.' };
    return { stage: 1, why: 'Your sounds are solid. Start at Beginner and focus on listening volume, characters and speaking.' };
  }

  function render(main) {
    var p = S.state.profile;
    var timeline = D.stages.map(function (s) {
      return '<tr><td><b>Stage ' + s.id + '</b> ' + U.esc(s.en) + ' <span class="zh muted">' + s.zh + '</span></td><td class="nowrap">' + U.esc(s.when) + '</td><td>' + s.words.toLocaleString('en') + ' words</td><td>' + U.esc(s.canDo[0]) + '</td></tr>';
    }).join('');

    main.innerHTML = U.pageHead('开始', 'Start here', 'Your diagnosis, the method, and your plan settings.') +
    '<div class="prose">' +
      '<p class="lede">You have shown up for 247 days. That habit is the hardest part, and you already have it. What needs to change is what you do in those minutes.</p>' +

      '<h2>Where you are</h2>' +
      '<p>A Duolingo Score of 11 sits in the band Duolingo describes as early A1: talking about yourself and where you live, and asking and answering simple questions. That matches what you told me. You can introduce yourself and use a handful of phrases, but you cannot yet follow real speech or hold a conversation.</p>' +
      '<p>Your progress feels slow for two reasons, and neither of them is a lack of effort.</p>' +
      '<h3>The dose was small</h3>' +
      '<p>A typical Duolingo day is 10 to 15 minutes, so 247 days is roughly 40 to 60 hours. The US Foreign Service Institute puts Mandarin in its hardest group for English speakers, at around 2,200 class hours to reach professional working ability. You have done about 2 to 3% of that. Progress has not been slow for the hours you put in. The hours have been few.</p>' +
      '<h3>The type of practice was narrow</h3>' +
      '<p>Duolingo mostly trains recognition: you pick the right tile from a few options. Fluency needs recall and real-time processing, things the app rarely asks of you.</p>' +
    '</div>' +

    '<div class="cols" style="margin-top:22px; max-width: 900px">' +
      '<div><h3 class="h">What Duolingo gave you</h3><ul class="prose" style="padding-left:1.2em">' +
        '<li>A daily habit and a streak mindset</li><li>Passive familiarity with a few hundred words</li><li>Recognition of common characters when you see options</li><li>Basic sentence order (subject, time, place, verb)</li></ul></div>' +
      '<div><h3 class="h">What it did not train</h3><ul class="prose" style="padding-left:1.2em">' +
        '<li>A reliable sound system: pinyin spelling rules and the tones</li><li>Listening volume: hours of understandable, natural speech</li><li>Recall: pulling a word out of memory with nothing to pick from</li><li>How characters are built from parts</li><li>Speaking out loud, and writing your own sentences</li></ul></div>' +
    '</div>' +

    '<div class="prose">' +
      '<h2>What fluency will take</h2>' +
      '<p>An honest timeline at about 90 minutes a day, every day. People vary, and consistency matters more than talent.</p>' +
    '</div>' +
    '<div style="overflow-x:auto; max-width: 980px"><table class="tbl"><thead><tr><th>Stage</th><th>When</th><th>Vocabulary</th><th>You will be able to</th></tr></thead><tbody>' + timeline + '</tbody></table></div>' +

    '<div class="prose">' +
      '<h2>The method</h2>' +
      '<p>Six principles, chosen for someone exactly in your position: a Duolingo habit, almost no structured study, and a goal of real conversation.</p>' +
    '</div>' +
    '<dl class="defs">' +
      '<dt>Sounds first</dt><dd>Spend two weeks rebuilding pinyin and tones properly. Every word you learn afterwards is stored with the right sound, and listening gets easier because you can hear the differences.</dd>' +
      '<dt>Recall beats recognition</dt><dd>Review with spaced repetition and always answer from memory before revealing. Say words out loud. Write characters without a model.</dd>' +
      '<dt>Input is the engine</dt><dd>Listen to Chinese you mostly understand for 20 to 30 minutes or more every day. Understanding messages is what builds the language in your head; study only makes more input understandable.</dd>' +
      '<dt>Characters are built from parts</dt><dd>Learn about 60 components. After that, a new character is two or three familiar pieces plus a short story, not a pile of strokes.</dd>' +
      '<dt>Speak from week one</dt><dd>Shadow native audio daily, talk to yourself, and book a tutor from month two. Speaking is a separate skill that only grows by speaking.</dd>' +
      '<dt>Never miss twice</dt><dd>Busy days get the 30-minute minimum plan. Track every day here so you can see the chain and never lose your record.</dd>' +
    '</dl>' +

    '<div class="prose"><h2>Every day, and the long game</h2></div>' +
    '<div class="cols" style="max-width: 980px">' +
      '<div><h3 class="h">Every day</h3><ul class="prose" style="padding-left:1.2em">' +
        '<li>Clear your review cards first</li><li>Learn today\'s characters and words</li><li>Listen to understandable Chinese</li><li>Shadow and speak out loud</li><li>Read a little, write a little</li><li>Tick it off on the Today page</li></ul>' +
        '<p><a href="#/plan">See the daily plan</a></p></div>' +
      '<div><h3 class="h">Long-term strategy</h3><ul class="prose" style="padding-left:1.2em">' +
        '<li>Move through six stages with clear exit checks</li><li>Tutor sessions from month two</li><li>A monthly recording to hear your progress</li><li>Shift from study to input and conversation as you grow</li><li>Duolingo stays a 5-minute bonus, never the session</li><li>Back up every Sunday</li></ul>' +
        '<p><a href="#/path">See the goal and path</a></p></div>' +
    '</div>' +

    '<section class="section" aria-labelledby="h-place"><h2 class="h" id="h-place">Find your starting point</h2>' +
      '<p class="muted measure">Tick only what is clearly true today.</p>' +
      '<ul class="checks" data-place>' + CHECKS.map(function (c) {
        return '<li><input type="checkbox" id="pl-' + c[0] + '" data-k="' + c[0] + '"><label for="pl-' + c[0] + '">' + U.esc(c[1]) + '</label></li>';
      }).join('') + '</ul>' +
      '<p class="note" data-rec style="margin-top:14px"></p>' +
    '</section>' +

    '<section class="section" aria-labelledby="h-settings"><h2 class="h" id="h-settings">Your plan</h2>' +
      '<form data-form class="stack" style="max-width:820px">' +
        '<div class="form-grid">' +
          '<label class="field">Start date<input type="date" name="startDate" value="' + U.esc(p.startDate) + '"></label>' +
          '<label class="field">Current stage<select name="stage">' + D.stages.map(function (s) { return '<option value="' + s.id + '"' + (s.id === p.stage ? ' selected' : '') + '>Stage ' + s.id + ': ' + U.esc(s.en) + '</option>'; }).join('') + '</select></label>' +
        '</div>' +
        '<fieldset><legend>Daily intensity</legend><div class="seg">' + Object.keys(D.intensities).map(function (k) {
          var it = D.intensities[k];
          return '<label><input type="radio" name="intensity" value="' + k + '"' + (p.intensity === k ? ' checked' : '') + '><span>' + it.label + ', about ' + it.minutes + ' min</span></label>';
        }).join('') + '</div><p class="muted small" style="margin-top:8px">Standard is the default. Use minimum on busy days; it still counts.</p></fieldset>' +
        '<div class="form-grid">' +
          '<label class="field">New words a day<input type="number" min="0" max="40" name="newWords" value="' + p.newWords + '"></label>' +
          '<label class="field">New characters a day<input type="number" min="0" max="20" name="newChars" value="' + p.newChars + '"></label>' +
          '<label class="field">New review cards a day<span class="hint">Words and characters combined</span><input type="number" min="0" max="80" name="newCardsPerDay" value="' + p.newCardsPerDay + '"></label>' +
        '</div>' +
        '<div class="row"><button class="btn primary" type="submit">Save my plan</button><span class="muted small">You can change these any time.</span></div>' +
      '</form>' +
    '</section>';

    var place = U.$('[data-place]', main), out = U.$('[data-rec]', main);
    function updateRec() {
      var sel = {};
      U.$$('input', place).forEach(function (i) { sel[i.getAttribute('data-k')] = i.checked; });
      var r = recommend(sel);
      out.innerHTML = '<b>Suggested start: Stage ' + r.stage + ', ' + U.esc(D.stages[r.stage].en) + '.</b> ' + U.esc(r.why) +
        ' <button class="btn sm" type="button" data-use="' + r.stage + '">Use Stage ' + r.stage + '</button>';
    }
    place.addEventListener('change', updateRec);
    updateRec();
    out.addEventListener('click', function (e) {
      var b = e.target.closest('[data-use]');
      if (b) { U.$('select[name="stage"]', main).value = b.getAttribute('data-use'); U.$('select[name="stage"]', main).focus(); U.toast('Stage set in the form below. Save to confirm.'); }
    });

    U.$('[data-form]', main).addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(e.target);
      var num = function (k, d, lo, hi) { var v = Number(f.get(k)); return isFinite(v) && f.get(k) !== '' ? Math.max(lo, Math.min(hi, Math.round(v))) : d; };
      p.startDate = f.get('startDate') || p.startDate;
      p.stage = num('stage', p.stage, 0, 5);
      p.intensity = f.get('intensity') || 'standard';
      p.newWords = num('newWords', 10, 0, 40);
      p.newChars = num('newChars', 5, 0, 20);
      p.newCardsPerDay = num('newCardsPerDay', 20, 0, 80);
      p.setup = true;
      var rec = S.day();
      rec.goal = L.goal();
      delete rec.charQueue; // rebuild today's characters for the new stage
      S.save();
      U.toast('Plan saved. Here is today.');
      location.hash = '#/today';
    });
  }

  XE.pages.start = { title: 'Start here', render: render };
})(window.XE);
