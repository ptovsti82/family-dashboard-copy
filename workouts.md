---
layout: default
title: Workouts
---

<style>
  /* Everything below is sized in em, so the whole page grows with the screen:
     16px on a small laptop window, about 20px on the Chromebook, about 24px on the 1080p TV. */
  #wk-root {
    font-size: clamp(16px, calc(0.5vw + 1.35vh), 34px);
    position: fixed; top: 0; left: 0; right: 0; bottom: 88px;
    overflow-y: auto; display: flex; flex-direction: column; align-items: center;
    background: #0B0C10;
    background-image: radial-gradient(ellipse at 50% 0%, #1a1a2e 0%, #0B0C10 70%);
    color: #C5C6C7; font-family: 'Segoe UI', system-ui, sans-serif;
    padding: 1.125em 1.5em 1.5em; box-sizing: border-box;
  }
  #wk-root * { box-sizing: border-box; }
  #wk-root [hidden] { display: none; }
  #wk-root h1 {
    color: #66FCF1; font-size: 1.8em; text-transform: uppercase; margin: 0;
    letter-spacing: 3px; text-shadow: 0 0 1.25em rgba(102,252,241,0.4); text-align: center;
  }
  #wk-root h2 { color: #fff; font-size: 1.15em; text-transform: uppercase; letter-spacing: 2px; margin: 0 0 0.75em; }
  .wk-sub { opacity: 0.6; margin: 0.25em 0 1em; font-size: 1em; text-align: center; }
  .wk-main { display: grid; grid-template-columns: 1.15fr 1fr; gap: 1.125em; width: 100%; max-width: 96vw; margin: 0 auto; }
  @media (max-width: 1100px) { .wk-main { grid-template-columns: 1fr; } }
  .wk-panel {
    background: #1F2833; border: 1px solid rgba(69,162,158,0.6); border-radius: 1em;
    padding: 1em 1.125em; box-shadow: 0 0 1.25em rgba(69,162,158,0.12);
  }

  /* ── This week: one row per person with a progress bar ── */
  .wk-person { display: grid; grid-template-columns: 3.75em 1fr auto; gap: 0.2em 0.875em; align-items: center; padding: 0.4em 0; }
  .wk-person + .wk-person { border-top: 1px solid rgba(255,255,255,0.06); }
  .wk-icon { font-size: 2.6em; line-height: 1.44; text-align: center; grid-row: span 2; }
  .wk-name { font-size: 1.35em; color: #fff; font-weight: 700; }
  .wk-name .crown { margin-left: 0.375em; }
  .wk-pts { text-align: right; grid-row: span 2; }
  .wk-pts b { display: block; font-size: 2.2em; color: #66FCF1; font-weight: 900; line-height: 1; }
  .wk-pts.gold b { color: #FFD500; }
  .wk-lbl { font-size: 0.72em; text-transform: uppercase; letter-spacing: 1px; opacity: 0.55; }
  .wk-bar { display: flex; gap: 0.25em; align-items: center; }
  .wk-seg { flex: 1; height: 1.125em; border-radius: 0.25em; background: rgba(255,255,255,0.08); }
  .wk-seg.on { background: #66FCF1; }
  .wk-bar.done .wk-seg.on { background: #FFD500; }
  .wk-extra { margin-left: 0.375em; font-weight: 800; color: #FFD500; font-size: 1em; white-space: nowrap; }
  /* The note sits on the name line, so each row is only as tall as the icon */
  .wk-note { font-size: 0.667em; font-weight: 400; opacity: 0.75; margin-left: 0.75em; }

  /* ── Sticker week, for people set to Stickers ── */
  .wk-stickers { margin-top: 0.4em; padding-top: 0.6em; border-top: 1px solid rgba(255,255,255,0.12); }
  .wk-stick-head { display: flex; align-items: center; gap: 0.875em; margin-bottom: 0.4em; }
  .wk-stick-head .wk-ic { font-size: 2.6em; line-height: 1.44; }
  .wk-stick-head .t { font-size: 1.25em; color: #fff; font-weight: 700; }
  .wk-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5em; }
  .wk-day { text-align: center; }
  .wk-day .slot {
    aspect-ratio: 1; border-radius: 50%; border: 3px dashed rgba(255,255,255,0.18);
    display: grid; place-items: center; max-width: 3.4em; margin: 0 auto;
  }
  .wk-day .slot.got { border: 3px solid #FFD500; background: rgba(255,213,0,0.12); }
  .wk-day .slot .wk-ic { font-size: 1.7em; line-height: 1; }
  .wk-day .slot.today { border-color: #66FCF1; }
  .wk-day .d { font-size: 0.8em; opacity: 0.6; margin-top: 0.25em; text-transform: uppercase; letter-spacing: 1px; }
  .wk-cheer { font-size: 0.8em; font-weight: 400; opacity: 0.85; margin-left: 0.75em; }

  /* ── Month by month grid ── */
  .wk-yearbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.625em; }
  .wk-yearbar button {
    background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: #fff;
    border-radius: 1.25em; width: 2.5em; height: 2.25em; font-size: 1em; cursor: pointer;
  }
  .wk-yearbar button:disabled { opacity: 0.25; cursor: default; }
  .wk-yearbar .y { font-size: 1.3em; color: #fff; font-weight: 800; margin: 0 0.625em; }
  .wk-hero { display: flex; gap: 1.375em; margin-bottom: 0.75em; }
  .wk-hero b { display: block; font-size: 2em; color: #fff; font-weight: 900; line-height: 1.05; }
  .wk-table { width: 100%; border-collapse: separate; border-spacing: 3px; table-layout: fixed; }
  .wk-table th { font-size: 0.75em; font-weight: 600; opacity: 0.6; padding: 2px 0; text-transform: uppercase; }
  .wk-table th.now { color: #66FCF1; opacity: 1; }
  .wk-table th.who { width: 9em; text-align: left; }
  .wk-table th.tot { width: 4.33em; }
  .wk-table td { height: 2.2em; text-align: center; border-radius: 0.25em; font-weight: 700; font-size: 0.95em; }
  .wk-table td.who { text-align: left; font-weight: 600; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .wk-table td.who .wk-ic { font-size: 1.25em; vertical-align: middle; margin-right: 0.375em; }
  .wk-table td.c.now { box-shadow: inset 0 0 0 2px #66FCF1; }
  .wk-table td.tot { color: #fff; font-size: 1.1em; }
  .wk-table tr.fam td { border-top: 1px solid rgba(255,255,255,0.15); }
  .wk-key { font-size: 0.8em; opacity: 0.55; margin-top: 0.5em; }

  .wk-go {
    margin-top: 0.865em; display: inline-block; border: 0; font-family: inherit; cursor: pointer;
    background: #66FCF1; color: #0B0C10; font-weight: 800; font-size: 1.3em;
    padding: 0.673em 1.923em; border-radius: 1.923em; letter-spacing: 1px;
    box-shadow: 0 0 1.5em rgba(102,252,241,0.35);
  }
  .wk-msg { background: #1F2833; border-radius: 0.833em; padding: 1.25em; font-size: 1.2em; text-align: center; max-width: 27em; margin: 0 auto; }

  /* Presidential fitness reference guides */
  .wk-fitness { grid-column: 1 / -1; min-width: 0; }
  .wk-fit-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .6em; margin-bottom: .6em; }
  .wk-fit-head h2 { margin: 0; }
  .wk-fit-head select { font: inherit; font-size: .85em; color: #fff; background: #0B0C10; border: 1px solid #45A29E; border-radius: .5em; padding: .4em; max-width: 100%; }
  .wk-fit-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .65em; }
  .wk-fit-card { background: rgba(0,0,0,.22); border-radius: .65em; padding: .8em; min-width: 0; }
  .wk-fit-card h3 { font-size: .85em; color: #66FCF1; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 .65em; }
  .wk-fit-test { display: flex; justify-content: space-between; align-items: baseline; gap: .5em; font-size: .9em; }
  .wk-fit-test strong { color: #fff; font-size: 1.35em; white-space: nowrap; }
  .wk-fit-or { font-size: .7em; opacity: .65; margin: .3em 0; }
  .wk-fit-note { font-size: .8em; margin: .6em 0 0; line-height: 1.5; }
  .wk-fit-note a { color: #66FCF1; text-decoration: underline; }
  @media (max-width: 700px) { .wk-fit-grid { grid-template-columns: 1fr; } }

  /* ── Log a workout ── */
  #wk-dlg {
    margin: auto; width: min(94vw, 34em); max-height: 92vh; overflow-y: auto; font-size: inherit;
    background: #1F2833; color: #fff; border: 1px solid #45A29E; border-radius: 1.2em; padding: 1.4em;
  }
  #wk-dlg::backdrop { background: rgba(0,0,0,0.75); }
  #wk-dlg h3 { font-size: 0.8em; text-transform: uppercase; letter-spacing: 1px; opacity: 0.65; margin: 1.2em 0 0.5em; }
  .wk-chips { display: flex; flex-wrap: wrap; gap: 0.5em; }
  .wk-chips button {
    font: inherit; font-weight: 600; color: #fff; background: rgba(255,255,255,0.06); cursor: pointer;
    border: 2px solid rgba(255,255,255,0.15); border-radius: 2em; padding: 0.4em 0.9em; min-height: 44px;
  }
  .wk-chips button.on { background: #66FCF1; border-color: #66FCF1; color: #0B0C10; }
  #wk-custom {
    width: 100%; margin-top: 0.6em; font: inherit; color: #fff; background: #0B0C10; border: 1px solid #45A29E; border-radius: 0.6em; padding: 0.5em 0.7em; min-height: 44px;
  }
  #wk-err { color: #ff9b9b; min-height: 1.4em; margin-top: 0.6em; }
  .wk-dlg-end { display: flex; gap: 0.7em; align-items: center; }
  .wk-dlg-end .wk-go { margin: 0; }
  .wk-link { background: none; border: 0; color: #C5C6C7; font: inherit; text-decoration: underline; cursor: pointer; min-height: 44px; }
  .wk-rule { margin-top: 0.625em; font-size: 0.85em; opacity: 0.5; text-align: center; }
  @media (max-width: 900px), (max-height: 500px) {
    #wk-root { bottom: 48px; padding: 1em 0.75em 2em; }
    #wk-root h1 { font-size: 1.4em; letter-spacing: 1px; }
    .wk-panel { overflow-x: auto; }
    .wk-yearbar > div { white-space: nowrap; }
    .wk-table { min-width: 32em; }
    .wk-note, .wk-cheer { display: block; margin-left: 0; }
  }
</style>

<div id="wk-root">
  <h1>💪 Family Workouts</h1>
  <div class="wk-sub" id="wk-sub">Loading…</div>
  <div id="wk-body" style="width:100%"></div>
  <div id="wk-start" style="text-align:center">
    <button class="wk-go" id="wk-log" type="button">Log a workout ›</button>
    <button class="wk-link" id="wk-undo" type="button" hidden>Undo</button>
    <div class="wk-rule">Goal: {{ site.workout_goal }} workouts a week. 10 points per workout, plus 5 bonus for reaching the goal. Weeks start Monday.</div>
  </div>
</div>
<dialog id="wk-dlg" aria-label="Log a workout"></dialog>

<script>
(function () {
  var GOAL = Dash.config.workoutGoal;
  var ACTIVITIES = ['Walk', 'Run', 'Bike ride', 'Strength', 'Yoga', 'Sports', 'Swim', 'Dance'];
  var MINUTES = [10, 20, 30, 45, 60];
  var MONTHS = ['J','F','M','A','M','J','J','A','S','O','N','D'];
  var DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

  var sub = document.getElementById('wk-sub');
  var body = document.getElementById('wk-body');
  var start = document.getElementById('wk-start');   /* moved into the month panel once loaded, so it stays on screen */
  var data = null, year = new Date().getFullYear();

  var esc = Dash.esc;
  function icon(p, cls) { return '<span class="' + (cls || 'wk-ic') + '">' + esc(p.icon) + '</span>'; }
  function isKid(p) { return p.workouts === 'stickers'; }

  /* Turn the list of workouts into this week's points and the monthly counts */
  function tally(d) {
    var from = Dash.isoDay(Dash.monday());
    return d.people.filter(function (p) { return p.workouts; }).map(function (p) {
      var mine = d.workouts.filter(function (w) { return w.who.toLowerCase() === p.name.toLowerCase(); });
      var week = mine.filter(function (w) { return w.date >= from; }), months = {};
      mine.forEach(function (w) { var m = w.date.slice(0, 7); months[m] = (months[m] || 0) + 1; });
      return { name: p.name, icon: p.icon, workouts: p.workouts, week: week.length, months: months,
        points: week.length * 10 + (week.length >= GOAL ? 5 : 0), days: week.map(function (w) { return w.date; }) };
    });
  }

  function weekHTML(people) {
    var racers = people.filter(function (p) { return !isKid(p); }).sort(function (a, b) { return b.points - a.points; });
    var html = '<h2>This week</h2>';
    if (!people.length) html += '<p>In the People tab, set Workouts to Goal or Stickers to add someone here.</p>';
    html += racers.map(function (p, i) {
      var lead = i === 0 && p.points > 0;
      var segs = '';
      for (var k = 1; k <= GOAL; k++) segs += '<div class="wk-seg' + (p.week >= k ? ' on' : '') + '"></div>';
      var extra = p.week > GOAL ? '<span class="wk-extra">+' + (p.week - GOAL) + '</span>' : '';
      var note = p.week >= GOAL ? '⭐ Goal reached! +5 bonus' + (p.week > GOAL ? ', plus ' + (p.week - GOAL) + ' extra' : '')
               : p.week === 0 ? 'No workouts yet this week'
               : p.week + ' of ' + GOAL + ' workouts, ' + (GOAL - p.week) + ' to go';
      return '<div class="wk-person">' + icon(p, 'wk-icon') +
        '<div class="wk-name">' + esc(p.name) + (lead ? '<span class="crown">👑</span>' : '') +
          '<span class="wk-note">' + note + '</span></div>' +
        '<div class="wk-pts' + (lead ? ' gold' : '') + '"><b>' + p.points + '</b><span class="wk-lbl">points</span></div>' +
        '<div class="wk-bar' + (p.week >= GOAL ? ' done' : '') + '">' + segs + extra + '</div></div>';
    }).join('');

    people.filter(isKid).forEach(function (p) {
      var got = {};
      (p.days || []).forEach(function (d) { got[(Dash.localDay(d).getDay() + 6) % 7] = true; });
      var todayIdx = (new Date().getDay() + 6) % 7, n = Object.keys(got).length;
      html += '<div class="wk-stickers"><div class="wk-stick-head">' + icon(p) +
        '<div class="t">' + esc(p.name) + '’s sticker week<span class="wk-cheer">' +
        (n === 0 ? 'Let’s move and earn a sticker!' : n === 1 ? '1 sticker! Great moving, ' + esc(p.name) + '!' :
          n + ' stickers! Great moving, ' + esc(p.name) + '!') + '</span></div></div><div class="wk-days">' +
        DAYS.map(function (d, i) {
          return '<div class="wk-day"><div class="slot' + (got[i] ? ' got' : '') + (i === todayIdx && !got[i] ? ' today' : '') + '">' +
            (got[i] ? icon(p) : '') + '</div><div class="d">' + d + '</div></div>';
        }).join('') + '</div></div>';
    });
    return html;
  }

  function monthsHTML(people) {
    var now = new Date(), thisYear = now.getFullYear(), thisMonth = now.getMonth();
    var firstYear = thisYear;
    people.forEach(function (p) { Object.keys(p.months || {}).forEach(function (m) {
      var y = +m.slice(0, 4); if (y && y < firstYear) firstYear = y; }); });
    if (year < firstYear) year = firstYear;
    if (year > thisYear) year = thisYear;

    var rows = people;
    function count(p, m) { return (p.months || {})[year + '-' + String(m + 1).padStart(2, '0')] || 0; }
    var max = 1, fam = [], famYear = 0;
    for (var m = 0; m < 12; m++) {
      fam[m] = 0;
      rows.forEach(function (p) { var c = count(p, m); fam[m] += c; if (c > max) max = c; });
      famYear += fam[m];
    }
    function cell(n, isNow) {
      var a = n ? 0.22 + 0.7 * n / max : 0.04;
      return '<td class="c' + (isNow ? ' now' : '') + '" style="background:rgba(102,252,241,' + a.toFixed(2) +
        ');color:' + (a > 0.55 ? '#0B0C10' : '#fff') + '" title="' + n + ' workout' + (n === 1 ? '' : 's') + '">' +
        (n || '<span style="opacity:.25">·</span>') + '</td>';
    }
    var curMonth = year === thisYear ? thisMonth : -1;
    var html = '<div class="wk-yearbar"><h2 style="margin:0">Month by month</h2><div>' +
      '<button id="wk-prev"' + (year <= firstYear ? ' disabled' : '') + ' aria-label="Previous year">◀</button>' +
      '<span class="y">' + year + '</span>' +
      '<button id="wk-next"' + (year >= thisYear ? ' disabled' : '') + ' aria-label="Next year">▶</button></div></div>';
    html += '<div class="wk-hero">' +
      (curMonth >= 0 ? '<div><b>' + fam[curMonth] + '</b><span class="wk-lbl">family workouts in ' +
        now.toLocaleDateString('en-US', { month: 'long' }) + '</span></div>' : '') +
      '<div><b>' + famYear + '</b><span class="wk-lbl">family workouts in ' + year + '</span></div></div>';
    html += '<table class="wk-table"><tr><th class="who"></th>' +
      MONTHS.map(function (l, i) { return '<th' + (i === curMonth ? ' class="now"' : '') + '>' + l + '</th>'; }).join('') +
      '<th class="tot">Year</th></tr>';
    rows.forEach(function (p) {
      var tot = 0, tds = '';
      for (var m = 0; m < 12; m++) { var c = count(p, m); tot += c; tds += cell(c, m === curMonth); }
      html += '<tr><td class="who">' + icon(p) + esc(p.name) + '</td>' + tds + '<td class="tot">' + tot + '</td></tr>';
    });
    html += '<tr class="fam"><td class="who">Family</td>' + fam.map(function (n, m) {
      return '<td class="tot" style="font-size:.95em">' + (n || '<span style="opacity:.25">·</span>') + '</td>'; }).join('') +
      '<td class="tot">' + famYear + '</td></tr></table>';
    html += '<div class="wk-key">Workouts each month. Brighter squares mean more workouts.</div>';
    return html;
  }

  /* Official Presidential Physical Fitness Award benchmarks: administrator manual, p. 20.
     Each row: sit-ups/min, plank seconds, push-ups/min, pull-ups, mile time, beep-test laps. */
  var FIT_STANDARDS = {
    Boys: [[33,73,9,2,'10:15',27],[36,90,14,4,'9:22',32],[40,95,17,5,'8:48',39],[41,109,18,5,'8:31',47],[45,119,22,6,'7:57',55],[47,119,27,6,'7:32',60],[50,127,31,7,'7:11',65],[53,134,39,7,'6:50',70],[56,134,40,10,'6:26',75],[57,156,42,11,'6:20',81],[57,156,44,11,'6:08',84],[57,156,53,13,'6:06',84]],
    Girls: [[32,71,9,2,'11:20',22],[34,92,14,2,'10:36',25],[38,92,17,2,'10:02',29],[39,105,18,2,'9:30',35],[40,105,20,3,'9:19',41],[42,105,20,3,'9:02',46],[45,127,20,3,'8:23',49],[46,127,21,3,'8:13',50],[47,134,21,3,'7:59',50],[48,145,21,3,'7:59',50],[48,145,24,3,'7:59',50],[48,145,25,3,'7:59',50]]
  };
  var fitChoices = {};
  function fitKids() {
    return data.people.filter(function (p) { return String(p.role || '').toLowerCase() === 'kid' || isKid(p); });
  }
  function fitChoice(p, i) {
    var key = 'wk-fitness-guide:' + p.name;
    var val = fitChoices[key];
    try { val = val || localStorage.getItem(key); } catch (e) {}
    if (!/^(Boys|Girls):(?:[6-9]|1[0-7])$/.test(val || '')) val = i === 0 ? 'Boys:10' : i === 1 ? 'Girls:6' : 'Boys:6';
    return val;
  }
  function fitnessHTML(p, i) {
    var choice = fitChoice(p, i), parts = choice.split(':'), v = FIT_STANDARDS[parts[0]][Number(parts[1]) - 6];
    var options = Object.keys(FIT_STANDARDS).map(function (group) {
      return '<optgroup label="' + group + '">' + FIT_STANDARDS[group].map(function (_, j) {
        var age = j + 6, value = group + ':' + age;
        return '<option value="' + value + '"' + (value === choice ? ' selected' : '') + '>' + group + ' · age ' + age + (age === 17 ? '+' : '') + '</option>';
      }).join('') + '</optgroup>';
    }).join('');
    function card(title, a, x, b, y) {
      return '<div class="wk-fit-card"><h3>' + title + '</h3><div class="wk-fit-test"><span>' + a + '</span><strong>' + x +
        '</strong></div><div class="wk-fit-or">OR</div><div class="wk-fit-test"><span>' + b + '</span><strong>' + y + '</strong></div></div>';
    }
    return '<section class="wk-panel wk-fitness"><div class="wk-fit-head"><h2>' + icon(p) + ' ' + esc(p.name) +
      ' · Presidential Fitness Guide</h2><select class="wk-fit-select" data-index="' + i + '" aria-label="Choose fitness benchmark age and category">' + options +
      '</select></div><div class="wk-fit-grid">' +
      card('Core strength', 'Sit-ups (1 min)', v[0], 'Plank', v[1] + ' sec') +
      card('Upper body', 'Push-ups (1 min)', v[2], 'Pull-ups / chin-ups', v[3]) +
      card('Cardiovascular fitness', '1-mile run', v[4], '20 m beep test', v[5] + ' laps') +
      '</div><p class="wk-fit-note">Presidential Award benchmarks: meet one option in each of the three categories. Use these as long-term reference goals, not daily requirements; celebrate individual progress. <a href="https://www.pft.mil/documents/pft-administrator-manual.pdf#page=20" target="_blank" rel="noopener noreferrer">Official test standards ↗</a></p></section>';
  }

  function render() {
    var people = tally(data);
    sub.textContent = 'Week of ' + Dash.monday().toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    body.innerHTML = '<div class="wk-main"><div class="wk-panel">' + weekHTML(people) +
      '</div><div class="wk-panel">' + monthsHTML(people) + '</div>' + fitKids().map(fitnessHTML).join('') + '</div>';
    body.querySelectorAll('.wk-panel')[1].appendChild(start);
    start.hidden = false;
    body.querySelectorAll('.wk-fit-select').forEach(function (select) {
      select.onchange = function () {
        var p = fitKids()[Number(select.dataset.index)], key = 'wk-fitness-guide:' + p.name;
        fitChoices[key] = select.value;
        try { localStorage.setItem(key, select.value); } catch (e) {}
        render();
      };
    });
    document.getElementById('wk-prev').onclick = function () { year--; render(); };
    document.getElementById('wk-next').onclick = function () { year++; render(); };
  }

  /* ── Log a workout ── */
  var dlg = document.getElementById('wk-dlg'), pick = { who: '', activity: '', minutes: 20 }, last = null;
  var undoBtn = document.getElementById('wk-undo');

  function chips(key, options) {
    return '<div class="wk-chips" data-key="' + key + '">' + options.map(function (o) {
      return '<button type="button" data-v="' + esc(o[0]) + '" class="' + (String(pick[key]) === String(o[0]) ? 'on' : '') + '">' + esc(o[1]) + '</button>';
    }).join('') + '</div>';
  }
  function openLog() {
    pick.who = ''; pick.activity = '';
    dlg.innerHTML = '<h2>Log a workout</h2><h3>Who?</h3>' +
      chips('who', data.people.filter(function (p) { return p.workouts; }).map(function (p) { return [p.name, p.icon + ' ' + p.name]; })) +
      '<h3>What?</h3>' + chips('activity', ACTIVITIES.map(function (a) { return [a, a]; })) +
      '<input id="wk-custom" maxlength="60" placeholder="Something else" aria-label="Something else">' +
      '<h3>How long?</h3>' + chips('minutes', MINUTES.map(function (m) { return [m, m + ' min']; })) +
      '<div id="wk-err" role="alert"></div><div class="wk-dlg-end"><button class="wk-go" id="wk-save" type="button">Save</button>' +
      '<button class="wk-link" id="wk-cancel" type="button">Cancel</button></div>';
    dlg.showModal();
  }
  dlg.addEventListener('click', async function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'wk-cancel') { dlg.close(); return; }
    if (b.id !== 'wk-save') {
      var group = b.parentNode;
      pick[group.dataset.key] = b.dataset.v;
      if (group.dataset.key === 'activity') document.getElementById('wk-custom').value = '';
      group.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      return;
    }
    var err = document.getElementById('wk-err'), activity = document.getElementById('wk-custom').value.trim() || pick.activity;
    if (!pick.who || !activity) { err.textContent = 'Pick who it was and what they did.'; return; }
    b.disabled = true; b.textContent = 'Saving…';
    try {
      last = (await Dash.api('logWorkout', { who: pick.who, activity: activity, minutes: Number(pick.minutes) })).id;
      undoBtn.textContent = 'Undo ' + pick.who + '’s workout'; undoBtn.hidden = false;
      dlg.close(); load();
    } catch (x) { err.textContent = 'That didn’t save: ' + x.message; b.disabled = false; b.textContent = 'Save'; }
  });
  document.getElementById('wk-log').onclick = openLog;
  undoBtn.onclick = async function () {
    undoBtn.disabled = true;
    try { await Dash.api('remove', { tab: 'Workouts', id: last }); undoBtn.hidden = true; load(); }
    catch (e) { sub.textContent = 'Couldn’t undo: ' + e.message; }
    undoBtn.disabled = false;
  };

  async function load() {
    try { data = await Dash.api('load', { parts: ['people', 'workouts'] }); render(); }
    catch (e) { console.error(e); sub.textContent = 'Couldn’t load the workouts: ' + e.message; }
  }

  start.hidden = true;
  load();
  setInterval(load, 5 * 60 * 1000);
})();
</script>
