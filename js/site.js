(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var AREA_COLOR = { llm: "var(--c-ai)", cv: "var(--c-cv)", ml: "var(--c-ml)", data: "var(--c-data)", viz: "var(--c-viz)", sys: "var(--c-sys)" };
  var areaLabel = {}; D.areas.forEach(function (a) { areaLabel[a.id] = a.label; });

  /* ---------- theme ---------- */
  function currentTheme() {
    var t = document.documentElement.getAttribute("data-theme");
    return t || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  $("#themeBtn").addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("ld-theme", next); } catch (e) {}
  });

  /* ---------- poster hall ---------- */
  var P = D.projects;
  $("#factCount").textContent = P.length;
  var state = { area: "all" };

  $("#chips").innerHTML = D.areas.map(function (a) {
    var n = a.id === "all" ? P.length : P.filter(function (p) { return p.areas.indexOf(a.id) > -1; }).length;
    return '<button class="chip" type="button" data-area="' + a.id + '" aria-pressed="' + (a.id === "all") + '">' + esc(a.label) + "<small>" + n + "</small></button>";
  }).join("");

  var tilts = [-1.4, 0.9, -0.6, 1.3, -1.1, 0.5, 1.0, -0.8, 0.4, -1.3, 0.8, -0.4];
  function figLabel(p) { return p.figure === "data" ? "Fig. 1: data from the project" : "Fig. 1: illustration"; }
  $("#posterList").innerHTML = P.map(function (p, i) {
    var main = p.areas[0];
    return '<li data-id="' + p.id + '"><button class="poster" type="button" data-open="' + p.id + '" style="--tilt:' + tilts[i % tilts.length] + "deg;--pin:" + AREA_COLOR[main] + '">' +
      '<span class="pin" aria-hidden="true"></span>' +
      '<span class="poster-band"><span class="area"><i></i>' + esc(areaLabel[main]) + "</span><span>" + esc(p.when) + "</span></span>" +
      "<h3>" + esc(p.title) + "</h3>" +
      '<span class="sub">' + esc(p.subtitle) + "</span>" +
      '<span class="figure">' + window.drawCover(p.cover) + "</span>" +
      '<span class="figcap"><span>' + figLabel(p) + "</span><span>" + esc(p.team) + "</span></span>" +
      '<span class="key"><span class="pstamp"><small>Visited</small><b>' + (i < 9 ? "0" : "") + (i + 1) + '</b></span><b>' + esc(p.key.big) + "</b><span>" + esc(p.key.label) + "</span></span>" +
      "</button></li>";
  }).join("");

  /* ---------- live covers: play on first view, replay on hover, tilt toward the cursor ---------- */
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var posterBtns = document.querySelectorAll(".poster");
  function play(b) { b.classList.remove("live"); void b.offsetWidth; b.classList.add("live"); b._played = Date.now(); }
  if (!still && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { play(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.3 });
    posterBtns.forEach(function (b) { b.classList.add("armed"); io.observe(b); });
  }
  posterBtns.forEach(function (b) {
    if (still) return;
    b.addEventListener("pointerenter", function () { if (Date.now() - (b._played || 0) > 1600) play(b); });
    if (!finePointer) return;
    b.addEventListener("pointermove", function (e) {
      var r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      b.style.setProperty("--ry", ((x - 0.5) * 12).toFixed(2) + "deg");
      b.style.setProperty("--rx", ((0.5 - y) * 9).toFixed(2) + "deg");
      b.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      b.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      b.classList.add("tilting");
    });
    b.addEventListener("pointerleave", function () { b.classList.remove("tilting"); });
  });

  /* ---------- poster passport: each opened poster earns a stamp ---------- */
  var PP_KEY = "ld-passport", stamps = [];
  try { stamps = JSON.parse(localStorage.getItem(PP_KEY) || "[]").filter(function (id) { return P.some(function (x) { return x.id === id; }); }); } catch (err) { stamps = []; }
  var pill = $("#ppPill");
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function complete() { return stamps.length === P.length; }
  var justStamped = [];
  function drawPassport() {
    posterBtns.forEach(function (btn) { btn.classList.toggle("visited", stamps.indexOf(btn.dataset.open) > -1); });
    var n = stamps.length, done = complete();
    pill.hidden = n === 0;
    pill.classList.toggle("done", done);
    pill.querySelector(".ring").style.setProperty("--p", Math.round(n / P.length * 100));
    $("#ppPillNum").textContent = n;
    $("#ppPillText").textContent = done ? "All 12 stamped. Let's talk" : n + " of " + P.length + " posters stamped";
    pill.setAttribute("aria-label", done ? "All posters stamped. Show my contact card." : n + " of " + P.length + " posters stamped. Go to the next unread poster.");
  }
  function stampPoster(p) {
    if (stamps.indexOf(p.id) > -1) return false;
    stamps.push(p.id);
    try { localStorage.setItem(PP_KEY, JSON.stringify(stamps)); } catch (err) { /* storage off: stamps last for this visit */ }
    justStamped.push(p.id);
    drawPassport();
    pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump");
    $("#ppLive").textContent = complete() ? "Passport complete: all " + P.length + " posters stamped." : "Passport stamped: " + stamps.length + " of " + P.length + " posters.";
    if (complete()) confetti();
    return true;
  }
  // The counter leads to the next poster not yet read; once all are stamped it flips the badge to "Let's talk".
  pill.addEventListener("click", function () {
    var how = still ? "auto" : "smooth";
    if (complete()) {
      window.scrollTo({ top: 0, behavior: how });
      setTimeout(function () { if (!badge.classList.contains("flipped")) flip(); badge.focus({ preventScroll: true }); }, still ? 0 : 650);
      return;
    }
    if (state.area !== "all") $('.chip[data-area="all"]').click();
    var next = [].filter.call(posterBtns, function (btn) { return stamps.indexOf(btn.dataset.open) < 0; })[0];
    next.scrollIntoView({ behavior: how, block: "center" });
    setTimeout(function () { next.focus({ preventScroll: true }); if (!still) play(next); }, still ? 0 : 500);
  });
  function confetti() {
    if (still) return;
    var cv = document.createElement("canvas"), ctx = cv.getContext("2d"), dpr = window.devicePixelRatio || 1;
    cv.className = "confetti"; cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; document.body.appendChild(cv); ctx.scale(dpr, dpr);
    var cs = getComputedStyle(document.documentElement), cols = ["--accent", "--c-ml", "--c-ai", "--c-cv", "--c-data", "--c-sys", "--c-viz", "--c-res"].map(function (v) { return cs.getPropertyValue(v).trim(); });
    var bits = [];
    for (var i = 0; i < 180; i++) bits.push({ x: innerWidth / 2 + (Math.random() - .5) * 160, y: innerHeight * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4,
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: cols[i % cols.length] });
    var t0 = performance.now();
    (function frame(now) {
      var k = (now - t0) / 2800; ctx.clearRect(0, 0, innerWidth, innerHeight);
      bits.forEach(function (b) { b.vy += .32; b.vx *= .99; b.x += b.vx; b.y += b.vy; b.a += b.va;
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k * k); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.fillStyle = b.c; ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore(); });
      if (k < 1) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }
  drawPassport();

  $("#chips").addEventListener("click", function (e) {
    var c = e.target.closest(".chip"); if (!c) return;
    state.area = c.dataset.area;
    document.querySelectorAll(".chip").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.area === state.area); });
    document.querySelectorAll("#posterList li").forEach(function (li) {
      var p = P.filter(function (x) { return x.id === li.dataset.id; })[0];
      li.hidden = state.area !== "all" && p.areas.indexOf(state.area) < 0;
    });
  });

  /* ---------- poster viewer ---------- */
  var viewer = $("#viewer"), body = $("#vBody"), lastFocus = null, current = -1;
  function visible() { return P.filter(function (p) { return state.area === "all" || p.areas.indexOf(state.area) > -1; }); }
  function render(p) {
    var list = visible(), idx = list.indexOf(p);
    $("#vCount").textContent = "Poster " + (idx + 1) + " of " + list.length;
    var main = p.areas[0];
    viewer.querySelector(".sheet").style.setProperty("--pin", AREA_COLOR[main]);
    var fresh = stampPoster(p), num = P.indexOf(p) + 1;
    body.innerHTML =
      '<div class="sheet-fig live">' +
      '<div class="figure">' + window.drawCover(p.cover) + '</div>' +
      '<div class="figcap"><span>' + figLabel(p) + "</span></div>" +
      '<div class="key"><div class="stamp' + (fresh ? " fresh" : "") + '" aria-hidden="true"><small>Poster</small><b>' + pad(num) + '</b><small>' + (fresh ? "stamped" : "visited") + "</small></div>" +
      "<b>" + esc(p.key.big) + "</b><span>" + esc(p.key.label) + "</span></div>" +
      (fresh && complete() ? '<div class="pp-done"><b>All 12 posters stamped!</b>You read every poster, thanks for sticking around. <a href="mailto:latikadekate16@gmail.com">Let\'s talk</a>.</div>' : "") + "</div>" +
      '<div class="sheet-text"><span class="area"><i></i>' + p.areas.map(function (a) { return esc(areaLabel[a]); }).join(", ") + "</span>" +
      '<h2 id="vTitle">' + esc(p.title) + '</h2><p class="sub">' + esc(p.subtitle) + "</p>" +
      '<div class="meta"><span>' + esc(p.when) + "</span><span>" + esc(p.context) + "</span><span>" + esc(p.team) + "</span></div>" +
      "<h4>Abstract</h4><p class=\"abs\">" + esc(p.abstract) + "</p>" +
      '<h4>What I did</h4><ul class="did">' + p.did.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
      '<h4>Built with</h4><div class="tools">' + p.tools.map(function (t) { return '<span class="tool">' + esc(t) + "</span>"; }).join("") + "</div>" +
      (p.note ? '<p class="note">' + esc(p.note) + "</p>" : "") +
      (p.links.length ? '<div class="actions">' + p.links.map(function (l, i) { return '<a class="btn' + (i ? "" : " primary") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</div>" : "") +
      "</div>";
    viewer.querySelector(".sheet").scrollTop = 0;
    current = P.indexOf(p);
  }
  function openPoster(id) {
    var p = P.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    if (visible().indexOf(p) < 0) { state.area = "all"; $('.chip[data-area="all"]').click(); }
    lastFocus = document.activeElement;
    render(p);
    viewer.classList.add("open"); viewer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#vClose").focus();
  }
  function closePoster() {
    justStamped.forEach(function (id) {
      var st = document.querySelector('.poster[data-open="' + id + '"] .pstamp');
      if (st) { st.classList.remove("new"); void st.offsetWidth; st.classList.add("new"); }
    });
    justStamped = [];
    viewer.classList.remove("open"); viewer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function stepPoster(d) {
    var list = visible(), i = list.indexOf(P[current]);
    render(list[(i + d + list.length) % list.length]);
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); openPoster(o.dataset.open); }
  });
  $("#vClose").addEventListener("click", closePoster);
  $("#vPrev").addEventListener("click", function () { stepPoster(-1); });
  $("#vNext").addEventListener("click", function () { stepPoster(1); });
  viewer.addEventListener("click", function (e) { if (e.target === viewer) closePoster(); });
  document.addEventListener("keydown", function (e) {
    if (!viewer.classList.contains("open")) return;
    if (e.key === "Escape") closePoster();
    if (e.key === "ArrowRight") stepPoster(1);
    if (e.key === "ArrowLeft") stepPoster(-1);
    if (e.key === "Tab") { // keep focus inside the sheet
      var f = viewer.querySelectorAll("button, a[href]"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- logos, roles, background ---------- */
  function plate(x, alt) {
    if (x.logo) return '<div class="plate ' + (x.logoBg || "light") + '"><img src="' + esc(x.logo) + '" alt="' + esc(alt) + '" loading="lazy"></div>';
    if (x.initials) return '<div class="plate initials" aria-hidden="true">' + esc(x.initials) + "</div>";
    if (x.icon === "design") return '<div class="plate icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14M8 20V9l4-5 4 5v11M8 13h8M12 4v16"/></svg></div>';
    return "";
  }
  var still2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TRACK = { "Research": "var(--accent)", "Analytics": "var(--c-data)", "Machine learning": "var(--c-ml)", "Community": "var(--c-ai)" };
  var chevron = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  /* Experience as a conference program: each role is a session with notes you can open. */
  function program(el, list, prefix) {
    el.innerHTML = '<div class="program-head"><b>Program</b><span>' + esc(el.dataset.name) + " · " + list.length + (list.length > 1 ? " sessions" : " session") + "</span></div>" +
      '<ol class="sessions">' + list.map(function (r, i) {
        var id = prefix + i, open = i === 0;
        return '<li class="session' + (open ? " open" : "") + '" style="--tc:' + (TRACK[r.track] || "var(--accent)") + '">' +
          '<div class="slot"><b>' + esc(r.slot.big) + "</b><span>" + esc(r.slot.small) + "</span></div>" +
          '<div class="rail" aria-hidden="true"><i></i></div>' +
          '<div class="sess-body"><div class="sess-top"><span class="track">' + esc(r.track) + '</span><span class="room">' + esc(r.where) + "</span></div>" +
          "<h3>" + esc(r.role) + '</h3><p class="org">' + esc(r.org) + "</p>" +
          '<button class="notes-btn" type="button" aria-expanded="' + open + '" aria-controls="' + id + '"><span>' + (open ? "Hide session notes" : "Session notes") + "</span>" + chevron + "</button>" +
          '<div class="notes" id="' + id + '"><div><ul>' + r.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
          (r.tools && r.tools.length ? '<div class="tools">' + r.tools.map(function (t) { return '<span class="tool">' + esc(t) + "</span>"; }).join("") + "</div>" : "") + "</div></div></div>" +
          '<div class="sess-logo">' + plate(r, r.org + " logo") + "</div></li>";
      }).join("") + "</ol>";
  }
  program($("#roles"), D.experience, "exp");
  program($("#leadership"), D.leadership, "lead");
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".session .notes-btn"); if (!btn) return;
    var li = btn.closest(".session"), on = !li.classList.contains("open");
    li.classList.toggle("open", on); btn.setAttribute("aria-expanded", on);
    btn.querySelector("span").textContent = on ? "Hide session notes" : "Session notes";
  });

  /* Education as diploma cards with a wax-seal logo and a GPA that counts up. */
  function seal(e) {
    var pts = "", n = 24;
    for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n, r = i % 2 ? 41 : 46; pts += (50 + r * Math.cos(a)).toFixed(1) + "," + (50 + r * Math.sin(a)).toFixed(1) + " "; }
    return '<div class="seal" aria-hidden="true"><svg viewBox="0 0 100 130"><path d="M34 70 L24 126 L36 116 L44 128 L52 74z" class="tail"/><path d="M66 70 L76 126 L64 116 L56 128 L48 74z" class="tail"/>' +
      '<polygon points="' + pts + '" class="burst"/><circle cx="50" cy="50" r="37" class="ring"/></svg>' +
      '<span class="seal-logo ' + (e.logoBg || "light") + '"><img src="' + esc(e.logo) + '" alt="" loading="lazy"></span></div>';
  }
  $("#education").innerHTML = D.education.map(function (e, i) {
    var gpa = e.gpa.split(" / ");
    return '<article class="diploma">' +
      '<p class="dip-kicker">' + esc(e.level) + "</p>" +
      "<h4>" + esc(e.field) + "</h4>" + (e.major ? '<p class="dip-major">' + esc(e.major) + "</p>" : "") + '<p class="dip-school">' + esc(e.school) + "</p>" +
      '<p class="dip-when">' + esc(e.when) + " · " + esc(e.place) + "</p>" +
      '<div class="dip-foot"><div class="dip-gpa"><span class="sr-only">GPA ' + esc(e.gpa) + '</span><b aria-hidden="true" data-to="' + esc(gpa[0]) + '">' + esc(gpa[0]) + '</b><span aria-hidden="true">/ ' + esc(gpa[1]) + " GPA</span></div>" + seal(e) + "</div>" +
      (e.note ? '<p class="dip-note">' + esc(e.note) + "</p>" : "") +
      (e.courses.length ? '<button class="notes-btn scroll-btn" type="button" aria-expanded="true" aria-controls="courses' + i + '"><span>Hide coursework</span>' + chevron + "</button>" +
        '<div class="scroll open" id="courses' + i + '"><div><div class="courses">' + e.courses.map(function (c, k) { return '<span class="tool" style="--k:' + k + '">' + esc(c) + "</span>"; }).join("") + "</div></div></div>" : "") +
      "</article>";
  }).join("");
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".scroll-btn"); if (!btn) return;
    var box = document.getElementById(btn.getAttribute("aria-controls")), on = !box.classList.contains("open");
    box.classList.toggle("open", on); btn.setAttribute("aria-expanded", on);
    btn.querySelector("span").textContent = on ? "Hide coursework" : "Show coursework (" + box.querySelectorAll(".tool").length + " courses)";
  });
  function countUp(el) {
    var to = parseFloat(el.dataset.to), t0 = performance.now(), dur = 1300;
    (function f(now) { var k = Math.min(1, (now - t0) / dur), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = v.toFixed(2); if (k < 1) requestAnimationFrame(f); })(t0);
  }
  if (!still2 && "IntersectionObserver" in window) {
    var dipIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var card = en.target; dipIO.unobserve(card); card.classList.add("in");
        countUp(card.querySelector(".dip-gpa b"));
        var sc = card.querySelector(".scroll"); if (sc) setTimeout(function () { sc.classList.add("open"); }, 700);
      });
    }, { threshold: 0.45 });
    document.querySelectorAll(".diploma").forEach(function (c) {
      c.classList.add("armed"); c.querySelector(".dip-gpa b").textContent = "0.00";
      var sc = c.querySelector(".scroll"); if (sc) sc.classList.remove("open");
      dipIO.observe(c);
    });
  }

  /* Recognition as prize ribbons: pick one to read about it. */
  function rosette(r) {
    var bumps = "", pleats = "", n = 26;
    for (var i = 0; i < n; i++) {
      var a = 2 * Math.PI * i / n;
      bumps += '<circle cx="' + (70 + 57 * Math.cos(a)).toFixed(1) + '" cy="' + (70 + 57 * Math.sin(a)).toFixed(1) + '" r="9"/>';
      pleats += '<line x1="' + (70 + 42 * Math.cos(a)).toFixed(1) + '" y1="' + (70 + 42 * Math.sin(a)).toFixed(1) + '" x2="' + (70 + 62 * Math.cos(a)).toFixed(1) + '" y2="' + (70 + 62 * Math.sin(a)).toFixed(1) + '"/>';
    }
    return '<svg viewBox="0 0 140 220" aria-hidden="true">' +
      '<path class="tail" d="M56 112 L30 214 L45 200 L58 216 L80 118z"/><path class="tail t2" d="M84 112 L110 214 L95 200 L82 216 L60 118z"/>' +
      '<g class="petals"><circle cx="70" cy="70" r="58"/>' + bumps + '</g><g class="pleats">' + pleats + "</g>" +
      '<circle cx="70" cy="70" r="42" class="inner"/><circle cx="70" cy="70" r="35" class="core ' + (r.logoBg || "light") + '"/></svg>';
  }
  var designIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14M8 20V9l4-5 4 5v11M8 13h8M12 4v16"/></svg>';
  $("#recognition").innerHTML = D.recognition.map(function (r, i) {
    return '<button class="ribbon' + (i === 0 ? " on" : "") + '" type="button" aria-pressed="' + (i === 0) + '" data-i="' + i + '" style="--rc:' + r.color + ";--i:" + i + '">' +
      '<span class="hang"><span class="pin" aria-hidden="true"></span>' + rosette(r) +
      '<span class="r-logo">' + (r.logo ? '<img src="' + esc(r.logo) + '" alt="" loading="lazy">' : designIcon) + "</span></span>" +
      '<span class="r-label"><b>' + esc(r.short) + "</b><small>" + esc(r.year) + "</small></span></button>";
  }).join("");
  function showRibbon(i) {
    var r = D.recognition[i];
    document.querySelectorAll(".ribbon").forEach(function (b) { var on = +b.dataset.i === i; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $("#ribbonDetail").style.setProperty("--rc", r.color);
    $("#ribbonDetail").innerHTML = '<span class="rd-year">' + esc(r.year) + "</span><h4>" + esc(r.title) + "</h4><p>" + esc(r.text) + "</p>" +
      (r.link ? '<a class="linkish" href="' + esc(r.link.url) + '" target="_blank" rel="noopener">' + esc(r.link.label) + "</a>" : "") +
      (r.open ? '<button class="linkish" type="button" data-open="' + r.open + '">Open the poster</button>' : "");
  }
  showRibbon(0);
  $("#recognition").addEventListener("click", function (e) {
    var b = e.target.closest(".ribbon"); if (!b) return;
    showRibbon(+b.dataset.i);
    if (!still2) { var h = b.querySelector(".hang"); h.classList.remove("wobble"); void h.offsetWidth; h.classList.add("wobble"); }
  });
  if (!still2 && "IntersectionObserver" in window) {
    var board = $("#recognition"); board.classList.add("armed");
    var rIO = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { board.classList.add("in"); rIO.disconnect(); } }, { threshold: 0.35 });
    rIO.observe(board);
  }
  $("#skills").innerHTML = D.skills.map(function (g) {
    return '<div class="skillset"><h4>' + esc(g.group) + '</h4><div class="tools">' + g.items.map(function (t) { return '<span class="tool">' + esc(t) + "</span>"; }).join("") + "</div></div>";
  }).join("");
  $("#familiar").textContent = "Also some familiarity with " + D.familiar.join(" and ") + ".";

  /* ---------- swinging lanyard badge ---------- */
  var swing = $("#swing"), badge = $("#badge"), lanyard = $("#lanyard");
  var strapLen = parseFloat(getComputedStyle(swing).getPropertyValue("--strap-len")) || 150;
  var theta = reduceMotion ? 0 : -0.5, omega = 0, dragging = false, moved = false, lastT = 0, raf = 0;
  var pivotLen = strapLen + 12 + 196; // pivot to badge centre, in px
  var downX = 0, downY = 0, grabOffset = 0;

  function apply() { swing.style.transform = "rotate(" + theta + "rad)"; }
  function tick(ts) {
    raf = 0;
    var dt = lastT ? Math.min(0.033, (ts - lastT) / 1000) : 0.016; lastT = ts;
    if (!dragging) {
      var g = 9.8 / (pivotLen / 260); // tuned so the swing feels physical at this size
      omega += (-g * Math.sin(theta) - 0.9 * omega) * dt;
      theta += omega * dt;
    }
    apply();
    if (dragging || Math.abs(theta) > 0.0015 || Math.abs(omega) > 0.0015) raf = requestAnimationFrame(tick);
    else { theta = 0; omega = 0; apply(); lastT = 0; }
  }
  function kick() { if (!raf) { lastT = 0; raf = requestAnimationFrame(tick); } }

  function pivot() { var r = lanyard.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top }; }
  function angleAt(x, y) { var p = pivot(); return Math.atan2(-(x - p.x), y - p.y); }

  if (!reduceMotion) {
    badge.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.target.closest("a")) return;
      dragging = true; moved = false; downX = e.clientX; downY = e.clientY;
      grabOffset = angleAt(e.clientX, e.clientY) - theta;
      badge.setPointerCapture(e.pointerId); kick();
    });
    badge.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) moved = true;
      var next = Math.max(-1.25, Math.min(1.25, angleAt(e.clientX, e.clientY) - grabOffset));
      omega = (next - theta) / 0.016 * 0.6; theta = next;
      if (moved) $("#badgeHint").style.opacity = "0";
    });
    var end = function () { if (!dragging) return; dragging = false; omega = Math.max(-6, Math.min(6, omega)); kick(); };
    badge.addEventListener("pointerup", end);
    badge.addEventListener("pointercancel", end);
    // one entrance swing on load
    apply(); setTimeout(kick, 350);
  } else { apply(); }

  function flip() {
    var on = !badge.classList.contains("flipped");
    badge.classList.toggle("flipped", on); badge.setAttribute("aria-pressed", on);
    if (!reduceMotion) { omega += on ? 1.2 : -1.2; kick(); }
  }
  badge.addEventListener("click", function (e) {
    if (moved) { moved = false; return; }
    if (e.target.closest("a")) return;
    flip();
  });
  badge.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target === badge) { e.preventDefault(); flip(); } });
})();
