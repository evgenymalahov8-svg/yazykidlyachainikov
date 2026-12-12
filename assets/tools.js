/* Общие скрипты платформы: режим проверки, входной тест, студия озвучки */
/* ---- checkmode ---- */
/* Режим проверки: все уроки, ДЗ и тесты открыты без прохождения по порядку.
   Включается переключателем в профиле или ссылкой с ?check=1 (выключить — ?check=0). Прогресс при этом не портится. */
(function () {
  var KEY = "ldc_open_all";
  function get() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function set(v) { try { if (v) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch (e) {} }
  try {
    var m = /[?&]check=([01])/.exec(location.search);
    if (m) { set(m[1] === "1"); history.replaceState(null, "", location.pathname + location.hash); }
  } catch (e) {}
  function banner() {
    if (!get() || document.getElementById("ldcCheck")) return;
    var b = document.createElement("div"); b.id = "ldcCheck"; b.className = "ldc-check";
    b.innerHTML = "<span><b>Режим проверки:</b> все уроки открыты</span>";
    var x = document.createElement("button"); x.type = "button"; x.textContent = "Выключить";
    x.addEventListener("click", function () { set(false); location.reload(); });
    b.appendChild(x); document.body.insertBefore(b, document.body.firstChild);
  }
  function card(box, cls) {
    var c = document.createElement("div"); c.className = cls || "card";
    var on = get();
    c.innerHTML = "<h3>Режим проверки</h3><p class='muted'>Открывает все дни и уровни, домашние задания и тесты в обоих курсах — удобно, чтобы проверить материалы. Ваш прогресс не меняется: пройденным считается только то, что вы прошли по порядку.</p>";
    var row = document.createElement("div"); row.className = "row";
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "btn " + (on ? "" : "primary");
    btn.textContent = on ? "Выключить режим проверки" : "Открыть все уроки";
    btn.addEventListener("click", function () { set(!get()); location.reload(); });
    row.appendChild(btn); c.appendChild(row);
    c.appendChild(Object.assign(document.createElement("p"), { className: "notice-small", textContent: on ? "Сейчас включён: все уроки открыты." : "Сейчас выключен." }));
    box.appendChild(c); return c;
  }
  window.LDCCheck = { on: get, set: set, card: card };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner); else banner();
  var st = document.createElement("style");
  st.textContent = ".ldc-check{position:sticky;top:0;z-index:40;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:center;padding:7px 12px;background:#ffd23f;color:#111;border-bottom:3px solid #111;font:600 14px/1.3 system-ui,sans-serif}.ldc-check button{font:700 13px system-ui,sans-serif;background:#111;color:#fff;border:0;padding:5px 10px;cursor:pointer}";
  (document.head || document.documentElement).appendChild(st);
})();
;
/* ---- placement ---- */
/* Входной тест «Языки для чайников»: общий движок для всех курсов.
   Вопрос банка: [навык v|g|r|l, этап, вариант 0|1, вопрос (HTML), "верный|неверный|…", тема, текст для озвучки (для l)].
   Тест адаптивный: этапы от простого к сложному, при слабом результате тест останавливается.
   Итог — по навыкам, без «точного общего уровня» (устная речь не проверяется). */
(function () {
  var SK = { v: "Словарный запас", g: "Грамматика", r: "Чтение", l: "Аудирование", t: "Письмо" };
  var ORDER = ["v", "g", "r", "l"], ORDER0 = ORDER;
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function btn(txt, cls, fn) { var b = el("button", "btn " + (cls || ""), txt); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function mount(box, cfg0) {
    // Тест A0–C2: сначала этапы курса (по ним выбирается урок), потом этапы A2…C2 сверх курса (cfg.cefr)
    var NC = cfg0.stages.length, cfg = {}; for (var kk in cfg0) cfg[kk] = cfg0[kk];
    var X = cfg0.cefr || { stages: [], bank: [] };
    cfg.courseStages = cfg0.stages;
    cfg.stages = cfg0.stages.concat(X.stages);
    cfg.bank = cfg0.bank.concat(X.bank.map(function (q) { var c = q.slice(); c[1] = q[1] + NC; return c; }));
    var KEY = cfg.storeKey, data = load(KEY) || { attempts: [] }, S = null;
    // строгий режим (казахский, английский): досрочно этап не заканчивается;
    // задания «t» — ответ пишется самому, без вариантов
    var ORD = ORDER.concat(cfg.bank.some(function (q) { return q[0] === "t"; }) ? ["t"] : []);
    // дальше — от 65% (60%), этап засчитан — от 75% (70%), на B2–C2 — от 80%.
    // Уровень — самый высокий засчитанный этап из пройденных: одна-две случайные ошибки на раннем этапе
    // не обрывают тест и не роняют уровень до A1
    var MOVE = cfg.strict ? 0.65 : 0.6, PASS = cfg.strict ? 0.75 : 0.7;
    function thr(i) { return cfg.stages[i] && cfg.stages[i].hard ? 0.8 : PASS; }
    function tnorm(x) { return String(x).toLowerCase().replace(/ё/g, "е").replace(/[’‘`]/g, "'").replace(/[.,!?;:«»"—–-]+/g, " ").replace(/\s+/g, " ").trim(); }
    var last = data.attempts[data.attempts.length - 1];
    function top() { box.innerHTML = ""; box.scrollIntoView && window.scrollTo(0, 0); }
    function head(t, lead) { var h = el("h1", "h-pixel"); h.appendChild(el("span", "gold", t)); box.appendChild(h); if (lead) box.appendChild(el("p", "muted", lead)); }

    function intro() {
      if (REG[KEY] && ((!data.goal && !data.goalSkip) || data.editGoal)) { if (data.editGoal) { delete data.editGoal; save(KEY, data); } goalPicker(KEY, box, function () { data = load(KEY) || data; intro(); }); return; }
      top(); head("Тест на уровень языка", "Узнайте свой примерный уровень по шкале A0–C2 и с какого урока начать. Словарь, грамматика, чтение и аудирование — от простого к сложному. Если станет трудно, тест закончится сам: новичку хватит 5–10 минут, продвинутому — около 20.");
      if (REG[KEY] && data.goal) { var gl = el("p", "notice-small pl-goal-line", "Ваша цель: <b>" + goalName(KEY, data.goal.id) + "</b> · " + data.goal.min + " мин в день. "); gl.appendChild(btn("Изменить", "small", function () { goalPicker(KEY, box, function () { data = load(KEY) || data; intro(); }); })); box.appendChild(gl); }
      var c = el("div", "card pl-card");
      c.appendChild(el("p", null, "<b>Как это устроено</b>"));
      c.appendChild(el("ul", "pl-list", "<li>Не угадывайте: если не знаете ответ, нажмите «Не знаю».</li><li>Новичку не нужно проходить весь тест — он остановится на вашем уровне.</li><li>В конце — уровень по каждому навыку, сильные стороны, пробелы и урок, с которого лучше начать.</li><li>Устную речь тест не проверяет, поэтому общий уровень — только ориентир.</li>" + (cfg.ttsNote ? "<li>" + cfg.ttsNote + "</li>" : "")));
      var r = el("div", "row pl-row");
      r.appendChild(btn(last ? "► Повторная проверка (другие задания)" : "► Начать тест", "primary", start));
      r.appendChild(btn("Я совсем с нуля — к уроку 1", "", function () { data = load(KEY) || data; data.zero = true; save(KEY, data); cfg.goLesson(1); }));
      c.appendChild(r); box.appendChild(c);
      if (last) { box.appendChild(el("h2", "pl-h2", "Последний результат")); box.appendChild(resultCard(last, data.attempts[data.attempts.length - 2], "last")); }
    }

    function start() {
      var form = data.attempts.length % 2;
      S = { form: form, stage: 0, items: [], pos: 0, ans: [] };
      loadStage(); step();
    }
    function loadStage() {
      var pool = cfg.bank.filter(function (q) { return q[1] === S.stage && q[2] === S.form; });
      if (!pool.length) pool = cfg.bank.filter(function (q) { return q[1] === S.stage; });
      // навыки вперемешку (v, g, r, l, v, g…), чтобы и при раннем завершении этапа были все навыки
      var by = ORD.map(function (s) { return shuffle(pool.filter(function (q) { return q[0] === s; })); });
      S.items = []; for (var i = 0; S.items.length < pool.length; i++) by.forEach(function (l) { if (l[i]) S.items.push(l[i]); });
      S.pos = 0;
    }
    function step() {
      if (S.pos >= S.items.length) return endStage();
      // уверенно знает этап (6+ ответов, не больше одной ошибки) — не мучаем остальными заданиями этапа
      var aSt = S.ans.filter(function (x) { return x.st === S.stage; }), okSt = aSt.filter(function (x) { return x.ok; }).length;
      if (!cfg.strict && aSt.length >= 6 && okSt >= aSt.length - 1 && S.items.length > aSt.length) return endStage();
      top();
      var q = S.items[S.pos], st = cfg.stages[S.stage];
      if (window.PL_TEST) window.__plq = q;
      var hd = el("div", "pl-top");
      hd.appendChild(btn("✕", "small pl-x", function () { if (confirm("Выйти из теста? Ответы этой попытки не сохранятся.")) intro(); }));
      var bar = el("div", "pl-bar"), fill = el("i"); fill.style.width = Math.round(S.pos / S.items.length * 100) + "%"; bar.appendChild(fill); hd.appendChild(bar);
      hd.appendChild(el("span", "pl-count", "Этап " + (S.stage + 1) + " из " + cfg.stages.length + " · " + stCefr(S.stage)));
      box.appendChild(hd);
      var c = el("div", "card pl-card");
      c.appendChild(el("p", "pl-skill", SK[q[0]] + " · " + st.name));
      if (q[0] === "l") {
        c.appendChild(el("p", "pl-q", "Послушайте и выберите, что прозвучало."));
        var pb = btn("▶ Послушать", "small", function () { cfg.speak(q[6], pb); }); c.appendChild(pb);
        setTimeout(function () { cfg.speak(q[6]); }, 350);
        if (q[3]) c.appendChild(el("p", "pl-q", q[3]));
      } else c.appendChild(el("div", "pl-q", q[3]));
      if (q[0] === "t") {
        // письменный ответ: засчитывается любой из вариантов через «|», без учёта регистра и знаков препинания
        var inp = el("input", "pl-input"); inp.type = "text"; inp.autocomplete = "off"; inp.autocapitalize = "off"; inp.spellcheck = false; inp.setAttribute("aria-label", "Ваш ответ"); inp.placeholder = cfg.inputHint || "Напишите ответ";
        c.appendChild(inp);
        if (cfg.letters) { var lb = el("div", "pl-letters"); cfg.letters.forEach(function (L) { lb.appendChild(btn(L, "small pl-letter", function () { var p0 = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, p0) + L + inp.value.slice(p0); inp.focus(); inp.selectionStart = inp.selectionEnd = p0 + 1; })); }); c.appendChild(lb); }
        var okAns = q[4].split("|").map(tnorm);
        var go = function () { if (!inp.value.trim()) { inp.focus(); return; } answer(okAns.indexOf(tnorm(inp.value)) >= 0 ? 1 : 0, inp.value.trim()); };
        inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
        c.appendChild(btn("Ответить", "primary pl-go", go));
        setTimeout(function () { inp.focus(); }, 50);
      } else {
      var opts = q[4].split("|"), right = opts[0], g = el("div", "pl-opts");
      shuffle(opts).forEach(function (o) { g.appendChild(btn(o, "pl-opt", function () { answer(o === right ? 1 : 0, o); })); });
      c.appendChild(g);
      }
      c.appendChild(btn("Не знаю", "small pl-dk", function () { answer(-1); }));
      box.appendChild(c);
    }
    function answer(v, given) {
      var q = S.items[S.pos]; S.ans.push({ s: q[0], st: S.stage, ok: v === 1 ? 1 : 0, dk: v === -1 ? 1 : 0, t: q[5] });
      // для разбора ошибок в конце (в хранилище не сохраняется)
      if (v !== 1) (S.mist = S.mist || []).push({ q: q, your: v === -1 ? null : given, st: S.stage });
      S.pos++; step();
    }
    function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function mistCard() {
      var M = S.mist || []; if (!M.length) return null;
      var d = el("details", "card pl-card pl-mist"); d.open = true;
      d.appendChild(el("summary", null, "<b>Ваши ошибки (" + M.length + ")</b> — что ответили и как правильно"));
      var ol = el("ol", "pl-mist-ls");
      M.forEach(function (m) {
        var q = m.q, li = el("li");
        var pr = q[0] === "l" ? "🔊 <span>" + esc(q[6] || "") + "</span>" + (q[3] ? "<br>" + q[3] : "") : q[3];
        li.appendChild(el("div", "pl-mist-q", "<small>" + SK[q[0]] + " · " + stCefr(m.st) + "</small><br>" + pr));
        li.appendChild(el("div", "pl-mist-a", "Ваш ответ: " + (m.your == null ? "<i>не знаю</i>" : "<span class='pl-bad'>" + esc(m.your) + "</span>") + "<br>Правильно: <b class='pl-good'>" + esc(q[4].split("|")[0]) + "</b>" + (q[0] === "t" && q[4].indexOf("|") > 0 ? " <small>(или " + q[4].split("|").slice(1).map(esc).join(", ") + ")</small>" : "")));
        ol.appendChild(li);
      });
      d.appendChild(ol); return d;
    }
    function stageScore(st) { var a = S.ans.filter(function (x) { return x.st === st; }); return a.length ? a.filter(function (x) { return x.ok; }).length / a.length : 0; }
    function endStage() {
      var sc = stageScore(S.stage);
      // уровни с пометкой hard (B2–C2): и дальше, и «засчитан» — только от 85%
      if (sc >= MOVE && S.stage < cfg.stages.length - 1) {
        S.stage++; loadStage();
        top(); var c = el("div", "card pl-card pl-mid");
        c.appendChild(el("h2", null, "Этап " + S.stage + " позади: " + stCefr(S.stage - 1)));
        c.appendChild(el("p", null, "Дальше задания сложнее: «" + cfg.stages[S.stage].name + "». Можно остановиться и посмотреть результат."));
        var r = el("div", "row pl-row"); r.appendChild(btn("► Дальше", "primary", step)); r.appendChild(btn("Закончить и посмотреть результат", "", finish)); c.appendChild(r); box.appendChild(c);
        return;
      }
      finish();
    }
    function finish() {
      var stages = cfg.stages, res = { date: Date.now(), form: S.form, skills: {}, passed: 0, gaps: [], dk: 0 };
      for (var i = 0; i < stages.length; i++) { var a = S.ans.filter(function (x) { return x.st === i; }); if (!a.length) break; if (stageScore(i) >= thr(i)) res.passed = i + 1; }
      ORD.forEach(function (s) {
        // навык на уровне L, если по нему в сумме ≥70% верно на этапах до L и ≥50% на двух верхних из них.
        // По одной ошибке в маленьком этапе навык не обрывается (раньше «Письмо» падало до A1 из-за одной опечатки)
        function acc(from, to) { var a = S.ans.filter(function (x) { return x.s === s && x.st >= from && x.st < to; }); return a.length ? a.filter(function (x) { return x.ok; }).length / a.length : 1; }
        var lv = 0;
        for (var L = res.passed; L > 0; L--) if (acc(0, L) >= 0.7 && acc(Math.max(0, L - 2), L) >= 0.5) { lv = L; break; }
        // навык не выше общего уровня: иначе в таблице C1, а сверху A1 — выглядит как поломка
        res.skills[s] = Math.min(lv, res.passed);
      });
      var seen = {}; S.ans.forEach(function (x) { if (!x.ok && !seen[x.t]) { seen[x.t] = 1; res.gaps.push(x.t); } if (x.dk) res.dk++; });
      var pc = Math.min(res.passed, NC);
      res.rec = pc >= NC ? cfg.courseStages[NC - 1].to + 1 : cfg.courseStages[pc].from;
      res.rec = Math.min(res.rec, cfg.total);
      res.cefr = lvName(res.passed); res.course = pc; res.nc = NC;
      data = load(KEY) || data; data.attempts = data.attempts || []; data.attempts.push(res); save(KEY, data); last = res;
      top(); head("Ваш результат", "Это ориентир, а не сертификат: тест не проверяет устную речь.");
      box.appendChild(resultCard(res, data.attempts[data.attempts.length - 2], true));
      var mc = mistCard(); if (mc) box.appendChild(mc);
      if (window.LDCPlace && LDCPlace.planCard) LDCPlace.planCard(box, KEY, cfg.courseStages, cfg.unit);
    }
    function lvName(n) { n = Math.min(n || 0, cfg.stages.length); return n === 0 ? (/A0/.test(cfg.zeroLabel) ? cfg.zeroLabel : "A0 (" + cfg.zeroLabel + ")") : cfg.stages[n - 1].label; }
    function stCefr(i) { var st = cfg.stages[i]; return st ? (st.cefr || st.label) : ""; }
    function resultCard(res, prev, actions) {
      var ORDER = ORDER0.concat(res.skills && res.skills.t != null ? ["t"] : []);
      var c = el("div", "card pl-card");
      var t = el("table", "pl-table"); t.innerHTML = "<tr><th>Навык</th><th>Уровень</th>" + (prev ? "<th>Было</th>" : "") + "</tr>";
      ORDER.forEach(function (s) { t.innerHTML += "<tr><td>" + SK[s] + "</td><td><b>" + lvName(res.skills[s]) + "</b></td>" + (prev ? "<td>" + (prev.skills[s] == null ? "—" : lvName(prev.skills[s])) + "</td>" : "") + "</tr>"; });
      c.appendChild(t);
      var vals = ORDER.map(function (s) { return res.skills[s]; }), mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals);
      var big = el("div", "pl-level"); big.innerHTML = "<span>Ваш уровень</span><b>" + lvName(res.passed) + "</b>"; c.insertBefore(big, c.firstChild);
      c.appendChild(el("p", null, "<b>Примерный уровень по тесту:</b> " + lvName(res.passed) + (mx !== mn ? " (навыки различаются)" : "") + ". Это ориентир по шкале A0–C2: тест не проверяет устную речь" + (res.skills.t == null ? " и письмо" : "") + "."));
      if (res.passed > NC) c.appendChild(el("p", "notice", "Ваш уровень выше того, что сейчас есть в курсе (до " + cfg.courseStages[NC - 1].label + "). " + (cfg.beyond || "Курс можно пройти быстро как повторение, а для роста берите материалы раздела «Видео и аудирование», книги и общение с носителями.")));
      if (mx > 0) c.appendChild(el("p", null, "<b>Сильные стороны:</b> " + ORDER.filter(function (s) { return res.skills[s] === mx; }).map(function (s) { return SK[s].toLowerCase(); }).join(", ") + "."));
      if (mx !== mn || mx === 0) c.appendChild(el("p", null, "<b>Над чем поработать:</b> " + ORDER.filter(function (s) { return res.skills[s] === mn; }).map(function (s) { return SK[s].toLowerCase(); }).join(", ") + "."));
      if (res.gaps.length) c.appendChild(el("p", "notice-small", "Темы с ошибками: " + res.gaps.slice(0, 8).join(", ") + "."));
      if (res.dk) c.appendChild(el("p", "notice-small", "Ответов «Не знаю»: " + res.dk + ". Это честнее, чем угадывать, — так рекомендация точнее."));
      var rec = res.rec;
      var UN = cfg.units || {}, UG1 = UN.gen || "урока";
      c.appendChild(el("p", "pl-rec", rec <= 1 ? "Рекомендуем начать с <b>" + UG1 + " 1</b>." : "Рекомендуем начать с <b>" + UG1 + " " + rec + "</b>" + (mn < res.passed ? ", а слабый навык подтянуть повторением ранних уроков" : "") + "."));
      if (actions) {
        var r = el("div", "row pl-row");
        if (rec > cfg.done() + 1) { r.appendChild(btn("► Проверить пропущенное и начать с " + UG1 + " " + rec, "primary", function () { skipCheck(rec); })); r.appendChild(btn("Начать с " + UG1 + " 1", "", function () { cfg.goLesson(1); })); }
        else r.appendChild(btn("► К " + (UN.dat || "уроку") + " " + Math.max(cfg.done() + 1, 1), "primary", function () { cfg.goLesson(Math.max(cfg.done() + 1, 1)); }));
        if (actions !== "last") r.appendChild(btn("Пройти ещё раз позже", "", intro));
        c.appendChild(r);
      }
      return c;
    }

    // Короткая проверка ключевых навыков пропускаемых уроков
    function skipCheck(rec) {
      if (cfg.gapTopics) return gapCheck(rec);
      return skipCheckOld(rec);
    }
    // Пропуск уроков: шпаргалка по пропущенным темам → 1 задание на тему → незнакомое уходит в повторение
    function gapCheck(rec) {
      var allT = cfg.gapTopics(rec).filter(function (t) { return t && t.item; });
      // для проверки — не больше 12 тем, равномерно по пропущенным урокам; шпаргалка — по всем
      var topics = allT.length <= 12 ? allT : allT.filter(function (t, i) { return Math.floor(i * 12 / allT.length) !== Math.floor((i - 1) * 12 / allT.length); }), N = cfg.units || {}, U = N.one || "Урок", UG = N.gen || "урока", UGP = N.genPl || "уроков", UPL = N.pl || "уроки";
      if (!topics.length) { cfg.skipTo(rec); cfg.goLesson(rec); return; }
      top(); head("Что вы пропускаете", "Тест ставит вас на " + U.toLowerCase() + " " + rec + ". Ниже — шпаргалка по темам " + UGP + " 1–" + (rec - 1) + ". Пролистайте её, потом короткая проверка: одно задание на тему. Что не получится — попадёт в повторение, и мы покажем, что подтянуть.");
      var c = el("div", "card pl-card");
      allT.forEach(function (t) {
        var d = el("details", "pl-gap"); d.appendChild(el("summary", null, U + " " + t.id + ": " + t.title));
        var b = el("div", "pl-gap-body"); b.innerHTML = t.rule || ""; d.appendChild(b); c.appendChild(d);
      });
      var r = el("div", "row pl-row");
      r.appendChild(btn("► Мини-проверка · " + topics.length + " " + (topics.length % 10 === 1 && topics.length % 100 !== 11 ? "задание" : topics.length % 10 >= 2 && topics.length % 10 <= 4 && (topics.length % 100 < 10 || topics.length % 100 >= 20) ? "задания" : "заданий"), "primary", function () { run(0, []); }));
      r.appendChild(btn("Лучше начать с " + UG + " 1", "", function () { cfg.goLesson(1); }));
      c.appendChild(r); box.appendChild(c);
      function run(k, res) {
        top();
        if (k >= topics.length) return done(res);
        if (window.PL_TEST) window.__gq = topics[k].item;
        var t = topics[k], q = t.item, hd = el("div", "pl-top"), bar = el("div", "pl-bar"), f = el("i");
        f.style.width = Math.round(k / topics.length * 100) + "%"; bar.appendChild(f); hd.appendChild(bar); hd.appendChild(el("span", "pl-count", (k + 1) + "/" + topics.length)); box.appendChild(hd);
        var c2 = el("div", "card pl-card");
        c2.appendChild(el("p", "pl-skill", U + " " + t.id + " · " + t.title));
        c2.appendChild(el("div", "pl-q", q.q));
        var g = el("div", "pl-opts");
        shuffle(q.o).forEach(function (o) { g.appendChild(btn(o, "pl-opt", function () { res.push({ t: t, ok: o === q.o[0], given: o }); run(k + 1, res); })); });
        c2.appendChild(g); c2.appendChild(btn("Не знаю", "small pl-dk", function () { res.push({ t: t, ok: false, given: "не знаю" }); run(k + 1, res); }));
        box.appendChild(c2);
      }
      function done(res) {
        var bad = res.filter(function (x) { return !x.ok; }), good = res.length - bad.length;
        top(); head("Проверка пропущенных тем", null);
        var c3 = el("div", "card pl-card");
        c3.appendChild(el("p", null, "Верно: <b>" + good + " из " + res.length + "</b>."));
        var many = bad.length > Math.max(2, res.length * 0.4);
        if (!bad.length) c3.appendChild(el("p", null, "Все пропущенные темы вы знаете. " + UPL.charAt(0).toUpperCase() + UPL.slice(1) + " 1–" + (rec - 1) + " отмечены как пройденные — их можно открыть в любой момент."));
        else {
          c3.appendChild(el("p", null, many ? "Пробелов довольно много. Можно начать раньше — с первой незнакомой темы — или всё же с " + UG + " " + rec + ": тогда эти темы будут в повторении." : "Почти всё на месте. Темы ниже добавлены в повторение («Работа над ошибками»), а сами " + UPL + " можно открыть с карты."));
          bad.forEach(function (x) {
            var it = el("div", "err-item");
            it.appendChild(el("div", "q-label", U + " " + x.t.id + ": " + x.t.title));
            it.appendChild(el("p", "err-q", x.t.item.q));
            it.appendChild(el("p", "err-you", "<b>Ваш ответ:</b> " + x.given));
            it.appendChild(el("p", "err-right", "<b>Правильно:</b> " + x.t.item.o[0]));
            if (x.t.item.why) it.appendChild(el("p", "err-why", x.t.item.why));
            var d = el("details", "pl-gap"); d.appendChild(el("summary", null, "Шпаргалка по теме")); var b = el("div", "pl-gap-body"); b.innerHTML = x.t.rule || ""; d.appendChild(b); it.appendChild(d);
            c3.appendChild(it);
          });
        }
        var gaps = bad.map(function (x) { return x.t.id; }), first = gaps.length ? Math.min.apply(null, gaps) : rec;
        var r3 = el("div", "row pl-row");
        if (many && first < rec) r3.appendChild(btn("► Начать с " + UG + " " + first, "primary", function () { if (first > 1) cfg.skipTo(first); cfg.goLesson(first); }));
        r3.appendChild(btn((many && first < rec ? "" : "► ") + "Начать " + U.toLowerCase() + " " + rec, many && first < rec ? "" : "primary", function () { cfg.skipTo(rec); if (cfg.onGaps) cfg.onGaps(gaps); cfg.goLesson(rec); }));
        c3.appendChild(r3); box.appendChild(c3);
      }
    }
    function skipCheckOld(rec) {
      var items = cfg.skipItems(rec), k = 0, ok = 0, miss = [];
      function show() {
        top();
        if (k >= items.length) {
          var pass = ok / items.length >= 0.75, c = el("div", "card pl-card");
          head("Проверка базы", null);
          c.appendChild(el("p", null, "Верно: <b>" + ok + " из " + items.length + "</b>."));
          if (pass) {
            c.appendChild(el("p", null, "База на месте. Уроки 1–" + (rec - 1) + " отмечены как пройденные, их можно открыть и повторить в любой момент."));
            var r = el("div", "row pl-row"); r.appendChild(btn("► Начать урок " + rec, "primary", function () { cfg.skipTo(rec); cfg.goLesson(rec); })); c.appendChild(r);
          } else {
            var back = cfg.stages.filter(function (s) { return s.to < rec; }).map(function (s) { return s.from; }).pop() || 1;
            c.appendChild(el("p", null, "Есть пробелы в базе" + (miss.length ? ": " + miss.slice(0, 6).join(", ") : "") + ". Лучше не пропускать эти уроки."));
            var r2 = el("div", "row pl-row");
            if (back > 1 && back < rec) r2.appendChild(btn("► Начать с урока " + back, "primary", function () { cfg.skipTo(back); cfg.goLesson(back); }));
            r2.appendChild(btn((back > 1 && back < rec) ? "Начать с урока 1" : "► Начать с урока 1", back > 1 && back < rec ? "" : "primary", function () { cfg.goLesson(1); }));
            c.appendChild(r2);
          }
          box.appendChild(c); return;
        }
        var q = items[k], c2 = el("div", "card pl-card");
        var hd = el("div", "pl-top"), bar = el("div", "pl-bar"), f = el("i"); f.style.width = Math.round(k / items.length * 100) + "%"; bar.appendChild(f); hd.appendChild(bar); hd.appendChild(el("span", "pl-count", "Проверка базы " + (k + 1) + "/" + items.length)); box.appendChild(hd);
        c2.appendChild(el("p", "pl-skill", "Ключевое из уроков 1–" + (rec - 1)));
        c2.appendChild(el("div", "pl-q", q.q));
        var g = el("div", "pl-opts");
        shuffle(q.o).forEach(function (o) { g.appendChild(btn(o, "pl-opt", function () { if (o === q.o[0]) ok++; else miss.push(q.t); k++; show(); })); });
        c2.appendChild(g); c2.appendChild(btn("Не знаю", "small pl-dk", function () { miss.push(q.t); k++; show(); }));
        box.appendChild(c2);
      }
      show();
    }
    intro();
  }

  // ---------- Адаптация обучения по результату теста ----------
  function stageOf(stages, id) { for (var i = 0; i < stages.length; i++) if (id >= stages[i].from && id <= stages[i].to) return i; return stages.length; }
  function adapt(storeKey, stages, id) {
    var d = load(storeKey); if (!d || !d.attempts || !d.attempts.length || d.adaptOff) return null;
    var r = d.attempts[d.attempts.length - 1], st = stageOf(stages, id), strong = {}, weak = {}, any = false;
    ORDER.forEach(function (s) { strong[s] = r.skills[s] > st; weak[s] = r.skills[s] < st; if (strong[s] || weak[s]) any = true; });
    return any ? { strong: strong, weak: weak, res: r } : null;
  }
  function planLines(r, stages, unit) {
    var out = [];
    ORDER.forEach(function (s) {
      var lv = Math.min(r.skills[s], stages.length);
      if (lv > 0) out.push("<b>" + SK[s] + "</b>: " + unit + " 1–" + stages[lv - 1].to + " — короткая проверка вместо подробных объяснений.");
    });
    var mx = Math.max.apply(null, ORDER.map(function (s) { return r.skills[s]; }));
    var mn = Math.min.apply(null, ORDER.map(function (s) { return r.skills[s]; }));
    ORDER.forEach(function (s) { var lv = r.skills[s]; if (lv === mn && lv < mx && lv < stages.length) out.push("<b>" + SK[s] + "</b> — ваш слабый навык: начиная с " + (unit === "дни" ? "дня " : "уровня ") + stages[lv].from + " в уроках больше практики на него."); });
    return out;
  }
  function planCard(box, storeKey, stages, unit) {
    if (REG[storeKey]) return programCard(box, storeKey, stages, unit);
    var d = load(storeKey); if (!d || !d.attempts || !d.attempts.length) return null;
    var r = d.attempts[d.attempts.length - 1], lines = planLines(r, stages, unit || "уроки");
    var c = el("div", "card pl-card");
    c.appendChild(el("h3", null, "Обучение по вашему уровню"));
    if (!lines.length) { c.appendChild(el("p", null, "По тесту лучше пройти курс полностью, с объяснениями. Тест можно пройти снова в любой момент.")); box.appendChild(c); return c; }
    c.appendChild(el("p", "muted", d.adaptOff ? "Сейчас выключено: все уроки идут полностью." : "По результату входного теста курс подстроен под вас:"));
    c.appendChild(el("ul", "pl-list", lines.map(function (x) { return "<li>" + x + "</li>"; }).join("")));
    c.appendChild(el("p", "notice-small", "Дальше по курсу, где навык ещё не дотягивает до уровня урока, практики на него тоже будет больше. Устную речь, задачу урока и босс-тест мы не сокращаем: они проверяют, что база на месте. Ошибки в короткой проверке возвращаются в повторение."));
    var b = btn(d.adaptOff ? "Включить адаптацию" : "Учиться без сокращений", d.adaptOff ? "primary" : "", function () { d.adaptOff = !d.adaptOff; save(storeKey, d); var nc = planCard(document.createElement("div"), storeKey, stages, unit); c.replaceWith(nc); });
    var r2 = el("div", "row pl-row"); r2.appendChild(b); r2.appendChild(btn("Пройти тест снова", "", function () { location.hash = "#test"; })); c.appendChild(r2);
    box.appendChild(c); return c;
  }

  // ---------- Цель обучения и личная программа ----------
  // Курс регистрирует себя: LDCPlace.setup(storeKey, { unit, total, lessonMin, titles: [[id, "тема"]], done(), ready(id), goals: { id: { extra: [[hash, текст]], hint } }, order: [id…] })
  var REG = {};
  var GOALS = {
    travel: { name: "Путешествия", hint: "Поездки: транспорт, гостиница, кафе, покупки, дорога",
      kw: ["путеш", "поездк", "город", "транспорт", "аэропорт", "гостин", "отел", "дорог", "направл", "кафе", "ресторан", "еда", "покуп", "магазин", "рынок", "цен", "погод", "вокзал", "ситуац", "куда", "travel", "viaje", "ciudad", "mercado", "café"],
      how: "Учите фразы целиком и больше слушайте: в поездке важнее понять и ответить, чем писать без ошибок." },
    study: { name: "Учёба", hint: "Университет, занятия, общение с преподавателями и одногруппниками",
      kw: ["учёб", "учеб", "университет", "студент", "урок", "школ", "время", "расписан", "дни недели", "вопрос", "откуда", "знакомств", "estudiante", "hora"],
      how: "Каждый день пишите 3–5 предложений: на учёбе нужны и письмо, и устная речь. Делайте все домашние задания." },
    work: { name: "Работа", hint: "Коллеги, встречи, переписка, звонки",
      kw: ["работ", "профес", "офис", "встреч", "расписан", "письм", "делов", "коллег", "задач", "время", "планы", "quedamos", "tengo que"],
      how: "Отдельно учите вежливые формы и фразы для писем: на работе они важнее сленга." },
    life: { name: "Жизнь в стране", hint: "Переезд: магазин, врач, жильё, транспорт, документы",
      kw: ["дом", "жиль", "квартир", "комнат", "врач", "здоров", "самочув", "тело", "аптек", "банк", "почт", "документ", "госучрежд", "магазин", "продукт", "рынок", "транспорт", "покуп", "распоряд", "мой день", "чей", "piso", "médico", "duele", "rutina"],
      how: "Проходите «бытовые» уроки в первую очередь и сразу пробуйте фразы в жизни: в магазине, в транспорте, у врача." },
    people: { name: "Общение и друзья", hint: "Знакомства, семья, разговоры, разговорная речь",
      kw: ["знаком", "привет", "семь", "друз", "друг", "хобби", "увлеч", "чувств", "нрав", "gusta", "отношен", "люди", "описан", "какой", "о себе", "amigos", "familia", "cómo es"],
      how: "Больше отвечайте вслух и загляните в раздел разговорной речи и сленга. Ошибки не страшны — главное говорить." },
    exam: { name: "Экзамен или документы", hint: "Сертификат, вступительные, документы",
      kw: ["грамматик", "прошедш", "итог", "вопрос", "будущ", "сравн", "финал", "final", "repaso"],
      how: "Проходите все уроки по порядку, без сокращений, и делайте домашние задания на 80+: экзамен проверяет всю грамматику и письмо." },
    self: { name: "Для себя", hint: "Фильмы, музыка, книги, хобби, развитие",
      kw: ["хобби", "увлеч", "нрав", "gusta", "прошед", "истори", "времена года", "погод", "цвет", "описан", "досуг", "семь"],
      how: "Учите в удобном темпе, но каждый день: 10 минут карточек и немного аудирования держат слова в памяти." }
  };
  var MINS = [15, 30, 45, 60];
  function setup(storeKey, o) { REG[storeKey] = o; }
  function goalName(storeKey, id) { return (GOALS[id] || {}).name || id; }
  function goalOf(storeKey) { var d = load(storeKey); return d && d.goal ? d.goal : null; }
  function goalHint(R, id) { return (R.goals && R.goals[id] && R.goals[id].hint) || GOALS[id].hint; }
  function goalLessons(storeKey, n) {
    var R = REG[storeKey], g = goalOf(storeKey); if (!R || !g || !GOALS[g.id] || g.id === "exam") return [];
    var kw = GOALS[g.id].kw, out = [];
    (R.titles || []).forEach(function (t) { var s = String(t[2] || t[1]).toLowerCase(); if (kw.some(function (k) { return s.indexOf(k) >= 0; })) out.push(t); });
    return n ? out.slice(0, n) : out;
  }
  function goalPicker(storeKey, box, done) {
    var R = REG[storeKey], d = load(storeKey) || { attempts: [] }, cur = d.goal || { id: null, min: 30 };
    box.innerHTML = ""; window.scrollTo(0, 0);
    var h = el("h1", "h-pixel"); h.appendChild(el("span", "gold", "Ваша цель")); box.appendChild(h);
    box.appendChild(el("p", "muted", "Два коротких вопроса перед тестом на уровень. По ответам и результату теста курс составит личную программу: с какого урока начать, какие уроки важнее для вашей цели и сколько это займёт."));
    var c = el("div", "card pl-card");
    c.appendChild(el("p", null, "<b>1. Зачем вы учите язык?</b> Выберите главное."));
    var g = el("div", "pl-goals"), gb = [];
    (R.order || Object.keys(GOALS)).forEach(function (id) {
      var b = btn("<b>" + GOALS[id].name + "</b><small>" + goalHint(R, id) + "</small>", "pl-goal" + (cur.id === id ? " on" : ""), function () { cur.id = id; gb.forEach(function (x) { x.classList.toggle("on", x === b); }); b.setAttribute("aria-pressed", "true"); upd(); });
      b.setAttribute("aria-pressed", cur.id === id ? "true" : "false"); gb.push(b); g.appendChild(b);
    });
    c.appendChild(g);
    c.appendChild(el("p", null, "<b>2. Сколько времени в день вы готовы заниматься?</b>"));
    var m = el("div", "row pl-mins"), mb = [];
    MINS.forEach(function (n) { var b = btn(n + " мин", "small" + (cur.min === n ? " primary" : ""), function () { cur.min = n; mb.forEach(function (x) { x.classList.toggle("primary", x === b); }); }); mb.push(b); m.appendChild(b); });
    c.appendChild(m);
    var r = el("div", "row pl-row"), go = btn("► Дальше: тест на уровень", "primary", function () { d = load(storeKey) || d; d.goal = { id: cur.id, min: cur.min, date: Date.now() }; delete d.goalSkip; save(storeKey, d); done(); });
    function upd() { go.disabled = !cur.id; }
    r.appendChild(go);
    r.appendChild(btn("Пропустить", "", function () { d = load(storeKey) || d; d.goalSkip = 1; save(storeKey, d); done(); }));
    c.appendChild(r); upd(); box.appendChild(c);
  }
  function plural(x, U) { x = Math.round(x * 2) / 2; if (x % 1) return U[1]; var a = x % 10, b = x % 100; return a === 1 && b !== 11 ? U[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? U[1] : U[2]; }
  function fmt(x) { return (Math.round(x * 2) / 2).toString().replace(".", ","); }
  function programCard(box, storeKey, stages, unit) {
    var R = REG[storeKey], d = load(storeKey) || { attempts: [] }, att = d.attempts || [], r = att[att.length - 1], g = d.goal;
    var U = R.unit === "день" ? ["день", "дня", "дней", "дни"] : ["уровень", "уровня", "уровней", "уровни"];
    var c = el("div", "card pl-card pl-program");
    c.appendChild(el("h3", null, "Ваша программа"));
    if (!g && !r) {
      c.appendChild(el("p", null, "Ответьте, зачем вы учите язык, и пройдите короткий тест на уровень — курс составит личную программу: откуда начать, что важнее для вашей цели и сколько это займёт."));
      var r0 = el("div", "row pl-row"); r0.appendChild(btn("► Цель и тест на уровень", "primary", function () { location.hash = "#test"; })); c.appendChild(r0);
      box.appendChild(c); return c;
    }
    var done = R.done ? R.done() : 0, total = R.total, start = Math.max(done + 1, r ? r.rec || 1 : 1);
    if (start > total) start = total;
    var head = el("p", "pl-goal-line");
    head.innerHTML = (g ? "<b>Цель:</b> " + goalName(storeKey, g.id) + " · " + g.min + " мин в день" : "<b>Цель не выбрана.</b>") + (r ? " · <b>уровень по тесту:</b> " + (r.cefr || (r.passed ? stages[Math.min(r.passed, stages.length) - 1].label : "с нуля")) : " · <b>тест не пройден</b>");
    c.appendChild(head);
    var ol = el("ol", "pl-steps");
    // Шаг 1 — старт
    ol.appendChild(el("li", null, "<b>Старт:</b> " + U[0] + " " + start + (r && r.rec > 1 ? " — по результату теста (сначала короткая проверка базы)." : done ? " — следующий по курсу." : " — с самого начала.")));
    // Шаг 2 — темп
    var min = g ? g.min : 30, lpw = Math.max(0.5, min * 6 * 0.8 / (R.lessonMin || 40)), left = total - start + 1, weeks = Math.ceil(left / lpw);
    var ready = R.ready ? (function () { var n = 0; for (var i = start; i <= total; i++) if (R.ready(i)) n++; return n; })() : left;
    ol.appendChild(el("li", null, "<b>Темп:</b> " + min + " мин в день, 6 дней в неделю — примерно " + fmt(lpw) + " " + plural(lpw, U) + " в неделю. До конца " + (R.totalLabel || "основного курса") + " (" + total + " " + plural(total, U) + ") — около <b>" + weeks + " " + (weeks % 10 === 1 && weeks !== 11 ? "недели" : "недель") + "</b>." + (ready < left ? " Сейчас готово " + ready + " из " + left + " — остальные появятся по ходу." : "") + (R.lessonMin >= 60 && min < 45 ? " Один " + U[0] + " удобно делить на 2–3 подхода." : "")));
    // Шаг 3 — уроки для цели
    var gl = goalLessons(storeKey);
    if (g && g.id === "exam") ol.appendChild(el("li", null, "<b>Главное для цели:</b> все " + U[3] + " подряд, без сокращений, и домашние задания на 80+."));
    else if (gl.length) {
      var li = el("li", null, "<b>Особенно важно для цели «" + goalName(storeKey, g.id) + "»:</b>");
      var ul = el("ul", "pl-goal-ls");
      gl.slice(0, 10).forEach(function (t) {
        var st = t[0] <= done ? "✓ " : R.ready && !R.ready(t[0]) ? "○ " : "► ";
        var a = el("li", t[0] <= done ? "on" : "", st + U[0].charAt(0).toUpperCase() + U[0].slice(1) + " " + t[0] + ": " + t[1] + (R.ready && !R.ready(t[0]) ? " <span class='notice-small'>(скоро)</span>" : ""));
        ul.appendChild(a);
      });
      li.appendChild(ul);
      li.appendChild(el("p", "notice-small", "Эти " + U[3] + " не пропускайте и повторяйте чаще. Остальные тоже нужны: в них грамматика, без которой не построить фразу."));
      ol.appendChild(li);
    }
    // Шаг 4 — разделы курса по цели
    var ex = g && R.goals && R.goals[g.id] && R.goals[g.id].extra;
    if (ex && ex.length) {
      var li2 = el("li", null, "<b>Дополнительно:</b> ");
      ex.forEach(function (x, i) { var a = el("a", null, x[1]); a.href = x[0]; li2.appendChild(a); if (i < ex.length - 1) li2.appendChild(document.createTextNode(" · ")); });
      ol.appendChild(li2);
    }
    // Шаг 5 — навыки по тесту
    if (r) {
      var lines = planLines(r, stages, unit || "уроки");
      if (lines.length) { var li3 = el("li", null, "<b>По тесту курс подстроен под вас" + (d.adaptOff ? " (сейчас выключено)" : "") + ":</b>"); li3.appendChild(el("ul", "pl-list", lines.map(function (x) { return "<li>" + x + "</li>"; }).join(""))); ol.appendChild(li3); }
    } else ol.appendChild(el("li", null, "<b>Тест на уровень:</b> пройдите его, чтобы не тратить время на то, что вы уже знаете. " + "<a href='#test'>Пройти тест</a>"));
    // Шаг 6 — каждый день и проверка
    var nextStage = stages.filter(function (s) { return s.to >= start; })[0];
    ol.appendChild(el("li", null, "<b>Каждый день:</b> 5–10 минут карточек, потом " + U[0] + " курса." + (g ? " " + GOALS[g.id].how : "") + (nextStage ? " После " + U[1] + " " + nextStage.to + " пройдите тест ещё раз — программа обновится." : "")));
    c.appendChild(ol);
    // Итог плана: примерный уровень владения языком к концу курса и по этапам
    var lvl = function (s) { return s.label || s.cefr || ""; }, W = ["неделю", "недели", "недель"];
    var real = stages.filter(function (s) { return s.from <= total; }), endSt = real[real.length - 1];
    if (endSt) {
      var fin = el("div", "pl-final"), mo = weeks >= 8 ? " (около " + Math.round(weeks / 4.3) + " мес.)" : "";
      var above = r && r.passed > stages.length;
      var ms = real.filter(function (s) { return s.to >= start; }).map(function (s) {
        var toN = s === endSt ? total : Math.min(s.to, total), w = Math.max(1, Math.ceil((toN - start + 1) / lpw));
        return "<li>" + U[0].charAt(0).toUpperCase() + U[0].slice(1) + " " + toN + " — <b>" + lvl(s) + "</b>, примерно через " + w + " " + plural(w, W) + "</li>";
      });
      fin.innerHTML = "<p><b>Итог плана:</b> " + (above
        ? "по тесту ваш уровень (" + (r.cefr || "") + ") уже выше, чем этот курс. Пройдите его быстро как повторение, чтобы закрыть пробелы."
        : "если заниматься в таком темпе, примерно через " + weeks + " " + plural(weeks, W) + mo + " ваш уровень владения языком будет около <b>" + lvl(endSt) + "</b>.") + "</p>"
        + (ms.length > 1 && !above ? "<ul class='pl-ms'>" + ms.join("") + "</ul>" : "")
        + "<p class='notice-small'>Это ориентир, а не гарантия: многое зависит от регулярности, домашних заданий и живой практики. Проверить себя можно, пройдя тест на уровень ещё раз.</p>";
      c.appendChild(fin);
    }
    var r2 = el("div", "row pl-row");
    r2.appendChild(btn(g ? "Изменить цель" : "Выбрать цель", "small", function () { var d2 = load(storeKey) || d; d2.editGoal = 1; save(storeKey, d2); if (location.hash === "#test") { var ev; try { ev = new Event("hashchange"); } catch (e) { ev = document.createEvent("Event"); ev.initEvent("hashchange", true, true); } window.dispatchEvent(ev); } else location.hash = "#test"; }));
    if (r && planLines(r, stages, unit || "уроки").length) r2.appendChild(btn(d.adaptOff ? "Включить сокращения по тесту" : "Учиться без сокращений", "small", function () { d.adaptOff = !d.adaptOff; save(storeKey, d); var nc = programCard(document.createElement("div"), storeKey, stages, unit); c.replaceWith(nc); }));
    r2.appendChild(btn(r ? "Пройти тест снова" : "Пройти тест", "small", function () { location.hash = "#test"; }));
    c.appendChild(r2);
    box.appendChild(c); return c;
  }
  var pcss = ".pl-final{margin:14px 0 4px;padding:12px 14px;border:3px solid var(--ink,#111);background:#fff6c9}.pl-final p{margin:0 0 6px}.pl-ms{margin:4px 0 8px;padding-left:20px;line-height:1.5}.pl-goals{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0 16px}.pl-goal{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:4px;white-space:normal;line-height:1.25;min-height:76px}.pl-goal small{font-weight:500;font-size:12px;text-transform:none;letter-spacing:0;opacity:.8}.pl-goal.on{outline:3px solid currentColor;outline-offset:2px;filter:saturate(1.3)}.pl-goal.on b::before{content:'✓ '}.pl-mins{margin:6px 0 14px}.pl-steps{padding-left:20px;margin:8px 0}.pl-steps>li{margin:0 0 10px;line-height:1.45}.pl-goal-ls{list-style:none;padding-left:4px;margin:6px 0}.pl-goal-ls li{margin:3px 0}.pl-goal-ls li.on{opacity:.65}.pl-goal-line .btn{margin-left:6px}.node-goal{display:inline-block;margin-top:4px;font-size:10px;padding:1px 5px;border:2px solid currentColor;border-radius:2px}";
  var pst = document.createElement("style"); pst.textContent = pcss; (document.head || document.documentElement).appendChild(pst);
  window.LDCPlace = { mount: mount, shuffle: shuffle, adapt: adapt, planCard: planCard, stageOf: stageOf, setup: setup, goalOf: goalOf, goalLessons: goalLessons, goalName: goalName, programCard: programCard };
})();
;
/* ---- studio ---- */
/* Студия озвучки «Языки для чайников» — общая для всех курсов.
   Диктор записывает фразы в браузере. Записи хранятся на устройстве (IndexedDB) и сразу звучат в курсе.
   «Скачать архив» даёт папку audio/ с файлами и manifest.json (вместе с тем, что уже лежит на сайте).
   Режим «Запись подряд»: крупный текст, автостоп по тишине, автопереход к следующей фразе, горячие клавиши. */
(function () {
  function norm(t) { return String(t).trim().toLowerCase().replace(/[.!?…]+$/, ""); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }
  function bt(txt, cls, fn) { var b = el("button", "btn " + (cls || ""), txt); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }

  // ---------- хранилище ----------
  function db(name) {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) return rej(new Error("no idb"));
      var r = indexedDB.open(name, 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("clips"); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    });
  }
  function op(name, mode, fn) { return db(name).then(function (d) { return new Promise(function (res, rej) { var t = d.transaction("clips", mode); fn(t.objectStore("clips")); t.oncomplete = function () { res(); }; t.onerror = function () { rej(t.error); }; }); }); }
  function loadAll(name) {
    return db(name).then(function (d) { return new Promise(function (res) {
      var out = {}, c = d.transaction("clips", "readonly").objectStore("clips").openCursor();
      c.onsuccess = function () { var cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } else res(out); };
      c.onerror = function () { res(out); };
    }); }).catch(function () { return {}; });
  }

  // ---------- ZIP без сжатия ----------
  var CRC = (function () { var t = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u8) { var c = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    var enc = new TextEncoder(), parts = [], central = [], off = 0;
    files.forEach(function (f) {
      var name = enc.encode(f.name), d = f.data, crc = crc32(d);
      var h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
      h.setUint32(14, crc, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, name.length, true);
      parts.push(new Uint8Array(h.buffer), name, d);
      var c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), name); off += 30 + name.length + d.length;
    });
    var cs = central.reduce(function (a, x) { return a + x.length; }, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(central, [new Uint8Array(e.buffer)]), { type: "application/zip" });
  }
  function fname(prefix, k, type) {
    var h = 2166136261; for (var i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    var ext = /mp4|m4a|aac/.test(type) ? "m4a" : /ogg/.test(type) ? "ogg" : /mpeg|mp3/.test(type) ? "mp3" : "webm";
    return prefix + "_" + h.toString(16) + "." + ext;
  }
  function pickMime() {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
    return ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"].filter(function (m) { return MediaRecorder.isTypeSupported(m); })[0] || "";
  }

  // ---------- запись с индикатором громкости и автостопом по тишине ----------
  var SHARED = { stream: null };
  function getStream() {
    if (SHARED.stream && SHARED.stream.getAudioTracks().some(function (t) { return t.readyState === "live"; })) return Promise.resolve(SHARED.stream);
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (st) { SHARED.stream = st; return st; });
  }
  function releaseMic() { if (SHARED.stream) { SHARED.stream.getTracks().forEach(function (t) { t.stop(); }); SHARED.stream = null; } }
  window.addEventListener("hashchange", releaseMic); window.addEventListener("pagehide", releaseMic);
  function Recorder(onLevel) {
    var self = this;
    self.start = function (opts) {
      return getStream().then(function (stream) {
        var mime = pickMime(), mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream), chunks = [];
        self.mr = mr;
        var AC = window.AudioContext || window.webkitAudioContext, spoke = false, heard = 0, quietSince = 0, t0 = Date.now(), raf, ctx = null;
        if (AC) {
          try {
            ctx = new AC(); if (ctx.state === "suspended" && ctx.resume) ctx.resume();
            var an = ctx.createAnalyser(); an.fftSize = 512; ctx.createMediaStreamSource(stream).connect(an);
            var buf = new Uint8Array(an.fftSize);
            var tick = function () {
              an.getByteTimeDomainData(buf); var s2 = 0; for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; s2 += v * v; }
              var rms = Math.sqrt(s2 / buf.length); if (rms > heard) heard = rms; onLevel && onLevel(Math.min(1, rms * 6));
              var now = Date.now();
              if (rms > 0.04) { spoke = true; quietSince = 0; } else if (spoke && !quietSince) quietSince = now;
              if (opts.autoStop && spoke && quietSince && now - quietSince > 900 && mr.state === "recording") { mr.stop(); return; }
              if (now - t0 > 15000 && mr.state === "recording") { mr.stop(); return; }
              raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
          } catch (e) { ctx = null; }
        }
        return new Promise(function (res) {
          mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
          mr.onstop = function () {
            cancelAnimationFrame(raf); try { ctx && ctx.close(); } catch (e) {}
            onLevel && onLevel(0);
            // если анализатор ничего не слышал (так бывает в Safari), не считаем запись пустой
            res({ blob: new Blob(chunks, { type: mr.mimeType || mime || "audio/mp4" }), spoke: spoke || heard < 0.002 });
          };
          mr.start(1000);
        });
      });
    };
    self.stop = function () { if (self.mr && self.mr.state === "recording") self.mr.stop(); };
    self.busy = function () { return !!(self.mr && self.mr.state === "recording"); };
  }

  function render(box, cfg) {
    box.innerHTML = "";
    var h = el("h1", "h-pixel"); h.appendChild(el("span", "gold", "Студия озвучки")); box.appendChild(h);
    if (cfg.guide !== false) { var gl = el("p", "studio-guide", "<a class='btn small' href='" + (cfg.guide || "../dictor/index.html") + "' target='_blank' rel='noopener'>Инструкция для дикторов</a>"); box.appendChild(gl); }
    box.appendChild(el("p", "muted", "Здесь диктор записывает " + cfg.langName + " слова и фразы курса. Записи сразу звучат на этом устройстве вместо синтезатора, а после загрузки на GitHub — у всех."));
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      box.appendChild(el("p", "notice", "Этот браузер не умеет записывать звук. Откройте страницу в Chrome, Edge, Яндекс Браузере или Safari и разрешите микрофон.")); return;
    }
    var acc = cfg.accents ? (localStorage.getItem(cfg.db + "_acc") || cfg.accents[0][0]) : "";
    function key(t) { return (acc ? acc + "|" : "") + norm(t); }
    var REC = {}, SITE = {}, groups = cfg.groups(), all = [], seen = {};
    // Реплики диалогов: it.who = "A" / "B" (в казахском «А» / «Б»), it.prev — что сказал собеседник перед этим
    function role(it) { var w = String(it.who || "").toUpperCase(); return w === "А" ? "A" : w === "Б" ? "B" : w; }
    var byN = {};
    groups.forEach(function (g) { g.items = g.items.filter(function (it) { var n = norm(it.t); if (!n) return false; if (seen[n]) { var o = byN[n]; if (o && !o.who && it.who) { o.who = it.who; o.prev = it.prev; } return false; } seen[n] = 1; byN[n] = it; all.push(it); return true; }); });
    var hasWho = all.some(function (it) { return role(it); });
    var who = hasWho ? (localStorage.getItem(cfg.db + "_who") || "all") : "all";

    var top = el("div", "card studio-top");
    var stat = el("p", "pl-rec"); top.appendChild(stat);
    var row1 = el("div", "row studio-ctl");
    if (cfg.accents) {
      var accSel = el("select", "pg-field"); accSel.setAttribute("aria-label", "Акцент диктора");
      cfg.accents.forEach(function (a) { var o = el("option", null, "Акцент диктора: " + esc(a[1])); o.value = a[0]; if (a[0] === acc) o.selected = true; accSel.appendChild(o); });
      accSel.addEventListener("change", function () { acc = accSel.value; try { localStorage.setItem(cfg.db + "_acc", acc); } catch (e) {} draw(); });
      row1.appendChild(accSel);
    }
    var grpSel = el("select", "pg-field"); grpSel.setAttribute("aria-label", "Что записывать");
    grpSel.appendChild(Object.assign(el("option", null, "Все разделы"), { value: "-1" }));
    groups.forEach(function (g, i) { var o = el("option", null, esc(g.name)); o.value = String(i); grpSel.appendChild(o); });
    var fSel = el("select", "pg-field"); fSel.setAttribute("aria-label", "Показать");
    [["todo", "Только незаписанные"], ["all", "Все фразы"], ["done", "Только записанные"]].forEach(function (o) { var x = el("option", null, o[1]); x.value = o[0]; fSel.appendChild(x); });
    row1.appendChild(grpSel); row1.appendChild(fSel);
    var whoSel = null;
    if (hasWho) {
      whoSel = el("select", "pg-field"); whoSel.setAttribute("aria-label", "Чей голос");
      [["all", "Все голоса"], ["A", "Диктор A: реплики A + слова и фразы"], ["B", "Диктор B: только реплики B"], ["dlg", "Только диалоги (A и B)"]].forEach(function (o) { var x = el("option", null, o[1]); x.value = o[0]; if (o[0] === who) x.selected = true; whoSel.appendChild(x); });
      whoSel.addEventListener("change", function () { who = whoSel.value; try { localStorage.setItem(cfg.db + "_who", who); } catch (e) {} draw(); });
      row1.appendChild(whoSel);
    }
    top.appendChild(row1);
    var row2 = el("div", "row studio-ctl");
    var conv = bt("● Запись подряд", "primary", function () { conveyor(); });
    var dl = bt("Скачать архив записей", "", function () { download(false); });
    row2.appendChild(conv); row2.appendChild(dl);
    var canShare = false; try { canShare = !!(navigator.canShare && window.File && navigator.canShare({ files: [new File(["x"], "a.zip", { type: "application/zip" })] })); } catch (e) {}
    var sh = null; if (canShare) { sh = bt("Отправить архив (Telegram, почта…)", "primary", function () { download(true); }); row2.appendChild(sh); }
    top.appendChild(row2);
    top.appendChild(el("p", "notice-small", "Совет: поделите работу — каждый диктор выбирает свой раздел в списке «Все разделы» и записывает только его. Фразы, которые уже есть на сайте, отмечены и в «незаписанные» не попадают."));
    if (hasWho) top.appendChild(el("p", "notice-small", "Диалоги удобно записывать вдвоём: реплики помечены <span class='studio-who who-A'>A</span> и <span class='studio-who who-B'>B</span>. Выберите в списке «Чей голос» свою роль — каждый увидит только свои реплики, а под репликой будет написано, что перед ней сказал собеседник. Записи обоих дикторов потом просто присылайте в одном или в двух архивах."));
    box.appendChild(top);
    var list = el("div", "studio-list"); box.appendChild(list);
    var help = el("div", "card");
    help.innerHTML = "<h3>Как записывать быстрее</h3><ul class='pl-list'><li><b>«Запись подряд»</b>: фраза крупно на экране, запись останавливается сама, когда вы замолчали, и сразу открывается следующая. Руки свободны — удобно с телефона на подставке.</li><li>Клавиши: <b>Пробел</b> — запись / стоп, <b>→</b> — дальше, <b>←</b> — назад, <b>P</b> — прослушать, <b>R</b> — перезаписать.</li><li>Тихая комната, микрофон в 20–30 см. Говорите естественно, в обычном темпе, без «дикторской» интонации.</li><li><b>С телефона</b> (Safari, Яндекс, Chrome): разрешите микрофон, когда браузер спросит. Записывайте в «Запись подряд» — кнопки крупные, экран не гаснет. Чтобы сохранить работу, нажмите <b>«Отправить архив»</b> и выберите Telegram или почту.</li><li>Записи хранятся только в этом браузере, пока вы не отправите или не скачаете архив. На iPhone данные сайта могут стереться, если не заходить неделю, — отправляйте архив после каждой сессии.</li></ul>" +
      "<h3>Как выложить для всех</h3><ol class='pl-list'><li>«Скачать архив записей» → распакуйте → внутри папка <b>audio</b> (в ней уже и старые записи с сайта).</li><li>На github.com откройте папку курса (<b>" + esc(cfg.folder) + "</b>) → <b>Add file → Upload files</b> → перетащите папку <b>audio</b> целиком с компьютера.</li><li>Или пришлите архивы в чат: я объединю записи нескольких дикторов, переведу в mp3 и подключу.</li></ol>";
    box.appendChild(help);

    function isDone(it) { return !!(REC[key(it.t)] || SITE[key(it.t)]); }
    function counts() { var n = all.filter(isDone).length; stat.innerHTML = "Записано <b>" + n + "</b> из <b>" + all.length + "</b>" + (cfg.accents ? " · акцент: " + esc((cfg.accents.filter(function (a) { return a[0] === acc; })[0] || [])[1] || "") : ""); }
    function playBlob(b, cb) { try { var a = new Audio(URL.createObjectURL(b)); a.onended = cb || null; a.play().catch(function () { cb && cb(); }); } catch (e) { cb && cb(); } }
    function playItem(it, cb) { var r = REC[key(it.t)]; if (r) return playBlob(r.blob, cb); var s = SITE[key(it.t)]; if (s) { var a = new Audio(cfg.dir + s); a.onended = cb || null; a.play().catch(function () { cb && cb(); }); return; } cb && cb(); }
    function save(it, blob) {
      var k = key(it.t), v = { blob: blob, type: blob.type, text: it.t, acc: acc, date: Date.now() };
      return op(cfg.db, "readwrite", function (s) { s.put(v, k); }).then(function () {
        REC[k] = v; cfg.setLocal(k, blob); counts(); unsaved++;
        if (unsaved >= 25) { unsaved = 0; remind(); }
      }).catch(function () { REC[k] = v; cfg.setLocal(k, blob); counts(); warnStore(); });
    }
    function remove(it) { var k = key(it.t); return op(cfg.db, "readwrite", function (s) { s.delete(k); }).then(function () { delete REC[k]; cfg.setLocal(k, null); counts(); }); }
    var rec = new Recorder(), unsaved = 0;
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
    function warnStore() { if (box.querySelector(".studio-warn")) return; var w = el("p", "notice studio-warn", "Браузер не даёт сохранить записи на устройстве (так бывает в приватном режиме). Записи живут, пока открыта страница, — скачайте или отправьте архив до закрытия."); top.appendChild(w); }
    function remind() { var w = el("p", "notice", "Уже 25 новых записей. Сохраните их: «Отправить архив» или «Скачать архив». На iPhone браузер может стереть данные сайта, если не заходить на него неделю."); top.appendChild(w); setTimeout(function () { w.remove(); }, 12000); }
    function whoBadge(it, big) { var w = role(it); return w ? "<span class='studio-who who-" + w + "'>" + (big ? "Голос " : "") + esc(it.who) + "</span>" : ""; }
    function prevLine(it) { return it.prev ? "<small class='studio-prev'>Перед этим: <span lang='" + cfg.lang + "'>" + esc(it.prev) + "</span></small>" : ""; }
    function row(it) {
      var r = el("div", "studio-row" + (isDone(it) ? " done" : "") + (role(it) ? " who-row-" + role(it) : ""));
      r.appendChild(el("div", "studio-txt", "<b lang='" + cfg.lang + "'>" + whoBadge(it) + esc(it.t) + "</b>" + (it.hint ? "<i>" + esc(it.hint) + "</i>" : "") + (it.ru ? "<span>" + esc(it.ru) + "</span>" : "") + prevLine(it) + (SITE[key(it.t)] && !REC[key(it.t)] ? "<em>уже на сайте</em>" : "")));
      var b = el("div", "studio-btns");
      var tts = bt("Синтезатор", "small", function () { cfg.tts(it.t, tts, acc); }); b.appendChild(tts);
      var rb = bt("● Запись", "small primary"); b.appendChild(rb);
      var pl = bt("▶ Запись", "small", function () { playItem(it); }); pl.disabled = !isDone(it); b.appendChild(pl);
      var rm = bt("✕", "small", function () { remove(it).then(function () { r.classList.toggle("done", isDone(it)); rm.disabled = !REC[key(it.t)]; pl.disabled = !isDone(it); }); }); rm.title = "Удалить запись"; rm.disabled = !REC[key(it.t)]; b.appendChild(rm);
      rb.addEventListener("click", function () {
        if (rec.busy()) { rec.stop(); return; }
        rb.textContent = "■ Стоп"; rb.classList.add("rec-on");
        rec.start({ autoStop: false }).then(function (o) {
          rb.textContent = "● Запись"; rb.classList.remove("rec-on");
          if (o.blob.size < 1500 || !o.spoke) { alert("Запись получилась пустой — попробуйте ещё раз ближе к микрофону."); return; }
          save(it, o.blob).then(function () { r.classList.add("done"); pl.disabled = rm.disabled = false; playBlob(o.blob); });
        }).catch(function () { rb.textContent = "● Запись"; rb.classList.remove("rec-on"); alert("Нет доступа к микрофону. Разрешите микрофон для этого сайта в настройках браузера."); });
      });
      r.appendChild(b); return r;
    }
    function visible() {
      var gi = +grpSel.value, mode = fSel.value, out = [];
      var byWho = function (it) { var w = role(it); return who === "all" || (who === "A" ? w !== "B" : who === "B" ? w === "B" : !!w); };
      groups.forEach(function (g, i) { if (gi >= 0 && i !== gi) return; out.push({ g: g, items: g.items.filter(function (it) { return byWho(it) && (mode === "all" || (mode === "done" ? isDone(it) : !isDone(it))); }) }); });
      return out;
    }
    function draw() {
      list.innerHTML = ""; var shown = 0;
      visible().forEach(function (v) {
        if (!v.items.length) return;
        var det = el("details", "card studio-grp"); if (!shown) det.open = true;
        det.appendChild(el("summary", null, "<b>" + esc(v.g.name) + "</b> · " + v.g.items.filter(isDone).length + " / " + v.g.items.length));
        v.items.forEach(function (it) { det.appendChild(row(it)); }); list.appendChild(det); shown++;
      });
      if (!shown) list.appendChild(el("p", "notice", fSel.value === "todo" ? "В этом разделе всё записано! Скачайте архив." : "Пока пусто."));
      counts();
    }
    grpSel.addEventListener("change", draw); fSel.addEventListener("change", draw);

    // ---------- «Запись подряд» ----------
    function conveyor() {
      var queue = []; visible().forEach(function (v) { queue = queue.concat(v.items); });
      if (fSel.value === "all" || fSel.value === "done") queue = queue.filter(function (it) { return !isDone(it); }).length ? queue : queue;
      if (!queue.length) { alert("Нечего записывать: в выбранном разделе всё готово."); return; }
      var i = 0, auto = true, next = true;
      var ov = el("div", "studio-ov"), pane = el("div", "studio-pane"), lock = null;
      try { navigator.wakeLock && navigator.wakeLock.request("screen").then(function (l) { lock = l; }).catch(function () {}); } catch (e) {}
      ov.appendChild(pane); document.body.appendChild(ov); document.body.style.overflow = "hidden";
      var meter = el("div", "studio-meter"), fill = el("i"); meter.appendChild(fill);
      function close() { rec.stop(); try { lock && lock.release(); } catch (e) {} document.removeEventListener("keydown", keys); ov.remove(); document.body.style.overflow = ""; draw(); }
      function show() {
        var it = queue[i]; pane.innerHTML = "";
        var hd = el("div", "studio-ov-top"); hd.appendChild(el("span", null, (i + 1) + " / " + queue.length + (isDone(it) ? " · записано ✓" : ""))); hd.appendChild(bt("✕ Закрыть", "small", close)); pane.appendChild(hd);
        pane.appendChild(el("div", "studio-big", (role(it) ? whoBadge(it, true) + prevLine(it) : "") + "<b lang='" + cfg.lang + "'>" + esc(it.t) + "</b>" + (it.hint ? "<i>" + esc(it.hint) + "</i>" : "") + (it.ru ? "<span>" + esc(it.ru) + "</span>" : "")));
        pane.appendChild(meter);
        var c = el("div", "row studio-ov-btns");
        var rb = bt(rec.busy() ? "■ Стоп" : "● Записать", "primary studio-rec", toggle); c.appendChild(rb);
        c.appendChild(bt("▶", "", function () { playItem(it); }));
        c.appendChild(bt("Синтезатор", "", function () { cfg.tts(it.t, null, acc); }));
        c.appendChild(bt("← Назад", "", function () { if (i > 0) { i--; show(); } }));
        c.appendChild(bt("Дальше →", "", function () { go(); }));
        pane.appendChild(c);
        var o = el("div", "row studio-ov-opts");
        var a1 = el("label", null, "<input type='checkbox'" + (auto ? " checked" : "") + "> автостоп по тишине"); a1.firstChild.addEventListener("change", function (e) { auto = e.target.checked; }); o.appendChild(a1);
        var a2 = el("label", null, "<input type='checkbox'" + (next ? " checked" : "") + "> сразу следующая фраза"); a2.firstChild.addEventListener("change", function (e) { next = e.target.checked; }); o.appendChild(a2);
        pane.appendChild(o);
        pane.appendChild(el("p", "notice-small studio-keys", "Пробел — запись / стоп · → дальше · ← назад · P — прослушать · R — перезаписать"));
      }
      function go() { if (i < queue.length - 1) { i++; show(); } else { pane.innerHTML = ""; pane.appendChild(el("div", "studio-big", "<b>Готово!</b><span>Все фразы этого раздела записаны. Можно скачать архив.</span>")); pane.appendChild(bt("Закрыть", "primary", close)); } }
      function toggle() {
        if (rec.busy()) { rec.stop(); return; }
        var it = queue[i]; var b = pane.querySelector(".studio-rec"); if (b) { b.textContent = "■ Стоп"; b.classList.add("rec-on"); }
        rec.start({ autoStop: auto }).then(function (o) {
          if (o.blob.size < 1500 || !o.spoke) { show(); var p = el("p", "notice", "Не услышали голос — попробуйте ещё раз ближе к микрофону."); pane.appendChild(p); return; }
          save(it, o.blob).then(function () {
            if (next) { playBlob(o.blob); go(); }
            else { show(); playBlob(o.blob); }
          });
        }).catch(function () { show(); alert("Нет доступа к микрофону. Разрешите микрофон для этого сайта в настройках браузера."); });
      }
      rec = new Recorder(function (lv) { fill.style.width = Math.round(lv * 100) + "%"; });
      function keys(e) {
        if (e.target && /input|select|textarea/i.test(e.target.tagName)) return;
        if (e.code === "Space") { e.preventDefault(); toggle(); }
        else if (e.key === "ArrowRight") { e.preventDefault(); go(); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); if (i > 0) { i--; show(); } }
        else if (/^[pз]$/i.test(e.key)) playItem(queue[i]);
        else if (/^[rк]$/i.test(e.key)) { if (!rec.busy()) toggle(); }
        else if (e.key === "Escape") close();
      }
      document.addEventListener("keydown", keys);
      show();
    }

    function download(share) {
      var keys = Object.keys(REC); if (!keys.length && !Object.keys(SITE).length) { alert("Пока нет записей."); return; }
      dl.disabled = true; dl.textContent = "Собираю архив…"; if (sh) sh.disabled = true;
      var manifest = Object.assign({}, SITE), files = [], listTxt = [];
      Promise.all(keys.map(function (k) { return new Response(REC[k].blob).arrayBuffer().then(function (buf) { var n = fname(cfg.prefix, k, REC[k].type); manifest[k] = n; files.push({ name: "audio/" + n, data: new Uint8Array(buf) }); listTxt.push(n + "\t" + REC[k].text + (REC[k].acc ? "\t" + REC[k].acc : "")); }); }))
        .then(function () {
          files.push({ name: "audio/manifest.json", data: new TextEncoder().encode(JSON.stringify(manifest, null, 1)) });
          files.push({ name: "audio/список.txt", data: new TextEncoder().encode("Новые записи этого архива (старые с сайта остаются на сайте):\n" + listTxt.join("\n")) });
          var blob = zip(files), name = cfg.prefix + "-audio-" + new Date().toISOString().slice(0, 10) + ".zip";
          if (share) {
            var f = new File([blob], name, { type: "application/zip" });
            return navigator.share({ files: [f], title: "Записи диктора", text: "Архив записей для «Языки для чайников»" }).catch(function () {});
          }
          var url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
        }).then(function () { dl.disabled = false; dl.textContent = "Скачать архив записей"; if (sh) sh.disabled = false; });
    }
    Promise.all([loadAll(cfg.db), fetch(cfg.dir + "manifest.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })])
      .then(function (x) { REC = x[0]; SITE = x[1] || {}; draw(); });
  }

  window.LDCStudio = { render: render, loadAll: loadAll, norm: norm };
  // совместимость со старым именем в казахском курсе
  window.KZStudio = { loadAll: function () { return loadAll("ldc_kz_rec"); }, norm: norm, render: function (box, api) { render(box, { db: "ldc_kz_rec", prefix: "kk", lang: "kk", langName: "казахские", folder: "kazakh", dir: "audio/", groups: function () { return api.groups().map(function (g) { return { name: g.name, items: g.items.map(function (it) { return { who: it.who, prev: it.prev, t: it.kk, ru: it.ru, hint: it.hint }; }) }; }); }, tts: function (t, b) { api.tts(t, b); }, setLocal: api.setLocal }); } };
})();

/* стили студии (одинаковые для всех курсов) */
(function () {
  var css = ".studio-ctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:6px 0}.studio-ctl .pg-field{width:auto;min-width:0;max-width:100%;margin:0}" +
    ".studio-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;padding:10px 0;border-bottom:1px dashed rgba(0,0,0,.2)}" +
    ".studio-row.done .studio-txt b::after{content:' ✓';color:#1f8a3b}.studio-txt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 220px}" +
    ".studio-txt b{font-size:18px}.studio-txt i,.studio-big i{font-style:normal;font-size:13px;opacity:.7}.studio-txt span{font-size:14px;opacity:.75}.studio-txt em{font-style:normal;font-size:12px;color:#1f8a3b;font-weight:700}" +
    ".studio-btns{display:flex;flex-wrap:wrap;gap:6px}.studio-grp summary{cursor:pointer;padding:4px 0;font-size:16px}.studio-list{margin:14px 0}" +
    ".pl-level{display:flex;flex-direction:column;align-items:center;gap:2px;margin:0 0 14px;padding:14px;border:3px solid currentColor;text-align:center}.pl-level span{font-size:13px;text-transform:uppercase;letter-spacing:.06em;opacity:.75}.pl-level b{font-size:30px;line-height:1.15}.pl-gap{border-top:1px dashed #bbb;padding:6px 0}.pl-gap>summary{cursor:pointer;font-weight:700}.pl-gap-body{padding:6px 0 4px;font-size:14px;line-height:1.5}.pl-gap-body table{border-collapse:collapse;margin:4px 0}.pl-gap-body td,.pl-gap-body th{border:1px solid #ccc;padding:3px 6px}.err-item{border-top:2px dashed #c9c9c9;padding:10px 0;text-align:left}.err-item p{margin:4px 0;line-height:1.45}.err-q{font-weight:700}.err-you{color:#b3261e}.err-right{color:#1b7a32}.err-why{color:#444;font-size:14px}" +
    ".btn.rec-on{background:#d62828!important;color:#fff!important;animation:recpulse 1s steps(2) infinite}@keyframes recpulse{50%{opacity:.65}}" +
    ".studio-ov{position:fixed;top:0;right:0;bottom:0;left:0;z-index:90;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:14px}" +
    ".studio-pane{background:#fff;color:#111;border:4px solid #111;box-shadow:8px 8px 0 #111;width:min(720px,100%);max-height:100%;overflow:auto;padding:18px}" +
    ".studio-ov-top{display:flex;justify-content:space-between;align-items:center;gap:10px;font-weight:700;margin-bottom:10px}" +
    ".studio-big{display:flex;flex-direction:column;gap:8px;text-align:center;padding:24px 8px}.studio-big b{font-size:clamp(26px,6vw,44px);line-height:1.2}.studio-big span{font-size:18px;opacity:.75}" +
    ".studio-meter{height:12px;border:3px solid #111;margin:6px 0 14px;background:#f2f2f2}.studio-meter i{display:block;height:100%;width:0;background:#1f8a3b;transition:width .08s}" +
    ".studio-ov-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.studio-ov-btns .studio-rec{font-size:16px;padding:14px 22px}.studio-ov-opts{display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:center;margin:12px 0 4px;font-size:14px}" +
    "@media (hover:none){.studio-keys{display:none}}" + "@media (max-width:560px){.studio-ov{padding:0;align-items:stretch}.studio-pane{border-width:0;box-shadow:none;min-height:100%;padding:14px 12px calc(14px + env(safe-area-inset-bottom))}.studio-ov-btns .btn{flex:1 1 40%}.studio-ov-btns .studio-rec{flex:1 1 100%;font-size:18px;padding:20px}.studio-btns .btn{flex:1 1 auto}}" +
    ".studio-who{display:inline-block;min-width:1.6em;margin-right:8px;padding:1px 6px;border:2px solid #111;font-size:13px;font-weight:800;text-align:center;vertical-align:middle;color:#fff}.studio-who.who-A{background:#1d6fd6}.studio-who.who-B{background:#d6336c}" +
    ".studio-row.who-row-A{border-left:6px solid #1d6fd6;padding-left:10px}.studio-row.who-row-B{border-left:6px solid #d6336c;padding-left:10px}.studio-prev{font-size:13px;opacity:.75}" +
    ".studio-big .studio-who{align-self:center;font-size:16px;padding:4px 12px}.studio-big .studio-prev{font-size:15px}" +
    ".studio-ov-opts input{-webkit-appearance:checkbox;appearance:auto;width:18px;height:18px;vertical-align:middle;margin-right:6px}";
  var s = document.createElement("style"); s.textContent = css; (document.head || document.documentElement).appendChild(s);
})();
;
