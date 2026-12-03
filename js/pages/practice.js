/* 练习 Practice: every tool in one place, for practice beyond today's session. */
(function (XE) {
  'use strict';
  var U = XE.U, S = XE.store, L = XE.L;

  function groups() {
    var c = XE.srs.counts(), due = c.due + c.newToday;
    return [
      { name: 'Remember', note: 'Build the words and characters you can recognise.', items: [
        ['#/review', '复习', 'Review', due ? U.plural(due, 'card') + ' waiting.' : 'Nothing due. Cards come back just before you would forget them.'],
        ['#/hanzi', '汉字', 'Characters', 'Why each character means what it means, and writing with every stroke checked. ' + L.learnedCount() + ' learned.'],
        ['#/vocab', '词汇', 'Vocabulary', 'Browse words by topic, grammar patterns, and add your own. ' + c.words + ' in review.']
      ] },
      { name: 'Use', note: 'Hear it, say it, read it, write it.', items: [
        ['#/speak', '口语', 'Speaking and listening', 'Tones, tone pairs, sounds, shadowing and dictation.'],
        ['#/read', '阅读', 'Reading', 'Graded texts and dialogues, with how much of each you already know.'],
        ['#/write', '写作', 'Writing', 'Your journal, prompts, and a correction helper.'],
        ['#/work', '职场', 'Work and life', 'Scenes to role-play, office and IT phrases, interview practice.']
      ] }
    ];
  }

  function render(main) {
    var left = L.tasks().filter(function (t) { return !t.bonus && S.day().tasks[t.id] == null; }).length;
    main.innerHTML = U.pageHead('练习', 'Practice', 'Extra practice on one skill. Your daily session already uses these, in the right order.') +
      (left ? '<div class="banner info"><p>Today\'s session has ' + U.plural(left, 'step') + ' left. Start there: it picks the right practice for you.</p><a class="btn sm primary" href="#/today">Go to Today</a></div>' : '') +
      groups().map(function (g) {
        return '<section class="section practice-group" aria-label="' + U.esc(g.name) + '"><h2 class="h">' + U.esc(g.name) + '</h2><p class="muted measure">' + U.esc(g.note) + '</p>' +
          '<ul class="practice-list">' + g.items.map(function (x) {
            return '<li><a class="practice-item" href="' + x[0] + '"><span class="pi-zh zh" lang="zh-CN" aria-hidden="true">' + x[1] + '</span>' +
              '<span class="pi-text"><b>' + U.esc(x[2]) + '</b><span>' + U.esc(x[3]) + '</span></span></a></li>';
          }).join('') + '</ul></section>';
      }).join('');
  }

  XE.pages.practice = { title: 'Practice', render: render };
})(window.XE);
