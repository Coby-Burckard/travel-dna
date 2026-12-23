(function () {
  "use strict";
  var T = window.TRIP;
  var CR = window.PHOTO_CREDITS || {};
  var app = document.getElementById("app");
  var KEY = "traveldna:" + T.id;
  var CATS = ["A", "R", "F", "C"];

  document.body.classList.add("theme-" + T.theme);

  var img = TD.img, first = TD.first, esc = TD.esc, hash = TD.hash, helix = TD.helix, fmt = TD.fmt, money = TD.money;
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function fresh() { return { stage: "intro", name: "", step: 0, answers: {}, revealed: false }; }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); return s && s.stage ? s : null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  var state = load() || fresh();

  function go(stage, extra) { Object.assign(state, extra || {}, { stage: stage }); save(); render(); }

  function screen(cls, html) {
    app.innerHTML = '<main class="screen ' + cls + '">' + html + "</main>";
    window.scrollTo(0, 0);
    return app.firstElementChild;
  }

  function preload() {
    T.questions.forEach(function (q) { (q.options || []).forEach(function (o) { var id = first(o.img); if (id) new Image().src = img(id); }); });
    var h = first(T.heroImg);
    if (h) new Image().src = img(h);
  }

  /* ---------- scoring ---------- */
  function computeProfile() {
    var counts = { A: 0, R: 0, F: 0, C: 0 };
    var chosen = [];
    T.questions.forEach(function (q, qi) {
      if (q.type !== "photo" && q.type !== "text") return;
      var o = q.options[state.answers[q.id]];
      if (!o) return;
      if (o.cat) counts[o.cat]++;
      chosen.push(Object.assign({ qi: qi }, o));
    });
    var seed = hash(state.name.trim().toLowerCase() + "|" + JSON.stringify(state.answers));
    var order = CATS.slice().sort(function (a, b) { return counts[b] - counts[a] || hash(a + seed) - hash(b + seed); });
    var raw = CATS.map(function (k) { return counts[k] + 1; });
    var tot = raw.reduce(function (a, b) { return a + b; }, 0);
    var pct = {};
    CATS.forEach(function (k, i) { pct[k] = Math.round((raw[i] / tot) * 100); });
    pct[order[0]] += 100 - CATS.reduce(function (a, k) { return a + pct[k]; }, 0);
    var rank = function (c) { var i = order.indexOf(c); return i < 0 ? 9 : i; };
    var reasons = [], titles = {};
    chosen.slice().sort(function (a, b) { return rank(a.cat) - rank(b.cat) || a.qi - b.qi; }).forEach(function (o) {
      if (reasons.length < 3 && o.why && !titles[o.why.title]) { reasons.push(o); titles[o.why.title] = 1; }
    });
    return {
      order: order, pct: pct, reasons: reasons, seed: seed,
      arche: T.archetypes[order[0] + order[1]],
      match: (900 + (seed % 95)) / 10
    };
  }

  /* ---------- screens ---------- */
  function intro() {
    var el = screen("scr-intro", [
      '<div class="brand">' + helix() + "<span>Travel DNA</span></div>",
      "<h1>Where should <em>you</em> go in " + esc(T.season) + "?</h1>",
      '<p class="lede">' + T.questions.length + ' questions. ' + T.scan.total.toLocaleString() + " destinations. One trip matched to your travel DNA.</p>",
      '<p class="lede small">Everyone gets their own match. No peeking at anyone else’s phone.</p>',
      '<form class="name-form" autocomplete="off">',
      '<label for="nm">Your first name</label>',
      '<input id="nm" maxlength="24" required placeholder="First name" value="' + esc(state.name) + '">',
      '<button class="btn primary" type="submit">Start my match</button>',
      "</form>",
      '<p class="fine">Takes about 3 minutes</p>'
    ].join(""));
    el.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = el.querySelector("input").value.trim();
      if (name) go("question", { name: name, step: 0, answers: {}, revealed: false });
    });
  }

  function optionsHtml(q) {
    var prev = state.answers[q.id];
    if (q.type === "photo") {
      return q.options.map(function (o, i) {
        var id = first(o.img);
        return '<button class="opt photo' + (prev === i ? " sel" : "") + '" data-i="' + i + '" style="--n:' + i + '">' +
          (id ? '<img src="' + img(id) + '" alt="">' : '<span class="ph-fallback">' + (o.emoji || "✦") + "</span>") +
          '<span class="cap">' + esc(o.label) + '</span><span class="tick">✓</span></button>';
      }).join("");
    }
    if (q.type === "text") {
      return q.options.map(function (o, i) {
        return '<button class="opt text' + (prev === i ? " sel" : "") + '" data-i="' + i + '" style="--n:' + i + '"><span class="emo">' + o.emoji +
          '</span><span class="lbl">' + esc(o.label) + '</span><span class="tick">✓</span></button>';
      }).join("");
    }
    if (q.type === "multi") {
      var sel = prev || [];
      return '<div class="chips">' + q.options.map(function (o, i) {
        var on = sel.indexOf(i) > -1;
        return '<button class="chip' + (on ? " sel" : "") + '" data-i="' + i + '" aria-pressed="' + on + '">' + esc(o.label) + "</button>";
      }).join("") + "</div>";
    }
    var v = prev || Math.ceil(q.labels.length / 2);
    return '<div class="slider"><div class="slider-val">' + esc(q.labels[v - 1]) + '</div><input type="range" min="1" max="' + q.labels.length + '" step="1" value="' + v + '">' +
      '<div class="slider-ends"><span>' + esc(q.labels[0]) + "</span><span>" + esc(q.labels[q.labels.length - 1]) + "</span></div></div>";
  }

  function question() {
    var q = T.questions[state.step];
    var n = T.questions.length;
    var needsBtn = q.type === "multi" || q.type === "slider";
    var el = screen("scr-question q-" + q.type, [
      '<header class="q-top"><button class="back" aria-label="Back"' + (state.step === 0 ? " disabled" : "") + ">‹</button>",
      '<div class="bar"><i style="width:' + (state.step / n) * 100 + '%"></i></div>',
      '<span class="count">' + (state.step + 1) + "/" + n + "</span></header>",
      '<h2 class="prompt">' + esc(q.prompt) + "</h2>",
      q.sub ? '<p class="sub">' + esc(q.sub) + "</p>" : "",
      '<div class="opts">' + optionsHtml(q) + "</div>",
      needsBtn ? '<button class="btn primary next">Next</button>' : "",
      '<div class="toast" role="status"></div>'
    ].join(""));
    el.querySelector(".back").onclick = function () { if (state.step > 0) go("question", { step: state.step - 1 }); };
    bind[q.type](el, q);
  }

  function single(el, q) {
    el.querySelectorAll(".opt").forEach(function (b) {
      b.onclick = function () {
        if (el.dataset.locked) return;
        el.querySelectorAll(".opt").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        var i = +b.dataset.i;
        answer(el, q, i, q.options[i].reaction);
      };
    });
  }

  var bind = {
    photo: single,
    text: single,
    multi: function (el, q) {
      var sel = (state.answers[q.id] || []).slice();
      var next = el.querySelector(".next");
      function label() {
        next.textContent = sel.length ? "Cross off " + sel.length + " place" + (sel.length > 1 ? "s" : "") : "Haven’t been to any of these";
      }
      label();
      el.querySelectorAll(".chip").forEach(function (c) {
        c.onclick = function () {
          var i = +c.dataset.i, at = sel.indexOf(i);
          if (at > -1) sel.splice(at, 1); else sel.push(i);
          c.classList.toggle("sel", at < 0);
          c.setAttribute("aria-pressed", at < 0);
          label();
        };
      });
      next.onclick = function () { answer(el, q, sel, sel.length ? q.reaction : q.reactionNone); };
    },
    slider: function (el, q) {
      var input = el.querySelector("input"), val = el.querySelector(".slider-val");
      function upd() {
        val.textContent = q.labels[input.value - 1];
        input.style.setProperty("--p", ((input.value - 1) / (q.labels.length - 1)) * 100 + "%");
      }
      input.oninput = upd;
      upd();
      el.querySelector(".next").onclick = function () { answer(el, q, +input.value, q.reactions[input.value - 1]); };
    }
  };

  function answer(el, q, value, reaction) {
    if (el.dataset.locked) return;
    el.dataset.locked = "1";
    state.answers[q.id] = value;
    save();
    el.querySelector(".bar i").style.width = ((state.step + 1) / T.questions.length) * 100 + "%";
    var t = el.querySelector(".toast");
    if (reaction) { t.textContent = reaction; t.classList.add("show"); }
    if (navigator.vibrate) navigator.vibrate(12);
    setTimeout(function () {
      if (state.step + 1 < T.questions.length) go("question", { step: state.step + 1 });
      else go("scan");
    }, reaction ? 1150 : 400);
  }

  function eliminations(seed) {
    var beenQ = T.questions.find(function (q) { return q.type === "multi"; });
    var picked = ((beenQ && state.answers[beenQ.id]) || []).map(function (i) { return beenQ.options[i]; }).slice(0, 7);
    var out = [], seen = {};
    picked.forEach(function (o, i) {
      out.push({ label: o.label, joke: o.joke || T.scan.beenJokes[i % T.scan.beenJokes.length] });
      seen[o.label] = 1;
    });
    T.scan.always.forEach(function (o) { if (!seen[o.label]) { out.push(o); seen[o.label] = 1; } });
    T.scan.decoys.slice().sort(function (a, b) { return hash(a.label + seed) - hash(b.label + seed); }).forEach(function (d) {
      if (out.length < 14 && !seen[d.label]) { out.push(d); seen[d.label] = 1; }
    });
    return out;
  }

  function tween(node, from, to, ms) {
    var t0 = performance.now();
    function step(t) {
      var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      node.textContent = Math.round(from + (to - from) * e).toLocaleString();
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function fakeName(seed) {
    var a = "abcdefghiklmnoprstuvy", s = "", n = 6 + (seed % 5);
    for (var i = 0; i < n; i++) s += a[hash(seed + ":" + i) % a.length];
    return s.charAt(0).toUpperCase() + s.slice(1) + " " + a[seed % a.length].toUpperCase() + a.slice(0, 3 + (seed % 3));
  }

  async function scan() {
    var p = computeProfile();
    var el = screen("scr-scan", [
      '<div class="brand small">' + helix() + "<span>Travel DNA</span></div>",
      "<h2>Matching <em>" + esc(state.name) + "</em>…</h2>",
      '<div class="counter"><b>' + T.scan.total.toLocaleString() + "</b><span>destinations left</span></div>",
      '<div class="status">Reading your answers…</div>',
      '<ul class="elims"></ul>',
      '<div class="finalists"></div>'
    ].join(""));
    var counter = el.querySelector(".counter b"), status = el.querySelector(".status"), list = el.querySelector(".elims");
    var elims = eliminations(p.seed), remaining = T.scan.total;
    await sleep(1000);
    for (var i = 0; i < elims.length; i++) {
      if (state.stage !== "scan" || !el.isConnected) return;
      var e = elims[i], li = document.createElement("li");
      li.innerHTML = '<span class="x">✕</span><span class="nm">' + esc(e.label) + '</span><span class="why">' + esc(e.joke) + "</span>";
      list.prepend(li);
      while (list.children.length > 5) list.lastChild.remove();
      requestAnimationFrame(function (n) { return function () { n.classList.add("in"); }; }(li));
      var target = Math.max(3, Math.round(T.scan.total * Math.pow(1 - (i + 1) / elims.length, 2.2)));
      tween(counter, remaining, target, 500);
      remaining = target;
      if (i % 3 === 0) status.textContent = T.scan.statuses[(i / 3) % T.scan.statuses.length];
      await sleep(i < 4 ? 1000 : 640);
    }
    tween(counter, remaining, 3, 400);
    status.textContent = "Down to 3 finalists…";
    list.classList.add("fade");
    var fin = el.querySelector(".finalists");
    var rows = [["Finalist", p.match - 9 - (p.seed % 31) / 10], ["Finalist", p.match - 3 - (p.seed % 23) / 10], ["Your match", p.match]];
    fin.innerHTML = rows.map(function (r, i) {
      return '<div class="fin' + (i === 2 ? " top" : "") + '" style="--d:' + i * 0.35 + 's"><span class="lbl">' + r[0] + '</span><span class="blur">' + fakeName(p.seed + i) +
        '</span><span class="pct">' + r[1].toFixed(1) + '%</span><span class="meter"><i style="--w:' + r[1] + '%"></i></span></div>';
    }).join("");
    requestAnimationFrame(function () { requestAnimationFrame(function () { fin.classList.add("in"); }); });
    await sleep(2800);
    if (state.stage !== "scan" || !el.isConnected) return;
    status.textContent = "Match locked.";
    el.classList.add("locked");
    await sleep(1200);
    if (state.stage === "scan" && el.isConnected) go("profile");
  }

  function profile() {
    var p = computeProfile();
    var el = screen("scr-profile", [
      '<p class="kicker">' + esc(state.name) + ", your Travel DNA is</p>",
      '<h1 class="arche">' + esc(p.arche.name) + "</h1>",
      '<p class="arche-desc">' + esc(p.arche.desc) + "</p>",
      '<div class="dna">' + p.order.map(function (k, i) {
        return '<div class="dna-row"><span class="k">' + esc(T.categories[k]) + '</span><span class="track"><i style="--w:' + p.pct[k] + "%;--c:var(--cat-" + k + ");--d:" + i * 0.12 + 's"></i></span><span class="v">' + p.pct[k] + "%</span></div>";
      }).join("") + "</div>",
      '<div class="match"><div class="ring" style="--m:' + p.match + '"><b>' + p.match.toFixed(1) + "%</b><span>match</span></div>",
      "<p>match with your destination.<br><strong>It’s one tap away.</strong></p></div>",
      '<button class="btn primary">Reveal my destination</button>'
    ].join(""));
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("in"); }); });
    el.querySelector(".btn").onclick = function () { go("result"); };
  }

  function fitText(node, max) {
    var size = parseFloat(getComputedStyle(node).fontSize);
    while (node.scrollWidth > max && size > 20) { size -= 3; node.style.fontSize = size + "px"; }
  }

  function guideHead(kicker, title) { return '<span class="g-k">' + fmt(kicker) + "</span><h2>" + fmt(title) + "</h2>"; }
  function picOf(ids, cls) { var id = first(ids); return id ? '<img' + (cls ? ' class="' + cls + '"' : "") + ' src="' + img(id) + '" alt="" loading="lazy">' : ""; }

  function result() {
    var p = computeProfile(), g = TD.slide;
    var hero = g("hero") || {}, mosaic = g("mosaic"), pitch = g("pitch"), stats = g("stats"), stay = g("stay"),
      cards = g("cards"), crowd = g("everyone"), budget = g("budget"), close = g("close");
    var heroId = first(hero.img || T.heroImg), closeId = first(close && close.img);
    var picked = T.questions.filter(function (q) { return q.type === "photo"; })
      .map(function (q) { var o = q.options[state.answers[q.id]]; return o && first(o.img); }).filter(Boolean);
    var suspense = !state.revealed;

    var html = [
      suspense ? '<div class="r-suspense"><span>And your destination is…</span></div>' : "",
      '<section class="r-hero">' + (heroId ? '<img class="r-bg" src="' + img(heroId) + '" alt="">' : '<div class="r-bg r-fallback"></div>'),
      '<div class="r-hero-in"><p class="r-k">' + esc(state.name) + ", you’re going to</p>",
      '<h1 class="shout giant">' + esc(T.shout) + "</h1>",
      '<p class="r-d">' + fmt(hero.sub || T.destination) + '</p><p class="r-dates">' + esc(T.dates) + "</p>",
      '<div class="r-pills"><span>' + p.match.toFixed(1) + "% match</span><span>" + esc(p.arche.name) + "</span></div></div>",
      '<a class="r-scroll" href="#why">See your trip ↓</a></section>',

      '<section class="g-sec" id="why">' + guideHead("Why it’s you", "Built from *your* answers") + '<div class="reasons">' + p.reasons.map(function (o) {
        var id = first(o.img);
        return '<article class="reason">' + (id ? '<img src="' + img(id) + '" alt="" loading="lazy">' : '<span class="emo">' + (o.emoji || "✦") + "</span>") +
          "<div><h3>" + esc(o.why.title) + "</h3><p>" + esc(o.why.text) + "</p></div></article>";
      }).join("") + "</div></section>",

      mosaic && picked.length > 1 ? '<section class="g-sec r-mosaic"><span class="g-k">Plot twist</span><p class="r-twist">' + fmt(mosaic.text) + '</p><div class="mosaic-grid' +
        (picked.length % 2 ? " odd" : "") + '">' + picked.map(function (id) { return '<img src="' + img(id) + '" alt="" loading="lazy">'; }).join("") + "</div></section>" : "",

      pitch ? '<section class="g-sec">' + guideHead(pitch.kicker, pitch.title) + picOf(pitch.img, "g-banner") + "<p>" + fmt(pitch.text) + "</p></section>" : "",
      stats ? '<section class="g-sec">' + guideHead(stats.kicker, stats.title) + picOf(stats.img, "g-banner") + '<div class="g-stats">' + stats.items.map(function (s) {
        return "<div><b>" + fmt(s.big) + "</b><span>" + fmt(s.small) + "</span></div>";
      }).join("") + "</div></section>" : "",
      stay ? '<section class="g-sec">' + guideHead(stay.kicker, stay.title) + stay.items.map(function (s) {
        return '<article class="g-card">' + picOf(s.img) + '<div><span class="g-tag">' + fmt(s.tag) + "</span><h3>" + fmt(s.title) + "</h3><p>" + fmt(s.text) + "</p></div></article>";
      }).join("") + "</section>" : "",
      '<section class="g-sec">' + guideHead("Day by day", "The *itinerary*") + TD.slides("day").map(function (s) {
        return '<article class="g-day">' + picOf(s.img) + '<div class="g-day-in"><span class="g-tag">Day ' + s.n + " · " + fmt(s.date) + "</span><h3>" + fmt(s.title) + "</h3><ul>" +
          s.bullets.map(function (b) { return "<li>" + fmt(b) + "</li>"; }).join("") + "</ul>" +
          (s.splits ? s.splits.map(function (x) { return '<p class="g-split"><b>' + fmt(x.who) + "</b> " + fmt(x.what) + "</p>"; }).join("") : "") + "</div></article>";
      }).join("") + "</section>",
      cards ? '<section class="g-sec">' + guideHead(cards.kicker, cards.title) + cards.items.map(function (c) {
        return '<article class="g-card">' + picOf(c.img) + "<div><h3>" + fmt(c.title) + "</h3><p>" + fmt(c.text) + "</p></div></article>";
      }).join("") + "</section>" : "",
      crowd ? '<section class="g-sec">' + guideHead(crowd.kicker, crowd.title) + crowd.groups.map(function (gr) {
        return '<div class="g-crowd"><span class="emo">' + gr.emoji + "</span><div><h3>" + fmt(gr.who) + "</h3><p>" + gr.items.map(fmt).join(" · ") + "</p></div></div>";
      }).join("") + "</section>" : "",
      budget ? '<section class="g-sec">' + guideHead(budget.kicker, budget.title) + '<p class="g-sub">' + fmt(budget.sub) + "</p>" +
        '<table class="g-budget"><thead><tr><th></th><th>Cozy</th><th>Splurge</th></tr></thead><tbody>' + T.budget.groups.map(function (gr) {
          return '<tr class="grp"><th colspan="3">' + fmt(gr.name) + "</th></tr>" + gr.items.map(function (it) {
            return "<tr><td>" + fmt(it.label) + "</td><td>" + money(it.lo) + "</td><td>" + money(it.hi) + "</td></tr>";
          }).join("");
        }).join("") + "</tbody><tfoot><tr><td>All in</td><td>" + money(TD.budgetLo) + "</td><td>" + money(TD.budgetHi) + "</td></tr></tfoot></table>" +
        '<p class="g-sub">' + fmt(budget.note) + '</p><p class="g-fine">' + fmt(budget.fine) + "</p></section>" : "",
      close ? '<section class="r-close">' + (closeId ? '<img class="r-bg" src="' + img(closeId) + '" alt="" loading="lazy">' : '<div class="r-bg r-fallback"></div>') +
        '<div class="r-close-in"><span class="g-k">' + fmt(close.kicker) + '</span><span class="shout">' + esc(T.shout) + '</span><p class="r-dates">' + fmt(close.dates) +
        '</p><p class="r-cta">' + fmt(close.cta) + "</p></div></section>" : "",
      '<footer class="foot"><button class="link credits">Photo credits</button><button class="link restart">Start over</button></footer>'
    ].join("");

    var el = screen("scr-result" + (suspense ? " suspense" : ""), html);
    var giant = el.querySelector(".giant");
    var fit = function () { fitText(giant, el.querySelector(".r-hero-in").clientWidth - 40); };
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    el.querySelector(".r-scroll").onclick = function (e) { e.preventDefault(); el.querySelector("#why").scrollIntoView({ behavior: "smooth" }); };
    bindFoot(el);
    revealOnScroll(el);

    function boom() {
      el.classList.remove("suspense");
      el.classList.add("revealed");
      if (window.FX) FX.burst(Object.assign({}, T.confetti, { origin: { x: innerWidth / 2, y: innerHeight * 0.62 }, count: 70, rain: 2400 }));
      if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
    }
    if (suspense) {
      state.revealed = true;
      save();
      setTimeout(boom, 1900);
    } else {
      el.classList.add("revealed");
    }
  }

  function revealOnScroll(el) {
    var items = el.querySelectorAll(".g-sec > h2, .reason, .r-mosaic img, .g-banner, .g-stats > div, .g-card, .g-day, .g-crowd, .g-budget, .r-close-in");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (n, i) { n.classList.add("rv"); n.style.setProperty("--rv", (i % 4) * 0.06 + "s"); io.observe(n); });
  }

  function bindFoot(el) {
    el.querySelector(".credits").onclick = showCredits;
    var restart = el.querySelector(".restart");
    restart.onclick = function () {
      if (restart.dataset.armed) { localStorage.removeItem(KEY); state = fresh(); render(); return; }
      restart.dataset.armed = "1";
      restart.textContent = "Tap again to start over";
    };
  }

  function showCredits() {
    var ov = document.createElement("div");
    ov.className = "credits-ov";
    ov.innerHTML = '<div class="credits-box"><h3>Photo credits</h3><p>All photos from Wikimedia Commons, used under their free licenses.</p><ul>' +
      Object.keys(CR).map(function (id) {
        var c = CR[id];
        return '<li><a href="' + esc(c.source) + '" target="_blank" rel="noopener">' + esc(c.title) + "</a> · " + esc(c.author) + " · " + esc(c.license) + "</li>";
      }).join("") + '</ul><button class="btn">Close</button></div>';
    ov.querySelector(".btn").onclick = function () { ov.remove(); };
    document.body.appendChild(ov);
  }

  var screens = { intro: intro, question: question, scan: scan, profile: profile, result: result };

  function render() {
    if (!screens[state.stage] || (state.stage !== "intro" && !state.name)) state = fresh();
    document.body.dataset.stage = state.stage;
    screens[state.stage]();
  }

  preload();
  render();
})();
