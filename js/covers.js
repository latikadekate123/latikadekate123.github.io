/*
  Poster covers, drawn as inline SVG from each project's own results.
  Covers marked "data" plot verified numbers; the rest are illustrations.
  Colors come from CSS variables so every cover follows the light/dark theme.
*/
(function () {
  "use strict";
  var W = 400, H = 250;

  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function gauss(r) { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function t(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 12) + '" fill="' + (o.fill || "var(--ink-2)") + '"' +
      (o.anchor ? ' text-anchor="' + o.anchor + '"' : "") + (o.weight ? ' font-weight="' + o.weight + '"' : "") + (o.cls ? A(o.cls, o.d) : "") +
      ' font-family="var(--body)">' + s + "</text>";
  }
  // Animation hooks: CSS plays these when a poster comes into view (see .live in site.css).
  function A(cls, d) { return ' class="' + cls + '" style="--d:' + (d || 0).toFixed(2) + 's"'; }
  function svg(inner, label) {
    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid meet">' + inner + "</svg>";
  }

  var C = {};

  // Attack success before and after the recommended defenses (dev set, 126 attacks).
  C.redteam = function () {
    var rows = [["Llama 3.1 8B", 28, 10], ["Qwen 2.5 7B", 25, 10]], s = "";
    var x0 = 70, base = 205, scale = 5;
    s += '<line x1="40" y1="' + base + '" x2="370" y2="' + base + '" stroke="var(--line)" stroke-width="2"/>';
    rows.forEach(function (r, i) {
      var gx = x0 + i * 160;
      s += '<rect x="' + gx + '" y="' + (base - r[1] * scale) + '" width="46" height="' + r[1] * scale + '" rx="6" fill="var(--ink-3)" opacity=".55"' + A("a-up", i * .12) + '/>';
      s += '<rect x="' + (gx + 56) + '" y="' + (base - r[2] * scale) + '" width="46" height="' + r[2] * scale + '" rx="6" fill="var(--c-ai)"' + A("a-up", .45 + i * .12) + '/>';
      s += t(gx + 23, base - r[1] * scale - 8, r[1] + "%", { anchor: "middle", weight: 700, fill: "var(--ink)", size: 14, cls: "a-fade", d: .5 });
      s += t(gx + 79, base - r[2] * scale - 8, r[2] + "%", { anchor: "middle", weight: 700, fill: "var(--c-ai)", size: 14, cls: "a-fade", d: .9 });
      s += t(gx + 51, base + 20, r[0], { anchor: "middle", size: 12 });
    });
    s += '<rect x="40" y="18" width="10" height="10" rx="2" fill="var(--ink-3)" opacity=".55"/>' + t(56, 27, "No defenses", { size: 11 });
    s += '<rect x="140" y="18" width="10" height="10" rx="2" fill="var(--c-ai)"/>' + t(156, 27, "Recommended defenses", { size: 11 });
    // shield
    s += '<g' + A("a-pop", 1.0) + '><path d="M352 30 l22 8 v16 c0 14 -10 24 -22 29 c-12 -5 -22 -15 -22 -29 v-16 z" fill="none" stroke="var(--c-ai)" stroke-width="3"/>' +
         '<path d="M342 55 l7 7 l13 -14" fill="none" stroke="var(--c-ai)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>';
    return svg(s, "Bar chart: attack success fell from 28% to 10% on Llama and from 25% to 10% on Qwen");
  };

  // Two overlapping clouds of points (illustration of embedding overlap).
  C.poison = function () {
    var r = rng(7), s = "";
    for (var i = 0; i < 140; i++) {
      var x = 175 + gauss(r) * 52, y = 128 + gauss(r) * 40;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.4" fill="var(--ink-3)" opacity=".55"' + A("a-pop", i / 140 * .5) + '/>';
    }
    for (var j = 0; j < 46; j++) {
      var px = 195 + gauss(r) * 40, py = 120 + gauss(r) * 32;
      s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4" fill="var(--c-ai)"' + A("a-pop", .6 + j / 46 * .5) + '/>';
    }
    s += '<circle cx="40" cy="226" r="4" fill="var(--ink-3)" opacity=".7"/>' + t(50, 230, "clean", { size: 11 });
    s += '<circle cx="100" cy="226" r="4" fill="var(--c-ai)"/>' + t(110, 230, "poisoned", { size: 11 });
    s += '<g' + A("a-fade", 1.2) + '><g transform="translate(300 34)"><rect width="84" height="52" rx="10" fill="var(--surface)" stroke="var(--line)"/>' +
      t(42, 24, "0.527", { anchor: "middle", weight: 800, fill: "var(--ink)", size: 18 }) + t(42, 41, "mean AUC", { anchor: "middle", size: 10 }) + "</g></g>";
    return svg(s, "Illustration: poisoned documents overlap with clean ones");
  };

  // Sim(3) RMSE by masking method (TUM freiburg1_desk).
  C.slam = function () {
    var rows = [["No mask", 16.9], ["Farneback", 2.6], ["PyrLK", 3.21], ["RAFT", 3.34]], s = "";
    var r = rng(3), path = "M20 70", x = 20, y = 70;
    for (var i = 0; i < 36; i++) { x += 10.5; y = 70 + Math.sin(i / 3) * 14 + gauss(r) * 9; path += " L" + x.toFixed(1) + " " + y.toFixed(1); }
    s += '<g' + A("a-wipe", 0) + '><path d="' + path + '" fill="none" stroke="var(--ink-3)" stroke-width="2" opacity=".45" stroke-dasharray="4 4"/></g>';
    s += '<path d="M20 70 C 120 44, 220 98, 398 66" fill="none" stroke="var(--c-cv)" stroke-width="3" opacity=".7" pathLength="1"' + A("a-draw", .5) + '/>';
    var base = 222, sc = 7.2;
    rows.forEach(function (row, i) {
      var bx = 50 + i * 82, h = row[1] * sc;
      s += '<rect x="' + bx + '" y="' + (base - h) + '" width="48" height="' + h + '" rx="6" fill="' + (i ? "var(--c-cv)" : "var(--ink-3)") + '"' + (i ? "" : ' opacity=".55"') + A("a-up", .2 + i * .14) + "/>";
      s += t(bx + 24, base - h - 7, row[1].toFixed(2) + " cm", { anchor: "middle", weight: 700, fill: "var(--ink)", size: 12, cls: "a-fade", d: .6 + i * .14 });
      s += t(bx + 24, base + 17, row[0], { anchor: "middle", size: 11 });
    });
    return svg(s, "Bar chart: Sim(3) RMSE fell from 16.90 cm without masking to 2.60, 3.21 and 3.34 cm");
  };

  // Tissue-like hex tiles behind the ViT vs hybrid comparison.
  C.tissue = function () {
    var r = rng(11), s = "";
    for (var row = 0; row < 7; row++) for (var col = 0; col < 12; col++) {
      var cx = 18 + col * 34 + (row % 2) * 17, cy = 18 + row * 30, k = r();
      var fill = k > .7 ? "var(--c-ai)" : (k > .35 ? "var(--c-ml)" : "var(--surface-2)");
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (6 + r() * 7).toFixed(1) + '" fill="' + fill + '" opacity=".22"' + A("a-pop", (row * 12 + col) / 84 * .6) + '/>';
    }
    var base = 214, rows = [["ViT", 98.2, "var(--c-ml)"], ["Hybrid", 98.3, "var(--c-ai)"]];
    s += '<rect x="40" y="96" width="320" height="140" rx="12" fill="var(--surface)" opacity=".92"/>';
    rows.forEach(function (row, i) {
      var y = 120 + i * 50, w = row[1] / 100 * 230;
      s += t(56, y + 16, row[0], { size: 12, fill: "var(--ink)", weight: 600 });
      s += '<rect x="112" y="' + y + '" width="230" height="22" rx="6" fill="var(--surface-2)"/>';
      s += '<rect x="112" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="6" fill="' + row[2] + '"' + A("a-right", .4 + i * .25) + '/>';
      s += t(334, y + 16, row[1].toFixed(1) + "%", { anchor: "end", weight: 700, fill: "#fff", size: 12, cls: "a-fade", d: 1.1 + i * .25 });
    });
    s += t(200, base + 14, "Fold 1, one run: a 0.1-point gap", { anchor: "middle", size: 11 });
    return svg(s, "Bar chart: ViT 98.2% and hybrid 98.3% accuracy on fold 1");
  };

  // Knowledge-graph illustration.
  C.graph = function () {
    var r = rng(5), n = [], s = "";
    for (var i = 0; i < 22; i++) n.push([30 + r() * 340, 26 + r() * 196]);
    for (var a = 0; a < n.length; a++) for (var b = a + 1; b < n.length; b++) {
      var d = Math.hypot(n[a][0] - n[b][0], n[a][1] - n[b][1]);
      if (d < 92) s += '<line x1="' + n[a][0].toFixed(1) + '" y1="' + n[a][1].toFixed(1) + '" x2="' + n[b][0].toFixed(1) + '" y2="' + n[b][1].toFixed(1) + '" stroke="var(--ink-3)" stroke-opacity=".45" stroke-width="1.4"' + A("a-fade", .3 + (a + b) / 44 * .7) + '/>';
    }
    n.forEach(function (p, i) {
      var hot = i % 5 === 0;
      s += '<g' + (hot ? ' class="l-pulse" style="--d:' + (i * .15).toFixed(2) + 's"' : "") + '><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (hot ? 9 : 5) + '" fill="' + (hot ? "var(--c-data)" : "var(--surface)") + '" stroke="var(--c-data)" stroke-width="2"' + A("a-pop", i * .04) + '/></g>';
    });
    s += '<g' + A("a-fade", 1.1) + '><g transform="translate(16 206)"><rect width="128" height="30" rx="15" fill="var(--surface)" stroke="var(--line)"/>' + t(64, 20, "600+ publications", { anchor: "middle", size: 12, weight: 600, fill: "var(--ink)" }) + "</g></g>";
    return svg(s, "Illustration: a knowledge graph of linked papers");
  };

  // Street grid with batch blocks turning into a stream.
  C.taxi = function () {
    var s = "", r = rng(9);
    for (var x = 20; x < 400; x += 46) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="250" stroke="var(--line)" stroke-width="6"/>';
    for (var y = 20; y < 250; y += 46) s += '<line x1="0" y1="' + y + '" x2="400" y2="' + y + '" stroke="var(--line)" stroke-width="6"/>';
    for (var i = 0; i < 4; i++) s += '<rect x="' + (34 + i * 30) + '" y="96" width="24" height="54" rx="4" fill="var(--c-data)" opacity="' + (.35 + i * .15) + '"' + A("a-up", i * .12) + '/>';
    s += '<path d="M168 123 h40" stroke="var(--ink-2)" stroke-width="3" marker-end="url(#ar)"/>';
    s += '<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="var(--ink-2)"/></marker></defs>';
    s += '<g class="l-flow"><g' + A("a-wipe", .6) + '>';
    for (var j = 0; j < 9; j++) s += '<rect x="' + (226 + j * 18) + '" y="' + (117 + (r() - .5) * 6).toFixed(1) + '" width="10" height="12" rx="3" fill="var(--c-sys)" opacity="' + (1 - j * .08).toFixed(2) + '"/>';
    s += "</g></g>";
    s += '<g transform="translate(16 206)"><rect width="74" height="28" rx="14" fill="var(--surface)" stroke="var(--line)"/>' + t(37, 19, "batch", { anchor: "middle", size: 12, fill: "var(--ink)", weight: 600 }) + "</g>";
    s += '<g transform="translate(300 206)"><rect width="84" height="28" rx="14" fill="var(--surface)" stroke="var(--line)"/>' + t(42, 19, "stream", { anchor: "middle", size: 12, fill: "var(--ink)", weight: 600 }) + "</g>";
    return svg(s, "Illustration: city grid, batch blocks becoming a stream");
  };

  // Load curve with two forecasts and a drift marker.
  C.forecast = function () {
    var r = rng(13), a = "", f1 = "", f2 = "", s = "";
    for (var x = 20; x <= 380; x += 8) {
      var y = 130 - Math.sin(x / 26) * 38 - Math.sin(x / 9) * 8 + gauss(r) * 3;
      if (x <= 220) a += (a ? " L" : "M") + x + " " + y.toFixed(1);
      if (x === 220) { f1 = "M220 " + y.toFixed(1); f2 = f1; }
      if (x > 220) {
        f1 += " L" + x + " " + (y + 6 + gauss(r) * 6).toFixed(1);
        f2 += " L" + x + " " + (y - 8 + gauss(r) * 10).toFixed(1);
      }
    }
    s += '<rect x="220" y="20" width="160" height="200" fill="var(--surface-2)" opacity=".6"/>';
    s += '<path d="' + a + '" fill="none" stroke="var(--ink)" stroke-width="3" pathLength="1"' + A("a-draw", 0) + '/>';
    s += '<g' + A("a-wipe", .9) + '><path d="' + f1 + '" fill="none" stroke="var(--c-ml)" stroke-width="2.5" stroke-dasharray="6 5"/>';
    s += '<path d="' + f2 + '" fill="none" stroke="var(--c-data)" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round"/></g>';
    s += t(230, 40, "forecast", { size: 11 });
    s += '<line x1="20" y1="226" x2="34" y2="226" stroke="var(--c-ml)" stroke-width="3" stroke-dasharray="5 3"/>' + t(40, 230, "ARIMA", { size: 11 });
    s += '<line x1="98" y1="226" x2="112" y2="226" stroke="var(--c-data)" stroke-width="3" stroke-dasharray="2 4" stroke-linecap="round"/>' + t(118, 230, "Gradient boosting", { size: 11 });
    s += '<g' + A("a-pop", 1.6) + '><g transform="translate(316 196)"><rect width="68" height="26" rx="13" fill="var(--surface)" stroke="var(--c-viz)"/>' + t(34, 17, "drift?", { anchor: "middle", size: 11, fill: "var(--c-viz)", weight: 700 }) + "</g></g>";
    return svg(s, "Illustration: a load curve with two dashed forecasts");
  };

  // R² of seven regression models (held-out 30% split).
  C.wine = function () {
    var rows = [["Random Forest", .526], ["Gradient Boosting", .399], ["SVR", .372], ["Linear", .266], ["Ridge", .266], ["Decision Tree", .061], ["Lasso", 0]], s = "";
    rows.forEach(function (row, i) {
      var y = 22 + i * 30, w = row[1] * 380;
      s += t(132, y + 14, row[0], { anchor: "end", size: 12, fill: i ? "var(--ink-2)" : "var(--ink)", weight: i ? 400 : 700 });
      s += '<rect x="142" y="' + y + '" width="200" height="18" rx="5" fill="var(--surface-2)"/>';
      s += '<rect x="142" y="' + y + '" width="' + Math.max(2, w).toFixed(1) + '" height="18" rx="5" fill="' + (i ? "var(--c-viz)" : "var(--c-ml)") + '" opacity="' + (i ? .45 : 1) + '"' + A("a-right", .1 + i * .1) + '/>';
      s += t(350, y + 14, row[1].toFixed(2), { size: 12, fill: "var(--ink)", weight: 600, cls: "a-fade", d: .5 + i * .1 });
    });
    return svg(s, "Bar chart: R squared for seven models, Random Forest highest at 0.53");
  };

  // Waves with plastic fragments.
  C.ocean = function () {
    var r = rng(17), s = "";
    for (var k = 0; k < 6; k++) {
      var d = "M0 " + (40 + k * 36);
      for (var x = 0; x <= 400; x += 20) d += " Q" + (x + 10) + " " + (40 + k * 36 + (x / 20 % 2 ? 10 : -10)) + " " + (x + 20) + " " + (40 + k * 36);
      s += '<g class="l-wave" style="--d:' + (-k * .5).toFixed(2) + 's"><path d="' + d + '" fill="none" stroke="var(--c-cv)" stroke-width="2" opacity="' + (.18 + k * .1).toFixed(2) + '"' + A("a-wipe", k * .08) + '/></g>';
    }
    var shapes = ["var(--c-viz)", "var(--c-sys)", "var(--c-ai)", "var(--c-ml)"];
    for (var i = 0; i < 40; i++) {
      var px = r() * 380 + 10, py = r() * 210 + 20, c = shapes[i % 4], rr = (2 + r() * 4).toFixed(1);
      s += '<g class="l-bob" style="--d:' + (-r() * 2).toFixed(2) + 's"><g' + A("a-pop", .3 + i / 40 * .8) + '>';
      if (i % 3 === 0) s += '<rect x="' + px.toFixed(1) + '" y="' + py.toFixed(1) + '" width="' + rr * 2 + '" height="' + rr + '" rx="1" fill="' + c + '" transform="rotate(' + (r() * 90).toFixed(0) + " " + px.toFixed(1) + " " + py.toFixed(1) + ')"/>';
      else s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + rr + '" fill="' + c + '"/>';
      s += "</g></g>";
    }
    return svg(s, "Illustration: ocean waves with plastic fragments");
  };

  // Text lines with highlighted entities and a sentiment meter.
  C.text = function () {
    var r = rng(21), s = "", ents = ["var(--c-data)", "var(--c-ai)", "var(--c-sys)"];
    for (var line = 0; line < 6; line++) {
      var x = 24, y = 30 + line * 26;
      while (x < 300) {
        var w = 16 + r() * 48, ent = r() > .82;
        s += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="12" rx="6" fill="' + (ent ? ents[Math.floor(r() * 3)] : "var(--ink-3)") + '" opacity="' + (ent ? .9 : .3) + '"' + A("a-right", line * .12 + (x - 24) / 280 * .25) + '/>';
        x += w + 8;
      }
    }
    s += '<g transform="translate(330 30)"><rect width="16" height="150" rx="8" fill="var(--surface-2)"/><rect y="40" width="16" height="110" rx="8" fill="var(--c-res)"' + A("a-up", .9) + '/></g>';
    s += t(338, 200, "sentiment", { anchor: "middle", size: 10 });
    [["person", 0], ["org", 1], ["place", 2]].forEach(function (e, i) {
      s += '<circle cx="' + (30 + i * 80) + '" cy="222" r="5" fill="' + ents[e[1]] + '"/>' + t(40 + i * 80, 226, e[0], { size: 11 });
    });
    return svg(s, "Illustration: text with highlighted entities and a sentiment bar");
  };

  // Two clients editing the same card.
  C.sync = function () {
    var s = "";
    [[30, "var(--c-sys)"], [220, "var(--c-ml)"]].forEach(function (p, i) {
      s += '<rect x="' + p[0] + '" y="40" width="150" height="150" rx="14" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>';
      for (var k = 0; k < 4; k++) s += '<rect x="' + (p[0] + 16) + '" y="' + (62 + k * 30) + '" width="' + (118 - (k % 2) * 30) + '" height="14" rx="7" fill="var(--ink-3)" opacity=".3"/>';
      s += '<rect x="' + (p[0] + 16) + '" y="92" width="80" height="14" rx="7" fill="' + p[1] + '"' + A("a-right", .3 + i * .35) + '/>';
      s += '<g class="l-cursor" style="--d:' + (-i * .8) + 's"><path d="M' + (p[0] + 100) + " 100 l0 22 l6 -6 l8 12 l5 -3 l-8 -12 l9 0 z" + '" fill="' + p[1] + '" stroke="var(--surface)" stroke-width="1.5"' + A("a-pop", .8 + i * .35) + '/></g>';
    });
    s += '<path d="M186 104 h28 M214 126 h-28" stroke="var(--ink-2)" stroke-width="2.5" marker-end="url(#ar2)"/>';
    s += '<defs><marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="var(--ink-2)"/></marker></defs>';
    s += t(200, 226, "same plan, two editors", { anchor: "middle", size: 11 });
    return svg(s, "Illustration: two people editing the same plan");
  };

  // Transit lines and stations.
  C.transit = function () {
    var s = "";
    var lines = [["M20 70 H160 L230 140 H380", "var(--c-data)"], ["M60 220 V160 L120 100 H300 V30", "var(--c-viz)"], ["M20 180 H120 L200 100 L260 160 H380", "var(--c-res)"]];
    lines.forEach(function (l) { s += '<path d="' + l[0] + '" fill="none" stroke="' + l[1] + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1"' + A("a-draw", lines.indexOf(l) * .3) + '/>'; });
    [[160, 70], [230, 140], [120, 100], [300, 100], [200, 100], [260, 160], [60, 160], [120, 180]].forEach(function (p, i) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="3"' + A("a-pop", 1.1 + i * .08) + '/>';
    });
    return svg(s, "Illustration: a transit map with three lines");
  };

  window.drawCover = function (id) { return C[id] ? C[id]() : ""; };
})();
