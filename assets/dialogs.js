/* Языки для чайников — бытовые диалоги для английского, испанского и немецкого курсов.
   Каждый диалог: иконка, название, подсказка и реплики [кто, фраза, перевод].
   Тренировка «Что ответить?»: показываем реплику, нужно выбрать ответ из трёх.
   Подключается на страницах курсов после platform.js; движок курса зовёт LDCDialogs.render(box, "en" | "es" | "de"). */
(function () {
  "use strict";
  var D = {
    en: { voice: "en-GB", list: [
      ["☕", "В кафе", "Eat in or take away? — «здесь или с собой?». В США чаще говорят for here or to go.", [
        ["A", "Hi! What can I get you?", "Здравствуйте! Что вам предложить?"],
        ["B", "A cappuccino, please. And a croissant.", "Капучино, пожалуйста. И круассан."],
        ["A", "Eat in or take away?", "Здесь или с собой?"],
        ["B", "Take away, please. How much is it?", "С собой, пожалуйста. Сколько с меня?"],
        ["A", "That's five pounds twenty.", "С вас пять фунтов двадцать."],
        ["B", "Can I pay by card?", "Можно оплатить картой?"],
        ["A", "Sure. Here's your receipt.", "Конечно. Вот ваш чек."]]],
      ["👕", "В магазине одежды", "Try on — «примерить», changing room — «примерочная» (в США fitting room).", [
        ["A", "Can I help you?", "Вам помочь?"],
        ["B", "Yes, I'm looking for a jacket.", "Да, я ищу куртку."],
        ["A", "What size are you?", "Какой у вас размер?"],
        ["B", "Medium, I think. Can I try it on?", "Думаю, M. Можно примерить?"],
        ["A", "Of course. The changing rooms are over there.", "Конечно. Примерочные вон там."],
        ["B", "It's a bit small. Have you got a bigger one?", "Маловата. Есть побольше?"],
        ["A", "Here you are.", "Вот, пожалуйста."]]],
      ["🧭", "Как пройти", "Начинайте с Excuse me: так вежливо обращаются к прохожему.", [
        ["A", "Excuse me, how do I get to the station?", "Извините, как пройти к вокзалу?"],
        ["B", "Go straight on and turn left at the traffic lights.", "Идите прямо и на светофоре поверните налево."],
        ["A", "Is it far?", "Это далеко?"],
        ["B", "No, it's about five minutes on foot.", "Нет, минут пять пешком."],
        ["A", "Thanks a lot!", "Большое спасибо!"],
        ["B", "You're welcome.", "Не за что."]]],
      ["💊", "В аптеке", "I've got a sore throat — «у меня болит горло»; так же: a headache, a stomach ache.", [
        ["A", "Hello. Can I help you?", "Здравствуйте. Чем могу помочь?"],
        ["B", "Yes, I've got a sore throat.", "Да, у меня болит горло."],
        ["A", "Have you got a temperature?", "У вас температура?"],
        ["B", "No, I don't think so.", "Нет, вроде нет."],
        ["A", "Try these. Take one three times a day after meals.", "Попробуйте эти. По одной три раза в день после еды."],
        ["B", "Do I need a prescription?", "Нужен рецепт?"],
        ["A", "No, you don't.", "Нет, не нужен."]]],
      ["🚕", "В такси", "Keep the change — «сдачи не надо».", [
        ["A", "Where to?", "Куда едем?"],
        ["B", "To the airport, please. How long will it take?", "В аэропорт, пожалуйста. Сколько ехать?"],
        ["A", "About twenty minutes, if there's no traffic.", "Минут двадцать, если не будет пробок."],
        ["B", "Could you stop here, please?", "Остановите здесь, пожалуйста."],
        ["A", "Sure. That's eighteen pounds.", "Конечно. С вас восемнадцать фунтов."],
        ["B", "Here's twenty. Keep the change.", "Вот двадцать. Сдачи не надо."]]],
      ["📞", "Телефонный звонок", "Can I take a message? — «что-нибудь передать?», call back — «перезвонить».", [
        ["A", "Hello?", "Алло?"],
        ["B", "Hi, it's Anna. Can I speak to Tom, please?", "Привет, это Анна. Можно Тома?"],
        ["A", "Sorry, he's not here at the moment. Can I take a message?", "Извините, его сейчас нет. Что-нибудь передать?"],
        ["B", "Yes, please. Could you ask him to call me back?", "Да, пожалуйста. Попросите его мне перезвонить."],
        ["A", "Sure. Does he have your number?", "Конечно. У него есть ваш номер?"],
        ["B", "Yes, he does. Thanks!", "Да, есть. Спасибо!"],
        ["A", "No problem. Bye!", "Без проблем. Пока!"]]]] },
    es: { voice: "es-ES", list: [
      ["☕", "В кафе", "¿Qué le pongo? — так спрашивают в Испании; в Латинской Америке чаще ¿Qué le sirvo?", [
        ["A", "Hola, ¿qué le pongo?", "Здравствуйте, что вам подать?"],
        ["B", "Un café con leche, por favor.", "Кофе с молоком, пожалуйста."],
        ["A", "¿Algo más?", "Что-нибудь ещё?"],
        ["B", "Sí, un cruasán. ¿Cuánto es?", "Да, круассан. Сколько с меня?"],
        ["A", "Son tres euros cincuenta.", "Три евро пятьдесят."],
        ["B", "¿Puedo pagar con tarjeta?", "Можно картой?"],
        ["A", "Claro.", "Конечно."]]],
      ["👕", "В магазине одежды", "Probarse — «примерить», el probador — «примерочная».", [
        ["A", "¡Hola! ¿Le puedo ayudar?", "Здравствуйте! Вам помочь?"],
        ["B", "Sí, busco una chaqueta.", "Да, я ищу куртку."],
        ["A", "¿Qué talla usa?", "Какой у вас размер?"],
        ["B", "La M. ¿Me la puedo probar?", "M. Можно примерить?"],
        ["A", "Por supuesto. Los probadores están allí.", "Конечно. Примерочные там."],
        ["B", "Me queda un poco pequeña. ¿La tiene en una talla más grande?", "Маловата. Есть на размер больше?"],
        ["A", "Sí, aquí tiene.", "Да, вот, пожалуйста."]]],
      ["🧭", "Как пройти", "Perdone — вежливое «извините» к незнакомому человеку.", [
        ["A", "Perdone, ¿cómo llego a la estación?", "Извините, как пройти к вокзалу?"],
        ["B", "Siga todo recto y gire a la izquierda en el semáforo.", "Идите прямо и на светофоре поверните налево."],
        ["A", "¿Está lejos?", "Это далеко?"],
        ["B", "No, está a cinco minutos a pie.", "Нет, пять минут пешком."],
        ["A", "¡Muchas gracias!", "Большое спасибо!"],
        ["B", "De nada.", "Не за что."]]],
      ["💊", "В аптеке", "Me duele… — «у меня болит…»: me duele la garganta, me duele la cabeza.", [
        ["A", "Buenos días. ¿Qué desea?", "Добрый день. Что вы хотели?"],
        ["B", "Me duele la garganta.", "У меня болит горло."],
        ["A", "¿Tiene fiebre?", "У вас температура?"],
        ["B", "No, creo que no.", "Нет, кажется, нет."],
        ["A", "Tome estas pastillas tres veces al día, después de las comidas.", "Принимайте эти таблетки три раза в день после еды."],
        ["B", "¿Necesito receta?", "Нужен рецепт?"],
        ["A", "No, no hace falta.", "Нет, не нужен."]]],
      ["🚕", "В такси", "Quédese con el cambio — «сдачи не надо».", [
        ["A", "Buenas tardes. ¿Adónde vamos?", "Добрый день. Куда едем?"],
        ["B", "Al aeropuerto, por favor. ¿Cuánto se tarda?", "В аэропорт, пожалуйста. Сколько ехать?"],
        ["A", "Unos veinte minutos, si no hay tráfico.", "Минут двадцать, если нет пробок."],
        ["B", "Pare aquí, por favor. ¿Cuánto es?", "Остановите здесь, пожалуйста. Сколько с меня?"],
        ["A", "Son veinticinco euros.", "Двадцать пять евро."],
        ["B", "Aquí tiene. Quédese con el cambio.", "Вот, пожалуйста. Сдачи не надо."]]],
      ["📞", "Телефонный звонок", "¿Diga? — так отвечают на звонок в Испании; в Латинской Америке — ¿Aló? или ¿Bueno? (Мексика).", [
        ["A", "¿Diga?", "Алло?"],
        ["B", "Hola, soy Ana. ¿Está Pablo?", "Привет, это Ана. Пабло дома?"],
        ["A", "No, ahora no está. ¿Quieres dejarle un mensaje?", "Нет, сейчас его нет. Хочешь что-нибудь передать?"],
        ["B", "Sí, dile que me llame, por favor.", "Да, скажи, чтобы он мне перезвонил, пожалуйста."],
        ["A", "Vale, se lo digo.", "Хорошо, передам."],
        ["B", "¡Gracias! ¡Hasta luego!", "Спасибо! Пока!"]]]] },
    de: { voice: "de-DE", list: [
      ["☕", "В кафе", "Zum Mitnehmen — «с собой», zum Hieressen — «здесь».", [
        ["A", "Hallo! Was darf es sein?", "Здравствуйте! Что вам?"],
        ["B", "Einen Kaffee und ein Croissant, bitte.", "Кофе и круассан, пожалуйста."],
        ["A", "Zum Hieressen oder zum Mitnehmen?", "Здесь или с собой?"],
        ["B", "Zum Mitnehmen, bitte. Was macht das?", "С собой, пожалуйста. Сколько с меня?"],
        ["A", "Das macht vier Euro zwanzig.", "Четыре евро двадцать."],
        ["B", "Kann ich mit Karte zahlen?", "Можно картой?"],
        ["A", "Ja, natürlich.", "Да, конечно."]]],
      ["👕", "В магазине одежды", "Anprobieren — «примерить», die Umkleidekabine — «примерочная».", [
        ["A", "Kann ich Ihnen helfen?", "Вам помочь?"],
        ["B", "Ja, ich suche eine Jacke.", "Да, я ищу куртку."],
        ["A", "Welche Größe haben Sie?", "Какой у вас размер?"],
        ["B", "M, glaube ich. Kann ich sie anprobieren?", "M, кажется. Можно примерить?"],
        ["A", "Natürlich. Die Umkleidekabinen sind dort drüben.", "Конечно. Примерочные вон там."],
        ["B", "Sie ist etwas zu klein. Haben Sie sie eine Nummer größer?", "Она маловата. Есть на размер больше?"],
        ["A", "Ja, hier, bitte.", "Да, вот, пожалуйста."]]],
      ["🧭", "Как пройти", "Entschuldigung — «извините»: так начинают вопрос к прохожему.", [
        ["A", "Entschuldigung, wie komme ich zum Bahnhof?", "Извините, как пройти к вокзалу?"],
        ["B", "Gehen Sie geradeaus und an der Ampel links.", "Идите прямо и на светофоре налево."],
        ["A", "Ist das weit?", "Это далеко?"],
        ["B", "Nein, etwa fünf Minuten zu Fuß.", "Нет, минут пять пешком."],
        ["A", "Vielen Dank!", "Большое спасибо!"],
        ["B", "Gern geschehen.", "Не за что."]]],
      ["💊", "В аптеке", "Ich habe Halsschmerzen — «у меня болит горло»; так же Kopfschmerzen, Bauchschmerzen.", [
        ["A", "Guten Tag. Was kann ich für Sie tun?", "Добрый день. Чем могу помочь?"],
        ["B", "Ich habe Halsschmerzen.", "У меня болит горло."],
        ["A", "Haben Sie Fieber?", "У вас температура?"],
        ["B", "Nein, ich glaube nicht.", "Нет, думаю, нет."],
        ["A", "Nehmen Sie diese Tabletten dreimal täglich nach dem Essen.", "Принимайте эти таблетки три раза в день после еды."],
        ["B", "Brauche ich ein Rezept?", "Нужен рецепт?"],
        ["A", "Nein, das brauchen Sie nicht.", "Нет, не нужен."]]],
      ["🚕", "В такси", "Stimmt so — «сдачи не надо».", [
        ["A", "Guten Abend. Wohin möchten Sie?", "Добрый вечер. Куда едем?"],
        ["B", "Zum Flughafen, bitte. Wie lange dauert das?", "В аэропорт, пожалуйста. Сколько ехать?"],
        ["A", "Ungefähr zwanzig Minuten, wenn kein Stau ist.", "Минут двадцать, если не будет пробки."],
        ["B", "Halten Sie bitte hier. Was macht das?", "Остановите здесь, пожалуйста. Сколько с меня?"],
        ["A", "Das macht achtundzwanzig Euro.", "Двадцать восемь евро."],
        ["B", "Hier, bitte. Stimmt so.", "Вот, пожалуйста. Сдачи не надо."]]],
      ["📞", "Телефонный звонок", "Soll ich etwas ausrichten? — «что-нибудь передать?», zurückrufen — «перезвонить».", [
        ["A", "Hallo?", "Алло?"],
        ["B", "Hallo, hier ist Anna. Ist Paul da?", "Привет, это Анна. Пауль дома?"],
        ["A", "Nein, er ist gerade nicht da. Soll ich ihm etwas ausrichten?", "Нет, его сейчас нет. Ему что-нибудь передать?"],
        ["B", "Ja, sag ihm bitte, er soll mich zurückrufen.", "Да, скажи ему, пожалуйста, чтобы он мне перезвонил."],
        ["A", "Okay, mache ich.", "Хорошо, передам."],
        ["B", "Danke! Tschüss!", "Спасибо! Пока!"]]]] }
  };

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function btn(text, cls, fn) { var b = el("button", "ob-btn" + (cls ? " " + cls : ""), text); b.type = "button"; b.addEventListener("click", fn); return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function say(lines, voice) {
    try {
      var ss = window.speechSynthesis; if (!ss) return; ss.cancel();
      var vs = ss.getVoices().filter(function (v) { return String(v.lang).toLowerCase().replace("_", "-").indexOf(voice.slice(0, 2).toLowerCase()) === 0; });
      [].concat(lines).forEach(function (t, i) { var u = new SpeechSynthesisUtterance(t); u.lang = voice; u.rate = 0.85; if (vs.length) u.voice = vs[i % Math.min(vs.length, 2)]; ss.speak(u); });
    } catch (e) {}
  }

  function render(box, id) {
    var L = D[id]; if (!box || !L) return;
    var lang = id;
    box.innerHTML = "";
    box.appendChild(el("p", "sim-sub", "Короткие диалоги на каждый день: кафе, магазин, дорога, аптека, такси, телефон. Послушайте, прочитайте перевод, потом потренируйтесь отвечать."));
    L.list.forEach(function (dg, di) {
      var c = el("details", "dlg-card"), sm = el("summary", null, dg[0] + " " + dg[1]); c.appendChild(sm);
      c.appendChild(el("p", "sim-tip", dg[2]));
      var tbl = el("div", "dlg-lines");
      dg[3].forEach(function (ln) {
        var r = el("div", "dlg-line" + (ln[0] === "B" ? " dlg-b" : ""));
        var p = el("button", "sim-play", "▶"); p.type = "button"; p.setAttribute("aria-label", "Послушать реплику"); p.addEventListener("click", function () { say(ln[1], L.voice); });
        r.appendChild(p);
        var t = el("div"); var tx = el("b", null, ln[1]); tx.lang = lang; t.appendChild(tx); t.appendChild(el("span", "dlg-ru", ln[2])); r.appendChild(t);
        tbl.appendChild(r);
      });
      c.appendChild(tbl);
      var row = el("div", "row dlg-row");
      row.appendChild(btn("▶ Весь диалог", "", function () { say(dg[3].map(function (x) { return x[1]; }), L.voice); }));
      row.appendChild(btn("Скрыть перевод", "", function () { var h = c.classList.toggle("dlg-hide"); this.textContent = h ? "Показать перевод" : "Скрыть перевод"; }));
      row.appendChild(btn("► Что ответить?", "primary", function () { quiz(c.querySelector(".dlg-quiz"), L, di, lang); }));
      c.appendChild(row);
      c.appendChild(el("div", "dlg-quiz"));
      box.appendChild(c);
    });
  }

  // Тренировка: реплика → выбрать подходящий ответ (правильный + две реплики из других диалогов)
  function quiz(q, L, di, lang) {
    var dg = L.list[di][3], items = [];
    for (var i = 0; i + 1 < dg.length; i++) items.push(i);
    var others = []; L.list.forEach(function (x, j) { if (j !== di) x[3].forEach(function (ln) { others.push(ln[1]); }); });
    var pos = 0, ok = 0;
    function show() {
      q.innerHTML = "";
      if (pos >= items.length) {
        q.appendChild(el("p", "sim-res", "Правильно: " + ok + " из " + items.length + ". " + (ok === items.length ? "Отлично — этот диалог вы уже можете вести сами!" : "Послушайте диалог ещё раз и попробуйте снова.")));
        q.appendChild(btn("► Ещё раз", "primary", function () { quiz(q, L, di, lang); }));
        return;
      }
      var k = items[pos], cue = dg[k], right = dg[k + 1][1];
      q.appendChild(el("p", "sim-q", "Реплика " + (pos + 1) + " из " + items.length + ". Собеседник говорит:"));
      var cb = el("p", "dlg-cue"); var cbt = el("b", null, cue[1]); cbt.lang = lang; cb.appendChild(cbt); cb.appendChild(el("span", "dlg-ru", " — " + cue[2])); q.appendChild(cb);
      say(cue[1], L.voice);
      q.appendChild(el("p", "sim-q", "Что ответить?"));
      var opts = shuffle([right].concat(shuffle(others.filter(function (x) { return x !== right; })).slice(0, 2)));
      var fb = el("p", "sim-fb"); fb.setAttribute("aria-live", "polite");
      var wrap = el("div", "dlg-opts");
      opts.forEach(function (o) {
        var b = btn(o, "", function () {
          wrap.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          var good = o === right; if (good) ok++;
          b.classList.add(good ? "sim-ok" : "sim-bad");
          fb.textContent = (good ? "Верно! " : "Подходит другое: ") + right + " — " + dg[k + 1][2];
          say(right, L.voice);
          var nx = btn("Дальше", "primary", function () { pos++; show(); }); q.appendChild(nx); nx.focus();
        });
        b.lang = lang; wrap.appendChild(b);
      });
      q.appendChild(wrap); q.appendChild(fb);
    }
    show();
  }

  window.LDCDialogs = { render: render, data: D };
})();
