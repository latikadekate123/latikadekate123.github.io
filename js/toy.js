/* Intersection toy: a queue-chasing signal controller whose switches land after an action delay. */
(function () {
  "use strict";
  var canvas = document.getElementById("toyCanvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var MIN_GREEN = 12, YELLOW = 3, HEADWAY = 2, BASE = 0.15, PERIOD = 90, MARGIN = 2;
  var SIM_PER_SEC = 8; // simulated seconds per real second
  var APPROACHES = ["N", "S", "E", "W"];
  var st, seed;

  function rand() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function reset() {
    seed = 48271;
    st = { t: 0, q: { N: [], S: [], E: [], W: [] }, phase: "NS", light: "green", lightT: 0, cmd: null, waits: [], movers: [] };
  }
  var delay = 0;
  function isGreen(a) { return st.light === "green" && ((st.phase === "NS") === (a === "N" || a === "S")); }

  function step() {
    st.t += 1; st.lightT += 1;
    var swing = Math.sin(2 * Math.PI * st.t / PERIOD) * 0.6;
    APPROACHES.forEach(function (a) {
      var rate = BASE * (1 + ((a === "N" || a === "S") ? swing : -swing));
      if (rand() < rate) st.q[a].push({ t: st.t, slot: st.q[a].length + 3 });
      if (isGreen(a) && st.lightT % HEADWAY === 0 && st.q[a].length) {
        var car = st.q[a].shift();
        st.waits.push(st.t - car.t);
        st.movers.push({ a: a, p: 0 });
      }
    });
    if (st.waits.length > 60) st.waits.splice(0, st.waits.length - 60);
    if (st.light === "yellow" && st.lightT >= YELLOW) { st.phase = st.phase === "NS" ? "EW" : "NS"; st.light = "green"; st.lightT = 0; }
    var ns = st.q.N.length + st.q.S.length, ew = st.q.E.length + st.q.W.length;
    if (!st.cmd && st.light === "green" && st.lightT >= MIN_GREEN) {
      var mine = st.phase === "NS" ? ns : ew, other = st.phase === "NS" ? ew : ns;
      if (other > mine + MARGIN) st.cmd = { at: st.t + delay, to: st.phase === "NS" ? "E-W" : "N-S" };
    }
    if (st.cmd && st.t >= st.cmd.at) { st.cmd = null; if (st.light === "green") { st.light = "yellow"; st.lightT = 0; } }
  }

  /* ---------- drawing ---------- */
  var W = 0, H = 0, dpr = 1, colors = {};
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    ["--bg", "--surface-2", "--line", "--ink", "--ink-2", "--ink-3", "--accent", "--c-sys", "--c-viz", "--surface"].forEach(function (k) { colors[k] = cs.getPropertyValue(k).trim(); });
  }
  function size() {
    var r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); ctx.fill(); }

  function draw() {
    var cx = W / 2, cy = H / 2, road = Math.min(W, H) * 0.22, half = road / 2, lane = road / 4;
    var carL = Math.max(12, road * 0.3), carW = Math.max(8, road * 0.2), gap = carL + 5;
    ctx.clearRect(0, 0, W, H);
    // roads
    ctx.fillStyle = colors["--surface-2"];
    ctx.fillRect(cx - half, 0, road, H); ctx.fillRect(0, cy - half, W, road);
    // lane centre lines
    ctx.strokeStyle = colors["--line"]; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, cy - half); ctx.moveTo(cx, cy + half); ctx.lineTo(cx, H);
    ctx.moveTo(0, cy); ctx.lineTo(cx - half, cy); ctx.moveTo(cx + half, cy); ctx.lineTo(W, cy); ctx.stroke(); ctx.setLineDash([]);
    // stop lines
    ctx.strokeStyle = colors["--ink-3"]; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - half, cy - half - 3); ctx.lineTo(cx, cy - half - 3);       // N approach (west lane)
    ctx.moveTo(cx, cy + half + 3); ctx.lineTo(cx + half, cy + half + 3);       // S approach (east lane)
    ctx.moveTo(cx - half - 3, cy); ctx.lineTo(cx - half - 3, cy + half);       // W approach (south lane)
    ctx.moveTo(cx + half + 3, cy - half); ctx.lineTo(cx + half + 3, cy);       // E approach (north lane)
    ctx.stroke();

    // queued cars
    var maxN = { N: Math.floor((cy - half - 10) / gap), S: Math.floor((H - cy - half - 10) / gap), E: Math.floor((W - cx - half - 10) / gap), W: Math.floor((cx - half - 10) / gap) };
    APPROACHES.forEach(function (a) {
      var q = st.q[a], n = Math.min(q.length, maxN[a]);
      for (var i = 0; i < n; i++) {
        var car = q[i];
        car.slot += (i - car.slot) * 0.2; // ease toward its place in line
        var d = 8 + car.slot * gap;
        var waited = st.t - car.t;
        ctx.fillStyle = waited > 40 ? colors["--c-viz"] : colors["--ink-2"];
        if (a === "N") rr(cx - lane - carW / 2, cy - half - d - carL, carW, carL, 3);
        if (a === "S") rr(cx + lane - carW / 2, cy + half + d, carW, carL, 3);
        if (a === "W") rr(cx - half - d - carL, cy + lane - carW / 2, carL, carW, 3);
        if (a === "E") rr(cx + half + d, cy - lane - carW / 2, carL, carW, 3);
      }
      if (q.length > n) {
        ctx.fillStyle = colors["--ink"]; ctx.font = "600 12px " + getComputedStyle(document.body).fontFamily;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        var label = "+" + (q.length - n);
        if (a === "N") ctx.fillText(label, cx - lane, 10);
        if (a === "S") ctx.fillText(label, cx + lane, H - 10);
        if (a === "W") ctx.fillText(label, 14, cy + lane);
        if (a === "E") ctx.fillText(label, W - 14, cy - lane);
      }
    });
    // cars crossing
    ctx.fillStyle = colors["--accent"];
    st.movers.forEach(function (m) {
      var p = m.p, x, y;
      if (m.a === "N") { x = cx - lane; y = cy - half - carL + p * (H / 2 + half + carL); rr(x - carW / 2, y, carW, carL, 3); }
      if (m.a === "S") { x = cx + lane; y = cy + half - p * (H / 2 + half + carL); rr(x - carW / 2, y, carW, carL, 3); }
      if (m.a === "W") { y = cy + lane; x = cx - half - carL + p * (W / 2 + half + carL); rr(x, y - carW / 2, carL, carW, 3); }
      if (m.a === "E") { y = cy - lane; x = cx + half - p * (W / 2 + half + carL); rr(x, y - carW / 2, carL, carW, 3); }
    });
    // signal heads at each approach's stop line
    var r = Math.max(5, road * 0.075);
    function head(a, x, y) {
      var c = isGreen(a) ? colors["--accent"] : (st.light === "yellow" && ((st.phase === "NS") === (a === "N" || a === "S")) ? colors["--c-sys"] : colors["--c-viz"]);
      ctx.fillStyle = colors["--surface"]; ctx.beginPath(); ctx.arc(x, y, r + 3, 0, 7); ctx.fill();
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    head("N", cx - half - r - 6, cy - half - r - 6);
    head("S", cx + half + r + 6, cy + half + r + 6);
    head("W", cx - half - r - 6, cy + half + r + 6);
    head("E", cx + half + r + 6, cy - half - r - 6);
    // pending command ring in the box
    if (st.cmd && delay > 0) {
      var left = Math.max(0, st.cmd.at - st.t), frac = 1 - left / delay;
      ctx.strokeStyle = colors["--line"]; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, half * 0.55, 0, 7); ctx.stroke();
      ctx.strokeStyle = colors["--c-sys"];
      ctx.beginPath(); ctx.arc(cx, cy, half * 0.55, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2); ctx.stroke();
    }
  }

  /* ---------- stats ---------- */
  var qEl = document.getElementById("statQ"), wEl = document.getElementById("statW"), cEl = document.getElementById("statC");
  function stats() {
    var q = APPROACHES.reduce(function (s, a) { return s + st.q[a].length; }, 0);
    var w = st.waits.length ? st.waits.reduce(function (a, b) { return a + b; }, 0) / st.waits.length : 0;
    qEl.textContent = q; wEl.textContent = Math.round(w) + " s";
    var c;
    if (st.light === "yellow") c = "Switching now";
    else if (st.cmd) c = delay ? "Switch to " + st.cmd.to + " lands in " + Math.max(0, st.cmd.at - st.t) + " s" : "Switching to " + st.cmd.to;
    else c = "Serving " + (st.phase === "NS" ? "N-S" : "E-W");
    cEl.textContent = c;
  }

  /* ---------- loop ---------- */
  var playing = !reduceMotion, visible = true, last = 0, acc = 0, raf = 0;
  function frame(ts) {
    raf = 0;
    if (!last) last = ts;
    var dt = Math.min(0.1, (ts - last) / 1000); last = ts;
    if (playing) {
      acc += dt * SIM_PER_SEC;
      while (acc >= 1) { step(); acc -= 1; }
      st.movers.forEach(function (m) { m.p += dt * 1.4; });
      st.movers = st.movers.filter(function (m) { return m.p < 1; });
      stats();
    }
    draw();
    if (playing && visible && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }

  var playBtn = document.getElementById("toyPlay");
  function syncPlay() {
    playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
    playBtn.querySelector(".i-pause").style.display = playing ? "" : "none";
    playBtn.querySelector(".i-play").style.display = playing ? "none" : "";
  }
  playBtn.addEventListener("click", function () { playing = !playing; syncPlay(); kick(); });
  document.getElementById("toyReset").addEventListener("click", function () { reset(); stats(); kick(); });
  var slider = document.getElementById("delay"), out = document.getElementById("delayOut");
  slider.addEventListener("input", function () {
    delay = +slider.value; out.textContent = delay + " s";
    if (st.cmd) st.cmd.at = Math.max(st.t, st.t + delay - 1);
    kick();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) kick(); }).observe(canvas);
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) kick(); });
  new MutationObserver(function () { readColors(); kick(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (window.ResizeObserver) new ResizeObserver(function () { size(); kick(); }).observe(canvas);

  reset(); readColors(); size();
  // warm up so the first frame already has some traffic
  for (var i = 0; i < 40; i++) step();
  st.movers = [];
  APPROACHES.forEach(function (a) { st.q[a].forEach(function (c, i) { c.slot = i; }); });
  stats(); syncPlay(); draw(); kick();
})();
