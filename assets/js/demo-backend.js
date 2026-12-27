/* Demo mode: the same actions as backend/Code.gs, with made-up data kept in this
 * browser tab. Close the tab to start over. Not used once backend_url is set. */
(function () {
  function day(offset) { return Dash.isoDay(new Date(Date.now() + offset * 864e5)); }

  function seed() {
    var db = {
      hidden: [],
      people: [
        { name: 'Alex', icon: '🦊', role: 'adult', bucks: 0, workouts: 'goal' },
        { name: 'Jamie', icon: '🦉', role: 'adult', bucks: 0, workouts: 'goal' },
        { name: 'Sam', icon: '🐢', role: 'kid', bucks: 40, workouts: 'goal' },
        { name: 'Riley', icon: '🐬', role: 'kid', bucks: 25, workouts: 'goal' },
        { name: 'Charlie', icon: '🐥', role: 'kid', bucks: 10, workouts: 'stickers' }
      ],
      chores: [
        ['Make bed', 'Sam', 2, 'Daily'], ['Clear the dinner table', 'Sam', 3, 'Daily'], ['Vacuum the living room', 'Sam', 8, 'Weekly'],
        ['Read for 20 minutes', 'Sam', 3, 'Daily'], ['Wash the car', 'Sam', 10, 'Monthly'],
        ['Make bed', 'Riley', 2, 'Daily'], ['Feed the pets', 'Riley', 3, 'Daily'], ['Water the plants', 'Riley', 5, 'Weekly'],
        ['Read for 20 minutes', 'Riley', 3, 'Daily'],
        ['Put toys away', 'Charlie', 2, 'Daily'], ['Help set the table', 'Charlie', 2, 'Anytime']
      ].map(function (c) { return { chore: c[0], who: c[1], bucks: c[2], frequency: c[3], done: false }; }),
      rewards: [
        ['Small treat', 10, '🍦', 'Ice cream or candy'], ['Extra screen time', 15, '📱', '30 more minutes'],
        ['Choose dinner', 20, '🍕', 'Pick any meal'], ['Stay up late', 25, '🌙', '30 minutes, one night'],
        ['Pick the family movie', 30, '🎬', 'Popcorn included'], ['Day trip of your choice', 200, '🎡', 'Save up for a big one']
      ].map(function (r) { return { reward: r[0], cost: r[1], icon: r[2], description: r[3] }; }),
      workouts: [], reading: [], learning: [], log: [],
      books: [
        ['Biography', 'The Story of My Life'], ['Fantasy', 'The Wonderful Wizard of Oz'], ['Fantasy', 'Alice’s Adventures in Wonderland'],
        ['Historical fiction', 'Little House in the Big Woods'], ['Realistic fiction', 'Heidi'],
        ['Mystery', 'The Adventures of Sherlock Holmes'], ['Poetry', 'A Child’s Garden of Verses']
      ].map(function (b) { return { category: b[0], title: b[1], who: '' }; }),
      library: [
        ['Khan Academy math', 'Math', 20, 'Website', '➗', 'https://www.khanacademy.org/math', 'Pick up where you left off.'],
        ['Scratch project', 'Coding', 30, 'Website', '💻', 'https://scratch.mit.edu', 'Make a game or an animation.'],
        ['Nature journal', 'Science & Nature', 15, 'Activity', '🔬', '', 'Go outside, find one thing, then draw it and label it.'],
        ['Write a letter', 'Reading & Writing', 15, 'Activity', '✉️', '', 'Write to a friend or a grandparent.'],
        ['Learn five words in another language', 'Languages', 10, 'Activity', '🗣️', '', 'Label things around the house with them.'],
        ['Paper bridge challenge', 'Making', 20, 'Activity', '🛠️', '', 'How many coins can one sheet of paper hold up?'],
        ['Learn a card trick', 'Logic & Games', 20, 'Activity', '🃏', '', 'Practice until you can fool a grown-up.'],
        ['Draw a map of your street', 'World', 20, 'Activity', '🗺️', '', 'Add a compass and a key.'],
        ['Learn a song by heart', 'Art & Music', 15, 'Activity', '🎵', '', 'Then teach it to someone.']
      ].map(function (r) { return { title: r[0], category: r[1], minutes: r[2], type: r[3], who: '', icon: r[4], link: r[5], description: r[6] }; })
    };
    var acts = ['Walk', 'Bike ride', 'Strength', 'Soccer', 'Yoga'], n = 0;
    /* History that always looks current: a steady rhythm over the past year */
    db.people.forEach(function (p, i) {
      for (var d = 330; d >= 8; d--) if ((d * (i + 3) + i) % 7 < 2 + (i % 2) && d % (11 + i) !== 0)
        db.workouts.push({ date: day(-d), who: p.name, activity: acts[(d + i) % 5], minutes: 20 + (d % 4) * 5, id: 'w' + n++ });
    });
    var since = (new Date().getDay() + 6) % 7, week = { Alex: 2, Jamie: 1, Sam: 3, Riley: 1, Charlie: 2 };
    Object.keys(week).forEach(function (who) {
      for (var k = 0; k < Math.min(week[who], since + 1); k++)
        db.workouts.push({ date: day(-k), who: who, activity: acts[k], minutes: 25, id: 'w' + n++ });
    });
    [['Sam', 'Biography', 'The Story of My Life', 2, 95], ['Sam', 'Historical fiction', 'Little House in the Big Woods', 2, 84], ['Sam', 'Nonfiction', 'A book about volcanoes', 1, 72],
     ['Sam', 'Fantasy', 'The Wonderful Wizard of Oz', 2, 60], ['Sam', 'Poetry', 'A Child’s Garden of Verses', 1, 52], ['Sam', 'Realistic fiction', 'Heidi', 2, 45], ['Sam', 'Mystery', 'The Adventures of Sherlock Holmes', 2, 28],
     ['Sam', 'Free choice', 'A book about sharks', 1, 12], ['Riley', 'Poetry', 'A Child’s Garden of Verses', 1, 40], ['Riley', 'Free choice', 'Comic book', 1, 9]
    ].forEach(function (b) { db.reading.push({ who: b[0], category: b[1], title: b[2], count: b[3], date: day(-b[4]), id: 'b' + n++ }); });
    [['Sam', 0, 20, 2], ['Sam', 1, 30, 3], ['Sam', 2, 15, 1], ['Riley', 3, 15, 1], ['Riley', 5, 20, 2]].forEach(function (l) {
      var r = db.library[l[1]];
      db.learning.push({ date: day(-l[3]), who: l[0], title: r.title, category: r.category, minutes: l[2] });
    });
    return db;
  }

  function events() {
    var colors = { Family: '#f6bf26', School: '#039be5', Activities: '#7cb342' }, out = [];
    function add(cal, offset, title, hour, hours) {
      if (hour === undefined) { out.push({ title: title, color: colors[cal], allDay: true, start: day(offset), end: day(offset + (hours || 1)) }); return; }
      var s = Dash.localDay(day(offset)); s.setHours(hour);
      out.push({ title: title, color: colors[cal], allDay: false, start: s.toISOString(), end: new Date(+s + hours * 36e5).toISOString() });
    }
    for (var d = -45; d < 120; d++) {
      var w = Dash.localDay(day(d)).getDay();
      if (w === 2) add('Activities', d, 'Soccer practice', 17, 1.5);
      if (w === 4) add('Activities', d, 'Piano lesson', 16, 1);
      if (w === 5) add('Family', d, 'Movie night', 19, 2);
      if (w === 3) add('School', d, 'Library day', undefined);
      if (w === 0 && Math.abs(d) % 14 < 7) add('Family', d, 'Dinner with grandparents', 17, 2);
    }
    add('Family', 2, 'Camping trip', undefined, 3);
    add('School', 4, 'Science fair', 18, 2);
    return { calendars: Object.keys(colors).map(function (n) { return { name: n, color: colors[n] }; }), events: out, skipped: [] };
  }

  function same(a, b) { return String(a).toLowerCase() === String(b).toLowerCase(); }

  window.DashDemo = async function (req, key) {
    var k = key + 'demo', db;
    try { db = JSON.parse(sessionStorage.getItem(k)); } catch (e) {}
    if (!db) db = seed();
    var find = function (who) { return db.people.find(function (p) { return same(p.name, who); }); };
    var id = 'd' + Date.now() + Math.random().toString(36).slice(2, 6), today = day(0), out;

    switch (req.action) {
      case 'load':
        out = { today: today, role: 'family' };
        (req.parts || []).forEach(function (p) { if (Array.isArray(db[p])) out[p] = db[p]; });
        break;
      case 'checkParent': out = { ok: true }; break;
      case 'calendar': out = events(); break;
      case 'completeChore': {
        var c = db.chores.find(function (x) { return same(x.chore, req.chore) && same(x.who, req.who); });
        if (c.done) return { error: 'That chore is already done.' };
        c.done = c.frequency !== 'Anytime';
        db.log.push({ id: id, who: req.who, bucks: c.bucks, chore: c.chore });
        out = { bucks: find(req.who).bucks += c.bucks, id: id }; break;
      }
      case 'redeemReward': {
        var r = db.rewards.find(function (x) { return same(x.reward, req.reward); }), p = find(req.who);
        if (p.bucks < r.cost) return { error: req.who + ' doesn’t have enough yet.' };
        db.log.push({ id: id, who: req.who, bucks: -r.cost });
        out = { bucks: p.bucks -= r.cost, id: id }; break;
      }
      case 'setPage':
        db.hidden = db.hidden.filter(function (p) { return p !== req.page; });
        if (!req.show) db.hidden.push(req.page);
        out = {}; break;
      case 'award':
        db.log.push({ id: id, who: req.who, bucks: req.amount });
        out = { bucks: find(req.who).bucks += req.amount, id: id }; break;
      case 'undo': {
        var i = db.log.findIndex(function (l) { return l.id === req.id; });
        if (i < 0) return { error: 'There is nothing to undo.' };
        var l = db.log.splice(i, 1)[0];
        db.chores.forEach(function (x) { if (l.chore === x.chore && same(x.who, l.who)) x.done = false; });
        out = { bucks: find(l.who).bucks = Math.max(0, find(l.who).bucks - l.bucks) }; break;
      }
      case 'logWorkout':
        db.workouts.push({ date: today, who: req.who, activity: req.activity, minutes: req.minutes, id: id }); out = { id: id }; break;
      case 'addBook':
        db.reading.push({ date: today, who: req.who, category: req.category, title: req.title, count: req.count, id: id }); out = { id: id }; break;
      case 'logLearning':
        req.who.forEach(function (w) { db.learning.push({ date: today, who: w, title: req.title, category: req.category, minutes: req.minutes }); });
        out = { ok: true }; break;
      case 'remove': {
        var tab = req.tab.toLowerCase();
        db[tab] = db[tab].filter(function (x) { return x.id !== req.id; }); out = { ok: true }; break;
      }
      default: return { error: 'Photo uploads need your own backend. See the setup guide.' };
    }
    try { sessionStorage.setItem(k, JSON.stringify(db)); } catch (e) {}
    out.hiddenPages = db.hidden;
    return JSON.parse(JSON.stringify(out));
  };
})();
