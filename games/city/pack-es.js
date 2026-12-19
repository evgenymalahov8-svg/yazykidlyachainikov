/* Языковой пакет: испанский (Мадрид — испанский Испании / Мехико — латиноамериканский). */
(function () {
  "use strict";
  var U = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
  var DEC = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  var CEN = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
  function n(v) { if (v < 30) return U[v]; if (v < 100) return DEC[Math.floor(v / 10)] + (v % 10 ? " y " + U[v % 10] : ""); if (v === 100) return "cien"; if (v < 1000) return CEN[Math.floor(v / 100)] + (v % 100 ? " " + n(v % 100) : ""); return v === 1000 ? "mil" : n(Math.floor(v / 1000)) + " mil" + (v % 1000 ? " " + n(v % 1000) : ""); }
  var HRS = ["doce", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"];
  function horas(h) { return (h === 1 ? "la una" : "las " + HRS[h]); }
  var P = {
    lang: "es", course: "spanish", courseName: "испанского",
    keys: { set: "es_v1_settings", prog: "es_v1_progress", srs: "es_v1_srs", save: "es_v1_city" },
    cityParam: { madrid: "uk", mexico: "us" },
    cities: {
      uk: { id: "madrid", name: "Мадрид", inName: "в Мадриде", label: "Madrid", langRu: "по-испански", tts: "es-ES", cur: "€", curAfter: true, minor: true, start: 4000, drive: "right",
        money: [[2000, "20 €", 1], [1000, "10 €", 1], [500, "5 €", 1], [200, "2 €", 0], [100, "1 €", 0], [50, "50 cént.", 0], [20, "20 cént.", 0], [10, "10 cént.", 0]],
        signs: { hotel: "HOTEL", shop: "SUPERMERCADO", cafe: "CAFETERÍA", station: "METRO", museum: "MUSEO", books: "LIBRERÍA", busstop: "PARADA" }, stationColor: "#2a62b5",
        decor: "planter", cars: [["taxi", "#f2f2f2"], ["car", "#e5484d"], ["bus", "#e5484d"], ["car", "#5a8ed8"], ["car", "#2b2b33"]], build: "plain", park: "el Retiro",
        landmarks: [
          { id: "palacio", type: "palace", o: { stone: "#f3eee2", flag: "#e5484d" }, name: "el Palacio Real", ru: "Королевский дворец", text: "Este es el Palacio Real. Es muy grande y muy bonito. Es un palacio famoso y antiguo.", quiz: ["Большой старый королевский дворец", "Колесо обозрения", "Станция метро"] },
          { id: "alcala", type: "gate", o: { stone: "#e6d8b8" }, name: "la Puerta de Alcalá", ru: "Ворота Алькала", text: "Esta es la Puerta de Alcalá. Es una puerta antigua y famosa. Está en el centro de Madrid.", quiz: ["Старинные знаменитые ворота", "Высокая телебашня", "Кафе"] },
          { id: "cibeles", type: "column", o: {}, name: "la columna del parque", ru: "Колонна у парка", text: "Esta es una columna muy alta y antigua. Es muy bonita. Mucha gente hace fotos aquí.", quiz: ["Высокая старинная колонна", "Королевский дворец", "Мост"] }
        ] },
      us: { id: "mexico", name: "Мехико", inName: "в Мехико", label: "Ciudad de México", langRu: "по-испански", tts: "es-MX", cur: "$", minor: false, start: 1500, drive: "right",
        money: [[500, "$500", 1], [200, "$200", 1], [100, "$100", 1], [50, "$50", 1], [20, "$20", 1], [10, "$10", 0], [5, "$5", 0], [1, "$1", 0]],
        signs: { hotel: "HOTEL", shop: "TIENDA", cafe: "CAFÉ", station: "METRO", museum: "MUSEO", books: "LIBRERÍA", busstop: "PARADA" }, stationColor: "#e07a1f",
        decor: "planter", cars: [["taxi", "#e5487a"], ["car", "#f2f2f2"], ["bus", "#3fae5a"], ["taxi", "#e5487a"], ["car", "#5a8ed8"]], build: "pastel", park: "Chapultepec",
        landmarks: [
          { id: "angel", type: "column", o: {}, name: "el Ángel de la Independencia", ru: "Ангел Независимости", text: "Este es el Ángel de la Independencia. Es una columna muy alta. El ángel es dorado y muy bonito.", quiz: ["Высокая колонна с золотым ангелом", "Старый собор", "Рынок"] },
          { id: "bellas", type: "palace", o: { stone: "#f2ede4", dome: "#e0a12e" }, name: "el Palacio de Bellas Artes", ru: "Дворец изящных искусств", text: "Este es el Palacio de Bellas Artes. Es un edificio muy famoso y muy bonito. Tiene una cúpula dorada.", quiz: ["Знаменитый дворец с золотым куполом", "Вокзал", "Колесо обозрения"] },
          { id: "arco", type: "gate", o: { arch: true, stone: "#d9c7a6" }, name: "el arco del parque", ru: "Арка в парке", text: "Este es un arco muy antiguo. Está en un parque famoso. Es muy bonito para las fotos.", quiz: ["Старинная арка в парке", "Небоскрёб", "Отель"] }
        ] }
    },
    pages: function (C, MX) {
      return [
        { t: "Вежливые слова", w: [["disculpe", "excuse", "извините (чтобы обратиться)"], ["por favor", "please", "пожалуйста"], ["gracias", "thanks", "спасибо"], ["perdón", "sorry", "простите"], ["aquí tiene", "give", "вот, пожалуйста (протягивая)"]] },
        { t: "Дорога", w: [["izquierda", "left", "налево"], ["derecha", "right", "направо"], [MX ? "derecho" : "todo recto", "straight", "прямо"], ["gire", "turn", "поверните"], ["dónde", "pin", "где"]] },
        { t: "Отель", w: [["llave", "key", "ключ"], ["habitación", "door", "номер, комната"], ["pasaporte", "passport", "паспорт"], [MX ? "elevador" : "ascensor", "lift", "лифт"], ["noche", "moon", "ночь"]] },
        { t: "Магазин", w: [["agua", "water", "вода"], [MX ? "torta" : "bocadillo", "sandwich", MX ? "торта (мексиканский сэндвич)" : "бокадильо (сэндвич)"], ["bolsa", "bag", "пакет"], ["ticket", "receipt", "чек"]] },
        { t: "Деньги", w: [["efectivo", "cash", "наличные"], ["tarjeta", "card", "карта"], ["cambio", "coin", "сдача"]] },
        { t: "Кафе", w: [["café", "coffee", "кофе"], ["té", "tea", "чай"], [MX ? "chico" : "pequeño", "cupS", "маленький"], ["grande", "cupL", "большой"]] },
        { t: "Время", w: [["en punto", "oclock", "ровно"], ["y media", "halfpast", "и половина (30 минут)"], ["y cuarto", "quarterpast", "и четверть (15 минут)"], [MX ? "cuarto para" : "menos cuarto", "quarterto", "без четверти"]] },
        { t: "Транспорт", w: [[MX ? "boleto" : "billete", "ticket", "билет"], [MX ? "sencillo" : "solo ida", "n1", "в одну сторону"], [MX ? "redondo" : "ida y vuelta", "n2", "туда и обратно"], ["museo", "house", "музей"]] },
        { t: "Город", w: [["famoso", "star", "знаменитый"], ["antiguo", "clock0", "старинный"], ["alto", "straight", "высокий"], ["bonito", "heart", "красивый"], ["fotos", "camera", "фото"]] }
      ];
    },
    suffix: function (w) { return w.length > 3 ? "(?:s|es|a|as)?" : "(?:s)?"; },
    priceSay: function (c, C) { if (!C.minor) return n(c) + " " + (c === 1 ? "peso" : "pesos"); var e = Math.floor(c / 100), r = c % 100; return n(e).replace(/^uno$/, "un") + " " + (e === 1 ? "euro" : "euros") + (r ? " con " + n(r) : ""); },
    timePhrase: function (t, MX) {
      var h = Math.floor(t / 60) % 12 || 12, m = Math.round((t % 60) / 15) * 15; if (m === 60) { m = 0; h = h % 12 + 1; }
      var nx = h % 12 + 1, ser = function (hh) { return hh === 1 ? "Es " + horas(hh) : "Son " + horas(hh); };
      if (m === 0) return ser(h) + " en punto"; if (m === 15) return ser(h) + " y cuarto"; if (m === 30) return ser(h) + " y media";
      return MX ? "Es un cuarto para " + horas(nx) : ser(nx) + " menos cuarto";
    },
    roles: { guide: ["Lucía", "Diego"], hotel: "Recepcionista", shop: "Cajera", cafe: "Camarero", station: "Taquilla", museum: "Guía del museo" },
    quests: function (C) {
      return { way: "Спросите у прохожего, как пройти к отелю", hotel: "Найдите отель по объяснению и заселитесь", shop: "Купите воду и сэндвич в магазине (" + C.signs.shop + ")", cafe: "Закажите большой кофе с собой в кафе", metro: "Купите в метро (" + C.signs.station + ") билет до музея туда и обратно", museum: "Купите билет в музей и узнайте, во сколько он закрывается", sights: "Посмотрите и сфотографируйте достопримечательности: " + C.landmarks.map(function (l) { return l.ru; }).join(", "), free: "Гуляйте по городу: прохожие будут спрашивать время" };
    },
    goods: function (C) { var mx = !C.minor; return { list: mx ? [["agua", "water", 18], ["torta", "sandwich", 45], ["manzana", "apple", 12], ["papas", "chips", 20], ["chocolate", "chocolate", 25], ["plátano", "banana", 8], ["jugo", "juice", 22], ["leche", "milk", 28]] : [["agua", "water", 90], ["bocadillo", "sandwich", 350], ["manzana", "apple", 60], ["patatas fritas", "chips", 150], ["chocolate", "chocolate", 180], ["plátano", "banana", 40], ["zumo", "juice", 190], ["leche", "milk", 110]], want: mx ? ["agua", "torta"] : ["agua", "bocadillo"], wantRu: "вода и сэндвич (" + (mx ? "torta" : "bocadillo") + ")" }; },
    chat: function (C) { return ["¡Hola! ¡Qué buen día!", "¡Bienvenido a " + C.label + "!", "¡Perdón, tengo prisa!", "¡Buenos días!", "El museo es muy bonito.", "¿Has visto " + C.landmarks[0].name + "? ¡Es precioso!"]; },
    words: { cashKey: "efectivo", cardKey: "tarjeta", changeKey: "cambio", parkSay: function (C) { return "Bienvenido al parque " + C.park + ". Es un parque grande y muy bonito."; }, notEnough: "Perdón, no es suficiente.", tap: function () { return "Acerque la tarjeta, por favor. ¡Gracias!"; }, change: function (s) { return "Gracias. Aquí tiene su cambio: " + s + "."; }, exact: "Gracias. Está justo." },
    script: function (E) {
      var C = E.C, MX = !C.minor, ust = MX ? "derecho" : "todo recto", lift = MX ? "elevador" : "ascensor", food = MX ? "torta" : "bocadillo", pisos = ["", "primer", "segundo", "tercer", "cuarto", "quinto"];
      var tp = function (t) { return P.timePhrase(t, MX); };
      return {
        guideAgain: [{ say: "¡Hola otra vez! ¿El hotel? Siga " + ust + " hasta la esquina, gire a la izquierda y suba por la calle. En la siguiente esquina, gire a la derecha. El hotel está a la izquierda." }],
        guide: [
          { say: "¡Hola! Parece perdido. ¿Le puedo ayudar?" },
          { say: "¿Qué necesita?", opts: [{ t: "Disculpe, ¿dónde está el hotel?", ok: true }, { t: "¿Qué hora es?", re: tp(E.now()) + ". Pero, ¿qué busca?", why: "Вы спросили время, а нужно спросить дорогу: «¿Dónde está…?» — «Где находится…?»" }, { t: "Un café, por favor.", re: "¿Perdón? ¡Yo no soy una cafetería!", why: "Это заказ в кафе. Дорогу спрашивают так: «Disculpe, ¿dónde está…?»" }] },
          { say: "¿El hotel? ¡Fácil! Siga " + ust + " hasta la esquina. Gire a la izquierda y suba por la calle. En la siguiente esquina, gire a la derecha. El hotel está a la izquierda." },
          { say: "Primero…", quiz: "Куда идти сначала?", qopts: [E.ic("straight") + " Прямо до угла", E.ic("left") + " Налево", E.ic("right") + " Направо"], ok: 0, why: "«Siga " + ust + " hasta la esquina» — идите прямо до угла." },
          { say: "¿Y en la esquina?", quiz: "Что делать на первом углу?", qopts: [E.ic("right") + " Повернуть направо", E.ic("left") + " Повернуть налево", E.ic("straight") + " Идти прямо"], ok: 1, why: "«Gire a la izquierda» — поверните налево." },
          { say: "¡Que tenga un buen día!", opts: [{ t: "¡Muchas gracias!", ok: true }, { t: "Aquí tiene.", why: "«Aquí tiene» говорят, протягивая вещь. За помощь благодарят: «¡Muchas gracias!»" }, { t: "Perdón.", why: "За помощь благодарят: «Gracias»." }] }
        ],
        hotelEarly: [{ say: "¡Buenas tardes! Bienvenido al hotel." }],
        hotelAgain: [{ say: "¡Hola otra vez! Su habitación es la " + E.room + ". ¿Quiere descansar?", opts: [{ t: "Sí, por favor. ¡Buenas noches!", ok: true, then: E.rest }, { t: "No, gracias. ¡Hasta luego!", ok: true }] }],
        hotel: [
          { say: "¡Buenas tardes! ¿En qué le puedo ayudar?", opts: [{ t: "Hola, tengo una reserva.", ok: true }, { t: "Un " + food + ", por favor.", re: "Perdón, esto es un hotel, no una tienda.", why: "Вы в отеле: скажите, что у вас бронь — «Tengo una reserva»." }, { t: "¡Adiós!", re: "Eh… ¿adiós?", why: "Вы только пришли: поздоровайтесь и скажите про бронь." }] },
          { say: "Muy bien. ¿Cómo se llama, por favor?", opts: [{ t: "Me llamo Alex.", ok: true }, { t: "Muy bien, gracias.", re: "Perdón, le pregunto su nombre.", why: "Спросили имя: «¿Cómo se llama?» → «Me llamo…»." }, { t: "Veinte euros.", re: "¿Perdón? Su nombre, por favor.", why: "Спросили имя, а не цену." }] },
          { say: "Gracias, Alex. ¿Cuántas noches se queda?", opts: [{ t: "Tres noches.", ok: true }, { t: "A las tres.", re: "No, ¿cuántas noches?", why: "«noches» — ночи. Ответ: «Tres noches»." }, { t: "Habitación tres.", re: "¿Cuántas noches, por favor?", why: "Спрашивают, на сколько ночей." }] },
          { say: "¿Me enseña su pasaporte, por favor?", opts: [{ t: "Sí, aquí tiene.", ok: true }, { t: "No, gracias.", re: "Perdón, necesito su pasaporte.", why: "Без паспорта не заселят — протяните его: «Aquí tiene»." }, { t: "Disculpe, ¿dónde está el hotel?", re: "¡Está en el hotel!", why: "Вы уже в отеле." }] },
          { say: "Perfecto. Aquí tiene su llave. Su habitación es la " + E.room + ", en el " + pisos[E.floor] + " piso. El " + lift + " está allí." },
          E.roomQuiz("Entonces, ¿qué habitación?", "Послушайте ещё раз: «Su habitación es la …»."),
          { fn: E.giveKey },
          { say: "¡Disfrute de su estancia!", opts: [{ t: "¡Gracias!", ok: true }, { t: "¡Perdón!", why: "Благодарим: «¡Gracias!»." }] }
        ],
        shopEarly: [{ say: "¡Hola! Parece cansado. ¡Primero vaya al hotel!" }], shopAfter: [{ say: "¡Hola otra vez! ¡Que tenga un buen día!" }],
        shop: [
          { say: "¡Hola! Si necesita algo, dígame." },
          { say: "Tome lo que necesite.", shop: true },
          { say: function () { return "Son " + E.say(E.total()) + ", por favor. ¿En efectivo o con tarjeta?"; }, opts: [{ t: "En efectivo.", ok: true }, { t: "Con tarjeta.", ok: true }, { t: "Tres noches.", re: "¿Perdón? ¿Efectivo o tarjeta?", why: "Спрашивают, как платите: «efectivo» — наличные, «tarjeta» — карта." }] },
          { say: function () { return "Vale. Son " + E.say(E.total()) + "."; }, pay: function () { return E.total(); } },
          { say: "¿Quiere una bolsa?", opts: [{ t: "No, gracias.", ok: true }, { t: "Sí, por favor.", ok: true }, { t: "Gire a la izquierda.", re: "¿Perdón? ¿Una bolsa?", why: "Предлагают пакет: «Sí, por favor» или «No, gracias»." }] },
          { fn: E.giveShop },
          { say: "Aquí tiene su ticket. ¡Que tenga un buen día!", opts: [{ t: "¡Gracias, igualmente!", ok: true }, { t: "Disculpe.", why: "На пожелание отвечают: «¡Gracias, igualmente!» — «Спасибо, и вам!»" }] }
        ],
        cafeEarly: [{ say: "¡Hola! Ahora estamos ocupados, vuelva más tarde." }], cafeAfter: [{ say: "¡Hola otra vez! ¡Disfrute su café!" }],
        cafe: [
          { say: "¡Hola! Tenemos café y té. ¿Qué le pongo?", opts: [{ t: "Un café con leche, por favor.", ok: true }, { t: "¿Dónde está el hotel?", re: "Perdón, ¿qué quiere tomar?", why: "Это кафе — закажите кофе: «Un café con leche, por favor»." }, { t: "Tengo una reserva.", re: "¡Esto es una cafetería!", why: "Бронь — в отеле. Здесь заказываем напиток." }] },
          { say: "¡Claro! ¿" + (MX ? "Chico" : "Pequeño") + " o grande?", opts: [{ t: "Grande, por favor.", ok: true }, { t: (MX ? "Chico" : "Pequeño") + ", por favor.", re: "¿" + (MX ? "Chico" : "Pequeño") + "?", why: "По заданию нужен большой — «grande»." }, { t: "Tres noches.", re: "¿Perdón? ¿Pequeño o grande?", why: "Спрашивают размер." }] },
          { say: MX ? "¿Para aquí o para llevar?" : "¿Para tomar aquí o para llevar?", opts: [{ t: "Para llevar, por favor.", ok: true }, { t: "Para aquí, por favor.", re: "¿Aquí?", why: "Нужно с собой: «para llevar»." }, { t: "Sí, por favor.", re: "Perdón, ¿cuál?", why: "Это вопрос «или — или»: выберите вариант." }] },
          { say: "Son " + E.say(MX ? 55 : 280) + ", por favor.", pay: MX ? 55 : 280 },
          { fn: E.giveCoffee },
          { say: "Aquí tiene. Un café con leche grande. ¡Que aproveche!", opts: [{ t: "¡Gracias!", ok: true }, { t: "Perdón.", why: "Благодарим: «¡Gracias!»" }] }
        ],
        stationEarly: [{ say: "¡Bienvenido al metro! Hay trenes cada cinco minutos." }], stationAfter: [{ say: "¡Buen viaje!" }],
        station: [
          { say: "¡Hola! ¿Adónde va?", opts: [{ t: "Al museo, por favor.", ok: true }, { t: "Al hotel, por favor.", re: "¿Al hotel? Está aquí cerca, ¡no necesita el metro!", why: "По заданию едем в музей: «Al museo, por favor»." }, { t: "Un café grande.", re: "¡Ja! Aquí no.", why: "Это касса метро. Скажите, куда едете." }] },
          { say: MX ? "¿Sencillo o redondo?" : "¿Solo ida o ida y vuelta?", opts: [{ t: MX ? "Redondo, por favor." : "Ida y vuelta, por favor.", ok: true }, { t: MX ? "Sencillo, por favor." : "Solo ida, por favor.", re: "¿Solo un viaje?", why: "Нужно туда и обратно: " + (MX ? "«redondo»" : "«ida y vuelta»") + "." }] },
          { say: "Son " + E.say(MX ? 10 : 300) + ", por favor.", pay: MX ? 10 : 300 },
          { say: "Aquí tiene su " + (MX ? "boleto" : "billete") + ". El tren al museo sale del andén dos." },
          { say: "¿Qué andén?", quiz: "С какой платформы поезд?", qopts: [E.ic("n2") + " 2", E.ic("n1") + " 1", E.ic("n3") + " 3"], ok: 0, why: "«andén dos» — платформа 2." },
          { fn: E.giveTicket }
        ],
        museumEarly: [{ say: "¡Hola! El museo está lejos del hotel. ¡Vaya en metro!" }], museumAfter: [{ say: "¡Bienvenido otra vez! ¡Disfrute del museo!" }],
        museum: function () {
          var close = E.pick([[5, 0], [5, 30], [6, 0]]), hw = ["", "", "", "", "", "cinco", "seis"][close[0]], ct = "a las " + hw + (close[1] ? " y media" : " en punto");
          return [
            { say: "¡Buenas tardes! Bienvenido al museo.", opts: [{ t: "Una entrada de adulto, por favor.", ok: true }, { t: "Grande, por favor.", re: "¿Grande? ¿El qué?", why: "Попросите билет: «Una entrada de adulto, por favor»." }, { t: "Aquí tiene la llave.", re: "¿Perdón?", why: "Здесь покупаем билет." }] },
            { say: "Son " + E.say(MX ? 90 : 1200) + ", por favor.", pay: MX ? 90 : 1200 },
            { say: "Aquí tiene su entrada y un mapa.", opts: [{ t: "¡Gracias! ¿A qué hora cierra el museo?", ok: true }, { t: "¿Dónde está el hotel?", re: "¿El hotel? Está cerca del parque.", why: "По заданию нужно узнать, во сколько закрывается музей: «¿A qué hora cierra el museo?»" }] },
            { say: "Hoy cerramos " + ct + "." },
            E.closeQuiz(close, "¿A qué hora?", "Во сколько закрывается музей?", "«y media» — с половиной, «en punto» — ровно."),
            { say: "¡Disfrute de la visita!", opts: [{ t: "¡Gracias!", ok: true }, { t: "Perdón.", why: "Благодарим: «¡Gracias!»" }] }
          ];
        },
        timeAsk: function (t) {
          var r = tp(t) + ".", w1 = tp(t + 60) + ".", w2 = tp(t + 30) + "."; if (w2 === r) w2 = tp(t - 45) + ".";
          return [{ say: "Disculpe, ¿qué hora es?", opts: [{ t: r, ok: true }, { t: w1, re: "¿De verdad? Mi móvil dice otra cosa…", why: "Посмотрите на часы вверху (" + E.clock(t) + ") и округлите до четверти часа." }, { t: w2, re: "Mmm, ¿seguro?", why: "Сейчас " + E.clock(t) + ". «y media» — половина, «y cuarto» — четверть, «" + (MX ? "cuarto para" : "menos cuarto") + "» — без четверти." }] },
            { say: "¡Muchas gracias!", opts: [{ t: "¡De nada!", ok: true }, { t: "Disculpe.", why: "На «спасибо» отвечают «¡De nada!»" }] }];
        },
        landmark: function (L) {
          return [{ say: L.text }, { say: "¿Qué es?", quiz: "Что такое " + L.ru + "?", qopts: E.shuffleQuiz(L.quiz), ok: -1, why: "Прочитайте табличку ещё раз (кнопка ▶)." }, { say: "¡Haga una foto!", opts: [{ t: "¡Patata!", ok: true, then: E.photo }, { t: "¡Adiós!", re: "¡Espere, primero haga una foto!", why: "Сначала фото: испанцы говорят «¡Patata!» (как наше «Скажите сыр!»)." }] }];
        }
      };
    }
  };
  (window.CITY_PACKS = window.CITY_PACKS || {}).es = P;
})();
