---
layout: default
title: Chores
---

<style>
  #chores-root {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 88px;
    overflow-y: auto; overflow-x: hidden; display: flex; flex-direction: column;
    scrollbar-color: #45A29E rgba(255,255,255,0.06);
    background: #0B0C10;
    background-image: radial-gradient(ellipse at 50% 0%, #1a1a2e 0%, #0B0C10 70%);
    color: #C5C6C7; font-family: 'Segoe UI', system-ui, sans-serif;
  }

  #chores-header { text-align: center; padding: 16px 24px 8px; flex-shrink: 0; }
  #chores-header h1 {
    color: #66FCF1; font-size: 1.8rem; text-transform: uppercase;
    letter-spacing: 3px; text-shadow: 0 0 20px rgba(102,252,241,0.4);
  }

  #page-tabs {
    display: flex; justify-content: center; gap: 8px;
    padding: 0 24px 12px; flex-shrink: 0;
  }
  .page-tab {
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 30px; padding: 8px 28px; color: rgba(255,255,255,0.5);
    font-size: 1rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px;
    cursor: pointer; transition: all 0.2s; -webkit-tap-highlight-color: transparent;
  }
  .page-tab.active { background: rgba(102,252,241,0.12); border-color: #66FCF1; color: #66FCF1; }

  #kids-row {
    display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 16px; flex: none; align-items: start; padding: 0 16px 12px;
  }

  .kid-card {
    background: #1F2833; border: 1px solid #45A29E; border-radius: 16px;
    display: flex; flex-direction: column; min-width: 0;
    box-shadow: 0 0 20px rgba(69,162,158,0.15);
  }
  .card-header {
    padding: 14px 18px 10px; border-bottom: 1px solid rgba(69,162,158,0.3); flex-shrink: 0;
    display: flex; align-items: center; justify-content: space-between;
  }
  .kid-name  { font-size: 1.4rem; color: #fff; font-weight: 700; }
  .bucks-total { font-size: 2.4rem; color: #66FCF1; font-weight: 900; line-height: 1; margin-top: 4px; }
  .bucks-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; opacity: 0.5; margin-top: 2px; }

  /* Undo button in card header */
  .btn-undo {
    background: rgba(255,100,100,0.12); border: 1px solid rgba(255,100,100,0.3);
    color: rgba(255,150,150,0.8); border-radius: 20px; padding: 6px 14px;
    font-size: 0.78rem; font-weight: 700; cursor: pointer; letter-spacing: 0.5px;
    transition: all 0.2s; -webkit-tap-highlight-color: transparent;
    display: none; /* shown only when there's something to undo */
  }
  .btn-undo:hover { background: rgba(255,100,100,0.25); color: #fff; }
  .btn-undo.visible { display: block; }

  .card-body {
    padding: 12px 14px 14px;
  }

  .mission-progress { margin: 0 0 16px; }
  .mission-progress-label { display: flex; justify-content: space-between; gap: 8px; color: #e1e5e9; font-size: 0.9rem; font-weight: 700; }
  .mission-progress-track { height: 8px; margin-top: 8px; border-radius: 8px; overflow: hidden; background: #38434f; }
  .mission-progress-fill { height: 100%; background: #66FCF1; border-radius: 8px; transition: width 0.2s; }
  .mission-group { margin-bottom: 18px; }
  .mission-group:last-child { margin-bottom: 0; }
  .mission-group-title { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 0.85rem; letter-spacing: 0.6px; color: #d6e1ea; margin: 0 0 8px; }
  .mission-group-title span { color: #aab1b9; font-size: 0.75rem; font-weight: 500; white-space: nowrap; }
  .chore-star { font-family: 'Segoe UI Symbol', system-ui, sans-serif; font-variant-emoji: text; }
  .chore-item {
    background: #16202a; border-left: 3px solid #66FCF1; border-radius: 8px;
    padding: 10px 12px; margin-bottom: 8px;
    display: flex; align-items: center; gap: 10px; cursor: pointer;
    transition: background 0.2s, transform 0.15s, opacity 0.3s;
    -webkit-tap-highlight-color: transparent;
  }
  .chore-item:hover  { background: #1e303d; transform: translateX(3px); }
  .chore-item:active { transform: scale(0.98); }
  .chore-item.done {
    background: #252b32; border-left-color: #717b85; cursor: default;
    pointer-events: none;
  }
  .chore-item.done .chore-name { color: #aab1b9; }
  .chore-item.done .chore-freq { color: #aab1b9; opacity: 0.8; }
  .chore-item.done .chore-value { color: #aab1b9; }

  .chore-check {
    width: 36px; height: 36px; border-radius: 50%; border: 2px solid #45A29E;
    flex-shrink: 0; display: flex; align-items: center; justify-content: center;
    font-size: 1rem; transition: background 0.2s;
  }
  .chore-item.done .chore-check { background: #65717d; border-color: #65717d; color: #fff; font-weight: 800; }
  .chore-info { flex: 1; min-width: 0; }
  .chore-name { font-size: 0.95rem; color: #fff; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chore-freq { font-size: 0.75rem; opacity: 0.45; margin-top: 2px; }
  .chore-value { color: #FFD700; font-weight: 900; font-size: 0.95rem; flex-shrink: 0; }

  .reward-item {
    background: #16202a; border-radius: 8px; padding: 10px 12px; margin-bottom: 8px;
    display: flex; align-items: center; gap: 10px;
  }
  .reward-item.can-afford { border-left: 3px solid #4CAF50; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .reward-item.can-afford:hover { background: #1a2e1a; }
  .reward-item.locked { border-left: 3px solid rgba(244,67,54,0.4); opacity: 0.5; }
  .reward-icon { font-size: 1.4rem; flex-shrink: 0; }
  .reward-info { flex: 1; min-width: 0; }
  .reward-name { font-size: 0.9rem; color: #fff; font-weight: 600; }
  .reward-desc { font-size: 0.72rem; opacity: 0.45; margin-top: 2px; }
  .reward-cost { font-weight: 900; font-size: 0.9rem; flex-shrink: 0; }
  .reward-item.can-afford .reward-cost { color: #FFD700; }
  .reward-item.locked     .reward-cost { color: #f44336; opacity: 0.7; }

  .empty-note { font-size: 0.82rem; opacity: 0.35; font-style: italic; padding: 6px 2px; }

  #chores-loading {
    position: absolute; inset: 0; display: flex; align-items: center;
    justify-content: center; flex-direction: column; gap: 16px;
    background: #0B0C10; z-index: 50;
  }
  .spinner {
    width: 40px; height: 40px; border: 3px solid rgba(102,252,241,0.2);
    border-top-color: #66FCF1; border-radius: 50%; animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  #chores-loading p { color: #66FCF1; font-size: 1rem; letter-spacing: 1px; text-align: center; padding: 0 24px; }

  /* ── Confirm modal ── */
  #modal-overlay {
    display: none; position: fixed; inset: 0;
    background: rgba(0,0,0,0.75); backdrop-filter: blur(6px);
    z-index: 200; align-items: center; justify-content: center;
  }
  #modal-overlay.open { display: flex; }
  .modal {
    background: #1F2833; border: 1px solid #45A29E; border-radius: 20px;
    padding: 28px 32px; max-width: 400px; width: 90%; text-align: center;
    box-shadow: 0 0 40px rgba(69,162,158,0.3);
  }
  .modal-icon { font-size: 2.6rem; margin-bottom: 10px; }
  .modal h2   { color: #fff; font-size: 1.3rem; margin-bottom: 8px; }
  .modal p    { font-size: 0.9rem; opacity: 0.7; margin-bottom: 22px; line-height: 1.6; }
  .modal-actions { display: flex; gap: 12px; justify-content: center; }
  .btn-confirm {
    background: #4CAF50; color: #000; border: none; border-radius: 30px;
    padding: 11px 26px; font-size: 0.95rem; font-weight: 700; cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .btn-confirm:hover { background: #6fcf6f; }
  .btn-cancel {
    background: rgba(255,255,255,0.08); color: #C5C6C7;
    border: 1px solid rgba(255,255,255,0.15); border-radius: 30px;
    padding: 11px 26px; font-size: 0.95rem; cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .btn-cancel:hover { background: rgba(255,255,255,0.15); }

  /* ── Undo confirm modal variant ── */
  .btn-undo-confirm {
    background: #e53935; color: #fff; border: none; border-radius: 30px;
    padding: 11px 26px; font-size: 0.95rem; font-weight: 700; cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .btn-undo-confirm:hover { background: #ff5252; }

  #toast {
    position: fixed; bottom: 100px; left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #1F2833; border: 1px solid #45A29E; border-radius: 30px;
    padding: 9px 22px; font-size: 0.88rem; color: #66FCF1;
    opacity: 0; transition: opacity 0.3s, transform 0.3s;
    pointer-events: none; z-index: 300; white-space: nowrap;
  }
  #toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

  #sync-status {
    position: fixed; top: 16px; right: 20px; font-size: 0.75rem;
    color: rgba(255,255,255,0.3); z-index: 100; transition: color 0.3s;
  }
  #sync-status.syncing { color: #66FCF1; }
  #sync-status.error   { color: #ff6b6b; }

  /* Phones: one kid under another, and the page scrolls */
  @media (max-width: 900px) {
    #chores-root { overflow-y: auto; bottom: 48px; padding-bottom: 24px; }
    #kids-row { display: flex; flex-direction: column; flex: none; }
    .kid-card { flex: none; }
    .page-tab { padding: 8px 16px; font-size: 0.85rem; white-space: nowrap; }
    #chores-header h1 { font-size: 1.15rem; letter-spacing: 1px; }
    #toast { white-space: normal; width: max-content; max-width: 92vw; text-align: center; }
  }
</style>

<script src="{{ site.baseurl }}/assets/js/confetti.browser.js"></script>

<div id="chores-root">
  <div id="chores-loading"><div class="spinner"></div><p>🚀 Connecting to the Mothership…</p></div>
  <div id="chores-header"><h1>🚀 {{ site.bucks_name | escape }} Command Center 🚀</h1></div>
  <div id="page-tabs">
    <button class="page-tab active" data-tab="missions">🚀 Missions</button>
    <button class="page-tab" data-tab="rewards">🎁 Rewards</button>
  </div>
  <div id="kids-row"></div>
</div>

<!-- Shared by "done?", "redeem?" and "undo?" -->
<div id="modal-overlay">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-icon" id="modal-icon"></div>
    <h2 id="modal-title"></h2>
    <p id="modal-body"></p>
    <div class="modal-actions" id="modal-actions"></div>
  </div>
</div>
<div id="toast" role="status"></div>
<div id="sync-status"></div>

<script>
(function () {
  var $ = function (id) { return document.getElementById(id); }, esc = Dash.esc, BUCKS = Dash.config.bucksName;
  var data = { people: [], chores: [], rewards: [] };
  var tab = 'missions';
  var undos = {};     /* kid -> { id, label }: the last thing they did, so it can be undone */
  var busy = 0;       /* saves in progress; refreshing waits for them */

  /* ── Load ── */
  async function load() {
    if (busy) return;
    try {
      var d = await Dash.api('load', { parts: ['people', 'chores', 'rewards'] });
      if (busy) return;
      data = d;
      render();
      $('chores-loading').style.display = 'none';
      status('', '');
    } catch (e) {
      console.error(e);
      if (data.people.length) { status('error', '⚠ offline'); return; }
      $('chores-loading').innerHTML = '<p>⚠️ ' + esc(e.message) + '</p><button class="btn-confirm">Try again</button>';
      $('chores-loading').querySelector('button').onclick = function () { location.reload(); };
    }
  }

  /* ── Draw ── */
  function node(cls, html) { var el = document.createElement('div'); el.className = cls; el.innerHTML = html || ''; return el; }

  function render() {
    var row = $('kids-row'), kids = data.people.filter(function (p) { return p.role === 'kid'; });
    var page = $('chores-root'), scroll = page.scrollTop;
    row.textContent = '';
    if (!kids.length) { row.appendChild(node('empty-note', 'Add someone with the role Kid to the People tab.')); return; }
    kids.forEach(function (kid) {
      var card = node('kid-card', '<div class="card-header"><div><div class="kid-name">' + esc(kid.icon + ' ' + kid.name) + '</div>' +
        '<div class="bucks-total">' + kid.bucks + '</div><div class="bucks-label">' + esc(BUCKS) + '</div></div>' +
        '<button class="btn-undo' + (undos[kid.name] ? ' visible' : '') + '">↩ Undo</button></div><div class="card-body"></div>');
      card.dataset.kid = kid.name;
      card.querySelector('.btn-undo').onclick = function () { askUndo(kid); };
      (tab === 'missions' ? missions : rewards)(card.querySelector('.card-body'), kid);
      row.appendChild(card);
    });
    page.scrollTop = scroll;
  }

  var MISSION_GROUPS = [
    { key: 'morning', label: '☀️ Morning' },
    { key: 'after-school', label: '🎒 After-school' },
    { key: 'before-bed', label: '🌙 Before bed' },
    { key: 'other', label: 'Other / flexible' }
  ];

  function choreGroup(value) {
    var v = String(value || '').trim().toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ');
    if (/^(morning|am|before school)$/.test(v)) return 'morning';
    if (/^(after school|afternoon|after school chores|pm)$/.test(v)) return 'after-school';
    if (/^(before bed|bedtime|night|evening)$/.test(v)) return 'before-bed';
    if (/^(other|flexible|other \/ flexible)$/.test(v)) return 'other';
    return '';
  }
  function choreDetails(c, index) {
    var original = String(c.chore), prefix = original.match(/^\s*\[?([^\]:]+)\]?\s*[:–—]\s*(.+)$/),
        bracket = original.match(/^\s*\[([^\]]+)\]\s*(.+)$/);
    var match = prefix || bracket, group = match && choreGroup(match[1]);
    var orderedGroup = index >= 0 && index < 5 ? 'morning' : index >= 5 && index < 8 ? 'after-school' : index >= 8 && index < 11 ? 'before-bed' : 'other';
    return { group: choreGroup(c.timeOfDay) || group || choreGroup(c.frequency) || orderedGroup,
      label: group ? match[2] : original };
  }
  function repeatable(c) { return String(c.frequency).trim().toLowerCase() === 'anytime'; }
  function progress(chores) {
    var tracked = chores.filter(function (c) { return !repeatable(c); });
    return { done: tracked.filter(function (c) { return c.done; }).length, total: tracked.length };
  }
  function missions(box, kid) {
    var mine = data.chores.filter(function (c) { return c.who.toLowerCase() === kid.name.toLowerCase(); });
    var p = progress(mine), pct = p.total ? Math.round(100 * p.done / p.total) : 0;
    box.appendChild(node('mission-progress', '<div class="mission-progress-label"><span>' + p.done + ' of ' + p.total + ' completed</span><span>' + pct + '%</span></div>' +
      '<div class="mission-progress-track" role="progressbar" aria-label="Chores completed" aria-valuemin="0" aria-valuemax="' + Math.max(1, p.total) + '" aria-valuenow="' + p.done + '"><div class="mission-progress-fill" style="width:' + pct + '%"></div></div>' +
      (mine.some(repeatable) ? '<div class="empty-note">Anytime chores can be repeated and are not counted.</div>' : '')));
    if (p.total && p.done === p.total) box.appendChild(node('empty-note', 'All scheduled missions complete! 🎉'));
    if (!mine.length) box.appendChild(node('empty-note', 'No chores yet.'));
    MISSION_GROUPS.forEach(function (g) {
      var items = mine.filter(function (c, index) { return choreDetails(c, index).group === g.key; });
      if (!items.length && g.key === 'other') return;
      var gp = progress(items), section = node('mission-group', '<h2 class="mission-group-title">' + g.label +
        '<span>' + gp.done + '/' + gp.total + '</span></h2>');
      if (!items.length) section.appendChild(node('empty-note', 'No chores assigned.'));
      items.forEach(function (c) {
        var label = choreDetails(c).label, frequency = choreGroup(c.frequency) ? 'Daily' : c.frequency;
        var el = node('chore-item' + (c.done ? ' done' : ''), '<div class="chore-check"' + (c.done ? ' aria-label="Completed"' : '') + '>' + (c.done ? '✓' : '') + '</div><div class="chore-info"><div class="chore-name">' + esc(label) + '</div>' +
          '<div class="chore-freq">' + esc(frequency) + (c.done ? ' · Completed' : '') + '</div></div><div class="chore-value">+' + c.bucks + ' <span class="chore-star" aria-hidden="true">★</span></div>');
        if (!c.done) el.onclick = function () {
          ask('⭐', 'Complete Mission?', kid.name + ' finished “' + label + '” for +' + c.bucks + ' ' + BUCKS + '?', 'Yes! +' + c.bucks + ' ⭐', 'btn-confirm', function () {
            c.done = !repeatable(c);
            save(kid, c.bucks, 'completeChore', { chore: c.chore }, label, function () { c.done = false; });
            confettiFor(kid.name, false);
          });
        };
        section.appendChild(el);
      });
      box.appendChild(section);
    });
  }

  function rewards(box, kid) {
    if (!data.rewards.length) box.appendChild(node('empty-note', 'No rewards yet.'));
    data.rewards.forEach(function (r) {
      var can = kid.bucks >= r.cost;
      var el = node('reward-item ' + (can ? 'can-afford' : 'locked'), '<div class="reward-icon">' + esc(r.icon) + '</div><div class="reward-info"><div class="reward-name">' +
        esc(r.reward) + '</div><div class="reward-desc">' + esc(r.description) + '</div></div><div class="reward-cost">' + r.cost + ' ⭐</div>');
      if (can) el.onclick = function () {
        ask(r.icon, 'Redeem Reward?', '“' + r.reward + '” costs ' + r.cost + ' ⭐. ' + kid.name + ' has ' + kid.bucks + '.', 'Redeem!', 'btn-confirm', function () {
          save(kid, -r.cost, 'redeemReward', { reward: r.reward }, r.reward);
          confettiFor(kid.name, true);
        });
      };
      box.appendChild(el);
    });
  }

  /* ── Save: change the screen right away, put it back if the Sheet says no ── */
  async function save(kid, delta, action, args, label, putBack) {
    kid.bucks += delta;
    render(); pulse(kid.name);
    toast((delta > 0 ? '+' + delta + ' for ' + kid.name + '! 🚀' : label + ' redeemed by ' + kid.name + '! 🎉'));
    busy++; status('syncing', '↑ saving…');
    try {
      var r = await Dash.api(action, Object.assign({ who: kid.name }, args));
      undos[kid.name] = { id: r.id, label: label };
      if (busy === 1) kid.bucks = r.bucks;
      if (busy === 1) status('', '');
    } catch (e) {
      console.error(e);
      kid.bucks -= delta;
      if (putBack) putBack();
      status('error', '⚠ not saved'); toast('That didn’t save: ' + e.message);
    }
    busy--; render();
  }

  function askUndo(kid) {
    var u = undos[kid.name];
    ask('↩', 'Undo Last Action?', 'Undo “' + u.label + '” for ' + kid.name + '?', 'Yes, undo', 'btn-undo-confirm', async function () {
      delete undos[kid.name];
      busy++; status('syncing', '↑ saving…');
      try { await Dash.api('undo', { id: u.id }); toast('↩ Undone for ' + kid.name); }
      catch (e) { undos[kid.name] = u; toast('Couldn’t undo: ' + e.message); }
      busy--; load();
    });
  }

  /* ── Bits and pieces ── */
  function ask(icon, title, body, yes, cls, action) {
    $('modal-icon').textContent = icon; $('modal-title').textContent = title; $('modal-body').textContent = body;
    var box = $('modal-actions'); box.textContent = '';
    [[yes, cls, action], ['Cancel', 'btn-cancel']].forEach(function (b) {
      var btn = document.createElement('button');
      btn.className = b[1]; btn.textContent = b[0];
      btn.onclick = function () { $('modal-overlay').classList.remove('open'); if (b[2]) b[2](); };
      box.appendChild(btn);
    });
    $('modal-overlay').classList.add('open');
  }
  function cardFor(name) { return Array.from(document.querySelectorAll('.kid-card')).find(function (c) { return c.dataset.kid === name; }); }
  function pulse(name) {
    var el = cardFor(name).querySelector('.bucks-total');
    el.animate([{ transform: 'scale(1.25)', color: '#FFD700' }, { transform: 'scale(1)', color: '#66FCF1' }], 450);
  }
  function confettiFor(name, big) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var r = cardFor(name).getBoundingClientRect(), x = (r.left + r.width / 2) / innerWidth;
    var colors = ['#66FCF1', '#45A29E', '#FFD700', '#fff'];
    if (big) { confetti({ particleCount: 120, spread: 70, origin: { x: x, y: 0.45 }, colors: colors }); return; }
    var end = Date.now() + 1500;
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 45, origin: { x: x - 0.04, y: 0.3 }, colors: colors });
      confetti({ particleCount: 5, angle: 120, spread: 45, origin: { x: x + 0.04, y: 0.3 }, colors: colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }
  var toastTimer;
  function toast(msg) {
    $('toast').textContent = msg; $('toast').classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { $('toast').classList.remove('show'); }, 3500);
  }
  function status(cls, msg) { $('sync-status').className = cls; $('sync-status').textContent = msg; }

  document.querySelectorAll('.page-tab').forEach(function (b) {
    b.onclick = function () {
      tab = b.dataset.tab;
      document.querySelectorAll('.page-tab').forEach(function (x) { x.classList.toggle('active', x === b); });
      render();
    };
  });

  load();
  setInterval(load, 5 * 60 * 1000);
})();
</script>
