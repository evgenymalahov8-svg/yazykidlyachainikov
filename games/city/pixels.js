/* Пиксельные иконки «Лавки Чайника»: все предметы и значки нарисованы кодом в одном стиле
   (мягкое освещение сверху-слева, цветной контур вместо чёрного — как в уютных пиксельных играх).
   window.LPX.icon(name) → canvas 16×16, LPX.url(name) → dataURL, LPX.html(name, px) → <img>. */
(function () {
  "use strict";
  var S = 16, CACHE = {}, URLS = {};
  function cv() { var c = document.createElement("canvas"); c.width = S; c.height = S; return c; }
  function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function sh(h, k) { var c = hex(h); return "rgb(" + c.map(function (v) { return Math.max(0, Math.min(255, Math.round(v * k))); }).join(",") + ")"; }
  function P(x) { return { x: x, r: function (a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); } }; }
  // заливка фигуры с трёхтоновым светом (свет сверху-слева)
  function fill(x, test, base, bx) {
    bx = bx || [0, 0, S, S];
    for (var y = 0; y < S; y++) for (var xx = 0; xx < S; xx++) {
      if (!test(xx + 0.5, y + 0.5)) continue;
      var u = (xx + 0.5 - bx[0]) / bx[2] * 2 - 1, v = (y + 0.5 - bx[1]) / bx[3] * 2 - 1, l = -(u * 0.55 + v * 0.75);
      x.fillStyle = l > 0.45 ? sh(base, 1.22) : l < -0.45 ? sh(base, 0.74) : base; x.fillRect(xx, y, 1, 1);
    }
  }
  function ell(cx, cy, rx, ry) { return function (x, y) { var a = (x - cx) / rx, b = (y - cy) / ry; return a * a + b * b <= 1; }; }
  // цветной контур: тёмный оттенок соседнего пикселя
  function selout(c, k) {
    var x = c.getContext("2d"), d = x.getImageData(0, 0, S, S), p = d.data, o = new Uint8ClampedArray(p);
    for (var y = 0; y < S; y++) for (var xx = 0; xx < S; xx++) {
      var i = (y * S + xx) * 4; if (p[i + 3]) continue;
      var nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function (q) { var a = xx + q[0], b = y + q[1]; return a >= 0 && b >= 0 && a < S && b < S && p[((b * S + a) * 4) + 3] ? (b * S + a) * 4 : -1; }).filter(function (j) { return j >= 0; })[0];
      if (nb == null) continue;
      o[i] = p[nb] * (k || 0.42); o[i + 1] = p[nb + 1] * (k || 0.42); o[i + 2] = p[nb + 2] * (k || 0.45); o[i + 3] = 255;
    }
    d.data.set(o); x.putImageData(d, 0, 0); return c;
  }
  function dots(r, list, col) { list.forEach(function (q) { r(q[0], q[1], 1, 1, col); }); }
  var DRAW = {
    apple: function (x, r) { fill(x, function (a, b) { return ell(8, 9.5, 6, 5.6)(a, b) && !(b < 5.2 && Math.abs(a - 8) < 1.2); }, "#e0473d", [2, 4, 12, 11]); r(8, 2, 1, 3, "#7a4a22"); fill(x, ell(10.5, 3, 2.2, 1.2), "#5cb84a"); dots(r, [[5, 7], [5, 8], [6, 6]], "#ffd2c8"); },
    tomato: function (x, r) { fill(x, ell(8, 9.5, 6.4, 5.2), "#ec5136", [2, 4, 13, 11]); dots(r, [[6, 4], [7, 5], [8, 4], [9, 5], [10, 4], [8, 3], [8, 5]], "#4aa83c"); dots(r, [[5, 7], [5, 8]], "#ffd0bd"); },
    strawberry: function (x, r) { fill(x, function (a, b) { if (b < 5 || b > 14.5) return false; var w = 6 - Math.max(0, b - 7) * 0.62; return Math.abs(a - 8) <= w; }, "#e73a55", [2, 5, 12, 10]); dots(r, [[5, 7], [8, 7], [11, 7], [6, 9], [9, 9], [7, 11], [10, 11], [8, 13]], "#ffe07a"); dots(r, [[5, 4], [6, 3], [7, 4], [8, 3], [9, 4], [10, 3], [11, 4], [8, 2]], "#4caf50"); },
    potato: function (x, r) { fill(x, ell(8, 9, 6.6, 4.6), "#c89058", [1, 4, 14, 10]); dots(r, [[5, 8], [9, 7], [11, 10], [7, 11]], "#8a5a30"); },
    carrot: function (x, r) { fill(x, function (a, b) { if (b < 5 || b > 15) return false; var w = 3.6 * (1 - (b - 5) / 10.5); return Math.abs(a - 8) <= w + 0.3; }, "#f28a2a", [4, 5, 8, 10]); r(6, 8, 2, 1, "#c4621a"); r(8, 11, 2, 1, "#c4621a"); dots(r, [[6, 1], [7, 2], [7, 3], [8, 4], [9, 1], [9, 2], [9, 3], [10, 2], [8, 3]], "#4caf50"); },
    cucumber: function (x, r) { fill(x, ell(8, 8.5, 3.8, 7), "#4f9a3a", [4, 1, 8, 15]); dots(r, [[7, 3], [7, 6], [7, 9], [7, 12], [9, 5], [9, 8], [9, 11]], "#8fd16b"); },
    corn: function (x, r) { fill(x, ell(8, 7.5, 3.6, 6.2), "#f6c945", [4, 1, 8, 13]); for (var y = 3; y < 13; y += 2) for (var a = 6; a < 11; a += 2) r(a, y, 1, 1, "#d9a22a"); fill(x, function (a, b) { return b > 9 && b < 15.5 && (Math.abs(a - 4.5 - (b - 9) * 0.25) < 1.4 || Math.abs(a - 11.5 + (b - 9) * 0.25) < 1.4); }, "#5cb84a"); },
    egg: function (x, r) { fill(x, function (a, b) { var ry = b < 9 ? 6.6 : 5, rx = b < 9 ? 4.2 : 4.8, u = (a - 8) / rx, v = (b - 9) / ry; return u * u + v * v <= 1; }, "#f5ecd8", [3, 2, 10, 13]); r(6, 5, 1, 2, "#ffffff"); },
    bread: function (x, r) { fill(x, function (a, b) { return ell(8, 9.5, 7, 4.8)(a, b) && b < 13.5; }, "#d6994d", [1, 5, 14, 9]); r(1, 12, 14, 2, "#b57532"); dots(r, [[4, 7], [5, 8], [7, 6], [8, 7], [10, 6], [11, 7]], "#f3cf8a"); },
    cheese: function (x, r) { fill(x, function (a, b) { return b >= 6 && b <= 13 && a >= 2 && a <= 14 && b >= 13 - (a - 2) * 0.62; }, "#f7c948", [2, 6, 12, 8]); r(2, 13, 13, 1, "#d9a521"); dots(r, [[10, 9], [11, 9], [12, 11], [7, 11], [8, 11], [11, 12]], "#d9a521"); },
    milk: function (x, r) { r(6, 1, 4, 2, "#4a8fe0"); fill(x, function (a, b) { return (b >= 3 && b < 5 && a >= 6 && a < 10) || (b >= 5 && b < 15 && a >= 4 && a < 12 && !(b < 6 && (a < 5 || a >= 11))); }, "#f4f6fb", [4, 3, 8, 12]); r(4, 9, 8, 3, "#5aa0ee"); r(6, 10, 4, 1, "#ffffff"); },
    tea: function (x, r) { fill(x, function (a, b) { return b >= 7 && b < 14 && Math.abs(a - 7.5) <= 5 - Math.max(0, b - 11) * 1.2; }, "#f3eee3", [2, 7, 11, 7]); r(3, 7, 9, 1, "#8fbf5a"); fill(x, function (a, b) { var u = (a - 12.6) / 2.3, v = (b - 10) / 2.3; var d = u * u + v * v; return d <= 1 && d >= 0.35 && a > 12; }, "#f3eee3"); dots(r, [[6, 2], [6, 4], [7, 3], [9, 1], [9, 3], [10, 2]], "#d7e8f5"); },
    coffee: function (x, r) { fill(x, function (a, b) { return b >= 6 && b < 14 && a >= 2.5 && a <= 11.5; }, "#d9534f", [2, 6, 10, 8]); r(3, 6, 8, 1, "#6b3e1f"); fill(x, function (a, b) { var u = (a - 12.4) / 2.4, v = (b - 9.6) / 2.4; var d = u * u + v * v; return d <= 1 && d >= 0.35 && a > 11.5; }, "#d9534f"); dots(r, [[5, 2], [5, 4], [6, 3], [8, 1], [8, 3], [9, 2]], "#d7e8f5"); },
    fish: function (x, r) { fill(x, function (a, b) { return ell(7, 8.5, 5.5, 3.8)(a, b) || (a > 11 && a < 15.5 && Math.abs(b - 8.5) < (a - 11) * 0.9); }, "#5b9bd5", [1, 4, 14, 9]); r(4, 7, 2, 2, "#ffffff"); r(4, 8, 1, 1, "#1d1b33"); r(7, 10, 4, 1, "#3f7ab8"); },
    cake: function (x, r) { fill(x, function (a, b) { return b >= 6 && b < 14 && a >= 2 && a < 14; }, "#f2d29b", [2, 6, 12, 8]); r(2, 6, 12, 2, "#f7a3c0"); r(2, 10, 12, 1, "#fff6ec"); dots(r, [[3, 8], [6, 8], [9, 8], [12, 8]], "#f7a3c0"); fill(x, ell(8, 4, 2, 2), "#e73a55"); r(8, 1, 1, 1, "#4caf50"); },
    sprout: function (x, r) { r(7, 9, 2, 5, "#4caf50"); fill(x, ell(5.5, 8, 2.6, 1.6), "#6cc24a"); fill(x, ell(10.5, 7, 2.6, 1.6), "#6cc24a"); r(5, 14, 6, 1, "#7a4a22"); },
    plant: function (x, r) { r(7, 6, 2, 9, "#3f8f3a"); [[4.5, 10, 3, 1.8], [11.5, 9, 3, 1.8], [5, 5.5, 2.6, 1.6], [11, 4.5, 2.6, 1.6], [8, 2.5, 1.8, 2]].forEach(function (q) { fill(x, ell(q[0], q[1], q[2], q[3]), "#5cb84a"); }); },
    seeds: function (x, r) { fill(x, function (a, b) { return ell(8, 10, 5.5, 5)(a, b) || (b > 3 && b < 7 && Math.abs(a - 8) < 2.6); }, "#c49a62", [2, 3, 12, 12]); r(6, 5, 5, 1, "#8a5a30"); dots(r, [[6, 9], [8, 11], [10, 9], [7, 12], [9, 13]], "#5cb84a"); },
    coin: function (x, r) { fill(x, ell(8, 8, 6, 6), "#f6c445", [2, 2, 12, 12]); fill(x, function (a, b) { var d = (a - 8) * (a - 8) + (b - 8) * (b - 8); return d <= 16 && d > 9; }, "#d99a1e"); r(7, 5, 2, 6, "#d99a1e"); r(5, 4, 2, 1, "#fff3b0"); },
    heart: function (x, r) { fill(x, function (a, b) { return ell(5.5, 6, 3.4, 3.4)(a, b) || ell(10.5, 6, 3.4, 3.4)(a, b) || (b >= 6 && Math.abs(a - 8) <= 7.2 - (b - 6) * 0.95); }, "#ec4b6b", [2, 3, 12, 11]); r(4, 4, 2, 2, "#ffb3c4"); },
    star: function (x, r) { fill(x, function (a, b) { var cx = 8, cy = 8.6, ang = Math.atan2(b - cy, a - cx) + Math.PI / 2, d = Math.hypot(a - cx, b - cy), k = Math.cos(5 * ang) * 0.5 + 0.5; return d <= 3.4 + 3.6 * Math.pow(k, 2); }, "#ffcf3f", [1, 1, 14, 14]); },
    book: function (x, r) { fill(x, function (a, b) { return a >= 2 && a < 13 && b >= 2 && b < 14; }, "#c2703d", [2, 2, 11, 12]); r(4, 3, 8, 10, "#f6ecd2"); r(5, 5, 6, 1, "#c9b48a"); r(5, 7, 6, 1, "#c9b48a"); r(5, 9, 4, 1, "#c9b48a"); r(10, 1, 2, 5, "#e5484d"); r(13, 3, 1, 10, "#9a5530"); },
    menu: function (x, r) { [3, 7, 11].forEach(function (y) { fill(x, function (a, b) { return b >= y && b < y + 2.5 && a >= 2 && a < 14; }, "#6d5a8e"); }); },
    hand: function (x, r) { fill(x, function (a, b) { return (b >= 7 && b < 15 && a >= 3 && a < 13 && !(b > 13 && (a < 4 || a > 11))) || (b >= 2 && b < 8 && [[4, 5.5], [6.5, 8], [9, 10.5], [11.5, 12.8]].some(function (f) { return a >= f[0] && a < f[1] && b >= (f[0] === 4 || f[0] === 11.5 ? 3.5 : 2); })) || (a >= 0.8 && a < 3 && b >= 8 && b < 12); }, "#ffcf9e", [1, 2, 13, 13]); },
    house: function (x, r) { fill(x, function (a, b) { return b < 8 && b >= 1 && Math.abs(a - 8) <= b - 0.5; }, "#d8664a", [1, 1, 14, 7]); fill(x, function (a, b) { return b >= 8 && b < 15 && a >= 3 && a < 13; }, "#f3dcb2", [3, 8, 10, 7]); r(7, 10, 3, 5, "#8a5a34"); r(4, 9, 2, 2, "#9fd8ff"); },
    q: function (x, r) { var m = ["..xxxxxx..", ".xxxxxxxx.", "xxx....xxx", "xxx....xxx", ".......xxx", ".....xxxx.", "....xxxx..", "....xxx...", "....xxx...", "..........", "....xxx...", "....xxx..."]; m.forEach(function (row, y) { for (var i = 0; i < 10; i++) if (row[i] === "x") r(3 + i, 2 + y, 1, 1, y < 3 ? "#a88cff" : "#8e6cf0"); }); },
    box: function (x, r) { fill(x, function (a, b) { return a >= 2 && a < 14 && b >= 4 && b < 14; }, "#c68a4f", [2, 4, 12, 10]); r(2, 4, 12, 2, "#e0a96a"); r(7, 4, 2, 10, "#9c6634"); r(3, 8, 10, 1, "#9c6634"); },
    nobox: function (x, r) { DRAW.box(x, r); for (var i = 0; i < 9; i++) { r(3 + i, 4 + i, 2, 1, "#e5484d"); r(12 - i, 4 + i, 2, 1, "#e5484d"); } },
    qbox: function (x, r) { DRAW.box(x, r); fill(x, ell(12, 4, 3.4, 3.4), "#8e6cf0"); r(11, 2, 2, 1, "#fff"); r(12, 3, 1, 1, "#fff"); r(11, 4, 1, 1, "#fff"); r(11, 6, 1, 1, "#fff"); },
    wave: function (x, r) { DRAW.hand(x, r); r(13, 2, 1, 3, "#8ec5ff"); r(14, 5, 1, 2, "#8ec5ff"); r(1, 2, 1, 3, "#8ec5ff"); },
    please: function (x, r) { fill(x, function (a, b) { return b >= 3 && b < 15 && Math.abs(a - 8) <= Math.min(4, (b - 1) * 0.6) && !(b < 6 && Math.abs(a - 8) < 0.5); }, "#ffcf9e", [3, 3, 10, 12]); r(8, 4, 1, 9, "#d89a68"); dots(r, [[2, 3], [13, 2], [1, 8], [14, 7]], "#ffd166"); },
    thanks: function (x, r) { fill(x, ell(7, 9, 5.8, 5.8), "#ffd34d", [1, 3, 12, 12]); r(5, 7, 1, 2, "#4b3a1a"); r(8, 7, 1, 2, "#4b3a1a"); r(4, 11, 1, 1, "#4b3a1a"); r(5, 12, 4, 1, "#4b3a1a"); r(9, 11, 1, 1, "#4b3a1a"); fill(x, function (a, b) { return ell(12, 2.5, 1.6, 1.6)(a, b) || ell(14.4, 2.5, 1.6, 1.6)(a, b) || (b >= 2.5 && Math.abs(a - 13.2) <= 3 - (b - 2.5)); }, "#ec4b6b"); },
    drop: function (x, r) { fill(x, function (a, b) { return ell(8, 10, 4.5, 4.5)(a, b) || (b < 10 && b > 2 && Math.abs(a - 8) <= (b - 2) * 0.55); }, "#4aa3df", [3, 2, 10, 13]); r(6, 9, 1, 2, "#c8ecff"); },
    moon: function (x, r) { fill(x, function (a, b) { return ell(8, 8, 6, 6)(a, b) && !ell(11, 6, 5, 5)(a, b); }, "#ffd77a", [2, 2, 12, 12]); },
    sun: function (x, r) { fill(x, ell(8, 8, 4, 4), "#ffcf3f"); [[8, 1], [8, 14], [1, 8], [14, 8], [3, 3], [12, 3], [3, 12], [12, 12]].forEach(function (q) { r(q[0], q[1], 1, 1, "#ffcf3f"); }); },
    sound: function (x, r) { fill(x, function (a, b) { return (a >= 2 && a < 6 && b >= 6 && b < 10) || (a >= 6 && a < 9 && Math.abs(b - 8) <= (a - 5) * 1.6); }, "#6d5a8e"); r(11, 5, 1, 6, "#6d5a8e"); r(13, 3, 1, 10, "#6d5a8e"); },
    mute: function (x, r) { DRAW.sound(x, r); x.clearRect(10, 0, 6, 16); for (var i = 0; i < 6; i++) { r(10 + i, 5 + i, 1, 1, "#e5484d"); r(15 - i, 5 + i, 1, 1, "#e5484d"); } },
    full: function (x, r) { [[2, 2], [10, 2], [2, 10], [10, 10]].forEach(function (q, i) { r(q[0], q[1] + (i > 1 ? 3 : 0), 4, 1, "#6d5a8e"); r(q[0] + (i % 2 ? 3 : 0), q[1], 1, 4, "#6d5a8e"); }); },
    back: function (x, r) { fill(x, function (a, b) { return (Math.abs(b - 8) <= (a - 2) * 0.9 && a < 8) || (a >= 7 && a < 14 && b >= 6.5 && b < 9.5); }, "#6d5a8e"); },
    check: function (x, r) { for (var i = 0; i < 4; i++) r(3 + i, 8 + i, 2, 2, "#3fae5a"); for (var j = 0; j < 7; j++) r(7 + j, 10 - j, 2, 2, "#3fae5a"); },
    lock: function (x, r) { fill(x, function (a, b) { return a >= 3 && a < 13 && b >= 7 && b < 15; }, "#e0a93b", [3, 7, 10, 8]); fill(x, function (a, b) { var d = Math.hypot(a - 8, b - 7); return b < 8 && d <= 4.4 && d >= 2.6; }, "#9b9aa6"); r(7, 10, 2, 3, "#7a5216"); },
    pen: function (x, r) { for (var i = 0; i < 10; i++) r(3 + i, 12 - i, 2, 2, "#f6c445"); r(2, 13, 2, 2, "#4b3f72"); r(12, 2, 2, 2, "#ec4b6b"); },
    anger: function (x, r) { ["x...x", ".x.x.", ".....", ".x.x.", "x...x"].forEach(function (row, y) { for (var i = 0; i < 5; i++) if (row[i] === "x") r(5 + i * 1.2 | 0, 5 + y * 1.2 | 0, 2, 2, "#e5484d"); }); },
    exclaim: function (x, r) { fill(x, function (a, b) { return a >= 6 && a < 10 && ((b >= 2 && b < 10) || (b >= 11 && b < 14)); }, "#e5484d"); },
    shrug: function (x, r) { fill(x, ell(8, 8, 5.2, 5.2), "#ffd34d", [2, 3, 12, 11]); r(6, 7, 1, 1, "#4b3a1a"); r(9, 7, 1, 1, "#4b3a1a"); r(6, 10, 4, 1, "#4b3a1a"); r(0, 9, 3, 1, "#ffcf9e"); r(13, 9, 3, 1, "#ffcf9e"); r(1, 7, 1, 2, "#ffcf9e"); r(14, 7, 1, 2, "#ffcf9e"); },
    teapot: function (x, r) { fill(x, function (a, b) { return ell(8, 9.5, 5.6, 4.6)(a, b) || (b >= 3 && b < 5.5 && Math.abs(a - 8) < 2.6) || (a > 12.5 && a < 15.5 && b > 5 && b < 10 && Math.abs(b - (12 - (a - 12.5) * 1.4)) < 1.3) || (a > 0.5 && a < 3.5 && b > 6 && b < 12 && !(a > 1.5 && a < 2.5 && b > 7 && b < 11)); }, "#3a3646", [2, 3, 12, 11]); r(7, 2, 2, 1, "#ffd166"); r(5, 7, 1, 2, "#7a748f"); r(6, 10, 1, 1, "#fff"); r(10, 10, 1, 1, "#fff"); }
  };

  // ---- город ----
  function arrow(x, dir) { var t = { l: function (a, b) { return (a < 8 && Math.abs(b - 8) <= (a - 1.5) * 0.95) || (a >= 7 && a < 14.5 && b >= 6.5 && b < 9.5); }, r: function (a, b) { return (a > 8 && Math.abs(b - 8) <= (14.5 - a) * 0.95) || (a > 1.5 && a <= 9 && b >= 6.5 && b < 9.5); }, u: function (a, b) { return (b < 8 && Math.abs(a - 8) <= (b - 1.5) * 0.95) || (b >= 7 && b < 14.5 && a >= 6.5 && a < 9.5); } }[dir]; fill(x, t, "#3f8fdf", [1, 1, 14, 14]); }
  DRAW.left = function (x) { arrow(x, "l"); }; DRAW.right = function (x) { arrow(x, "r"); }; DRAW.straight = function (x) { arrow(x, "u"); };
  DRAW.turn = function (x, r) { fill(x, function (a, b) { return (a >= 3 && a < 6.5 && b >= 6 && b < 15) || (b >= 6 && b < 9.5 && a >= 3 && a < 10) || (a >= 9 && a < 14.5 && Math.abs(b - 7.7) <= (14.5 - a) * 0.95); }, "#3f8fdf", [2, 2, 12, 13]); };
  DRAW.key = function (x, r) { fill(x, function (a, b) { var d = Math.hypot(a - 5, b - 5.5); return (d <= 4 && d >= 1.6) || (a >= 6.5 && b >= 7 && Math.abs((a - b)) < 1.4 && a < 14) || (a > 9.5 && a < 11.5 && b > 11 && b < 14.5 && Math.abs(a - b + 1.5) < 3); }, "#f6c445", [1, 1, 14, 14]); };
  DRAW.door = function (x, r) { fill(x, function (a, b) { return a >= 3 && a < 13 && b >= 1 && b < 15; }, "#a8673a", [3, 1, 10, 14]); r(5, 3, 6, 4, "#8a5230"); r(5, 9, 6, 4, "#8a5230"); r(10, 8, 2, 1, "#ffd166"); r(6, 4, 3, 1, "#ffffff"); };
  DRAW.passport = function (x, r) { fill(x, function (a, b) { return a >= 3 && a < 13 && b >= 1 && b < 15; }, "#7a2f5a", [3, 1, 10, 14]); fill(x, ell(8, 7, 2.6, 2.6), "#f6c445"); r(5, 11, 6, 1, "#f6c445"); r(6, 13, 4, 1, "#f6c445"); };
  DRAW.lift = function (x, r) { fill(x, function (a, b) { return a >= 2 && a < 14 && b >= 1 && b < 15; }, "#b8c0cc", [2, 1, 12, 14]); r(7, 2, 1, 12, "#6b7280"); r(4, 4, 2, 1, "#3fae5a"); r(3, 5, 4, 1, "#3fae5a"); r(9, 10, 4, 1, "#e5484d"); r(10, 11, 2, 1, "#e5484d"); };
  DRAW.water = function (x, r) { r(6, 1, 4, 2, "#3f8fdf"); fill(x, function (a, b) { return (b >= 3 && b < 5 && a >= 6.5 && a < 9.5) || (b >= 5 && b < 15 && a >= 4.5 && a < 11.5); }, "#bfe6ff", [4, 3, 8, 12]); r(5, 9, 6, 2, "#3f8fdf"); r(6, 6, 1, 2, "#ffffff"); };
  DRAW.sandwich = function (x, r) { fill(x, function (a, b) { return b >= 4 && b < 13 && Math.abs(a - 8) <= (b - 3) * 0.75; }, "#e9c27a", [2, 4, 12, 9]); r(3, 10, 10, 1, "#5cb84a"); r(4, 9, 8, 1, "#e5484d"); r(3, 12, 11, 1, "#c99347"); };
  DRAW.bag = function (x, r) { fill(x, function (a, b) { return a >= 3 && a < 13 && b >= 5 && b < 15; }, "#d9b07a", [3, 5, 10, 10]); fill(x, function (a, b) { var d = Math.hypot(a - 8, b - 5.5); return b < 6 && d <= 3.6 && d >= 2.2; }, "#8a5a30"); };
  DRAW.card = function (x, r) { fill(x, function (a, b) { return a >= 1 && a < 15 && b >= 3.5 && b < 13; }, "#4a7fd6", [1, 3, 14, 10]); r(1, 6, 14, 2, "#24345a"); r(3, 10, 4, 1, "#dce8ff"); r(10, 9, 3, 2, "#f6c445"); };
  DRAW.cash = function (x, r) { fill(x, function (a, b) { return a >= 1 && a < 15 && b >= 4 && b < 12.5; }, "#7cc27a", [1, 4, 14, 9]); fill(x, ell(8, 8.2, 2.4, 2.4), "#4f9a4c"); r(2, 5, 1, 1, "#d6f2cf"); r(13, 11, 1, 1, "#d6f2cf"); };
  DRAW.receipt = function (x, r) { fill(x, function (a, b) { return a >= 3 && a < 13 && b >= 1 && b < 15 && !(b > 13.5 && (a | 0) % 2); }, "#f8f6ef", [3, 1, 10, 14]); [3, 5, 7, 9].forEach(function (y) { r(5, y, y === 9 ? 3 : 6, 1, "#a6a2b5"); }); r(9, 11, 2, 1, "#4b3f72"); };
  DRAW.cupS = function (x, r) { fill(x, function (a, b) { return b >= 8 && b < 14 && Math.abs(a - 8) <= 3.2 - (b - 8) * 0.25; }, "#f3eee3", [4, 8, 8, 6]); r(5, 7, 6, 1, "#8a5a30"); };
  DRAW.cupL = function (x, r) { fill(x, function (a, b) { return b >= 2 && b < 15 && Math.abs(a - 8) <= 5 - (b - 2) * 0.2; }, "#f3eee3", [3, 2, 10, 13]); r(3, 1, 10, 2, "#8a5a30"); r(4, 7, 8, 3, "#c69157"); };
  DRAW.ticket = function (x, r) { fill(x, function (a, b) { return a >= 1 && a < 15 && b >= 3.5 && b < 12.5 && Math.hypot(a - 1, b - 8) > 2 && Math.hypot(a - 15, b - 8) > 2; }, "#f6c445", [1, 3, 14, 9]); r(10, 4, 1, 8, "#d99a1e"); r(3, 6, 5, 1, "#a06a12"); r(3, 9, 4, 1, "#a06a12"); };
  DRAW.suitcase = function (x, r) { fill(x, function (a, b) { return a >= 2 && a < 14 && b >= 5 && b < 15; }, "#e0703a", [2, 5, 12, 10]); r(6, 2, 4, 1, "#5a3a20"); r(6, 2, 1, 3, "#5a3a20"); r(9, 2, 1, 3, "#5a3a20"); r(5, 5, 1, 10, "#b54f22"); r(10, 5, 1, 10, "#b54f22"); };
  DRAW.sorry = function (x, r) { fill(x, ell(8, 8.5, 6, 6), "#ffd34d", [2, 2, 12, 13]); r(5, 6, 2, 1, "#4b3a1a"); r(9, 6, 2, 1, "#4b3a1a"); r(6, 11, 4, 1, "#4b3a1a"); r(5, 12, 1, 1, "#4b3a1a"); r(10, 12, 1, 1, "#4b3a1a"); r(12, 8, 1, 2, "#7fc8ff"); };
  DRAW.give = function (x, r) { fill(x, function (a, b) { return (b >= 10 && b < 14 && a >= 1 && a < 12) || (a >= 9 && a < 13 && b >= 8 && b < 12); }, "#ffcf9e", [1, 8, 12, 6]); fill(x, function (a, b) { return a >= 4 && a < 12 && b >= 2 && b < 9; }, "#c68a4f", [4, 2, 8, 7]); r(4, 2, 8, 1, "#e0a96a"); };
  DRAW.chips = function (x, r) { fill(x, function (a, b) { return a >= 3 && a < 13 && b >= 1 && b < 15 && !(b < 2 && (a | 0) % 2) && !(b > 14 && (a | 0) % 2); }, "#e5484d", [3, 1, 10, 14]); fill(x, ell(8, 8, 3, 2.4), "#f6c945"); r(4, 3, 8, 1, "#ffb3b3"); };
  DRAW.chocolate = function (x, r) { fill(x, function (a, b) { return a >= 3 && a < 13 && b >= 2 && b < 14; }, "#7a4a2a", [3, 2, 10, 12]); r(3, 2, 10, 4, "#c0392b"); r(8, 6, 1, 8, "#5a3218"); r(3, 10, 10, 1, "#5a3218"); };
  DRAW.banana = function (x, r) { fill(x, function (a, b) { var d = Math.hypot(a - 3, b - 2); return d <= 12.5 && d >= 8.6 && a > 3 && b > 4; }, "#f6d24a", [3, 4, 12, 11]); r(13, 4, 1, 2, "#6b4a1a"); };
  DRAW.juice = function (x, r) { fill(x, function (a, b) { return a >= 4 && a < 12 && b >= 4 && b < 15; }, "#ffa53a", [4, 4, 8, 11]); r(4, 4, 8, 2, "#fff"); r(9, 1, 1, 3, "#e5484d"); r(5, 9, 6, 3, "#fff3d6"); };
  DRAW.pin = function (x, r) { fill(x, function (a, b) { return ell(8, 6, 4.6, 4.6)(a, b) || (b > 6 && b < 15 && Math.abs(a - 8) <= (15 - b) * 0.55); }, "#e5484d", [3, 1, 10, 14]); fill(x, ell(8, 6, 1.6, 1.6), "#ffffff"); };
  DRAW.person = function (x, r) { fill(x, ell(8, 4.5, 3, 3), "#ffcf9e"); fill(x, function (a, b) { return b >= 8 && b < 15 && Math.abs(a - 8) <= 5 - (b < 10 ? (10 - b) : 0); }, "#3f8fdf", [3, 8, 10, 7]); };
  DRAW.excuse = function (x, r) { DRAW.person(x, r); r(12, 2, 2, 6, "#ffcf9e"); r(12, 1, 2, 1, "#ffcf9e"); };
  DRAW.bed = function (x, r) { fill(x, function (a, b) { return a >= 1 && a < 15 && b >= 8 && b < 13; }, "#5a8ed8", [1, 8, 14, 5]); r(2, 6, 4, 3, "#ffffff"); r(1, 13, 2, 2, "#8a5a34"); r(13, 13, 2, 2, "#8a5a34"); r(1, 4, 2, 9, "#8a5a34"); };
  DRAW.camera = function (x, r) { fill(x, function (a, b) { return a >= 1 && a < 15 && b >= 4 && b < 14; }, "#4b4f63", [1, 4, 14, 10]); r(4, 2, 5, 3, "#4b4f63"); fill(x, ell(8, 9, 3.6, 3.6), "#8ecae6"); fill(x, ell(8, 9, 1.6, 1.6), "#2b2540"); r(7, 7, 1, 1, "#ffffff"); r(12, 5, 2, 1, "#ffd166"); };
  function clockAt(h, m) { return function (x, r) { DRAW.clock0(x, r); var a1 = (h % 12 + m / 60) / 12 * Math.PI * 2, a2 = m / 60 * Math.PI * 2; for (var i = 1; i <= 3; i++) r(Math.round(7.5 + Math.sin(a1) * i), Math.round(7.5 - Math.cos(a1) * i), 1, 1, "#4b3f72"); for (var j = 1; j <= 5; j++) r(Math.round(7.5 + Math.sin(a2) * j), Math.round(7.5 - Math.cos(a2) * j), 1, 1, "#4b3f72"); r(7, 7, 2, 2, "#e5484d"); }; }
  DRAW.clock0 = function (x, r) { fill(x, ell(8, 8, 6.6, 6.6), "#f6f1e4", [1, 1, 14, 14]); r(7, 2, 2, 1, "#a6a2b5"); r(7, 13, 2, 1, "#a6a2b5"); r(2, 7, 1, 2, "#a6a2b5"); r(13, 7, 1, 2, "#a6a2b5"); };
  DRAW.oclock = clockAt(3, 0); DRAW.halfpast = clockAt(2, 30); DRAW.quarterpast = clockAt(4, 15); DRAW.quarterto = clockAt(5, 45);
  DRAW.clock = clockAt(10, 10);
  ["red", "green", "yellow", "orange"].forEach(function (c) {
    var col = { red: "#e5484d", green: "#4caf50", yellow: "#f6c945", orange: "#f28a2a" }[c];
    DRAW["c_" + c] = function (x) { fill(x, function (a, b) { return ell(8, 8.5, 6, 5)(a, b) || ell(4, 12.5, 2, 1.6)(a, b) || ell(13, 4, 1.4, 1.4)(a, b) || ell(12.5, 13, 1.2, 1.2)(a, b); }, col, [2, 3, 12, 11]); };
  });
  [1, 2, 3, 4, 5].forEach(function (n) {
    var pips = { 1: [[7, 7]], 2: [[4, 4], [10, 10]], 3: [[4, 4], [7, 7], [10, 10]], 4: [[4, 4], [10, 4], [4, 10], [10, 10]], 5: [[4, 4], [10, 4], [7, 7], [4, 10], [10, 10]] }[n];
    DRAW["n" + n] = function (x, r) { fill(x, function (a, b) { return a >= 1.5 && a < 14.5 && b >= 1.5 && b < 14.5 && !((a < 2.5 || a > 13.5) && (b < 2.5 || b > 13.5)); }, "#fbf6ea", [1, 1, 14, 14]); pips.forEach(function (q) { r(q[0], q[1], 2, 2, "#4b3f72"); }); };
  });
  function icon(name) {
    if (CACHE[name]) return CACHE[name];
    var c = cv(), x = c.getContext("2d"), p = P(x), f = DRAW[name] || DRAW.q;
    f(x, p.r); selout(c);
    return (CACHE[name] = c);
  }
  function url(name) { return URLS[name] || (URLS[name] = icon(name).toDataURL()); }
  function html(name, px, cls) { return "<img class='ic" + (cls ? " " + cls : "") + "' src='" + url(name) + "' alt='' width='" + (px || 24) + "' height='" + (px || 24) + "'>"; }
  window.LPX = { icon: icon, url: url, html: html, has: function (n) { return !!DRAW[n]; } };
})();
