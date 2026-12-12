/* «Языки для чайников» — общие компоненты платформы.
   Здесь: реестр языков, пиксельные чайники с флагами, анимация-портал,
   общий профиль и чтение прогресса курсов.
   Чтобы добавить язык: допишите объект в LANGS (и флаг в FLAGS), а курс положите в папку path. */
(function () {
  "use strict";

  // ---------- Озвучка в Safari (iPhone, iPad, Mac) и Яндекс Браузере ----------
  // 1) iOS не даёт говорить, пока пользователь ни разу не нажал на страницу: «будим» синтезатор беззвучной фразой при первом касании.
  // 2) В Safari speak() сразу после cancel() иногда теряется: такой вызов откладываем на 120 мс.
  // 3) После сворачивания вкладки синтезатор в Safari остаётся на паузе: снимаем её перед каждой фразой.
  (function () {
    var sy = window.speechSynthesis;
    if (!sy || typeof SpeechSynthesisUtterance === "undefined" || sy.__ldc) return;
    sy.__ldc = true;
    var nSpeak = sy.speak.bind(sy), nCancel = sy.cancel.bind(sy), lastCancel = 0, queue = [], timer = null, lastTap = 0, unlockAt = 0;
    ["touchend", "click", "keydown"].forEach(function (t) { document.addEventListener(t, function () { lastTap = Date.now(); }, true); });
    function flush() { timer = null; var q = queue; queue = []; q.forEach(function (u) { try { nSpeak(u); } catch (e) {} }); }
    sy.cancel = function () {
      // сразу после «будильника» не сбрасываем: беззвучная фраза короткая, а cancel() в этот момент съедает следующую реплику на iPhone
      if (Date.now() - unlockAt < 700) { queue = []; if (timer) { clearTimeout(timer); timer = null; } return; }
      cancels++;
      var busy = false; try { busy = sy.speaking || sy.pending; } catch (e) {} if (busy) lastCancel = Date.now(); queue = []; if (timer) { clearTimeout(timer); timer = null; } try { nCancel(); } catch (e) {} };
    // 4) iPhone/iPad (особенно iOS 18 и 26): getVoices() отдаёт голоса, которые не скачаны или «игрушечные» (Eloquence: Grandma, Rocko…).
    //    Выбранный вручную такой голос молчит. На iOS голос не задаём — система берёт скачанный голос для u.lang;
    //    на остальных устройствах убираем только «игрушечные» голоса.
    // 5) Если фраза так и не началась (iOS иногда молча её теряет), повторяем её один раз без выбора голоса.
    var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var NOVELTY = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
    var cancels = 0;
    function prep(u) {
      try { if (u.voice && (IOS || NOVELTY.test(u.voice.name || ""))) u.voice = null; } catch (e) {}
      if (u.__ldcWatch || u.volume === 0) return;
      u.__ldcWatch = true;
      var started = false, c0 = cancels;
      try { u.addEventListener("start", function () { started = true; }); } catch (e) {}
      setTimeout(function () {
        var busy = false; try { busy = sy.speaking || sy.pending; } catch (e) {}
        if (started || busy || cancels !== c0 || document.hidden) return;
        try {
          var r = new SpeechSynthesisUtterance(u.text);
          r.lang = u.lang; r.rate = u.rate; r.pitch = u.pitch; r.volume = u.volume; r.onend = u.onend; r.onerror = u.onerror; r.__ldcWatch = true;
          nSpeak(r);
        } catch (e) {}
      }, 1600);
    }
    sy.speak = function (u) {
      prep(u);
      try { if (sy.paused) sy.resume(); } catch (e) {}
      // сразу после нажатия говорим без задержки: iOS разрешает речь только внутри касания
      if (Date.now() - lastTap < 1000) { if (timer) { clearTimeout(timer); flush(); } nSpeak(u); return; }
      var wait = 120 - (Date.now() - lastCancel);
      if (wait > 0 || timer) { queue.push(u); if (!timer) timer = setTimeout(flush, Math.max(wait, 0)); } else nSpeak(u);
    };
    var unlocked = false;
    function unlock() {
      if (unlocked) return; unlocked = true;
      try { var u = new SpeechSynthesisUtterance(" "); u.volume = 0; u.rate = 2; nSpeak(u); unlockAt = Date.now(); } catch (e) {}
      try { sy.getVoices(); } catch (e) {}
      document.removeEventListener("touchend", unlock, true); document.removeEventListener("click", unlock, true);
    }
    document.addEventListener("touchend", unlock, true); document.addEventListener("click", unlock, true);
    document.addEventListener("visibilitychange", function () { if (document.hidden) { try { nCancel(); } catch (e) {} } });
  })();

  // ---------- Реестр языков ----------
  // status: "open" — курс есть; "soon" — карточка «скоро».
  var LANGS = [
    { id: "kz", name: "Казахский", course: "Казахский для чайников", path: "kazakh/index.html", status: "open",
      hello: "Сәлем!", lvl: "С нуля до A2 · 60 дней", note: "алфавит и звуки, словарь, сленг, ситуации",
      progress: { key: "kz_v3_progress", field: "done", total: 60 }, theme: "#6fc6f2" },
    { id: "en", name: "Английский", course: "Английский для чайников", path: "english/index.html", status: "open",
      hello: "Hello!", lvl: "С нуля до B1 · 50 уровней + курс C1", note: "IPA, британский и американский, сленг, IELTS",
      progress: { key: "en_v1_progress", field: "done", total: 50 }, theme: "#1b1f4b" },
    { id: "de", name: "Немецкий", course: "Немецкий для чайников", path: "german/index.html", status: "open",
      hello: "Hallo!", lvl: "С нуля до B1 · готово 10 из 30 уровней", note: "по DaF kompakt: Германия и Австрия, артикли, du и Sie, Goethe",
      progress: { key: "de_v1_progress", field: "done", total: 30 }, theme: "#dd0000" },
    { id: "es", name: "Испанский", course: "Испанский для чайников", path: "spanish/index.html", status: "open",
      hello: "¡Hola!", lvl: "С нуля · готово 10 из 30 уровней", note: "Испания и Латинская Америка, tú и usted, сленг, DELE",
      progress: { key: "es_v1_progress", field: "done", total: 30 }, theme: "#aa151b" },
    { id: "ja", name: "Японский", course: "Японский для чайников", path: "", status: "soon", hello: "こんにちは", theme: "#bc002d" },
    { id: "more", name: "Новый язык", course: "", path: "", status: "soon", hello: "…", theme: "#a77bff" }
  ];

  // ---------- Флаги (функция цвета для пикселя x,y в поле w×h) ----------
  var FLAGS = {
    kz: function (x, y, w, h) {
      var cx = w / 2 + 0.5, cy = h / 2 - 0.5, dx = x - cx, dy = y - cy;
      if (x === 1 && y % 2 === 0) return "#fec50c";
      if (dx * dx + dy * dy <= 3.2) return "#fec50c";
      return "#00afca";
    },
    en: function (x, y, w, h) {
      var mx = Math.floor(w / 2), my = Math.floor(h / 2);
      if (y === my || x === mx - 1 || x === mx) return "#c8102e";
      if (y === my - 1 || y === my + 1 || x === mx - 2 || x === mx + 1) return "#ffffff";
      var d1 = Math.abs(y - x * (h - 1) / (w - 1)), d2 = Math.abs(y - (w - 1 - x) * (h - 1) / (w - 1));
      if (d1 < 0.5 || d2 < 0.5) return "#c8102e";
      if (d1 < 1.1 || d2 < 1.1) return "#ffffff";
      return "#012169";
    },
    de: function (x, y, w, h) { var b = Math.floor(y * 3 / h); return ["#111111", "#dd0000", "#ffce00"][b]; },
    fr: function (x, y, w, h) { var b = Math.floor(x * 3 / w); return ["#0055a4", "#ffffff", "#ef4135"][b]; },
    es: function (x, y, w, h) { var q = y / h; return q < 0.25 || q >= 0.75 ? "#aa151b" : (x === 2 && y === Math.floor(h / 2) ? "#aa151b" : "#f1bf00"); },
    us: function (x, y, w, h) {
      if (x < Math.ceil(w * 0.45) && y < Math.ceil(h * 0.55)) return (x + y) % 2 === 0 && x > 0 && y > 0 ? "#ffffff" : "#3c3b6e";
      return Math.floor(y * 7 / h) % 2 === 0 ? "#b22234" : "#ffffff";
    },
    at: function (x, y, w, h) { var q = y / h; return q < 1 / 3 || q >= 2 / 3 ? "#c8102e" : "#ffffff"; },
    la: function (x, y, w, h) { var q = y / h; return q < 0.5 ? "#fcd116" : q < 0.75 ? "#0038a8" : "#ce1126"; },
    more: function (x, y, w, h) { return ["#ff6fa5", "#ffd23f", "#7ee07b", "#59b8ff", "#a77bff"][Math.floor(y * 5 / h)]; },
    ja: function (x, y, w, h) { var dx = x - (w - 1) / 2, dy = y - (h - 1) / 2; return dx * dx + dy * dy <= 5 ? "#bc002d" : "#ffffff"; }
  };

  // ---------- Пиксельный чайник 24×18 ----------
  // Корпус — эллипс; внутри него флаг; глаза и ротик поверх.
  var TW = 24, TH = 18;
  function teapotGrid(langId) {
    var g = [], x, y, flag = FLAGS[langId] || FLAGS.kz;
    for (y = 0; y < TH; y++) { g.push([]); for (x = 0; x < TW; x++) g[y].push(null); }
    var bx0 = 5, bx1 = 18, by0 = 5, by1 = 15; // корпус
    var cx = (bx0 + bx1) / 2, cy = (by0 + by1) / 2, rx = (bx1 - bx0) / 2 + 0.5, ry = (by1 - by0) / 2 + 0.5;
    var inBody = function (x, y) { var a = (x - cx) / rx, b = (y - cy) / ry; return a * a + b * b <= 1; };
    for (y = by0; y <= by1; y++) for (x = bx0; x <= bx1; x++) if (inBody(x, y)) g[y][x] = "o";
    // контур: пиксели корпуса у края
    var fx0 = 99, fx1 = -1, fy0 = 99, fy1 = -1;
    for (y = by0; y <= by1; y++) for (x = bx0; x <= bx1; x++) {
      if (!g[y][x]) continue;
      var edge = !inBody(x - 1, y) || !inBody(x + 1, y) || !inBody(x, y - 1) || !inBody(x, y + 1);
      if (!edge) { g[y][x] = "f"; fx0 = Math.min(fx0, x); fx1 = Math.max(fx1, x); fy0 = Math.min(fy0, y); fy1 = Math.max(fy1, y); }
    }
    var fw = fx1 - fx0 + 1, fh = fy1 - fy0 + 1;
    for (y = fy0; y <= fy1; y++) for (x = fx0; x <= fx1; x++) if (g[y][x] === "f") g[y][x] = flag(x - fx0, y - fy0, fw, fh);
    for (y = 0; y < TH; y++) for (x = 0; x < TW; x++) if (g[y][x] === "o") g[y][x] = "#111111";
    // крышка и шишечка
    for (x = 10; x <= 13; x++) g[1][x] = "#111111";
    for (x = 8; x <= 15; x++) { g[2][x] = "#111111"; g[3][x] = "#111111"; }
    g[0][11] = g[0][12] = "#111111";
    for (x = 9; x <= 14; x++) g[3][x] = x === 9 || x === 14 ? "#111111" : "#f0479a";
    // ручка слева
    [[4, 7], [3, 7], [2, 7], [2, 8], [1, 8], [1, 9], [1, 10], [1, 11], [2, 11], [2, 12], [3, 12], [4, 12], [3, 8], [2, 9], [2, 10], [3, 11]].forEach(function (p) { if (!g[p[1]][p[0]]) g[p[1]][p[0]] = "#111111"; });
    [[2, 9], [2, 10]].forEach(function (p) { g[p[1]][p[0]] = null; });
    // носик справа
    [[19, 10], [19, 11], [20, 9], [20, 10], [21, 8], [21, 9], [22, 6], [22, 7], [22, 8], [23, 6]].forEach(function (p) { g[p[1]][p[0]] = "#111111"; });
    // лицо
    var ey = Math.round(cy) - 1;
    [[9, ey], [14, ey]].forEach(function (p) { g[p[1]][p[0]] = "#ffffff"; g[p[1] + 1][p[0]] = "#111111"; });
    g[ey + 3][11] = g[ey + 3][12] = "#f0479a";
    // донышко
    for (x = 8; x <= 15; x++) g[16][x] = "#111111";
    for (x = 9; x <= 14; x++) g[17][x] = "rgba(0,0,0,.25)";
    return g;
  }
  function teapotSVG(langId, label) {
    var g = teapotGrid(langId), parts = [];
    for (var y = 0; y < TH; y++) {
      var x = 0;
      while (x < TW) {
        var c = g[y][x];
        if (!c) { x++; continue; }
        var s = x; while (x < TW && g[y][x] === c) x++;
        parts.push('<rect x="' + s + '" y="' + y + '" width="' + (x - s) + '" height="1" fill="' + c + '"/>');
      }
    }
    return '<svg class="tp-svg" viewBox="0 0 ' + TW + " " + TH + '" shape-rendering="crispEdges" role="img" aria-label="' + (label || "Пиксельный чайник") + '">' + parts.join("") + "</svg>";
  }

  // ---------- Хранилище ----------
  function load(key, fb) { try { var r = localStorage.getItem(key); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }

  // Общий профиль платформы. Имя из казахского курса подхватывается, если общего ещё нет.
  var PROFILE_KEY = "ldc_profile";
  function profile() {
    var p = load(PROFILE_KEY, null);
    if (!p) { var kz = load("kz_v3_profile", null); p = { name: (kz && kz.name) || "" }; }
    return p;
  }
  function setProfile(p) { save(PROFILE_KEY, p); }

  function progressOf(lang) {
    if (!lang.progress) return null;
    var v = load(lang.progress.key, null), done = v && typeof v[lang.progress.field] === "number" ? v[lang.progress.field] : 0;
    return { done: Math.max(0, Math.min(done, lang.progress.total)), total: lang.progress.total };
  }

  // ---------- Портал ----------
  // ---------- Настройки анимаций и звука (общие для всего сайта) ----------
  var FX_KEY = "ldc_fx";
  function fxGet() { var f = load(FX_KEY, null) || {}; return { anim: f.anim !== false, sound: f.sound !== false, rate: typeof f.rate === "number" ? f.rate : 1 }; }
  function fxApply() { var f = fxGet(); document.documentElement.classList.toggle("ldc-noanim", !f.anim); }
  function fxSet(k, v) { var f = fxGet(); f[k] = v; save(FX_KEY, f); fxApply(); }
  fxApply();
  // Плашка «скорость аудио»: появляется, как только на странице что-то озвучивается, — в любом задании с аудио
  var RATES = [[0.5, "0.5×"], [0.75, "0.75×"], [1, "1×"], [1.25, "1.25×"], [1.5, "1.5×"]], lastMedia = null, pillOff = false;
  function ratePill() {
    if (pillOff || !document.body) return;
    var p = document.getElementById("ldc-rate");
    if (!p) {
      p = document.createElement("div"); p.id = "ldc-rate"; p.className = "ldc-rate"; p.setAttribute("role", "group"); p.setAttribute("aria-label", "Скорость аудио");
      p.appendChild(Object.assign(document.createElement("span"), { textContent: "🔊 Скорость" }));
      RATES.forEach(function (x) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = x[1]; b.dataset.r = x[0];
        b.addEventListener("click", function () {
          fxSet("rate", x[0]); syncPill();
          if (lastMedia && !lastMedia.paused) try { lastMedia.playbackRate = x[0]; } catch (e) {}
        });
        p.appendChild(b);
      });
      var x = document.createElement("button"); x.type = "button"; x.className = "ldc-rate-x"; x.textContent = "✕"; x.setAttribute("aria-label", "Скрыть");
      x.addEventListener("click", function () { pillOff = true; p.remove(); document.body.classList.remove("ldc-has-rate"); }); p.appendChild(x);
      document.body.appendChild(p); document.body.classList.add("ldc-has-rate");
    }
    syncPill();
  }
  function syncPill() {
    var p = document.getElementById("ldc-rate"); if (!p) return; var r = fxGet().rate;
    [].forEach.call(p.querySelectorAll("button[data-r]"), function (b) { var on = Math.abs(+b.dataset.r - r) < 0.01; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
  }
  // Звук: выключенный звук глушит озвучку браузера и записи; скорость умножается на выбранную
  (function () {
    try {
      var ss = window.speechSynthesis;
      if (ss && ss.speak && !ss.__ldc) { var sp = ss.speak.bind(ss); ss.speak = function (u) { var f = fxGet(); if (!f.sound) return; ratePill(); if (u && f.rate !== 1) u.rate = Math.max(0.5, Math.min(2, (u.rate || 1) * f.rate)); return sp(u); }; ss.__ldc = true; }
      var MP = window.HTMLMediaElement && HTMLMediaElement.prototype;
      if (MP && MP.play && !MP.__ldc) { var pl = MP.play; MP.play = function () { var f = fxGet(); lastMedia = this; if (f.sound) ratePill(); if (!f.sound) this.muted = true; else this.playbackRate = f.rate; return pl.apply(this, arguments); }; MP.__ldc = true; }
    } catch (e) {}
  })();
  var reduce = false;
  try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  function hexRgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  var PAL = ["#f0479a", "#ffe45c", "#3dbe4a", "#6f8cff", "#6fc6f2", "#ff8a3d", "#b46bff", "#ffffff"];
  var PALRGB = PAL.slice(0, 7).map(hexRgb);

  function portal(fromEl, url, opts) {
    opts = opts || {};
    var going = false;
    function go() {
      if (going) return; going = true;
      try { sessionStorage.setItem("ldc_arrive", JSON.stringify({ color: opts.color || "#111", t: Date.now() })); } catch (e) {}
      window.location.href = url;
    }
    if (reduce || !fxGet().anim) { fade(opts.color, go); return; }

    var svgEl = fromEl.querySelector(".tp-svg") || fromEl;
    var rect = svgEl.getBoundingClientRect();
    var W = window.innerWidth, H = window.innerHeight;
    var sx = rect.left + rect.width / 2, sy = rect.top + rect.height / 2; // откуда
    var tx = W / 2, ty = H / 2;                                           // куда — центр экрана

    fromEl.classList.add("tp-hit");
    var layer = document.createElement("div");
    layer.className = "portal-layer";
    layer.setAttribute("role", "presentation");
    var cv = document.createElement("canvas");
    cv.className = "portal-canvas";
    var PX = W < 600 ? 5 : 6;
    var cw = Math.ceil(W / PX), ch = Math.ceil(H / PX);
    cv.width = cw; cv.height = ch;
    layer.appendChild(cv);
    var clone = svgEl.cloneNode(true);
    clone.classList.add("portal-pot");
    clone.style.left = rect.left + "px"; clone.style.top = rect.top + "px";
    clone.style.width = rect.width + "px"; clone.style.height = rect.height + "px";
    layer.appendChild(clone);
    var skip = document.createElement("button");
    skip.type = "button"; skip.className = "portal-skip"; skip.textContent = "Пропустить ►";
    skip.addEventListener("click", function (e) { e.stopPropagation(); finish(); });
    layer.appendChild(skip);
    document.body.appendChild(layer);
    // чайник «вышел» из шкафа: на полке его больше нет
    setTimeout(function () { svgEl.style.visibility = "hidden"; }, 60);
    var onKey = function (e) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish(); };
    document.addEventListener("keydown", onKey);

    var ctx = cv.getContext("2d");
    var SINK = hexRgb(opts.color || "#111111"), WHITE = [255, 255, 255];
    var cx = tx / PX, cy = ty / PX, maxR = Math.hypot(cw / 2, ch / 2) + 4;
    var N = W < 600 ? 260 : 420, parts = [];
    for (var i = 0; i < N; i++) parts.push({ a: Math.random() * Math.PI * 2, r: 6 + Math.random() * maxR * 0.9, s: 0.5 + Math.random(), c: PAL[i % PAL.length], z: Math.random() < 0.2 ? 2 : 1 });

    // время фаз, мс
    var FLY = 700, GLOW = 950, OPEN0 = 900, OPEN1 = 2000, PULL0 = 1150, PULL1 = 2050, SINK0 = 1950, END = 2700;
    var T0 = performance.now(), raf = 0, done = false;
    function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    function outBack(t) { var c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
    function seg(ms, a, b) { return Math.max(0, Math.min(1, (ms - a) / (b - a))); }
    function frame(now) {
      var ms = now - T0;
      ctx.clearRect(0, 0, cw, ch);
      // 1. полёт из шкафа в центр (дуга вверх) с увеличением
      var f = seg(ms, 0, FLY), fe = outBack(f);
      var px = sx + (tx - sx) * fe, py = sy + (ty - sy) * fe - Math.sin(Math.PI * f) * Math.min(120, H * 0.15);
      var big = 1 + 0.8 * ease(f);
      // 2. свечение
      var glow = seg(ms, FLY - 150, GLOW);
      // 3. воронка раскрывается из центра
      var open = ease(seg(ms, OPEN0, OPEN1)), holeR = 2 + open * maxR;
      var sink = ease(seg(ms, SINK0, END));
      var img = ctx.createImageData(cw, ch), d = img.data, dim = Math.round(255 * (0.08 + 0.3 * f + 0.4 * open));
      var sinkR = 1 + sink * maxR * 1.05, spin = now / 140, hr2 = holeR * holeR, sr2 = sinkR * sinkR;
      for (var yy = 0; yy < ch; yy++) {
        var dy = yy - cy;
        for (var xx = 0; xx < cw; xx++) {
          var dx = xx - cx, r2 = dx * dx + dy * dy, o = (yy * cw + xx) * 4, col;
          if (sink > 0 && r2 <= sr2) col = SINK;
          else if (open > 0 && r2 <= hr2) {
            var rr = Math.sqrt(r2), band = Math.floor(Math.log(rr + 1) * 5.5 + Math.atan2(dy, dx) * 7 / (2 * Math.PI) - spin);
            col = PALRGB[((band % PALRGB.length) + PALRGB.length) % PALRGB.length];
            if (rr > holeR - 2) col = WHITE;
          } else { d[o] = 10; d[o + 1] = 8; d[o + 2] = 30; d[o + 3] = dim; continue; }
          d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      // искры вокруг центра
      if (glow > 0) {
        for (var j = 0; j < parts.length; j++) {
          var p = parts[j];
          p.a += 0.05 * p.s + open * 0.08;
          p.r -= (0.25 + open * 1.6) * p.s;
          if (p.r < 2) p.r = maxR * (0.6 + Math.random() * 0.4);
          ctx.globalAlpha = Math.min(1, glow * (1 - sink * 0.9));
          ctx.fillStyle = p.c;
          ctx.fillRect(Math.round(cx + Math.cos(p.a) * p.r), Math.round(cy + Math.sin(p.a) * p.r * 0.92), p.z, p.z);
        }
        ctx.globalAlpha = 1;
      }
      // 4. чайник крутится и втягивается в центр
      var pull = ease(seg(ms, PULL0, PULL1));
      var sc = big * (1 - pull * 0.97);
      clone.style.transform = "translate(" + Math.round(px - sx) + "px," + Math.round(py - sy) + "px) rotate(" + Math.round(pull * 540) + "deg) scale(" + sc.toFixed(3) + ")";
      clone.style.opacity = String(1 - Math.max(0, pull - 0.85) / 0.15);
      clone.style.filter = "drop-shadow(0 0 " + Math.round(3 + glow * 12) + "px #fff) drop-shadow(0 0 " + Math.round(glow * 20) + "px #ffe45c)";
      if (ms < END) raf = requestAnimationFrame(frame); else finish();
    }
    function finish() {
      if (done) return; done = true;
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      layer.classList.add("portal-full");
      layer.style.background = opts.color || "#111";
      go();
    }
    raf = requestAnimationFrame(frame);
  }

  function fade(color, cb) {
    var d = document.createElement("div");
    d.className = "portal-layer portal-fade";
    d.style.background = color || "#111";
    document.body.appendChild(d);
    setTimeout(cb, 260);
  }

  // Появление на странице курса: пиксельное «растворение» портала.
  function arrive() {
    var info = null;
    try { info = JSON.parse(sessionStorage.getItem("ldc_arrive") || "null"); sessionStorage.removeItem("ldc_arrive"); } catch (e) {}
    if (!info || Date.now() - info.t > 15000) return;
    var W = window.innerWidth, H = window.innerHeight, PX = W < 600 ? 5 : 6;
    var cv = document.createElement("canvas");
    cv.className = "portal-canvas portal-arrive";
    var cw = Math.ceil(W / PX), ch = Math.ceil(H / PX);
    cv.width = cw; cv.height = ch;
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d");
    if (reduce || !fxGet().anim) { setTimeout(function () { cv.remove(); }, 50); return; }
    // блоки исчезают от центра наружу
    var B = 4, cols = Math.ceil(cw / B), rows = Math.ceil(ch / B), cells = [];
    var cx = cols / 2, cy = rows / 2, md = Math.hypot(cx, cy);
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) cells.push({ x: x, y: y, d: Math.hypot(x - cx, y - cy) / md + Math.random() * 0.25 });
    var T0 = performance.now(), DUR = 700;
    function frame(now) {
      var t = (now - T0) / DUR;
      ctx.clearRect(0, 0, cw, ch);
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        if (c.d * 0.8 > t) { ctx.fillStyle = info.color; ctx.fillRect(c.x * B, c.y * B, B, B); }
        else if (c.d * 0.8 > t - 0.08) { ctx.fillStyle = PAL[i % PAL.length]; ctx.fillRect(c.x * B, c.y * B, B, B); }
      }
      if (t < 1.3) requestAnimationFrame(frame); else cv.remove();
    }
    requestAnimationFrame(frame);
  }

  // ---------- Пиксельный шкафчик с чайниками ----------
  // base — путь к корню сайта от текущей страницы ("" или "../").
  function renderShelf(box, base) {
    box.innerHTML = "";
    var grid = document.createElement("div");
    grid.className = "shelf-grid";
    LANGS.forEach(function (l) {
      var open = l.status === "open", slot = document.createElement("div");
      slot.className = "slot" + (open ? "" : " is-soon");
      var pot;
      if (open) {
        pot = document.createElement("a");
        pot.href = base + l.path;
        pot.setAttribute("aria-label", l.course + ": открыть курс");
        pot.addEventListener("click", function (e) {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
          e.preventDefault();
          if (document.querySelector(".portal-layer")) return;
          obPick(l.id);
          portal(pot, pot.href, { color: l.theme });
        });
      } else {
        pot = document.createElement("div");
        pot.setAttribute("aria-label", (l.course || l.name) + ": скоро");
      }
      pot.className = "shelf-pot";
      var p = open ? progressOf(l) : null;
      pot.innerHTML = teapotSVG(l.id, l.name) +
        '<span class="plate"><b>' + l.name + '</b><i lang="' + (l.id === "kz" ? "kk" : l.id === "more" ? "ru" : l.id) + '">' + l.hello + "</i>" +
        '<small>' + (open ? '<span class="plate-lvl">' + l.lvl + "</span>" + l.note : l.id === "more" ? '<span class="plate-lvl">Скоро</span>Новый вкус заваривается…' : '<span class="plate-lvl">Скоро</span>Пока заваривается…') + "</small>" +
        '<em>' + (open ? (p && p.done ? "Продолжить · " + p.done + "/" + p.total + " →" : "Начать приключение →") : "Скоро") + "</em></span>";
      slot.appendChild(pot);
      grid.appendChild(slot);
    });
    box.appendChild(grid);
  }

  // ---------- Похожие звуки и слова: сравнение и мини-тест ----------
  // [слово 1, значение, слово 2, значение, подсказка]
  var SIMILAR = {
    kz: { voice: "kk-KZ", sounds: [
      ["қол", "рука", "көл", "озеро", "Қ — глубокий звук у самого горла, к — почти русское «к». Вместе с согласной меняется и гласная: о — ө."],
      ["ұн", "мука", "үн", "голос", "Ұ — короткое твёрдое «у», ү — мягкое, как немецкое ü: губы вперёд, язык вперёд."],
      ["өт", "проходи; желчь", "от", "огонь", "Ө — мягкое «о», как немецкое ö. О — обычное русское «о»."],
      ["мең", "родинка", "мен", "я", "Ң — носовой звук, как в английском sing: язык не касается зубов."],
      ["әр", "каждый", "ар", "совесть, честь", "Ә — широкое мягкое «э», почти как в английском cat. А — обычное «а»."]],
    words: [
      ["ет", "мясо", "ит", "собака", "Одна буква — и совсем другое слово."],
      ["қыз", "девушка, дочь", "қыс", "зима", "З звонкое, с глухое: на конце слова их легко перепутать на слух."],
      ["кеше", "вчера", "кешке", "вечером", "Кешке — это кеш (вечер) + окончание -ке."],
      ["жол", "дорога", "жыл", "год", "О и ы: «Жаңа жыл» — Новый год, «Жолың болсын!» — счастливого пути."],
      ["көп", "много", "көк", "синий; зелень", "П и к на конце: көп адам — много людей, көк аспан — синее небо."],
      ["бас", "голова", "бес", "пять", "Твёрдое а и мягкое е меняют и смысл, и окончания: басым, бесеу."],
      ["тіл", "язык", "тіс", "зуб", "Тілім — мой язык, тісім ауырады — у меня болит зуб."]] },
    en: { voice: "en-GB", sounds: [
      ["ship", "корабль", "sheep", "овца", "/ɪ/ — короткий и расслабленный, /iː/ — долгий и напряжённый, губы в улыбке."],
      ["bad", "плохой", "bed", "кровать", "/æ/ — рот широко открыт, почти «э-а»; /e/ — обычное «э»."],
      ["full", "полный", "fool", "дурак", "/ʊ/ — короткий, /uː/ — долгий, губы вперёд."],
      ["think", "думать", "sink", "раковина; тонуть", "/θ/ — кончик языка между зубами; /s/ — обычное «с»."],
      ["west", "запад", "vest", "майка (UK), жилет (US)", "/w/ — губы трубочкой, зубы не касаются губы; /v/ — верхние зубы на нижней губе."]],
    words: [
      ["then", "потом", "than", "чем", "Bigger than me — больше, чем я. First…, then… — сначала…, потом…"],
      ["quite", "довольно, вполне", "quiet", "тихий", "Quiet — два слога: qui-et."],
      ["lose", "терять, проигрывать", "loose", "свободный, болтающийся", "Lose с одной o и звуком /z/, loose — с двумя o и звуком /s/."],
      ["its", "его, её (о предмете)", "it's", "это (= it is)", "Апостроф = пропущенная буква: it's = it is. Its — как his и her."],
      ["thirteen", "тринадцать", "thirty", "тридцать", "-teen — ударение на конце (thir-TEEN), -ty — в начале (THIR-ty)."],
      ["borrow", "брать взаймы", "lend", "давать взаймы", "Can I borrow your pen? — Можно взять твою ручку? Can you lend me…? — Одолжишь мне…?"],
      ["say", "сказать (что-то)", "tell", "сказать (кому-то), рассказать", "Say something, tell somebody: She told me… / She said that…"]] },
    es: { voice: "es-ES", sounds: [
      ["pero", "но", "perro", "собака", "Одно r между гласными — один удар языка, rr — раскатистое."],
      ["caro", "дорогой", "carro", "машина (Лат. Америка), тележка", "То же правило r / rr."],
      ["casa", "дом", "caza", "охота", "В Испании z звучит как английское th, в Латинской Америке — как «с», и слова звучат одинаково."],
      ["papa", "картофель (Лат. Америка); Папа Римский", "papá", "папа", "Ударение показывает знак ´: PA-pa — pa-PÁ."]],
    words: [
      ["cansado", "уставший", "casado", "женатый", "Одна буква n: Estoy cansado — я устал. Estoy casado — я женат."],
      ["hombre", "мужчина, человек", "hambre", "голод", "Tengo hambre — я голоден (дословно «имею голод»)."],
      ["si", "если", "sí", "да", "Знак ´ различает слова: Si quieres… — Если хочешь… Sí, claro — Да, конечно."],
      ["tu", "твой", "tú", "ты", "Tu casa — твой дом. Tú eres… — ты…"],
      ["el", "(артикль)", "él", "он", "El libro — книга. Él es mi amigo — он мой друг."],
      ["éxito", "успех", "salida", "выход", "Ложный друг: éxito похож на английское exit, но значит «успех»."]] },
    de: { voice: "de-DE", sounds: [
      ["schon", "уже", "schön", "красивый", "Ö — как «ё» без «й» в начале: губы трубочкой, язык как для «э»."],
      ["Kuchen", "пирог", "Küche", "кухня", "U и ü, а ещё ch: после u — «х» в горле, после ü — мягкое «хь»."],
      ["Stadt", "город", "Staat", "государство", "В Stadt короткое а, в Staat долгое."],
      ["Tier", "животное", "Tür", "дверь", "I — обычное «и», ü — «и» с губами трубочкой."],
      ["Rat", "совет", "Rad", "колесо", "Звучат одинаково: на конце слова d оглушается в «т». Различаем по смыслу и написанию."]],
    words: [
      ["wer", "кто", "wo", "где", "Ловушка: wer похоже на английское where, но значит «кто»."],
      ["zahlen", "платить", "zählen", "считать", "Zahlen, bitte! — Счёт, пожалуйста! Ich zähle bis zehn — я считаю до десяти."],
      ["lesen", "читать", "lösen", "решать (задачу)", "E и ö: ein Problem lösen — решить проблему."],
      ["bekommen", "получать", "werden", "становиться", "Ложный друг: bekommen похоже на английское become, но значит «получать»."],
      ["Gift", "яд", "Geschenk", "подарок", "Ложный друг: английское gift — подарок, немецкое Gift — яд."]] }
  };
  function simSay(t, lang) {
    try { var ss = window.speechSynthesis; if (!ss) return; ss.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = lang; u.rate = 0.8;
      var v = ss.getVoices().filter(function (x) { return String(x.lang).toLowerCase().replace("_", "-").indexOf(lang.slice(0, 2).toLowerCase()) === 0; })[0]; if (v) u.voice = v; ss.speak(u); } catch (e) {}
  }
  function similar(box, id) {
    var D = SIMILAR[id]; if (!box || !D) return;
    var lang = id === "kz" ? "kk" : id;
    box.innerHTML = "";
    var h = obEl("div", "sim");
    h.appendChild(obEl("p", "sim-sub", "Пары, которые легко перепутать на слух или на письме. Нажмите ▶, чтобы послушать, и сравните. В конце — мини-тест из 10 вопросов."));
    [["Похожие звуки", D.sounds], ["Похожие слова и ложные друзья", D.words]].forEach(function (sec) {
      h.appendChild(obEl("h3", "sim-h", sec[0]));
      var list = obEl("div", "sim-list");
      sec[1].forEach(function (r) {
        var c = obEl("div", "sim-card");
        [[r[0], r[1]], [r[2], r[3]]].forEach(function (x) {
          var row = obEl("div", "sim-row"), b = obEl("button", "sim-play", "▶"); b.type = "button"; b.setAttribute("aria-label", "Послушать: " + x[0]);
          b.addEventListener("click", function () { simSay(x[0], D.voice); });
          row.appendChild(b); var w = obEl("b", null, obEsc(x[0])); w.lang = lang; row.appendChild(w); row.appendChild(obEl("span", null, "— " + obEsc(x[1])));
          c.appendChild(row);
        });
        c.appendChild(obEl("p", "sim-tip", obEsc(r[4])));
        list.appendChild(c);
      });
      h.appendChild(list);
    });
    var qz = obEl("div", "sim-quiz"), start = obEl("button", "ob-btn primary", "► Мини-тест: 10 вопросов"); start.type = "button";
    start.addEventListener("click", function () { simQuiz(qz, D, lang); });
    qz.appendChild(start); h.appendChild(qz);
    box.appendChild(h);
  }
  function simQuiz(qz, D, lang) {
    var all = D.sounds.concat(D.words), qs = [];
    for (var i = 0; i < 10; i++) { var r = all[Math.floor(Math.random() * all.length)], k = Math.random() < 0.5 ? 0 : 2; qs.push({ r: r, k: k, listen: D.sounds.indexOf(r) >= 0 && Math.random() < 0.5 }); }
    var pos = 0, ok = 0;
    function show() {
      qz.innerHTML = "";
      if (pos >= qs.length) {
        qz.appendChild(obEl("p", "sim-res", "Правильно: <b>" + ok + " из " + qs.length + "</b>. " + (ok >= 8 ? "Отлично — пары не путаются!" : "Послушайте пары ещё раз и пройдите тест снова: вопросы каждый раз новые.")));
        var again = obEl("button", "ob-btn primary", "► Ещё раз"); again.type = "button"; again.addEventListener("click", function () { simQuiz(qz, D, lang); }); qz.appendChild(again);
        return;
      }
      var q = qs[pos], r = q.r, right = r[q.k];
      qz.appendChild(obEl("p", "sim-q", "Вопрос " + (pos + 1) + " из " + qs.length + ": " + (q.listen ? "какое слово прозвучало?" : "как сказать «" + obEsc(r[q.k + 1]) + "»?")));
      if (q.listen) { var pl = obEl("button", "ob-btn", "▶ Послушать ещё раз"); pl.type = "button"; pl.addEventListener("click", function () { simSay(right, D.voice); }); qz.appendChild(pl); setTimeout(function () { simSay(right, D.voice); }, 200); }
      var row = obEl("div", "sim-opts"), fb = obEl("p", "sim-fb"); fb.setAttribute("aria-live", "polite");
      [r[0], r[2]].sort(function () { return Math.random() - 0.5; }).forEach(function (o) {
        var b = obEl("button", "ob-btn", obEsc(o)); b.type = "button"; b.lang = lang;
        b.addEventListener("click", function () {
          row.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          var good = o === right; if (good) ok++;
          b.classList.add(good ? "sim-ok" : "sim-bad");
          fb.innerHTML = (good ? "Верно! " : "Не то: правильно <b>" + obEsc(right) + "</b>. ") + obEsc(r[0]) + " — " + obEsc(r[1]) + ", " + obEsc(r[2]) + " — " + obEsc(r[3]) + ".";
          var nx = obEl("button", "ob-btn primary", "Дальше"); nx.type = "button"; nx.addEventListener("click", function () { pos++; show(); }); qz.appendChild(nx); nx.focus();
        });
        row.appendChild(b);
      });
      qz.appendChild(row); qz.appendChild(fb);
    }
    show();
  }

  // ---------- Что сейчас в разработке ----------
  var DEV = [
    ["de", "Немецкий", "Готово 10 из 30 уровней основного курса (A0 → A1). Следующие — уровни 11–30, затем продолжение до B1."],
    ["es", "Испанский", "Готово 10 из 30 уровней основного курса (A0 → A1). Следующие — уровни 11–30, затем продолжение до B1."],
    ["en", "Английский · курс C1", "Основной курс до B1 готов целиком. Для C1 готово 40 из 60 уроков (модули 1–4), сейчас пишем модуль 5."],
    ["kz", "Казахский", "Все 60 дней до A2 готовы. Следующие — дни 61–70 «Учёба», начало B1."],
    ["ja", "Японский", "В планах: новый чайник на полке. Программа пока заваривается."]
  ];
  function renderDev(box) {
    if (!box) return;
    var h = '<h2 class="dev-h">Сейчас в разработке</h2><p class="dev-sub">Курсы растут: новые уровни появляются прямо на сайте, пройденный прогресс при этом не сбрасывается.</p><ul class="dev-list">';
    DEV.forEach(function (d) {
      var l = LANGS.filter(function (x) { return x.id === d[0]; })[0] || {};
      h += '<li><span class="dev-flag" style="background:' + (l.theme || "#ffcc1a") + '"></span><b>' + d[1] + "</b><span>" + d[2] + "</span></li>";
    });
    box.innerHTML = h + "</ul>";
  }

  // ---------- Путь новичка: 5 шагов ----------
  // 1 выбор языка → 2 знакомство с программой → 3 бесплатный пробный урок → 4 первые очки → 5 предложение сохранить прогресс.
  // Состояние в ldc_onboard: { step, lang, intro: {kz: true}, pts, done, guest, off }.
  var OB_KEY = "ldc_onboard";
  var OB_STEPS = ["Выбери язык", "Познакомься с программой", "Пройди бесплатный пробный урок", "Получи первые очки", "Сохрани прогресс"];
  var obBase = /\/(kazakh|english|spanish|german|profile|support|languages|dictor)\//.test(location.pathname) ? "../" : "";
  function obState() {
    var o = load(OB_KEY, null);
    if (!o) {
      var any = LANGS.some(function (l) { var p = progressOf(l); return p && p.done > 0; });
      o = any ? { done: true, old: true } : { step: 1, intro: {} };
      save(OB_KEY, o);
    }
    if (!o.intro) o.intro = {};
    return o;
  }
  function obActive(o) { return o && !o.done && !o.off; }
  function obGuest() { if (!obLoggedIn()) { try { localStorage.setItem("ldc_guest", "1"); } catch (e) {} } }
  function obPick(id) { var o = obState(); if (obActive(o) && o.step <= 2) { o.step = 2; o.lang = id; save(OB_KEY, o); obGuest(); } }
  function obEl(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function obBtn(txt, cls, fn) { var b = obEl("button", "ob-btn" + (cls ? " " + cls : ""), txt); b.type = "button"; b.addEventListener("click", fn); return b; }
  function obCard(o, cta) {
    var old = document.querySelector(".ob-card"); if (old) old.remove();
    if (!obActive(o)) return;
    var c = obEl("aside", "ob-card"); c.setAttribute("aria-label", "Первые шаги");
    var head = obEl("div", "ob-head", "<b>Первые шаги · " + o.step + " из 5</b>");
    var x = obEl("button", "ob-x", "×"); x.type = "button"; x.setAttribute("aria-label", "Скрыть подсказки");
    x.addEventListener("click", function () { o.off = true; save(OB_KEY, o); c.remove(); });
    head.appendChild(x); c.appendChild(head);
    var ol = obEl("ol", "ob-steps");
    OB_STEPS.forEach(function (t, i) { ol.appendChild(obEl("li", i + 1 < o.step ? "ok" : i + 1 === o.step ? "now" : "", (i + 1 < o.step ? "✓ " : "") + t)); });
    c.appendChild(ol);
    if (cta) c.appendChild(obBtn(cta[0], "ob-go", cta[1]));
    document.body.appendChild(c);
  }
  function obModal(title, html, buttons, cls) {
    var old = document.querySelector(".ob-layer"); if (old) old.remove();
    var lay = obEl("div", "ob-layer"), box = obEl("div", "ob-modal" + (cls ? " " + cls : ""));
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", title);
    box.appendChild(obEl("h2", "ob-title", title));
    box.appendChild(obEl("div", "ob-body", html));
    var row = obEl("div", "ob-row");
    buttons.forEach(function (b) { row.appendChild(obBtn(b[0], b[1], function () { lay.remove(); b[2](); })); });
    box.appendChild(row); lay.appendChild(box); document.body.appendChild(lay);
    var f = box.querySelector("button"); if (f) f.focus();
    return lay;
  }
  function obEsc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function obLoggedIn() { try { return !!(window.LDCAccount && window.LDCAccount.user && window.LDCAccount.user()); } catch (e) { return false; } }
  function obRegister(o) {
    o.step = 5; save(OB_KEY, o);
    var fin = function (guest) { o.done = true; o.guest = !!guest; save(OB_KEY, o); obCard(o); };
    if (obLoggedIn()) {
      obModal("Прогресс сохраняется ✓", "<p>Ты уже вошёл в аккаунт: прогресс по всем языкам сохраняется и доступен на любом устройстве.</p>", [["Отлично!", "primary", function () { fin(false); }]]);
      return;
    }
    obModal("Сохрани свой прогресс",
      "<p>Сейчас ты учишься в <b>гостевом режиме</b>: прогресс хранится только в этом браузере и может пропасть, если очистить его или сменить устройство.</p>" +
      "<ul class='ob-list'><li>один аккаунт на все языки;</li><li>прогресс, очки и серия — на телефоне и компьютере;</li><li>это бесплатно, вход через Google или почту.</li></ul>",
      [["Зарегистрироваться", "primary", function () { fin(false); location.href = obBase + "profile/index.html#account"; }],
       ["Продолжить как гость", "ghost", function () { obGuest(); fin(true); }]], "ob-reg");
  }
  function obPoints(o, C) {
    var pts = Math.max(o.pts || 0, C.points() || 0);
    obModal("★ Первые очки!",
      "<p class='ob-big'>+" + pts + " ★</p><p>Пробный урок пройден — ты получил первые очки. Звёзды ★ — это награда за задания, а сердечко ❤ — серия: сколько дней подряд ты занимаешься. Если сутки не заниматься, сердечко разобьётся.</p>",
      [["Дальше", "primary", function () { obRegister(o); }]], "ob-win");
  }
  function obCourse(C) {
    var o = obState(); if (!obActive(o)) return;
    if (o.step <= 2) { o.step = 2; o.lang = C.id; save(OB_KEY, o); }
    var intro = function () {
      o.intro[C.id] = true; save(OB_KEY, o);
      obModal("Знакомство с программой", "<p><b>" + obEsc(C.name) + "</b></p><ul class='ob-list'>" + C.program.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" +
        "<p class='ob-note'>Первый урок — бесплатный пробный, регистрация для него не нужна.</p>",
        [["Начать пробный урок ►", "primary", function () { o.step = 3; save(OB_KEY, o); C.start(); }],
         ["Сначала тест на уровень", "ghost", function () { o.step = 3; save(OB_KEY, o); C.place(); }]], "ob-intro");
    };
    var tick = function () {
      o = obState(); if (!obActive(o)) { obCard(o); return; }
      var calm = C.calm(), busy = !!document.querySelector(".ob-layer");
      if (o.step === 3 && C.done() >= 1 && C.points() > 0) { o.step = 4; o.pts = C.points(); o.lang = C.id; save(OB_KEY, o); }
      var card = document.querySelector(".ob-card");
      if (!calm) { if (card) card.remove(); return; }
      if (busy) return;
      if (o.step === 2) { if (!o.intro[C.id]) intro(); else obCard(o, ["Знакомство с программой", intro]); }
      else if (o.step === 3) obCard(o, ["Начать пробный урок ►", function () { C.start(); }]);
      else if (o.step === 4) { if (card) card.remove(); obPoints(o, C); }
      else if (o.step === 5) { if (card) card.remove(); obRegister(o); }
    };
    tick(); setInterval(tick, 1500);
    window.addEventListener("hashchange", function () { setTimeout(tick, 200); });
  }
  function onboard() {
    var o = obState(); if (!obActive(o)) return;
    if (document.getElementById("shelfBox")) {
      if (o.step <= 1) obCard(o, ["Выбрать язык ►", function () { var s = document.getElementById("shelfBox"); if (s) s.scrollIntoView({ behavior: "smooth", block: "center" }); }]);
      else if (o.lang) { var L = LANGS.filter(function (l) { return l.id === o.lang; })[0]; if (L) obCard(o, ["Вернуться к курсу ►", function () { location.href = obBase + L.path; }]); }
      return;
    }
    var wait = 0, iv = setInterval(function () {
      if (window.LDCCourse) { clearInterval(iv); obCourse(window.LDCCourse); }
      else if (++wait > 40) clearInterval(iv);
    }, 150);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onboard); else setTimeout(onboard, 0);

  // ---------- Сообщить об ошибке в задании ----------
  // getInfo() → { course, where, task, answer }; текст отчёта собирается сам, его можно поправить, скопировать и отправить оператору.
  var REPORT_TG = "https://t.me/tnunr0";
  function reportOpen(info) {
    info = info || {};
    var lines = ["Ошибка в задании", "Курс: " + (info.course || document.title.split(" — ")[0]), "Где: " + (info.where || "—"), "Задание: " + (info.task || "—")];
    if (info.answer) lines.push("Мой ответ / подсказка сайта: " + info.answer);
    lines.push("Что не так: ");
    var txt = lines.join("\n");
    var lay = obModal("⚑ Сообщить об ошибке", "<p>Опишите, что не так: опечатка, неверный перевод, правильный ответ не засчитан. Текст ниже уже содержит курс и задание — допишите последнюю строку.</p><textarea class='rp-text' rows='8'></textarea><p class='ob-note rp-ok' hidden>Текст скопирован. Вставьте его в чат с оператором.</p>",
      [["Скопировать и открыть Telegram", "primary", function () {}], ["Отмена", "ghost", function () {}]], "rp-modal");
    var ta = lay.querySelector(".rp-text"); ta.value = txt;
    var b = lay.querySelectorAll(".ob-row .ob-btn");
    // первая кнопка: не закрываем окно сразу, а копируем и открываем чат
    var send = b[0].cloneNode(true); b[0].parentNode.replaceChild(send, b[0]);
    send.addEventListener("click", function () {
      var t = ta.value, done = function () { lay.querySelector(".rp-ok").hidden = false; window.open(REPORT_TG, "_blank", "noopener"); setTimeout(function () { lay.remove(); }, 1800); };
      try { var r = JSON.parse(localStorage.getItem("ldc_reports") || "[]"); r.push({ t: Date.now(), text: t }); localStorage.setItem("ldc_reports", JSON.stringify(r.slice(-30))); } catch (e) {}
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { ta.select(); try { document.execCommand("copy"); } catch (e) {} done(); });
      else { ta.select(); try { document.execCommand("copy"); } catch (e) {} done(); }
    });
    ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  }
  function reportBtn(getInfo) {
    var b = obEl("button", "rp-btn", "⚑"); b.type = "button";
    b.title = "Сообщить об ошибке в задании"; b.setAttribute("aria-label", "Сообщить об ошибке в задании");
    b.addEventListener("click", function () { reportOpen(getInfo ? getInfo() : {}); });
    return b;
  }
  function clip(s, n) { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

  // ---------- Ежедневные задания, освоенные слова, работа над ошибками, настройки — карточки на главной курса ----------
  function dayKey() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function dailyState(C) {
    var k = "ldc_daily_" + C.id, d = load(k, null), w = C.words ? C.words() : { seen: 0 };
    if (!d || d.day !== dayKey()) { d = { day: dayKey(), xp0: C.points(), seen0: w.seen, claimed: false }; save(k, d); }
    return d;
  }
  var DAILY_BONUS = 15;
  function dailyQuests(C) {
    var d = dailyState(C), xp = C.points() - d.xp0, w = C.words ? C.words() : { seen: 0 }, nw = w.seen - d.seen0;
    return { d: d, list: [
      { t: "Позанимайся сегодня — серия ❤", cur: xp > 0 ? 1 : 0, need: 1 },
      { t: "Набери 30 ★", cur: Math.max(0, Math.min(xp, 30)), need: 30 },
      { t: "Встреть 5 новых слов", cur: Math.max(0, Math.min(nw, 5)), need: 5 }
    ] };
  }
  function hEl(tag, cls, html) { return obEl(tag, cls, html); }
  function hBtn(txt, cls, fn) { var b = hEl("button", "btn small" + (cls ? " " + cls : ""), txt); b.type = "button"; b.addEventListener("click", fn); return b; }
  function hMeter(pct) { var m = hEl("div", "meter"), i = hEl("div"); i.style.width = Math.max(0, Math.min(100, pct)) + "%"; m.appendChild(i); return m; }
  function fxPanel(box, compact) {
    var f = fxGet();
    var row = function (label, hint, on, fn) {
      var r = hEl("label", "fx-row"), cb = hEl("input"); cb.type = "checkbox"; cb.checked = on; cb.addEventListener("change", function () { fn(cb.checked); });
      r.appendChild(cb); r.appendChild(hEl("span", null, "<b>" + label + "</b>" + (hint ? "<small>" + hint + "</small>" : ""))); return r;
    };
    box.appendChild(row("Анимации", compact ? "" : "Портал, прыгающие чайники, всплывающие буквы. Без анимаций сайт спокойнее и быстрее.", f.anim, function (v) { fxSet("anim", v); }));
    box.appendChild(row("Звук", compact ? "" : "Озвучка слов и фраз. В заданиях на слух без звука не обойтись.", f.sound, function (v) { fxSet("sound", v); }));
    var sr = hEl("div", "fx-rate"); sr.appendChild(hEl("span", null, "Скорость озвучки"));
    RATES.forEach(function (x) {
      var b = hBtn(x[1], Math.abs(fxGet().rate - x[0]) < 0.01 ? "primary" : "", function () { fxSet("rate", x[0]); syncPill(); sr.querySelectorAll("button").forEach(function (y) { y.classList.toggle("primary", y === b); }); });
      sr.appendChild(b);
    });
    box.appendChild(sr);
  }
  function homeCards(box, C) {
    if (!box || !C) return;
    box.innerHTML = "";
    // 1. Задания на сегодня
    var q = dailyQuests(C), c1 = hEl("div", "card ldc-daily"); c1.appendChild(hEl("h3", null, "Задания на сегодня"));
    var ul = hEl("ul", "dq-list"), all = true;
    q.list.forEach(function (x) {
      var ok = x.cur >= x.need; if (!ok) all = false;
      var li = hEl("li", ok ? "ok" : "", "<span class='dq-box'>" + (ok ? "✓" : "") + "</span><span class='dq-t'>" + x.t + "</span><span class='dq-n'>" + (x.need > 1 ? x.cur + "/" + x.need : ok ? "готово" : "") + "</span>");
      ul.appendChild(li);
    });
    c1.appendChild(ul);
    if (all && !q.d.claimed && C.bonus) { C.bonus(DAILY_BONUS); q.d.claimed = true; save("ldc_daily_" + C.id, q.d); }
    c1.appendChild(hEl("p", "notice-small", all ? "Все задания выполнены! Бонус +" + DAILY_BONUS + " ★ начислен. Завтра будут новые." : "Выполни все три — получишь бонус +" + DAILY_BONUS + " ★. Задания обновляются каждый день."));
    box.appendChild(c1);
    // 2. Освоенные слова
    if (C.words) {
      var w = C.words(), c2 = hEl("div", "card ldc-words"); c2.appendChild(hEl("h3", null, "Освоенные слова"));
      c2.appendChild(hEl("p", "dash-day", w.learned + " из " + w.total));
      c2.appendChild(hMeter(w.total ? w.learned / w.total * 100 : 0));
      c2.appendChild(hEl("p", "notice-small", "Встречено на уроках: " + w.seen + ". Освоенным слово считается, когда вы несколько раз подряд правильно вспомнили его в повторении."));
      box.appendChild(c2);
    }
    // 3. Работа над ошибками
    if (C.mistakes) {
      var m = C.mistakes(), c3 = hEl("div", "card ldc-miss"); c3.appendChild(hEl("h3", null, "Работа над ошибками"));
      c3.appendChild(hEl("p", "dash-day", m.n ? m.n + " " + (m.n % 10 === 1 && m.n % 100 !== 11 ? "задание" : m.n % 10 >= 2 && m.n % 10 <= 4 && (m.n % 100 < 10 || m.n % 100 >= 20) ? "задания" : "заданий") : "Ошибок нет"));
      c3.appendChild(hEl("p", "notice-small", m.n ? "Слова и правила, в которых были ошибки. Исправленные уходят из списка." : "Ошибки из уроков, тестов и ДЗ будут собираться здесь."));
      if (m.n) { var r3 = hEl("div", "row"); r3.appendChild(hBtn("► Исправить ошибки", "primary", m.go)); c3.appendChild(r3); }
      box.appendChild(c3);
    }
    // 4. Анимации и звук
    var c4 = hEl("div", "card ldc-fx"); c4.appendChild(hEl("h3", null, "Анимации и звук")); fxPanel(c4, true); box.appendChild(c4);
  }
  function courseInit() {
    var wait = 0, iv = setInterval(function () {
      var C = window.LDCCourse;
      if (C) { clearInterval(iv); try { dailyState(C); } catch (e) {} var dz = document.querySelector(".ldc-home"); if (dz && !dz.childNodes.length) homeCards(dz, C); }
      else if (++wait > 40) clearInterval(iv);
    }, 150);
  }
  if (!document.getElementById || !/\/(kazakh|english|spanish|german)\//.test(location.pathname)) {} else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", courseInit); else setTimeout(courseInit, 0);

  // ---------- Занятие: сколько осталось, перерыв через 25–30 минут, индикатор сохранения ----------
  // Движок курса зовёт LDC.tick({ left: минут осталось }) на каждом новом шаге урока, ДЗ или теста — после того как шаг сохранён.
  var STUDY = "ldc_study", BREAK_AFTER = 27 * 60 * 1000, IDLE = 4 * 60 * 1000;
  function studyGet() { var o; try { o = JSON.parse(sessionStorage.getItem(STUDY) || "null"); } catch (e) {} return o || { t0: 0, last: 0, acc: 0, asked: 0 }; }
  function studySet(o) { try { sessionStorage.setItem(STUDY, JSON.stringify(o)); } catch (e) {} }
  function savedFlash() {
    var b = document.querySelector(".ldc-saved");
    if (!b) { b = obEl("div", "ldc-saved", "✓ Сохранено"); b.setAttribute("role", "status"); b.setAttribute("aria-live", "polite"); document.body.appendChild(b); }
    b.classList.remove("on"); void b.offsetWidth; b.classList.add("on");
    clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove("on"); }, 1400);
  }
  function breakAsk(o) {
    if (document.querySelector(".ob-layer")) return;
    var mins = Math.round(o.acc / 60000);
    obModal("Пора сделать перерыв", "<p>Ты занимаешься уже <b>" + mins + " минут</b> подряд. Короткий перерыв на 5 минут помогает лучше запомнить материал: встань, разомнись, попей воды, посмотри вдаль.</p><p class='ob-note'>Прогресс сохранён — урок продолжится с этого же задания.</p>",
      [["Перерыв 5 минут", "primary", function () { breakTimer(5 * 60); }], ["Продолжить", "ghost", function () {}]], "ob-break");
  }
  function breakTimer(sec) {
    var end = Date.now() + sec * 1000;
    var lay = obModal("Перерыв", "<p class='ob-big ldc-bt'>5:00</p><p>Встань, потянись, посмотри в окно. Когда таймер закончится, можно продолжать.</p>", [["Вернуться к уроку", "primary", function () { clearInterval(iv); }]], "ob-break");
    var out = lay.querySelector(".ldc-bt");
    var iv = setInterval(function () {
      var l = Math.max(0, Math.round((end - Date.now()) / 1000));
      out.textContent = Math.floor(l / 60) + ":" + ("0" + l % 60).slice(-2);
      if (!l) { clearInterval(iv); out.textContent = "Готово!"; }
      if (!document.body.contains(lay)) clearInterval(iv);
    }, 500);
  }
  function tick(info) {
    info = info || {};
    var now = Date.now(), o = studyGet();
    if (!o.last || now - o.last > IDLE) { o.t0 = now; o.acc = 0; o.asked = 0; } else o.acc += now - o.last;
    o.last = now; studySet(o);
    savedFlash();
    var cnt = document.querySelector(".sess-count, #sessCount");
    if (cnt && cnt.parentNode) {
      var eta = cnt.parentNode.querySelector(".ldc-eta");
      if (!eta) { eta = obEl("span", "ldc-eta"); cnt.parentNode.insertBefore(eta, cnt.nextSibling); }
      var left = info.left;
      eta.textContent = left == null ? "" : left < 1 ? "⏱ < 1 мин" : "⏱ ~" + Math.round(left) + " мин";
      eta.title = left == null ? "" : "Примерно столько осталось до конца";
    }
    if (o.acc >= BREAK_AFTER && !o.asked) { o.asked = 1; studySet(o); setTimeout(function () { breakAsk(o); }, 600); }
  }

  window.LDC = { tick: tick, renderDev: renderDev, similar: similar, fx: fxGet, fxSet: fxSet, fxPanel: fxPanel, homeCards: homeCards, report: reportOpen, reportBtn: reportBtn, clip: clip, renderShelf: renderShelf, LANGS: LANGS, FLAGS: FLAGS, teapotSVG: teapotSVG, portal: portal, arrive: arrive, profile: profile, setProfile: setProfile, progressOf: progressOf, load: load, save: save };
})();
