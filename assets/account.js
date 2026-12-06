/* «Языки для чайников»: аккаунты и синхронизация прогресса между устройствами (Firebase).
   - Вход: Google или почта + пароль. Учиться можно только после входа (страницы курсов, профиль, дикторы).
   - Синхронизация: всё, что курсы хранят в localStorage (kz_v3_*, en_v1_*, es_v1_*, de_v1_*, ldc_*),
     лежит в Firestore: users/{uid}/data/{курс} → items: { ключ: { v: значение, t: время } }.
     По каждому ключу побеждает более свежая запись. При входе и при открытии страницы данные
     сначала берутся с сервера, потом страница работает как обычно, а изменения отправляются раз в несколько секунд.
   - Пока в assets/firebase-config.js нет настроек (null), модуль ничего не делает и сайт работает как раньше. */
(function () {
  "use strict";
  var CFG = window.LDC_FIREBASE;
  if (!CFG || !CFG.apiKey || typeof Storage === "undefined") { window.LDCAccount = { configured: false }; return; }

  var VER = (CFG.sdkVersion || "12.15.0"), BASE = "https://www.gstatic.com/firebasejs/" + VER + "/";
  var path = location.pathname, SUB = /\/(kazakh|english|spanish|german|profile|dictor|support|languages)\//.exec(path);
  var ROOT = SUB ? "../" : "", PAGE = SUB ? SUB[1] : "home";
  var PROTECTED = /^(kazakh|english|spanish|german|profile|dictor)$/.test(PAGE);
  // Гостевой режим: учиться без аккаунта; прогресс хранится только в этом браузере. Страница профиля всегда предлагает вход.
  var GUEST = "ldc_guest";
  function isGuest() { try { return window.localStorage.getItem(GUEST) === "1"; } catch (e) { return false; } }
  var GATED = PROTECTED && !(PAGE !== "profile" && isGuest());
  var SYNC = /^(kz_v3|en_v1|es_v1|de_v1|ldc)_/;
  var SKIP = /(_probe|_broken|_acc|_rec)$|^ldc_arrive$|^ldcCheck|^ldc_sync/;
  var META = "ldc_sync_meta", LASTUID = "ldc_sync_uid", PUSH_MS = 8000;
  var LS = window.localStorage, SP = Storage.prototype, nSet = SP.setItem, nRem = SP.removeItem, nGet = SP.getItem;
  var F = null, user = null, pulled = false, applying = false, dirty = {}, timer = null, gateEl = null, statusCb = [];

  // ---------- учёт локальных изменений ----------
  function tracked(k) { return SYNC.test(k) && !SKIP.test(k); }
  function prefixOf(k) { var m = SYNC.exec(k); return m ? m[1] : "ldc"; }
  function meta() { try { return JSON.parse(nGet.call(LS, META) || "{}") || {}; } catch (e) { return {}; } }
  function setMeta(m) { try { nSet.call(LS, META, JSON.stringify(m)); } catch (e) {} }
  function touch(k) {
    var m = meta();
    // до загрузки с сервера запись страницы не получает новое время: это могут быть значения по умолчанию
    // или старое состояние этого устройства — тогда более свежие данные с сервера победят
    m[k] = pulled ? Date.now() : (m[k] || 1);
    setMeta(m); dirty[k] = 1; schedule();
  }
  SP.setItem = function (k, v) {
    k = String(k);
    var same = this === LS && tracked(k) && nGet.call(LS, k) === String(v);
    var r = nSet.apply(this, arguments);
    if (this === LS && !applying && !same && tracked(k)) touch(k);
    return r;
  };
  SP.removeItem = function (k) {
    k = String(k);
    var had = this === LS && tracked(k) && nGet.call(LS, k) !== null;
    var r = nRem.apply(this, arguments);
    if (this === LS && !applying && had) touch(k);
    return r;
  };
  function schedule() { if (!user || !pulled) return; clearTimeout(timer); timer = setTimeout(push, PUSH_MS); }

  // ---------- Firebase ----------
  function loadFirebase() {
    if (F) return Promise.resolve(F);
    return Promise.all([import(BASE + "firebase-app.js"), import(BASE + "firebase-auth.js"), import(BASE + "firebase-firestore.js")]).then(function (m) {
      var app = m[0].initializeApp(CFG), A = m[1], D = m[2];
      F = { A: A, D: D, auth: A.getAuth(app), db: D.getFirestore(app) };
      return F;
    });
  }
  function dataCol() { return F.D.collection(F.db, "users", user.uid, "data"); }

  function pull() {
    return F.D.getDocs(dataCol()).then(function (snap) {
      var m = meta(), changed = false, remote = {};
      snap.forEach(function (d) {
        var items = (d.data() || {}).items || {};
        Object.keys(items).forEach(function (k) {
          if (!tracked(k)) return;
          var r = items[k] || {}, rt = +r.t || 0, lt = m[k] || 0;
          remote[k] = 1;
          if (rt > lt) {
            var cur = nGet.call(LS, k), nv = r.v == null ? null : String(r.v);
            if (nv !== cur) { applying = true; try { if (nv === null) nRem.call(LS, k); else nSet.call(LS, k, nv); } catch (e) {} applying = false; changed = true; }
            m[k] = rt;
          } else if (lt > rt) dirty[k] = 1;
        });
      });
      for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && tracked(k) && !remote[k]) { dirty[k] = 1; if (!m[k]) m[k] = 1; } }
      setMeta(m);
      return changed;
    });
  }
  // Первый вход на устройстве, где уже учились без аккаунта, а в аккаунте тоже есть прогресс:
  // спрашиваем, какой оставить. При регистрации (аккаунт пустой) прогресс устройства переносится молча.
  var NAMES = { kz_v3: "Казахский", en_v1: "Английский", es_v1: "Испанский", de_v1: "Немецкий" };
  function units(n, days) {
    var a = n % 10, b = n % 100, f = a === 1 && b !== 11 ? 0 : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? 1 : 2;
    return n + " " + (days ? ["день", "дня", "дней"] : ["уровень", "уровня", "уровней"])[f];
  }
  function doneOf(raw) { try { var o = JSON.parse(raw); return o && typeof o.done === "number" ? o.done : null; } catch (e) { return null; } }
  function chooseOnFirstLogin() {
    return F.D.getDocs(dataCol()).then(function (snap) {
      var rows = [];
      snap.forEach(function (d) {
        var it = (d.data() || {}).items || {}, k = d.id + "_progress";
        if (!NAMES[d.id] || !it[k]) return;
        var rd = doneOf(it[k].v), ld = doneOf(nGet.call(LS, k));
        if (ld !== null && rd !== null && ld !== rd) rows.push([NAMES[d.id], ld, rd, d.id === "kz_v3"]);
      });
      if (!rows.length) return "remote";
      return new Promise(function (res) {
        onReady(function () {
          var c = gate();
          c.appendChild(el("h1", null, "Какой прогресс оставить?"));
          c.appendChild(el("p", null, "На этом устройстве вы уже учились без аккаунта, а в аккаунте сохранён другой прогресс."));
          var t = el("table"); t.style.cssText = "width:100%;border-collapse:collapse;margin:0 0 14px;font-size:15px";
          var h = el("tr"); ["Курс", "Это устройство", "Аккаунт"].forEach(function (x) { var th = el("th", null, x); th.style.cssText = "text-align:left;border-bottom:2px solid #141414;padding:6px 4px"; h.appendChild(th); }); t.appendChild(h);
          rows.forEach(function (r) { var tr = el("tr"); [r[0], units(r[1], r[3]), units(r[2], r[3])].forEach(function (x) { var td = el("td", null, x); td.style.cssText = "border-bottom:1px solid #ddd;padding:6px 4px"; tr.appendChild(td); }); t.appendChild(tr); });
          c.appendChild(t);
          var a = el("button", "lg-btn pri", "Оставить прогресс из аккаунта"); a.type = "button";
          var l = el("button", "lg-btn", "Взять прогресс с этого устройства"); l.type = "button";
          c.appendChild(a); c.appendChild(l);
          c.appendChild(el("p", "lg-small", "Выбор касается всех курсов. Второй вариант заменит прогресс в аккаунте на всех устройствах."));
          a.onclick = function () { res("remote"); };
          l.onclick = function () { res("local"); };
        });
      });
    });
  }
  function markLocalNewest() {
    var m = meta(), now = Date.now();
    for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && tracked(k)) m[k] = now; }
    setMeta(m);
  }
  function push() {
    clearTimeout(timer);
    if (!user || !pulled || !F) return Promise.resolve();
    var keys = Object.keys(dirty); if (!keys.length) return Promise.resolve();
    dirty = {};
    var m = meta(), by = {};
    keys.forEach(function (k) { var p = prefixOf(k); (by[p] = by[p] || {})[k] = { v: nGet.call(LS, k), t: m[k] || Date.now() }; });
    setStatus("saving");
    return Promise.all(Object.keys(by).map(function (p) {
      return F.D.setDoc(F.D.doc(F.db, "users", user.uid, "data", p), { items: by[p], at: Date.now() }, { merge: true });
    })).then(function () { setStatus("ok"); }, function () { keys.forEach(function (k) { dirty[k] = 1; }); setStatus("error"); timer = setTimeout(push, PUSH_MS * 3); });
  }
  var syncState = "idle";
  function setStatus(s) { syncState = s; statusCb.forEach(function (f) { try { f(s); } catch (e) {} }); }

  // ---------- оформление ----------
  var css = "" +
    "html.ldc-gate body>*:not(#ldc-gate){visibility:hidden!important}" +
    "#ldc-gate{position:fixed;inset:0;z-index:2147483000;overflow:auto;background:#f3f0e8;color:#141414;font-family:Manrope,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;display:flex;align-items:flex-start;justify-content:center;padding:24px 14px 40px}" +
    "#ldc-gate .lg-card{background:#fff;border:3px solid #141414;box-shadow:6px 6px 0 #141414;max-width:420px;width:100%;padding:22px 20px 18px;margin-top:4vh}" +
    "#ldc-gate .lg-brand{font-family:'Press Start 2P',monospace;font-size:12px;line-height:1.6;margin:0 0 14px}" +
    "#ldc-gate .lg-brand span{display:block;color:#0a7f99;font-size:10px}" +
    "#ldc-gate h1{font-size:22px;line-height:1.25;margin:0 0 8px}" +
    "#ldc-gate p{margin:0 0 12px;line-height:1.5;font-size:15px}" +
    "#ldc-gate .lg-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;padding:10px 14px;margin:0 0 10px;border:3px solid #141414;background:#fff;color:#141414;font:inherit;font-weight:800;font-size:15px;cursor:pointer;box-shadow:3px 3px 0 #141414}" +
    "#ldc-gate .lg-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #141414}" +
    "#ldc-gate .lg-btn.pri{background:#ffcc1a}" +
    "#ldc-gate .lg-guest{background:#e9fbe9;border:3px dashed #1b7a32;padding:12px 12px 4px;margin:4px 0 6px}" +
    "#ldc-gate .lg-btn.lg-gbtn{background:#3dbe4a;color:#fff;font-size:17px;min-height:54px}" +
    "#ldc-gate .lg-btn.lg-gbtn:hover{background:#2fa83c}" +
    "#ldc-gate .lg-btn[disabled]{opacity:.55;cursor:default}" +
    "#ldc-gate .lg-or{display:flex;align-items:center;gap:10px;margin:14px 0 10px;color:#666;font-size:13px}" +
    "#ldc-gate .lg-or:before,#ldc-gate .lg-or:after{content:'';flex:1;border-top:2px dashed #bbb}" +
    "#ldc-gate .lg-tabs{display:flex;margin:0 0 12px;border:3px solid #141414}" +
    "#ldc-gate .lg-tabs button{flex:1;min-height:40px;border:0;background:#fff;font:inherit;font-weight:700;cursor:pointer}" +
    "#ldc-gate .lg-tabs button[aria-pressed=true]{background:#141414;color:#fff}" +
    "#ldc-gate label{display:block;font-size:13px;font-weight:700;margin:0 0 4px}" +
    "#ldc-gate input{display:block;width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;margin:0 0 12px;border:3px solid #141414;font:inherit;font-size:16px;background:#fff;color:#141414;border-radius:0}" +
    "#ldc-gate .lg-err{color:#b3261e;font-weight:700;min-height:1em}" +
    "#ldc-gate .lg-ok{color:#1b7a32;font-weight:700}" +
    "#ldc-gate .lg-link{background:none;border:0;padding:0;color:#0a6f8a;text-decoration:underline;font:inherit;font-size:14px;cursor:pointer}" +
    "#ldc-gate .lg-small{font-size:13px;color:#555}" +
    "#ldc-gate .lg-spin{display:inline-block;width:18px;height:18px;border:3px solid #141414;border-right-color:transparent;border-radius:50%;animation:lgs .8s linear infinite;vertical-align:-4px;margin-right:8px}" +
    "@keyframes lgs{to{transform:rotate(360deg)}}" +
    ".ldc-acc-card{border:3px solid #141414;background:#fff;box-shadow:5px 5px 0 #141414;padding:16px;margin:0 0 20px;font-family:Manrope,system-ui,sans-serif;color:#141414}" +
    ".ldc-acc-card h2{margin:0 0 8px;font-size:20px}.ldc-acc-card p{margin:0 0 10px;line-height:1.5}" +
    ".ldc-acc-card .row{display:flex;flex-wrap:wrap;gap:10px}" +
    ".ldc-acc-card button{min-height:42px;padding:8px 14px;border:3px solid #141414;background:#fff;font:inherit;font-weight:700;cursor:pointer}" +
    ".ldc-acc-card button.danger{border-color:#b3261e;color:#b3261e}" +
    ".ldc-acc-link{font-weight:800}.ldc-del{background:none;border:0;padding:0;margin-top:6px;color:#b3261e;text-decoration:underline;font:inherit;font-size:14px;cursor:pointer}" +
    "#ldc-toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483001;background:#141414;color:#fff;padding:12px 14px;max-width:92vw;font:600 14px/1.4 Manrope,system-ui,sans-serif;display:flex;gap:12px;align-items:center;box-shadow:4px 4px 0 #ffcc1a}" +
    "#ldc-toast button{background:#ffcc1a;color:#141414;border:0;padding:8px 12px;font:inherit;font-weight:800;cursor:pointer}";
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  if (GATED) document.documentElement.classList.add("ldc-gate");

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function onReady(f) { if (document.body) f(); else document.addEventListener("DOMContentLoaded", f); }
  function gate() {
    if (!gateEl) { gateEl = el("div"); gateEl.id = "ldc-gate"; gateEl.setAttribute("role", "dialog"); gateEl.setAttribute("aria-modal", "true"); document.body.appendChild(gateEl); }
    gateEl.innerHTML = ""; var c = el("div", "lg-card"); gateEl.appendChild(c);
    var b = el("p", "lg-brand"); b.appendChild(document.createTextNode("Языки")); b.appendChild(el("span", null, "для чайников")); c.appendChild(b);
    return c;
  }
  function unlock() { document.documentElement.classList.remove("ldc-gate"); if (gateEl) { gateEl.remove(); gateEl = null; } }
  function showLoading(text) { onReady(function () { if (!PROTECTED) return; var c = gate(); var p = el("p"); p.appendChild(el("span", "lg-spin")); p.appendChild(document.createTextNode(text || "Загружаем ваш прогресс…")); c.appendChild(p); }); }

  var ERR = {
    "auth/invalid-email": "Похоже, в почте опечатка.",
    "auth/missing-email": "Введите почту.",
    "auth/missing-password": "Введите пароль.",
    "auth/user-not-found": "Аккаунта с такой почтой нет. Зарегистрируйтесь — это быстро.",
    "auth/wrong-password": "Неверный пароль.",
    "auth/invalid-credential": "Неверная почта или пароль.",
    "auth/invalid-login-credentials": "Неверная почта или пароль.",
    "auth/email-already-in-use": "С этой почтой уже есть аккаунт — войдите во вкладке «Вход».",
    "auth/weak-password": "Пароль слишком простой: нужно минимум 6 символов.",
    "auth/popup-closed-by-user": "Окно входа закрыто. Попробуйте ещё раз.",
    "auth/cancelled-popup-request": "Окно входа закрыто. Попробуйте ещё раз.",
    "auth/popup-blocked": "Браузер заблокировал окно входа. Разрешите всплывающие окна или войдите по почте.",
    "auth/network-request-failed": "Нет связи с сервером. Проверьте интернет.",
    "auth/too-many-requests": "Слишком много попыток. Подождите пару минут.",
    "auth/operation-not-allowed": "Этот способ входа пока не включён в настройках сайта.",
    "auth/unauthorized-domain": "Этот адрес сайта не добавлен в разрешённые домены Firebase.",
    "auth/web-storage-unsupported": "Браузер запрещает сохранять вход (частный режим?). Откройте сайт в обычном окне.",
    "auth/requires-recent-login": "Для этого нужно войти заново — выйдите и войдите ещё раз."
  };
  function errText(e) { return ERR[e && e.code] || ("Не получилось: " + ((e && (e.code || e.message)) || "ошибка")); }
  var INAPP = /FBAN|FBAV|Instagram|Line\/|Telegram|TikTok|; wv\)|WhatsApp/i.test(navigator.userAgent);

  function showLogin(msg) {
    onReady(function () {
      var c = gate(), mode = "in";
      c.appendChild(el("h1", null, "Войдите, чтобы учиться"));
      c.appendChild(el("p", null, "Прогресс сохраняется в аккаунте — он одинаковый на телефоне, планшете и компьютере."));
      // гостевой вход — первым и заметно: можно начать сразу, без почты и пароля
      if (PAGE !== "profile") {
        var gbox = el("div", "lg-guest");
        var gb = el("button", "lg-btn lg-gbtn"); gb.type = "button";
        gb.innerHTML = "<span aria-hidden='true'>►</span><span>Начать без регистрации</span>";
        gb.onclick = function () { try { nSet.call(LS, GUEST, "1"); } catch (e) {} unlock(); renderHeaderLink(); };
        gbox.appendChild(gb);
        gbox.appendChild(el("p", "lg-small", "Гостевой режим: всё бесплатно и без аккаунта, прогресс хранится в этом браузере. Войти и перенести его в аккаунт можно в любой момент."));
        c.appendChild(gbox);
        c.appendChild(el("div", "lg-or", "или войдите, чтобы прогресс был на всех устройствах"));
      }
      var g = el("button", "lg-btn pri"); g.type = "button";
      g.innerHTML = "<svg width='20' height='20' viewBox='0 0 48 48' aria-hidden='true'><path fill='#EA4335' d='M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z'/><path fill='#4285F4' d='M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z'/><path fill='#FBBC05' d='M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.3.8-4.7l-7.8-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.8-6.1z'/><path fill='#34A853' d='M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z'/></svg><span>Войти через Google</span>";
      c.appendChild(g);
      if (INAPP) c.appendChild(el("p", "lg-small", "Вы открыли сайт внутри приложения (Instagram, Telegram…). Вход через Google там может не работать — войдите по почте или откройте сайт в Safari / Chrome."));
      c.appendChild(el("div", "lg-or", "или по почте"));
      var tabs = el("div", "lg-tabs"), tIn = el("button", null, "Вход"), tUp = el("button", null, "Регистрация");
      tIn.type = tUp.type = "button"; tabs.appendChild(tIn); tabs.appendChild(tUp); c.appendChild(tabs);
      var f = el("form"); f.noValidate = true;
      var le = el("label", null, "Почта"), ie = el("input"); ie.type = "email"; ie.autocomplete = "email"; ie.inputMode = "email"; ie.id = le.htmlFor = "lg-email"; ie.required = true;
      var lp = el("label", null, "Пароль"), ip = el("input"); ip.type = "password"; ip.id = lp.htmlFor = "lg-pass"; ip.minLength = 6; ip.required = true;
      var sub = el("button", "lg-btn"); sub.type = "submit";
      var err = el("p", "lg-err"); err.setAttribute("role", "alert"); if (msg) err.textContent = msg;
      var forgot = el("button", "lg-link", "Забыли пароль?"); forgot.type = "button";
      f.appendChild(le); f.appendChild(ie); f.appendChild(lp); f.appendChild(ip); f.appendChild(err); f.appendChild(sub); c.appendChild(f); c.appendChild(forgot);
      var priv = el("p", "lg-small"); priv.style.marginTop = "14px";
      priv.textContent = "Мы храним только вашу почту и прогресс обучения. Данные никому не передаются и не используются для рекламы. Аккаунт и все данные можно удалить в профиле.";
      c.appendChild(priv);
      var home = el("a", "lg-link", "← На главную"); home.href = ROOT + "index.html"; c.appendChild(home);
      function setMode(m) {
        mode = m; tIn.setAttribute("aria-pressed", m === "in"); tUp.setAttribute("aria-pressed", m === "up");
        sub.textContent = m === "in" ? "Войти" : "Создать аккаунт";
        ip.autocomplete = m === "in" ? "current-password" : "new-password";
        ip.placeholder = m === "up" ? "минимум 6 символов" : "";
        forgot.hidden = m !== "in";
      }
      setMode("in");
      tIn.onclick = function () { setMode("in"); err.textContent = ""; };
      tUp.onclick = function () { setMode("up"); err.textContent = ""; };
      function busy(b) { [g, sub, tIn, tUp].forEach(function (x) { x.disabled = b; }); }
      g.onclick = function () {
        err.textContent = ""; busy(true);
        loadFirebase().then(function () {
          var p = new F.A.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
          return F.A.signInWithPopup(F.auth, p);
        }).catch(function (e) { err.textContent = errText(e); busy(false); });
      };
      f.onsubmit = function (ev) {
        ev.preventDefault(); err.textContent = "";
        var em = ie.value.trim(), pw = ip.value;
        if (!em) { err.textContent = ERR["auth/missing-email"]; return; }
        if (!pw) { err.textContent = ERR["auth/missing-password"]; return; }
        busy(true);
        loadFirebase().then(function () {
          return mode === "in" ? F.A.signInWithEmailAndPassword(F.auth, em, pw) : F.A.createUserWithEmailAndPassword(F.auth, em, pw);
        }).catch(function (e) { err.textContent = errText(e); busy(false); });
      };
      forgot.onclick = function () {
        var em = ie.value.trim(); err.className = "lg-err";
        if (!em) { err.textContent = "Введите почту — пришлём ссылку для нового пароля."; ie.focus(); return; }
        loadFirebase().then(function () { return F.A.sendPasswordResetEmail(F.auth, em); }).then(function () {
          err.className = "lg-ok"; err.textContent = "Письмо со ссылкой отправлено на " + em + ". Проверьте и папку «Спам».";
        }, function (e) { err.textContent = errText(e); });
      };
    });
  }
  function showOffline() {
    onReady(function () {
      var c = gate();
      c.appendChild(el("h1", null, "Нет связи с сервером"));
      c.appendChild(el("p", null, "Не получилось загрузить аккаунт. Проверьте интернет и попробуйте ещё раз."));
      var r = el("button", "lg-btn pri", "Повторить"); r.type = "button"; r.onclick = function () { location.reload(); }; c.appendChild(r);
      if (nGet.call(LS, LASTUID)) {
        var o = el("button", "lg-btn", "Учиться без синхронизации"); o.type = "button"; c.appendChild(o);
        c.appendChild(el("p", "lg-small", "Прогресс сохранится на этом устройстве и отправится в аккаунт, когда появится интернет."));
        o.onclick = unlock;
      } else if (PAGE !== "profile") {
        var gb = el("button", "lg-btn lg-gbtn", "► Учиться без регистрации (гость)"); gb.type = "button"; c.appendChild(gb);
        c.appendChild(el("p", "lg-small", "Гостевой режим: прогресс хранится только в этом браузере."));
        gb.onclick = function () { try { nSet.call(LS, GUEST, "1"); } catch (e) {} unlock(); renderHeaderLink(); };
      }
    });
  }
  function toast(text, btnText, cb) {
    onReady(function () {
      var t = document.getElementById("ldc-toast"); if (t) t.remove();
      t = el("div"); t.id = "ldc-toast"; t.appendChild(el("span", null, text));
      if (btnText) { var b = el("button", null, btnText); b.type = "button"; b.onclick = function () { t.remove(); cb && cb(); }; t.appendChild(b); }
      document.body.appendChild(t); setTimeout(function () { if (t.parentNode) t.remove(); }, 12000);
    });
  }

  // ---------- выход и удаление ----------
  function clearLocal() {
    applying = true;
    var ks = []; for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && (tracked(k) || k === META || k === LASTUID)) ks.push(k); }
    ks.forEach(function (k) { try { nRem.call(LS, k); } catch (e) {} });
    applying = false;
  }
  function signOut() {
    return push().then(function () { return F.A.signOut(F.auth); }).then(function () { clearLocal(); location.reload(); });
  }
  function deleteAccount() {
    if (!user) return Promise.resolve();
    var u = user;
    return F.D.getDocs(dataCol()).then(function (snap) {
      var ps = []; snap.forEach(function (d) { ps.push(F.D.deleteDoc(d.ref)); }); return Promise.all(ps);
    }).then(function () { return F.A.deleteUser(u); }).then(function () { clearLocal(); location.href = ROOT + "index.html"; });
  }

  // ---------- карточка аккаунта (профиль) и ссылка в шапке ----------
  function renderHeaderLink() {
    onReady(function () {
      var nav = document.querySelector("header.top .top-nav"); if (!nav) return;
      var a = nav.querySelector(".ldc-acc-link");
      if (!a) { a = el("a", "ldc-acc-link"); nav.appendChild(a); }
      a.href = ROOT + "profile/index.html#account";
      a.textContent = user ? "Аккаунт" : isGuest() ? "Гость · войти" : "Войти";
      a.title = user ? "" : isGuest() ? "Гостевой режим: прогресс хранится только в этом браузере. Войдите, чтобы сохранить его в аккаунте." : "";
    });
  }
  function renderProfileCard() {
    if (PAGE !== "profile") return;
    onReady(function () {
      var band = document.querySelector("main .band.plain"); if (!band || !user) return;
      // карточка в стиле страницы профиля (.card, .btn), первой в блоке
      var c = document.getElementById("account") || el("div", "card"); c.id = "account"; c.innerHTML = "";
      c.appendChild(el("h3", null, "Аккаунт"));
      var who = el("p"); who.appendChild(document.createTextNode("Вы вошли как ")); who.appendChild(el("b", null, user.email || user.displayName || "пользователь")); who.appendChild(document.createTextNode(".")); c.appendChild(who);
      var s = el("p", "muted"); c.appendChild(s);
      function upd(x) { s.textContent = x === "saving" ? "Сохраняем прогресс…" : x === "error" ? "Не удалось сохранить — повторим, когда появится связь." : "Прогресс всех курсов синхронизирован между устройствами."; }
      upd(syncState); statusCb.push(upd);
      var r = el("div", "row");
      var bs = el("button", "btn primary", "Синхронизировать"); bs.type = "button";
      bs.onclick = function () { bs.disabled = true; pull().then(function (ch) { return push().then(function () { bs.disabled = false; if (ch) location.reload(); else toast("Готово: прогресс одинаковый на всех устройствах."); }); }, function () { bs.disabled = false; upd("error"); }); };
      var bo = el("button", "btn", "Выйти"); bo.type = "button"; bo.onclick = function () { bo.disabled = true; signOut(); };
      r.appendChild(bs); r.appendChild(bo); c.appendChild(r);
      c.appendChild(el("p", "notice-small", "На чужом или общем устройстве нажмите «Выйти»: прогресс останется в аккаунте, а с этого устройства исчезнет."));
      var bd = el("button", "lg-link ldc-del", "Удалить аккаунт и весь прогресс"); bd.type = "button";
      bd.onclick = function () {
        if (!confirm("Удалить аккаунт и весь прогресс по всем языкам? Это нельзя отменить.")) return;
        bd.disabled = true;
        deleteAccount().catch(function (e) { bd.disabled = false; alert(errText(e)); });
      };
      c.appendChild(bd);
      if (!c.parentNode) band.insertBefore(c, band.firstChild);
    });
  }

  // ---------- запуск ----------
  if (GATED) showLoading("Проверяем вход…");
  loadFirebase().then(function () {
    F.A.onAuthStateChanged(F.auth, function (u) {
      if (!u) {
        user = null; pulled = false; renderHeaderLink();
        if (GATED) showLogin(); return;
      }
      var first = !user; user = u;
      if (!first) return;
      var prevUid = nGet.call(LS, LASTUID);
      if (prevUid && prevUid !== u.uid) { clearLocal(); }   // на устройстве был другой аккаунт
      try { nSet.call(LS, LASTUID, u.uid); } catch (e) {}
      if (GATED) showLoading();
      (prevUid ? Promise.resolve("remote") : chooseOnFirstLogin().catch(function () { return "remote"; })).then(function (choice) {
        if (choice === "local") markLocalNewest();
        return pull();
      }).then(function (changed) {
        pulled = true;
        var K = "ldc_sync_reloaded", ss = null; try { ss = window.sessionStorage; } catch (e) {}
        if (changed && ss && !ss.getItem(K)) { try { ss.setItem(K, "1"); } catch (e) {} location.reload(); return; }
        try { if (ss) ss.removeItem(K); } catch (e) {}
        unlock(); renderHeaderLink(); renderProfileCard(); push();
      }, function () { pulled = true; unlock(); renderHeaderLink(); renderProfileCard(); setStatus("error"); });
    });
  }, function () {
    if (GATED) showOffline(); else renderHeaderLink();
  });

  // при уходе со страницы — отправить сразу; при возвращении — проверить, не было ли занятий на другом устройстве
  var hiddenAt = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") { hiddenAt = Date.now(); push(); return; }
    if (!user || !pulled || Date.now() - hiddenAt < 20000) return;
    pull().then(function (ch) { if (ch) toast("Прогресс обновился на другом устройстве.", "Обновить", function () { location.reload(); }); });
  });
  window.addEventListener("pagehide", function () { push(); });

  window.LDCAccount = {
    configured: true,
    user: function () { return user; },
    signOut: function () { return F ? signOut() : Promise.resolve(); },
    sync: function () { return pull().then(function (c) { return push().then(function () { return c; }); }); },
    _push: push, _pull: pull
  };
})();
