/* Shared by every page: talks to the Google Sheet backend, or to the demo data
 * in demo-backend.js while backend_url in _config.yml is empty. */
(function () {
  var C = window.DASH_CONFIG;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  /* All sites on one github.io account share storage, so keep keys per site. */
  var K = 'dash:' + C.base + ':';
  var demo = !C.backend;

  function esc(s) {
    return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function PinError(message) { this.message = message; this.pin = true; }
  PinError.prototype = Object.create(Error.prototype);

  async function send(action, data, pin) {
    var res, body = Object.assign({}, data, { action: action, pin: pin || '' });
    if(action==='load' && (body.parts||[]).indexOf('workouts')>=0) body.parts=Array.from(new Set(body.parts.concat('training')));
    if (demo) res = await window.DashDemo(body, K);
    else {
      /* A plain-text body avoids a CORS preflight, which Apps Script can't answer. */
      var r = await fetch(C.backend, { method: 'POST', body: JSON.stringify(body) });
      try { res = await r.json(); }
      catch (e) { throw new Error('The backend didn’t answer with data. Check backend_url, and that the web app’s access is set to Anyone.'); }
    }
    if (res.hiddenPages) { heard = Date.now(); applyPages(res.hiddenPages); }
    if (res.error) throw res.code === 'pin' ? new PinError(res.error) : new Error(res.error);
    if(action==='load' && res.workouts) {
      var all=mergeTraining(res.training);
      res.workouts=combineWorkouts(res.workouts,all);
    }
    return res;
  }

  /* ── Pages turned off on the Settings page ──
   * The list comes with every answer from the Sheet. It's saved on the device so the menu
   * is right from the start next time. The demo forgets it when the tab closes. */
  var shelf = demo ? 'sessionStorage' : 'localStorage', heard = 0, hidden = [];
  try { hidden = JSON.parse(window[shelf].getItem(K + 'hidden')) || []; } catch (e) {}
  function isHidden(page) { return hidden.indexOf(page) >= 0; }
  function applyPages(list) {
    hidden = list;
    try { window[shelf].setItem(K + 'hidden', JSON.stringify(list)); } catch (e) {}
    if (isHidden(C.page)) { location.replace(C.base + '/'); return; }
    document.querySelectorAll('[data-page]').forEach(function (el) { el.hidden = isHidden(el.dataset.page); });
  }
  if (isHidden(C.page)) applyPages(hidden);
  document.addEventListener('DOMContentLoaded', function () { applyPages(hidden); });
  /* Pages such as Map never ask the Sheet for anything, so check for changes here too. */
  function check() { if (Date.now() - heard > 240000) api('load', { parts: [] }, { quiet: true }).catch(function () {}); }
  setTimeout(check, 3000);
  setInterval(check, 300000);

  /* Shows a PIN box until one works. Resolves with the PIN. */
  var asking = null;
  function askPin(message) {
    if (asking) return asking;
    asking = new Promise(function (resolve) {
      var el = document.createElement('div');
      el.id = 'dash-pin';
      el.innerHTML = '<form autocomplete="off"><div class="i">🔑</div><h2>Family PIN</h2><p></p>' +
        '<input type="password" inputmode="numeric" aria-label="Family PIN" autocomplete="off"><button type="submit">Open</button></form>';
      document.body.appendChild(el);
      var p = el.querySelector('p'), input = el.querySelector('input'), btn = el.querySelector('button');
      p.textContent = message || 'Enter it once on this device.';
      input.focus();
      el.querySelector('form').addEventListener('submit', async function (e) {
        e.preventDefault();
        var pin = input.value.trim();
        if (!pin || btn.disabled) return;
        btn.disabled = true; p.textContent = 'Checking…';
        try {
          await send('load', { parts: [] }, pin);
          store.set(K + 'pin', pin);
          el.remove(); asking = null; resolve(pin);
        } catch (err) { p.textContent = err.message; input.value = ''; input.focus(); }
        btn.disabled = false;
      });
    });
    return asking;
  }

  /* opts.pin: use this PIN and don't ask. opts.quiet: fail instead of asking. */
  async function api(action, data, opts) {
    opts = opts || {};
    if (demo || opts.pin) return send(action, data, opts.pin);
    var pin = store.get(K + 'pin');
    if (!pin) {
      if (opts.quiet) throw new PinError('No PIN saved on this device yet.');
      pin = await askPin();
    }
    try { return await send(action, data, pin); }
    catch (e) {
      if (!e.pin) throw e;
      store.del(K + 'pin');
      if (opts.quiet) throw e;
      return send(action, data, await askPin(e.message));
    }
  }

  /* Training history: keep prior on-device records, reconcile shared records by stable ID,
     and count each completed activity once without counting old guided workouts twice. */
  var trainingKey = K + 'training-v1';
  function trainingStore() {
    var all = {};
    try { all = JSON.parse(store.get(trainingKey) || '{}') || {}; } catch(e) {}
    Object.keys(all).forEach(function(who) {
      var rec = all[who], seen = {};
      ['sessions','assess','skills'].forEach(function(kind) {
        if (!Array.isArray(rec[kind])) rec[kind] = [];
        rec[kind].forEach(function(row) {
          if (row.id) return;
          var key = JSON.stringify([who,kind,row.date,row.title||'',row.rows||row.values||{}]);
          var hash = 2166136261;
          for(var i=0;i<key.length;i++){hash ^= key.charCodeAt(i);hash=Math.imul(hash,16777619);}
          var base = 'old-'+(hash>>>0).toString(36);
          seen[base]=(seen[base]||0)+1;
          row.id=base+'-'+seen[base]; row.legacy=true; row.pending=true;
        });
      });
    });
    store.set(trainingKey,JSON.stringify(all));
    return all;
  }
  function trainingRecords(all) {
    var rows=[];
    Object.keys(all).forEach(function(who){
      ['sessions','assess','skills'].forEach(function(kind){
        (all[who][kind]||[]).forEach(function(row){
          if(kind==='sessions' ? row.status==='saved' && row.rows && row.rows.length : row.values && Object.keys(row.values).length)
            rows.push(Object.assign({},row,{who:who,kind:kind}));
        });
      });
    });
    return rows;
  }
  function mergeTraining(remote) {
    var all=trainingStore();
    (remote||[]).forEach(function(row){
      var rec=all[row.who]||(all[row.who]={sessions:[],assess:[],skills:[]});
      var items=rec[row.kind], i=items.findIndex(function(x){return x.id===row.id;});
      var copy=Object.assign({},row,{pending:false}); delete copy.who; delete copy.kind;
      if(i<0)items.push(copy);else if(!items[i].pending)items[i]=copy;
    });
    store.set(trainingKey,JSON.stringify(all)); return all;
  }
  function combineWorkouts(workouts,all) {
    var out=(workouts||[]).slice(), used={};
    trainingRecords(all).forEach(function(row){
      if(row.legacy && row.kind==='sessions'){
        var matched=out.find(function(w,i){return !used[i] && !w.training && String(w.who).toLowerCase()===row.who.toLowerCase() && w.date===row.date && w.activity===row.title;});
        if(matched){used[out.indexOf(matched)]=true;return;}
      }
      out.push({id:'training:'+row.id,who:row.who,date:row.date,activity:row.kind==='sessions'?row.title:row.kind==='assess'?'Fitness test':'Sports skills',minutes:row.minutes||0,training:true});
    });
    return out;
  }
  async function syncTraining() {
    var all=trainingStore(), pending=trainingRecords(all).filter(function(r){return r.pending;});
    if(!pending.length)return true;
    var result=await api('saveTraining',{records:pending});
    var confirmed=new Set(result.ids||[]), latest=trainingStore();
    Object.keys(latest).forEach(function(who){['sessions','assess','skills'].forEach(function(kind){
      latest[who][kind].forEach(function(row){if(confirmed.has(row.id))row.pending=false;});
    });});
    store.set(trainingKey,JSON.stringify(latest));
    return confirmed.size===pending.length;
  }

  /* Dates as 2026-01-31 in this device's time zone */
  function isoDay(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function localDay(iso) { return new Date(iso + 'T00:00:00'); }
  function monday(d) {
    d = new Date(d || Date.now()); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    return d;
  }

  window.Dash = { api: api, esc: esc, demo: demo, config: C, key: K, store: store, isoDay: isoDay, localDay: localDay, monday: monday, isHidden: isHidden, trainingStore:trainingStore, syncTraining:syncTraining, combineWorkouts:combineWorkouts };
})();

