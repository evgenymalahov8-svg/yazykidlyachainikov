/* Пиксельные достопримечательности — рисуются кодом по типу и цветам.
   LMK.draw(type, o) → canvas. Типы: clocktower, wheel, palace, statue, skyscraper, gate, tvtower, cathedral, column. */
(function () {
  "use strict";
  function cv(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; function f(v) { return Math.max(0, Math.min(255, Math.round(v * k))); } return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1); }
  function selout(c, k) {
    var x = c.getContext("2d"), w = c.width, h = c.height, d = x.getImageData(0, 0, w, h), p = d.data, o = new Uint8ClampedArray(p); k = k || 0.45;
    for (var y = 0; y < h; y++) for (var xx = 0; xx < w; xx++) { var i = (y * w + xx) * 4; if (p[i + 3]) continue; var j = -1; if (xx > 0 && p[i - 1]) j = i - 4; else if (xx < w - 1 && p[i + 7]) j = i + 4; else if (y > 0 && p[i - w * 4 + 3]) j = i - w * 4; else if (y < h - 1 && p[i + w * 4 + 3]) j = i + w * 4; if (j < 0) continue; o[i] = p[j] * k; o[i + 1] = p[j + 1] * k; o[i + 2] = p[j + 2] * (k + 0.05); o[i + 3] = 255; }
    d.data.set(o); x.putImageData(d, 0, 0); return c;
  }
  function R(x) { return function (a, b, w, h, col) { x.fillStyle = col; x.fillRect(Math.round(a), Math.round(b), Math.round(w), Math.round(h)); }; }
  function windows(r, x0, y0, w, h, stepX, stepY, col, frame) { for (var y = y0; y + 6 <= y0 + h; y += stepY) for (var x = x0; x + 4 <= x0 + w; x += stepX) { if (frame) r(x - 1, y - 1, 6, 8, frame); r(x, y, 4, 6, col); r(x, y, 4, 1, shade(col, 1.25)); } }
  function clockFace(r, cx, cy, rad) { for (var y = -rad; y <= rad; y++) for (var x = -rad; x <= rad; x++) { var d = x * x + y * y; if (d <= rad * rad) r(cx + x, cy + y, 1, 1, d > (rad - 1.5) * (rad - 1.5) ? "#c9a24a" : "#f6f1e4"); } r(cx, cy - rad + 2, 1, rad - 2, "#2b2540"); r(cx, cy, rad - 3, 1, "#2b2540"); }
  var D = {
    baiterek: function (o) {
      var c = cv(70, 128), x = c.getContext("2d"), r = R(x);
      r(15, 116, 40, 12, "#d8d2c4"); r(15, 116, 40, 2, "#efeae0");
      for (var y = 40; y < 116; y++) { var t = (y - 40) / 76, hw = 4 + Math.abs(Math.sin(t * Math.PI * 1.1)) * 9 + (1 - t) * 3; r(35 - hw, y, 2, 1, "#f4f1ea"); r(35 + hw - 2, y, 2, 1, "#d9d4c8"); if (y % 6 === 0) { r(35 - hw, y, hw * 2, 1, "#e9e5dc"); } }
      r(33, 40, 4, 76, "#cfc8b8");
      for (var a = 0; a < 7; a++) { r(35 - 10 - a, 34 - a * 2, 3, 2, "#f4f1ea"); r(35 + 8 + a, 34 - a * 2, 3, 2, "#d9d4c8"); }
      for (var k = -13; k <= 13; k++) { var w = Math.round(Math.sqrt(169 - k * k)); r(35 - w, 22 + k, w * 2, 1, k < -6 ? "#ffe28a" : k > 5 ? "#c9961e" : "#f2c13a"); }
      r(27, 15, 4, 3, "#fff6c8"); r(24, 22, 22, 1, "#9fd6ee");
      return selout(c);
    },
    tent: function (o) {
      var c = cv(150, 110), x = c.getContext("2d"), r = R(x);
      for (var y = 0; y < 106; y++) { var t = y / 106, hw = 6 + Math.pow(t, 1.3) * 66, cx = 82 - t * 8; for (var xx = Math.round(cx - hw); xx < cx + hw; xx++) { var u = (xx - (cx - hw)) / (2 * hw); r(xx, y + 4, 1, 1, (Math.floor(u * 14) + Math.floor(y / 9)) % 2 ? "#cfe3ec" : "#b7d4e2"); } }
      for (var l = 0; l < 6; l++) for (var y2 = 0; y2 < 106; y2 += 2) { var t2 = y2 / 106, hw2 = 6 + Math.pow(t2, 1.3) * 66, cx2 = 82 - t2 * 8; r(cx2 - hw2 + (l / 5) * hw2 * 2, y2 + 4, 1, 1, "#8fb3c4"); }
      r(84, 0, 3, 8, "#9aa3ad"); r(10, 106, 132, 4, "#a9b0b8");
      return selout(c);
    },
    mosque: function (o) {
      var c = cv(170, 112), x = c.getContext("2d"), r = R(x), wall = "#f6f4ee", dome = o.dome || "#38a8c8";
      r(20, 60, 130, 52, wall); r(20, 60, 130, 3, "#ffffff"); for (var a = 30; a < 140; a += 16) { r(a, 74, 10, 20, "#9fd6ee"); for (var k = 0; k < 5; k++) r(a + 5 - k, 74 - k, k * 2, 1, "#9fd6ee"); }
      r(75, 86, 20, 26, "#c9a24a");
      for (var k2 = 0; k2 < 34; k2++) { var hw = Math.round(Math.sin(k2 / 34 * Math.PI * 0.95 + 0.1) * 26); r(85 - hw, 26 + k2, hw * 2, 1, k2 < 6 ? "#7fd0e6" : dome); }
      r(84, 16, 2, 10, "#f2c13a"); r(81, 14, 8, 3, "#f2c13a");
      [[48, 46, 12], [122, 46, 12]].forEach(function (d) { for (var k = 0; k < 16; k++) { var hw = Math.round(Math.sin(k / 16 * Math.PI * 0.95 + 0.1) * d[2]); r(d[0] - hw, d[1] + k - 2, hw * 2, 1, dome); } });
      [[6, 0], [156, 0]].forEach(function (m) { r(m[0], 10, 8, 102, wall); r(m[0] + 6, 10, 2, 102, "#dcd8cc"); r(m[0] - 1, 40, 10, 3, "#e6e2d6"); r(m[0] - 1, 70, 10, 3, "#e6e2d6"); for (var k = 0; k < 10; k++) r(m[0] + 4 - k * 0.4, k, k * 0.8 + 1, 1, dome); });
      return selout(c);
    },
    clocktower: function (o) {
      var c = cv(150, 128), x = c.getContext("2d"), r = R(x), s = o.stone || "#d9b77a";
      // крыло здания
      r(0, 78, 150, 50, shade(s, 0.95)); r(0, 76, 150, 3, shade(s, 0.8)); for (var t = 0; t < 150; t += 6) r(t, 72, 3, 5, shade(s, 0.85)); windows(r, 4, 84, 142, 40, 8, 13, "#8a7a5a");
      // башня
      var tx = 88; r(tx, 26, 30, 102, s); r(tx, 26, 3, 102, shade(s, 1.15)); r(tx + 27, 26, 3, 102, shade(s, 0.8));
      for (var y = 40; y < 126; y += 9) { r(tx + 4, y, 2, 6, shade(s, 0.75)); r(tx + 14, y, 2, 6, shade(s, 0.75)); r(tx + 24, y, 2, 6, shade(s, 0.75)); }
      r(tx - 2, 24, 34, 4, shade(s, 0.85)); clockFace(r, tx + 15, 36, 10);
      r(tx + 2, 10, 26, 14, shade(s, 0.9)); for (var k = 0; k < 14; k++) r(tx + 15 - (14 - k), -0 + k - 4 + 4, (14 - k) * 2, 1, "#4f6b6b");
      r(tx + 14, 0, 2, 6, "#4f6b6b"); r(tx + 4, 12, 3, 8, "#8a7a5a"); r(tx + 23, 12, 3, 8, "#8a7a5a");
      return selout(c);
    },
    wheel: function (o) {
      var c = cv(150, 128), x = c.getContext("2d"), r = R(x), cx = 75, cy = 56, rad = 52, col = o.color || "#f2f2f2";
      for (var a = 0; a < 360; a += 0.6) { var t = a * Math.PI / 180; r(cx + Math.cos(t) * rad, cy + Math.sin(t) * rad, 2, 2, col); r(cx + Math.cos(t) * (rad - 5), cy + Math.sin(t) * (rad - 5), 1, 1, shade(col, 0.8)); }
      for (var sp = 0; sp < 16; sp++) { var t2 = sp * Math.PI / 8; for (var d = 4; d < rad - 4; d += 1.2) r(cx + Math.cos(t2) * d, cy + Math.sin(t2) * d, 1, 1, shade(col, 0.85)); var px = cx + Math.cos(t2) * (rad + 3), py = cy + Math.sin(t2) * (rad + 3); r(px - 3, py - 2, 7, 5, o.pod || "#9fd6ee"); r(px - 3, py - 2, 7, 1, "#ffffff"); }
      r(cx - 4, cy - 4, 8, 8, shade(col, 0.7));
      for (var l = 0; l < 70; l++) { r(cx - 2 - l * 0.45, cy + l, 3, 1, "#b8bcc8"); r(cx - 1 + l * 0.45, cy + l, 3, 1, "#b8bcc8"); }
      r(30, 124, 90, 4, "#8a8f9e");
      return selout(c);
    },
    palace: function (o) {
      var c = cv(176, 96), x = c.getContext("2d"), r = R(x), s = o.stone || "#efe6d2", w = 176;
      r(0, 30, w, 66, s); r(0, 28, w, 4, shade(s, 0.85)); r(0, 30, w, 2, shade(s, 1.08));
      for (var b = 0; b < w; b += 8) r(b, 22, 5, 7, shade(s, 0.9));
      if (o.dome) { for (var k = 0; k < 26; k++) { var hw = Math.round(Math.sqrt(26 * 26 - (26 - k) * (26 - k)) * 0.9); r(w / 2 - hw, 2 + k, hw * 2, 1, k < 4 ? shade(o.dome, 1.15) : o.dome); } r(w / 2 - 1, -0, 2, 4, "#c9a24a"); for (var s2 = -1; s2 <= 1; s2 += 2) for (var k2 = 0; k2 < 12; k2++) { var hw2 = Math.round(Math.sqrt(144 - (12 - k2) * (12 - k2))); r(w / 2 + s2 * 62 - hw2, 12 + k2, hw2 * 2, 1, o.dome); } }
      else { r(w / 2 - 30, 14, 60, 16, s); for (var t = 0; t < 14; t++) r(w / 2 - 30 + t * 2, 14 - t * 0.7 + 1, 60 - t * 4, 1, shade(s, 0.9)); r(w / 2 - 1, 0, 2, 10, "#6b4a2a"); r(w / 2 + 1, 0, 10, 6, o.flag || "#e5484d"); }
      for (var col = 54; col < w - 54; col += 10) { r(col, 38, 5, 50, shade(s, 1.08)); r(col + 4, 38, 1, 50, shade(s, 0.85)); }
      windows(r, 6, 38, 44, 50, 8, 16, "#8ecae6", shade(s, 0.75)); windows(r, w - 48, 38, 44, 50, 8, 16, "#8ecae6", shade(s, 0.75));
      r(w / 2 - 8, 72, 16, 24, "#6b4a2a"); r(0, 92, w, 4, shade(s, 0.8));
      if (o.fence) { for (var f = 0; f < w; f += 4) r(f, 86, 1, 10, "#2b2540"); r(0, 86, w, 1, "#c9a24a"); }
      return selout(c);
    },
    statue: function (o) {
      var c = cv(80, 128), x = c.getContext("2d"), r = R(x), g = o.color || "#6fb8a0";
      r(16, 84, 48, 44, "#c9b89a"); r(16, 84, 48, 3, "#e0d2b6"); r(22, 70, 36, 16, "#d8c8aa"); r(22, 70, 36, 2, "#eadcc0"); for (var y = 92; y < 124; y += 8) r(20, y, 40, 1, "#b0a080");
      r(30, 34, 20, 36, g); r(28, 50, 24, 20, g); r(30, 34, 3, 36, shade(g, 1.2)); r(46, 34, 4, 36, shade(g, 0.8));
      r(34, 24, 12, 12, g); r(35, 25, 3, 3, shade(g, 1.25)); for (var s = 0; s < 7; s++) r(31 + s * 3, 18 + (s % 2 ? 2 : 0), 2, 6, g);
      r(46, 6, 4, 30, g); r(44, 0, 8, 6, "#ffcf3f"); r(46, -0, 4, 2, "#fff3b0"); r(24, 40, 8, 10, shade(g, 0.9));
      return selout(c);
    },
    skyscraper: function (o) {
      var c = cv(80, 128), x = c.getContext("2d"), r = R(x), s = o.stone || "#b8b4ae";
      [[4, 76, 72, 52], [12, 46, 56, 32], [20, 22, 40, 26], [28, 10, 24, 14]].forEach(function (b, i) { r(b[0], b[1], b[2], b[3], s); r(b[0], b[1], 3, b[3], shade(s, 1.15)); r(b[0] + b[2] - 3, b[1], 3, b[3], shade(s, 0.82)); r(b[0], b[1], b[2], 2, shade(s, 1.1)); windows(r, b[0] + 5, b[1] + 4, b[2] - 10, b[3] - 6, 6, 8, i % 2 ? "#9fd6ee" : "#8ecae6"); });
      r(38, 0, 4, 12, "#d0ccc6"); r(39, -0, 2, 2, "#e5484d");
      return selout(c);
    },
    gate: function (o) {
      var c = cv(160, 96), x = c.getContext("2d"), r = R(x), s = o.stone || "#e0d2b2", w = 160;
      if (o.arch) { r(40, 20, 80, 76, s); r(40, 18, 80, 6, shade(s, 0.85)); for (var y = 0; y < 50; y++) { var hw = y < 20 ? Math.sqrt(400 - (20 - y) * (20 - y)) : 20; x.clearRect(Math.round(80 - hw), 46 + y, Math.round(hw * 2), 1); } r(52, 92, 56, 4, shade(s, 0.8)); r(46, 26, 68, 10, shade(s, 0.92)); r(40, 92, 80, 4, shade(s, 0.8)); return selout(c); }
      r(4, 20, w - 8, 16, s); r(4, 18, w - 8, 3, shade(s, 0.85)); r(4, 34, w - 8, 2, shade(s, 0.8)); for (var t = 10; t < w - 10; t += 6) r(t, 24, 3, 6, shade(s, 0.88));
      for (var col = 8; col < w - 8; col += 24) { r(col, 36, 10, 56, shade(s, 1.05)); r(col + 8, 36, 2, 56, shade(s, 0.82)); r(col - 1, 36, 12, 3, shade(s, 0.9)); }
      r(0, 90, w, 6, shade(s, 0.85));
      if (o.quadriga) { r(w / 2 - 22, 8, 44, 12, shade(s, 0.9)); r(w / 2 - 18, 0, 36, 10, "#5f8f7a"); for (var h = 0; h < 4; h++) r(w / 2 - 18 + h * 9, 6, 6, 6, "#4f7a66"); r(w / 2 - 2, -0, 4, 4, "#ffcf3f"); }
      return selout(c);
    },
    tvtower: function (o) {
      var c = cv(80, 128), x = c.getContext("2d"), r = R(x), m = o.color || "#c9ccd4";
      if (o.lattice) { for (var y = 30; y < 128; y++) { var hw = 4 + (y - 30) * 0.22; r(40 - hw, y, 2, 1, "#d84a4a"); r(40 + hw - 2, y, 2, 1, "#d84a4a"); if (y % 8 === 0) r(40 - hw, y, hw * 2, 1, y % 16 ? "#d84a4a" : "#f2f2f2"); } for (var y2 = 0; y2 < 30; y2++) r(39, y2, 2, 1, y2 % 6 < 3 ? "#d84a4a" : "#f2f2f2"); r(30, 40, 20, 8, "#9fd6ee"); return selout(c); }
      r(36, 50, 8, 78, m); r(36, 50, 2, 78, shade(m, 1.15)); r(30, 120, 20, 8, shade(m, 0.85));
      for (var k = -12; k <= 12; k++) { var hw2 = Math.round(Math.sqrt(144 - k * k)); r(40 - hw2, 38 + k, hw2 * 2, 1, k < -6 ? shade(m, 1.2) : k > 6 ? shade(m, 0.8) : m); }
      r(28, 37, 24, 3, "#8ecae6"); r(38, 8, 4, 18, m); for (var a = 0; a < 18; a += 4) r(38, 8 + a, 4, 2, "#e5484d"); r(39, 0, 2, 8, "#e5484d");
      return selout(c);
    },
    cathedral: function (o) {
      var c = cv(150, 128), x = c.getContext("2d"), r = R(x), s = o.stone || "#cfc3a8", roof = o.roof || "#3f6f8a";
      if (o.onion) {
        r(20, 60, 110, 68, s); r(20, 60, 110, 3, shade(s, 1.12)); windows(r, 28, 72, 94, 50, 12, 20, "#8ecae6", shade(s, 0.8));
        [[75, 22, 16], [36, 44, 9], [114, 44, 9], [56, 40, 8], [94, 40, 8]].forEach(function (d) { r(d[0] - d[2] * 0.6, d[1] + d[2] - 2, d[2] * 1.2, 22, s); for (var k = 0; k < d[2] * 1.6; k++) { var t = k / (d[2] * 1.6), hw = Math.sin(t * Math.PI) * d[2] * (t < 0.6 ? 0.9 + t : 1.5 - t * 0.6); r(d[0] - hw, d[1] - d[2] * 0.6 + k, hw * 2, 1, k < 3 ? shade(o.dome || "#4caf50", 1.2) : o.dome || "#4caf50"); } r(d[0], d[1] - d[2] * 0.6 - 7, 1, 7, "#ffcf3f"); r(d[0] - 2, d[1] - d[2] * 0.6 - 5, 5, 1, "#ffcf3f"); });
        r(68, 104, 14, 24, "#6b4a2a");
        return selout(c);
      }
      r(10, 70, 130, 58, s); for (var k2 = 0; k2 < 28; k2++) r(10 + k2, 70 - k2, 130 - k2 * 2, 1, (k2 + Math.floor(k2 / 3)) % 4 < 2 ? roof : shade(roof, 1.35));
      for (var z = 0; z < 130; z += 10) for (var q = 0; q < 6; q++) r(10 + z + q, 50 + q, 2, 1, "#e9c46a");
      var tx = 100; r(tx, 10, 24, 118, s); for (var t2 = 0; t2 < 24; t2++) r(tx + 12 - (24 - t2) * 0.5, -0 + t2 - 14 + 14, (24 - t2), 1, shade(s, 0.9)); r(tx + 11, 0, 2, 6, "#c9a24a");
      for (var y3 = 30; y3 < 120; y3 += 14) { r(tx + 6, y3, 3, 9, "#6a5a4a"); r(tx + 15, y3, 3, 9, "#6a5a4a"); }
      windows(r, 18, 84, 76, 40, 12, 20, "#b56fd0", shade(s, 0.8)); r(48, 104, 14, 24, "#6b4a2a");
      return selout(c);
    },
    column: function (o) {
      var c = cv(60, 128), x = c.getContext("2d"), r = R(x), s = o.stone || "#e6dcc8";
      r(6, 104, 48, 24, s); r(6, 104, 48, 3, shade(s, 1.1)); r(12, 96, 36, 10, shade(s, 0.95));
      r(24, 22, 12, 76, s); r(24, 22, 3, 76, shade(s, 1.15)); r(33, 22, 3, 76, shade(s, 0.82)); for (var y = 30; y < 96; y += 10) r(24, y, 12, 1, shade(s, 0.88));
      r(21, 18, 18, 5, shade(s, 0.9)); var g = "#f2c13a"; r(27, 4, 6, 14, g); r(28, 0, 4, 5, g); r(17, 6, 10, 3, g); r(33, 6, 10, 3, g); r(15, 4, 4, 3, g); r(41, 4, 4, 3, g); r(28, 1, 2, 2, "#fff3b0");
      return selout(c);
    }
  };
  window.LMK = { draw: function (type, o) { return (D[type] || D.palace)(o || {}); } };
})();
