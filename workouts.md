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

  /* Training is a separate view inside Workouts, keeping the main navigation unchanged. */
  .tr-nav{display:flex;gap:.5em;margin:0 0 1em;flex-wrap:wrap;justify-content:center}
  #wk-root .tr-btn{font:inherit;font-size:.85em;font-weight:700;color:#fff;background:#263641;border:1px solid #486369;border-radius:.6em;padding:.6em .9em;cursor:pointer;min-height:44px}
  #wk-root .tr-btn.primary,#wk-root .tr-btn[aria-pressed=true]{background:#66FCF1;color:#0B0C10;border-color:#66FCF1}
  #wk-root .tr-btn:disabled{opacity:.45;cursor:default}
  #tr-root{width:100%;max-width:96vw;min-width:0}
  .tr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13em),1fr));gap:.75em}
  .tr-panel{background:#1F2833;border:1px solid #385c62;border-radius:.85em;padding:1em;min-width:0;margin-bottom:.75em}
  .tr-card{display:block;text-align:left;width:100%;min-height:5em;white-space:normal}
  .tr-muted{color:#aebdc4;font-size:.82em;line-height:1.5;margin:.5em 0}
  .tr-row{display:flex;align-items:center;flex-wrap:wrap;gap:.5em;margin:.5em 0}
  .tr-row>*{min-width:0}
  .tr-count{font-size:2em;color:#66FCF1;font-weight:900;line-height:1.2}
  .tr-progress{height:.45em;border-radius:1em;background:#33434c;overflow:hidden;margin:.6em 0}
  .tr-progress i{height:100%;display:block;background:#66FCF1;transition:width .2s}
  .tr-ex-layout{display:grid;grid-template-columns:1fr 1fr;gap:1em;align-items:start}
  .tr-stage{width:100%;background:#0b151e;border-radius:.65em;display:block;max-height:36vh;object-fit:contain}
  .tr-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11em),1fr));gap:.6em}
  .tr-fields label{display:flex;flex-direction:column;gap:.25em;font-size:.85em}
  #tr-root input,#tr-root select{background:#0b151e;border:1px solid #53767b;border-radius:.45em;color:white;font:inherit;padding:.45em;width:100%;min-width:0}
  .tr-list{display:grid;gap:.4em;margin:.65em 0}.tr-list>div{display:flex;justify-content:space-between;gap:.5em;flex-wrap:wrap;border-bottom:1px solid #3b4b56;padding:.45em 0;font-size:.9em}
  .tr-badge{display:inline-block;border-radius:2em;background:#3b4633;color:#ffe078;padding:.3em .7em;margin:.15em;font-size:.78em;font-weight:700}
  .tr-stat{font-size:1.15em;color:#fff;font-weight:750}.tr-danger{color:#ffbd9b}.tr-video{width:100%;max-height:30vh;object-fit:contain;border-radius:.6em;background:#0b151e}
  @media(max-width:760px){.tr-ex-layout{grid-template-columns:1fr}.tr-stage{max-height:30vh}}

</style>

<div id="wk-root">
  <h1>💪 Family Workouts</h1>
  <div class="wk-sub" id="wk-sub">Loading…</div>
  <div class="tr-nav"><button type="button" class="tr-btn" id="wk-board-tab" aria-pressed="true">Family scoreboard</button><button type="button" class="tr-btn" id="wk-training-tab" aria-pressed="false">🏅 Training Studio</button></div>
  <div id="wk-body" style="width:100%"></div>
  <div id="tr-root" hidden></div>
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


  /* Original family training studio. Names are supplied by the authenticated roster. */
  var trRoot=document.getElementById('tr-root'),trBoard=document.getElementById('wk-board-tab'),trTab=document.getElementById('wk-training-tab');
  var trWho=null,trView='plans',trPlan=null,trTimer=null,trAnim=0,trStream=null,trModel=null,trCamToken=0,trBusy=false,trLast='';
  var trKey=Dash.key+'training-v1',trStore=Dash.trainingStore();
  var TR_MOVES={
    squat:['Bodyweight squats','Sit back gently, knees follow toes, stand tall.','reps',8,'squat'],
    pushup:['Push-ups (wall, incline or floor)','Keep body aligned; choose an easy variation.','reps',5,'pushup'],
    plank:['Plank','Keep shoulders, hips and knees or feet aligned; breathe.','sec',15,'plank'],
    bridge:['Glute bridges','Lie on your back, bend knees, lift hips comfortably.','reps',8,'bridge'],
    jacks:['Jumping jacks or step jacks','Step or jump feet apart as arms rise; land softly.','reps',10,'jacks'],
    lunge:['Reverse lunges','Step back, bend both knees gently; alternate sides.','reps',6,'lunge'],
    balance:['Single-leg balance','Stand tall near something sturdy; switch legs halfway.','sec',20,'balance'],
    march:['High-knee march','Stay tall and lift one knee at a time.','sec',25,'march'],
    wall:['Wall sit','Lean against wall, slide down only as far as comfortable.','sec',15,'wallsit'],
    mobility:['Gentle mobility','Move shoulders, hips and ankles through a comfortable range.','sec',30,'mobility'],
    bear:['Bear crawl','Hands and feet on floor, move slowly in a clear space.','sec',15,'bear'],
    dribble:['Basketball dribbling','Stay low, eyes up, control the ball; alternate hands halfway.','sec',30,'ball'],
    handle:['Basketball change of hand','Slow crossover dribbles with control before speed.','sec',30,'ball'],
    shot:['Basketball form shots','Use balanced feet and a soft follow-through. Count makes.','reps',10,'sport'],
    catchball:['Baseball catch and throw','Use a soft ball and an adult partner; focus on accuracy.','reps',10,'sport'],
    field:['Baseball ground balls','Get low, glove in front, bring the ball to the middle.','reps',10,'sport'],
    footwork:['Athletic footwork','Use short controlled steps around a marker; stay balanced.','sec',30,'march'],
    toss:['Soft ball toss and catch','Use a soft ball; start close and celebrate controlled catches.','reps',6,'sport']
  };
  var TR_PROGRAMS={
    strength:[['Full-body strength',['squat','pushup','bridge','plank']],['Mobility and balance',['mobility','balance','lunge','bridge']],['Cardio and core',['march','jacks','plank','wall']]],
    wellness:[['Move and stretch',['march','mobility','balance','bridge']],['Bodyweight strength',['squat','pushup','bridge','plank']],['Cardio circuit',['jacks','march','wall','mobility']]],
    athlete:[['Athletic foundation',['jacks','squat','pushup','plank','balance']],['Basketball skills',['footwork','dribble','handle','shot']],['Baseball skills',['footwork','catchball','field','balance']],['Speed and movement',['march','lunge','jacks','footwork']]],
    explorer:[['Movement adventure',['march','jacks','balance','bear']],['Strong and steady',['squat','pushup','bridge','balance']],['Ball skills',['toss','dribble','footwork']]]
  };
  var TR_PROFILES={strength:'Strength and conditioning',wellness:'Fitness and mobility',athlete:'Athlete development',explorer:'Movement and play'};
  var TR_ASSESS=[['situps','Sit-ups (1 minute)','reps'],['plank','Plank','seconds'],['pushups','Push-ups (1 minute)','reps'],['pullups','Pull-ups / chin-ups','reps'],['mile','1-mile run','seconds'],['beep','20 m beep test','laps']];
  var TR_SKILLS=[['dribble','Controlled dribbles','reps'],['shots','Basketball makes','makes'],['shotAttempts','Basketball attempts','attempts'],['catch','Successful catches','catches'],['throws','Accurate throws','throws'],['groundballs','Clean ground balls','reps']];
  function trPeople(){return data?data.people.filter(function(p){return p.name;}):[];}
  function trPerson(){return trPeople().find(function(p){return p.name===trWho;});}
  function trRec(p){return trStore[p.name]||(trStore[p.name]={sessions:[],assess:[],skills:[]});}
  function trSave(){Dash.store.set(trKey,JSON.stringify(trStore));}
  function trID(){return 'tr-'+(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));}
  async function trPersist(message){
    trSave();trBusy=true;
    try{var ok=await Dash.syncTraining();trStore=Dash.trainingStore();trLast=message+(ok?' · Synced to family':' · Saved on this device; sync pending');}
    catch(e){trLast=message+' · Saved and counted on this device; shared sync pending.';}
    finally{trBusy=false;trDraw();load();}
  }
  function trHistory(p){
    var r=trRec(p), all=[];
    ['sessions','assess','skills'].forEach(function(kind){r[kind].forEach(function(row,i){if(kind!=='sessions'||row.status==='saved')all.push({row:row,kind:kind,i:i});});});
    all.sort(function(a,b){return String(b.row.date).localeCompare(String(a.row.date))||String(b.row.id).localeCompare(String(a.row.id));});
    return '<div class="tr-panel"><h2>'+esc(p.name)+' · Training history</h2><p class="tr-muted">'+all.length+' completed activities · Edit a previous entry to correct or add metrics, or save a new activity separately.</p>'+
      (all.length?all.map(function(x){var row=x.row,kind=x.kind,metrics=kind==='assess'?TR_ASSESS:TR_SKILLS;
      var detail=kind==='sessions'?(row.rows||[]).map(function(v){var m=TR_MOVES[v.move];return '<div><span>'+esc(m?m[0]:v.move)+' · Round '+esc(v.round)+'</span><strong>'+esc(v.value)+' '+(m&&m[2]==='sec'?'sec':'reps')+'</strong></div>';}).join(''):
        metrics.filter(function(m){return row.values&&row.values[m[0]]!==undefined;}).map(function(m){var v=row.values[m[0]];return '<div><span>'+esc(m[1])+'</span><strong>'+esc(m[0]==='mile'?trClock(v):v+' '+m[2])+'</strong></div>';}).join('');
      return '<article class="wk-fit-card" style="margin-top:12px"><div class="tr-row"><span class="tr-stat">'+esc(row.date)+' · '+esc(kind==='sessions'?row.title:kind==='assess'?'Fitness test':'Sports skills')+'</span>'+trBtn('Edit','edit:'+kind+':'+x.i)+'</div><div class="tr-list">'+detail+'</div><span class="tr-muted">'+(row.pending?'On this device · sync pending':'Saved')+'</span></article>';}).join(''):'<p class="tr-muted">No completed activities yet.</p>')+'</div>';
  }
  var trEditing=null;
  function trEdit(kind,i){
    var p=trPerson(),row=trRec(p)[kind][i];if(!row)return;
    trEditing={kind:kind,index:i};
    if(kind!=='sessions'){
      trRoot.innerHTML='<div class="tr-panel">'+trBtn('‹ Cancel','back')+'<h2>Edit '+(kind==='assess'?'fitness test':'sports skills')+' · '+esc(row.date)+'</h2>'+trMetricScreen(p,kind,kind==='assess'?TR_ASSESS:TR_SKILLS,row)+'</div><p id="tr-msg" class="tr-muted" role="status"></p>';
      return;
    }
    trRoot.innerHTML='<div class="tr-panel">'+trBtn('‹ Cancel','back')+'<h2>Edit '+esc(row.title)+' · '+esc(row.date)+'</h2><div id="tr-edit-rows"></div>'+trBtn('Add exercise set','addset')+' '+trBtn('Save changes','editsession','primary')+'<p id="tr-msg" class="tr-muted" role="status"></p></div>';
    row.rows.forEach(trAddSet);
  }
  function trAddSet(row){
    var el=document.createElement('div');el.className='tr-fields tr-edit-set';
    el.innerHTML='<label>Exercise<select class="tr-edit-move">'+Object.keys(TR_MOVES).map(function(k){return '<option value="'+k+'"'+(row&&row.move===k?' selected':'')+'>'+esc(TR_MOVES[k][0])+'</option>';}).join('')+'</select></label><label>Round<input class="tr-edit-round" type="number" min="1" max="999" value="'+esc(row&&row.round||1)+'"></label><label>Reps or seconds<input class="tr-edit-value" type="number" min="1" max="99999" value="'+esc(row?row.value:'')+'"></label>'+trBtn('Remove set','remset');
    document.getElementById('tr-edit-rows').appendChild(el);
  }
  function trEditSession(){
    var rows=[],bad=false;
    trRoot.querySelectorAll('.tr-edit-set').forEach(function(el){var move=el.querySelector('.tr-edit-move').value,round=Number(el.querySelector('.tr-edit-round').value),value=Number(el.querySelector('.tr-edit-value').value);if(!TR_MOVES[move]||!Number.isInteger(round)||round<1||round>999||!Number.isInteger(value)||value<1||value>99999)bad=true;else rows.push({move:move,round:round,value:value});});
    if(bad||!rows.length){document.getElementById('tr-msg').textContent='Enter positive whole numbers and keep at least one exercise set.';return;}
    var row=trRec(trPerson()).sessions[trEditing.index];row.rows=rows;row.pending=true;trEditing=null;trView='records';trPersist('Workout updated.');
  }
  function trProfile(p){var r=trRec(p), kids=fitKids(), adults=trPeople().filter(function(x){return kids.indexOf(x)<0;});return TR_PROFILES[r.profile]?r.profile:kids.indexOf(p)===0?'athlete':kids.indexOf(p)>=0?'explorer':adults.indexOf(p)===0?'strength':'wellness';}
  function trLevel(p){return 1+Math.floor(trRec(p).sessions.filter(function(s){return s.status==='saved';}).length/4);}
  function trBtn(label,action,extra){return '<button type="button" class="tr-btn '+(extra||'')+'" data-tr="'+action+'">'+label+'</button>';}
  function trBar(n,d){return '<div class="tr-progress" role="progressbar" aria-valuenow="'+n+'" aria-valuemax="'+d+'"><i style="width:'+Math.min(100,100*n/Math.max(1,d))+'%"></i></div>';}
  function trClock(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}
  function trStop(){clearInterval(trTimer);trTimer=null;cancelAnimationFrame(trAnim);trAnim=0;trCamToken++;if(trStream){trStream.getTracks().forEach(function(t){t.stop();});trStream=null;}}
  function trSwitch(on){if(trPlan){trLast='Finish or end the current session first.';var m=document.getElementById('tr-msg');if(m)m.textContent=trLast;return;}trStop();trTab.setAttribute('aria-pressed',String(on));trBoard.setAttribute('aria-pressed',String(!on));body.hidden=on;sub.hidden=on;trRoot.hidden=!on;history.replaceState(null,'',location.pathname+location.search+(on?'#training':''));if(on)trDraw();}
  trBoard.onclick=function(){trSwitch(false);};trTab.onclick=function(){trSwitch(true);};
  function trDraw(){if(trRoot.hidden||!data)return;if(trPlan)return;trEditing=null;trStop();var p=trPerson();
    if(!p){trWho=null;trRoot.innerHTML='<div class="tr-panel"><h2>Choose your training profile</h2><div class="tr-grid">'+trPeople().map(function(x,i){return '<button type="button" class="tr-btn tr-card" data-tr="person:'+i+'"><span class="tr-stat">'+icon(x)+' '+esc(x.name)+'</span><br><span class="tr-muted">'+TR_PROFILES[trProfile(x)]+' · Level '+trLevel(x)+'</span></button>';}).join('')+'</div></div>';return;}
    var rec=trRec(p),profile=trProfile(p),count=rec.sessions.filter(function(s){return s.status==='saved';}).length,lv=trLevel(p);
    var top='<div class="tr-panel"><div class="tr-row">'+trBtn('‹ Family','people')+'<span class="tr-stat">'+icon(p)+' '+esc(p.name)+'</span><span class="tr-badge">Level '+lv+'</span></div><div class="tr-row">'+['plans','assess','skills','records'].map(function(v){return trBtn(({plans:'Workouts',assess:'Fitness tests',skills:'Sports skills',records:'Records'})[v],'view:'+v,trView===v?'primary':'');}).join('')+'</div></div>';
    var content='';
    if(trView==='plans'){
      content='<div class="tr-panel"><h2>Individual workout program</h2><div class="tr-fields"><label>Training focus<select id="tr-profile">'+Object.keys(TR_PROFILES).map(function(k){return '<option value="'+k+'"'+(k===profile?' selected':'')+'>'+TR_PROFILES[k]+'</option>';}).join('')+'</select></label></div><div class="tr-row"><span class="tr-stat">'+count+' guided sessions</span><span class="tr-badge">'+(4-count%4)+' to next level</span></div>'+trBar(count%4,4)+'<div class="tr-grid">'+TR_PROGRAMS[profile].map(function(plan,i){return '<button class="tr-btn tr-card" type="button" data-tr="preview:'+i+'"><span class="tr-stat">'+esc(plan[0])+'</span><br><span class="tr-muted">'+plan[1].length+' exercises · guided session</span></button>';}).join('')+'</div><p class="tr-muted">Levels reward consistency. Reps and durations are adjustable; stop if a movement hurts. Children should train with an adult nearby.</p></div>';
    }else if(trView==='assess'){content=trMetricScreen(p,'assess',TR_ASSESS);}
    else if(trView==='skills'){content=trMetricScreen(p,'skills',TR_SKILLS);}
    else{content=trRecords(p);}
    trRoot.innerHTML=top+content+trHistory(p)+'<p class="tr-muted" id="tr-msg" role="status">'+esc(trLast)+'</p><p class="tr-muted">Each completed activity counts toward the family scoreboard. History is saved on this device and syncs when the shared training backend is available.</p>';trLast='';
  }
  function trMetricScreen(p,kind,metrics,editing){var rec=trRec(p),items=rec[kind],kid=fitKids().indexOf(p),bench=kid>=0?fitChoice(p,kid).split(':'):null,v=bench?FIT_STANDARDS[bench[0]][Number(bench[1])-6]:null;
    var targets=v?[v[0],v[1],v[2],v[3],Number(v[4].split(':')[0])*60+Number(v[4].split(':')[1]),v[5]]:null;
    return '<div class="tr-panel"><h2>'+(kind==='assess'?'Presidential Fitness assessment':'Basketball and baseball skill log')+'</h2><p class="tr-muted">'+(kind==='assess'?'Record occasional supervised tests, not daily requirements. Leave any test blank if not performed. Enter mile time in total seconds.':'Record a practice result. Leave untested skills blank.')+'</p><div class="tr-fields">'+metrics.map(function(m,i){var best=trBest(items,m[0]);return '<label>'+m[1]+' ('+m[2]+')'+(kind==='assess'&&targets?'<span class="tr-muted">'+esc(bench[0]+' '+bench[1])+' target: '+(m[0]==='mile'?trClock(targets[i]):targets[i])+'</span>':'')+'<input id="tr-m-'+m[0]+'" type="number" inputmode="numeric" min="0" max="99999" step="1" value="'+(editing&&editing.values[m[0]]!==undefined?esc(editing.values[m[0]]):'')+'" placeholder="'+(best===null?'Enter result':'Best: '+best)+'"></label>';}).join('')+'</div><div class="tr-row">'+trBtn(editing?'Save changes':'Save '+(kind==='assess'?'assessment':'skills'),'metric:'+kind,'primary')+'</div></div>';
  }
  function trBest(rows,key){var values=rows.map(function(r){return r.values[key];}).filter(function(v){return typeof v==='number';});return values.length?(key==='mile'?Math.min.apply(null,values):Math.max.apply(null,values)):null;}
  function trRecords(p){var r=trRec(p);function block(title,metrics,rows){return '<div class="tr-panel"><h2>'+title+'</h2><div class="tr-grid">'+metrics.map(function(m){var b=trBest(rows,m[0]);var h=rows.filter(function(x){return typeof x.values[m[0]]==='number';}).slice(-8);return '<div class="wk-fit-card"><div class="tr-muted">'+m[1]+'</div><div class="tr-count">'+(b===null?'—':m[0]==='mile'?trClock(b):b)+'</div><div class="tr-muted">'+(b===null?'No results yet':'Personal best')+'</div>'+h.map(function(x){var val=x.values[m[0]];return '<div class="tr-list"><div><span>'+esc(x.date)+'</span><strong>'+(m[0]==='mile'?trClock(val):val)+'</strong></div></div>';}).join('')+'</div>';}).join('')+'</div></div>';}
    var n=r.sessions.filter(function(s){return s.status==='saved';}).length;
    return '<div class="tr-panel"><h2>Achievements</h2><div class="tr-row">'+(n>=1?'<span class="tr-badge">First workout ✓</span>':'<span class="tr-muted">Complete a session to earn your first achievement.</span>')+(n>=4?'<span class="tr-badge">Consistent mover ✓</span>':'')+(n>=12?'<span class="tr-badge">12-session milestone ✓</span>':'')+(r.assess.length?'<span class="tr-badge">Fitness baseline ✓</span>':'')+(r.skills.length?'<span class="tr-badge">Skill builder ✓</span>':'')+'</div><div class="tr-list">'+r.sessions.slice().reverse().slice(0,12).map(function(s){return '<div><span>'+esc(s.date)+' · '+esc(s.title)+' · '+s.rows.length+' sets</span><span>'+esc(s.status==='saved'?'Synced':'Not synced')+'</span></div>';}).join('')+'</div></div>'+block('Presidential Fitness personal records',TR_ASSESS,r.assess)+block('Sports skill personal records',TR_SKILLS,r.skills);
  }
  function trMetricSave(kind){var p=trPerson(),metrics=kind==='assess'?TR_ASSESS:TR_SKILLS,result={},bad=false;metrics.forEach(function(m){var input=document.getElementById('tr-m-'+m[0]);if(input.value==='')return;var v=Number(input.value);if(!Number.isInteger(v)||v<0||v>99999||(m[0]==='mile'&&v===0))bad=true;else result[m[0]]=v;});if(bad||!Object.keys(result).length){document.getElementById('tr-msg').textContent='Enter at least one valid nonnegative whole-number result; mile time must be positive.';return;}if(result.shots!==undefined&&result.shotAttempts!==undefined&&result.shots>result.shotAttempts){document.getElementById('tr-msg').textContent='Makes cannot exceed attempts.';return;}if(trEditing&&trEditing.kind===kind){var row=trRec(p)[kind][trEditing.index];row.values=result;row.pending=true;}else{trRec(p)[kind].push({id:trID(),date:Dash.isoDay(new Date()),values:result,pending:true});}trEditing=null;trView='records';trPersist('Results saved.');}
  function trPreview(i){var p=trPerson(),profile=trProfile(p),plan=TR_PROGRAMS[profile][i];if(!plan)return;var kid=fitKids().indexOf(p)>=0;trRoot.innerHTML='<div class="tr-panel">'+trBtn('‹ Back','back')+'<h2>'+esc(plan[0])+'</h2><div class="tr-fields"><label>Rounds<select id="tr-rounds"><option value="1">1 round</option><option value="2"'+(!kid?' selected':'')+'>2 rounds</option><option value="3">3 rounds</option></select></label><label>Rest between exercises<select id="tr-rest"><option value="15">15 sec</option><option value="30" selected>30 sec</option><option value="60">60 sec</option></select></label></div><div class="tr-list">'+plan[1].map(function(k){var e=TR_MOVES[k];return '<div><span>'+e[0]+'</span><strong>'+e[3]+' '+(e[2]==='sec'?'sec':'reps')+'</strong></div>';}).join('')+'</div>'+trBtn('Start workout','begin:'+i,'primary')+'</div>';}
  function trBegin(i){var p=trPerson(),pl=TR_PROGRAMS[trProfile(p)][i];if(!pl)return;var rounds=Number(document.getElementById('tr-rounds').value),rest=Number(document.getElementById('tr-rest').value),steps=[];for(var j=0;j<rounds;j++)pl[1].forEach(function(k){steps.push({key:k,round:j+1});});trPlan={title:pl[0],steps:steps,idx:0,rest:rest,rows:[],start:Date.now(),phase:'exercise',count:0};trExercise();}
  function trExercise(){trStop();var a=trPlan;if(!a)return;if(a.idx>=a.steps.length){trFinish();return;}a.phase='exercise';a.count=0;a.deadline=0;a.target=0;var step=a.steps[a.idx],e=TR_MOVES[step.key],canCam=['squat','pushup','jacks','plank'].indexOf(e[4])>=0;
    trRoot.innerHTML='<div class="tr-panel"><div class="tr-row">'+trBtn('End session','end')+'<span class="tr-muted">'+esc(a.title)+' · Round '+step.round+' · Exercise '+(a.idx+1)+' of '+a.steps.length+'</span></div>'+trBar(a.idx,a.steps.length)+'<h2>'+e[0]+'</h2><div class="tr-ex-layout"><div>'+(e[4]==='sport'||e[4]==='ball'?'<div class="wk-fit-card"><span class="tr-count">'+(step.key==='dribble'||step.key==='handle'||step.key==='shot'?'🏀':'⚾')+'</span><p>'+e[1]+'</p></div>':'<canvas class="tr-stage" id="tr-canvas" width="480" height="270" aria-label="Illustrated exercise demonstration"></canvas>')+'<div id="tr-camera-box" hidden><video class="tr-video" id="tr-video" muted playsinline></video><p id="tr-camera-note" class="tr-muted" role="status"></p></div></div><div><p>'+e[1]+'</p><p class="tr-muted">Suggested: '+e[3]+' '+(e[2]==='sec'?'seconds':'reps')+'</p>'+(e[2]==='sec'?'<div class="tr-count" id="tr-time">'+trClock(e[3])+'</div><div class="tr-fields"><label>Timer seconds<input type="number" min="1" max="300" value="'+e[3]+'" id="tr-target"></label></div><div class="tr-row">'+trBtn('Start timer','timer','primary')+trBtn('Stop / record','timedone')+'</div>':'<div class="tr-fields"><label>Actual repetitions<input type="number" id="tr-reps" min="0" max="999" value="'+e[3]+'"></label></div><div class="tr-row">'+trBtn('Log set','repdone','primary')+'</div>')+'<div class="tr-row">'+(canCam?trBtn('Camera coach (optional)','camera'):'')+trBtn('Skip exercise','skip')+'</div><p class="tr-muted" id="tr-msg" role="status"></p></div></div></div>';trAnimate(e[4]);
  }
  function trTimerStart(){if(trTimer||!trPlan||trPlan.phase!=='exercise')return;var v=Number(document.getElementById('tr-target').value);if(!Number.isInteger(v)||v<1||v>300){document.getElementById('tr-msg').textContent='Choose 1–300 seconds.';return;}trPlan.target=v;trPlan.deadline=Date.now()+v*1000;document.getElementById('tr-time').textContent=trClock(v);trTimer=setInterval(function(){var left=Math.max(0,Math.ceil((trPlan.deadline-Date.now())/1000));document.getElementById('tr-time').textContent=trClock(left);if(!left)trComplete(v);},100);}
  function trComplete(value,skip){var a=trPlan;if(!a||a.phase!=='exercise')return;trStop();if(!skip)a.rows.push({move:a.steps[a.idx].key,value:value,round:a.steps[a.idx].round});a.idx++;if(a.idx>=a.steps.length){trFinish();return;}a.phase='rest';var next=TR_MOVES[a.steps[a.idx].key];trRoot.innerHTML='<div class="tr-panel"><h2>Rest and recover</h2><div class="tr-count" id="tr-time">'+trClock(a.rest)+'</div><p>Up next: '+next[0]+'</p>'+trBtn('Next exercise','next','primary')+' '+trBtn('End session','end')+'</div>';var until=Date.now()+a.rest*1000;trTimer=setInterval(function(){var left=Math.max(0,Math.ceil((until-Date.now())/1000));document.getElementById('tr-time').textContent=trClock(left);if(!left)trExercise();},100);}
  function trFinish(){trStop();var a=trPlan;if(!a)return;a.phase='finish';trRoot.innerHTML='<div class="tr-panel"><h2>Session summary</h2><div class="tr-count">'+a.rows.length+' sets logged</div><div class="tr-list">'+a.rows.map(function(r){return '<div><span>'+TR_MOVES[r.move][0]+' · Round '+r.round+'</span><strong>'+r.value+' '+(TR_MOVES[r.move][2]==='sec'?'sec':'reps')+'</strong></div>';}).join('')+'</div>'+(a.rows.length?trBtn('Save workout to family scoreboard','save','primary'):'<p>No exercise sets were completed.</p>')+' '+trBtn('Discard session','discard')+'<p class="tr-muted" id="tr-msg" role="status"></p></div>';}
  async function trCommit(){if(trBusy||!trPlan||!trPlan.rows.length)return;var a=trPlan,p=trPerson();trRec(p).sessions.push({id:trID(),date:Dash.isoDay(new Date()),title:a.title,rows:a.rows,status:'saved',minutes:Math.max(1,Math.round((Date.now()-a.start)/60000)),pending:true});trPlan=null;trView='records';await trPersist('Workout saved.');}
  /* Animated, original schematic exercise illustrations (not video or an assessment). */
  function trAnimate(kind){var canvas=document.getElementById('tr-canvas');if(!canvas)return;var ctx=canvas.getContext('2d'),start=performance.now();function draw(now){if(!canvas.isConnected)return;var f=(1-Math.cos((now-start)/500))/2,h=[240,65],sh=[240,100],hip=[240,161],kn1=[220,207],kn2=[260,207],ft1=[220,237],ft2=[260,237],el1=[210,133],el2=[270,133],hand1=[210,161],hand2=[270,161];
    if(kind==='squat'||kind==='wallsit'){var q=kind==='wallsit'?1:f;hip=[240-30*q,161+30*q];sh=[240+15*q,100+30*q];h=[sh[0]+8*q,sh[1]-35];kn1=[220+24*q,207];kn2=[260+24*q,207];el1=[210+45*q,133+18*q];el2=[270+30*q,133+18*q];hand1=[210+85*q,161-18*q];hand2=[270+58*q,161-18*q];}
    else if(kind==='pushup'||kind==='plank'||kind==='bear'){var q=kind==='pushup'?f:0;h=[129,128+48*q];sh=[164,143+48*q];hip=[269,160+31*q];kn1=[330,179+16*q];kn2=[330,185+16*q];ft1=[390,225];ft2=[399,225];el1=[184,183+18*q];el2=[192,188+19*q];hand1=[168,227];hand2=[186,227];if(kind==='bear'){hip=[270,130];kn1=[285,195];kn2=[315,190];ft1=[315,229];ft2=[351,229];}}
    else if(kind==='jacks'){el1=[210-45*f,133-58*f];el2=[270+45*f,133-58*f];hand1=[210-64*f,161-139*f];hand2=[270+64*f,161-139*f];kn1=[220-32*f,207];kn2=[260+32*f,207];ft1=[220-70*f,237];ft2=[260+70*f,237];}
    else if(kind==='bridge'){h=[108,207];sh=[143,220];hip=[245,220-55*f];kn1=[306,168];kn2=[320,169];ft1=[342,229];ft2=[359,229];el1=[175,229];el2=[180,231];hand1=[205,231];hand2=[215,231];}
    else if(kind==='march'||kind==='balance'||kind==='lunge'){var q=kind==='balance'?0.72:f;kn2=[260+45*q,207-60*q];ft2=[260+42*q,237-62*q];if(kind==='lunge'){hip=[240,161+25*f];sh=[240,100+25*f];h=[240,65+25*f];kn1=[200,207+10*f];ft1=[190,237];kn2=[280,207];ft2=[320,237];}}
    else if(kind==='mobility'){el1=[195,130-55*f];el2=[285,130-55*f];hand1=[181,155-105*f];hand2=[299,155-105*f];}
    ctx.clearRect(0,0,480,270);ctx.strokeStyle='#39515a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(55,241);ctx.lineTo(425,241);ctx.stroke();ctx.strokeStyle='#66FCF1';ctx.lineWidth=9;ctx.lineCap='round';ctx.lineJoin='round';function line(points){ctx.beginPath();points.forEach(function(p,i){if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);});ctx.stroke();}line([sh,hip,kn1,ft1]);line([hip,kn2,ft2]);line([hand1,el1,sh,el2,hand2]);ctx.fillStyle='#eafafa';ctx.beginPath();ctx.arc(h[0],h[1],17,0,Math.PI*2);ctx.fill();trAnim=requestAnimationFrame(draw);}trAnim=requestAnimationFrame(draw);}
  /* Optional experimental pose coaching, running in the browser. No recording or uploads. */
  async function trCamera(){var a=trPlan;if(!a||a.phase!=='exercise')return;var box=document.getElementById('tr-camera-box');if(trStream){trCamToken++;trStream.getTracks().forEach(function(t){t.stop();});trStream=null;box.hidden=true;return;}var video=document.getElementById('tr-video'),note=document.getElementById('tr-camera-note'),token=++trCamToken,mode=TR_MOVES[a.steps[a.idx].key][4];box.hidden=false;note.textContent='Starting camera and pose model…';try{if(!navigator.mediaDevices)throw new Error('Camera unavailable');var stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});if(token!==trCamToken){stream.getTracks().forEach(function(t){t.stop();});return;}trStream=stream;video.srcObject=stream;await video.play();if(!trModel){var vision=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');var files=await vision.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');trModel=await vision.PoseLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task'},runningMode:'VIDEO',numPoses:1});}if(token!==trCamToken)return;note.textContent='Experimental estimate · face '+(mode==='jacks'?'the camera':'sideways')+' with your full body visible. Confirm reps manually.';var was=false,n=0,lastTime=-1,lastRep=0,sm=null;function frame(){if(token!==trCamToken||!trStream||!video.isConnected)return;requestAnimationFrame(frame);if(video.readyState<2||video.currentTime===lastTime)return;lastTime=video.currentTime;try{var L=trModel.detectForVideo(video,performance.now()).landmarks[0];if(!L){note.textContent='Step back so your full body is visible.';return;}var side=[11,13,15,23,25,27];var right=[12,14,16,24,26,28];function score(s){return Math.min.apply(null,s.map(function(k){return L[k].visibility||0;}));}if(score(right)>score(side))side=right;if(score(side)<.55){note.textContent='Improve lighting or step back.';was=false;return;}function pt(k){return [L[k].x*video.videoWidth,L[k].y*video.videoHeight];}function angle(i,j,k){var A=pt(i),B=pt(j),C=pt(k),u=[A[0]-B[0],A[1]-B[1]],v=[C[0]-B[0],C[1]-B[1]];return Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/(Math.hypot.apply(null,u)*Math.hypot.apply(null,v)||1))))*180/Math.PI;}var value=mode==='squat'?angle(side[3],side[4],side[5]):angle(side[0],side[1],side[2]);sm=sm===null?value:.65*sm+.35*value;var low=false,high=false;var tip='Move slowly and comfortably.';if(mode==='plank'){var line=angle(side[0],side[3],side[5]);note.textContent=line>155?'Alignment looks roughly straight. Keep breathing.':'Try a comfortable straight body line; use knees if needed.';return;}if(mode==='jacks'){if([11,12,15,16,27,28].some(function(k){return (L[k].visibility||0)<.55;})){was=false;note.textContent='Keep hands and feet in view.';return;}var width=Math.abs(L[11].x-L[12].x)||.1;low=Math.abs(L[27].x-L[28].x)>width*1.4&&L[15].y<L[11].y&&L[16].y<L[12].y;high=Math.abs(L[27].x-L[28].x)<width*1.1&&L[15].y>L[11].y&&L[16].y>L[12].y;}else{low=sm<(mode==='squat'?115:110);high=sm>155;if(mode==='pushup'&&angle(side[0],side[3],side[5])<145)tip='Try keeping shoulders, hips and feet aligned.';}if(low)was=true;if(was&&high&&Date.now()-lastRep>500){n++;lastRep=Date.now();was=false;var input=document.getElementById('tr-reps');if(input)input.value=n;}note.textContent='Estimated reps: '+n+' · '+tip+' Confirm actual count before logging.';}catch(e){note.textContent='Pose estimate unavailable. Manual logging still works.';}}requestAnimationFrame(frame);}catch(e){if(token!==trCamToken)return;if(trStream){trStream.getTracks().forEach(function(t){t.stop();});trStream=null;}note.textContent='Camera unavailable: '+e.message+'. Use manual logging.';}}
  trRoot.addEventListener('change',function(e){if(e.target.id==='tr-profile'&&TR_PROFILES[e.target.value]){trRec(trPerson()).profile=e.target.value;trSave();trDraw();}});
  trRoot.addEventListener('click',function(e){var b=e.target.closest('[data-tr]');if(!b||trBusy)return;var x=b.dataset.tr.split(':'),act=x[0],n=Number(x[1]);if(act==='person'){trWho=trPeople()[n].name;trView='plans';trDraw();}else if(act==='people'){trWho=null;trDraw();}else if(act==='view'){trView=x[1];trDraw();}else if(act==='back'){trDraw();}else if(act==='edit'){trEdit(x[1],Number(x[2]));}else if(act==='addset'){trAddSet();}else if(act==='remset'){b.closest('.tr-edit-set').remove();}else if(act==='editsession'){trEditSession();}else if(act==='preview'){trPreview(n);}else if(act==='begin'){trBegin(n);}else if(act==='metric'){trMetricSave(x[1]);}else if(act==='timer'){trTimerStart();}else if(act==='timedone'){if(!trPlan.deadline){document.getElementById('tr-msg').textContent='Start the timer first, or skip this exercise.';return;}var elapsed=Math.max(0,Math.min(trPlan.target,Math.floor((Date.now()-(trPlan.deadline-trPlan.target*1000))/1000)));if(elapsed)trComplete(elapsed);else document.getElementById('tr-msg').textContent='Start moving before recording time.';}else if(act==='repdone'){var input=document.getElementById('tr-reps'),v=Number(input.value);if(input.value!==''&&Number.isInteger(v)&&v>0&&v<=999)trComplete(v);else document.getElementById('tr-msg').textContent='Enter actual positive repetitions, or skip.';}else if(act==='skip'){trComplete(0,true);}else if(act==='next'){trPlan.deadline=0;trExercise();}else if(act==='end'){trFinish();}else if(act==='discard'){trStop();trPlan=null;trDraw();}else if(act==='save'){trCommit();}else if(act==='camera'){trCamera();}});
  window.addEventListener('pagehide',trStop);
  function trReady(){if(location.hash==='#training'&&trRoot.hidden)trSwitch(true);else if(!trRoot.hidden&&!trPlan&&!trRoot.children.length)trDraw();}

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
    trReady();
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
    try { data = await Dash.api('load', { parts: ['people', 'workouts'] }); trStore=Dash.trainingStore(); render(); if(data.training&&!trBusy&&!trEditing&& !trPlan){try{await Dash.syncTraining();trStore=Dash.trainingStore();}catch(e){console.warn('Training sync pending');}} }
    catch (e) { console.error(e); sub.textContent = 'Couldn’t load the workouts: ' + e.message; }
  }

  start.hidden = true;
  load();
  setInterval(load, 5 * 60 * 1000);
})();
</script>

