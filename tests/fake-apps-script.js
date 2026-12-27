/* Runs backend/Code.gs in Node with small stand-ins for the Google services it uses. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');

module.exports = function start() {
  const sheets = {}, cache = {}, props = {}, events = [];
  const put = (rows, r, c, v) => {
    while (rows.length < r) rows.push([]);
    rows[r - 1][c - 1] = typeof v === 'string' && v[0] === "'" ? v.slice(1) : v;
  };
  const makeSheet = () => {
    const rows = [];
    return {
      rows,
      getDataRange: () => ({ getValues: () => { const w = Math.max(...rows.map(r => r.length)); return rows.map(r => Array.from({ length: w }, (_, i) => r[i] === undefined ? '' : r[i])); } }),
      getRange: (r, c) => ({
        setValue: v => put(rows, r, c, v),
        setValues: vals => vals.forEach((row, i) => row.forEach((v, j) => put(rows, r + i, c + j, v))),
        setFontWeight() {}, setNumberFormat() {}
      }),
      setFrozenRows() {},
      appendRow: row => { rows.push([]); row.forEach((v, j) => put(rows, rows.length, j + 1, v)); },
      deleteRow: r => rows.splice(r - 1, 1)
    };
  };
  const ss = {
    getSheetByName: n => sheets[n] || null,
    insertSheet: n => (sheets[n] = makeSheet()),
    getSpreadsheetTimeZone: () => 'America/Denver'
  };
  const cal = { getName: () => 'Main', getTimeZone: () => 'Etc/UTC', getEvents: () => events };
  const box = {
    SpreadsheetApp: { getActiveSpreadsheet: () => ss, flush() {} },
    CalendarApp: { getDefaultCalendar: () => cal, getCalendarById: id => (id === 'known' ? cal : null) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: t => ({ setMimeType: () => t }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    CacheService: { getScriptCache: () => ({ get: k => cache[k] || null, put: (k, v) => { cache[k] = v; } }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null }) },
    Session: { getScriptTimeZone: () => 'America/New_York' },
    Utilities: {
      getUuid: () => crypto.randomUUID(),
      formatDate: (d, tz, f) => f === 'HH:mm' ? d.toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }) : new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d),
      DigestAlgorithm: { SHA_1: 'sha1' },
      computeDigest: (a, s) => [...crypto.createHash(a).update(s).digest()].map(b => (b > 127 ? b - 256 : b))
    },
    Date
  };
  vm.createContext(box);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../backend/Code.gs'), 'utf8'), box);
  box.setup();
  const setting = n => sheets.Settings.rows.find(r => r[0] === n)[1];
  return {
    sheets, cache, props, events, setup: box.setup,
    family: setting('Family PIN'), parent: setting('Parent PIN'),
    raw: body => box.doPost({ postData: { contents: body } }),
    call: (action, data, pin) => JSON.parse(box.doPost({ postData: { contents: JSON.stringify({ ...data, action, pin }) } }))
  };
};
