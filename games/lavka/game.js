/* «Лавка Чайника» — пиксельная игра-симулятор для изучения английского.
   Деревня, где все говорят по-английски: лавка, огород, рынок, жители. Смысл слов понимается по ситуации
   и подтверждается в блокноте (идея Chants of Sennaar), жизнь лавки — как в Stardew Valley / Probably Stolen.
   Вся графика рисуется кодом (пиксели), без картинок. Сохранение: localStorage "en_v1_play". */
(function () {
  "use strict";
  var KEY = "en_v1_play", T = 16, W = 44, H = 30;
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var TOUCH = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  // ================= ДАННЫЕ =================
  var ITEMS = {
    apple: { pic: "🍎", ru: "яблоко", pl: "apples", color: "red", sell: 3, crop: [2, 2, 3], tier: 1 },
    bread: { pic: "🍞", ru: "хлеб", pl: null, buy: 1, sell: 3, tier: 1 },
    milk: { pic: "🥛", ru: "молоко", pl: null, buy: 1, sell: 3, tier: 1 },
    egg: { pic: "🥚", ru: "яйцо", pl: "eggs", buy: 1, sell: 2, tier: 1 },
    tea: { pic: "🍵", ru: "чай", pl: null, buy: 2, sell: 4, tier: 1 },
    tomato: { pic: "🍅", ru: "помидор", pl: "tomatoes", color: "red", sell: 3, crop: [2, 2, 3], tier: 2 },
    carrot: { pic: "🥕", ru: "морковь", pl: "carrots", color: "orange", sell: 2, crop: [1, 1, 3], tier: 2 },
    potato: { pic: "🥔", ru: "картофель", pl: "potatoes", sell: 2, crop: [2, 1, 4], tier: 2 },
    cheese: { pic: "🧀", ru: "сыр", pl: null, buy: 3, sell: 6, tier: 2 },
    fish: { pic: "🐟", ru: "рыба", pl: "fish", buy: 3, sell: 6, tier: 2 },
    coffee: { pic: "☕", ru: "кофе", pl: null, buy: 2, sell: 5, tier: 2 },
    strawberry: { pic: "🍓", ru: "клубника", pl: "strawberries", color: "red", sell: 4, crop: [3, 3, 4], tier: 3 },
    cucumber: { pic: "🥒", ru: "огурец", pl: "cucumbers", color: "green", sell: 3, crop: [2, 2, 3], tier: 3 },
    corn: { pic: "🌽", ru: "кукуруза", pl: null, color: "yellow", sell: 4, crop: [3, 2, 3], tier: 3 },
    cake: { pic: "🍰", ru: "торт", pl: "cakes", buy: 4, sell: 8, tier: 3 }
  };
  var NUM = ["", "one", "two", "three", "four", "five"];
  var WORDPIC = { one: "●", two: "●●", three: "●●●", four: "●●●●", five: "●●●●●", hello: "👋", please: "🙏", "thank you": "😊🙏", "have you got": "❓📦", something: "❓", red: "🟥", green: "🟩", yellow: "🟨", orange: "🟧" };
  var WORDRU = { one: "один", two: "два", three: "три", four: "четыре", five: "пять", hello: "привет, здравствуйте", please: "пожалуйста", "thank you": "спасибо", "have you got": "у вас есть…?", something: "что-нибудь", red: "красный", green: "зелёный", yellow: "жёлтый", orange: "оранжевый" };
  var PAGES = [
    { t: "Первые покупатели", w: ["apple", "bread", "milk", "please"] },
    { t: "Счёт", w: ["one", "two", "three", "hello"] },
    { t: "Утро в лавке", w: ["egg", "tea", "thank you", "have you got"] },
    { t: "С огорода", w: ["tomato", "carrot", "potato", "red"] },
    { t: "Деликатесы", w: ["cheese", "fish", "coffee", "orange"] },
    { t: "Лето", w: ["strawberry", "cucumber", "corn", "green"] },
    { t: "Праздник", w: ["cake", "four", "five", "yellow", "something"] }
  ];
  // жители: имя, кожа, волосы, рубашка, брюки, причёска (0 короткая, 1 длинная, 2 лысина/седина)
  var FOLK = [
    ["Anna", "#f2c9a0", "#c0392b", "#3d8bd9", "#2c3e70", 1], ["Mr Brown", "#e8b98d", "#dcdcdc", "#7a5230", "#3b3b3b", 2],
    ["Lily", "#ffd9b8", "#f4c542", "#ff7fb0", "#6b4fa0", 1], ["Tom", "#c58c5c", "#2b1d12", "#4caf50", "#2c3e50", 0],
    ["Mrs Green", "#f0c8a4", "#b0b0b0", "#2e8b57", "#5b3a29", 1], ["Max", "#8d5a3b", "#111", "#ffffff", "#333", 0],
    ["Sam", "#f6d1b1", "#6d4c41", "#ff9800", "#37474f", 0], ["Rosa", "#d8a07a", "#4a2511", "#e91e63", "#1b5e20", 1],
    ["Aisha", "#b97a56", "#1a1a1a", "#00897b", "#283593", 1], ["Bob", "#f1c27d", "#a0522d", "#9c27b0", "#424242", 0]
  ];
  var CHAT = ["Hello! Nice day!", "I love apples!", "Have you got any milk?", "Thank you!", "Hello! I like tea.", "Two eggs and bread, please!", "Something red? Apples!", "Coffee, please! Ha-ha.", "Goodbye!", "I love cheese!"];

  // ================= СОСТОЯНИЕ =================
  function fresh() {
    return { v: 1, day: 1, time: 360, coins: 15, rep: 0, debt: 0, inv: { apple: 3, bread: 3, milk: 2 }, seeds: { apple: 2 }, plots: {},
      seen: {}, solved: {}, picks: {}, tries: {}, met: {}, served: 0, spawned: 0, dayCoins: 0, dayWords: [], px: 21.5, py: 9.6, dir: 0, sel: 0, intro: false, sound: true };
  }
  var S = (function () { try { var r = JSON.parse(localStorage.getItem(KEY) || "null"); return r && r.v === 1 ? r : fresh(); } catch (e) { return fresh(); } })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  // связь с курсом: XP и слова в карточки
  function courseXp(n) { try { var p = JSON.parse(localStorage.getItem("en_v1_progress") || "{}") || {}; p.xp = (p.xp || 0) + n; localStorage.setItem("en_v1_progress", JSON.stringify(p)); } catch (e) {} }
  function courseWord(w) { try { var s = JSON.parse(localStorage.getItem("en_v1_srs") || "{}") || {}; if (!s[w]) { var d = new Date(); s[w] = { b: 0, due: Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000) }; localStorage.setItem("en_v1_srs", JSON.stringify(s)); } } catch (e) {} }

  // ================= УТИЛИТЫ =================
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bt(text, cls, fn) { var b = el("button", "pbtn" + (cls ? " " + cls : "")); b.type = "button"; b.textContent = text; if (fn) b.addEventListener("click", fn); return b; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = rnd(i + 1), t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function hash(x, y, k) { var h = (x * 374761393 + y * 668265263 + (k || 0) * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function canvas(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function solvedWord(w) { for (var i = 0; i < PAGES.length; i++) if (S.solved[i] && PAGES[i].w.indexOf(w) >= 0) return true; return false; }
  function picOf(w) { return ITEMS[w] ? ITEMS[w].pic : WORDPIC[w] || "?"; }
  function ruOf(w) { return ITEMS[w] ? ITEMS[w].ru : WORDRU[w] || ""; }
  function tier() { var n = Object.keys(S.solved).length; return n >= 4 ? 3 : n >= 2 ? 2 : 1; }
  function maxNum() { return tier() >= 3 ? 5 : 3; }
  function itemsOfTier() { var t = tier(); return Object.keys(ITEMS).filter(function (k) { return ITEMS[k].tier <= t; }); }
  function rentEvery() { return 7; }
  function rentDue() { return rentEvery() - ((S.day - 1) % rentEvery()); }
  function rentSum() { return 15 + 5 * Math.floor((S.day - 1) / rentEvery()); }
  function clock(t) { var h = Math.floor(t / 60), m = Math.floor(t % 60 / 10) * 10; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }
  function dayCustomers() { return 4 + tier(); }
  function pageReady(i) { return PAGES[i].w.every(function (w) { return S.seen[w] > 0; }); }

  // ---- звук ----
  var AC = null;
  function beep(f, d, type, vol) {
    if (!S.sound) return;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var o = AC.createOscillator(), g = AC.createGain(); o.type = type || "square"; o.frequency.value = f; g.gain.value = vol || 0.05; o.connect(g); g.connect(AC.destination); var t = AC.currentTime; g.gain.setValueAtTime(vol || 0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.start(t); o.stop(t + d); } catch (e) {}
  }
  function sfx(k) { if (k === "coin") { beep(988, 0.08); setTimeout(function () { beep(1319, 0.15); }, 80); } else if (k === "bad") beep(180, 0.2, "sawtooth", 0.04); else if (k === "pop") beep(660, 0.06, "triangle", 0.06); else if (k === "water") beep(420, 0.12, "sine", 0.06); else if (k === "page") { [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { beep(f, 0.12, "triangle", 0.06); }, i * 90); }); } }
  // ---- речь ----
  var synth = window.speechSynthesis || null;
  function speak(text) {
    if (!synth || !text) return;
    try {
      synth.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = 0.9;
      if (!IOS) { var vs = synth.getVoices() || [], v = vs.filter(function (x) { return /^en[-_]GB/i.test(x.lang); })[0] || vs.filter(function (x) { return /^en/i.test(x.lang); })[0]; if (v) u.voice = v; }
      synth.speak(u);
    } catch (e) {}
  }

  // ================= ПИКСЕЛЬНАЯ ГРАФИКА =================
  function outline(c, col) {
    var x = c.getContext("2d"), d = x.getImageData(0, 0, c.width, c.height), p = d.data, w = c.width, h = c.height, o = new Uint8ClampedArray(p);
    var r = parseInt(col.slice(1, 3), 16), g = parseInt(col.slice(3, 5), 16), b = parseInt(col.slice(5, 7), 16);
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) {
      var i = (yy * w + xx) * 4; if (p[i + 3] > 0) continue;
      var n = (xx > 0 && p[i - 1] > 0) || (xx < w - 1 && p[i + 7] > 0) || (yy > 0 && p[i - w * 4 + 3] > 0) || (yy < h - 1 && p[i + w * 4 + 3] > 0);
      if (n) { o[i] = r; o[i + 1] = g; o[i + 2] = b; o[i + 3] = 255; }
    }
    d.data.set(o); x.putImageData(d, 0, 0); return c;
  }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; function f(v) { return Math.max(0, Math.min(255, Math.round(v * k))); } return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1); }
  var EMO = {};
  function emoji(e, size) {
    var k = e + "|" + (size || 16); if (EMO[k]) return EMO[k];
    var s = size || 16, c = canvas(s, s), x = c.getContext("2d");
    x.font = Math.round(s * 0.82) + "px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(e, s / 2, s / 2 + 1);
    return (EMO[k] = c);
  }
  // человечек 16×20: dir 0 вниз, 1 влево, 2 вправо, 3 вверх; frame 0..2
  function person(f, dir, frame) {
    var c = canvas(16, 20), x = c.getContext("2d"), skin = f[1], hair = f[2], shirt = f[3], pants = f[4], style = f[5];
    function r(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    var l1 = frame === 1 ? -1 : 0, l2 = frame === 2 ? -1 : 0;
    if (dir === 1 || dir === 2) { r(6, 15 + l1, 2, 4, pants); r(8, 15 + l2, 2, 4, shade(pants, 0.8)); r(6, 18 + l1, 2, 1, "#2a1a10"); r(8, 18 + l2, 2, 1, "#2a1a10"); }
    else { r(5, 15 + l1, 2, 4, pants); r(9, 15 + l2, 2, 4, pants); r(5, 18 + l1, 2, 1, "#2a1a10"); r(9, 18 + l2, 2, 1, "#2a1a10"); }
    r(4, 10, 8, 5, shirt); r(4, 14, 8, 1, shade(shirt, 0.8));
    var sw = frame === 1 ? 1 : frame === 2 ? -1 : 0;
    if (dir === 0 || dir === 3) { r(3, 10 + sw, 1, 4, shirt); r(12, 10 - sw, 1, 4, shirt); r(3, 14 + sw, 1, 1, skin); r(12, 14 - sw, 1, 1, skin); }
    else { var ax = dir === 1 ? 7 + sw : 8 - sw; r(ax, 11, 2, 3, shade(shirt, 0.9)); r(ax, 14, 2, 1, skin); }
    r(4, 2, 8, 8, skin); r(4, 9, 8, 1, shade(skin, 0.9));
    if (style === 2) { r(4, 2, 8, 1, hair); r(4, 3, 1, 4, hair); r(11, 3, 1, 4, hair); }
    else {
      r(4, 1, 8, 3, hair);
      if (dir === 3) r(4, 1, 8, style === 1 ? 10 : 8, hair);
      else if (dir === 0) { r(4, 4, 1, style === 1 ? 7 : 3, hair); r(11, 4, 1, style === 1 ? 7 : 3, hair); }
      else if (dir === 1) { r(8, 1, 4, style === 1 ? 10 : 7, hair); }
      else { r(4, 1, 4, style === 1 ? 10 : 7, hair); }
    }
    var eye = "#1d1b33";
    if (dir === 0) { r(6, 6, 1, 2, eye); r(9, 6, 1, 2, eye); r(5, 8, 1, 1, "#f08a8a"); r(10, 8, 1, 1, "#f08a8a"); }
    else if (dir === 1) { r(5, 6, 1, 2, eye); r(4, 8, 1, 1, "#f08a8a"); }
    else if (dir === 2) { r(10, 6, 1, 2, eye); r(11, 8, 1, 1, "#f08a8a"); }
    return outline(c, "#1d1b33");
  }
  var SPR = {};
  function sprite(f, dir, frame) { var k = f[0] + dir + frame; return SPR[k] || (SPR[k] = person(f, dir, frame)); }
  var HERO = ["Вы", "#f5cfa8", "#3b2414", "#ffd166", "#3a5bbf", 0];
  // маскот: чёрный чайник
  function teapot(fr) {
    var c = canvas(14, 12), x = c.getContext("2d"); function r(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    var k = "#26232f", hl = "#5a556b";
    r(5, 1, 4, 1, k); r(6, 0, 2, 1, "#ffd166"); r(3, 2, 8, 1, k); r(2, 3, 10, 6, k); r(3, 9, 8, 1, k); r(4, 10 + (fr ? 0 : 0), 2, 1, k); r(8, 10, 2, 1, k);
    r(12, 4, 1, 3, k); r(13, 3, 1, 2, k); r(0, 4, 2, 1, k); r(0, 5, 1, 3, k); r(1, 8, 1, 1, k);
    r(4, 4, 1, 2, hl); r(5, 3, 2, 1, hl); r(5, 6, 1, 1, "#fff"); r(8, 6, 1, 1, "#fff");
    return outline(c, "#0d0b16");
  }
  var POT = [teapot(0), teapot(1)];
  function tree(kind) {
    var c = canvas(32, 40), x = c.getContext("2d"); function r(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    r(13, 26, 6, 12, "#7a4a24"); r(13, 26, 2, 12, "#5c3519"); r(12, 37, 8, 2, "#5c3519");
    var g1 = kind ? "#3f9a4a" : "#4fae4f", g2 = kind ? "#2f7a39" : "#3b8a3d", g3 = "#7fd36b";
    for (var yy = 0; yy < 30; yy++) for (var xx = 0; xx < 32; xx++) {
      var dx = (xx - 15.5) / 15, dy = (yy - 14) / 14, d = dx * dx + dy * dy;
      if (d < 1) { var col = d > 0.72 || (dy > 0.35 && (xx + yy) % 2) ? g2 : g1; if (dx < -0.1 && dy < -0.2 && d < 0.5 && hash(xx, yy, 3) > 0.6) col = g3; r(xx, yy, 1, 1, col); }
    }
    if (kind === 1) [[8, 10], [20, 8], [14, 18], [22, 17]].forEach(function (p) { r(p[0], p[1], 2, 2, "#e74c3c"); });
    return outline(c, "#1f3d22");
  }
  var TREES = [tree(0), tree(1)];
  function bush() { var c = canvas(16, 14), x = c.getContext("2d"); for (var yy = 0; yy < 14; yy++) for (var xx = 0; xx < 16; xx++) { var dx = (xx - 7.5) / 7.5, dy = (yy - 7) / 6.5; if (dx * dx + dy * dy < 1) { x.fillStyle = dy > 0.3 ? "#2f7a39" : hash(xx, yy, 9) > 0.8 ? "#7fd36b" : "#4fae4f"; x.fillRect(xx, yy, 1, 1); } } return outline(c, "#1f3d22"); }
  var BUSH = bush();
  function planks(x, a, b, w, h, base) { x.fillStyle = base; x.fillRect(a, b, w, h); x.fillStyle = shade(base, 0.82); for (var yy = b + 3; yy < b + h; yy += 4) x.fillRect(a, yy, w, 1); x.fillStyle = shade(base, 1.12); for (var yy2 = b; yy2 < b + h; yy2 += 4) x.fillRect(a, yy2, w, 1); }
  function label(x, text, cx, cy, col, bg) {
    x.font = "bold 7px monospace"; var w = Math.ceil(x.measureText(text).width) + 6;
    x.fillStyle = bg; x.fillRect(Math.round(cx - w / 2), cy - 5, w, 10); x.fillStyle = "#1d1b33"; x.fillRect(Math.round(cx - w / 2), cy - 5, w, 1); x.fillRect(Math.round(cx - w / 2), cy + 4, w, 1);
    x.fillStyle = col; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, cx, cy);
  }
  function house() {
    var c = canvas(112, 96), x = c.getContext("2d"); function r(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    planks(x, 4, 44, 104, 52, "#e9c98f");
    for (var i = 0; i < 46; i++) { var inset = Math.max(0, 22 - i); r(inset, i, 112 - inset * 2, 1, i % 6 < 1 ? "#8e2f2f" : i % 6 < 3 ? "#c0463f" : "#a83a35"); }
    r(0, 44, 112, 3, "#6f2424");
    r(48, 62, 16, 34, "#7a4a24"); r(50, 64, 12, 30, "#9b6236"); r(59, 78, 2, 2, "#ffd166");
    [[14, 58], [80, 58]].forEach(function (p) { r(p[0], p[1], 18, 16, "#5d3a1a"); r(p[0] + 2, p[1] + 2, 14, 12, "#9fd8ff"); r(p[0] + 8, p[1] + 2, 2, 12, "#5d3a1a"); r(p[0] + 2, p[1] + 7, 14, 2, "#5d3a1a"); r(p[0] + 3, p[1] + 3, 3, 2, "#fff"); r(p[0], p[1] + 16, 18, 3, "#7fd36b"); });
    r(84, 8, 10, 18, "#8a8a8a"); r(83, 6, 12, 3, "#5e5e5e");
    label(x, "HOME", 56, 54, "#fff", "#c0463f");
    return outline(c, "#1d1b33");
  }
  function stallBack(aw1, aw2, sign, wall) {
    var c = canvas(112, 32), x = c.getContext("2d"); function r(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    planks(x, 4, 16, 104, 16, wall);
    r(4, 16, 4, 16, "#5d3a1a"); r(104, 16, 4, 16, "#5d3a1a");
    for (var i = 0; i < 14; i++) { r(i * 8, 0, 8, 14, i % 2 ? aw1 : aw2); r(i * 8 + 1, 14, 6, 2, i % 2 ? aw1 : aw2); r(i * 8 + 2, 16, 4, 1, i % 2 ? aw1 : aw2); }
    r(0, 0, 112, 2, shade(aw1, 0.7));
    r(18, 22, 20, 3, "#5d3a1a"); r(74, 22, 20, 3, "#5d3a1a");
    label(x, sign, 56, 7, "#1d1b33", "#fff8e7");
    return outline(c, "#1d1b33");
  }
  function stallFront(goods) {
    var c = canvas(112, 26), x = c.getContext("2d"); function r(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    planks(x, 0, 10, 112, 16, "#b9773e"); r(0, 8, 112, 3, "#8a5528"); r(0, 8, 112, 1, "#d6955a");
    (goods || []).forEach(function (g, i) { x.drawImage(emoji(g, 12), 18 + i * 16, 0); });
    return outline(c, "#1d1b33");
  }
  var IMG = { house: house(), shopB: stallBack("#ff6fae", "#fff8e7", "SHOP", "#d9a46b"), shopF: stallFront([]), mktB: stallBack("#4caf50", "#fff8e7", "MARKET", "#c98f55"), mktF: stallFront(["🍞", "🥛", "🥚", "🧀", "🐟"]) };
  var SELLER = ["Mr Brown", "#e8b98d", "#dcdcdc", "#7a5230", "#3b3b3b", 2];

  // ================= КАРТА =================
  var ground = [], solid = [], soil = {};
  for (var yy = 0; yy < H; yy++) { ground.push([]); solid.push([]); for (var xx = 0; xx < W; xx++) { ground[yy].push(hash(xx, yy, 1) > 0.9 ? "," : "."); solid[yy].push(false); } }
  function setG(x0, y0, x1, y1, g) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) if (ground[y] && ground[y][x] != null) ground[y][x] = g; }
  function setS(x0, y0, x1, y1, v) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) if (solid[y]) solid[y][x] = v; }
  setG(0, 14, W - 1, 15, "=");          // главная дорога
  setG(21, 8, 22, 27, "=");             // дорога к дому и к пруду
  setG(26, 13, 28, 13, "=");            // площадка у лавки
  setG(8, 13, 12, 13, "=");             // у рынка
  setG(35, 16, 36, 17, "=");            // к огороду
  // пруд
  for (var y2 = 18; y2 <= 27; y2++) for (var x2 = 3; x2 <= 17; x2++) { var dx = (x2 + 0.5 - 10) / 6.5, dy = (y2 + 0.5 - 22.5) / 3.8; if (dx * dx + dy * dy < 1) { ground[y2][x2] = "~"; solid[y2][x2] = true; } }
  // дом
  setS(18, 3, 24, 7, true); var DOOR = { x: 21, y: 7 };
  // лавка игрока: задняя стена y=9, бока, прилавок y=12; внутри x 25..29, y 10..11; вход сбоку слева (x=24,y=11)
  setS(24, 9, 30, 9, true); setS(24, 10, 24, 10, true); setS(30, 10, 30, 11, true); setS(24, 12, 30, 12, true);
  setG(24, 10, 30, 11, "w");
  var COUNTER = { x0: 25, x1: 29, y: 12 }, CUSTOMER_SPOT = { x: 27.5, y: 13.6 };
  // рынок
  setS(7, 9, 13, 12, true); var MARKET = { x0: 8, x1: 12, y: 12 };
  // огород в заборе: забор x 31..40, y 17..23, калитка сверху (35..36, 17); грядки x 33..38, y 19..21
  for (var fx = 31; fx <= 40; fx++) { solid[17][fx] = true; solid[23][fx] = true; } for (var fy = 17; fy <= 23; fy++) { solid[fy][31] = true; solid[fy][40] = true; }
  solid[17][35] = false; solid[17][36] = false;
  for (var sy = 19; sy <= 21; sy++) for (var sx = 33; sx <= 38; sx++) { soil[sx + "," + sy] = 1; ground[sy][sx] = "s"; }
  // деревья по краям и в округе
  var OBJ = [];
  function free(x, y, w, h) { for (var yy3 = y; yy3 < y + h; yy3++) for (var xx3 = x; xx3 < x + w; xx3++) { if (!ground[yy3] || ground[yy3][xx3] == null || solid[yy3][xx3] || ground[yy3][xx3] !== "." && ground[yy3][xx3] !== ",") return false; } return true; }
  function addTree(x, y, k) { if (!free(x, y, 2, 2)) return; OBJ.push({ t: "tree", x: x, y: y, k: k }); setS(x, y + 1, x + 1, y + 1, true); }
  for (var ex = 0; ex < W; ex += 2) { addTree(ex, 0, 0); addTree(ex, H - 2, 0); }
  for (var ey = 2; ey < H - 2; ey += 2) { if (ey !== 14) { addTree(0, ey, 0); addTree(W - 2, ey, 0); } }
  [[3, 4], [6, 5], [10, 3], [13, 6], [27, 4], [30, 2], [34, 5], [38, 3], [41, 8], [16, 10], [17, 18], [25, 19], [27, 23], [24, 26], [30, 26], [36, 26], [15, 26], [33, 10], [37, 11], [3, 10], [1, 17]].forEach(function (p, i) { addTree(p[0], p[1], i % 4 === 0 ? 1 : 0); });
  [[19, 10], [25, 16], [14, 16], [5, 16], [38, 25], [29, 17], [19, 24]].forEach(function (p) { if (free(p[0], p[1], 1, 1)) { OBJ.push({ t: "bush", x: p[0], y: p[1] }); solid[p[1]][p[0]] = true; } });
  OBJ.push({ t: "img", img: IMG.house, x: 18, y: 2, base: 8 });
  OBJ.push({ t: "img", img: IMG.shopB, x: 24, y: 8.75, base: 10 });
  OBJ.push({ t: "img", img: IMG.shopF, x: 24, y: 11.375, base: 13 });
  OBJ.push({ t: "img", img: IMG.mktB, x: 7, y: 8.75, base: 10 });
  OBJ.push({ t: "seller", x: 10.5, y: 11.6, base: 11.6 });
  OBJ.push({ t: "img", img: IMG.mktF, x: 7, y: 11.375, base: 13 });
  OBJ.push({ t: "fence" });

  // ---- тайлы ----
  function tileCanvas(g, x, y, fr) {
    var c = canvas(T, T), cx = c.getContext("2d"); function r(a, b, w, h, col) { cx.fillStyle = col; cx.fillRect(a, b, w, h); }
    if (g === "~") {
      r(0, 0, T, T, "#3f8fd2");
      for (var i = 0; i < 5; i++) { var px = Math.floor(hash(x, y, i + 10) * 13), py = Math.floor(hash(x, y, i + 20) * 15); r((px + fr * 2) % 14, py, 3, 1, i % 2 ? "#6fb7ec" : "#2f78ba"); }
      var edge = function (ddx, ddy) { var g2 = ground[y + ddy] && ground[y + ddy][x + ddx]; return g2 != null && g2 !== "~"; };
      if (edge(0, -1)) r(0, 0, T, 2, "#a8e0ff"); if (edge(0, 1)) r(0, T - 2, T, 2, "#2c6aa3"); if (edge(-1, 0)) r(0, 0, 2, T, "#a8e0ff"); if (edge(1, 0)) r(T - 2, 0, 2, T, "#2c6aa3");
      return c;
    }
    if (g === "=") { r(0, 0, T, T, "#d9b77e"); for (var j = 0; j < 6; j++) r(Math.floor(hash(x, y, j) * 15), Math.floor(hash(x, y, j + 7) * 15), j % 3 ? 1 : 2, 1, j % 2 ? "#c49a5e" : "#ead09b"); return c; }
    if (g === "w") { planks(cx, 0, 0, T, T, "#c78d55"); return c; }
    if (g === "s") { r(0, 0, T, T, "#8a5a33"); return c; }
    r(0, 0, T, T, "#6dbb4f");
    for (var k = 0; k < 7; k++) r(Math.floor(hash(x, y, k + 30) * 15), Math.floor(hash(x, y, k + 40) * 14), 1, 2, k % 2 ? "#5aa43f" : "#84cf63");
    if (g === ",") { var fc = ["#ff6fae", "#ffd166", "#ffffff", "#8ec5ff"][Math.floor(hash(x, y, 50) * 4)], a = 3 + Math.floor(hash(x, y, 51) * 9), b2 = 3 + Math.floor(hash(x, y, 52) * 9); r(a, b2 + 1, 3, 1, fc); r(a + 1, b2, 1, 3, fc); r(a + 1, b2 + 1, 1, 1, "#ffb300"); }
    return c;
  }
  var GROUND = [canvas(W * T, H * T), canvas(W * T, H * T)];
  GROUND.forEach(function (gc, fr) { var g = gc.getContext("2d"); for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) g.drawImage(tileCanvas(ground[y][x], x, y, fr), x * T, y * T); });
  function fenceImg() {
    var c = canvas(W * T, H * T), x = c.getContext("2d"); function post(px, py) { x.fillStyle = "#7a4a24"; x.fillRect(px + 6, py + 2, 4, 13); x.fillStyle = "#a8743f"; x.fillRect(px + 6, py + 2, 2, 12); }
    for (var fy2 = 17; fy2 <= 23; fy2++) for (var fx2 = 31; fx2 <= 40; fx2++) {
      if (!solid[fy2][fx2] || !(fy2 === 17 || fy2 === 23 || fx2 === 31 || fx2 === 40)) continue;
      post(fx2 * T, fy2 * T);
      x.fillStyle = "#a8743f"; if (fy2 === 17 || fy2 === 23) { x.fillRect(fx2 * T, fy2 * T + 5, T, 2); x.fillRect(fx2 * T, fy2 * T + 10, T, 2); } else { x.fillRect(fx2 * T + 6, fy2 * T, 3, T); }
    }
    return outline(c, "#3b2414");
  }
  var FENCE = fenceImg();

  // ================= ПЕРСОНАЖИ =================
  var hero = { x: S.px, y: S.py, dir: S.dir || 0, fr: 0, anim: 0, moving: false };
  var pet = { x: S.px - 1, y: S.py, fr: 0 };
  var npcs = [], customer = null, talk = null;
  function roadPoint() { return Math.random() < 0.6 ? { x: 3 + Math.random() * 38, y: 14.2 + Math.random() * 1.5 } : { x: 21.2 + Math.random() * 1.6, y: 9 + Math.random() * 18 }; }
  function routeTo(n, t) {
    // по дорогам: горизонталь y≈14.5 и вертикаль x≈21.9
    var onV = Math.abs(n.x - 21.9) < 1 && (n.y < 13.5 || n.y > 16), tV = Math.abs(t.x - 21.9) < 1 && (t.y < 13.5 || t.y > 16), wp = [];
    if (onV) wp.push({ x: n.x, y: 14.8 });
    if (tV) { wp.push({ x: 21.9, y: 14.8 }); wp.push(t); } else { wp.push({ x: t.x, y: onV ? 14.8 : n.y }); wp.push(t); }
    n.wp = wp;
  }
  [2, 7, 3].forEach(function (fi) { var n = { f: FOLK[fi], x: 5 + Math.random() * 30, y: 14.8, dir: 0, fr: 0, anim: 0, wait: Math.random() * 3, wp: [] }; npcs.push(n); });

  // ================= ИГРОВАЯ ЛОГИКА: ПОКУПАТЕЛИ =================
  function makeRequest(f) {
    var items = itemsOfTier(), t = tier(), have = items.filter(function (k) { return S.inv[k] > 0; });
    var it = pick(have.length && Math.random() < 0.8 ? have : items), I = ITEMS[it], words = [], text, want = {}, none = false, color = null, hi = Math.random() < 0.4;
    if (hi) words.push("hello");
    var kind = rnd(t >= 2 ? 5 : 3);
    if (kind === 2) { text = "Have you got any " + (I.pl || it) + "?"; words.push("have you got", it); if (S.inv[it] > 0) want[it] = 1; else none = true; }
    else if (kind === 3) {
      var cols = {}; items.forEach(function (k) { if (ITEMS[k].color) cols[ITEMS[k].color] = 1; });
      color = pick(Object.keys(cols).filter(function (c) { return t >= 3 || c === "red" || c === "orange"; }));
      text = "Something " + color + ", please."; words.push("something", color, "please"); want = null;
    } else if (kind === 4) {
      var it2 = pick(items.filter(function (k) { return k !== it; })), n = I.pl ? 1 + rnd(2) : 1;
      text = (n > 1 ? NUM[n] + " " + I.pl : I.pl ? "one " + it : it) + " and " + (ITEMS[it2].pl ? "one " + it2 : it2) + ", please.";
      want[it] = n; want[it2] = 1; words.push(it, it2, "please"); if (I.pl) words.push(NUM[n]);
    } else {
      var k = I.pl ? 1 + rnd(maxNum()) : 1;
      text = I.pl ? NUM[k] + " " + (k > 1 ? I.pl : it) + ", please." : it + ", please.";
      want[it] = k; words.push(it, "please"); if (I.pl) words.push(NUM[k]);
    }
    text = cap(text); if (hi) text = "Hello! " + text;
    return { f: f, text: text, want: want, none: none, color: color, words: words, patience: 3, tray: {}, x: -0.5, y: 14.8, dir: 2, fr: 0, anim: 0, state: "in", wp: [{ x: 27.5, y: 14.8 }, { x: CUSTOMER_SPOT.x, y: CUSTOMER_SPOT.y }], waited: 0 };
  }
  function spawnCheck() {
    if (customer || S.spawned >= dayCustomers() || S.time < 480 || S.time > 1140) return;
    var next = 480 + S.spawned * (660 / dayCustomers());
    if (S.time >= next) { customer = makeRequest(pick(FOLK.filter(function (f) { return npcs.every(function (n) { return n.f !== f; }); }))); S.spawned++; }
  }
  function customerLeave(happy) {
    if (!customer) return;
    customer.state = "out"; customer.happy = happy; customer.wp = [{ x: 27.5, y: 14.8 }, { x: W + 1, y: 14.8 }];
    S.served++; save();
  }

  // ================= ДВИЖЕНИЕ =================
  var keys = {}, joy = { x: 0, y: 0 };
  function blocked(x, y) { var tx = Math.floor(x), ty = Math.floor(y); if (tx < 0 || ty < 0 || tx >= W || ty >= H) return true; return solid[ty][tx]; }
  function canStand(x, y) { var hw = 0.28; return !blocked(x - hw, y - 0.2) && !blocked(x + hw, y - 0.2) && !blocked(x - hw, y - 0.02) && !blocked(x + hw, y - 0.02); }
  function stepWalker(n, dt, speed) {
    if (!n.wp || !n.wp.length) { n.moving = false; return true; }
    var t = n.wp[0], dx = t.x - n.x, dy = t.y - n.y, d = Math.sqrt(dx * dx + dy * dy), s = speed * dt;
    if (d <= s) { n.x = t.x; n.y = t.y; n.wp.shift(); } else { n.x += dx / d * s; n.y += dy / d * s; }
    n.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0); n.moving = true;
    n.anim += dt * 8; n.fr = [1, 0, 2, 0][Math.floor(n.anim) % 4];
    return !n.wp.length;
  }
  function update(dt) {
    var mx = 0, my = 0;
    if (keys.ArrowLeft || keys.KeyA) mx -= 1; if (keys.ArrowRight || keys.KeyD) mx += 1; if (keys.ArrowUp || keys.KeyW) my -= 1; if (keys.ArrowDown || keys.KeyS) my += 1;
    if (joy.x || joy.y) { mx = joy.x; my = joy.y; }
    var len = Math.sqrt(mx * mx + my * my);
    if (len > 0.15 && !modalOpen()) {
      if (len > 1) { mx /= len; my /= len; }
      var sp = 4.6 * dt, nx = hero.x + mx * sp, ny = hero.y + my * sp;
      if (canStand(nx, hero.y)) hero.x = nx; if (canStand(hero.x, ny)) hero.y = ny;
      hero.dir = Math.abs(mx) > Math.abs(my) ? (mx < 0 ? 1 : 2) : (my < 0 ? 3 : 0);
      hero.anim += dt * 9; hero.fr = [1, 0, 2, 0][Math.floor(hero.anim) % 4]; hero.moving = true;
    } else { hero.moving = false; hero.fr = 0; }
    // чайник бежит за героем
    var pdx = hero.x - pet.x, pdy = hero.y - pet.y, pd = Math.sqrt(pdx * pdx + pdy * pdy);
    if (pd > 1.2) { pet.x += pdx / pd * Math.min(pd - 1.1, 5 * dt); pet.y += pdy / pd * Math.min(pd - 1.1, 5 * dt); pet.fr = Math.floor(performance.now() / 150) % 2; }
    if (modalOpen() || sleeping) return;
    // время
    S.time += dt * 2;
    if (S.time >= 1320) { passOut(); return; }
    spawnCheck();
    npcs.forEach(function (n) {
      if (n.wait > 0) { n.wait -= dt; n.moving = false; n.fr = 0; return; }
      if (stepWalker(n, dt, 1.6)) { n.wait = 1 + Math.random() * 4; routeTo(n, roadPoint()); }
    });
    if (customer) {
      if (customer.state === "in" && stepWalker(customer, dt, 3.4)) { customer.state = "wait"; customer.dir = 3; customer.fr = 0; beep(880, 0.08, "triangle", 0.05); }
      else if (customer.state === "wait") { customer.waited += dt * 2; if (customer.waited > 150) { toast(customer.f[0] + " не дождался и ушёл 😞"); S.rep = Math.max(0, S.rep - 1); customerLeave(false); } }
      else if (customer.state === "out" && stepWalker(customer, dt, 3.4)) customer = null;
    }
    if (talk && performance.now() > talk.until) talk = null;
  }

  // ================= ВЗАИМОДЕЙСТВИЕ =================
  function front() { var v = [[0, 1], [-1, 0], [1, 0], [0, -1]][hero.dir]; return { x: Math.floor(hero.x + v[0] * 0.8), y: Math.floor(hero.y - 0.1 + v[1] * 0.8) }; }
  function inShop() { return hero.x >= 25 && hero.x < 30 && hero.y >= 10 && hero.y < 12; }
  function selSeed() { var hb = hotItems(), it = hb[S.sel]; return it && it.seed ? it.k : null; }
  function interaction() {
    var f = front();
    if (inShop() && (f.y === COUNTER.y || hero.y > 11.3)) {
      if (customer && customer.state === "wait") return { label: "Обслужить " + customer.f[0], fn: openServe, hot: true };
      return { label: S.spawned >= dayCustomers() ? "На сегодня покупателей больше не будет" : "Ждём покупателя…" };
    }
    if (f.y === MARKET.y && f.x >= MARKET.x0 && f.x <= MARKET.x1 && hero.y > 12.5) return { label: "Рынок · Mr Brown", fn: openMarket, hot: true };
    if (f.x === DOOR.x && f.y === DOOR.y) return { label: "Дом · лечь спать", fn: openSleep, hot: true };
    var near = npcs.concat(customer && customer.state !== "wait" ? [customer] : []).filter(function (n) { var dx = n.x - hero.x, dy = n.y - hero.y; return dx * dx + dy * dy < 1.6; })[0];
    if (near) return { label: "Поговорить: " + near.f[0], fn: function () { chat(near); }, hot: true };
    var key = f.x + "," + f.y;
    if (soil[key]) {
      var p = S.plots[key];
      if (!p) { var sd = selSeed(); return sd ? { label: "Посадить " + (solvedWord(sd) ? sd : "семена") + " " + ITEMS[sd].pic, fn: function () { plant(key, sd); }, hot: true } : { label: "Выберите семена 🌱 внизу" }; }
      var I = ITEMS[p.c];
      if (p.g >= I.crop[0]) return { label: "Собрать урожай " + I.pic, fn: function () { harvest(key); }, hot: true };
      if (!p.w) return { label: "Полить 💧", fn: function () { p.w = true; sfx("water"); save(); }, hot: true };
      return { label: "Полито. Вырастет через " + (I.crop[0] - p.g) + " ноч." };
    }
    return null;
  }
  function act() { var it = interaction(); if (it && it.fn) it.fn(); }
  function plant(key, k) { S.seeds[k]--; if (S.seeds[k] <= 0) delete S.seeds[k]; S.plots[key] = { c: k, g: 0, w: false }; sfx("pop"); save(); renderHotbar(); }
  function harvest(key) { var p = S.plots[key], I = ITEMS[p.c], n = I.crop[2]; S.inv[p.c] = (S.inv[p.c] || 0) + n; delete S.plots[key]; sfx("coin"); toast("Урожай: " + I.pic + " ×" + n); save(); renderHotbar(); }
  function chat(n) { var line = pick(CHAT); n.dir = n.x < hero.x ? 2 : 1; n.wait = 2.5; n.wp = []; talk = { n: n, text: line, until: performance.now() + 3500 }; speak(line); }

  // ================= ОКНА =================
  var modalEl = $("modal"), mBody = $("mBody"), mTitle = $("mTitle"), modalOnClose = null;
  function modalOpen() { return !modalEl.hidden; }
  function openModal(title, onClose) { mTitle.textContent = title; mBody.innerHTML = ""; modalEl.hidden = false; modalOnClose = onClose || null; keys = {}; joy.x = joy.y = 0; resetKnob(); return mBody; }
  function closeModal() { modalEl.hidden = true; var f = modalOnClose; modalOnClose = null; if (f) f(); renderHotbar(); renderHud(); }
  $("mClose").addEventListener("click", closeModal);
  modalEl.addEventListener("click", function (e) { if (e.target === modalEl) closeModal(); });

  var ALLW = Object.keys(ITEMS).concat(Object.keys(WORDPIC)); Object.keys(ITEMS).forEach(function (k) { if (ITEMS[k].pl) ALLW.push(ITEMS[k].pl); });
  var RE = new RegExp("\\b(" + ALLW.sort(function (a, b) { return b.length - a.length; }).join("|") + ")\\b", "gi");
  function baseWord(w) { w = w.toLowerCase(); for (var k in ITEMS) if (ITEMS[k].pl === w) return k; return w; }
  function lineHtml(text) { return esc(text).replace(RE, function (m) { var b = baseWord(m); return "<button type='button' class='w" + (solvedWord(b) ? " ok" : "") + "' data-w='" + esc(m) + "' data-b='" + esc(b) + "'>" + m + "</button>"; }); }
  function bindWords(box) { box.querySelectorAll(".w").forEach(function (b) { b.addEventListener("click", function () { speak(b.dataset.w); toast(solvedWord(b.dataset.b) ? b.dataset.w + " — " + ruOf(b.dataset.b) : "«" + b.dataset.w + "» ещё не разгадано — догадайтесь по ситуации."); }); }); }
  function portrait(f) { var c = canvas(16, 20); c.getContext("2d").drawImage(sprite(f, 0, 0), 0, 0); return c; }

  // ---- обслуживание ----
  function openServe() {
    var C = customer; if (!C) return;
    var box = openModal("Покупатель: " + C.f[0], function () { Object.keys(C.tray).forEach(function (k) { S.inv[k] = (S.inv[k] || 0) + C.tray[k]; }); C.tray = {}; save(); });
    function draw() {
      box.innerHTML = "";
      var row = el("div", "cust"); row.appendChild(portrait(C.f));
      var say = el("div", "say"); say.lang = "en"; say.innerHTML = "<small>" + esc(C.f[0]) + " · терпение " + "❤️".repeat(C.patience) + "</small>" + lineHtml(C.text);
      if (C.hint) say.appendChild(el("div", "think", "💭 " + C.hint));
      row.appendChild(say); row.appendChild(bt("▶", "small", function () { speak(C.text); })); box.appendChild(row); bindWords(say);
      var tray = el("div", "tray"); tray.appendChild(el("b", null, "Прилавок:"));
      var tk = Object.keys(C.tray).filter(function (k) { return C.tray[k] > 0; });
      if (!tk.length) tray.appendChild(el("span", "muted", "нажмите на товар ниже"));
      tk.forEach(function (k) { var b = el("button", "it", ITEMS[k].pic + " <b>×" + C.tray[k] + "</b>"); b.type = "button"; b.addEventListener("click", function () { C.tray[k]--; S.inv[k] = (S.inv[k] || 0) + 1; sfx("pop"); draw(); }); tray.appendChild(b); });
      box.appendChild(tray);
      var r = el("div", "row"); r.appendChild(bt("Отдать", "primary", function () { give(false); })); r.appendChild(bt("Такого нет 🤷", "", function () { give(true); })); box.appendChild(r);
      var fb = el("p", "fb" + (C.fb ? " bad" : ""), C.fb ? esc(C.fb) : ""); box.appendChild(fb);
      box.appendChild(el("h3", null, "Ваши товары"));
      var g = el("div", "row"), any = false;
      Object.keys(ITEMS).forEach(function (k) { if (!S.inv[k]) return; any = true; var b = el("button", "it", ITEMS[k].pic + " <b>" + S.inv[k] + "</b>"); b.type = "button"; b.addEventListener("click", function () { S.inv[k]--; C.tray[k] = (C.tray[k] || 0) + 1; sfx("pop"); draw(); }); g.appendChild(b); });
      if (!any) g.appendChild(el("p", "muted", "Товаров нет — купите на рынке или соберите урожай. Можно ответить «Такого нет»."));
      box.appendChild(g);
    }
    function give(none) {
      var tray = C.tray, ks = Object.keys(tray).filter(function (k) { return tray[k] > 0; }), ok = false, why = "";
      if (none) {
        var lack = C.want === null ? !Object.keys(ITEMS).some(function (k) { return ITEMS[k].color === C.color && (S.inv[k] || 0) + (tray[k] || 0) > 0; }) : Object.keys(C.want).some(function (k) { return (S.inv[k] || 0) + (tray[k] || 0) < C.want[k]; });
        ok = C.none || lack; if (!ok) why = "Но я же вижу это у вас на полке!";
      } else if (C.none) why = "Я спрашиваю, есть ли это у вас. Если нет — так и скажите.";
      else if (C.want === null) { var cnt = ks.reduce(function (s, k) { return s + tray[k]; }, 0); ok = cnt === 1 && ITEMS[ks[0]].color === C.color; if (!ok) why = cnt !== 1 ? "Мне нужна одна вещь." : "Нет-нет, другого цвета."; }
      else { ok = ks.length === Object.keys(C.want).length && ks.every(function (k) { return tray[k] === C.want[k]; }); if (!ok) why = ks.some(function (k) { return !C.want[k]; }) || Object.keys(C.want).some(function (k) { return !tray[k]; }) ? "Нет, не то." : "Не столько."; }
      if (ok) {
        var pay = 0; ks.forEach(function (k) { pay += ITEMS[k].sell * tray[k]; }); if (C.patience === 3 && pay) pay += 1;
        S.coins += pay; S.dayCoins += pay; if (C.patience === 3) S.rep++;
        C.words.concat(none ? [] : ["thank you"]).forEach(function (w) { S.seen[w] = (S.seen[w] || 0) + 1; if (S.dayWords.indexOf(w) < 0) S.dayWords.push(w); });
        var bye = none ? "Oh, okay. Goodbye!" : "Thank you! Goodbye!"; speak(bye); sfx(pay ? "coin" : "pop"); courseXp(2);
        C.tray = {}; modalOnClose = null; closeModal(); toast(C.f[0] + ": " + bye + (pay ? "  +" + pay + " 🪙" : "")); customerLeave(true); updateBookDot(); return;
      }
      ks.forEach(function (k) { S.inv[k] = (S.inv[k] || 0) + tray[k]; }); C.tray = {}; C.patience--; sfx("bad");
      if (C.patience <= 0) { modalOnClose = null; closeModal(); toast(C.f[0] + " ушёл без покупки 😞 Он хотел: " + wantPic(C)); S.rep = Math.max(0, S.rep - 1); customerLeave(false); return; }
      C.fb = C.f[0] + ": " + why + (C.patience === 1 ? " (показывает руками)" : ""); if (C.patience === 1) C.hint = wantPic(C);
      speak("No, no. " + C.text.replace(/^Hello! /, "")); save(); draw();
    }
    draw(); setTimeout(function () { speak(C.text); }, 200);
  }
  function wantPic(C) { if (C.none) return "❓📦 → 🤷"; if (C.want === null) return { red: "🟥", green: "🟩", yellow: "🟨", orange: "🟧" }[C.color] + " ×1"; return Object.keys(C.want).map(function (k) { return ITEMS[k].pic.repeat(C.want[k]); }).join(" + "); }

  // ---- рынок ----
  function openMarket() {
    var box = openModal("Рынок · Mr Brown");
    speak("Hello! What would you like?");
    function draw() {
      box.innerHTML = "";
      box.appendChild(el("p", "muted", "Mr Brown говорит только по-английски, и подписи тоже английские. Не знаете слово — купите и посмотрите, что это. Новые товары появляются, когда вы разгадываете блокнот. У вас: " + S.coins + " 🪙"));
      var g = el("div", "stalls");
      itemsOfTier().forEach(function (k) {
        var I = ITEMS[k], known = solvedWord(k) || S.met[k];
        if (I.buy) g.appendChild(stall(k, known ? I.pic : "📦", I.buy, function () { S.inv[k] = (S.inv[k] || 0) + 1; S.met[k] = 1; }));
        if (I.crop) g.appendChild(stall(k + " seeds", known ? "🌱" + I.pic : "🌱", I.crop[1], function () { S.seeds[k] = (S.seeds[k] || 0) + 1; S.met[k] = 1; }));
      });
      box.appendChild(g);
    }
    function stall(name, pic, price, fn) {
      var d = el("div", "stall"); d.appendChild(el("span", "pic", pic)); var b = el("b", null, esc(name)); b.lang = "en"; d.appendChild(b);
      var r = el("div", "row"); r.appendChild(bt("▶", "small", function () { speak(name); }));
      r.appendChild(bt(price + " 🪙", "small green", function () { if (S.coins < price) { sfx("bad"); toast("Не хватает монет"); return; } S.coins -= price; fn(); sfx("coin"); save(); draw(); renderHud(); }));
      d.appendChild(r); return d;
    }
    draw();
  }

  // ---- блокнот ----
  function updateBookDot() { $("bookDot").hidden = !PAGES.some(function (p, i) { return !S.solved[i] && pageReady(i); }); }
  function openBook() {
    var box = openModal("Блокнот"), act = {};
    function draw() {
      box.innerHTML = "";
      box.appendChild(el("p", "muted", "Страница открывается, когда каждое её слово встретилось в удачной продаже. Подберите к словам картинки — игра скажет, сколько верно, но не какие."));
      PAGES.forEach(function (P, i) {
        var solved = !!S.solved[i], ready = pageReady(i), c = el("div", "page" + (solved || ready ? "" : " lock"));
        c.appendChild(el("h3", null, (solved ? "✓ " : ready ? "✏️ " : "🔒 ") + "Страница " + (i + 1) + ". " + P.t));
        if (!solved && !ready) { c.appendChild(el("p", "muted", "Слова: " + P.w.map(function (w) { return S.seen[w] ? "<b lang='en'>" + esc(w) + "</b>" : "???"; }).join(", "))); box.appendChild(c); return; }
        var picks = S.picks[i] = S.picks[i] || {}, a = act[i] || P.w.filter(function (w) { return !picks[w]; })[0] || P.w[0];
        var g = el("div", "slots");
        P.w.forEach(function (w) {
          var s = el("button", "gs" + (!solved && a === w ? " act" : "")); s.type = "button";
          s.innerHTML = "<b lang='en'>" + esc(w) + "</b><span>" + (solved ? picOf(w) : picks[w] || "?") + "</span>" + (solved ? "<small>" + esc(ruOf(w)) + "</small>" : "");
          s.addEventListener("click", function () { speak(w); if (!solved) { act[i] = w; draw(); } }); g.appendChild(s);
        });
        c.appendChild(g);
        if (!solved) {
          var pics = P.w.map(picOf), other = PAGES[(i + 1) % PAGES.length].w.map(picOf).filter(function (p) { return pics.indexOf(p) < 0; }).slice(0, 2);
          var ord = S["ord" + i] || (S["ord" + i] = shuffle(pics.concat(other)));
          var pal = el("div", "pal");
          ord.forEach(function (pc) { var b = el("button", null, pc); b.type = "button"; b.addEventListener("click", function () { Object.keys(picks).forEach(function (k) { if (picks[k] === pc) picks[k] = ""; }); picks[a] = pc; sfx("pop"); act[i] = P.w.filter(function (w) { return !picks[w]; })[0] || a; save(); draw(); }); pal.appendChild(b); });
          c.appendChild(pal);
          var fb = el("p", "fb");
          var ck = bt("Проверить страницу", "primary", function () {
            var ok = P.w.filter(function (w) { return picks[w] === picOf(w); }).length;
            if (ok === P.w.length) {
              var t0 = tier(); S.solved[i] = true; S.coins += 10; P.w.forEach(courseWord); courseXp(10); sfx("page"); save();
              toast("Страница разгадана! +10 🪙" + (tier() > t0 ? " На рынке новые товары, в деревне новые покупатели!" : "")); updateBookDot(); renderHud(); draw(); return;
            }
            S.tries[i] = (S.tries[i] || 0) + 1; save(); sfx("bad");
            fb.className = "fb bad"; fb.textContent = "Верно " + ok + " из " + P.w.length + ". Вспомните, что просили покупатели и что их порадовало.";
          });
          ck.disabled = !P.w.every(function (w) { return picks[w]; }); c.appendChild(ck); c.appendChild(fb);
        }
        box.appendChild(c);
      });
    }
    draw();
  }

  // ---- сон ----
  function openSleep() {
    var box = openModal("Дом");
    var left = dayCustomers() - S.spawned + (customer && customer.state === "wait" ? 1 : 0);
    box.appendChild(el("p", null, "День " + S.day + ", " + clock(S.time) + ". Заработано сегодня: <b>" + S.dayCoins + " 🪙</b>."));
    box.appendChild(el("p", null, "Встреченные слова: " + (S.dayWords.length ? "<b lang='en'>" + S.dayWords.map(esc).join(", ") + "</b>" : "пока нет") + "."));
    if (left > 0 && S.time < 1140) box.appendChild(el("p", "muted", "Сегодня ещё придут покупатели: " + left + ". Если лечь спать сейчас, они уйдут."));
    if (rentDue() === 1) box.appendChild(el("p", "muted", "Завтра утром аренда: " + rentSum() + " 🪙."));
    box.appendChild(bt("🌙 Лечь спать", "primary wide", function () { closeModal(); sleep(false); }));
  }
  var sleeping = false;
  function passOut() { sleep(true); }
  function sleep(late) {
    if (sleeping) return; sleeping = true;
    var fade = $("fade"); fade.classList.add("on");
    setTimeout(function () {
      var rentNow = rentDue() === 1, rent = rentSum(), msg = late ? "Вы так устали, что уснули прямо на улице. " : "";
      Object.keys(S.plots).forEach(function (k) { var p = S.plots[k]; if (p.w) { p.g++; p.w = false; } });
      S.day++; S.time = 360; S.served = 0; S.spawned = 0; S.dayCoins = 0; S.dayWords = []; customer = null;
      if (rentNow) { var pay = Math.min(S.coins, rent + S.debt); S.coins -= pay; S.debt = rent + S.debt - pay; msg += S.debt ? "Аренда: заплачено " + pay + " 🪙, долг " + S.debt + " 🪙." : "Аренда оплачена: " + pay + " 🪙."; }
      else if (S.debt && S.coins) { var p2 = Math.min(S.coins, S.debt); S.coins -= p2; S.debt -= p2; }
      hero.x = 21.5; hero.y = 8.9; hero.dir = 0; pet.x = 20.5; pet.y = 9;
      save(); renderHud(); renderHotbar();
      sleeping = false; fade.classList.remove("on"); toast("☀️ День " + S.day + ". " + msg);
    }, 700);
  }

  // ---- меню и вступление ----
  function openMenu() {
    var box = openModal("Меню");
    box.appendChild(el("p", null, "<b>Управление.</b> " + (TOUCH ? "Джойстик слева — ходить, жёлтая кнопка ✋ — действие." : "<kbd>WASD</kbd>/<kbd>стрелки</kbd> — ходить, <kbd>E</kbd>/<kbd>пробел</kbd> — действие, <kbd>B</kbd> — блокнот, <kbd>1–9</kbd> — выбор в панели.")));
    box.appendChild(el("p", null, "<b>Цель.</b> Продавайте то, что просят покупатели, выращивайте урожай, платите аренду раз в неделю и разгадайте все 7 страниц блокнота. Разгаданные слова попадают в карточки курса."));
    var r = el("div", "row");
    r.appendChild(bt(S.sound ? "🔊 Звук: вкл" : "🔈 Звук: выкл", "", function () { S.sound = !S.sound; save(); closeModal(); openMenu(); }));
    if (document.documentElement.requestFullscreen) r.appendChild(bt("⛶ На весь экран", "", function () { try { document.documentElement.requestFullscreen(); } catch (e) {} closeModal(); }));
    var a = el("a", "pbtn", "← В курс английского"); a.href = "../../english/index.html#home"; r.appendChild(a);
    box.appendChild(r);
    var again = 0, rb = bt("Начать игру заново", "small", function () { if (!again) { again = 1; rb.textContent = "Точно? Нажмите ещё раз"; return; } S = fresh(); S.intro = true; save(); location.reload(); });
    box.appendChild(rb);
  }
  function intro() {
    var box = openModal("🫖 Лавка Чайника", function () { S.intro = true; save(); });
    box.appendChild(el("p", null, "Вы приехали в английскую деревушку и получили в наследство маленькую лавку, огород и дом. Только вот беда: <b>местные говорят лишь по-английски</b>, а вы пока не знаете ни слова. С вами ваш верный чёрный чайник."));
    box.appendChild(el("p", null, "🏪 <b>Лавка</b> (розовый навес SHOP): встаньте за прилавок, когда подойдёт покупатель, — и попробуйте понять, что он хочет. Ошибётесь — он переспросит, а потом покажет руками.<br>🧺 <b>Рынок</b> (зелёный навес MARKET): Mr Brown продаёт товары и семена.<br>🌱 <b>Огород</b> за забором: сажайте, поливайте, собирайте.<br>📒 <b>Блокнот</b>: разгадывайте слова, которые слышали.<br>🏠 <b>Дом</b> (HOME): ночью ложитесь спать. Раз в неделю — аренда."));
    box.appendChild(el("p", "muted", TOUCH ? "Ходите джойстиком слева, действие — жёлтая кнопка ✋." : "Ходите WASD или стрелками, действие — E или пробел."));
    box.appendChild(bt("Начать", "primary wide", closeModal));
  }

  // ================= ИНТЕРФЕЙС =================
  var toastT = null;
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 3400); }
  function renderHud() {
    $("hudL").innerHTML = "<span>День " + S.day + "</span><span>🕐 " + clock(S.time) + "</span><span>🪙 " + S.coins + "</span><span>⭐ " + S.rep + "</span><span>🏠 " + rentSum() + "🪙 через " + rentDue() + "д" + (S.debt ? " · долг " + S.debt : "") + "</span>";
  }
  function hotItems() {
    var a = [];
    Object.keys(ITEMS).forEach(function (k) { if (S.seeds[k] > 0) a.push({ k: k, seed: true, n: S.seeds[k] }); });
    Object.keys(ITEMS).forEach(function (k) { if (S.inv[k] > 0) a.push({ k: k, n: S.inv[k] }); });
    return a;
  }
  function renderHotbar() {
    var hb = $("hotbar"), a = hotItems(); hb.innerHTML = "";
    if (S.sel >= a.length) S.sel = 0;
    if (!a.length) { var e = el("div", "slot empty", "пусто"); hb.appendChild(e); return; }
    a.forEach(function (it, i) {
      var b = el("button", "slot" + (i === S.sel ? " sel" : ""), (it.seed ? "<i>🌱</i>" : "") + ITEMS[it.k].pic + "<b>" + it.n + "</b>"); b.type = "button";
      b.setAttribute("aria-label", (it.seed ? "Семена " : "") + (solvedWord(it.k) ? it.k : "") + " ×" + it.n);
      b.addEventListener("click", function () { S.sel = i; renderHotbar(); if (solvedWord(it.k)) toast((it.seed ? it.k + " seeds" : it.k) + " — " + ITEMS[it.k].ru); });
      hb.appendChild(b);
    });
  }

  // ================= ОТРИСОВКА =================
  var cv = $("cv"), g = cv.getContext("2d"), scale = 3, camX = 0, camY = 0, vw = 0, vh = 0;
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = window.innerWidth, h = window.innerHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    scale = Math.max(2, Math.round(Math.min(cv.width / (T * 18), cv.height / (T * 10.5))));
    vw = cv.width / scale; vh = cv.height / scale; g.imageSmoothingEnabled = false;
    var portraitPhone = TOUCH && h > w && w < 700; $("rotate").hidden = !portraitPhone || window.__rotOk;
  }
  window.addEventListener("resize", resize);
  function drawChar(f, n) {
    var s = sprite(f, n.dir, n.fr), x = Math.round(n.x * T - 8 - camX), y = Math.round(n.y * T - 19 - camY);
    g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(x + 4, y + 18, 8, 2); g.fillRect(x + 3, y + 19, 10, 1);
    g.drawImage(s, x, y);
    return { x: x + 8, y: y };
  }
  function render(now) {
    g.setTransform(scale, 0, 0, scale, 0, 0); g.imageSmoothingEnabled = false;
    camX = Math.round(Math.max(0, Math.min(W * T - vw, hero.x * T - vw / 2))); camY = Math.round(Math.max(0, Math.min(H * T - vh, hero.y * T - vh / 2)));
    if (W * T < vw) camX = Math.round((W * T - vw) / 2); if (H * T < vh) camY = Math.round((H * T - vh) / 2);
    g.fillStyle = "#3a7a35"; g.fillRect(0, 0, vw, vh);
    g.drawImage(GROUND[Math.floor(now / 700) % 2], -camX, -camY);
    // грядки
    Object.keys(soil).forEach(function (k) {
      var p = S.plots[k], xy = k.split(","), x = xy[0] * T - camX, y = xy[1] * T - camY;
      g.fillStyle = p && p.w ? "#5c3a1f" : "#8a5a33"; g.fillRect(x, y, T, T);
      g.fillStyle = p && p.w ? "#4a2e17" : "#704826"; g.fillRect(x, y + 4, T, 1); g.fillRect(x, y + 10, T, 1); g.fillStyle = "#3b2414"; g.fillRect(x, y + T - 1, T, 1);
      if (p) { var I = ITEMS[p.c], ripe = p.g >= I.crop[0]; g.drawImage(emoji(ripe ? I.pic : p.g === 0 ? "🌱" : "🌿", ripe ? 14 : 12), x + (ripe ? 1 : 2), y + (ripe ? 0 : 2)); }
    });
    // объекты по глубине
    var list = [];
    OBJ.forEach(function (o) {
      if (o.t === "tree") list.push({ b: o.y + 2, d: function () { g.drawImage(TREES[o.k], o.x * T - camX, o.y * T - 8 - camY); } });
      else if (o.t === "bush") list.push({ b: o.y + 1, d: function () { g.drawImage(BUSH, o.x * T - camX, o.y * T + 2 - camY); } });
      else if (o.t === "img") list.push({ b: o.base, d: function () { g.drawImage(o.img, Math.round(o.x * T - camX), Math.round(o.y * T - camY)); } });
      else if (o.t === "seller") list.push({ b: o.base, d: function () { drawChar(SELLER, { x: o.x, y: o.y, dir: 0, fr: 0 }); } });
      else if (o.t === "fence") list.push({ b: 17.5, d: function () { g.drawImage(FENCE, -camX, -camY, W * T, H * T); } });
    });
    var heads = [];
    npcs.forEach(function (n) { list.push({ b: n.y, d: function () { var h = drawChar(n.f, n); if (talk && talk.n === n) heads.push({ h: h, t: talk.text }); } }); });
    if (customer) list.push({ b: customer.y, d: function () { var h = drawChar(customer.f, customer); if (customer.state === "wait") { var bob = Math.round(Math.sin(now / 200) * 1.5); g.fillStyle = "#fff8e7"; g.fillRect(h.x - 4, h.y - 12 + bob, 8, 9); g.fillStyle = "#1d1b33"; g.fillRect(h.x - 4, h.y - 12 + bob, 8, 1); g.fillRect(h.x - 4, h.y - 4 + bob, 8, 1); g.fillRect(h.x - 4, h.y - 12 + bob, 1, 9); g.fillRect(h.x + 3, h.y - 12 + bob, 1, 9); g.fillStyle = "#e5484d"; g.fillRect(h.x - 1, h.y - 10 + bob, 2, 3); g.fillRect(h.x - 1, h.y - 6 + bob, 2, 1); } else if (customer.state === "out") { g.drawImage(emoji(customer.happy ? "💖" : "💢", 10), h.x - 5, h.y - 12); } } });
    list.push({ b: pet.y, d: function () { var px = Math.round(pet.x * T - 7 - camX), py = Math.round(pet.y * T - 11 - camY) + (pet.fr ? -1 : 0); g.fillStyle = "rgba(0,0,0,.2)"; g.fillRect(px + 3, py + 11, 8, 2); g.drawImage(POT[pet.fr], px, py); } });
    list.push({ b: hero.y, d: function () { drawChar(HERO, hero); } });
    list.sort(function (a, b) { return a.b - b.b; }).forEach(function (o) { o.d(); });
    // подсветка цели
    var it = interaction(), f = front();
    if (it && it.fn) { var fxp = f.x * T - camX, fyp = f.y * T - camY, pulse = 0.5 + Math.sin(now / 180) * 0.25; g.strokeStyle = "rgba(255,209,102," + pulse + ")"; g.lineWidth = 1; g.strokeRect(fxp + 0.5, fyp + 0.5, T - 1, T - 1); }
    // вечер и ночь
    var dark = S.time < 1080 ? 0 : Math.min(0.5, (S.time - 1080) / 240 * 0.5);
    if (dark > 0) { g.fillStyle = "rgba(20,18,60," + dark + ")"; g.fillRect(0, 0, vw, vh); }
    // DOM-подсказки
    var pr = $("prompt");
    if (it && !modalOpen()) { pr.hidden = false; pr.textContent = (it.fn ? (TOUCH ? "✋ " : "E · ") : "") + it.label; } else pr.hidden = true;
    $("bAct").classList.toggle("on", !!(it && it.fn));
    var bub = $("bubble");
    if (heads.length && !modalOpen()) { var hh = heads[0], k = cv.clientWidth / vw; bub.hidden = false; bub.textContent = hh.t; bub.style.left = (hh.h.x * k) + "px"; bub.style.top = (hh.h.y * k - 6) + "px"; } else bub.hidden = true;
  }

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
    if (modalOpen()) { if (e.key === "Escape") closeModal(); return; }
    keys[e.code] = true;
    if (e.code === "KeyE" || e.code === "Space" || e.code === "Enter") { e.preventDefault(); act(); }
    if (e.code === "KeyB") openBook();
    if (/^Digit[1-9]$/.test(e.code)) { S.sel = +e.code.slice(5) - 1; renderHotbar(); }
    if (/^Arrow/.test(e.code)) e.preventDefault();
  });
  window.addEventListener("keyup", function (e) { keys[e.code] = false; });
  window.addEventListener("blur", function () { keys = {}; joy.x = joy.y = 0; S.px = hero.x; S.py = hero.y; save(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) { S.px = hero.x; S.py = hero.y; save(); } });
  $("bBook").addEventListener("click", openBook);
  $("bMenu").addEventListener("click", openMenu);
  $("bRotOk").addEventListener("click", function () { window.__rotOk = true; $("rotate").hidden = true; });
  // сенсорный джойстик
  var stick = $("stick"), knob = $("knob"), tid = null;
  function resetKnob() { knob.style.transform = ""; tid = null; }
  function stickMove(t) { var r = stick.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = t.clientX - cx, dy = t.clientY - cy, m = r.width / 2, d = Math.sqrt(dx * dx + dy * dy); if (d > m) { dx = dx / d * m; dy = dy / d * m; } knob.style.transform = "translate(" + dx + "px," + dy + "px)"; joy.x = dx / m; joy.y = dy / m; }
  stick.addEventListener("touchstart", function (e) { e.preventDefault(); var t = e.changedTouches[0]; tid = t.identifier; stickMove(t); }, { passive: false });
  stick.addEventListener("touchmove", function (e) { e.preventDefault(); for (var i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === tid) stickMove(e.changedTouches[i]); }, { passive: false });
  function stickEnd(e) { for (var i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === tid) { joy.x = joy.y = 0; resetKnob(); } }
  stick.addEventListener("touchend", stickEnd); stick.addEventListener("touchcancel", stickEnd);
  $("bAct").addEventListener("touchstart", function (e) { e.preventDefault(); act(); }, { passive: false });
  $("bAct").addEventListener("click", act);
  if (TOUCH) $("touch").hidden = false;
  // разблокировать звук и речь на iOS первым касанием
  document.addEventListener("touchend", function once() { try { if (synth) { var u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } beep(1, 0.01, "sine", 0.0001); } catch (e) {} document.removeEventListener("touchend", once); });

  // старт
  if (!canStand(hero.x, hero.y)) { hero.x = 21.5; hero.y = 9.6; }
  resize(); renderHud(); renderHotbar(); updateBookDot();
  if (!S.intro) intro();
  requestAnimationFrame(loop);
  window.__lavka = { S: function () { return S; }, hero: hero, customer: function () { return customer; }, act: act, interaction: interaction, setTime: function (t) { S.time = t; } };
})();
