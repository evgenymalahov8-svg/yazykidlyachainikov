/* «Лавка Чайника» — уютная игра-симулятор (лавка + огород, в духе Stardew Valley и Probably Stolen),
   где язык учится как в Chants of Sennaar: покупатели говорят только по-английски, смысл слов
   нужно понять по ситуации, а догадки подтвердить в блокноте.
   Подключение: LDCShop.mount(view, api), api = { speak, srsAdd, addXp, saveAll, toast, known(word) }.
   Состояние: localStorage "en_v1_shop". */
(function () {
  "use strict";
  var KEY = "en_v1_shop";

  // ---------- данные ----------
  // pic, ru, pl (множ. число; null — неисчисляемое), color, buy (цена закупки на рынке), sell, crop: [дней роста, цена семян, урожай], tier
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
  var NUMPIC = ["", "●", "●●", "●●●", "●●●●", "●●●●●"];
  // смысл слов-не-предметов (картинки для блокнота)
  var WORDPIC = { one: NUMPIC[1], two: NUMPIC[2], three: NUMPIC[3], four: NUMPIC[4], five: NUMPIC[5], hello: "👋", please: "🙏", "thank you": "😊🙏", "have you got": "❓📦", something: "❓", red: "🟥", green: "🟩", yellow: "🟨", orange: "🟧", sorry: "😔" };
  var WORDRU = { one: "один", two: "два", three: "три", four: "четыре", five: "пять", hello: "привет, здравствуйте", please: "пожалуйста", "thank you": "спасибо", "have you got": "у вас есть…?", something: "что-нибудь", red: "красный", green: "зелёный", yellow: "жёлтый", orange: "оранжевый", sorry: "извините" };
  // страницы блокнота: открываются, когда каждое слово встретилось в удачной сделке
  var PAGES = [
    { t: "Первые покупатели", w: ["apple", "bread", "milk", "please"] },
    { t: "Счёт", w: ["one", "two", "three", "hello"] },
    { t: "Утро в лавке", w: ["egg", "tea", "thank you", "have you got"] },
    { t: "С огорода", w: ["tomato", "carrot", "potato", "red"] },
    { t: "Деликатесы", w: ["cheese", "fish", "coffee", "orange"] },
    { t: "Лето", w: ["strawberry", "cucumber", "corn", "green"] },
    { t: "Праздник", w: ["cake", "four", "five", "yellow", "something"] }
  ];
  var FOLK = [["👩‍🦰", "Anna"], ["👨‍🦳", "Mr Brown"], ["👧", "Lily"], ["🧔", "Tom"], ["👵", "Mrs Green"], ["👨‍🍳", "Chef Max"], ["🧑‍🎓", "Sam"], ["👩‍🌾", "Rosa"], ["👮", "Officer Bell"], ["🧕", "Aisha"]];
  var RENT_EVERY = 7;

  // ---------- состояние ----------
  function fresh() {
    return { day: 1, coins: 15, rep: 0, debt: 0, inv: { apple: 3, bread: 3, milk: 2 }, seeds: { apple: 2 }, plots: [null, null, null, null, null, null],
      seen: {}, solved: {}, picks: {}, tries: {}, queue: [], served: 0, todayCoins: 0, todayWords: [], tab: "shop", intro: false, cur: null };
  }
  var S = null, API = null, root = null;
  function load() { try { var r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- утилиты ----------
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bt(text, cls, fn) { var b = el("button", "btn" + (cls ? " " + cls : "")); b.type = "button"; b.textContent = text; if (fn) b.addEventListener("click", fn); return b; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = rnd(i + 1), t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
  function solvedWord(w) { for (var i = 0; i < PAGES.length; i++) if (S.solved[i] && PAGES[i].w.indexOf(w) >= 0) return true; return false; }
  function picOf(w) { return ITEMS[w] ? ITEMS[w].pic : WORDPIC[w] || "?"; }
  function ruOf(w) { return ITEMS[w] ? ITEMS[w].ru : WORDRU[w] || ""; }
  function tier() { var n = Object.keys(S.solved).length; return n >= 4 ? 3 : n >= 2 ? 2 : 1; }
  function maxNum() { return tier() >= 3 || S.solved[6] ? 5 : 3; }
  function itemsOfTier() { var t = tier(); return Object.keys(ITEMS).filter(function (k) { return ITEMS[k].tier <= t; }); }
  function stock() { var n = 0; Object.keys(S.inv).forEach(function (k) { n += S.inv[k] || 0; }); return n; }
  function rentDue() { return RENT_EVERY - ((S.day - 1) % RENT_EVERY); }
  function rentSum() { return 15 + 5 * Math.floor((S.day - 1) / RENT_EVERY); }

  // ---------- покупатели ----------
  function makeRequest() {
    var items = itemsOfTier(), t = tier(), have = items.filter(function (k) { return S.inv[k] > 0; });
    var src = have.length && Math.random() < 0.8 ? have : items;
    var it = pick(src), I = ITEMS[it], folk = pick(FOLK), words = [], text, want = {}, none = false, color = null;
    var hi = Math.random() < 0.4;
    if (hi) words.push("hello");
    var kind = rnd(t >= 2 ? 5 : 3);
    if (kind === 2) { // Have you got any …?
      text = "Have you got any " + (I.pl || it) + "?"; words.push("have you got", it);
      if (S.inv[it] > 0) want[it] = 1; else none = true;
    } else if (kind === 3 && t >= 2) { // Something red, please.
      var cols = {}; items.forEach(function (k) { if (ITEMS[k].color) cols[ITEMS[k].color] = 1; });
      color = pick(Object.keys(cols).filter(function (c) { return t >= 3 || c === "red" || c === "orange"; }));
      text = "Something " + color + ", please."; words.push("something", color, "please"); want = null;
    } else if (kind === 4 && t >= 2) { // two items
      var it2 = pick(items.filter(function (k) { return k !== it; })), n = I.pl ? 1 + rnd(2) : 1;
      text = (n > 1 ? NUM[n] + " " + I.pl : (I.pl ? "One " + it : cap(it))) + " and " + (ITEMS[it2].pl ? "one " + it2 : it2) + ", please.";
      want[it] = n; want[it2] = 1; words.push(it, it2, "please"); if (I.pl) words.push(NUM[n]);
    } else {
      var k = I.pl ? 1 + rnd(maxNum()) : 1;
      text = I.pl ? cap(NUM[k]) + " " + (k > 1 ? I.pl : it) + ", please." : cap(it) + ", please.";
      want[it] = k; words.push(it, "please"); if (I.pl) words.push(NUM[k]);
    }
    text = cap(text); if (hi) text = "Hello! " + text;
    return { who: folk, text: text, want: want, none: none, color: color, words: words, patience: 3, tray: {} };
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function dayCustomers() { return 4 + tier(); }

  // разметка реплики: подчеркнуть слова, которые ещё не подтверждены в блокноте
  var ALLW = Object.keys(ITEMS).concat(Object.keys(WORDPIC));
  ALLW.forEach(function (k) { if (ITEMS[k] && ITEMS[k].pl) ALLW.push(ITEMS[k].pl); });
  var RE = new RegExp("\\b(" + ALLW.sort(function (a, b) { return b.length - a.length; }).join("|") + ")\\b", "gi");
  function baseWord(w) { w = w.toLowerCase(); for (var k in ITEMS) if (ITEMS[k].pl === w) return k; return w; }
  function lineHtml(text) {
    return esc(text).replace(RE, function (m) {
      var b = baseWord(m), ok = solvedWord(b);
      return "<button type='button' class='sh-w" + (ok ? " ok" : "") + "' data-w='" + esc(m) + "' data-b='" + esc(b) + "'>" + m + "</button>";
    });
  }
  function bindWords(box) {
    box.querySelectorAll(".sh-w").forEach(function (b) {
      b.addEventListener("click", function () {
        API.speak(b.dataset.w);
        var bw = b.dataset.b;
        API.toast(solvedWord(bw) ? b.dataset.w + " — " + ruOf(bw) : "«" + b.dataset.w + "» — ещё не разгадано. Догадайтесь по ситуации, потом подтвердите в блокноте.", 2600);
      });
    });
  }

  // ---------- экран ----------
  function mount(view, api) {
    API = api; root = view; S = load() || fresh();
    if (!S.intro) return intro();
    render();
  }
  function intro() {
    root.innerHTML = "";
    var c = el("div", "card sh-intro");
    c.appendChild(el("h3", null, "🫖 Лавка Чайника"));
    c.appendChild(el("p", null, "Вы унаследовали маленькую лавку с огородом в английской деревушке. Местные говорят только по-английски, а вы пока не знаете ни слова."));
    c.appendChild(el("p", null, "<b>Как играть:</b> 🏪 днём обслуживайте покупателей — слушайте, что они просят, и кладите товары на прилавок. Если не поняли, они подскажут жестами. 🌱 Сажайте и поливайте огород, 🧺 закупайте товары на рынке (там подписи только по-английски!). 📒 Когда слово встретится в удачной сделке, его можно разгадать в блокноте. 🌙 Вечером ложитесь спать — наступит новый день. Раз в неделю нужно платить аренду."));
    c.appendChild(el("p", "notice-small", "Новые товары и покупатели появляются, когда вы подтверждаете страницы блокнота."));
    c.appendChild(bt("Открыть лавку", "primary", function () { S.intro = true; save(); render(); }));
    root.appendChild(c);
  }
  function render() {
    root.innerHTML = "";
    var hud = el("div", "sh-hud");
    hud.innerHTML = "<span>📅 День " + S.day + "</span><span>🪙 " + S.coins + "</span><span title='Репутация'>⭐ " + S.rep + "</span><span>🏠 Аренда " + rentSum() + " 🪙 через " + rentDue() + " дн." + (S.debt ? " · долг " + S.debt : "") + "</span>";
    root.appendChild(hud);
    var tabs = el("div", "sh-tabs");
    var ready = PAGES.filter(function (p, i) { return !S.solved[i] && pageReady(i); }).length;
    [["shop", "🏪 Лавка"], ["garden", "🌱 Огород"], ["market", "🧺 Рынок"], ["book", "📒 Блокнот" + (ready ? " (" + ready + ")" : "")], ["night", "🌙 Спать"]].forEach(function (t) {
      tabs.appendChild(bt(t[1], "small" + (S.tab === t[0] ? " primary" : ""), function () { S.tab = t[0]; save(); render(); }));
    });
    root.appendChild(tabs);
    var box = el("div", "sh-box"); root.appendChild(box);
    ({ shop: viewShop, garden: viewGarden, market: viewMarket, book: viewBook, night: viewNight })[S.tab](box);
  }

  // ---- лавка ----
  function viewShop(box) {
    if (!S.cur && S.served < dayCustomers()) { S.cur = makeRequest(); save(); var said = S.cur.text; setTimeout(function () { API.speak(said); }, 250); }
    if (!S.cur) {
      var c0 = el("div", "card"); c0.appendChild(el("h3", null, "На сегодня всё"));
      c0.appendChild(el("p", null, "Покупатели на сегодня закончились. Загляните в огород и на рынок, разгадайте слова в блокноте, а потом ложитесь спать."));
      c0.appendChild(bt("🌙 Закончить день", "primary", function () { S.tab = "night"; render(); })); box.appendChild(c0); return;
    }
    var C = S.cur, c = el("div", "card sh-counter");
    c.appendChild(el("p", "notice-small", "Покупатель " + (S.served + 1) + " из " + dayCustomers() + " · терпение " + "❤️".repeat(C.patience)));
    var row = el("div", "sh-cust");
    row.appendChild(el("span", "sh-face", C.who[0]));
    var bub = el("div", "sh-bub"); bub.lang = "en"; bub.innerHTML = "<small>" + esc(C.who[1]) + "</small>" + lineHtml(C.text);
    if (C.hint) bub.appendChild(el("div", "sh-think", "💭 " + C.hint));
    row.appendChild(bub);
    var pb = bt("▶", "small", function () { API.speak(C.text); }); pb.setAttribute("aria-label", "Послушать"); row.appendChild(pb);
    c.appendChild(row); bindWords(bub);
    var trayBox = el("div", "sh-tray"); var tk = Object.keys(C.tray).filter(function (k) { return C.tray[k] > 0; });
    trayBox.appendChild(el("b", null, "Прилавок: "));
    if (!tk.length) trayBox.appendChild(el("span", "muted", "пусто — нажмите на товар ниже"));
    tk.forEach(function (k) { var b = bt(ITEMS[k].pic + " ×" + C.tray[k], "small sh-it", function () { C.tray[k]--; S.inv[k] = (S.inv[k] || 0) + 1; save(); render(); }); b.setAttribute("aria-label", "Убрать с прилавка"); trayBox.appendChild(b); });
    c.appendChild(trayBox);
    var r = el("div", "row");
    r.appendChild(bt("Отдать покупателю", "primary", function () { give(false); }));
    r.appendChild(bt("Такого нет 🤷", "small", function () { give(true); }));
    c.appendChild(r);
    var fb = el("p", "sh-fb" + (C.fbBad ? " bad" : C.fb ? " ok" : ""), C.fb ? esc(C.fb) : ""); fb.setAttribute("aria-live", "polite"); c.appendChild(fb);
    box.appendChild(c);
    var inv = el("div", "card"); inv.appendChild(el("h3", null, "Ваши товары"));
    var g = el("div", "sh-grid"), any = false;
    Object.keys(ITEMS).forEach(function (k) {
      if (!S.inv[k]) return; any = true;
      var b = bt(ITEMS[k].pic + " " + S.inv[k], "sh-it", function () { S.inv[k]--; C.tray[k] = (C.tray[k] || 0) + 1; save(); render(); });
      b.setAttribute("aria-label", "Положить на прилавок" + (solvedWord(k) ? ": " + k : ""));
      g.appendChild(b);
    });
    if (!any) g.appendChild(el("p", "muted", "Товаров нет: соберите урожай в огороде или купите на рынке."));
    inv.appendChild(g); box.appendChild(inv);
  }
  function give(none) {
    var C = S.cur, tray = C.tray, keys = Object.keys(tray).filter(function (k) { return tray[k] > 0; }), ok = false, why = "";
    if (none) {
      var lack = C.want === null ? !Object.keys(ITEMS).some(function (k) { return ITEMS[k].color === C.color && (S.inv[k] || 0) + (tray[k] || 0) > 0; })
        : Object.keys(C.want).some(function (k) { return (S.inv[k] || 0) + (tray[k] || 0) < C.want[k]; });
      ok = C.none || lack; if (ok) C.none = true; if (!ok) why = C.want === null ? "«Something…» — мне подойдёт что-нибудь, что у вас есть." : "Но у вас же это есть, я вижу на полке!";
    } else if (C.none) {
      why = "Я спрашивал(а), есть ли это у вас. Если нет — так и скажите (кнопка «Такого нет»).";
    } else if (C.want === null) {
      var cnt = keys.reduce(function (s, k) { return s + tray[k]; }, 0);
      ok = cnt === 1 && ITEMS[keys[0]].color === C.color;
      if (!ok) why = cnt !== 1 ? "Мне нужна одна вещь." : "Нет-нет, другого цвета.";
    } else {
      ok = keys.length === Object.keys(C.want).length && keys.every(function (k) { return tray[k] === C.want[k]; });
      if (!ok) {
        var wrongItem = keys.some(function (k) { return !C.want[k]; }) || Object.keys(C.want).some(function (k) { return !tray[k]; });
        why = wrongItem ? "Нет, не то." : "Не столько.";
      }
    }
    if (ok) {
      var pay = 0; keys.forEach(function (k) { pay += ITEMS[k].sell * tray[k]; });
      if (C.patience === 3) pay += 1;
      S.coins += pay; S.todayCoins += pay; S.rep += C.patience === 3 ? 1 : 0;
      C.words.concat(["thank you"]).forEach(function (w) { S.seen[w] = (S.seen[w] || 0) + 1; if (S.todayWords.indexOf(w) < 0) S.todayWords.push(w); });
      if (C.none) S.seen.sorry = (S.seen.sorry || 0) + 1;
      var bye = C.none ? "Oh, sorry. Thank you anyway!" : "Thank you! Goodbye!";
      API.speak(bye); API.addXp(2); API.saveAll();
      API.toast(C.who[0] + " " + bye + (pay ? "  +" + pay + " 🪙" : ""), 2400);
      S.served++; S.cur = null; save(); render(); return;
    }
    // ошибка: товары возвращаются на полку, покупатель подсказывает
    keys.forEach(function (k) { S.inv[k] = (S.inv[k] || 0) + tray[k]; });
    C.tray = {}; C.patience--;
    if (C.patience <= 0) {
      API.toast(C.who[0] + " 😞 Покупатель ушёл без покупки. Он хотел: " + wantPic(C), 4200);
      S.rep = Math.max(0, S.rep - 1); S.served++; S.cur = null; save(); render(); return;
    }
    C.fb = C.who[1] + ": " + why + (C.patience === 1 ? " (Он показывает руками: " + wantPic(C) + ")" : "");
    C.fbBad = true;
    if (C.patience === 1) C.hint = wantPic(C);
    API.speak(C.none ? "No, no." : "No, no. " + C.text.replace(/^Hello! /, ""));
    save(); render();
  }
  function wantPic(C) {
    if (C.none) return "❓📦 → 🤷";
    if (C.want === null) return { red: "🟥", green: "🟩", yellow: "🟨", orange: "🟧" }[C.color] + " ×1";
    return Object.keys(C.want).map(function (k) { return ITEMS[k].pic.repeat(C.want[k]); }).join(" + ");
  }

  // ---- огород ----
  function viewGarden(box) {
    var c = el("div", "card"); c.appendChild(el("h3", null, "Огород"));
    c.appendChild(el("p", "notice-small", "Нажмите на пустую грядку, чтобы посадить семена, на растущую — чтобы полить. Политые растения подрастают за ночь."));
    var sk = Object.keys(S.seeds).filter(function (k) { return S.seeds[k] > 0; });
    var sel = S.seedSel && S.seeds[S.seedSel] > 0 ? S.seedSel : sk[0];
    var sr = el("div", "row"); sr.appendChild(el("b", null, "Семена: "));
    if (!sk.length) sr.appendChild(el("span", "muted", "нет — купите на рынке 🧺"));
    sk.forEach(function (k) { sr.appendChild(bt("🌱 " + (solvedWord(k) ? k : "?") + " " + ITEMS[k].pic + " ×" + S.seeds[k], "small" + (k === sel ? " primary" : ""), function () { S.seedSel = k; save(); render(); })); });
    c.appendChild(sr);
    var g = el("div", "sh-plots");
    S.plots.forEach(function (p, i) {
      var b;
      if (!p) b = bt("➕ посадить", "sh-plot empty", function () { if (!sel) { API.toast("Сначала купите семена на рынке."); return; } S.seeds[sel]--; S.plots[i] = { c: sel, g: 0, w: false }; save(); render(); });
      else {
        var I = ITEMS[p.c], ripe = p.g >= I.crop[0];
        b = bt(ripe ? I.pic + I.pic + " собрать!" : (p.g === 0 ? "🌱" : "🌿") + (p.w ? " 💧 полито" : " полить"), "sh-plot" + (ripe ? " ripe" : p.w ? " wet" : ""), function () {
          if (ripe) { var n = I.crop[2]; S.inv[p.c] = (S.inv[p.c] || 0) + n; S.plots[i] = null; API.toast("Урожай: " + I.pic + " ×" + n); }
          else if (!p.w) p.w = true; else API.toast("Уже полито. Растению нужно " + (I.crop[0] - p.g) + " ноч(и).");
          save(); render();
        });
      }
      g.appendChild(b);
    });
    c.appendChild(g); box.appendChild(c);
  }

  // ---- рынок ----
  function viewMarket(box) {
    var c = el("div", "card"); c.appendChild(el("h3", null, "Рынок"));
    c.appendChild(el("p", "notice-small", "Здесь всё подписано по-английски. Не знаете слово? Купите — и увидите, что это. Товары нового уровня появляются, когда вы разгадываете блокнот."));
    var g = el("div", "sh-market");
    itemsOfTier().forEach(function (k) {
      var I = ITEMS[k], known = solvedWord(k) || S["met_" + k];
      if (I.buy) g.appendChild(stall(k, known ? I.pic : "📦", I.buy, function () { S.inv[k] = (S.inv[k] || 0) + 1; S["met_" + k] = 1; }));
      if (I.crop) g.appendChild(stall(k + " seeds", known ? "🌱" + I.pic : "🌱", I.crop[1], function () { S.seeds[k] = (S.seeds[k] || 0) + 1; S["met_" + k] = 1; }));
    });
    c.appendChild(g); box.appendChild(c);
  }
  function stall(name, pic, price, fn) {
    var d = el("div", "sh-stall");
    var nm = el("b", null, esc(name)); nm.lang = "en"; d.appendChild(el("span", "sh-pic", pic)); d.appendChild(nm);
    var r = el("div", "row");
    r.appendChild(bt("▶", "small", function () { API.speak(name); }));
    r.appendChild(bt("Купить · " + price + " 🪙", "small", function () {
      if (S.coins < price) { API.toast("Не хватает монет."); return; }
      S.coins -= price; fn(); save(); render();
    }));
    d.appendChild(r); return d;
  }

  // ---- блокнот ----
  function pageReady(i) { return PAGES[i].w.every(function (w) { return S.seen[w] > 0; }); }
  function viewBook(box) {
    PAGES.forEach(function (P, i) {
      var c = el("div", "card sh-page"), solved = !!S.solved[i], ready = pageReady(i);
      c.appendChild(el("h3", null, (solved ? "✓ " : ready ? "✏️ " : "🔒 ") + "Страница " + (i + 1) + ". " + P.t));
      if (!solved && !ready) {
        c.appendChild(el("p", "muted", "Слова: " + P.w.map(function (w) { return S.seen[w] ? "<b lang='en'>" + esc(w) + "</b>" : "???"; }).join(", ") + ". Страница откроется, когда каждое слово встретится в удачной сделке."));
        box.appendChild(c); return;
      }
      var picks = S.picks[i] = S.picks[i] || {};
      var pics = P.w.map(picOf), other = PAGES[(i + 1) % PAGES.length].w.map(picOf).filter(function (p) { return pics.indexOf(p) < 0; }).slice(0, 2);
      var ord = S["ord" + i] || (S["ord" + i] = shuffle(pics.concat(other)));
      var g = el("div", "g-slots"), act = S["act" + i] || P.w[0];
      P.w.forEach(function (w) {
        var s = el("button", "g-slot" + (!solved && act === w ? " act" : "")); s.type = "button";
        var b = el("b", null, esc(w)); b.lang = "en"; s.appendChild(b);
        s.appendChild(el("span", "g-pic", solved ? picOf(w) : picks[w] || "?"));
        if (solved) s.appendChild(el("small", null, esc(ruOf(w))));
        s.addEventListener("click", function () { API.speak(w); if (!solved) { S["act" + i] = w; save(); render(); } });
        g.appendChild(s);
      });
      c.appendChild(g);
      if (!solved) {
        var pal = el("div", "g-pal");
        ord.forEach(function (pc) {
          pal.appendChild(bt(pc, "g-opt", function () {
            Object.keys(picks).forEach(function (k) { if (picks[k] === pc) picks[k] = ""; });
            picks[act] = pc;
            var nx = P.w.filter(function (w) { return !picks[w]; })[0]; S["act" + i] = nx || act; save(); render();
          }));
        });
        c.appendChild(pal);
        var all = P.w.every(function (w) { return picks[w]; }), fb = el("p", "g-fb");
        var ck = bt("Проверить страницу", "primary", function () {
          var ok = P.w.filter(function (w) { return picks[w] === picOf(w); }).length;
          if (ok === P.w.length) {
            S.solved[i] = true; S.coins += 10; P.w.forEach(function (w) { if (API.known(w)) API.srsAdd(w); });
            API.addXp(10); API.saveAll(); save();
            API.toast("Страница разгадана! +10 🪙" + (tier() > 1 && Object.keys(S.solved).length % 2 === 0 ? " На рынке появились новые товары!" : ""), 3500); render(); return;
          }
          S.tries[i] = (S.tries[i] || 0) + 1; save();
          fb.className = "g-fb bad"; fb.textContent = "Верно " + ok + " из " + P.w.length + ". Вспомните, что просили покупатели и что их порадовало." + (S.tries[i] >= 2 ? " Подсказка: нажмите на подчёркнутое слово у покупателя — он ещё раз его произнесёт." : "");
        });
        ck.disabled = !all; c.appendChild(ck); c.appendChild(fb);
      }
      box.appendChild(c);
    });
  }

  // ---- ночь ----
  function viewNight(box) {
    var c = el("div", "card"); c.appendChild(el("h3", null, "Конец дня " + S.day));
    var left = dayCustomers() - S.served;
    c.appendChild(el("p", null, "Заработано сегодня: " + S.todayCoins + " 🪙. Встреченные слова: " + (S.todayWords.length ? "<span lang='en'>" + S.todayWords.map(esc).join(", ") + "</span>" : "пока нет") + "."));
    if (left > 0) c.appendChild(el("p", "notice-small", "В лавке ещё ждут покупатели: " + left + ". Если лечь спать, они уйдут."));
    var ready = PAGES.filter(function (p, i) { return !S.solved[i] && pageReady(i); }).length;
    if (ready) c.appendChild(el("p", "notice-small", "В блокноте можно разгадать страниц: " + ready + "."));
    if (rentDue() === 1) c.appendChild(el("p", "notice-small", "Завтра утром — аренда: " + rentSum() + " 🪙."));
    c.appendChild(bt("🌙 Лечь спать", "primary", sleep));
    box.appendChild(c);
  }
  function sleep() {
    var rentNow = rentDue() === 1, rent = rentSum();
    S.plots.forEach(function (p) { if (p && p.w) { p.g++; p.w = false; } });
    S.day++; S.served = 0; S.cur = null; S.todayCoins = 0; S.todayWords = []; S.tab = "shop";
    if (rentNow) {
      var pay = Math.min(S.coins, rent + S.debt); S.coins -= pay; S.debt = rent + S.debt - pay;
      API.toast(S.debt ? "Аренда: заплачено " + pay + " 🪙, долг " + S.debt + " 🪙. Хозяйка подождёт, но не забывайте!" : "Аренда оплачена: " + pay + " 🪙. Лавка ваша ещё на неделю!", 4500);
    } else if (S.debt && S.coins > 0) { var p2 = Math.min(S.coins, S.debt); S.coins -= p2; S.debt -= p2; }
    save(); render(); window.scrollTo(0, 0);
  }

  window.LDCShop = { mount: mount, reset: function () { S = fresh(); save(); }, _state: function () { return S; } };
})();
