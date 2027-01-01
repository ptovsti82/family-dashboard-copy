/**
 * FAMILY DASHBOARD BACKEND
 * Paste this whole file into your Google Sheet: Extensions > Apps Script.
 * Then run setup() once and deploy it as a web app.
 * Step-by-step guide: docs/2-google-sheet.md
 *
 * Your data stays in your own Google Sheet. Every request has to include the
 * Family PIN or the Parent PIN from the Settings tab.
 */

var HIDDEN_NOTE = 'Turned off on every screen. The dashboard’s Settings page fills this in.';

var TABS = {
  Settings: {
    headers: ['Setting', 'Value', 'Notes'],
    sample: function () {
      return [
        ['Family PIN', randomPin(), 'Opens the dashboard. Enter it once on each screen.'],
        ['Parent PIN', randomPin(), 'Opens the Parents and Settings pages. Keep this one from the kids.'],
        ['Hidden pages', '', HIDDEN_NOTE]
      ];
    }
  },
  People: {
    headers: ['Name', 'Icon', 'Role', 'Space Bucks', 'Workouts'],
    sample: function () {
      return [
        ['Alex', '🦊', 'Adult', '', 'Goal'],
        ['Jamie', '🦉', 'Adult', '', 'Goal'],
        ['Sam', '🐢', 'Kid', 40, 'Goal'],
        ['Riley', '🐬', 'Kid', 25, 'Goal'],
        ['Charlie', '🐥', 'Kid', 10, 'Stickers']
      ];
    }
  },
  Chores: {
    headers: ['Chore', 'Assigned To', 'Space Bucks', 'Frequency', 'Last Completed'],
    sample: function () {
      return [
        ['Make bed', 'Sam', 2, 'Daily', ''],
        ['Clear the dinner table', 'Sam', 3, 'Daily', ''],
        ['Vacuum the living room', 'Sam', 8, 'Weekly', ''],
        ['Make bed', 'Riley', 2, 'Daily', ''],
        ['Feed the pets', 'Riley', 3, 'Daily', ''],
        ['Water the plants', 'Riley', 5, 'Weekly', ''],
        ['Put toys away', 'Charlie', 2, 'Daily', ''],
        ['Help set the table', 'Charlie', 2, 'Anytime', '']
      ];
    }
  },
  Rewards: {
    headers: ['Reward', 'Cost', 'Icon', 'Description'],
    sample: function () {
      return [
        ['Small treat', 10, '🍦', 'Ice cream or candy'],
        ['Extra screen time', 15, '📱', '30 more minutes'],
        ['Choose dinner', 20, '🍕', 'Pick any meal'],
        ['Stay up late', 25, '🌙', '30 minutes, one night'],
        ['Pick the family movie', 30, '🎬', 'Popcorn included'],
        ['Day trip of your choice', 200, '🎡', 'Save up for a big one']
      ];
    }
  },
  Log: { headers: ['When', 'Who', 'Action', 'Detail', 'Space Bucks', 'Undone', 'ID'] },
  Workouts: { headers: ['Date', 'Who', 'Activity', 'Minutes', 'ID'] },
  TrainingHistory: { headers: ['ID', 'Who', 'Date', 'Kind', 'Record'] },
  Reading: { headers: ['Date', 'Who', 'Category', 'Title', 'Counts As', 'ID'] },
  Books: {
    headers: ['Category', 'Title', 'Who'],
    sample: function () {
      return [
        ['Fantasy', 'The Wonderful Wizard of Oz', ''],
        ['Fantasy', "Alice's Adventures in Wonderland", ''],
        ['Realistic fiction', 'Heidi', ''],
        ['Mystery', 'The Adventures of Sherlock Holmes', ''],
        ['Poetry', "A Child's Garden of Verses", '']
      ];
    }
  },
  LearningLibrary: {
    headers: ['Title', 'Category', 'Minutes', 'Type', 'Who', 'Icon', 'Link', 'Description'],
    sample: function () {
      return [
        ['Khan Academy math', 'Math', 20, 'Website', '', '➗', 'https://www.khanacademy.org/math', 'Pick up where you left off.'],
        ['Scratch project', 'Coding', 30, 'Website', '', '💻', 'https://scratch.mit.edu', 'Make a game or an animation.'],
        ['Nature journal', 'Science & Nature', 15, 'Activity', '', '🔬', '', 'Go outside, find one thing, then draw it and label it.'],
        ['Write a letter', 'Reading & Writing', 15, 'Activity', '', '✉️', '', 'Write to a friend or a grandparent.']
      ];
    }
  },
  LearningLog: { headers: ['Date', 'Who', 'Title', 'Category', 'Minutes', 'Stars'] },
  Calendars: {
    headers: ['Calendar ID', 'Name', 'Color'],
    sample: function () { return [['primary', 'My calendar', '#039be5']]; }
  }
};

/* ── One-time setup ─────────────────────────────────────────────────────── */

/** Adds a Dashboard menu to the Sheet. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Dashboard').addItem('Create missing tabs', 'setup').addToUi();
}

/** Creates any tab that doesn't exist yet. It never changes a tab you already have. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(function (name) {
    if (ss.getSheetByName(name)) return;
    var tab = TABS[name], sheet = ss.insertSheet(name);
    var rows = [tab.headers].concat(tab.sample ? tab.sample() : []);
    if (name === 'Settings') sheet.getRange('B:B').setNumberFormat('@');   // keeps a leading 0 in a PIN
    sheet.getRange(1, 1, rows.length, tab.headers.length).setValues(rows);
    sheet.getRange(1, 1, 1, tab.headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  });
  // Ask for calendar permission now, so the web app doesn't fail later.
  CalendarApp.getDefaultCalendar();
}

function randomPin() { return String(Math.floor(100000 + Math.random() * 900000)); }

/* ── Web app ────────────────────────────────────────────────────────────── */

function doGet() { return json({ ok: true, message: 'The dashboard backend is running.' }); }

function doPost(e) {
  try {
    var req = JSON.parse(e.postData.contents);
    var action = ACTIONS[req.action];
    if (!action) return json({ error: 'Unknown action: ' + req.action });
    var settings = readSettings();
    var role = checkPin(req.pin, settings);
    if (!role) return json({ error: 'That PIN isn’t right.', code: 'pin' });
    if (action.parentOnly && role !== 'parent') return json({ error: 'This needs the Parent PIN.', code: 'pin' });
    if (!action.writes) {
      // Every answer says which pages are off, so all screens keep up.
      var answer = action.run(req, role);
      answer.hiddenPages = hiddenPages(settings);
      return json(answer);
    }
    // One write at a time, so two quick taps both count.
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var result = action.run(req, role);
      SpreadsheetApp.flush();
      return json(result);
    } finally { lock.releaseLock(); }
  } catch (err) {
    return json({ error: err.message || String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Returns 'parent', 'family' or null. Refuses everyone for 10 minutes after 20 wrong PINs. */
function checkPin(pin, settings) {
  var cache = CacheService.getScriptCache();
  var misses = Number(cache.get('pinMisses')) || 0;
  if (misses >= 20) throw new Error('Too many wrong PINs. Wait 10 minutes, then try again.');
  pin = String(pin || '').trim();
  if (pin && pin === settings['Parent PIN']) return 'parent';
  if (pin && pin === settings['Family PIN']) return 'family';
  if (pin) cache.put('pinMisses', String(misses + 1), 600);
  return null;
}

/* ── Settings ───────────────────────────────────────────────────────────── */

function readSettings() {
  var settings = {};
  read('Settings').forEach(function (r) { settings[name(r.Setting)] = name(r.Value); });
  return settings;
}

function hiddenPages(settings) {
  return (settings['Hidden pages'] || '').toLowerCase().split(/[\s,]+/).filter(String);
}

/** Turns one page on or off for the whole dashboard. */
function setPage(req) {
  var page = String(req.page || '');
  if (!/^[a-z]{1,20}$/.test(page)) throw new Error('Unknown page.');
  var list = hiddenPages(readSettings()).filter(function (p) { return p !== page; });
  if (!req.show) list.push(page);
  var row = read('Settings').filter(function (r) { return same(r.Setting, 'Hidden pages'); })[0];
  if (row) setCell('Settings', row._row, 'Value', list.join(', '));
  else append('Settings', { Setting: 'Hidden pages', Value: list.join(', '), Notes: HIDDEN_NOTE });
  return { hiddenPages: list };
}

var ACTIONS = {
  load: { run: load },
  checkParent: { parentOnly: true, run: function () { return { ok: true }; } },
  completeChore: { writes: true, run: completeChore },
  redeemReward: { writes: true, run: redeemReward },
  setPage: { writes: true, parentOnly: true, run: setPage },
  award: { writes: true, parentOnly: true, run: award },
  undo: { writes: true, run: undo },
  logWorkout: { writes: true, run: logWorkout },
  saveTraining: { writes: true, run: saveTraining },
  addBook: { writes: true, run: addBook },
  logLearning: { writes: true, run: logLearning },
  remove: { writes: true, run: removeEntry },
  calendar: { run: calendar },
  signUpload: { run: signUpload }
};

/* ── Reading ────────────────────────────────────────────────────────────── */

var PARTS = {
  people: function () {
    return read('People').filter(function (p) { return p.Name; }).map(function (p) {
      return { name: name(p.Name), icon: String(p.Icon || '⭐'), role: same(p.Role, 'kid') ? 'kid' : 'adult',
        bucks: Number(p['Space Bucks']) || 0, workouts: String(p.Workouts || '').trim().toLowerCase() };
    });
  },
  chores: function () {
    return read('Chores').filter(function (c) { return c.Chore; }).map(function (c) {
      return { chore: name(c.Chore), who: name(c['Assigned To']), bucks: Number(c['Space Bucks']) || 0,
        frequency: name(c.Frequency) || 'Daily', timeOfDay: name(c['Time of Day']), done: isDone(c.Frequency, c['Last Completed']) };
    });
  },
  rewards: function () {
    return read('Rewards').filter(function (r) { return r.Reward; }).map(function (r) {
      return { reward: name(r.Reward), cost: Number(r.Cost) || 0, icon: String(r.Icon || '🎁'), description: String(r.Description || '') };
    });
  },
  training: function () {
    if (!SpreadsheetApp.getActiveSpreadsheet().getSheetByName('TrainingHistory')) return [];
    return read('TrainingHistory').map(function(r) { try { return JSON.parse(r.Record); } catch(e) { return null; } }).filter(Boolean);
  },
  workouts: function () {
    return read('Workouts').filter(function (w) { return w.Who && w.Date; }).map(function (w) {
      return { date: day(w.Date), who: name(w.Who), activity: String(w.Activity || ''), minutes: Number(w.Minutes) || 0, id: String(w.ID || '') };
    });
  },
  reading: function () {
    return read('Reading').filter(function (b) { return b.Who && b.Title; }).map(function (b) {
      return { date: day(b.Date), who: name(b.Who), category: name(b.Category), title: String(b.Title), count: Number(b['Counts As']) || 1, id: String(b.ID || '') };
    });
  },
  books: function () {
    return read('Books').filter(function (b) { return b.Title; }).map(function (b) {
      return { category: name(b.Category), title: String(b.Title), who: name(b.Who) };
    });
  },
  library: function () {
    return read('LearningLibrary').filter(function (r) { return r.Title; }).map(function (r) {
      return { title: name(r.Title), category: name(r.Category), minutes: Number(r.Minutes) || 15, type: String(r.Type || ''),
        who: name(r.Who), icon: String(r.Icon || ''), link: String(r.Link || ''), description: String(r.Description || '') };
    });
  },
  learning: function () {
    return read('LearningLog').filter(function (r) { return r.Who && r.Date; }).map(function (r) {
      return { date: day(r.Date), who: name(r.Who), title: name(r.Title), category: name(r.Category), minutes: Number(r.Minutes) || 0 };
    });
  }
};

/** req.parts lists what a page needs, such as ['people', 'chores']. */
function load(req, role) {
  var out = { today: day(new Date()), role: role };
  (req.parts || []).forEach(function (p) { if (PARTS[p]) out[p] = PARTS[p](); });
  return out;
}

/** A chore comes back by itself: daily ones the next day, weekly ones on Monday, monthly ones on the 1st. */
function isDone(frequency, last) {
  if (!last) return false;
  var then = day(last), now = day(new Date());
  switch (String(frequency).trim().toLowerCase()) {
    case 'anytime': return false;
    case 'once': case 'one-time': return true;
    case 'weekly': return monday(then) === monday(now);
    case 'monthly': return then.slice(0, 7) === now.slice(0, 7);
    default: return then === now;
  }
}

/* ── Chores and rewards ─────────────────────────────────────────────────── */

function completeChore(req) {
  var row = read('Chores').filter(function (c) { return same(c.Chore, req.chore) && same(c['Assigned To'], req.who); })[0];
  if (!row) throw new Error('That chore isn’t in the Chores tab any more.');
  if (isDone(row.Frequency, row['Last Completed'])) throw new Error('That chore is already done.');
  var bucks = Number(row['Space Bucks']) || 0;
  var total = changeBucks(req.who, bucks);
  setCell('Chores', row._row, 'Last Completed', new Date());
  return { bucks: total, id: addLog(req.who, 'Chore', row.Chore, bucks) };
}

function redeemReward(req) {
  var row = read('Rewards').filter(function (r) { return same(r.Reward, req.reward); })[0];
  if (!row) throw new Error('That reward isn’t in the Rewards tab any more.');
  var cost = Number(row.Cost) || 0;
  if (person(req.who).bucks < cost) throw new Error(req.who + ' doesn’t have enough yet.');
  return { bucks: changeBucks(req.who, -cost), id: addLog(req.who, 'Reward', row.Reward, -cost) };
}

function award(req) {
  var amount = Math.round(Number(req.amount));
  if (!amount || Math.abs(amount) > 1000) throw new Error('Pick an amount from 1 to 1000.');
  return { bucks: changeBucks(req.who, amount), id: addLog(req.who, 'Parent bonus', String(req.note || ''), amount) };
}

function undo(req, role) {
  var row = read('Log').filter(function (l) { return String(l.ID) === String(req.id); })[0];
  if (!row || row.Undone) throw new Error('There is nothing to undo.');
  if (row.Action === 'Parent bonus' && role !== 'parent') throw new Error('This needs the Parent PIN.');
  var total = changeBucks(row.Who, -Number(row['Space Bucks']));
  if (row.Action === 'Chore') {
    read('Chores').filter(function (c) { return same(c.Chore, row.Detail) && same(c['Assigned To'], row.Who); })
      .forEach(function (c) { setCell('Chores', c._row, 'Last Completed', ''); });
  }
  setCell('Log', row._row, 'Undone', true);
  return { bucks: total };
}

function person(who) {
  var row = read('People').filter(function (p) { return same(p.Name, who); })[0];
  if (!row) throw new Error(who + ' isn’t in the People tab.');
  return { row: row._row, bucks: Number(row['Space Bucks']) || 0 };
}

function changeBucks(who, delta) {
  var p = person(who), total = Math.max(0, p.bucks + delta);
  setCell('People', p.row, 'Space Bucks', total);
  return total;
}

function addLog(who, action, detail, bucks) {
  var id = Utilities.getUuid();
  append('Log', { When: new Date(), Who: who, Action: action, Detail: detail, 'Space Bucks': bucks, ID: id });
  return id;
}

/* ── Workouts, reading and learning ─────────────────────────────────────── */

/** Upsert by stable record ID, preserving original dates and preventing duplicate migration. */
function saveTraining(req) {
  var records=req.records;
  if(!Array.isArray(records)||records.length>500)throw new Error('Invalid training records.');
  var ss=SpreadsheetApp.getActiveSpreadsheet(), tab='TrainingHistory';
  if(!ss.getSheetByName(tab)){
    var sh=ss.insertSheet(tab), h=TABS[tab].headers;
    sh.getRange(1,1,1,h.length).setValues([h]).setFontWeight('bold');sh.setFrozenRows(1);
  }
  var existing=read(tab), ids=[];
  records.forEach(function(r){
    person(r.who);
    if(!/^[a-zA-Z0-9_-]{1,100}$/.test(r.id)||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||['sessions','assess','skills'].indexOf(r.kind)<0)throw new Error('Invalid training record.');
    if(r.kind==='sessions' && (r.status!=='saved'||!Array.isArray(r.rows)||!r.rows.length))throw new Error('Incomplete session.');
    if(r.kind!=='sessions' && (!r.values||!Object.keys(r.values).length))throw new Error('Missing test results.');
    var old=existing.filter(function(x){return String(x.ID)===r.id;})[0];
    if(old && (!same(old.Who,r.who)||old.Kind!==r.kind))throw new Error('Training record does not match.');
    var clean=Object.assign({},r);delete clean.pending;
    var payload=JSON.stringify(clean);
    if(payload.length>45000)throw new Error('Training record is too large.');
    if(old){setCell(tab,old._row,'Record',payload);setCell(tab,old._row,'Date',r.date);}
    else{append(tab,{ID:r.id,Who:r.who,Date:r.date,Kind:r.kind,Record:payload});}
    ids.push(r.id);
  });
  return {ids:ids};
}

function logWorkout(req) {
  person(req.who);
  var id = Utilities.getUuid();
  append('Workouts', { Date: new Date(), Who: req.who, Activity: req.activity, Minutes: Number(req.minutes) || '', ID: id });
  return { id: id };
}

function addBook(req) {
  person(req.who);
  if (!String(req.title || '').trim()) throw new Error('Enter a book title first.');
  var id = Utilities.getUuid();
  append('Reading', { Date: new Date(), Who: req.who, Category: req.category, Title: String(req.title).trim(), 'Counts As': Number(req.count) === 2 ? 2 : 1, ID: id });
  return { id: id };
}

function logLearning(req) {
  (req.who || []).forEach(function (who) {
    person(who);
    append('LearningLog', { Date: new Date(), Who: who, Title: req.title, Category: req.category, Minutes: Number(req.minutes) || 0, Stars: Number(req.stars) || '' });
  });
  return { ok: true };
}

/** Deletes one row that the dashboard added to Workouts or Reading. */
function removeEntry(req) {
  if (['Workouts', 'Reading'].indexOf(req.tab) < 0 || !req.id) throw new Error('That can’t be removed here.');
  var row = read(req.tab).filter(function (r) { return String(r.ID) === String(req.id); })[0];
  if (!row) throw new Error('That entry is already gone.');
  sheet(req.tab).deleteRow(row._row);
  return { ok: true };
}

/* ── Google Calendar ────────────────────────────────────────────────────── */

function calendar(req) {
  var from = new Date(req.from), to = new Date(req.to), out = { calendars: [], events: [], skipped: [] };
  read('Calendars').forEach(function (c) {
    var id = String(c['Calendar ID'] || '').trim();
    if (!id) return;
    var cal = id === 'primary' ? CalendarApp.getDefaultCalendar() : CalendarApp.getCalendarById(id);
    if (!cal) { out.skipped.push(String(c.Name || id)); return; }
    var color = /^#[0-9a-f]{6}$/i.test(c.Color) ? c.Color : '#039be5';
    out.calendars.push({ name: String(c.Name || cal.getName()), color: color });
    cal.getEvents(from, to).forEach(function (ev) {
      var allDay = ev.isAllDayEvent();
      out.events.push({
        title: ev.getTitle(), color: color, allDay: allDay,
        // All-day events are plain dates. Their end date is the day after the last day.
        start: allDay ? allDayDate(ev.getAllDayStartDate(), cal) : ev.getStartTime().toISOString(),
        end: allDay ? allDayDate(ev.getAllDayEndDate(), cal) : ev.getEndTime().toISOString()
      });
    });
  });
  out.events.sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
  return out;
}

/**
 * An all-day date arrives as midnight, but not always in the Sheet's time zone: a calendar
 * set to another one would show its events a day early. Use the zone where it is midnight.
 */
function allDayDate(date, cal) {
  var zones = [SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone(), Session.getScriptTimeZone(), cal.getTimeZone(), 'Etc/UTC'];
  var zone = zones.filter(function (z) { return Utilities.formatDate(date, z, 'HH:mm') === '00:00'; })[0] || zones[0];
  return Utilities.formatDate(date, zone, 'yyyy-MM-dd');
}

/* ── Photo uploads to Cloudinary (optional, see docs/7-photos.md) ───────── */

function signUpload(req) {
  var props = PropertiesService.getScriptProperties();
  var key = props.getProperty('CLOUDINARY_API_KEY'), secret = props.getProperty('CLOUDINARY_API_SECRET');
  if (!key || !secret) throw new Error('Photo uploads aren’t set up yet. See docs/7-photos.md.');
  var tag = String(req.tag || '');
  if (!/^[\w-]+$/.test(tag)) throw new Error('Unknown album.');
  var timestamp = Math.floor(Date.now() / 1000);
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_1, 'tags=' + tag + '&timestamp=' + timestamp + secret);
  var signature = bytes.map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
  return { api_key: key, timestamp: timestamp, tags: tag, signature: signature };
}

/* ── Sheet helpers ──────────────────────────────────────────────────────── */

function sheet(tab) {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tab);
  if (!s) throw new Error('The ' + tab + ' tab is missing. In the Sheet, choose Dashboard > Create missing tabs.');
  return s;
}

function headers(values) { return values[0].map(function (h) { return String(h).trim(); }); }

/** Every row as an object keyed by its header, plus _row, its row number in the Sheet. */
function read(tab) {
  var values = sheet(tab).getDataRange().getValues(), head = headers(values);
  return values.slice(1).map(function (r, i) {
    var o = { _row: i + 2 };
    head.forEach(function (h, c) { if (h) o[h] = r[c]; });
    return o;
  });
}

function setCell(tab, row, header, value) {
  var s = sheet(tab), col = headers(s.getDataRange().getValues()).indexOf(header);
  if (col < 0) throw new Error('The ' + tab + ' tab has no "' + header + '" column.');
  s.getRange(row, col + 1).setValue(value);
}

function append(tab, obj) {
  var s = sheet(tab);
  s.appendRow(headers(s.getDataRange().getValues()).map(function (h) {
    var v = obj[h] === undefined ? '' : obj[h];
    // A leading apostrophe stops Sheets from running typed text as a formula.
    return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v;
  }));
}

function name(v) { return String(v === undefined || v === null ? '' : v).trim(); }
function same(a, b) { return name(a).toLowerCase() === name(b).toLowerCase(); }

/** A date as 2026-01-31, in the Sheet's own time zone. */
function day(v) {
  var tz = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone();
  var d = v instanceof Date ? v : new Date(v);
  return isNaN(d) ? '' : Utilities.formatDate(d, tz, 'yyyy-MM-dd');
}

function monday(isoDay) {
  var d = new Date(isoDay + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7);
  return d.toISOString().slice(0, 10);
}

