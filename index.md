---
layout: default
title: Home
---

<style>
    #photo-bg-1, #photo-bg-2 {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        transition: opacity 2s ease-in-out; z-index: 1; background-color: #000;
        display: flex; align-items: center; justify-content: center;
        overflow: hidden;
    }
    #photo-bg-2 { opacity: 0; }

    /* The actual image inside each bg layer */
    .bg-img {
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        object-fit: cover;       /* default: fill screen, crop if needed */
        object-position: center;
        transition: none;
    }
    /* Portrait photos: contain so nothing is cropped */
    .bg-img.portrait {
        object-fit: contain;
        background-color: #000;  /* letterbox bars */
    }

    .overlay-vignette {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: radial-gradient(circle, transparent 20%, rgba(0,0,0,0.75) 100%);
        z-index: 3; pointer-events: none;
    }

    /* ── NATURE CAPTION ── */
    #nature-caption {
        position: fixed; top: 28px; right: 28px;
        z-index: 20; text-align: right;
        opacity: 0; transition: opacity 0.8s ease; pointer-events: none;
    }
    #nature-caption.visible { opacity: 1; pointer-events: auto; }
    .caption-location {
        font-size: 1.5rem; font-weight: 700; color: #fff;
        text-transform: uppercase; letter-spacing: 3px;
        text-shadow: 0 2px 12px rgba(0,0,0,0.7); line-height: 1.2;
    }
    .caption-desc {
        font-size: 1rem; color: rgba(255,255,255,0.75);
        text-shadow: 0 2px 8px rgba(0,0,0,0.7);
        margin-top: 4px; max-width: 320px; margin-left: auto;
    }
    .caption-credit {
        font-size: 0.8rem; color: rgba(255,255,255,0.45);
        margin-top: 6px; text-shadow: 0 1px 6px rgba(0,0,0,0.6);
    }
    .caption-credit a { color: rgba(255,255,255,0.55); text-decoration: underline; }

    /* ── CREST INDICATOR — dots below crest showing position ── */
    #crest-indicator {
        position: fixed; bottom: 160px; left: 50%;
        transform: translateX(-50%);
        z-index: 20; display: none;
        gap: 8px; align-items: center;
    }
    #crest-indicator.visible { display: flex; }
    .crest-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: rgba(255,255,255,0.3);
        transition: background 0.3s;
    }
    .crest-dot.active { background: rgba(255,255,255,0.9); }

    /* ── CLOCK / WEATHER ── */
    .bottom-ui {
        position: fixed; bottom: 28px; left: 0; width: 100%;
        display: flex; justify-content: space-between; align-items: flex-end;
        padding: 0 70px; z-index: 10;
    }
    .weather-box {
        width: 380px; background: rgba(0,0,0,0.4); backdrop-filter: blur(15px);
        padding: 20px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);
    }
    .weather-box { display: none; margin-bottom: 84px; color: #fff; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; }
    .weather-box.ready { display: block; }
    .wx-now { display: flex; align-items: center; gap: 14px; }
    .wx-now .i { font-size: 3rem; line-height: 1; }
    .wx-now .t { font-size: 2.8rem; font-weight: 800; line-height: 1; }
    .wx-now .l { flex: 1; min-width: 0; text-align: right; font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; }
    .wx-now .l small { display: block; font-weight: 400; opacity: 0.7; letter-spacing: 0; text-transform: none; font-size: 0.9rem; }
    .wx-days { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin-top: 14px; text-align: center; font-size: 0.85rem; }
    .wx-days .i { font-size: 1.5rem; display: block; margin: 2px 0; }
    .wx-days .d { opacity: 0.7; text-transform: uppercase; font-size: 0.72rem; font-weight: 700; }
    .wx-days .lo { opacity: 0.6; }
    .clock-box {
        text-align: right; text-shadow: 0 4px 20px rgba(0,0,0,0.5);
        margin-bottom: 84px;   /* keep the clock clear of the nav bar on the TV */
    }
    #time-display {
        font-size: 10rem; font-weight: 900; line-height: 0.8;
        margin: 0; letter-spacing: -6px; color: #fff;
    }
    #date-display {
        font-size: 2.4rem; font-weight: 300; text-transform: uppercase;
        letter-spacing: 6px; opacity: 0.8; color: #fff;
    }


    /* ── WORKOUT STATUS — box in the top right, styled like the weather card ── */
    #wk-box {
        display: none; position: fixed; top: 28px; right: 28px; z-index: 20;
        width: 300px; padding: 16px 18px;
        background: rgba(0,0,0,0.4); backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);
        text-decoration: none; color: #fff; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
        -webkit-tap-highlight-color: transparent;
    }
    #wk-box.ready { display: block; }
    .wkb-title {
        font-size: 0.85rem; font-weight: 700; text-transform: uppercase;
        letter-spacing: 2px; opacity: 0.75; margin-bottom: 10px;
    }
    #wk-mini { display: flex; flex-direction: column; gap: 8px; }
    .wkm-chip { display: flex; align-items: center; gap: 10px; }
    .wkm-icon { font-size: 24px; line-height: 30px; width: 30px; text-align: center; flex-shrink: 0; }
    .wkm-name { flex: 1; font-size: 1rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
    .wkm-bar { display: flex; gap: 3px; align-items: center; }
    .wkm-seg { width: 18px; height: 8px; border-radius: 3px; background: rgba(255,255,255,0.15); }
    .wkm-seg.on { background: var(--light); }
    .wkm-extra { color: var(--light); font-size: 0.8rem; font-weight: 800; margin-left: 2px; }
    .wkm-dot {
        width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0;
        background: var(--light); box-shadow: 0 0 8px var(--light);
    }
    .wkm-green  { --light: #3ddc84; }
    .wkm-yellow { --light: #ffcc33; }
    .wkm-red    { --light: #ff5c5c; }
    /* With the workout box in the top right, the Daily Nature caption moves to the top left */
    body.has-wk #nature-caption { right: auto; left: 84px; top: 22px; text-align: left; max-width: 40vw; }
    body.has-wk .caption-desc { margin-left: 0; }

    /* ── BG SELECTOR — intentionally smaller/subtler than the main nav ── */
    .bg-selector {
        position: fixed; bottom: 112px; left: 50%;
        transform: translateX(-50%);
        z-index: 1001; display: flex; gap: 4px;
        background: rgba(0,0,0,0.45); backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        padding: 4px 8px; border-radius: 40px;
        border: 1px solid rgba(255,255,255,0.08);
        opacity: 0.2; transition: opacity 0.4s;
    }
    .bg-selector:hover, .bg-selector:focus-within { opacity: 1; }
    .btn-mode {
        background: transparent; color: rgba(255,255,255,0.55);
        border: none; padding: 4px 14px; border-radius: 40px;
        cursor: pointer; font-size: 0.85rem; font-weight: 600;
        text-transform: uppercase; letter-spacing: 1px;
        transition: color 0.3s, background 0.3s; white-space: nowrap;
        -webkit-tap-highlight-color: transparent; touch-action: manipulation;
    }
    .btn-mode:hover { color: rgba(255,255,255,0.85); }
    .btn-mode.active { background: rgba(255,255,255,0.12); color: rgba(255,255,255,0.9); }

    /* ── PHOTO NAV ARROWS ── */
    .photo-nav-arrow {
        position: fixed; top: 50%; transform: translateY(-50%);
        z-index: 100;
        background: rgba(255,255,255,0.08); backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.18);
        color: white; width: 64px; height: 64px; border-radius: 50%;
        cursor: pointer; font-size: 1.5rem;
        display: flex; align-items: center; justify-content: center;
        opacity: 0; transition: opacity 0.4s, background 0.3s;
        -webkit-tap-highlight-color: transparent; touch-action: manipulation;
    }
    body:hover .photo-nav-arrow { opacity: 1; }
    .photo-nav-arrow:hover { background: rgba(255,255,255,0.28); opacity: 1; }
    @media (hover: none) {
        .photo-nav-arrow { opacity: 0.5; }
        .bg-selector { opacity: 1; }
    }
    #arrow-prev { left: 24px; }
    #arrow-next { right: 24px; }

    /* ── Today's calendar: matches the weather and workout widgets ── */
    #today-box {
        position: fixed; top: 28px; left: 28px; z-index: 21; width: 300px;
        background: rgba(0,0,0,0.4); backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px); padding: 16px 18px;
        border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);
        color: #fff; text-decoration: none; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
        -webkit-tap-highlight-color: transparent;
    }
    #today-box:hover { background: rgba(0,0,0,0.55); }
    #today-box:focus-within { outline: 2px solid #66FCF1; outline-offset: 3px; }
    .today-title {
        font-size: 0.85rem; font-weight: 700; text-transform: uppercase;
        letter-spacing: 2px; opacity: 0.75; margin-bottom: 10px;
    }
    #today-events { display: flex; flex-direction: column; gap: 8px; }
    .today-event { display: grid; grid-template-columns: 8px minmax(0,1fr); gap: 8px; align-items: start; }
    .today-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 7px; background: var(--event-color); }
    .today-name { font-size: 0.92rem; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .today-time { font-size: 0.77rem; color: rgba(255,255,255,0.75); }
    .today-message { color: rgba(255,255,255,0.76); font-size: 0.84rem; }
    .today-more { color: rgba(255,255,255,0.7); font-size: 0.75rem; font-weight: 600; }

    /* ── LAPTOPS: keep the album buttons clear of the weather and the date ── */
    @media (min-width: 901px) and (max-width: 1700px) {
        .bottom-ui { padding: 0 28px; }
        .weather-box { width: 320px; padding: 14px 16px; }
        .wx-now .t { font-size: 2.2rem; }
        #time-display { font-size: 7rem; letter-spacing: -4px; }
        #date-display { font-size: 1.4rem; letter-spacing: 3px; }
    }

    /* ── PHONES — keep weather, album buttons and clock from overlapping ── */
    /* Portrait phones: stack clock above weather, album buttons just above the nav */
    @media (max-width: 900px) and (min-height: 501px) {
        .bottom-ui {
            bottom: 118px; padding: 0 12px;
            flex-direction: column-reverse; align-items: stretch; gap: 10px;
        }
        .weather-box { width: 100%; margin-bottom: 0; padding: 10px 12px; border-radius: 16px; }
        .clock-box { text-align: center; margin-bottom: 0; }
        #time-display { font-size: 5rem; letter-spacing: -3px; }
        #date-display { font-size: 1.1rem; letter-spacing: 3px; margin-top: 6px; }
        .bg-selector {
            bottom: 72px; left: 0; right: 0; margin: 0 auto;
            width: fit-content; max-width: calc(100% - 16px); transform: none;
            overflow-x: auto; scrollbar-width: none;
        }
        .bg-selector::-webkit-scrollbar { display: none; }
        .btn-mode { font-size: 0.62rem; padding: 7px 7px; letter-spacing: 0.2px; flex-shrink: 0; }
        .photo-nav-arrow { top: 32%; width: 44px; height: 44px; font-size: 1.1rem; }
        #arrow-prev { left: 10px; }
        #arrow-next { right: 10px; }
        #crest-indicator { bottom: auto; top: 76px; }
        #nature-caption { top: 76px; right: 16px; left: 16px; }
        .caption-location { font-size: 1.1rem; }
        .caption-desc { font-size: 0.85rem; }
    }
    @media (max-width: 900px), (max-height: 500px) {
        /* compact: icons only, two columns */
        #wk-box { top: 14px; right: 12px; width: auto; padding: 8px 10px; border-radius: 14px; }
        .wkb-title { font-size: 0.62rem; letter-spacing: 1.5px; margin-bottom: 6px; }
        #wk-mini { display: grid; grid-template-columns: auto auto; gap: 6px 12px; }
        .wkm-name { display: none; }
        .wkm-chip { gap: 5px; }
        .wkm-icon { font-size: 18px; line-height: 22px; width: 22px; }
        .wkm-bar { gap: 2px; }
        .wkm-seg { width: 9px; height: 7px; }
        .wkm-extra { font-size: 0.7rem; }
        .wkm-dot { width: 8px; height: 8px; }
        body.has-wk #nature-caption { left: 70px; top: 16px; max-width: calc(100% - 270px); }
    }
    /* Landscape phones: weather left, clock right, album buttons along the top */
    @media (max-height: 500px) {
        .bottom-ui { bottom: 54px; padding: 0 64px; gap: 16px; }
        #time-display, #date-display { white-space: nowrap; }
        /* shrink the whole card so it fits a short landscape screen */
        .weather-box { width: 380px; margin-bottom: 0; padding: 6px 10px; border-radius: 14px; zoom: 0.62; }
        .clock-box { margin-bottom: 0; }
        #time-display { font-size: 5rem; letter-spacing: -3px; }
        #date-display { font-size: 1rem; letter-spacing: 3px; margin-top: 6px; }
        .bg-selector { top: 12px; bottom: auto; }
        body.has-wk .bg-selector { left: 76px; transform: none; }
        body.has-wk .btn-mode { font-size: 0.6rem; padding: 6px 7px; letter-spacing: 0.3px; }
        #wk-box { top: 8px; }
        #wk-mini { grid-template-columns: repeat(4, auto); }
        body.has-wk #nature-caption { left: 16px; top: 60px; max-width: 40vw; }
        .btn-mode { font-size: 0.7rem; padding: 6px 10px; }
        .photo-nav-arrow { top: 38%; width: 44px; height: 44px; font-size: 1.1rem; }
        #arrow-prev { left: 10px; }
        #arrow-next { right: 10px; }
        #crest-indicator { bottom: auto; top: 54px; }
        #nature-caption { top: 56px; right: 16px; }
        .caption-location { font-size: 1rem; }
        .caption-desc { font-size: 0.8rem; max-width: 240px; }
    }
    /* Keep the two top widgets apart, including on small landscape displays. */
    body.has-events #nature-caption { top: 28px; left: 50%; right: auto; transform: translateX(-50%); text-align: center; max-width: calc(100vw - 690px); }
    body.has-events .caption-desc { margin-left: auto; margin-right: auto; }
    @media (max-width: 900px), (max-height: 500px) {
        #today-box { top: 14px; left: 12px; width: min(260px, 44vw); padding: 8px 10px; border-radius: 14px; }
        .today-title { font-size: 0.62rem; letter-spacing: 1.1px; margin-bottom: 6px; }
        #today-events { gap: 5px; }
        .today-name { font-size: 0.76rem; }
        .today-time, .today-message, .today-more { font-size: 0.65rem; }
        .today-dot { width: 6px; height: 6px; margin-top: 5px; }
        .today-event { grid-template-columns: 6px minmax(0,1fr); gap: 6px; }
        body.has-events #nature-caption { display: none; }
    }
    @media (max-height: 500px) {
        #today-box { top: 8px; width: min(220px, 34vw); }
        body.has-events .bg-selector { top: auto; bottom: 55px; left: 50%; transform: translateX(-50%); }
    }
</style>

<div id="photo-bg-1"></div>
<div id="photo-bg-2"></div>
<div class="overlay-vignette"></div>

<div id="nature-caption">
    <div class="caption-location" id="caption-location"></div>
    <div class="caption-desc"     id="caption-desc"></div>
    <div class="caption-credit"   id="caption-credit"></div>
</div>

<!-- Crest position indicator dots -->
<div id="crest-indicator"></div>

<button id="arrow-prev" class="photo-nav-arrow" onclick="handlePrev()" aria-label="Previous">&#10094;</button>
<button id="arrow-next" class="photo-nav-arrow" onclick="handleNext()" aria-label="Next">&#10095;</button>

<div id="today-box" data-page="calendar"><a href="{{ site.baseurl }}/calendar" aria-label="Open today's calendar" style="color:inherit;text-decoration:none;display:block"><div class="today-title">📅 Today's Events</div><div id="today-events" aria-live="polite"><div class="today-message">Loading calendar…</div></div></a></div>

<div id="wk-box" data-page="workouts"><a href="{{ site.baseurl }}/workouts" aria-label="This week's workouts" style="color:inherit;text-decoration:none;display:block"><div class="wkb-title">💪 Workout Status</div><div id="wk-mini"></div></a></div>

<div class="bottom-ui">
    <div class="weather-box" id="weather"></div>
    <div class="clock-box">
        <div id="time-display">00:00</div>
        <div id="date-display">LOADING</div>
    </div>
</div>

<div class="bg-selector">
    {% for mode in site.bg_modes %}
        {% if mode == 'family' %}
        <button class="btn-mode" id="btn-family" onclick="setMode('family')">Family Photos</button>
        {% endif %}
        {% if mode == 'bonus' %}
        <button class="btn-mode" id="btn-bonus"  onclick="setMode('bonus')">Bonus Photos</button>
        {% endif %}
        {% if mode == 'nature' %}
        <button class="btn-mode" id="btn-nature" onclick="setMode('nature')">Daily Nature</button>
        {% endif %}
        {% if mode == 'crest' %}
        <button class="btn-mode" id="btn-crest"  onclick="setMode('crest')">Family Crest</button>
        {% endif %}
    {% endfor %}
</div>

<script>
    /* Photos in assets/photos, listed when the site is built */
    {% assign photos = site.static_files | where_exp: "f", "f.path contains '/assets/photos/'" %}
    var LOCAL = { family: [], bonus: [], nature: [] };
    {% for f in photos %}(LOCAL[{{ f.path | split: "/" | slice: 3 | first | jsonify }}] || []).push({{ f.path | jsonify }});
    {% endfor %}
    var CAPTIONS  = {{ site.data.photos | jsonify }} || [];
    var CLOUD     = {{ site.cloudinary.cloud | default: "" | jsonify }};
    var TAGS      = { family: {{ site.cloudinary.family_tag | default: "family" | jsonify }}, bonus: {{ site.cloudinary.bonus_tag | default: "bonus" | jsonify }} };
    var BG_MODES  = {{ site.bg_modes | jsonify }};
    var BASE_URL  = Dash.config.base;
    var SECONDS   = {{ site.photo_seconds | default: 30 }};
    var WEATHER   = {{ site.weather | jsonify }};
    /* Every image in assets/img whose name starts with "crest" */
    var CREST_IMAGES = [
        {% assign crests = site.static_files | where_exp: "f", "f.path contains '/assets/img/crest'" %}{% for f in crests %}BASE_URL + {{ f.path | jsonify }}{% unless forloop.last %}, {% endunless %}{% endfor %}
    ];

    var photoUrls         = [];
    var activeBg          = 1;
    var currentIndex      = 0;
    var crestIndex        = 0;
    var slideshowInterval = null;
    var currentMode       = null;

    /* ── Clock ── */
    function updateClock() {
        var now = new Date();
        var h   = now.getHours() % 12 || 12;
        var m   = now.getMinutes().toString().padStart(2,'0');
        document.getElementById('time-display').textContent = h + ':' + m;
        document.getElementById('date-display').textContent =
            now.toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'});
    }
    updateClock();
    setInterval(updateClock, 1000);

    /* ── Cross-fade ── */
    function applyBackground(url) {
        var nextBg  = activeBg === 1 ? 2 : 1;
        var current = document.getElementById('photo-bg-' + activeBg);
        var next    = document.getElementById('photo-bg-' + nextBg);

        var img = new Image();
        img.onload = function() {
            /* Detect portrait photos (taller than wide) */
            var isPortrait = img.naturalHeight > img.naturalWidth * 1.1;

            /* Build or update the <img> inside the next layer */
            var existing = next.querySelector('.bg-img');
            if (!existing) {
                existing = document.createElement('img');
                existing.className = 'bg-img';
                existing.alt = '';
                next.appendChild(existing);
            }
            existing.src = url;
            existing.classList.toggle('portrait', isPortrait);

            next.style.opacity    = 1;
            current.style.opacity = 0;
            activeBg = nextBg;
        };
        img.onerror = function() { console.error('Failed to load: ' + url); };
        img.src = url;
    }

    /* ── Photos: Cloudinary if it's connected, otherwise the assets/photos folders ── */
    function shuffle(arr) {
        return arr.map(function(r){ return {r:r,s:Math.random()}; })
                  .sort(function(a,b){ return a.s-b.s; })
                  .map(function(o){ return o.r; });
    }

    function localPhotos(album) {
        return LOCAL[album].map(function(p){ return BASE_URL + encodeURI(p); });
    }

    async function cloudPhotos(album) {
        var resp = await fetch('https://res.cloudinary.com/'+CLOUD+'/image/list/'+encodeURIComponent(TAGS[album])+'.json?cb='+Date.now());
        if (!resp.ok) throw new Error('Cloudinary '+resp.status);
        return ((await resp.json()).resources||[]).map(function(r){
            return 'https://res.cloudinary.com/'+CLOUD+'/image/upload/q_auto,f_auto,w_2560,c_limit/'+r.public_id+'.'+r.format;
        });
    }

    async function loadPhotos(album) {
        var urls = [];
        if (CLOUD) {
            try { urls = await cloudPhotos(album); }
            catch(e) { console.warn('Cloudinary failed, using the photo folder instead:', e); }
        }
        if (!urls.length) urls = localPhotos(album);
        if (currentMode !== album || !urls.length) return;
        photoUrls    = shuffle(urls);
        currentIndex = 0;
        applyBackground(photoUrls[0]);
        startSlideshow();
    }

    function startSlideshow() {
        if (slideshowInterval) clearInterval(slideshowInterval);
        slideshowInterval = setInterval(function(){
            currentIndex = (currentIndex+1) % photoUrls.length;
            applyBackground(photoUrls[currentIndex]);
        }, SECONDS * 1000);
    }
    function resetSlideshow() {
        if (slideshowInterval) { clearInterval(slideshowInterval); startSlideshow(); }
    }

    /* ── Photo nav (family / bonus modes) ── */
    function nextPhoto() {
        if (!photoUrls.length) return;
        currentIndex = (currentIndex+1) % photoUrls.length;
        applyBackground(photoUrls[currentIndex]);
        resetSlideshow();
    }
    function prevPhoto() {
        if (!photoUrls.length) return;
        currentIndex = (currentIndex-1+photoUrls.length) % photoUrls.length;
        applyBackground(photoUrls[currentIndex]);
        resetSlideshow();
    }

    /* ── Crest cycling ── */
    function buildCrestDots() {
        var el = document.getElementById('crest-indicator');
        el.innerHTML = '';
        if (CREST_IMAGES.length <= 1) return; // no dots needed for single crest
        CREST_IMAGES.forEach(function(_, i) {
            var dot = document.createElement('div');
            dot.className = 'crest-dot' + (i === crestIndex ? ' active' : '');
            dot.id = 'crest-dot-' + i;
            el.appendChild(dot);
        });
    }

    function updateCrestDots() {
        CREST_IMAGES.forEach(function(_, i) {
            var dot = document.getElementById('crest-dot-' + i);
            if (dot) dot.className = 'crest-dot' + (i === crestIndex ? ' active' : '');
        });
    }

    function showCrest(index) {
        crestIndex = (index + CREST_IMAGES.length) % CREST_IMAGES.length;
        applyBackground(CREST_IMAGES[crestIndex]);
        updateCrestDots();
    }

    function nextCrest() { showCrest(crestIndex + 1); }
    function prevCrest() { showCrest(crestIndex - 1); }

    /* ── Unified arrow handlers — behaviour depends on current mode ── */
    function handleNext() {
        if (currentMode === 'crest')  nextCrest();
        else                           nextPhoto();
    }
    function handlePrev() {
        if (currentMode === 'crest')  prevCrest();
        else                           prevPhoto();
    }

    /* ── Daily Nature: one photo a day from assets/photos/nature ── */
    function showNature() {
        var files = LOCAL.nature;
        if (!files.length) return;
        var dayNumber = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
        var file = files[dayNumber % files.length];
        applyBackground(BASE_URL + encodeURI(file));
        var c = CAPTIONS.find(function(x){ return file === '/assets/photos/' + x.file; });
        if (!c) return;
        document.getElementById('caption-location').textContent = 'Daily Nature';
        document.getElementById('caption-desc').textContent     = c.title || '';
        document.getElementById('caption-credit').innerHTML = c.credit
            ? 'Photo: <a href="'+Dash.esc(c.url)+'" target="_blank" rel="noopener">'+Dash.esc(c.credit)+'</a>' : '';
        document.getElementById('nature-caption').classList.add('visible');
    }
    function hideCaption() {
        document.getElementById('nature-caption').classList.remove('visible');
    }

    /* ── Mode selector ── */
    function setMode(mode) {
        if (BG_MODES.indexOf(mode) === -1) mode = BG_MODES[0];
        currentMode = mode;
        Dash.store.set(Dash.key+'bg', mode);

        document.querySelectorAll('.btn-mode').forEach(function(b){ b.classList.remove('active'); });
        var btn = document.getElementById('btn-'+mode);
        if (btn) btn.classList.add('active');

        if (slideshowInterval) { clearInterval(slideshowInterval); slideshowInterval = null; }
        photoUrls = [];
        hideCaption();

        /* Arrows: visible for photo modes AND crest (when >1 crest) */
        var showArrows = (mode === 'family' || mode === 'bonus')
                      || (mode === 'crest' && CREST_IMAGES.length > 1);
        document.getElementById('arrow-prev').style.display = showArrows ? '' : 'none';
        document.getElementById('arrow-next').style.display = showArrows ? '' : 'none';

        /* Crest dots: only in crest mode */
        var indicator = document.getElementById('crest-indicator');
        if (mode === 'crest' && CREST_IMAGES.length > 1) {
            indicator.classList.add('visible');
        } else {
            indicator.classList.remove('visible');
        }

        if      (mode === 'family' || mode === 'bonus') { loadPhotos(mode); }
        else if (mode === 'nature') { showNature(); }
        else if (mode === 'crest')  {
            buildCrestDots();
            showCrest(crestIndex); // resume from last viewed crest
        }
    }

    var saved = Dash.store.get(Dash.key+'bg') || BG_MODES[0];
    setMode(saved);


    /* ── Weather from open-meteo.com: free, no key ── */
    (function () {
        if (!WEATHER || WEATHER.latitude === undefined) return;
        function icon(code) {
            return code === 0 ? '☀️' : code <= 2 ? '🌤️' : code === 3 ? '☁️' : code <= 48 ? '🌫️' : code <= 57 ? '🌦️'
                 : code <= 67 ? '🌧️' : code <= 77 ? '🌨️' : code <= 82 ? '🌧️' : code <= 86 ? '🌨️' : '⛈️';
        }
        function word(code) {
            return code === 0 ? 'Clear' : code <= 2 ? 'Partly cloudy' : code === 3 ? 'Cloudy' : code <= 48 ? 'Fog' : code <= 57 ? 'Drizzle'
                 : code <= 67 ? 'Rain' : code <= 77 ? 'Snow' : code <= 82 ? 'Showers' : code <= 86 ? 'Snow showers' : 'Thunderstorms';
        }
        async function load() {
            try {
                var r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + WEATHER.latitude + '&longitude=' + WEATHER.longitude +
                    '&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto' +
                    '&temperature_unit=' + (WEATHER.units === 'celsius' ? 'celsius' : 'fahrenheit'));
                if (!r.ok) throw new Error('HTTP ' + r.status);
                var d = await r.json(), deg = function (n) { return Math.round(n) + '°'; };
                var box = document.getElementById('weather');
                box.innerHTML = '<div class="wx-now"><span class="i">' + icon(d.current.weather_code) + '</span><span class="t">' + deg(d.current.temperature_2m) +
                    '</span><span class="l">' + Dash.esc(WEATHER.label) + '<small>' + word(d.current.weather_code) + '</small></span></div><div class="wx-days">' +
                    d.daily.time.map(function (t, i) {
                        return '<div><span class="d">' + (i ? Dash.localDay(t).toLocaleDateString('en-US', { weekday: 'short' }) : 'Today') + '</span><span class="i">' +
                            icon(d.daily.weather_code[i]) + '</span>' + deg(d.daily.temperature_2m_max[i]) + ' <span class="lo">' + deg(d.daily.temperature_2m_min[i]) + '</span></div>';
                    }).join('') + '</div>';
                box.classList.add('ready');
            } catch (e) { console.warn('Weather failed:', e); }
        }
        load();
        setInterval(load, 30 * 60 * 1000);
    })();

    /* ── Workout status: this week's progress per person ──
     * Green = goal reached or on pace, yellow = a little behind, red = well behind.
     * Stays hidden until the Family PIN has been entered on another page. */
    (function () {
        var GOAL = Dash.config.workoutGoal, esc = Dash.esc;

        function light(n) {
            if (n >= GOAL) return 'green';
            var day = (new Date().getDay() + 6) % 7;           /* Mon = 0 ... Sun = 6 */
            var expected = GOAL * (day + 1) / 7;               /* where you'd be on an even pace */
            if (n >= expected - 0.5) return 'green';
            if (n >= expected - 1.5) return 'yellow';
            return 'red';
        }

        async function load() {
            if (Dash.isHidden('workouts')) { document.body.classList.remove('has-wk'); return; }
            try {
                var d = await Dash.api('load', { parts: ['people', 'workouts'] }, { quiet: true });
                var from = Dash.isoDay(Dash.monday());
                var people = d.people.filter(function (p) { return p.workouts === 'goal'; });
                if (!people.length) return;
                document.getElementById('wk-mini').innerHTML = people.map(function (p) {
                    var n = d.workouts.filter(function (w) { return w.who === p.name && w.date >= from; }).length, segs = '';
                    for (var k = 1; k <= GOAL; k++) segs += '<span class="wkm-seg' + (n >= k ? ' on' : '') + '"></span>';
                    return '<span class="wkm-chip wkm-' + light(n) + '" title="' + esc(p.name) + ': ' + n + ' of ' + GOAL + ' this week">' +
                        '<span class="wkm-icon">' + esc(p.icon) + '</span><span class="wkm-name">' + esc(p.name) + '</span>' +
                        '<span class="wkm-bar">' + segs + '</span>' + (n > GOAL ? '<span class="wkm-extra">+' + (n - GOAL) + '</span>' : '') +
                        '<span class="wkm-dot"></span></span>';
                }).join('');
                document.getElementById('wk-box').classList.add('ready');
                document.body.classList.add('has-wk');
            } catch (e) { if (!e.pin) console.warn('Workout status failed:', e); }
        }
        load();
        setInterval(load, 5 * 60 * 1000);
    })();
    /* ── Today's events: uses the same PIN-protected calendar as the calendar page. ── */
    (function () {
        var box = document.getElementById('today-box'), list = document.getElementById('today-events');
        var esc = Dash.esc, events = [], loaded = false, missing = false, status = '', dayKey = '', busy = false;
        function dayRange(now) {
            var from = new Date(now); from.setHours(0,0,0,0);
            var to = new Date(from); to.setDate(to.getDate() + 1);
            return { from: from, to: to };
        }
        function todayEvents(values, range) {
            return (values || []).map(function (ev) {
                var date = function (v) { return ev.allDay ? Dash.localDay(v) : new Date(v); };
                return { title: ev.title || '(No title)', allDay: !!ev.allDay, start: date(ev.start), end: date(ev.end),
                    color: /^#[0-9a-fA-F]{6}$/.test(ev.color) ? ev.color : '#66FCF1' };
            }).filter(function (ev) {
                return ev.start < range.to && (ev.end > range.from || (ev.start >= range.from && ev.end.getTime() === ev.start.getTime()));
            }).sort(function (a,b) { return (Number(b.allDay) - Number(a.allDay)) || (a.start - b.start); });
        }
        function render() {
            var hidden = Dash.isHidden('calendar');
            box.hidden = hidden; document.body.classList.toggle('has-events', !hidden);
            if (hidden) return;
            if (!loaded) { list.innerHTML = '<div class="today-message">' + esc(status || 'Loading calendar…') + '</div>'; return; }
            var limit = matchMedia('(max-width: 900px), (max-height: 500px)').matches ? 2 : 4;
            var from = dayRange(new Date()).from;
            var time = function (d) { return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); };
            list.innerHTML = events.slice(0,limit).map(function (ev) {
                var when = ev.allDay ? 'All day' : ev.start < from ? 'Ongoing · until ' + time(ev.end) : time(ev.start);
                return '<div class="today-event"><span class="today-dot" style="--event-color:' + ev.color + '"></span><div><div class="today-name" title="' + esc(ev.title) + '">' + esc(ev.title) +
                    '</div><div class="today-time">' + esc(when) + '</div></div></div>';
            }).join('') + (!events.length ? '<div class="today-message">' + (missing ? 'No events from available calendars' : 'Nothing planned today') + '</div>' : '') +
                (events.length > limit ? '<div class="today-more">+' + (events.length - limit) + ' more · Open calendar</div>' : '') +
                ((missing || status) ? '<div class="today-more">' + esc(status || 'Some calendars unavailable') + '</div>' : '');
        }
        async function load() {
            if (busy) return;
            if (Dash.isHidden('calendar')) { render(); return; }
            var range = dayRange(new Date()), key = Dash.isoDay(range.from);
            if (key !== dayKey) { events = []; loaded = false; status = ''; dayKey = key; }
            busy = true; render();
            try {
                var d = await Dash.api('calendar', { from: range.from.toISOString(), to: range.to.toISOString() }, { quiet: true });
                events = todayEvents(d.events, range); missing = !!(d.skipped && d.skipped.length); loaded = true; status = '';
            } catch (e) {
                if (e.pin) { loaded = false; events = []; status = 'Open calendar to unlock'; }
                else { status = loaded ? 'Calendar offline · last updated earlier' : 'Calendar unavailable · tap to retry'; }
            } finally { busy = false; render(); }
        }
        load();
        setInterval(load, 5 * 60 * 1000);
        window.addEventListener('resize', render);
        document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
    })();
</script>
