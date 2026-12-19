/* Языковой пакет: немецкий (Берлин — немецкий Германии / Вена — австрийский). */
(function () {
  "use strict";
  var U = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  var T10 = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
  function n(v) { if (v < 20) return U[v]; if (v < 100) return (v % 10 ? (v % 10 === 1 ? "ein" : U[v % 10]) + "und" : "") + T10[Math.floor(v / 10)]; return (Math.floor(v / 100) === 1 ? "ein" : U[Math.floor(v / 100)]) + "hundert" + (v % 100 ? n(v % 100) : ""); }
  var HRS = ["zwölf", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
  var P = {
    lang: "de", course: "german", courseName: "немецкого",
    keys: { set: "de_v1_settings", prog: "de_v1_progress", srs: "de_v1_srs", save: "de_v1_city" },
    cityParam: { berlin: "uk", wien: "us" },
    cities: {
      uk: { id: "berlin", name: "Берлин", inName: "в Берлине", label: "Berlin", langRu: "по-немецки", tts: "de-DE", cur: "€", curAfter: true, minor: true, start: 4000, drive: "right",
        money: [[2000, "20 €", 1], [1000, "10 €", 1], [500, "5 €", 1], [200, "2 €", 0], [100, "1 €", 0], [50, "50 Cent", 0], [20, "20 Cent", 0], [10, "10 Cent", 0]],
        signs: { hotel: "HOTEL", shop: "SUPERMARKT", cafe: "CAFÉ", station: "U-BAHN", museum: "MUSEUM", books: "BÜCHER", busstop: "HALTESTELLE" }, stationColor: "#2a62b5",
        decor: "litfass", cars: [["bus", "#f6c945"], ["car", "#e9e4da"], ["taxi", "#f0e6c8"], ["car", "#2b2b33"], ["car", "#5a8ed8"]], build: "plain", park: "Tiergarten",
        landmarks: [
          { id: "tor", type: "gate", o: { quadriga: true, stone: "#e2d4b0" }, name: "das Brandenburger Tor", ru: "Бранденбургские ворота", text: "Das ist das Brandenburger Tor. Es ist sehr alt und sehr berühmt. Es ist ein Symbol von Berlin.", quiz: ["Старинные знаменитые ворота — символ Берлина", "Телебашня", "Колесо обозрения"] },
          { id: "turm", type: "tvtower", o: {}, name: "der Fernsehturm", ru: "Телебашня", text: "Das ist der Fernsehturm. Er ist sehr hoch. Oben ist eine Kugel. Von oben ist der Blick sehr schön.", quiz: ["Очень высокая телебашня с шаром наверху", "Старый дворец", "Вокзал"] },
          { id: "dom", type: "cathedral", o: { stone: "#9fa3a0", roof: "#4f7a6a" }, name: "der Dom", ru: "Берлинский собор", text: "Das ist der Berliner Dom. Er ist groß, alt und sehr schön.", quiz: ["Большой старый собор", "Супермаркет", "Мост"] }
        ] },
      us: { id: "wien", name: "Вена", inName: "в Вене", label: "Wien", langRu: "по-немецки (с австрийским акцентом)", tts: "de-AT", cur: "€", curAfter: true, minor: true, start: 4000, drive: "right",
        money: [[2000, "20 €", 1], [1000, "10 €", 1], [500, "5 €", 1], [200, "2 €", 0], [100, "1 €", 0], [50, "50 Cent", 0], [20, "20 Cent", 0], [10, "10 Cent", 0]],
        signs: { hotel: "HOTEL", shop: "SUPERMARKT", cafe: "KAFFEEHAUS", station: "U-BAHN", museum: "MUSEUM", books: "BÜCHER", busstop: "HALTESTELLE" }, stationColor: "#e5484d",
        decor: "litfass", cars: [["bus", "#e5484d"], ["car", "#e9e4da"], ["taxi", "#2b2b33"], ["car", "#5a8ed8"], ["car", "#3fae5a"]], build: "plain", park: "Stadtpark",
        landmarks: [
          { id: "stephansdom", type: "cathedral", o: { stone: "#cfc3a8", roof: "#3f6f8a" }, name: "der Stephansdom", ru: "Собор Святого Стефана", text: "Das ist der Stephansdom. Er ist sehr alt und sehr hoch. Das Dach ist bunt und schön.", quiz: ["Старый высокий собор с пёстрой крышей", "Телебашня", "Колесо обозрения"] },
          { id: "riesenrad", type: "wheel", o: { color: "#c0392b", pod: "#e5484d" }, name: "das Riesenrad", ru: "Колесо обозрения Ризенрад", text: "Das ist das Riesenrad. Es ist sehr alt und sehr berühmt. Von oben sieht man ganz Wien.", quiz: ["Старое знаменитое колесо обозрения", "Собор", "Музей"] },
          { id: "schloss", type: "palace", o: { stone: "#f2d27a", flag: "#e5484d", fence: true }, name: "das Schloss", ru: "Дворец Шёнбрунн", text: "Das ist das Schloss Schönbrunn. Es ist gelb, groß und sehr schön. Hier hat der Kaiser gewohnt.", quiz: ["Большой жёлтый дворец императора", "Вокзал", "Небоскрёб"] }
        ] }
    },
    pages: function (C, AT) {
      return [
        { t: "Вежливые слова", w: [["Entschuldigung", "excuse", "извините (чтобы обратиться)"], ["bitte", "please", "пожалуйста"], ["danke", "thanks", "спасибо"], ["tut mir leid", "sorry", "мне жаль, простите"], ["bitte schön", "give", "вот, пожалуйста (протягивая)"]] },
        { t: "Дорога", w: [["links", "left", "налево"], ["rechts", "right", "направо"], ["geradeaus", "straight", "прямо"], ["biegen", "turn", "поворачивать"], ["wo", "pin", "где"]] },
        { t: "Отель", w: [["Schlüssel", "key", "ключ"], ["Zimmer", "door", "номер, комната"], ["Reisepass", "passport", "паспорт"], [AT ? "Lift" : "Aufzug", "lift", "лифт"], ["Nächte", "moon", "ночи"]] },
        { t: "Магазин", w: [["Wasser", "water", "вода"], [AT ? "Weckerl" : "Brötchen", "sandwich", AT ? "булочка-сэндвич (австр.)" : "булочка-сэндвич"], [AT ? "Sackerl" : "Tüte", "bag", "пакет"], [AT ? "Rechnung" : "Bon", "receipt", "чек"]] },
        { t: "Деньги", w: [["bar", "cash", "наличными"], ["Karte", "card", "карта"], [AT ? "Retourgeld" : "Wechselgeld", "coin", "сдача"]] },
        { t: "Кафе", w: [["Kaffee", "coffee", "кофе"], ["Tee", "tea", "чай"], ["klein", "cupS", "маленький"], ["groß", "cupL", "большой"]] },
        { t: "Время", w: [["Uhr", "oclock", "часов (ровно)"], ["halb", "halfpast", "половина (следующего часа!)"], ["Viertel nach", "quarterpast", "четверть после"], ["Viertel vor", "quarterto", "без четверти"]] },
        { t: "Транспорт", w: [[AT ? "Fahrschein" : "Fahrkarte", "ticket", "билет"], ["einfach", "n1", "в одну сторону"], ["hin und zurück", "n2", "туда и обратно"], ["Museum", "house", "музей"]] },
        { t: "Город", w: [["berühmt", "star", "знаменитый"], ["alt", "clock0", "старый"], ["hoch", "straight", "высокий"], ["schön", "heart", "красивый"], ["Foto", "camera", "фото"]] }
      ];
    },
    suffix: function (w) { return w.length > 3 ? "(?:e|en|er|es|n|s)?" : ""; },
    priceSay: function (c) { var e = Math.floor(c / 100), r = c % 100; return (e === 1 ? "ein" : n(e)) + " Euro" + (r ? " " + n(r) : ""); },
    timePhrase: function (t) {
      var h = Math.floor(t / 60) % 12 || 12, m = Math.round((t % 60) / 15) * 15; if (m === 60) { m = 0; h = h % 12 + 1; }
      var nx = h % 12 + 1, hw = function (x) { return x === 1 ? "eins" : HRS[x]; };
      if (m === 0) return "Es ist " + (h === 1 ? "ein" : HRS[h]) + " Uhr"; if (m === 15) return "Es ist Viertel nach " + hw(h); if (m === 30) return "Es ist halb " + hw(nx); return "Es ist Viertel vor " + hw(nx);
    },
    roles: { guide: ["Anna", "Lukas"], hotel: "Rezeption", shop: "Kassiererin", cafe: AT_CAFE(), station: "Fahrkartenschalter", museum: "Museumsführerin" },
    quests: function (C) {
      return { way: "Спросите у прохожего, как пройти к отелю", hotel: "Найдите отель по объяснению и заселитесь", shop: "Купите воду и булочку-сэндвич в магазине (" + C.signs.shop + ")", cafe: "Закажите большой кофе с собой в кафе", metro: "Купите в метро (" + C.signs.station + ") билет до музея туда и обратно", museum: "Купите билет в музей и узнайте, во сколько он закрывается", sights: "Посмотрите и сфотографируйте достопримечательности: " + C.landmarks.map(function (l) { return l.ru; }).join(", "), free: "Гуляйте по городу: прохожие будут спрашивать время" };
    },
    goods: function (C) { var at = C.id === "wien"; return { list: [["Wasser", "water", 90], [at ? "Weckerl" : "Brötchen", "sandwich", 320], ["Apfel", "apple", 60], ["Chips", "chips", 180], ["Schokolade", "chocolate", 150], ["Banane", "banana", 40], ["Saft", "juice", 190], ["Milch", "milk", 120]], want: ["Wasser", at ? "Weckerl" : "Brötchen"], wantRu: "вода и булочка-сэндвич (" + (at ? "Weckerl" : "Brötchen") + ")" }; },
    chat: function (C) { return C.id === "wien" ? ["Grüß Gott! Schöner Tag, oder?", "Willkommen in Wien!", "Tut mir leid, ich hab's eilig!", "Servus!", "Das Museum ist sehr schön.", "Hast du " + C.landmarks[0].name + " gesehen? Er ist so schön!"] : ["Hallo! Schöner Tag, oder?", "Willkommen in Berlin!", "Tut mir leid, ich habe es eilig!", "Guten Morgen!", "Das Museum ist sehr schön.", "Hast du " + C.landmarks[0].name + " gesehen? Es ist so schön!"]; },
    words: { cashKey: "bar", cardKey: "Karte", changeKey: "Wechselgeld", changeKeyFor: function (C) { return C.id === "wien" ? "Retourgeld" : "Wechselgeld"; }, parkSay: function (C) { return "Willkommen im " + C.park + "! Der Park ist groß und sehr schön."; }, notEnough: "Tut mir leid, das reicht nicht.", tap: function () { return "Halten Sie die Karte bitte hier dran. Danke!"; }, change: function (s, C) { return "Danke. Hier ist Ihr " + (C && C.id === "wien" ? "Retourgeld" : "Wechselgeld") + ": " + s + "."; }, exact: "Danke, passt genau." },
    script: function (E) {
      var C = E.C, AT = C.id === "wien", hi = AT ? "Grüß Gott" : "Guten Tag", lift = AT ? "Lift" : "Aufzug", food = AT ? "Weckerl" : "Brötchen", bag = AT ? "Sackerl" : "Tüte", rec = AT ? "Rechnung" : "Bon", chg = AT ? "Retourgeld" : "Wechselgeld", tk = AT ? "Fahrschein" : "Fahrkarte", st = ["", "ersten", "zweiten", "dritten", "vierten", "fünften"];
      return {
        guideAgain: [{ say: "Hallo noch mal! Zum Hotel? Gehen Sie geradeaus bis zur Ecke, biegen Sie links ab und gehen Sie die Straße hoch. An der nächsten Ecke biegen Sie rechts ab. Das Hotel ist links." }],
        guide: [
          { say: hi + "! Haben Sie sich verlaufen? Kann ich Ihnen helfen?" },
          { say: "Was suchen Sie?", opts: [{ t: "Entschuldigung, wo ist das Hotel?", ok: true }, { t: "Wie spät ist es?", re: P.timePhrase(E.now()) + ". Aber was suchen Sie?", why: "Вы спросили время, а нужно спросить дорогу: «Wo ist…?» — «Где…?»" }, { t: "Einen Kaffee, bitte.", re: "Wie bitte? Ich bin kein Café!", why: "Это заказ в кафе. Дорогу спрашивают так: «Entschuldigung, wo ist…?»" }] },
          { say: "Zum Hotel? Ganz einfach! Gehen Sie geradeaus bis zur Ecke. Biegen Sie links ab und gehen Sie die Straße hoch. An der nächsten Ecke biegen Sie rechts ab. Das Hotel ist dann links." },
          { say: "Also zuerst…", quiz: "Куда идти сначала?", qopts: [E.ic("straight") + " Прямо до угла", E.ic("left") + " Налево", E.ic("right") + " Направо"], ok: 0, why: "«Gehen Sie geradeaus bis zur Ecke» — идите прямо до угла." },
          { say: "Und an der Ecke?", quiz: "Что делать на первом углу?", qopts: [E.ic("right") + " Повернуть направо", E.ic("left") + " Повернуть налево", E.ic("straight") + " Идти прямо"], ok: 1, why: "«Biegen Sie links ab» — поверните налево." },
          { say: "Schönen Tag noch!", opts: [{ t: "Vielen Dank!", ok: true }, { t: "Bitte schön.", why: "«Bitte schön» говорят, протягивая вещь. За помощь благодарят: «Vielen Dank!»" }, { t: "Tut mir leid.", why: "За помощь благодарят: «Danke»." }] }
        ],
        hotelEarly: [{ say: hi + "! Willkommen im Hotel." }],
        hotelAgain: [{ say: "Hallo noch mal! Ihr Zimmer ist " + E.room + ". Möchten Sie sich ausruhen?", opts: [{ t: "Ja, bitte. Gute Nacht!", ok: true, then: E.rest }, { t: "Nein, danke. Bis später!", ok: true }] }],
        hotel: [
          { say: hi + "! Wie kann ich Ihnen helfen?", opts: [{ t: "Hallo, ich habe eine Reservierung.", ok: true }, { t: "Ein " + food + ", bitte.", re: "Tut mir leid, das ist ein Hotel, kein Supermarkt.", why: "Вы в отеле: скажите, что у вас бронь — «Ich habe eine Reservierung»." }, { t: "Auf Wiedersehen!", re: "Äh… auf Wiedersehen?", why: "Вы только пришли: поздоровайтесь и скажите про бронь." }] },
          { say: "Sehr gut. Wie ist Ihr Name, bitte?", opts: [{ t: "Mein Name ist Alex.", ok: true }, { t: "Gut, danke.", re: "Entschuldigung, ich meine Ihren Namen.", why: "Спросили имя: «Wie ist Ihr Name?» → «Mein Name ist…»." }, { t: "Zwanzig Euro.", re: "Wie bitte? Ihr Name, bitte.", why: "Спросили имя, а не цену." }] },
          { say: "Danke, Alex. Wie viele Nächte bleiben Sie?", opts: [{ t: "Drei Nächte.", ok: true }, { t: "Um drei Uhr.", re: "Nein, wie viele Nächte?", why: "«Nächte» — ночи. Ответ: «Drei Nächte»." }, { t: "Zimmer drei.", re: "Wie viele Nächte, bitte?", why: "Спрашивают, на сколько ночей." }] },
          { say: "Darf ich Ihren Reisepass sehen, bitte?", opts: [{ t: "Ja, bitte schön.", ok: true }, { t: "Nein, danke.", re: "Tut mir leid, ich brauche Ihren Pass.", why: "Без паспорта не заселят — протяните его: «Bitte schön»." }, { t: "Entschuldigung, wo ist das Hotel?", re: "Sie sind im Hotel!", why: "Вы уже в отеле." }] },
          { say: "Perfekt. Hier ist Ihr Schlüssel. Ihr Zimmer ist " + E.room + ", im " + st[E.floor] + " Stock. Der " + lift + " ist da drüben." },
          E.roomQuiz("Also, welches Zimmer?", "Послушайте ещё раз: «Ihr Zimmer ist …»."),
          { fn: E.giveKey },
          { say: "Einen schönen Aufenthalt!", opts: [{ t: "Danke!", ok: true }, { t: "Tut mir leid!", why: "Благодарим: «Danke!»." }] }
        ],
        shopEarly: [{ say: "Hallo! Sie sehen müde aus. Gehen Sie zuerst ins Hotel!" }], shopAfter: [{ say: "Hallo noch mal! Schönen Tag!" }],
        shop: [
          { say: (AT ? "Grüß Gott" : "Hallo") + "! Sagen Sie Bescheid, wenn Sie etwas brauchen." },
          { say: "Nehmen Sie, was Sie brauchen.", shop: true },
          { say: function () { return "Das macht " + E.say(E.total()) + ", bitte. Bar oder mit Karte?"; }, opts: [{ t: "Bar, bitte.", ok: true }, { t: "Mit Karte, bitte.", ok: true }, { t: "Drei Nächte.", re: "Wie bitte? Bar oder mit Karte?", why: "Спрашивают, как платите: «bar» — наличными, «mit Karte» — картой." }] },
          { say: function () { return "Gut. Das macht " + E.say(E.total()) + "."; }, pay: function () { return E.total(); } },
          { say: "Brauchen Sie " + (AT ? "ein Sackerl" : "eine Tüte") + "?", opts: [{ t: "Nein, danke.", ok: true }, { t: "Ja, bitte.", ok: true }, { t: "Biegen Sie links ab.", re: "Wie bitte?", why: "Предлагают пакет: «Ja, bitte» или «Nein, danke»." }] },
          { fn: E.giveShop },
          { say: "Hier ist Ihr" + (AT ? "e Rechnung" : " Bon") + ". Schönen Tag noch!", opts: [{ t: "Danke, gleichfalls!", ok: true }, { t: "Entschuldigung.", why: "На пожелание отвечают: «Danke, gleichfalls!» — «Спасибо, и вам!»" }] }
        ],
        cafeEarly: [{ say: "Hallo! Wir haben gerade viel zu tun, kommen Sie später!" }], cafeAfter: [{ say: "Hallo noch mal! Guten Appetit!" }],
        cafe: [
          { say: "Hallo! Wir haben Kaffee und Tee. Was darf es sein?", opts: [{ t: AT ? "Eine Melange, bitte." : "Einen Milchkaffee, bitte.", ok: true }, { t: "Wo ist das Hotel?", re: "Entschuldigung, was möchten Sie trinken?", why: "Это кафе — закажите кофе" + (AT ? " (в Вене — «Melange», кофе с молоком)." : ": «Einen Milchkaffee, bitte».") }, { t: "Ich habe eine Reservierung.", re: "Das ist ein Café!", why: "Бронь — в отеле. Здесь заказываем напиток." }] },
          { say: "Gern! Klein oder groß?", opts: [{ t: "Groß, bitte.", ok: true }, { t: "Klein, bitte.", re: "Klein?", why: "По заданию нужен большой — «groß»." }, { t: "Drei Nächte.", re: "Wie bitte? Klein oder groß?", why: "Спрашивают размер: klein — маленький, groß — большой." }] },
          { say: AT ? "Zum Hiertrinken oder zum Mitnehmen?" : "Für hier oder zum Mitnehmen?", opts: [{ t: "Zum Mitnehmen, bitte.", ok: true }, { t: AT ? "Zum Hiertrinken, bitte." : "Für hier, bitte.", re: "Hier?", why: "Нужно с собой: «zum Mitnehmen»." }, { t: "Ja, bitte.", re: "Was denn jetzt?", why: "Это вопрос «или — или»: выберите вариант." }] },
          { say: "Das macht " + E.say(360) + ", bitte.", pay: 360 },
          { fn: E.giveCoffee },
          { say: "Bitte schön. Einmal groß zum Mitnehmen!", opts: [{ t: "Danke!", ok: true }, { t: "Tut mir leid.", why: "Благодарим: «Danke!»" }] }
        ],
        stationEarly: [{ say: "Willkommen bei der U-Bahn! Die Züge fahren alle fünf Minuten." }], stationAfter: [{ say: "Gute Fahrt!" }],
        station: [
          { say: "Hallo! Wohin möchten Sie?", opts: [{ t: "Zum Museum, bitte.", ok: true }, { t: "Zum Hotel, bitte.", re: "Zum Hotel? Das ist ganz nah. Sie brauchen keine U-Bahn!", why: "По заданию едем в музей: «Zum Museum, bitte»." }, { t: "Einen großen Kaffee.", re: "Ha! Nicht hier.", why: "Это касса метро. Скажите, куда едете." }] },
          { say: "Einfach oder hin und zurück?", opts: [{ t: "Hin und zurück, bitte.", ok: true }, { t: "Einfach, bitte.", re: "Nur eine Richtung?", why: "Нужно туда и обратно: «hin und zurück». «Einfach» — в одну сторону." }] },
          { say: "Das macht " + E.say(AT ? 480 : 640) + ", bitte.", pay: AT ? 480 : 640 },
          { say: "Hier ist Ihr" + (AT ? " Fahrschein" : "e Fahrkarte") + ". Der Zug zum Museum fährt von Gleis zwei." },
          { say: "Welches Gleis?", quiz: "С какого пути поезд?", qopts: [E.ic("n2") + " 2", E.ic("n1") + " 1", E.ic("n3") + " 3"], ok: 0, why: "«Gleis zwei» — путь 2." },
          { fn: E.giveTicket }
        ],
        museumEarly: [{ say: "Hallo! Das Museum ist weit weg vom Hotel. Fahren Sie mit der U-Bahn!" }], museumAfter: [{ say: "Willkommen zurück! Viel Spaß im Museum!" }],
        museum: function () {
          var close = E.pick([[5, 0], [5, 30], [6, 0]]), ct = close[1] ? "halb " + (close[0] === 5 ? "sechs" : "sieben") : (close[0] === 5 ? "fünf" : "sechs") + " Uhr";
          return [
            { say: hi + "! Willkommen im Museum.", opts: [{ t: "Eine Eintrittskarte für einen Erwachsenen, bitte.", ok: true }, { t: "Groß, bitte.", re: "Groß? Was denn?", why: "Попросите билет: «Eine Eintrittskarte für einen Erwachsenen, bitte»." }, { t: "Hier ist der Schlüssel.", re: "Wie bitte?", why: "Здесь покупаем билет." }] },
            { say: "Das macht " + E.say(1400) + ", bitte.", pay: 1400 },
            { say: "Hier sind Ihre Karte und ein Plan.", opts: [{ t: "Danke! Wann schließt das Museum?", ok: true }, { t: "Wo ist das Hotel?", re: "Das Hotel? In der Nähe vom Park.", why: "По заданию нужно узнать, во сколько закрывается музей: «Wann schließt das Museum?»" }] },
            { say: "Heute schließen wir um " + ct + "." },
            E.closeQuiz(close, "Wann?", "Во сколько закрывается музей?", "Внимание: «halb sechs» — это 17:30 (половина шестого), а не 6:30!"),
            { say: "Viel Spaß!", opts: [{ t: "Danke!", ok: true }, { t: "Tut mir leid.", why: "Благодарим: «Danke!»" }] }
          ];
        },
        timeAsk: function (t) {
          var r = P.timePhrase(t) + ".", w1 = P.timePhrase(t + 60) + ".", w2 = P.timePhrase(t + 30) + "."; if (w2 === r) w2 = P.timePhrase(t - 45) + ".";
          return [{ say: "Entschuldigung, wie spät ist es?", opts: [{ t: r, ok: true }, { t: w1, re: "Wirklich? Mein Handy sagt etwas anderes…", why: "Посмотрите на часы вверху (" + E.clock(t) + ") и округлите до четверти часа." }, { t: w2, re: "Hm, sicher?", why: "Сейчас " + E.clock(t) + ". «halb drei» = 2:30 (половина третьего), «Viertel nach» — четверть после, «Viertel vor» — без четверти." }] },
            { say: "Vielen Dank!", opts: [{ t: "Bitte!", ok: true }, { t: "Entschuldigung.", why: "На «спасибо» отвечают «Bitte!» или «Gern geschehen!»" }] }];
        },
        landmark: function (L) {
          return [{ say: L.text }, { say: "Was ist das?", quiz: "Что такое " + L.ru + "?", qopts: E.shuffleQuiz(L.quiz), ok: -1, why: "Прочитайте табличку ещё раз (кнопка ▶)." }, { say: "Mach ein Foto!", opts: [{ t: "Bitte lächeln!", ok: true, then: E.photo }, { t: "Tschüss!", re: "Warte, zuerst ein Foto!", why: "Сначала фото: «Bitte lächeln!» — «Улыбочку!»" }] }];
        }
      };
    }
  };
  function AT_CAFE() { return "Kellner"; }
  (window.CITY_PACKS = window.CITY_PACKS || {}).de = P;
})();
