/* «Турист в большом городе» — пиксельная игра для изучения английского.
   Британский вариант курса → Лондон, американский → Нью-Йорк. Игрок — турист: спрашивает дорогу,
   заселяется в отель, покупает в магазине, заказывает кофе, берёт билет в метро, отвечает прохожим,
   который час. Незнакомые слова разгадываются в блокноте (как в Chants of Sennaar).
   Графика рисуется кодом. Сохранение: localStorage "en_v1_city". */
(function () {
  "use strict";
  var KEY = "", T = 16, W = 48, H = 34;
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var TOUCH = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  var I = window.LPX;

  // ================= ЯЗЫК, ГОРОД И ДИАЛЕКТ =================
  // Пакет языка (pack-*.js): города по диалекту, слова блокнота, реплики, деньги, достопримечательности.
  var LQ = /[?&]lang=(en|es|de|kk)/.exec(location.search), LANG = LQ ? LQ[1] : "en", P = (window.CITY_PACKS || {})[LANG] || window.CITY_PACKS.en;
  KEY = P.keys.save;
  var DIA = Object.keys(P.cities)[0];
  try { var st = JSON.parse(localStorage.getItem(P.keys.set) || "{}") || {}; if (P.cities[st.dialect]) DIA = st.dialect; } catch (e) {}
  var Q = /[?&]city=([a-z]+)/.exec(location.search); if (Q && P.cityParam[Q[1]]) DIA = P.cityParam[Q[1]];
  var C = P.cities[DIA], US = C.drive === "right" && LANG === "en";
  C.signs.hotel = C.signs.hotel || "HOTEL";
  function price(c) { if (!C.minor) return c + " " + C.cur; var d = Math.floor(c / 100), r = c % 100; return C.curAfter ? d + "," + (r < 10 ? "0" : "") + r + " " + C.cur : C.cur + d + "." + (r < 10 ? "0" : "") + r; }
  function priceSay(c) { return P.priceSay(c, C); }
  var PAGES = P.pages(C, DIA !== Object.keys(P.cities)[0]);
  var WORDS = {}; PAGES.forEach(function (p) { p.w.forEach(function (w) { WORDS[w[0]] = w; }); });

  // ================= СОСТОЯНИЕ =================
  function fresh() { return { v: 2, dia: DIA, time: 600, money: C.start, q: 0, bag: ["suitcase", "passport"], seen: {}, solved: {}, picks: {}, px: 6.5, py: 26.7, dir: 2, intro: false, sound: true, room: 0, nextAsk: 60, done: {}, photos: {} }; }
  var S = (function () { try { var all = JSON.parse(localStorage.getItem(KEY) || "null"); var r = all && all[DIA]; return r && r.v === 2 ? r : fresh(); } catch (e) { return fresh(); } })();
  function save() { try { var all = JSON.parse(localStorage.getItem(KEY) || "null") || {}; if (all.v) all = {}; all[DIA] = S; localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} }
  function courseXp(n) { try { var p = JSON.parse(localStorage.getItem(P.keys.prog) || "{}") || {}; if (LANG === "kk") { p.xp = (p.xp || 0) + n; } else p.xp = (p.xp || 0) + n; localStorage.setItem(P.keys.prog, JSON.stringify(p)); } catch (e) {} }
  function courseWord(w) { if (!P.keys.srs) return; try { var s = JSON.parse(localStorage.getItem(P.keys.srs) || "{}") || {}; if (!s[w]) { var d = new Date(); s[w] = { b: 0, due: Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000) }; localStorage.setItem(P.keys.srs, JSON.stringify(s)); } } catch (e) {} }

  // ================= УТИЛИТЫ =================
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bt(html, cls, fn) { var b = el("button", "pbtn" + (cls ? " " + cls : ""), html); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = rnd(i + 1), t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
  function hash(x, y, k) { var h = (x * 374761393 + y * 668265263 + (k || 0) * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function canvas(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function ic(n, px) { return I.html(n, px || 22); }
  function clockStr(t) { var h = Math.floor(t / 60) % 24, m = Math.floor(t % 60); return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }
  function solvedWord(w) { for (var i = 0; i < PAGES.length; i++) if (S.solved[i] && PAGES[i].w.some(function (x) { return x[0] === w; })) return true; return false; }
  function pageReady(i) { return PAGES[i].w.every(function (w) { return S.seen[w[0]]; }); }

  // ---- звук и речь ----
  var AC = null;
  function beep(f, d, type, vol) { if (!S.sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.type = type || "square"; o.frequency.value = f; g.gain.setValueAtTime(vol || 0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d); } catch (e) {} }
  function sfx(k) { if (k === "ok") { beep(784, 0.08, "triangle"); setTimeout(function () { beep(1175, 0.14, "triangle"); }, 80); } else if (k === "bad") beep(180, 0.2, "sawtooth", 0.035); else if (k === "pop") beep(660, 0.05, "triangle", 0.05); else if (k === "coin") { beep(988, 0.07); setTimeout(function () { beep(1319, 0.12); }, 70); } else if (k === "page") [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { beep(f, 0.12, "triangle", 0.06); }, i * 90); }); else if (k === "door") beep(330, 0.12, "sine", 0.06); }
  var synth = window.speechSynthesis || null;
  function speak(text) {
    if (!synth || !text) return;
    try {
      synth.cancel(); var u = new SpeechSynthesisUtterance(C.ttsText ? C.ttsText(text) : text); u.lang = C.tts; u.rate = 0.88;
      var vs = synth.getVoices() || [], base = C.tts.slice(0, 2), re = new RegExp("^" + C.tts.replace("-", "[-_]"), "i");
      var v = vs.filter(function (x) { return re.test(x.lang); })[0] || vs.filter(function (x) { return x.lang.slice(0, 2).toLowerCase() === base; })[0];
      if (!v && C.ttsFallback) { u.lang = C.ttsFallback; u.text = C.ttsText ? C.ttsText(text, true) : text; }
      else if (v && !IOS) u.voice = v;
      synth.speak(u);
    } catch (e) {}
  }
  // ================= ПИКСЕЛЬНАЯ ГРАФИКА =================
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; function f(v) { return Math.max(0, Math.min(255, Math.round(v * k))); } return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1); }
  // мягкий цветной контур
  function selout(c, k) {
    var x = c.getContext("2d"), w = c.width, h = c.height, d = x.getImageData(0, 0, w, h), p = d.data, o = new Uint8ClampedArray(p); k = k || 0.42;
    for (var y = 0; y < h; y++) for (var xx = 0; xx < w; xx++) {
      var i = (y * w + xx) * 4; if (p[i + 3]) continue;
      var j = -1; if (xx > 0 && p[i - 1]) j = i - 4; else if (xx < w - 1 && p[i + 7]) j = i + 4; else if (y > 0 && p[i - w * 4 + 3]) j = i - w * 4; else if (y < h - 1 && p[i + w * 4 + 3]) j = i + w * 4;
      if (j < 0) continue; o[i] = p[j] * k; o[i + 1] = p[j + 1] * k; o[i + 2] = p[j + 2] * (k + 0.05); o[i + 3] = 255;
    }
    d.data.set(o); x.putImageData(d, 0, 0); return c;
  }
  // человечек 16×20
  function person(f, dir, frame) {
    var c = canvas(16, 20), x = c.getContext("2d"), skin = f.skin, hair = f.hair, top = f.top, pants = f.pants, style = f.style;
    function r(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    var l1 = frame === 1 ? -1 : 0, l2 = frame === 2 ? -1 : 0;
    if (dir === 1 || dir === 2) { r(6, 15 + l1, 2, 4, pants); r(8, 15 + l2, 2, 4, shade(pants, 0.82)); r(6, 18 + l1, 2, 1, "#3b2a22"); r(8, 18 + l2, 2, 1, "#3b2a22"); }
    else { r(5, 15 + l1, 2, 4, pants); r(9, 15 + l2, 2, 4, pants); r(5, 18 + l1, 2, 1, "#3b2a22"); r(9, 18 + l2, 2, 1, "#3b2a22"); }
    r(4, 10, 8, 5, top); r(4, 10, 8, 1, shade(top, 1.15)); r(4, 14, 8, 1, shade(top, 0.82));
    if (f.pack && dir !== 0) { var bx = dir === 1 ? 9 : dir === 2 ? 3 : 4; r(bx, 10, dir === 3 ? 8 : 4, 5, f.pack); r(bx, 10, dir === 3 ? 8 : 4, 1, shade(f.pack, 1.2)); }
    var sw = frame === 1 ? 1 : frame === 2 ? -1 : 0;
    if (dir === 0 || dir === 3) { r(3, 10 + sw, 1, 4, top); r(12, 10 - sw, 1, 4, top); r(3, 14 + sw, 1, 1, skin); r(12, 14 - sw, 1, 1, skin); }
    else { var ax = dir === 1 ? 7 + sw : 8 - sw; r(ax, 11, 2, 3, shade(top, 0.9)); r(ax, 14, 2, 1, skin); }
    if (f.pack && dir === 0) { r(4, 10, 1, 4, f.pack); r(11, 10, 1, 4, f.pack); }
    r(4, 2, 8, 8, skin); r(4, 2, 8, 1, shade(skin, 1.08)); r(4, 9, 8, 1, shade(skin, 0.9));
    if (style === 2) { r(4, 2, 8, 1, hair); r(4, 3, 1, 4, hair); r(11, 3, 1, 4, hair); }
    else {
      r(4, 1, 8, 3, hair); r(5, 1, 3, 1, shade(hair, 1.25));
      if (dir === 3) r(4, 1, 8, style === 1 ? 10 : 8, hair);
      else if (dir === 0) { r(4, 4, 1, style === 1 ? 7 : 3, hair); r(11, 4, 1, style === 1 ? 7 : 3, hair); }
      else if (dir === 1) r(8, 1, 4, style === 1 ? 10 : 7, hair);
      else r(4, 1, 4, style === 1 ? 10 : 7, hair);
    }
    if (f.cap) { r(3, 1, 10, 2, f.cap); if (dir === 0) r(4, 3, 8, 1, shade(f.cap, 0.8)); else if (dir === 1) r(2, 3, 4, 1, f.cap); else if (dir === 2) r(10, 3, 4, 1, f.cap); }
    var eye = "#2b2540";
    if (dir === 0) { r(6, 6, 1, 2, eye); r(9, 6, 1, 2, eye); r(5, 8, 1, 1, "#f2a0a0"); r(10, 8, 1, 1, "#f2a0a0"); }
    else if (dir === 1) { r(5, 6, 1, 2, eye); r(4, 8, 1, 1, "#f2a0a0"); }
    else if (dir === 2) { r(10, 6, 1, 2, eye); r(11, 8, 1, 1, "#f2a0a0"); }
    return selout(c, 0.38);
  }
  var SPR = {};
  function sprite(f, dir, frame) { var k = f.id + dir + frame; return SPR[k] || (SPR[k] = person(f, dir, frame)); }
  var HERO = { id: "hero", skin: "#f5cfa8", hair: "#5a3420", top: "#4fb3a6", pants: "#3b4a7a", style: 0, pack: "#e0703a" };
  var FOLK = [
    { id: "a", name: "Emma", skin: "#f2c9a0", hair: "#c0392b", top: "#3d8bd9", pants: "#2c3e70", style: 1 }, { id: "b", name: "Mr Clark", skin: "#e8b98d", hair: "#d8d8d8", top: "#7a5230", pants: "#3b3b3b", style: 2 },
    { id: "c", name: "Lucy", skin: "#ffd9b8", hair: "#f4c542", top: "#ff7fb0", pants: "#6b4fa0", style: 1 }, { id: "d", name: "Jack", skin: "#c58c5c", hair: "#2b1d12", top: "#4caf50", pants: "#2c3e50", style: 0 },
    { id: "e", name: "Mrs Hill", skin: "#f0c8a4", hair: "#b0b0b0", top: "#2e8b57", pants: "#5b3a29", style: 1 }, { id: "f", name: "Leo", skin: "#8d5a3b", hair: "#111111", top: "#f6f1e4", pants: "#333344", style: 0, cap: "#e5484d" },
    { id: "g", name: "Sam", skin: "#f6d1b1", hair: "#6d4c41", top: "#ff9800", pants: "#37474f", style: 0 }, { id: "h", name: "Maya", skin: "#d8a07a", hair: "#4a2511", top: "#e91e63", pants: "#1b5e20", style: 1 },
    { id: "i", name: "Omar", skin: "#b97a56", hair: "#1a1a1a", top: "#00897b", pants: "#283593", style: 0 }, { id: "j", name: "Grace", skin: "#7a4a30", hair: "#1a1a1a", top: "#ffd166", pants: "#4b3f72", style: 1 }
  ];
  var STAFF = {
    guide: { id: "guide", name: P.roles.guide[Object.keys(P.cities).indexOf(DIA)] || P.roles.guide[0], skin: "#e9b88f", hair: "#3b2414", top: US ? "#2d4a8a" : "#e5484d", pants: "#2b2540", style: 1, cap: US ? "#1f3568" : null },
    hotel: { id: "hotel", name: P.roles.hotel, skin: "#f1c27d", hair: "#2b1d12", top: "#2b2540", pants: "#2b2540", style: 0 },
    shop: { id: "shop", name: P.roles.shop, skin: "#c68642", hair: "#111111", top: "#3fae5a", pants: "#333", style: 1 },
    cafe: { id: "cafe", name: P.roles.cafe, skin: "#ffe0bd", hair: "#d35400", top: "#6d4c41", pants: "#333", style: 1, cap: "#6d4c41" },
    station: { id: "station", name: P.roles.station, skin: "#8d5524", hair: "#2b1d12", top: "#1e5aa8", pants: "#2b2540", style: 0, cap: "#1e5aa8" },
    museum: { id: "museum", name: P.roles.museum, skin: "#f3d2b3", hair: "#7b4a2a", top: "#7a2f5a", pants: "#2b2540", style: 1 }
  };

  // ---- тайлы ----
  var PAL = { road: "#5f6274", road2: "#565869", line: "#f2e7c9", walk: "#d6cfc2", walk2: "#c7bfb0", grass: "#79c25b", grass2: "#64ad4c", grass3: "#9bd56f", plaza: "#e6d6b4", plaza2: "#d8c59e", water: "#56b3e0", water2: "#3d95c9", front: "#cdb89a" };
  var ground = [], solid = [];
  for (var yy = 0; yy < H; yy++) { ground.push([]); solid.push([]); for (var xx = 0; xx < W; xx++) { ground[yy].push("f"); solid[yy].push(false); } }
  function setG(x0, y0, x1, y1, g) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) if (ground[y] && ground[y][x] != null) ground[y][x] = g; }
  function setS(x0, y0, x1, y1, v) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) if (solid[y] && solid[y][x] != null) solid[y][x] = v; }
  var HROADS = [12, 24], VROADS = [15, 33];
  HROADS.forEach(function (y) { setG(0, y - 1, W - 1, y - 1, "k"); setG(0, y + 2, W - 1, y + 2, "k"); });
  VROADS.forEach(function (x) { setG(x - 1, 0, x - 1, H - 1, "k"); setG(x + 2, 0, x + 2, H - 1, "k"); });
  HROADS.forEach(function (y) { setG(0, y, W - 1, y + 1, "r"); });
  VROADS.forEach(function (x) { setG(x, 0, x + 1, H - 1, "r"); });
  // зебры
  [[12, 12], [18, 12], [30, 12], [36, 12], [12, 24], [18, 24], [30, 24], [36, 24]].forEach(function (p) { setG(p[0], p[1], p[0] + 1, p[1] + 1, "z"); });
  [[15, 9], [33, 9], [15, 15], [33, 15], [15, 21], [33, 21], [15, 27], [33, 27]].forEach(function (p) { setG(p[0], p[1], p[0] + 1, p[1] + 1, "Z"); });
  // парк
  setG(0, 0, 13, 10, "g"); setG(0, 5, 13, 6, "p"); setG(6, 0, 7, 10, "p"); setG(4, 3, 9, 8, "p");
  setG(5, 4, 8, 7, "w"); setS(5, 4, 8, 7, true);
  // перед домами
  setG(18, 0, 31, 10, "f"); setG(36, 0, 47, 10, "f"); setG(0, 15, 13, 22, "f"); setG(18, 15, 31, 22, "f"); setG(36, 15, 47, 22, "f"); setG(0, 27, 13, 33, "f"); setG(18, 27, 31, 33, "f"); setG(36, 27, 47, 33, "f");
  // ---- здания: x, y (верх), w, h (в тайлах), дверь (x тайла), стиль ----
  var BS = C.build, PL = { brick: ["brick", "#b5654a", "#c27a5a"], brown: ["brown", "#8a5a44", "#9a6a52"], plain: ["plain", "#e8c9a0", "#d9a98a"], pastel: ["plain", "#f2c6b4", "#b9d8c9"] }[BS] || ["brick", "#b5654a", "#c27a5a"];
  var BUILD = [
    { id: "hotel", x: 19, y: 1, w: 12, h: 9, door: 24, sign: C.signs.hotel, st: BS === "brown" ? "tower" : PL[0], wall: BS === "brown" ? "#c9a27e" : PL[1], roof: BS === "brown" ? "#6f5a4a" : "#4a3f5c", aw: ["#2b4a8a", "#f6f1e4"] },
    { id: "museum", x: 37, y: 1, w: 10, h: 9, door: 41, sign: C.signs.museum, st: "museum", wall: "#e8dcc4", roof: "#8a8172" },
    { id: "shop", x: 1, y: 16, w: 12, h: 6, door: 6, sign: C.signs.shop, st: PL[0], wall: PL[2], roof: "#5a4a5c", aw: ["#3fae5a", "#f6f1e4"] },
    { id: "cafe", x: 19, y: 16, w: 7, h: 6, door: 22, sign: C.signs.cafe, st: "shopfront", wall: "#e9c98f", roof: "#6d4c41", aw: ["#e5484d", "#f6f1e4"] },
    { id: "books", x: 26, y: 16, w: 5, h: 6, door: -1, sign: C.signs.books || "", st: "shopfront", wall: "#7fb3c8", roof: "#3d5a6b", aw: ["#2b4a8a", "#f6f1e4"] },
    { id: "station", x: 37, y: 16, w: 10, h: 6, door: 41, sign: C.signs.station, st: "station", wall: "#d7d2c8", roof: "#4a4f63" }
  ];
  // достопримечательности: три площадки в нижнем ряду кварталов
  var SLOTS = [[1, 27, 12, 6], [19, 27, 12, 6], [37, 27, 10, 6]];
  BUILD.forEach(function (b) { setS(b.x, b.y, b.x + b.w - 1, b.y + b.h - 1, true); });
  SLOTS.forEach(function (q) { setG(q[0], q[1], q[0] + q[2] - 1, q[1] + q[3] - 1, "g"); setG(q[0], q[1], q[0] + q[2] - 1, q[1], "p"); setG(q[0] + Math.floor(q[2] / 2) - 2, q[1], q[0] + Math.floor(q[2] / 2) + 1, q[1] + q[3] - 1, "p"); setS(q[0], q[1] + 1, q[0] + q[2] - 1, q[1] + q[3] - 1, true); });
  // края карты
  setS(0, 0, W - 1, 0, true); setS(0, H - 1, W - 1, H - 1, true); setS(0, 0, 0, H - 1, true); setS(W - 1, 0, W - 1, H - 1, true);

  function tileCanvas(g, x, y, fr) {
    var c = canvas(T, T), cx = c.getContext("2d"); function r(a, b, w, h, col) { cx.fillStyle = col; cx.fillRect(a, b, w, h); }
    if (g === "r" || g === "z" || g === "Z") {
      r(0, 0, T, T, PAL.road); for (var i = 0; i < 6; i++) r(Math.floor(hash(x, y, i) * 15), Math.floor(hash(x, y, i + 9) * 15), 1, 1, i % 2 ? PAL.road2 : "#6a6d80");
      var isH = HROADS.some(function (hy) { return y === hy || y === hy + 1; }), isV = VROADS.some(function (vx) { return x === vx || x === vx + 1; });
      if (g === "z") for (var k = 0; k < 4; k++) r(k * 4 + 1, 1, 2, 14, "#f2ece0");
      else if (g === "Z") for (var k2 = 0; k2 < 4; k2++) r(1, k2 * 4 + 1, 14, 2, "#f2ece0");
      else if (isH && !isV && HROADS.indexOf(y) >= 0 && x % 3 !== 0) r(0, 15, T, 1, PAL.line);
      else if (isV && !isH && VROADS.indexOf(x) >= 0 && y % 3 !== 0) r(15, 0, 1, T, PAL.line);
      return c;
    }
    if (g === "k") { r(0, 0, T, T, PAL.walk); r(0, 7, T, 1, PAL.walk2); r(0, 15, T, 1, PAL.walk2); r((y % 2) * 8 + 3, 0, 1, 7, PAL.walk2); r((y % 2) * 8 + 11, 8, 1, 7, PAL.walk2); if (hash(x, y, 4) > 0.8) r(Math.floor(hash(x, y, 5) * 13) + 1, Math.floor(hash(x, y, 6) * 13) + 1, 2, 1, "#e6e0d4"); return c; }
    if (g === "w") { r(0, 0, T, T, PAL.water); for (var w2 = 0; w2 < 4; w2++) r((Math.floor(hash(x, y, w2 + 3) * 12) + fr * 3) % 13, Math.floor(hash(x, y, w2 + 7) * 15), 3, 1, w2 % 2 ? "#8fd3f2" : PAL.water2); if (fr && hash(x, y, 31) > 0.6) r(Math.floor(hash(x, y, 32) * 14), Math.floor(hash(x, y, 33) * 14), 1, 1, "#ffffff"); return c; }
    if (g === "p") { r(0, 0, T, T, PAL.plaza); r(0, 7, T, 1, PAL.plaza2); r(0, 15, T, 1, PAL.plaza2); r(7, 0, 1, 7, PAL.plaza2); r(((x + y) % 2) * 8 + 3, 8, 1, 7, PAL.plaza2); return c; }
    if (g === "g") {
      r(0, 0, T, T, PAL.grass); for (var gg = 0; gg < 8; gg++) { var gx = Math.floor(hash(x, y, gg + 20) * 15), gy = Math.floor(hash(x, y, gg + 40) * 14); r(gx, gy, 1, 2, gg % 3 ? PAL.grass2 : PAL.grass3); }
      if (hash(x, y, 50) > 0.86) { var fc = ["#ff8fb8", "#ffd166", "#ffffff", "#9ec9ff"][Math.floor(hash(x, y, 51) * 4)], a = 3 + Math.floor(hash(x, y, 52) * 9), b = 3 + Math.floor(hash(x, y, 53) * 9); r(a, b + 1, 3, 1, fc); r(a + 1, b, 1, 3, fc); r(a + 1, b + 1, 1, 1, "#ffb300"); }
      return c;
    }
    r(0, 0, T, T, PAL.front); r(0, 0, T, 1, "#d9c6a8"); if (hash(x, y, 60) > 0.7) r(Math.floor(hash(x, y, 61) * 14), Math.floor(hash(x, y, 62) * 14), 2, 1, "#bfa98a"); return c;
  }
  var GROUND = [canvas(W * T, H * T), canvas(W * T, H * T)];
  GROUND.forEach(function (gc, fr) { var g = gc.getContext("2d"); for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) g.drawImage(tileCanvas(ground[y][x], x, y, fr), x * T, y * T); });

  // ---- здания ----
  function signText(x, text, cx, cy, fg, bg) {
    x.font = "bold 8px monospace"; var w = Math.ceil(x.measureText(text).width) + 8;
    x.fillStyle = shade(bg, 0.6); x.fillRect(Math.round(cx - w / 2) - 1, cy - 6, w + 2, 12);
    x.fillStyle = bg; x.fillRect(Math.round(cx - w / 2), cy - 5, w, 10);
    x.fillStyle = fg; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, cx, cy + 0.5);
  }
  function drawBuilding(b) {
    var wpx = b.w * T, hpx = b.h * T, c = canvas(wpx, hpx), lit = canvas(wpx, hpx), x = c.getContext("2d"), lx = lit.getContext("2d");
    function r(a, bb, w, h, col) { x.fillStyle = col; x.fillRect(a, bb, w, h); }
    var roofH = 12;
    r(0, 0, wpx, roofH, b.roof); r(0, 0, wpx, 2, shade(b.roof, 1.25)); r(0, roofH - 2, wpx, 2, shade(b.roof, 0.7));
    r(0, roofH, wpx, hpx - roofH, b.wall);
    if (b.st === "brick" || b.st === "brown" || b.st === "theatre") for (var yb = roofH + 2; yb < hpx; yb += 4) { r(0, yb, wpx, 1, shade(b.wall, 0.86)); for (var xb = ((yb / 4) % 2) * 4; xb < wpx; xb += 8) r(xb, yb - 3, 1, 3, shade(b.wall, 0.88)); }
    if (b.st === "tower") { for (var gx = 2; gx < wpx; gx += 8) r(gx, roofH, 1, hpx - roofH, shade(b.wall, 0.85)); }
    if (b.st === "plain") { for (var yp = roofH + 3; yp < hpx; yp += 6) if (hash(yp, b.x, 3) > 0.6) r(0, yp, wpx, 1, shade(b.wall, 0.94)); }
    if (b.st === "museum") { x.clearRect(0, 0, wpx, roofH + 14); for (var t = 0; t < 22; t++) r(Math.round(wpx / 2 - t * (wpx / 2) / 22), t + 2, Math.max(1, Math.round(t * wpx / 22)), 1, t % 4 === 0 ? shade(b.roof, 0.8) : b.roof); r(0, 24, wpx, 4, "#d8cdb6"); for (var col = 6; col < wpx - 4; col += 14) { r(col, 30, 6, hpx - 50, "#f6efe0"); r(col + 4, 30, 2, hpx - 50, "#d8cdb6"); } }
    if (b.chim !== false && b.st === "brick") { r(10, -4 + 4, 6, 6, shade(b.wall, 0.8)); r(wpx - 18, 0, 6, 6, shade(b.wall, 0.8)); }
    // окна
    var winRows = Math.max(1, Math.floor((hpx - roofH - 30) / 22) + (b.st === "tower" ? 1 : 0)), shopRow = b.st === "shopfront" || b.st === "brick" || b.st === "brown" || b.st === "plain";
    for (var row = 0; row < winRows; row++) {
      var wy = roofH + 6 + row * 22; if (wy + 14 > hpx - 26) break;
      for (var wx = 8; wx + 10 < wpx - 4; wx += 18) {
        r(wx - 1, wy - 1, 12, 16, shade(b.wall, 0.7)); r(wx, wy, 10, 14, "#8ecae6"); r(wx, wy, 10, 2, "#c9ecfa"); r(wx + 4, wy, 2, 14, shade(b.wall, 0.75)); r(wx, wy + 6, 10, 1, shade(b.wall, 0.75)); r(wx + 1, wy + 2, 2, 2, "#ffffff");
        if (b.st === "brick") r(wx - 2, wy + 14, 14, 2, "#e9e1d0");
        if (b.st === "plain") { r(wx - 3, wy + 13, 16, 2, "#4a4458"); for (var bb2 = wx - 3; bb2 < wx + 13; bb2 += 3) r(bb2, wy + 9, 1, 4, "#4a4458"); r(wx - 3, wy + 9, 16, 1, "#4a4458"); r(wx - 1, wy - 3, 12, 2, shade(b.wall, 1.12)); }
        lx.fillStyle = hash(wx, wy, b.x) > 0.35 ? "#ffd987" : "rgba(0,0,0,0)"; lx.fillRect(wx, wy, 10, 14);
      }
      if (b.st === "brown" && row % 1 === 0) { r(4, wy + 15, wpx - 8, 1, "#2b2b33"); for (var fe = 6; fe < wpx - 6; fe += 6) r(fe, wy + 12, 1, 4, "#2b2b33"); }
    }
    // первый этаж
    var gy = hpx - 26;
    if (b.st === "station") { r(0, gy - 4, wpx, 30, shade(b.wall, 0.95)); signText(x, b.sign, wpx / 2, gy + 2, "#ffffff", C.stationColor || "#d73a3a"); }
    else if (b.aw && shopRow) { for (var a = 0; a < wpx; a += 8) { r(a, gy - 6, 8, 8, (a / 8) % 2 ? b.aw[0] : b.aw[1]); r(a + 1, gy + 2, 6, 1, (a / 8) % 2 ? b.aw[0] : b.aw[1]); } }
    if (b.sign && b.st !== "station") signText(x, b.sign, wpx / 2, b.st === "museum" ? roofH + 6 : gy - 12, b.st === "theatre" ? "#ffd166" : "#2b2540", b.st === "theatre" ? "#2b1d2a" : "#fff6e4");
    // витрины
    if (shopRow || b.st === "theatre") for (var sx = 6; sx < wpx - 10; sx += 22) { if (b.door >= 0 && Math.abs(sx + 6 - ((b.door - b.x) * T + 8)) < 14) continue; r(sx - 1, gy + 5, 16, 15, shade(b.wall, 0.6)); r(sx, gy + 6, 14, 13, "#9fd6ee"); r(sx, gy + 6, 14, 2, "#d5f1fb"); lx.fillStyle = "#ffd987"; lx.fillRect(sx, gy + 6, 14, 13); }
    // дверь
    if (b.door >= 0) {
      var dx = (b.door - b.x) * T + 2;
      if (b.st === "station") { r(dx - 4, gy + 8, 20, 18, "#2b2540"); for (var s2 = 0; s2 < 4; s2++) r(dx - 2, gy + 10 + s2 * 4, 16, 2, "#6b6f80"); }
      else { r(dx - 1, gy + 5, 14, 21, shade(b.wall, 0.55)); r(dx, gy + 6, 12, 20, b.st === "museum" ? "#7a5230" : "#4a6fa5"); r(dx + 1, gy + 7, 10, 7, "#9fd6ee"); r(dx + 9, gy + 16, 2, 2, "#ffd166"); lx.fillStyle = "#ffd987"; lx.fillRect(dx + 1, gy + 7, 10, 7); }
    }
    if (b.st === "theatre") for (var bl = 4; bl < wpx; bl += 8) { r(bl, gy - 2, 2, 2, "#ffd166"); lx.fillStyle = "#fff3b0"; lx.fillRect(bl, gy - 2, 2, 2); }
    r(0, hpx - 2, wpx, 2, shade(b.wall, 0.6));
    selout(c, 0.5);
    return { img: c, lit: lit };
  }
  BUILD.forEach(function (b) { var d = drawBuilding(b); b.img = d.img; b.lit = d.lit; });
  // деревья, фонари и прочее
  function treeImg(k) {
    var c = canvas(32, 40), x = c.getContext("2d"); function r(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    r(14, 26, 5, 12, "#8a5a34"); r(14, 26, 2, 12, "#6b4226"); r(13, 37, 7, 2, "#6b4226");
    var tones = k ? ["#3f8f43", "#57aa4d", "#79c65a", "#a6e07a"] : ["#2f7d4a", "#45a05a", "#69c070", "#9ee08a"];
    for (var y = 0; y < 30; y++) for (var xx = 0; xx < 32; xx++) {
      var blobs = [[16, 13, 13, 12], [9, 17, 7, 7], [23, 17, 7, 7], [16, 7, 9, 7]], inside = blobs.some(function (b) { var dx = (xx - b[0]) / b[2], dy = (y - b[1]) / b[3]; return dx * dx + dy * dy < 1; });
      if (!inside) continue; var l = -((xx - 16) / 16 * 0.6 + (y - 13) / 14 * 0.8), t = l > 0.45 ? 3 : l > 0.05 ? 2 : l > -0.45 ? 1 : 0;
      if (t === 2 && hash(xx, y, 7 + k) > 0.85) t = 3; if (t === 1 && hash(xx, y, 8 + k) > 0.8) t = 0;
      r(xx, y, 1, 1, tones[t]);
    }
    return selout(c, 0.45);
  }
  var TREES = [treeImg(0), treeImg(1)];
  function lampImg() { var c = canvas(8, 30), x = c.getContext("2d"); x.fillStyle = "#3a3f52"; x.fillRect(3, 6, 2, 23); x.fillRect(1, 28, 6, 2); x.fillRect(1, 3, 6, 2); x.fillStyle = "#ffe9a8"; x.fillRect(2, 5, 4, 3); return selout(c, 0.5); }
  function benchImg() { var c = canvas(24, 14), x = c.getContext("2d"); x.fillStyle = "#a8673a"; x.fillRect(1, 2, 22, 3); x.fillRect(1, 7, 22, 3); x.fillStyle = "#c98a52"; x.fillRect(1, 2, 22, 1); x.fillRect(1, 7, 22, 1); x.fillStyle = "#3a3f52"; x.fillRect(2, 10, 2, 4); x.fillRect(20, 10, 2, 4); return selout(c, 0.5); }
  function boxImg() { // телефонная будка (Лондон), гидрант (Нью-Йорк), афишная тумба (Берлин, Вена), клумба (другие)
    if (C.decor === "litfass") { var cl = canvas(14, 30), xl = cl.getContext("2d"); xl.fillStyle = "#3f6f5a"; xl.fillRect(2, 0, 10, 3); xl.fillRect(1, 27, 12, 3); xl.fillStyle = "#f2ead6"; xl.fillRect(2, 3, 10, 24); ["#e5484d", "#3f8fdf", "#f6c945", "#4caf50"].forEach(function (col, i) { xl.fillStyle = col; xl.fillRect(3 + (i % 2) * 4, 5 + i * 5, 4, 4); }); return selout(cl, 0.45); }
    if (C.decor === "planter") { var cp = canvas(16, 16), xp = cp.getContext("2d"); xp.fillStyle = "#b5654a"; xp.fillRect(1, 9, 14, 7); xp.fillStyle = "#4caf50"; xp.fillRect(2, 4, 12, 6); ["#ff6fae", "#ffd166", "#e5484d"].forEach(function (col, i) { xp.fillStyle = col; xp.fillRect(3 + i * 4, 3 + (i % 2), 3, 3); }); return selout(cp, 0.45); }
    if (C.decor === "hydrant") { var c = canvas(10, 14), x = c.getContext("2d"); x.fillStyle = "#e5484d"; x.fillRect(2, 3, 6, 10); x.fillRect(0, 6, 10, 3); x.fillRect(3, 1, 4, 2); x.fillStyle = "#ff8a8a"; x.fillRect(3, 3, 1, 8); return selout(c, 0.45); }
    var c2 = canvas(14, 30), y = c2.getContext("2d"); y.fillStyle = "#d32f2f"; y.fillRect(1, 2, 12, 28); y.fillRect(2, 0, 10, 2); y.fillStyle = "#9fd6ee"; for (var i = 0; i < 3; i++) { y.fillRect(3, 6 + i * 6, 3, 4); y.fillRect(8, 6 + i * 6, 3, 4); } y.fillStyle = "#fff6e4"; y.fillRect(3, 3, 8, 2); return selout(c2, 0.45);
  }
  function busStopImg() { var t = C.signs.busstop || "BUS STOP", m = canvas(10, 10).getContext("2d"); m.font = "bold 6px monospace"; var tw = Math.ceil(m.measureText(t).width) + 6, w = Math.max(32, tw), c = canvas(w, 30), x = c.getContext("2d"); x.fillStyle = "#3a3f52"; x.fillRect(2, 4, 2, 26); x.fillRect(w - 4, 4, 2, 26); x.fillStyle = C.stationColor || "#d32f2f"; x.fillRect(0, 0, w, 6); x.fillStyle = "rgba(170,220,240,.75)"; x.fillRect(4, 7, w - 8, 15); x.fillStyle = "#fff6e4"; x.font = "bold 6px monospace"; x.textAlign = "center"; x.fillText(t, w / 2, 5); return selout(c, 0.5); }
  function fountainImg() { var c = canvas(64, 64), x = c.getContext("2d"); x.fillStyle = "#d8cdb6"; x.fillRect(0, 0, 64, 4); x.fillRect(0, 60, 64, 4); x.fillRect(0, 0, 4, 64); x.fillRect(60, 0, 4, 64); x.fillRect(26, 22, 12, 20); x.fillStyle = "#f6efe0"; x.fillRect(28, 16, 8, 8); x.fillStyle = "#bfe8ff"; x.fillRect(31, 6, 2, 12); x.fillRect(27, 10, 2, 6); x.fillRect(35, 10, 2, 6); return selout(c, 0.5); }
  function plaqueImg() { var c = canvas(14, 16), x = c.getContext("2d"); x.fillStyle = "#4a3f5c"; x.fillRect(6, 8, 2, 8); x.fillStyle = "#2f5d4a"; x.fillRect(0, 0, 14, 9); x.fillStyle = "#f6f1e4"; x.fillRect(2, 2, 10, 1); x.fillRect(2, 4, 8, 1); x.fillRect(2, 6, 9, 1); return selout(c, 0.5); }
  var PLAQUE = plaqueImg();
  var LMS = C.landmarks.map(function (L, i) { var q = SLOTS[i], img = window.LMK.draw(L.type, L.o); return { L: L, q: q, img: img, x: (q[0] + q[2] / 2) * T - img.width / 2, y: (q[1] + q[3]) * T - img.height, px: q[0] + Math.floor(q[2] / 2) }; });
  var LAMP = lampImg(), BENCH = benchImg(), BOX = boxImg(), BUSSTOP = busStopImg(), FOUNT = fountainImg();
  var OBJ = [];
  function addTree(x, y, k) { OBJ.push({ t: "tree", x: x, y: y, k: k }); if (solid[y + 1]) { solid[y + 1][x] = true; solid[y + 1][x + 1] = true; } }
  [[0, 0], [2, 1], [10, 0], [12, 2], [0, 8], [11, 8], [1, 3], [2, 9], [9, 2]].forEach(function (p, i) { addTree(p[0], p[1], i % 2); });
  // уличные деревья и фонари вдоль тротуаров
  [3, 9, 21, 27, 39, 45].forEach(function (x) { OBJ.push({ t: "lamp", x: x, y: 11 }); OBJ.push({ t: "lamp", x: x, y: 26 }); });
  [[3, 23], [9, 14], [27, 14], [45, 14], [21, 23], [45, 23]].forEach(function (p) { OBJ.push({ t: "lamp", x: p[0], y: p[1] }); });
  OBJ.push({ t: "bench", x: 2, y: 6 }); OBJ.push({ t: "bench", x: 10, y: 6 }); OBJ.push({ t: "fount", x: 5, y: 4 });
  OBJ.push({ t: "box", x: 13, y: 23 }); OBJ.push({ t: "box", x: 36, y: 11 }); OBJ.push({ t: "busstop", x: 4, y: 26 });
  LMS.forEach(function (m) { OBJ.push({ t: "plaque", x: m.px - 2, y: m.q[1] }); });
  OBJ.push({ t: "parksign", x: 4, y: 10 });
  OBJ.forEach(function (o) { if (o.t === "lamp" || o.t === "box" || o.t === "plaque" || o.t === "parksign") solid[o.y][o.x] = true; if (o.t === "bench") { solid[o.y][o.x] = true; solid[o.y][o.x + 1] = true; } });

  // ---- машины ----
  function carImg(kind, color) {
    var w = kind === "bus" ? 40 : 28, h = kind === "bus" ? 26 : 16, c = canvas(w, h), x = c.getContext("2d"); function r(a, b, ww, hh, col) { x.fillStyle = col; x.fillRect(a, b, ww, hh); }
    if (kind === "bus") { r(1, 1, 38, 21, color); r(1, 1, 38, 2, shade(color, 1.2)); for (var i = 0; i < 5; i++) { r(4 + i * 7, 4, 5, 5, "#9fd6ee"); r(4 + i * 7, 12, 5, 5, "#9fd6ee"); } r(34, 12, 4, 8, "#9fd6ee"); r(4, 21, 6, 5, "#2b2540"); r(28, 21, 6, 5, "#2b2540"); }
    else { r(1, 5, 26, 8, color); r(6, 1, 15, 6, shade(color, 0.9)); r(8, 2, 5, 4, "#9fd6ee"); r(14, 2, 5, 4, "#9fd6ee"); r(1, 5, 26, 1, shade(color, 1.2)); r(4, 12, 5, 4, "#2b2540"); r(19, 12, 5, 4, "#2b2540"); r(25, 7, 2, 2, "#ffe9a8"); if (kind === "taxi") { r(11, 0, 6, 2, "#2b2540"); for (var k = 2; k < 25; k += 4) r(k, 9, 2, 1, "#2b2540"); } }
    selout(c, 0.45);
    var m = canvas(w, h), mx = m.getContext("2d"); mx.translate(w, 0); mx.scale(-1, 1); mx.drawImage(c, 0, 0);
    return [c, m];
  }
  var CARK = C.cars;
  var cars = [];
  // левостороннее движение в Лондоне, правостороннее в Нью-Йорке
  HROADS.forEach(function (ry, i) {
    [0, 1].forEach(function (lane) {
      var east = C.drive === "right" ? lane === 1 : lane === 0, k = CARK[(i * 2 + lane) % CARK.length], img = carImg(k[0], k[1]);
      cars.push({ x: (i * 17 + lane * 23) % W, y: ry + lane, east: east, img: east ? img[0] : img[1], w: img[0].width / T, sp: k[0] === "bus" ? 2.3 : 3.2, stop: false });
    });
  });

  // ================= ПЕРСОНАЖИ =================
  var hero = { x: S.px, y: S.py, dir: S.dir || 0, fr: 0, anim: 0 };
  var npcs = [], asker = null;
  var LOOPS = [[[14.5, 11.6], [32.5, 11.6], [32.5, 14.6], [14.5, 14.6]], [[17.5, 14.6], [17.5, 23.6], [32.5, 23.6], [32.5, 14.6]], [[1.5, 23.6], [14.5, 23.6], [14.5, 26.6], [1.5, 26.6]], [[35.5, 11.6], [46.5, 11.6], [46.5, 14.6], [35.5, 14.6]], [[35.5, 23.6], [46.5, 23.6], [46.5, 26.6], [35.5, 26.6]], [[17.5, 26.6], [32.5, 26.6], [32.5, 23.6], [17.5, 23.6]]];
  FOLK.slice(0, 6).forEach(function (f, i) { var L = LOOPS[i % LOOPS.length], k = rnd(4); npcs.push({ f: f, x: L[k][0], y: L[k][1], loop: L, li: (k + 1) % 4, dir: 0, fr: 0, anim: 0, wait: Math.random() * 2, rev: i % 2 }); });
  var GUIDE = { f: STAFF.guide, x: 11.5, y: 26.7, dir: 1, fr: 0, still: true };

  // ================= КВЕСТЫ =================
  var QT = P.quests(C), QUESTS = ["way", "hotel", "shop", "cafe", "metro", "museum", "sights", "free"].map(function (id) { return { id: id, t: QT[id] }; });
  function quest() { return QUESTS[Math.min(S.q, QUESTS.length - 1)]; }
  function questDone(id) { var i = QUESTS.map(function (q) { return q.id; }).indexOf(id); if (i === S.q) { S.q++; courseXp(5); sfx("page"); save(); renderGoal(); toast("Задание выполнено! +5 XP. Дальше: " + quest().t); } }

  // ================= ДИАЛОГИ =================
  var dlg = $("dlg"), dName = $("dName"), dSay = $("dSay"), dBody = $("dBody"), dFace = $("dFace"), curLine = "", D = null;
  var WKEYS = Object.keys(WORDS).sort(function (a, b) { return b.length - a.length; });
  function reEsc(w) { return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function wPattern(w) { if (LANG === "es" && /o$/.test(w) && w.length > 3) return reEsc(w.slice(0, -1)) + "(?:o|a|os|as)"; return reEsc(w) + (P.suffix ? P.suffix(w) : ""); }
  var WRE = new RegExp("(?<![\\p{L}])(?:" + WKEYS.map(function (w) { return "(" + wPattern(w) + ")"; }).join("|") + ")(?![\\p{L}])", "giu");
  function keyOf(args) { for (var i = 0; i < WKEYS.length; i++) if (args[i + 1] !== undefined) return WKEYS[i]; return null; }
  function lineHtml(text) { return esc(text).replace(WRE, function () { var k = keyOf(arguments), m = arguments[0]; return "<button type='button' class='w" + (solvedWord(k) ? " ok" : "") + "' data-w='" + esc(k) + "'>" + m + "</button>"; }); }
  function markSeen(text) { var m, any = false; WRE.lastIndex = 0; while ((m = WRE.exec(text))) { var k = keyOf(m); if (k && !S.seen[k]) { S.seen[k] = 1; any = true; } } if (any) { save(); updateBookDot(); } }
  function bindWords(box) { box.querySelectorAll(".w").forEach(function (b) { b.addEventListener("click", function () { var k = b.dataset.w; speak(k); toast(solvedWord(k) ? k + " — " + WORDS[k][2] : "«" + k + "» ещё не разгадано — догадайтесь по ситуации, потом подтвердите в блокноте."); }); }); }
  function face(f) { var x = dFace.getContext("2d"); x.clearRect(0, 0, 16, 20); x.drawImage(sprite(f, 0, 0), 0, 0); }
  function npcSay(f, text) { dName.textContent = f.name; face(f); curLine = text; dSay.innerHTML = lineHtml(text); bindWords(dSay); markSeen(text); speak(text); }
  $("dReplay").addEventListener("click", function () { speak(curLine); });
  // шаги: {say, opts:[{t, ok, re, why}]}, {say, next:"Дальше"}, {say, quiz, qopts:[html], ok, why}, {say, pay}, {say, shop}, {fn}
  function runDialog(f, steps, onEnd) {
    D = { f: f, steps: steps, i: 0, end: onEnd, errs: 0 }; dlg.hidden = false; keys = {}; joy.x = joy.y = 0; resetKnob(); step();
  }
  function closeDialog() { dlg.hidden = true; D = null; renderBag(); renderHud(); }
  function nextStep() { D.i++; step(); }
  function step() {
    if (!D) return;
    var s = D.steps[D.i];
    if (!s) { var e = D.end; closeDialog(); if (e) e(); return; }
    if (s.fn) { s.fn(); nextStep(); return; }
    npcSay(D.f, typeof s.say === "function" ? s.say() : s.say);
    dBody.innerHTML = "";
    if (s.opts) {
      var g = el("div", "opts"), hint = el("div", "hint"); hint.hidden = true;
      shuffle(s.opts).forEach(function (o) {
        var b = el("button", "opt", "<span lang='en'>" + esc(o.t) + "</span>"); b.type = "button";
        b.addEventListener("click", function () {
          speak(o.t);
          if (o.ok) { sfx("ok"); markSeen(o.t); if (o.then) o.then(); setTimeout(nextStep, 650); g.querySelectorAll("button").forEach(function (x) { x.disabled = true; }); b.style.background = "#d9f5d0"; return; }
          sfx("bad"); D.errs++; b.classList.add("bad"); b.disabled = true;
          if (o.re) setTimeout(function () { dSay.innerHTML = lineHtml(o.re); bindWords(dSay); curLine = o.re; speak(o.re); }, 700);
          hint.hidden = false; hint.innerHTML = esc(o.why || "Не подходит по ситуации. Послушайте ещё раз.");
        });
        g.appendChild(b);
      });
      dBody.appendChild(g); dBody.appendChild(hint);
    } else if (s.quiz) {
      dBody.appendChild(el("p", "quiz", esc(s.quiz)));
      var g2 = el("div", "opts"), h2 = el("div", "hint"); h2.hidden = true;
      s.qopts.forEach(function (o, i) {
        var b = el("button", "opt", o); b.type = "button";
        b.addEventListener("click", function () { if (i === (s.ok >= 0 ? s.ok : s.qopts.okIndex)) { sfx("ok"); g2.querySelectorAll("button").forEach(function (x) { x.disabled = true; }); b.style.background = "#d9f5d0"; setTimeout(nextStep, 600); } else { sfx("bad"); D.errs++; b.classList.add("bad"); b.disabled = true; h2.hidden = false; h2.innerHTML = esc(s.why || "Послушайте ещё раз (кнопка ▶)."); } });
        g2.appendChild(b);
      });
      dBody.appendChild(g2); dBody.appendChild(h2);
    } else if (s.pay) payUI(typeof s.pay === "function" ? s.pay() : s.pay, s.cardOk !== false);
    else if (s.shop) shopUI(GOODS.want);
    else { var r = el("div", "row"); r.appendChild(bt(s.next || "Дальше ►", "primary", nextStep)); dBody.appendChild(r); }
  }
  // ---- оплата ----
  function payUI(amount, cardOk) {
    var paid = [], box = el("div");
    function sum() { return paid.reduce(function (s, m) { return s + m[0]; }, 0); }
    function draw() {
      box.innerHTML = "";
      box.appendChild(el("p", "quiz", "К оплате — послушайте сумму. В кошельке: " + price(S.money) + ". Положите деньги на прилавок" + (cardOk ? " или заплатите картой." : ".")));
      var pd = el("div", "paid"); pd.appendChild(el("b", null, "Отдаю: " + price(sum())));
      paid.forEach(function (m, i) { var b = el("button", "money" + (m[2] ? " note" : ""), ic(m[2] ? "cash" : "coin", 20) + esc(m[1])); b.type = "button"; b.addEventListener("click", function () { paid.splice(i, 1); sfx("pop"); draw(); }); pd.appendChild(b); });
      box.appendChild(pd);
      var wl = el("div", "wallet");
      C.money.forEach(function (m) { var b = el("button", "money" + (m[2] ? " note" : ""), ic(m[2] ? "cash" : "coin", 20) + esc(m[1])); b.type = "button"; b.addEventListener("click", function () { if (sum() + m[0] > S.money) { toast("В кошельке больше нет таких денег"); return; } paid.push(m); sfx("pop"); draw(); }); wl.appendChild(b); });
      box.appendChild(wl);
      var r = el("div", "row"), h = el("div", "hint"); h.hidden = true;
      r.appendChild(bt("Отдать наличные", "primary", function () {
        var s = sum(); if (s < amount) { sfx("bad"); D.errs++; h.hidden = false; h.textContent = "Мало: кассир ждёт больше. Послушайте сумму ещё раз (▶)."; speak(P.words.notEnough); return; }
        S.money -= amount; S.seen[P.words.cashKey] = 1; var ch = s - amount; sfx("coin"); save();
        var line = ch ? P.words.change(priceSay(ch), C) : P.words.exact;
        if (ch) S.seen[P.words.changeKeyFor ? P.words.changeKeyFor(C) : P.words.changeKey] = 1;
        D.steps.splice(D.i + 1, 0, { say: line });
        nextStep();
      }));
      if (cardOk) r.appendChild(bt(ic("card", 20) + " Картой", "", function () { if (S.money < amount) { toast("На карте не хватает денег"); return; } S.money -= amount; S.seen[P.words.cardKey] = 1; sfx("coin"); save(); D.steps.splice(D.i + 1, 0, { say: P.words.tap(C) }); nextStep(); }));
      box.appendChild(r); box.appendChild(h);
    }
    dBody.appendChild(box); draw();
  }
  // ---- полки магазина ----
  var GOODS = P.goods(C), GOODL = GOODS.list;
  function shopUI(want) {
    var cart = {}, box = el("div");
    function draw() {
      box.innerHTML = ""; box.appendChild(el("p", "quiz", "Возьмите с полок то, что нужно по заданию (подписи — только по-английски)."));
      var sh = el("div", "shelf");
      GOODL.forEach(function (g) { var b = el("button", cart[g[0]] ? "in" : "", ic(g[1], 34) + "<b lang='en'>" + esc(g[0]) + "</b><small>" + price(g[2]) + "</small>"); b.type = "button"; b.addEventListener("click", function () { cart[g[0]] = !cart[g[0]]; speak(g[0]); sfx("pop"); draw(); }); sh.appendChild(b); });
      box.appendChild(sh);
      var h = el("div", "hint"); h.hidden = true;
      var r = el("div", "row"); r.appendChild(bt("На кассу ►", "primary", function () {
        var got = Object.keys(cart).filter(function (k) { return cart[k]; });
        var ok = want.every(function (w) { return cart[w]; }) && got.length === want.length;
        if (!ok) { sfx("bad"); D.errs++; h.hidden = false; h.textContent = got.length > want.length ? "Лишнее в корзине — по заданию нужны только две вещи." : "Не то: в задании «" + GOODS.wantRu + "». Найдите их на полках по картинкам и подписям."; return; }
        var total = GOODL.filter(function (g) { return cart[g[0]]; }).reduce(function (s, g) { return s + g[2]; }, 0);
        D.total = total; markSeen(want.join(" ")); nextStep();
      }));
      box.appendChild(r); box.appendChild(h);
    }
    dBody.appendChild(box); draw();
  }

  // ---- сценарии из языкового пакета ----
  var rooms = [214, 305, 412, 128, 517];
  function env() {
    var E = {
      C: C, say: priceSay, price: price, time: P.timePhrase, clock: clockStr, now: function () { return S.time; }, ic: function (n) { return ic(n, 22); }, pick: pick,
      room: S.room, floor: Math.floor(S.room / 100), total: function () { return D ? D.total : 0; },
      rest: function () { setTimeout(restNight, 300); }, giveKey: function () { S.bag.push("key"); save(); }, giveShop: function () { S.bag.push("water", "sandwich", "receipt"); save(); },
      giveCoffee: function () { S.bag.push("coffee"); save(); }, giveTicket: function () { S.bag.push("ticket"); save(); }, photo: function () { if (curLm) { S.photos[curLm.id] = 1; sfx("page"); save(); } },
      shuffleQuiz: function (arr) { var o = shuffle(arr.map(function (t, i) { return [t, i]; })), q = o.map(function (x) { return esc(x[0]); }); q.okIndex = o.map(function (x) { return x[1]; }).indexOf(0); return q; },
      roomQuiz: function (sayText, why) { var room = S.room, opts = shuffle([room, room + 11, Math.floor(room / 100) * 100 + (room % 10)].map(String)); return { say: sayText, quiz: "Какой у вас номер?", qopts: opts, ok: opts.indexOf(String(room)), why: why }; },
      closeQuiz: function (close, sayText, q, why) { var h = close[0] + 12, m = close[1], opts = [[h, m], [h + 1, m], [h, (m + 30) % 60]].map(function (t) { return ic(t[1] === 30 ? "halfpast" : "oclock", 22) + " " + t[0] + ":" + (t[1] ? "30" : "00"); }); return { say: sayText, quiz: q, qopts: opts, ok: 0, why: why }; }
    };
    if (!S.room) { S.room = pick(rooms); save(); E.room = S.room; E.floor = Math.floor(S.room / 100); }
    return E;
  }
  var curLm = null;
  function SC(name) { var x = P.script(env())[name]; return typeof x === "function" ? x() : x; }
  function talkGuide() { if (S.q > 0) { runDialog(STAFF.guide, SC("guideAgain")); return; } runDialog(STAFF.guide, SC("guide"), function () { questDone("way"); }); }
  function enterHotel() { if (S.q < 1) { runDialog(STAFF.hotel, SC("hotelEarly")); return; } if (S.q > 1) { runDialog(STAFF.hotel, SC("hotelAgain")); return; } runDialog(STAFF.hotel, SC("hotel"), function () { questDone("hotel"); }); }
  function enterShop() { if (S.q !== 2) { runDialog(STAFF.shop, SC(S.q < 2 ? "shopEarly" : "shopAfter")); return; } runDialog(STAFF.shop, SC("shop"), function () { questDone("shop"); }); }
  function enterCafe() { if (S.q !== 3) { runDialog(STAFF.cafe, SC(S.q < 3 ? "cafeEarly" : "cafeAfter")); return; } runDialog(STAFF.cafe, SC("cafe"), function () { questDone("cafe"); }); }
  function enterStation() { if (S.q !== 4) { runDialog(STAFF.station, SC(S.q < 4 ? "stationEarly" : "stationAfter")); return; } runDialog(STAFF.station, SC("station"), function () { questDone("metro"); ride(); }); }
  function enterMuseum() { if (S.q !== 5) { runDialog(STAFF.museum, SC(S.q < 5 ? "museumEarly" : "museumAfter")); return; } runDialog(STAFF.museum, SC("museum"), function () { questDone("museum"); }); }
  function visitLandmark(m) {
    curLm = m.L;
    var steps = P.script(env()).landmark(m.L);
    runDialog({ id: "plaque", name: m.L.name, skin: "#f1c27d", hair: "#6d4c41", top: "#2f5d4a", pants: "#2b2540", style: 0 }, steps, function () {
      curLm = null;
      var n = C.landmarks.filter(function (L) { return S.photos[L.id]; }).length;
      toast("Фото в альбоме: " + m.L.ru + " (" + n + " из " + C.landmarks.length + ")");
      if (n === C.landmarks.length) { questDone("sights"); setTimeout(finale, 700); }
    });
  }
  function ride() {
    var fade = $("fade"); fade.classList.add("on"); sfx("door");
    setTimeout(function () { hero.x = 41.5; hero.y = 10.7; hero.dir = 3; S.time += 20; save(); fade.classList.remove("on"); toast("Вы приехали к музею. Вход — прямо перед вами."); }, 900);
  }
  function finale() {
    var box = openModal("Первый день " + C.inName + " — пройден!");
    box.appendChild(el("p", null, "Вы спросили дорогу, заселились в отель, купили продукты, заказали кофе, съездили на метро в музей и сфотографировали главные достопримечательности."));
    box.appendChild(el("p", null, "Разгадано страниц блокнота: " + Object.keys(S.solved).length + " из " + PAGES.length + ". Гуляйте по городу дальше: прохожие будут спрашивать, который час. Альбом с фото — в меню."));
    box.appendChild(bt("Гулять дальше", "primary wide", closeModal));
  }
  function restNight() { var fade = $("fade"); fade.classList.add("on"); setTimeout(function () { S.time = 9 * 60; save(); fade.classList.remove("on"); toast("Доброе утро! " + clockStr(S.time)); }, 900); }
  function timeAsk(n) { runDialog(n.f, P.script(env()).timeAsk(S.time), function () { courseXp(2); n.done = true; n.leave = 3; }); }

  // ================= ДВИЖЕНИЕ И ВЗАИМОДЕЙСТВИЕ =================
  var keys = {}, joy = { x: 0, y: 0 };
  function blocked(x, y) { var tx = Math.floor(x), ty = Math.floor(y); if (tx < 0 || ty < 0 || tx >= W || ty >= H) return true; return solid[ty][tx]; }
  function canStand(x, y) { var hw = 0.28; return !blocked(x - hw, y - 0.2) && !blocked(x + hw, y - 0.2) && !blocked(x - hw, y - 0.02) && !blocked(x + hw, y - 0.02); }
  function busy() { return !dlg.hidden || !modalEl.hidden || sleeping; }
  var sleeping = false;
  function front() { var v = [[0, 1], [-1, 0], [1, 0], [0, -1]][hero.dir]; return { x: Math.floor(hero.x + v[0] * 0.8), y: Math.floor(hero.y - 0.1 + v[1] * 0.8) }; }
  function doorAt(x, y) { return BUILD.filter(function (b) { return y === b.y + b.h - 1 && x >= b.x && x < b.x + b.w; })[0]; }
  function interaction() {
    var f = front();
    var all = npcs.concat([GUIDE]).concat(asker ? [asker] : []);
    var near = all.filter(function (n) { var dx = n.x - hero.x, dy = n.y - hero.y; return dx * dx + dy * dy < 1.7; })[0];
    if (near === GUIDE) return { label: "Поговорить", fn: talkGuide };
    if (asker && near === asker && !asker.done) return { label: "Ответить прохожему", fn: function () { timeAsk(asker); } };
    if (near && near !== asker) return { label: "Поговорить", fn: function () { chat(near); } };
    var b = doorAt(f.x, f.y);
    if (b && hero.dir === 3) {
      var atDoor = b.door >= 0 && Math.abs(f.x - b.door) <= 1;
      if (!atDoor) return { label: b.sign ? b.sign : "Дом", fn: null };
      var fn = { hotel: enterHotel, shop: enterShop, cafe: enterCafe, station: enterStation, museum: enterMuseum }[b.id];
      return { label: "Войти: " + b.sign, fn: function () { sfx("door"); fn(); } };
    }
    var lm = LMS.filter(function (m) { return f.x >= m.q[0] && f.x < m.q[0] + m.q[2] && f.y >= m.q[1] && f.y < m.q[1] + m.q[3]; })[0];
    if (lm) return { label: (S.photos[lm.L.id] ? "Снова посмотреть: " : "Достопримечательность: ") + lm.L.ru, fn: function () { visitLandmark(lm); } };
    if (f.x === 4 && f.y === 10) return { label: C.park, fn: function () { var t = P.words.parkSay(C); talk = { n: { x: 4.5, y: 10.8 }, text: t, until: performance.now() + 3500 }; markSeen(t); speak(t); } };
    return null;
  }
  var CHAT = P.chat(C);
  var talk = null;
  function chat(n) { var line = pick(CHAT); n.wait = 2.5; talk = { n: n, text: line, until: performance.now() + 3200 }; markSeen(line); speak(line); }
  function act() { if (busy()) return; var it = interaction(); if (it && it.fn) it.fn(); }
  function stepTo(n, t, dt, sp) {
    var dx = t[0] - n.x, dy = t[1] - n.y, d = Math.sqrt(dx * dx + dy * dy), s = sp * dt;
    if (d <= s) { n.x = t[0]; n.y = t[1]; return true; }
    n.x += dx / d * s; n.y += dy / d * s; n.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0);
    n.anim += dt * 8; n.fr = [1, 0, 2, 0][Math.floor(n.anim) % 4]; return false;
  }
  function update(dt) {
    var mx = 0, my = 0;
    if (keys.ArrowLeft || keys.KeyA) mx -= 1; if (keys.ArrowRight || keys.KeyD) mx += 1; if (keys.ArrowUp || keys.KeyW) my -= 1; if (keys.ArrowDown || keys.KeyS) my += 1;
    if (joy.x || joy.y) { mx = joy.x; my = joy.y; }
    var len = Math.sqrt(mx * mx + my * my);
    if (len > 0.15 && !busy()) {
      if (len > 1) { mx /= len; my /= len; }
      var sp = 4.4 * dt, nx = hero.x + mx * sp, ny = hero.y + my * sp;
      if (canStand(nx, hero.y)) hero.x = nx; if (canStand(hero.x, ny)) hero.y = ny;
      hero.dir = Math.abs(mx) > Math.abs(my) ? (mx < 0 ? 1 : 2) : (my < 0 ? 3 : 0);
      hero.anim += dt * 9; hero.fr = [1, 0, 2, 0][Math.floor(hero.anim) % 4];
    } else hero.fr = 0;
    // машины всегда едут, но останавливаются перед героем
    cars.forEach(function (c) {
      var ahead = c.east ? hero.x - (c.x + c.w) : c.x - hero.x;
      c.stop = Math.abs(hero.y - 0.4 - (c.y + 0.5)) < 0.9 && ahead > -0.5 && ahead < 1.6;
      if (!c.stop) c.x += (c.east ? 1 : -1) * c.sp * dt;
      if (c.east && c.x > W + 1) c.x = -c.w - 1; if (!c.east && c.x < -c.w - 1) c.x = W + 1;
    });
    if (busy()) return;
    S.time += dt * 0.8; if (S.time >= 24 * 60) S.time -= 24 * 60;
    npcs.forEach(function (n) {
      if (n === asker) return;
      if (n.wait > 0) { n.wait -= dt; n.fr = 0; return; }
      var t = n.loop[n.li]; if (stepTo(n, t, dt, 1.5)) { n.li = (n.li + (n.rev ? 3 : 1)) % 4; if (Math.random() < 0.3) n.wait = 1 + Math.random() * 2; }
    });
    // прохожий с вопросом о времени
    if (S.q >= 2) {
      S.nextAsk -= dt;
      if (!asker && S.nextAsk <= 0) { asker = pick(npcs); asker.met = false; asker.done = false; asker.leave = 0; asker.wait = 0; S.nextAsk = 70 + Math.random() * 60; }
      if (asker) {
        if (asker.done) { asker.leave -= dt; if (asker.leave <= 0) asker = null; }
        else { var dx = hero.x - asker.x, dy = hero.y - asker.y, d = Math.sqrt(dx * dx + dy * dy); if (d > 1.1) stepTo(asker, [hero.x - dx / d * 1.0, hero.y - dy / d * 1.0], dt, 2.2); else { asker.fr = 0; asker.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0); if (!asker.asked) { asker.asked = true; timeAsk(asker); asker.asked = false; } } if (d < 3) asker.met = true; if (asker.met && d > 8) { asker.done = true; asker.leave = 0.1; } }
      }
    }
    if (talk && performance.now() > talk.until) talk = null;
  }

  // ================= ОКНА: БЛОКНОТ, МЕНЮ =================
  var modalEl = $("modal"), mBody = $("mBody"), mTitle = $("mTitle"), modalOnClose = null;
  function openModal(title, onClose) { mTitle.textContent = title; mBody.innerHTML = ""; modalEl.hidden = false; modalOnClose = onClose || null; keys = {}; joy.x = joy.y = 0; resetKnob(); return mBody; }
  function closeModal() { modalEl.hidden = true; var f = modalOnClose; modalOnClose = null; if (f) f(); renderHud(); }
  $("mClose").addEventListener("click", closeModal);
  modalEl.addEventListener("click", function (e) { if (e.target === modalEl) closeModal(); });
  function updateBookDot() { $("bookDot").hidden = !PAGES.some(function (p, i) { return !S.solved[i] && pageReady(i); }); }
  function openBook() {
    if (busy()) return;
    var box = openModal("Блокнот туриста"), act = {};
    function draw() {
      box.innerHTML = "";
      box.appendChild(el("p", "muted", "Страница открывается, когда вы услышали все её слова в разговорах. Подберите к словам картинки — проверка скажет, сколько верно, но не какие."));
      PAGES.forEach(function (P, i) {
        var solved = !!S.solved[i], ready = pageReady(i), c = el("div", "page" + (solved || ready ? "" : " lock"));
        c.appendChild(el("h3", null, ic(solved ? "check" : ready ? "pen" : "lock", 16) + " Страница " + (i + 1) + ". " + P.t));
        if (!solved && !ready) { c.appendChild(el("p", "muted", "Слова: " + P.w.map(function (w) { return S.seen[w[0]] ? "<b lang='en'>" + esc(w[0]) + "</b>" : "???"; }).join(", "))); box.appendChild(c); return; }
        var picks = S.picks[i] = S.picks[i] || {}, a = act[i] || P.w.filter(function (w) { return !picks[w[0]]; }).map(function (w) { return w[0]; })[0] || P.w[0][0];
        var g = el("div", "slots");
        P.w.forEach(function (w) {
          var s = el("button", "gs" + (!solved && a === w[0] ? " act" : "")); s.type = "button";
          s.innerHTML = "<b lang='en'>" + esc(w[0]) + "</b><span>" + (solved ? ic(w[1], 40) : picks[w[0]] ? ic(picks[w[0]], 40) : "?") + "</span>" + (solved ? "<small>" + esc(w[2]) + "</small>" : "");
          s.addEventListener("click", function () { speak(w[0]); if (!solved) { act[i] = w[0]; draw(); } }); g.appendChild(s);
        });
        c.appendChild(g);
        if (!solved) {
          var pics = P.w.map(function (w) { return w[1]; }), other = PAGES[(i + 1) % PAGES.length].w.map(function (w) { return w[1]; }).filter(function (p) { return pics.indexOf(p) < 0; }).slice(0, 2);
          var ord = S["ord" + i] || (S["ord" + i] = shuffle(pics.concat(other)));
          var pal = el("div", "pal");
          ord.forEach(function (pc) { var b = el("button", null, ic(pc, 36)); b.type = "button"; b.setAttribute("aria-label", "картинка"); b.addEventListener("click", function () { Object.keys(picks).forEach(function (k) { if (picks[k] === pc) picks[k] = ""; }); picks[a] = pc; sfx("pop"); act[i] = (P.w.filter(function (w) { return !picks[w[0]]; })[0] || [a])[0]; save(); draw(); }); pal.appendChild(b); });
          c.appendChild(pal);
          var fb = el("p", "fb");
          var ck = bt("Проверить страницу", "primary", function () {
            var ok = P.w.filter(function (w) { return picks[w[0]] === w[1]; }).length;
            if (ok === P.w.length) { S.solved[i] = true; P.w.forEach(function (w) { courseWord(w[0]); }); courseXp(10); sfx("page"); save(); toast("Страница разгадана! Слова добавлены в карточки курса."); updateBookDot(); draw(); return; }
            sfx("bad"); fb.className = "fb bad"; fb.textContent = "Верно " + ok + " из " + P.w.length + ". Вспомните, в какой ситуации звучало каждое слово.";
          });
          ck.disabled = !P.w.every(function (w) { return picks[w[0]]; }); c.appendChild(ck); c.appendChild(fb);
        }
        box.appendChild(c);
      });
    }
    draw();
  }
  function openJournal() {
    if (busy()) return;
    var box = openModal("Дела туриста · " + C.name), ul = el("ul", "journal");
    QUESTS.forEach(function (q, i) { if (i > S.q) return; ul.appendChild(el("li", i < S.q ? "done" : "", esc(q.t))); });
    box.appendChild(ul);
    var h = { way: "Человек с отметкой «!» стоит у автобусной остановки, справа от вас.", hotel: "Слушайте объяснение: прямо до угла, налево вверх по улице, на следующем углу направо — отель (" + C.signs.hotel + ") по левую руку.", shop: "Магазин «" + C.signs.shop + "» — на улице над автобусной остановкой.", cafe: "Кафе «" + C.signs.cafe + "» — в квартале между отелем и автобусной остановкой.", metro: (C.bus ? "Автовокзал «" : "Вход в метро «") + C.signs.station + "» — в правой части города, у второго перекрёстка.", museum: "Музей — прямо перед вами после поездки.", sights: "Достопримечательности — в нижнем ряду кварталов. Подойдите к табличке и нажмите действие.", free: "Гуляйте: прохожие подойдут сами и спросят время." }[quest().id];
    box.appendChild(el("p", "muted", "Подсказка: " + esc(h)));
  }
  function openMenu() {
    if (busy()) return;
    var box = openModal("Меню");
    box.appendChild(el("p", null, "<b>Город:</b> " + C.name + ". Он зависит от варианта языка, который вы учите в курсе."));
    box.appendChild(el("p", null, "<b>Управление.</b> " + (TOUCH ? "Джойстик слева — ходить, кнопка справа — говорить и входить." : "<kbd>WASD</kbd>/<kbd>стрелки</kbd> — ходить, <kbd>E</kbd>/<kbd>пробел</kbd> — говорить и входить, <kbd>B</kbd> — блокнот, <kbd>J</kbd> — дела.")));
    var r = el("div", "row");
    r.appendChild(bt(ic(S.sound ? "sound" : "mute", 18) + (S.sound ? " Звук: вкл" : " Звук: выкл"), "", function () { S.sound = !S.sound; save(); closeModal(); openMenu(); }));
    r.appendChild(bt(ic("camera", 18) + " Альбом", "", function () { closeModal(); openAlbum(); }));
    Object.keys(P.cities).forEach(function (k) { if (k === DIA) return; var c2 = P.cities[k]; r.appendChild(bt(ic("pin", 18) + " " + c2.name, "", function () { location.search = "?lang=" + LANG + "&city=" + c2.id; })); });
    if (document.documentElement.requestFullscreen) r.appendChild(bt(ic("full", 18) + " На весь экран", "", function () { try { document.documentElement.requestFullscreen(); } catch (e) {} closeModal(); }));
    var a = el("a", "pbtn", ic("back", 18) + " В курс " + P.courseName); a.href = "../../" + P.course + "/index.html" + (P.courseHash || "#home"); r.appendChild(a);
    box.appendChild(r);
    var again = 0, rb = bt("Начать заново", "small", function () { if (!again) { again = 1; rb.textContent = "Точно? Нажмите ещё раз"; return; } S = fresh(); S.intro = true; save(); location.reload(); });
    box.appendChild(rb);
  }
  function openAlbum() {
    var box = openModal("Альбом · " + C.name), g = el("div", "album");
    C.landmarks.forEach(function (L, i) {
      var d = el("div", "photo" + (S.photos[L.id] ? "" : " none"));
      if (S.photos[L.id]) { var im = el("img"); im.src = LMS[i].img.toDataURL(); im.alt = L.ru; d.appendChild(im); } else d.appendChild(el("span", null, "?"));
      d.appendChild(el("b", null, esc(L.ru))); g.appendChild(d);
    });
    box.appendChild(g);
    box.appendChild(el("p", "muted", "Фото добавляются, когда вы осмотрите достопримечательность и сфотографируете её."));
  }
  function intro() {
    var box = openModal("Турист в городе: " + C.name, function () { S.intro = true; save(); });
    box.appendChild(el("p", null, "Вы только что прилетели " + C.inName.replace(/^в /, "в ") + " и вышли из автобуса с чемоданом. Здесь все говорят только на местном языке — " + (C.langRu || "по-английски") + "."));
    box.appendChild(el("p", null, ic("person", 20) + " Разговаривайте с людьми и выбирайте, что ответить. Ошибётесь — собеседник удивится, а внизу появится подсказка на русском.<br>" + ic("book", 20) + " Незнакомые слова подчёркнуты: разгадайте их в блокноте.<br>" + ic("camera", 20) + " Осмотрите достопримечательности и соберите альбом.<br>" + ic("pin", 20) + " Текущее дело — слева вверху. Нажмите на него, чтобы получить подсказку."));
    box.appendChild(el("p", "muted", TOUCH ? "Ходите джойстиком слева, говорите и входите кнопкой справа." : "Ходите WASD или стрелками, говорите и входите — E или пробел."));
    box.appendChild(bt("Начать", "primary wide", closeModal));
  }

  // ================= HUD =================
  var toastT = null;
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 3600); }
  function renderHud() { $("hudL").innerHTML = "<span>" + ic("pin", 16) + " " + esc(C.label) + "</span><span>" + ic("clock", 16) + " " + clockStr(S.time) + "</span><span>" + ic("coin", 16) + " " + price(S.money) + "</span>"; }
  function renderGoal() { $("goal").innerHTML = ic(S.q >= QUESTS.length - 1 ? "star" : "exclaim", 16) + "<span>" + esc(quest().t) + "</span>"; }
  function renderBag() { var b = $("bag"); b.innerHTML = ""; var seen = {}; S.bag.forEach(function (k) { if (seen[k]) return; seen[k] = 1; var s = el("div", "slot", ic(k, 28)); s.title = k; b.appendChild(s); }); }
  $("icBook").innerHTML = ic("book", 24); $("icMenu").innerHTML = ic("menu", 24); $("bAct").innerHTML = ic("hand", 40);

  // ================= ОТРИСОВКА =================
  var cv = $("cv"), g = cv.getContext("2d"), scale = 3, camX = 0, camY = 0, vw = 0, vh = 0;
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = window.innerWidth, h = window.innerHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    scale = Math.max(2, Math.round(Math.min(cv.width / (T * 19), cv.height / (T * 11))));
    vw = cv.width / scale; vh = cv.height / scale; g.imageSmoothingEnabled = false;
    $("rotate").hidden = !(TOUCH && h > w && w < 700) || window.__rotOk;
  }
  window.addEventListener("resize", resize);
  function drawChar(f, n) {
    var s = sprite(f, n.dir, n.fr), x = Math.round(n.x * T - 8 - camX), y = Math.round(n.y * T - 19 - camY);
    g.fillStyle = "rgba(30,20,50,.22)"; g.fillRect(x + 4, y + 18, 8, 2); g.fillRect(x + 3, y + 19, 10, 1);
    g.drawImage(s, x, y); return { x: x + 8, y: y };
  }
  function mark(h, name, now) { var bob = Math.round(Math.sin(now / 220) * 1.5); g.drawImage(I.icon(name), h.x - 8, h.y - 17 + bob); }
  function light(t) { // цвет освещения по времени суток
    var h = t / 60;
    if (h >= 7 && h < 17) return null;
    if (h >= 17 && h < 19.5) return ["rgba(255,150,90,", (h - 17) / 2.5 * 0.22];
    if (h >= 19.5 && h < 21) return ["rgba(40,40,110,", 0.22 + (h - 19.5) / 1.5 * 0.25];
    if (h >= 21 || h < 5) return ["rgba(25,25,85,", 0.47];
    return ["rgba(255,190,140,", (7 - h) / 2 * 0.2];
  }
  function render(now) {
    g.setTransform(scale, 0, 0, scale, 0, 0); g.imageSmoothingEnabled = false;
    camX = Math.round(Math.max(0, Math.min(W * T - vw, hero.x * T - vw / 2))); camY = Math.round(Math.max(0, Math.min(H * T - vh, hero.y * T - vh / 2)));
    if (W * T < vw) camX = Math.round((W * T - vw) / 2); if (H * T < vh) camY = Math.round((H * T - vh) / 2);
    g.fillStyle = "#3d3650"; g.fillRect(0, 0, vw, vh);
    g.drawImage(GROUND[Math.floor(now / 650) % 2], -camX, -camY);
    var L = light(S.time), night = L && L[1] > 0.2 ? Math.min(1, (L[1] - 0.15) / 0.3) : 0;
    var list = [], glows = [];
    LMS.forEach(function (m) { list.push({ b: m.q[1] + m.q[3], d: function () { g.drawImage(m.img, Math.round(m.x - camX), Math.round(m.y - camY)); if (S.photos[m.L.id]) g.drawImage(I.icon("star"), m.px * T - camX + 20, m.q[1] * T - camY); } }); });
    BUILD.forEach(function (b) { list.push({ b: b.y + b.h, d: function () { var px = b.x * T - camX, py = b.y * T - camY; g.drawImage(b.img, px, py); if (night) { g.globalAlpha = night; g.drawImage(b.lit, px, py); g.globalAlpha = 1; } } }); });
    OBJ.forEach(function (o) {
      if (o.t === "tree") list.push({ b: o.y + 2, d: function () { var px = o.x * T - camX, py = o.y * T - 8 - camY; g.fillStyle = "rgba(30,20,50,.18)"; g.fillRect(px + 6, py + 36, 20, 3); g.drawImage(TREES[o.k], px, py); } });
      else if (o.t === "lamp") list.push({ b: o.y + 1, d: function () { var px = o.x * T + 4 - camX, py = o.y * T - 14 - camY; g.drawImage(LAMP, px, py); if (night) glows.push([px + 4, py + 6, night]); } });
      else if (o.t === "plaque" || o.t === "parksign") list.push({ b: o.y + 1, d: function () { g.drawImage(PLAQUE, o.x * T + 1 - camX, o.y * T - camY); } });
      else if (o.t === "bench") list.push({ b: o.y + 1, d: function () { g.drawImage(BENCH, o.x * T + 4 - camX, o.y * T + 2 - camY); } });
      else if (o.t === "box") list.push({ b: o.y + 1, d: function () { g.drawImage(BOX, o.x * T + (T - BOX.width) / 2 - camX, o.y * T + T - BOX.height - camY); } });
      else if (o.t === "busstop") list.push({ b: o.y + 1, d: function () { g.drawImage(BUSSTOP, o.x * T - 8 - camX, o.y * T - 14 - camY); } });
      else if (o.t === "fount") list.push({ b: o.y + 4, d: function () { g.drawImage(FOUNT, o.x * T - camX, o.y * T - camY); if (Math.floor(now / 300) % 2) { g.fillStyle = "#ffffff"; g.fillRect(o.x * T + 31 - camX, o.y * T + 5 - camY, 1, 1); } } });
    });
    cars.forEach(function (c) { list.push({ b: c.y + 1, d: function () { g.drawImage(c.img, Math.round(c.x * T - camX), Math.round((c.y + 1) * T - c.img.height - camY)); } }); });
    var heads = [];
    npcs.forEach(function (n) { list.push({ b: n.y, d: function () { var h = drawChar(n.f, n); if (talk && talk.n === n) heads.push({ h: h, t: talk.text }); if (n === asker && !n.done) mark(h, "q", now); } }); });
    list.push({ b: GUIDE.y, d: function () { var h = drawChar(GUIDE.f, GUIDE); if (S.q === 0) mark(h, "exclaim", now); } });
    list.push({ b: hero.y, d: function () { drawChar(HERO, hero); } });
    list.sort(function (a, b) { return a.b - b.b; }).forEach(function (o) { o.d(); });
    // метка цели после первого задания (если игрок попросил подсказку)
    var it = busy() ? null : interaction(), f = front();
    if (it && it.fn) { var pulse = 0.55 + Math.sin(now / 180) * 0.25; g.strokeStyle = "rgba(255,209,102," + pulse + ")"; g.lineWidth = 1; g.strokeRect(f.x * T - camX + 0.5, f.y * T - camY + 0.5, T - 1, T - 1); }
    if (L) { g.fillStyle = L[0] + L[1] + ")"; g.fillRect(0, 0, vw, vh); }
    glows.forEach(function (q) { var rg = g.createRadialGradient(q[0], q[1], 1, q[0], q[1] + 8, 26); rg.addColorStop(0, "rgba(255,228,150," + 0.55 * q[2] + ")"); rg.addColorStop(1, "rgba(255,228,150,0)"); g.fillStyle = rg; g.fillRect(q[0] - 28, q[1] - 22, 56, 60); });
    // мягкая виньетка
    var grd = g.createRadialGradient(vw / 2, vh / 2, Math.min(vw, vh) * 0.45, vw / 2, vh / 2, Math.max(vw, vh) * 0.75); grd.addColorStop(0, "rgba(0,0,0,0)"); grd.addColorStop(1, "rgba(30,20,50,.28)"); g.fillStyle = grd; g.fillRect(0, 0, vw, vh);
    if (talk && talk.n && !talk.n.f) heads.push({ h: { x: talk.n.x * T - camX, y: talk.n.y * T - 22 - camY }, t: talk.text });
    var pr = $("prompt");
    if (it) { pr.hidden = false; pr.textContent = (it.fn ? (TOUCH ? "" : "E · ") : "") + it.label; } else pr.hidden = true;
    $("bAct").classList.toggle("on", !!(it && it.fn));
    var bub = $("bubble");
    if (bub) { if (heads.length && !busy()) { var hh = heads[0], k = cv.clientWidth / vw; bub.hidden = false; bub.textContent = hh.t; bub.style.left = (hh.h.x * k) + "px"; bub.style.top = (hh.h.y * k - 6) + "px"; } else bub.hidden = true; }
  }
  var bubEl = el("div", "ui"); bubEl.id = "bubble"; bubEl.hidden = true; document.body.appendChild(bubEl);

  // ================= ЦИКЛ =================
  var last = performance.now(), hudT = 0, saveT = 0;
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(dt); render(now);
    hudT += dt; if (hudT > 0.5) { hudT = 0; renderHud(); }
    saveT += dt; if (saveT > 5) { saveT = 0; S.px = hero.x; S.py = hero.y; S.dir = hero.dir; save(); }
    requestAnimationFrame(loop);
  }

  // ================= ВВОД =================
  window.addEventListener("keydown", function (e) {
    if (!modalEl.hidden) { if (e.key === "Escape") closeModal(); return; }
    if (!dlg.hidden) return;
    keys[e.code] = true;
    if (e.code === "KeyE" || e.code === "Space" || e.code === "Enter") { e.preventDefault(); act(); }
    if (e.code === "KeyB") openBook(); if (e.code === "KeyJ") openJournal();
    if (/^Arrow/.test(e.code)) e.preventDefault();
  });
  window.addEventListener("keyup", function (e) { keys[e.code] = false; });
  window.addEventListener("blur", function () { keys = {}; joy.x = joy.y = 0; S.px = hero.x; S.py = hero.y; save(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) { S.px = hero.x; S.py = hero.y; save(); } });
  $("bBook").addEventListener("click", openBook);
  $("bMenu").addEventListener("click", openMenu);
  $("goal").addEventListener("click", openJournal);
  $("bRotOk").addEventListener("click", function () { window.__rotOk = true; $("rotate").hidden = true; });
  var stick = $("stick"), knob = $("knob"), tid = null;
  function resetKnob() { knob.style.transform = ""; tid = null; }
  function stickMove(t) { var r = stick.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = t.clientX - cx, dy = t.clientY - cy, m = r.width / 2, d = Math.sqrt(dx * dx + dy * dy); if (d > m) { dx = dx / d * m; dy = dy / d * m; } knob.style.transform = "translate(" + dx + "px," + dy + "px)"; joy.x = dx / m; joy.y = dy / m; }
  stick.addEventListener("touchstart", function (e) { e.preventDefault(); var t = e.changedTouches[0]; tid = t.identifier; stickMove(t); }, { passive: false });
  stick.addEventListener("touchmove", function (e) { e.preventDefault(); for (var i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === tid) stickMove(e.changedTouches[i]); }, { passive: false });
  function stickEnd(e) { for (var i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === tid) { joy.x = joy.y = 0; resetKnob(); } }
  stick.addEventListener("touchend", stickEnd); stick.addEventListener("touchcancel", stickEnd);
  $("bAct").addEventListener("touchstart", function (e) { e.preventDefault(); act(); }, { passive: false });
  $("bAct").addEventListener("click", act);
  if (TOUCH) { $("touch").hidden = false; document.body.classList.add("touch"); }
  document.addEventListener("touchend", function once() { try { if (synth) { var u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } } catch (e) {} document.removeEventListener("touchend", once); });

  if (!canStand(hero.x, hero.y)) { hero.x = 6.5; hero.y = 26.7; }
  resize(); renderHud(); renderGoal(); renderBag(); updateBookDot();
  if (!S.intro) intro();
  requestAnimationFrame(loop);
  window.__city = { want: GOODS.want, S: function () { return S; }, hero: hero, act: act, interaction: interaction, D: function () { return D; }, setTime: function (t) { S.time = t; }, npcs: npcs, asker: function () { return asker; } };
})();
