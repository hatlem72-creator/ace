/* youonyou — 21-day truth calendar */
(function () {
  "use strict";

  var TOTAL = 21;
  var KEY_START = "youOnYou.start";
  var KEY_NOTES = "youOnYou.notes.";
  var KEY_DONE = "youOnYou.done.";

  // Content for a day is only put into the
  // DOM when that day is unlocked and being viewed.
  var DAYS = {
    1: {
      title: "Becoming",
      img: "day01",
      question: "Who are you becoming — and is that the person you are consciously choosing, or the person you are quietly settling for?",
      alt: "Risograph illustration of a woman in a faceted charcoal and burnt-rust coat looking up an architectural staircase.",
      reflection: "You are becoming someone every day, whether you choose it or not. Drift is a choice too, just one you never signed. Look at the direction you are actually moving in, not the one you talk about.",
      practice: "Write down the person you are becoming if nothing changes. Then write down the person you would choose to become. List three differences, and one thing you will do today that the second person would do."
    },
    2: {
      title: "The Hard Truth",
      img: "day02",
      question: "What truth, if you fully accepted it today, would make your current life impossible to continue?",
      alt: "Risograph illustration of a man in a slate trench coat standing beside a sharp chasm in a stone courtyard.",
      reflection: "Some truths are uncomfortable because accepting them would cost you something: a habit, a job, a relationship, an excuse. So you keep them half-believed. Name the one truth you keep at arm's length.",
      practice: "Finish this sentence without editing: “If I fully accepted that ___, I could no longer ___.” Write it out completely, then write what you are protecting by not accepting it."
    },
    3: {
      title: "Without the Mask",
      img: "day03",
      question: "If you stopped explaining, justifying, and managing how others see you — who would be left?",
      alt: "Risograph illustration of a woman seated calmly alone at a minimalist geometric table with an empty chair opposite.",
      reflection: "A lot of energy goes into managing the impression you make. Explanations, excuses, the edited version. Strip all of that away and see who is standing underneath.",
      practice: "Write who you would be if you never had to explain yourself to anyone again. What would you stop doing? What would you finally say?"
    },
    4: {
      title: "Hidden Desire",
      img: "day04",
      question: "What desire have you dressed up as “not important” so you don’t have to risk being disappointed by it?",
      alt: "Risograph illustration of a man in a faceted overcoat gazing upward toward a burnt-rust architectural tower.",
      reflection: "Calling something “not important” is a safe way to want it without risking failure. If it never mattered, it can never hurt. That protection has a price.",
      practice: "Name one desire you have written off as unimportant. Write why you really set it aside, and what one small step toward it would look like this week."
    },
    5: {
      title: "Kept Close",
      img: "day05",
      question: "Who in your life do you keep close because they confirm the version of yourself you are most afraid to outgrow?",
      alt: "Risograph illustration of a woman in a warm-chalk blazer walking toward a sunlit doorway while a dark figure remains under a burnt-rust arch.",
      reflection: "Some people like you best as you were. Their comfort can quietly keep you small. Notice who makes it easy to stay the same.",
      practice: "List the people you spend the most time with. Next to each, write whether they pull you forward or keep you where you are, and why."
    },
    6: {
      title: "Quiet Decay",
      img: "day06",
      question: "What part of your life are you quietly letting decay because fixing it would force you to admit you already know what’s wrong?",
      alt: "Risograph illustration of a man facing a fractured geometric wall revealing a burnt-rust space behind it.",
      reflection: "Neglect is rarely ignorance. Often you already know what is wrong, and fixing it would mean admitting it. So it sits there and slowly gets worse.",
      practice: "Name one part of your life you are letting slide. Write what you already know is wrong with it, and the first repair you will make within 48 hours."
    },
    7: {
      title: "Trait or Choice",
      img: "day07",
      question: "What behavior do you keep calling a personality trait so you never have to treat it as a choice?",
      alt: "Risograph illustration of a woman standing beside a tall angular mirror whose reflection turns slightly differently.",
      reflection: "“That's just how I am” ends the conversation before it starts. Many habits hide behind personality labels. If it is a choice, it can be changed.",
      practice: "Write down one behaviour you call “just who I am”. Then rewrite it as a choice: “I choose to ___.” Note what changes when you see it that way."
    },
    8: {
      title: "Under Pressure",
      img: "day08",
      question: "Who do you become the moment things get difficult — and is that person trustworthy?",
      alt: "Risograph illustration of a man walking steadily across a narrow geometric stone bridge between dark cliffs.",
      reflection: "Anyone can be steady when things are easy. Difficulty shows who you really are: the one who blames, avoids, snaps, or stays. Look at that person honestly.",
      practice: "Recall the last time things got hard. Write exactly how you reacted, and whether you would trust that version of you with something important."
    },
    9: {
      title: "Your Decision",
      img: "day09",
      question: "What decision are you still treating as something that “happened to you” instead of something you chose and then never corrected?",
      alt: "Risograph illustration from above of a woman standing at a sharp fork of geometric paths in a stone plaza.",
      reflection: "It is easier to call a choice bad luck. But a decision you made and never corrected is still yours. Owning it is the first step to changing it.",
      practice: "Name one situation you describe as something that “happened to you”. Write the choice you made that led there, and what correcting it would take."
    },
    10: {
      title: "The Lie",
      img: "day10",
      question: "What are you lying to yourself about right now so you don’t have to feel the consequence?",
      alt: "Risograph portrait of a man with stark horizontal blind shadows crossing his face in front of burnt-rust light.",
      reflection: "Self-deception is usually about avoiding a feeling: disappointment, guilt, fear. The lie keeps the feeling away for now, and keeps the problem in place.",
      practice: "Write the lie you are telling yourself right now. Then write the feeling it helps you avoid, and what happens if you stop avoiding it."
    },
    11: {
      title: "Inside You",
      img: "day11",
      question: "If nothing external has to change for your life to feel different, what inside you are you still unwilling to confront?",
      alt: "Risograph illustration of a woman seated quietly with closed eyes on a concrete bench inside a sunlit atrium.",
      reflection: "It is tempting to wait for circumstances to change: more money, more time, different people. Often the real obstacle is something inside you that you keep postponing.",
      practice: "Write what you keep saying needs to change outside you. Then write what inside you would still be the same, and what confronting it would require."
    },
    12: {
      title: "Your Story",
      img: "day12",
      question: "What story do you keep repeating that keeps you from having to change?",
      alt: "Risograph illustration of a man walking along a curved modernist colonnade under a burnt-rust sky.",
      reflection: "A story repeated often enough starts to feel like fact. “I'm not the kind of person who…” or “It's too late for me…” can be comfortable hiding places.",
      practice: "Write the story about yourself you repeat most. Ask: what does this story let me avoid? Then write a truer version of it."
    },
    13: {
      title: "Already Known",
      img: "day13",
      question: "What do you already know about yourself that you keep pretending you haven’t figured out yet?",
      alt: "Risograph illustration of a woman leaning by a tall corner window overlooking geometric slate rooftops.",
      reflection: "Sometimes the answer is already there, and the pretending is the work. You keep gathering more information so you don't have to act on what you know.",
      practice: "Finish: “I already know that I ___.” Write it plainly. Then write what you have been doing instead of acting on it."
    },
    14: {
      title: "Real or Easier",
      img: "day14",
      question: "Which version of you is real, and which one exists only because it is easier for other people to love?",
      alt: "Risograph illustration of a man standing between architectural screens, his coat split between cool slate and burnt rust.",
      reflection: "There is the version of you that is easy to love, and the version that is real. They are not always the same. Notice where you edit yourself to be accepted.",
      practice: "Describe the version of you other people find easy. Then describe the version you hide. Write one place where you will let the real one show."
    },
    15: {
      title: "The Negotiation",
      img: "day15",
      question: "What truth about yourself have you been negotiating with for years, hoping it would get quieter?",
      alt: "Risograph illustration of a woman seated at a long dark table facing her own tall shadow on the wall.",
      reflection: "Some truths don't fade with time. You bargain with them, postpone them, hope they lose their voice. They usually don't.",
      practice: "Name the truth you have been negotiating with for years. Write the bargains you have made with it, and what it would mean to stop negotiating."
    },
    16: {
      title: "After the Performance",
      img: "day16",
      question: "Who are you when the performance ends and no one is left to impress?",
      alt: "Risograph illustration of a man loosening his collar backstage beside a dark curtain looking into an empty hall.",
      reflection: "When the audience leaves, what remains? The answer shows what is yours and what was only for show.",
      practice: "Think about the last time you were completely alone with nothing to prove. Write who you were then, and how that differs from who you are in front of others."
    },
    17: {
      title: "What You Abandoned",
      img: "day17",
      question: "Which part of yourself did you abandon so that someone else would stay?",
      alt: "Risograph illustration of a woman walking through an arched colonnade, glancing back toward a glowing burnt-rust doorway.",
      reflection: "To keep someone, people sometimes give up a part of themselves: a passion, an opinion, a way of being. It can feel like love, and still be a loss.",
      practice: "Write which part of yourself you set aside for someone else. When did it happen? What would it take to take it back?"
    },
    18: {
      title: "No Judgment",
      img: "day18",
      question: "What would you do, say, or stop doing if you knew no one would ever judge you for it?",
      alt: "Risograph illustration of a man standing freely on an open modernist rooftop terrace overlooking stark hills and a burnt-rust sky.",
      reflection: "Fear of judgment edits your choices before you make them. Imagine it gone, and see what you would actually want.",
      practice: "Write three things you would do, say or stop doing if no one would ever judge you. Circle the one that matters most, and write what stops you."
    },
    19: {
      title: "Understood",
      img: "day19",
      question: "Who would you be if you stopped needing to be understood?",
      alt: "Risograph illustration of a woman in a slate jacket striding calmly forward out of dark monoliths into open light.",
      reflection: "Needing to be understood gives other people power over your decisions. You explain, wait for approval, and hold back. Let go of that need and see who appears.",
      practice: "Write one decision you have delayed because you wanted others to understand it. Then write what you would do if their understanding didn't matter."
    },
    20: {
      title: "Broken Promises",
      img: "day20",
      question: "What promise to yourself have you broken so many times you stopped believing you?",
      alt: "Risograph illustration of a man seated on stone steps looking forward toward a bright architectural threshold.",
      reflection: "Every broken promise to yourself costs trust. Break enough of them and you stop believing your own word. That is worth looking at directly.",
      practice: "Name one promise to yourself you keep breaking. Write why it keeps happening, and one promise small enough that you will definitely keep it today."
    },
    21: {
      title: "One Honest Rule",
      img: "day21",
      question: "If you had to live by one honest rule starting tomorrow, what would it be?",
      alt: "Risograph illustration of a woman standing tall in an open modernist doorway facing a clear horizon.",
      reflection: "Twenty days of looking inward come down to this: what will you live by from here? One honest rule, chosen by you, is worth more than a long list of intentions.",
      practice: "Write your one honest rule in a single sentence. Then write exactly how you will live by it tomorrow, and what you will do when you slip."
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
    return '<picture><source srcset="img/' + name + '.webp?v=riso2" type="image/webp">' +
      '<img class="' + cls + '" src="img/' + name + '.jpg?v=riso2" alt="' + alt + '" width="' + w + '" height="' + h + '" decoding="async"></picture>';
  }

  function topbar() {
    return '<header class="topbar">' +
      '<div class="brand"><img class="brand-logo" src="assets/youonyou-logo.svg?v=riso2" alt="youonyou" width="386" height="97"></div>' +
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
          '<img class="wordmark" src="assets/youonyou-logo.svg?v=riso2" alt="youonyou" width="386" height="97">' +
          '<p class="cover-appname">21-day truth calendar</p>' +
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
      '<div class="cover-wrap">' + picture("cover", "cover", "Risograph illustration of an open modernist architectural doorway leading into warm chalk light and a burnt-rust sky.", 1200, 900) + '</div>' +
      '<h1 class="welcome-title"><img class="welcome-logo" src="assets/youonyou-logo.svg?v=riso2" alt="youonyou" width="386" height="97"><span>21-day truth calendar</span></h1>' +
      '<p class="welcome-intro">One hard question a day for 21 days. Read it, sit with it, write the truth. A new question opens each morning.</p>' +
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
      pills += '<span class="pill' + (i <= n ? " on" : "") + (lsGet(KEY_DONE + i) === "1" ? " done-mark" : "") + '"></span>';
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
        picture(d.img, "illustration", esc(d.alt), 1200, 900) +
        '<p class="truth-question">' + esc(d.question) + '</p>' +
        '<p class="section-label">Reflection</p>' +
        '<p class="reflection">' + esc(d.reflection) + '</p>' +
        '<section class="card">' +
          '<p class="section-label">Today’s practice</p>' +
          '<p class="practice">' + esc(d.practice) + '</p>' +
          (d.breathing ? breathingMarkup() : "") +
        '</section>' +
        '<section class="notes">' +
          '<div class="notes-head"><label class="section-label" for="notes">Notes</label><span class="saved" id="saved" aria-live="polite">Saved</span></div>' +
          '<textarea id="notes" placeholder="Write the truth here…" rows="4">' + esc(notes) + '</textarea>' +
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
        '<div class="closing-art">' + picture("closing", "closing-img", "Risograph illustration of a calm minimalist rooftop pavilion framing a clear warm-chalk horizon and burnt-rust sky.", 1200, 900) + '</div>' +
        '<img class="wordmark closing-wordmark" src="assets/youonyou-logo.svg?v=riso2" alt="youonyou" width="386" height="97">' +
        '<p class="section-label closing-kicker">Closing words</p>' +
        '<h1 class="closing-title">You looked.</h1>' +
        '<p class="closing-text">21 days of honest questions, answered by you.</p>' +
        '<p class="closing-text">Seeing the truth is only the start. What you do with it is the real work.</p>' +
        '<p class="closing-thanks">Now live like you saw it.</p>' +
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
