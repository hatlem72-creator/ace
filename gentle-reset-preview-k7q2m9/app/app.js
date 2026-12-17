/* My Velvet Soul — A 21-day digital calm journal */
(function () {
  "use strict";

  var TOTAL = 21;
  var KEY_START = "calmReset.start";
  var KEY_NOTES = "calmReset.notes.";
  var KEY_DONE = "calmReset.done.";

  // Content for a day is only put into the
  // DOM when that day is unlocked and being viewed.
  var DAYS = {
    1: {
      title: "Arrive",
      img: "day01",
      alt: "A woman with a suitcase stands on a Lisbon street as a yellow tram passes.",
      reflection: "Take three slow breaths. Notice where you are right now without trying to change anything.",
      practice: "Sit quietly for 2 minutes. Write one word that describes how you feel."
    },
    2: {
      title: "Breath",
      img: "day02",
      alt: "A woman rests with her eyes closed, one hand on her chest, breathing calmly.",
      reflection: "Your breath is always available. It is the simplest way back to the present.",
      practice: "Breathe in for 4, hold for 4, out for 6. Repeat 5 times.",
      breathing: true
    },
    3: {
      title: "Digital Pause",
      img: "day03",
      alt: "A woman sits in a dim room at night, with a phone glowing on the bedside table beside her.",
      reflection: "Constant input keeps the mind busy. A short pause can change the tone of the evening.",
      practice: "Put your phone away for 30 minutes before bed. Notice what happens."
    },
    4: {
      title: "Body",
      img: "day04",
      alt: "A woman in a blue dress stretches towards the sun among red flowers.",
      reflection: "The body often knows before the mind does. Listening to it is a form of mindfulness.",
      practice: "Scan your body from head to toe. Where do you feel tension? Soften it."
    },
    5: {
      title: "Gratitude",
      img: "day05",
      alt: "A woman sits at a small table with a teapot, writing in a notebook surrounded by flowers.",
      reflection: "Gratitude shifts attention from what is missing to what is already here.",
      practice: "Write three things you are grateful for today, big or small."
    },
    6: {
      title: "Slow Morning",
      img: "day06",
      alt: "A woman sits by an open window in the morning, holding a warm drink with her eyes closed.",
      reflection: "How you start the day sets the rhythm. Even five quiet minutes matter.",
      practice: "Before checking your phone, sit with a drink for 5 minutes in silence."
    },
    7: {
      title: "Reflection",
      img: "day07",
      alt: "A woman walks barefoot along the shore at sunset, leaving ripples in the shallow water.",
      reflection: "One week in. Notice any small shifts without judging them.",
      practice: "What has felt different this week? Write one sentence."
    },
    8: {
      title: "Nature",
      img: "day08",
      alt: "A woman walks along a path through an orchard of orange trees.",
      reflection: "Being outside, even briefly, helps the nervous system settle.",
      practice: "Step outside for 5 minutes. Notice sounds, light or air on your skin."
    },
    9: {
      title: "Kind Words",
      img: "day09",
      alt: "A woman with closed eyes rests a hand on her heart, surrounded by large coral flowers.",
      reflection: "The way we speak to ourselves shapes how we feel.",
      practice: "Write one kind sentence to yourself, as if you were speaking to a friend."
    },
    10: {
      title: "Let Go",
      img: "day10",
      alt: "A woman stands on a rooftop with her arms open wide as white birds fly away into a golden sky.",
      reflection: "Not everything needs to be carried. Some thoughts can be set down.",
      practice: "Write one thing you are ready to release today. Then close the page."
    },
    11: {
      title: "Movement",
      img: "day11",
      alt: "A woman walks slowly along a seaside promenade lined with palms at sunset.",
      reflection: "Gentle movement can clear mental fog better than more thinking.",
      practice: "Stretch or walk slowly for 5–10 minutes. Stay with the sensation."
    },
    12: {
      title: "Single Task",
      img: "day12",
      alt: "A woman slices a lemon on a wooden board in warm afternoon light, fully focused on the task.",
      reflection: "Doing one thing at a time is a quiet form of mindfulness.",
      practice: "Choose one task today and do only that until it is finished."
    },
    13: {
      title: "Evening Wind-Down",
      img: "day13",
      alt: "A woman relaxes in an armchair on a balcony, looking out over a city glowing at dusk.",
      reflection: "The transition from day to night can be soft.",
      practice: "Dim the lights and do nothing for 10 minutes before sleep."
    },
    14: {
      title: "Halfway",
      img: "day14",
      alt: "A woman with a backpack pauses on a long flight of stone steps between white houses, looking back.",
      reflection: "You are halfway. That is already something.",
      practice: "What has been easiest so far? What has been hardest?"
    },
    15: {
      title: "Sound",
      img: "day15",
      alt: "A woman looks out of a train window at a sunlit town, lost in thought.",
      reflection: "Sound can anchor attention when the mind wanders.",
      practice: "Listen to one sound around you for 2 full minutes."
    },
    16: {
      title: "Boundaries",
      img: "day16",
      alt: "A woman stands at a blue garden gate framed by flowers, one hand resting on it.",
      reflection: "Protecting your energy is part of calm.",
      practice: "Say no to one small thing today that drains you."
    },
    17: {
      title: "Photography Moment",
      img: "day17",
      alt: "A woman holds a camera to her eye, photographing a cup and a plant on a tiled table.",
      reflection: "Noticing beauty is a practice. A photo can help you see it.",
      practice: "Take one photo of something ordinary that feels calm."
    },
    18: {
      title: "Rest",
      img: "day18",
      alt: "A woman rests in a hammock under leafy branches, reading a book.",
      reflection: "Rest is productive. The mind needs empty space.",
      practice: "Allow yourself 15 minutes of doing nothing on purpose."
    },
    19: {
      title: "Connection",
      img: "day19",
      alt: "Two friends sit close together on a sofa by the sea, sharing a quiet moment.",
      reflection: "Calm is easier when we feel connected, even to ourselves.",
      practice: "Send a short, kind message to someone, or write one to yourself."
    },
    20: {
      title: "Future Self",
      img: "day20",
      alt: "A woman reaches upwards beside a wall where her shadow mirrors the movement.",
      reflection: "Imagine the version of you who already lives more slowly.",
      practice: "Write one sentence from your calmer future self to you today."
    },
    21: {
      title: "New Rhythm",
      img: "day21",
      alt: "A woman with a scarf walks along a riverside path as birds fly over the city skyline.",
      reflection: "You have completed 21 days. The practice can continue in any form.",
      practice: "What one small habit do you want to keep? Write it down."
    }
  };
  var BUILT = Object.keys(DAYS).map(Number);

  var app = document.getElementById("app");
  var state = { view: null, breathTimer: null };

  /* ---------- storage helpers (safe if storage is blocked) ---------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  /* ---------- dates ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseYmd(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  // Day number "today" would be, based on local midnights since the start date.
  function realTodayNumber(startStr) {
    var start = parseYmd(startStr);
    if (!start) return 0;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diff = Math.round((today - start) / 86400000);
    return diff + 1;
  }

  // Hidden test hook: ?day=N simulates that today is day N.
  function simulatedDay() {
    var p = new URLSearchParams(location.search).get("day");
    if (p === null) return null;
    var n = parseInt(p, 10);
    if (isNaN(n)) return null;
    // ?day=22 previews the closing screen (all 21 days open).
    return Math.max(1, Math.min(TOTAL + 1, n));
  }

  function unlockedCount() {
    var start = lsGet(KEY_START);
    if (!start) return 0;
    var sim = simulatedDay();
    var n = sim !== null ? sim : realTodayNumber(start);
    return Math.max(1, Math.min(TOTAL, n));
  }
  function isUnlocked(n) { return n >= 1 && n <= unlockedCount() && !!DAYS[n]; }
  // The closing screen opens once Day 21 has been marked done, or from the day
  // after Day 21 onwards. ?day=22 previews it.
  function closingAvailable() {
    return unlockedCount() >= TOTAL;
  }
  function pastEnd() {
    var sim = simulatedDay();
    if (sim !== null) return sim > TOTAL;
    var start = lsGet(KEY_START);
    return !!start && realTodayNumber(start) > TOTAL;
  }
  function latestBuiltUnlocked() {
    var u = unlockedCount();
    var c = BUILT.filter(function (d) { return d <= u; });
    return c.length ? Math.max.apply(null, c) : 1;
  }

  /* ---------- icons ---------- */
  var ICON = {
    leaf: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-13 14-14 0 9-4 14-12 14"/><path d="M5 19c3-4 6-7 10-9"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  function picture(name, cls, alt, w, h) {
    return '<picture><source srcset="img/' + name + '.webp" type="image/webp">' +
      '<img class="' + cls + '" src="img/' + name + '.jpg" alt="' + alt + '" width="' + w + '" height="' + h + '" decoding="async"></picture>';
  }

  function topbar() {
    return '<header class="topbar">' +
      '<div class="brand"><img class="brand-logo" src="assets/myvelvetsoul-logo.svg?v=4" alt="My Velvet Soul" width="479" height="120"></div>' +
      '<div class="topbar-right"><span class="days-total">21 days</span>' +
      '<button class="icon-btn" id="settings-open" aria-label="Settings" aria-haspopup="dialog">' + ICON.gear + '</button></div>' +
      '</header>';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- day cover (front page shown before each day) ---------- */
  function renderCover(n, animate) {
    stopBreathing();
    if (!isUnlocked(n)) n = latestBuiltUnlocked();
    state.view = "cover";
    state.coverDay = n;
    app.innerHTML =
      '<section class="day-cover' + (animate ? " reveal" : "") + '" data-cover-day="' + n + '" aria-label="Day ' + n + ' cover">' +
        '<div class="cover-top">' +
          '<img class="wordmark" src="assets/myvelvetsoul-logo.svg?v=4" alt="My Velvet Soul" width="479" height="120">' +
          '<p class="cover-appname">A 21-day digital calm journal</p>' +
        '</div>' +
        '<div class="cover-hero">' +
          '<div class="hero-disc" aria-hidden="true"></div>' +
          '<div class="hero-arc" aria-hidden="true"></div>' +
          '<p class="hero-day">Day</p>' +
          '<p class="hero-num' + (n >= 10 ? " two" : "") + '">' + n + '</p>' +
          '<p class="hero-of">of ' + TOTAL + '</p>' +
        '</div>' +
        '<div class="cover-bottom">' +
          '<button class="begin-btn" id="begin-btn" aria-label="Begin Day ' + n + '">' +
            '<span class="begin-label">Begin</span>' +
          '</button>' +
          '<p class="swipe-hint">Tap Begin or swipe left</p>' +
        '</div>' +
      '</section>';
    window.scrollTo(0, 0);

    var sec = app.querySelector(".day-cover");
    var opened = false;
    function open() {
      if (opened) return;
      opened = true;
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) { renderDay(n, true); return; }
      sec.classList.add("leave-left");
      setTimeout(function () { renderDay(n, true, "from-right"); }, 380);
    }
    document.getElementById("begin-btn").addEventListener("click", open);

    // swipe left to open
    var sx = null, sy = null;
    sec.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    sec.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      sx = null;
      if (dx < -50 && Math.abs(dx) > Math.abs(dy) * 1.3) open();
    }, { passive: true });
    // mouse drag (desktop preview)
    var mx = null;
    sec.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse") mx = e.clientX; });
    sec.addEventListener("pointerup", function (e) {
      if (mx !== null && e.clientX - mx < -60) open();
      mx = null;
    });
  }

  /* ---------- welcome ---------- */
  function renderWelcome() {
    stopBreathing();
    state.view = "welcome";
    app.innerHTML =
      '<section class="welcome reveal">' +
      topbar() +
      '<div class="cover-wrap">' + picture("cover", "cover", "Illustration of a woman on a terrace looking out over a coastal town and the sea.", 864, 1152) + '</div>' +
      '<h1 class="welcome-title"><img class="welcome-logo" src="assets/myvelvetsoul-logo.svg?v=4" alt="My Velvet Soul" width="479" height="120"><span>A 21-day digital calm journal</span></h1>' +
      '<p class="welcome-intro">One short page a day for 21 days. Read a reflection, try a small practice, and write if you like. A new page opens each morning.</p>' +
      '<button class="btn btn-teal start-btn" id="start-btn">Start my 21 days</button>' +
      '<p class="welcome-foot">Your progress is saved on this device.</p>' +
      '</section>';
    document.getElementById("start-btn").addEventListener("click", function () {
      lsSet(KEY_START, ymd(new Date()));
      renderCover(1, true);
    });
    bindSettingsOpen();
  }

  /* ---------- day page ---------- */
  function renderDay(n, animate, extraClass) {
    stopBreathing();
    if (!isUnlocked(n)) n = latestBuiltUnlocked();
    state.view = n;
    var d = DAYS[n];
    var unlocked = unlockedCount();
    var prevOk = isUnlocked(n - 1);
    var nextOk = isUnlocked(n + 1) || (n === TOTAL && closingAvailable());
    var done = lsGet(KEY_DONE + n) === "1";
    var notes = lsGet(KEY_NOTES + n) || "";

    var pills = "";
    for (var i = 1; i <= TOTAL; i++) {
      pills += '<span class="pill' + (i <= n ? " on" : "") + '"></span>';
    }

    var nextNote;
    if (n >= TOTAL) nextNote = "Your closing words are ready.";
    else if (n + 1 <= unlocked) nextNote = "Your next page is open.";
    else nextNote = "Your next page opens tomorrow.";

    var html =
      topbar() +
      '<article class="day' + (animate ? " reveal" : "") + (extraClass ? " " + extraClass : "") + '" data-day="' + n + '">' +
        '<div class="day-head">' +
          '<div><p class="day-label">Day ' + pad(n) + '</p><h1 class="day-title">' + esc(d.title).replace(/-/g, "\u2011") + '</h1></div>' +
          '<div class="arrows">' +
            '<button class="round-btn" id="prev-btn" aria-label="Previous day"' + (prevOk ? "" : " disabled") + '>' + ICON.prev + '</button>' +
            '<button class="round-btn" id="next-btn" aria-label="Next day"' + (nextOk ? "" : " disabled") + '>' + ICON.next + '</button>' +
          '</div>' +
        '</div>' +
        picture(d.img, "illustration", esc(d.alt), 1000, 750) +
        '<p class="section-label">Reflection</p>' +
        '<p class="reflection">' + esc(d.reflection) + '</p>' +
        '<section class="card">' +
          '<p class="section-label">Today’s practice</p>' +
          '<p class="practice">' + esc(d.practice) + '</p>' +
          (d.breathing ? breathingMarkup() : "") +
        '</section>' +
        '<section class="notes">' +
          '<div class="notes-head"><label class="section-label" for="notes">Notes</label><span class="saved" id="saved" aria-live="polite">Saved</span></div>' +
          '<textarea id="notes" placeholder="Write here if you like…" rows="4">' + esc(notes) + '</textarea>' +
        '</section>' +
        '<button class="done-btn' + (done ? " is-done" : "") + '" id="done-btn" aria-pressed="' + done + '">' +
          '<span class="check">' + ICON.check + '</span><span class="done-label">' + (done ? "Done for today" : "Mark as done") + '</span>' +
        '</button>' +
        (n === TOTAL ? '<button class="btn btn-teal closing-link" id="closing-link">Read your closing words</button>' : "") +
        '<section class="journey">' +
          '<div class="journey-head"><p class="journey-label">Your 21-day journey</p><span class="journey-count">' + n + ' / ' + TOTAL + '</span></div>' +
          '<div class="pills" role="img" aria-label="Day ' + n + ' of ' + TOTAL + '">' + pills + '</div>' +
          '<p class="next-note">' + nextNote + '</p>' +
        '</section>' +
      '</article>';
    app.innerHTML = html;
    window.scrollTo(0, 0);

    document.getElementById("prev-btn").addEventListener("click", function () { if (isUnlocked(n - 1)) renderCover(n - 1, true); });
    document.getElementById("next-btn").addEventListener("click", function () {
      if (isUnlocked(n + 1)) renderCover(n + 1, true);
      else if (n === TOTAL && closingAvailable()) renderClosing(true);
    });

    var ta = document.getElementById("notes");
    var saved = document.getElementById("saved");
    var saveT = null, hideT = null;
    function saveNotes() {
      lsSet(KEY_NOTES + n, ta.value);
      saved.classList.add("show");
      clearTimeout(hideT);
      hideT = setTimeout(function () { saved.classList.remove("show"); }, 1600);
    }
    ta.addEventListener("input", function () {
      clearTimeout(saveT);
      saveT = setTimeout(saveNotes, 350);
    });
    ta.addEventListener("blur", function () { clearTimeout(saveT); if (ta.value !== (lsGet(KEY_NOTES + n) || "")) saveNotes(); });

    var doneBtn = document.getElementById("done-btn");
    doneBtn.addEventListener("click", function () {
      var now = lsGet(KEY_DONE + n) !== "1";
      if (now) lsSet(KEY_DONE + n, "1"); else lsDel(KEY_DONE + n);
      doneBtn.classList.toggle("is-done", now);
      doneBtn.setAttribute("aria-pressed", String(now));
      doneBtn.querySelector(".done-label").textContent = now ? "Done for today" : "Mark as done";
      if (n === TOTAL) {
        var nb = document.getElementById("next-btn");
        var ok = closingAvailable();
        nb.disabled = !ok;
        var link = document.getElementById("closing-link");
        if (link) link.hidden = !ok;
      }
    });

    var closingLink = document.getElementById("closing-link");
    if (closingLink) closingLink.addEventListener("click", function () { renderClosing(true); });

    if (d.breathing) bindBreathing();
    bindSettingsOpen();
  }

  /* ---------- breathing (Day 2) ---------- */
  var PHASES = [
    { name: "Breathe in", secs: 4, scale: 1 },
    { name: "Hold", secs: 4, scale: 1 },
    { name: "Breathe out", secs: 6, scale: 0.55 }
  ];
  var ROUNDS = 5;
  var breath = null;

  function breathingMarkup() {
    return '<div class="breath" id="breath">' +
      '<button class="btn btn-outline btn-block" id="breath-start">Start breathing</button>' +
      '</div>';
  }

  function bindBreathing() {
    document.getElementById("breath-start").addEventListener("click", startBreathing);
  }

  function startBreathing() {
    var box = document.getElementById("breath");
    box.innerHTML =
      '<div class="breath-stage">' +
        '<div class="breath-circle-wrap">' +
          '<div class="breath-ring"></div>' +
          '<div class="breath-circle" id="breath-circle"></div>' +
          '<div class="breath-text"><div class="breath-phase" id="breath-phase">Get ready</div><div class="breath-count" id="breath-count"></div></div>' +
        '</div>' +
        '<p class="breath-round" id="breath-round">In 4 · Hold 4 · Out 6</p>' +
        '<div class="breath-actions"><button class="btn btn-ghost" id="breath-stop">Stop</button></div>' +
      '</div>';
    document.getElementById("breath-stop").addEventListener("click", function () { stopBreathing(); resetBreathBox(); });

    breath = { round: 1, phase: 0, t: 0, started: false };
    // brief lead-in, then run
    state.breathTimer = setTimeout(function () {
      if (!breath) return;
      breath.started = true;
      enterPhase();
      state.breathTimer = setInterval(tick, 1000);
    }, 1200);
  }

  function enterPhase() {
    var p = PHASES[breath.phase];
    var circle = document.getElementById("breath-circle");
    if (!circle) return;
    circle.style.transitionDuration = (p.name === "Hold" ? 0.3 : p.secs) + "s";
    circle.style.transform = "scale(" + p.scale + ")";
    document.getElementById("breath-phase").textContent = p.name;
    document.getElementById("breath-count").textContent = String(p.secs);
    document.getElementById("breath-round").textContent = "Round " + breath.round + " of " + ROUNDS;
    breath.t = 0;
  }

  function tick() {
    if (!breath) return;
    var p = PHASES[breath.phase];
    breath.t += 1;
    if (breath.t < p.secs) {
      document.getElementById("breath-count").textContent = String(p.secs - breath.t);
      return;
    }
    breath.phase += 1;
    if (breath.phase >= PHASES.length) {
      breath.phase = 0;
      breath.round += 1;
      if (breath.round > ROUNDS) { finishBreathing(); return; }
    }
    enterPhase();
  }

  function finishBreathing() {
    clearInterval(state.breathTimer);
    state.breathTimer = null;
    breath = null;
    var circle = document.getElementById("breath-circle");
    if (!circle) return;
    circle.style.transitionDuration = "1.5s";
    circle.style.transform = "scale(.75)";
    document.getElementById("breath-phase").textContent = "Well done";
    document.getElementById("breath-count").textContent = "";
    document.getElementById("breath-round").textContent = "5 rounds complete";
    var stop = document.getElementById("breath-stop");
    stop.textContent = "Close";
    stop.className = "btn btn-outline";
  }

  function resetBreathBox() {
    var box = document.getElementById("breath");
    if (!box) return;
    box.innerHTML = '<button class="btn btn-outline btn-block" id="breath-start">Start breathing</button>';
    bindBreathing();
  }

  function stopBreathing() {
    if (state.breathTimer) { clearTimeout(state.breathTimer); clearInterval(state.breathTimer); state.breathTimer = null; }
    breath = null;
  }

  /* ---------- closing screen (after Day 21) ---------- */
  function renderClosing(animate) {
    stopBreathing();
    if (unlockedCount() < TOTAL) { renderCover(latestBuiltUnlocked(), true); return; }
    state.view = "closing";
    var pills = "";
    for (var i = 1; i <= TOTAL; i++) pills += '<span class="pill on"></span>';
    app.innerHTML =
      topbar() +
      '<section class="closing' + (animate ? " reveal" : "") + '" aria-label="Closing words">' +
        '<div class="closing-art">' + picture("closing", "closing-img", "A woman in a mustard coat with a camera smiles up at the evening sun.", 864, 1152) + '</div>' +
        '<img class="wordmark closing-wordmark" src="assets/myvelvetsoul-logo.svg?v=4" alt="My Velvet Soul" width="479" height="120">' +
        '<p class="section-label closing-kicker">Closing words</p>' +
        '<h1 class="closing-title">Well done</h1>' +
        '<p class="closing-text">You have given yourself 21 days of attention.</p>' +
        '<p class="closing-text">Calm is not a destination you arrive at once. It is a practice you return to.</p>' +
        '<p class="closing-thanks">Thank you for being here.</p>' +
        '<section class="journey closing-journey">' +
          '<div class="journey-head"><p class="journey-label">Your 21-day journey</p><span class="journey-count">' + TOTAL + ' / ' + TOTAL + '</span></div>' +
          '<div class="pills" role="img" aria-label="All 21 days">' + pills + '</div>' +
          '<p class="next-note">You can revisit any day whenever you like.</p>' +
        '</section>' +
        '<div class="closing-actions">' +
          '<button class="btn btn-outline" id="closing-back">Back to Day 21</button>' +
          '<button class="btn btn-teal" id="closing-first">Revisit from Day 1</button>' +
        '</div>' +
      '</section>';
    window.scrollTo(0, 0);
    document.getElementById("closing-back").addEventListener("click", function () { renderDay(TOTAL, true); });
    document.getElementById("closing-first").addEventListener("click", function () { renderCover(1, true); });
    bindSettingsOpen();
  }

  /* ---------- settings ---------- */
  var sheet = document.getElementById("settings");
  var confirmBox = document.getElementById("restart-confirm");
  var lastFocus = null;

  function bindSettingsOpen() {
    var b = document.getElementById("settings-open");
    if (b) b.addEventListener("click", openSettings);
  }
  function openSettings() {
    lastFocus = document.activeElement;
    var start = lsGet(KEY_START);
    var status = document.getElementById("settings-status");
    if (start) {
      var s = parseYmd(start);
      status.textContent = "Started " + s.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) + " · Day " + unlockedCount() + " is open.";
    } else {
      status.textContent = "Your journey hasn’t started yet.";
    }
    confirmBox.hidden = true;
    document.getElementById("restart-btn").hidden = !start;
    sheet.hidden = false;
    document.getElementById("settings-close").focus();
  }
  function closeSettings() {
    sheet.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.getElementById("settings-close").addEventListener("click", closeSettings);
  sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSettings(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sheet.hidden) closeSettings(); });
  document.getElementById("restart-btn").addEventListener("click", function () { confirmBox.hidden = false; });
  document.getElementById("restart-cancel").addEventListener("click", function () { confirmBox.hidden = true; });
  document.getElementById("restart-yes").addEventListener("click", function () {
    lsDel(KEY_START);
    for (var i = 1; i <= TOTAL; i++) { lsDel(KEY_NOTES + i); lsDel(KEY_DONE + i); }
    closeSettings();
    // drop the preview hook so the restarted journey begins normally
    if (simulatedDay() !== null && history.replaceState) history.replaceState(null, "", location.pathname);
    renderWelcome();
  });

  /* ---------- midnight rollover: open the new day when it unlocks ---------- */
  var lastUnlocked = null;
  setInterval(function () {
    if (!lsGet(KEY_START) || state.view === "welcome") return;
    var u = unlockedCount();
    if (lastUnlocked !== null && u > lastUnlocked && document.hidden === false) {
      // refresh arrow state if the reader is on the previously latest day
      if (typeof state.view === "number") renderDay(state.view, false);
    }
    lastUnlocked = u;
  }, 30000);

  /* ---------- boot ---------- */
  function boot() {
    if (!lsGet(KEY_START)) {
      // Preview convenience: ?day=N on a fresh device starts the journey today,
      // so the hook can be used without tapping Start first.
      if (simulatedDay() !== null) lsSet(KEY_START, ymd(new Date()));
      else { renderWelcome(); return; }
    }
    lastUnlocked = unlockedCount();
    if (pastEnd()) renderClosing(true);
    else renderCover(latestBuiltUnlocked(), true);
  }
  boot();
})();
