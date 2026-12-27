/* node tests/backend.test.js */
const assert = require('assert'), crypto = require('crypto'), start = require('./fake-apps-script');
const daysAgo = n => new Date(Date.now() - n * 864e5);
const tests = {
  'setup makes every tab once and leaves edits alone'() {
    const b = start();
    b.sheets.People.rows[1][0] = 'Edited';
    b.setup();
    assert.equal(b.sheets.People.rows[1][0], 'Edited');
    assert.equal(b.sheets.People.rows.length, 6);
    assert.match(b.family, /^\d{6}$/);
  },
  'nothing works without the right PIN'() {
    const b = start();
    for (const pin of ['', undefined, 'nope']) {
      const r = b.call('load', { parts: ['people'] }, pin);
      assert.equal(r.code, 'pin'); assert.equal(r.people, undefined);
    }
    assert.equal(b.call('award', { who: 'Sam', amount: 50 }, b.family).code, 'pin');
    assert.equal(b.call('load', { parts: ['people'] }, b.family).people.length, 5);
  },
  '20 wrong PINs lock it'() {
    const b = start();
    for (let i = 0; i < 20; i++) b.call('load', {}, 'x' + i);
    assert.match(b.call('load', {}, b.family).error, /Too many/);
  },
  'a chore pays once, and undo reverses it'() {
    const b = start(), chore = { who: 'Sam', chore: 'Make bed' };
    const r = b.call('completeChore', chore, b.family);
    assert.equal(r.bucks, 42);
    assert.match(b.call('completeChore', chore, b.family).error, /already done/);
    assert.equal(b.call('undo', { id: r.id }, b.family).bucks, 40);
    assert.match(b.call('undo', { id: r.id }, b.family).error, /nothing to undo/);
    assert.equal(b.call('completeChore', chore, b.family).bucks, 42);
  },
  'chores come back on schedule'() {
    const b = start(), rows = b.sheets.Chores.rows;
    rows.length = 1;
    rows.push(['a', 'Sam', 1, 'Daily', daysAgo(1)], ['b', 'Sam', 1, 'Daily', new Date()], ['c', 'Sam', 1, 'Weekly', daysAgo(7)], ['d', 'Sam', 1, 'Weekly', new Date()],
      ['e', 'Sam', 1, 'Monthly', daysAgo(32)], ['f', 'Sam', 1, 'Once', daysAgo(400)], ['g', 'Sam', 1, 'Anytime', new Date()]);
    assert.deepEqual(b.call('load', { parts: ['chores'] }, b.family).chores.map(c => c.done), [false, true, false, true, false, true, false]);
  },
  'rewards need enough bucks, at the price in the Sheet'() {
    const b = start();
    assert.match(b.call('redeemReward', { who: 'Sam', reward: 'Day trip of your choice', cost: 1 }, b.family).error, /enough/);
    assert.equal(b.call('redeemReward', { who: 'Sam', reward: 'Small treat' }, b.family).bucks, 30);
  },
  'parent bonus, and only a parent can undo it'() {
    const b = start(), r = b.call('award', { who: 'Riley', amount: 25 }, b.parent);
    assert.equal(r.bucks, 50);
    assert.match(b.call('undo', { id: r.id }, b.family).error, /Parent PIN/);
    assert.equal(b.call('undo', { id: r.id }, b.parent).bucks, 25);
  },
  'workouts and books can be added and removed'() {
    const b = start();
    const w = b.call('logWorkout', { who: 'Alex', activity: '=1+1', minutes: 20 }, b.family);
    const list = b.call('load', { parts: ['workouts'] }, b.family).workouts;
    assert.equal(list[0].activity, '=1+1');
    assert.match(list[0].date, /^\d{4}-\d\d-\d\d$/);
    b.call('remove', { tab: 'Workouts', id: w.id }, b.family);
    assert.equal(b.call('load', { parts: ['workouts'] }, b.family).workouts.length, 0);
    b.call('addBook', { who: 'Sam', category: 'Fantasy', title: ' Heidi ', count: 2 }, b.family);
    const book = b.call('load', { parts: ['reading'] }, b.family).reading[0];
    assert.equal(book.title + book.count, 'Heidi2');
    assert.match(b.call('remove', { tab: 'People', id: 'x' }, b.family).error, /can’t be removed/);
    assert.match(b.call('logWorkout', { who: 'Stranger', activity: 'Run' }, b.family).error, /People tab/);
  },
  'learning logs one row per kid'() {
    const b = start();
    b.call('logLearning', { who: ['Sam', 'Riley'], title: 'T', category: 'Math', minutes: 15, stars: 4 }, b.family);
    assert.equal(b.call('load', { parts: ['learning'] }, b.family).learning.length, 2);
  },
  'calendar sends plain dates for all-day events and skips unknown calendars'() {
    const b = start();
    b.sheets.Calendars.rows.push(['missing', 'Gone', '#fff']);
    b.events.push({ getTitle: () => 'Trip', isAllDayEvent: () => true, getAllDayStartDate: () => new Date('2026-07-01T06:00:00Z'), getAllDayEndDate: () => new Date('2026-07-03T06:00:00Z') });
    const r = b.call('calendar', { from: '2026-06-01', to: '2026-08-01' }, b.family);
    assert.deepEqual([r.events[0].start, r.events[0].end, r.skipped[0]], ['2026-07-01', '2026-07-03', 'Gone']);
  },
  'all-day events keep their date when a calendar or the script is in another time zone'() {
    const b = start(), trip = at => ({ getTitle: () => 'Trip', isAllDayEvent: () => true, getAllDayStartDate: () => new Date('2026-07-01T' + at), getAllDayEndDate: () => new Date('2026-07-02T' + at) });
    b.sheets.Calendars.rows.length = 2;
    b.events.push(trip('06:00:00Z'), trip('04:00:00Z'), trip('00:00:00Z'));   // midnight in the Sheet's zone, the script's zone, and UTC
    const r = b.call('calendar', { from: '2026-06-01', to: '2026-08-01' }, b.family);
    assert.deepEqual(r.events.map(e => e.start + ' ' + e.end), Array(3).fill('2026-07-01 2026-07-02'));
  },
  'a parent can turn pages off and on, for everyone'() {
    const b = start(), hidden = () => b.call('load', { parts: [] }, b.family).hiddenPages;
    assert.deepEqual(hidden(), []);
    assert.equal(b.call('setPage', { page: 'map', show: false }, b.family).code, 'pin');
    b.call('setPage', { page: 'map', show: false }, b.parent);
    b.call('setPage', { page: 'map', show: false }, b.parent);
    assert.deepEqual(b.call('setPage', { page: 'play', show: false }, b.parent).hiddenPages, ['map', 'play']);
    assert.deepEqual(hidden(), ['map', 'play']);
    b.call('setPage', { page: 'map', show: true }, b.parent);
    assert.deepEqual(hidden(), ['play']);
    assert.match(b.call('setPage', { page: 'a, b', show: false }, b.parent).error, /Unknown page/);
  },
  'turning a page off works in a Sheet made before that setting existed'() {
    const b = start(), rows = b.sheets.Settings.rows;
    rows.splice(rows.findIndex(r => r[0] === 'Hidden pages'), 1);
    b.call('setPage', { page: 'map', show: false }, b.parent);
    assert.deepEqual(b.call('load', { parts: [] }, b.family).hiddenPages, ['map']);
  },
  'photo uploads are signed the way Cloudinary expects'() {
    const b = start();
    assert.match(b.call('signUpload', { tag: 'family' }, b.family).error, /set up/);
    Object.assign(b.props, { CLOUDINARY_API_KEY: 'k', CLOUDINARY_API_SECRET: 's3' });
    const r = b.call('signUpload', { tag: 'family' }, b.family);
    assert.equal(r.signature, crypto.createHash('sha1').update('tags=family&timestamp=' + r.timestamp + 's3').digest('hex'));
    assert.match(b.call('signUpload', { tag: 'a&public_id=x' }, b.family).error, /Unknown album/);
  }
};
let failed = 0;
for (const [name, run] of Object.entries(tests)) {
  try { run(); console.log('ok   ' + name); }
  catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + e.message); }
}
process.exit(failed ? 1 : 0);
