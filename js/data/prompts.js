/* Writing prompts by stage. hint = patterns or words to use. */
(function (XE) {
  XE.data.prompts = {
    0: [
      { p: 'Introduce yourself in 3 sentences: your name, what you do, where you live.', hint: '我叫… 我是… 我住在…' },
      { p: 'Write today\'s date and describe the weather.', hint: '今天是…月…号，星期… 今天很…' },
      { p: 'Name 5 things you can see right now.', hint: '这是… 那是…' },
      { p: 'Write 3 things you like and 1 thing you do not.', hint: '我喜欢… 我不喜欢…' },
      { p: 'Describe your family: how many people and who.', hint: '我家有…口人：…' }
    ],
    1: [
      { p: 'Describe your morning in 5 sentences.', hint: 'Time words go before the verb: 我七点起床。' },
      { p: 'What did you eat and drink today?', hint: 'Verb + 了: 我吃了… 我喝了…' },
      { p: 'Write a short dialogue: ordering food in a restaurant.', hint: '我要… 多少钱？ 请等一下。' },
      { p: 'Describe a friend: what they do, what they look like, what they like.', hint: '他/她是… 他/她很… 他/她喜欢…' },
      { p: 'Plan your weekend.', hint: '我想… 我要… 我打算…' },
      { p: 'Describe your city or neighbourhood.', hint: '…有… …在… …很…' },
      { p: 'Give 3 reasons you are learning Chinese.', hint: '因为…，所以…' },
      { p: 'Compare two things: today and yesterday, two cities, or two foods.', hint: 'A 比 B …' },
      { p: 'Describe what you are doing right now, step by step.', hint: '我正在…呢。' },
      { p: 'Write about a place you have been to.', hint: '我去过… 那儿很…' }
    ],
    2: [
      { p: 'Diary: what happened today (80–120 characters).', hint: '先…然后… and 了' },
      { p: 'Describe a problem you had this week and how you solved it.', hint: '把… / 找到了 / 做完了' },
      { p: 'Retell the last video you watched in Chinese (100 characters).', hint: 'Use the words you heard in it.' },
      { p: 'Write a message inviting a friend somewhere: time, place, reason.', hint: '…，你有时间吗？我们一起…吧。' },
      { p: 'Your work or studies: what you like and what is hard.', hint: '虽然…但是…' },
      { p: 'A past trip: where, with whom, how you got there.', hint: '是…的' },
      { p: 'Describe a photo on your phone in detail.', hint: '…着 / 左边 / 右边 / 中间' },
      { p: 'Advice for someone starting Chinese.', hint: '应该… / 如果…就… / 别…' },
      { p: 'How has your Chinese changed since you started?', hint: '越来越… / 以前… 现在…' },
      { p: 'Your 1-minute work self-introduction: name, role, experience, what you build.', hint: '我叫… 我做了…年… 主要负责…' },
      { p: 'A message to your landlord: something is broken. Ask when it can be fixed.', hint: '…坏了 / 什么时候能… / 麻烦您…' }
    ],
    3: [
      { p: 'Opinion (200 characters): apps or a teacher, which is better for learning Chinese?', hint: '对…来说 / 不但…而且…' },
      { p: 'Summarise a news story or video from this week in your own words.', hint: 'Do not copy sentences. Paraphrase.' },
      { p: 'Continue the story: 那天晚上，我的手机突然响了……', hint: 'Use 一…就…, 差点儿, 原来' },
      { p: 'A cultural difference you have noticed between your country and China.', hint: '…跟…不一样 / 比如…' },
      { p: 'A polite message asking to reschedule a meeting or class.', hint: '不好意思 / 能不能… / 改到…' },
      { p: 'Your goals for the next 6 months and how you will reach them.', hint: '为了… / 只要…就…' },
      { p: 'This week\'s weekly report (周报): what you did, problems, next week\'s plan.', hint: '本周完成了… / 遇到的问题 / 下周计划' },
      { p: 'Describe a bug you fixed: the symptom, the cause, the fix (150 characters).', hint: '报错 / 原因是… / 把…改成…' },
      { p: 'A chat message asking a busy colleague for help, politely.', hint: '打扰一下 / 方便吗 / 麻烦你了' }
    ],
    4: [
      { p: 'A 400-character review of a Chinese TV show or book.', hint: 'Plot, characters, what you liked, who should watch it.' },
      { p: 'Argue both sides of: "Social media makes people lonelier." Then conclude.', hint: '一方面…另一方面… / 总的来说' },
      { p: 'Rewrite a paragraph you read today in simpler words.', hint: 'Paraphrasing trains active vocabulary.' },
      { p: 'Write a short speech for a friend\'s birthday or farewell.', hint: '祝你… / 希望… / 难忘' },
      { p: 'Explain a project for an interview: the problem, your role, the solution, the result (300 characters).', hint: '负责 / 通过… / 把…从…降到…' },
      { p: 'A code review comment: point out a problem politely and suggest a fix.', hint: '这里可能会… / 建议… / 你觉得呢？' },
      { p: 'The summary at the top of your Chinese CV (简历), in 150 characters.', hint: '…年…经验 / 熟悉… / 负责过…' }
    ],
    5: [
      { p: 'An 800-character essay on a topic from a talk show you watched.', hint: 'Introduce, argue, counter-argue, conclude.' },
      { p: 'Translate a paragraph from your native language into Chinese, then compare with a teacher\'s version.', hint: 'Note every difference.' },
      { p: 'A short story using 5 idioms (成语) you learned this month.', hint: 'Check each idiom\'s typical usage before writing.' },
      { p: 'A short design proposal (方案) for a feature, with trade-offs and risks.', hint: '背景 / 方案 / 优缺点 / 风险' }
    ]
  };
})(window.XE);
