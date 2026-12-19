/* Языковой пакет: английский (Лондон / Нью-Йорк). Формат пакета описан в city.js. */
(function () {
  "use strict";
  var NUMW = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
  function n(v) { if (v <= 20) return NUMW[v]; var t = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"][Math.floor(v / 10)]; return t + (v % 10 ? "-" + NUMW[v % 10] : ""); }
  var H12 = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  var P = {
    lang: "en", course: "english", courseName: "английского",
    keys: { set: "en_v1_settings", prog: "en_v1_progress", srs: "en_v1_srs", save: "en_v1_city" },
    cityParam: { london: "uk", newyork: "us" },
    cities: {
      uk: { id: "london", name: "Лондон", inName: "в Лондоне", label: "London", tts: "en-GB", cur: "£", minor: true, start: 4000, drive: "left",
        money: [[2000, "£20", 1], [1000, "£10", 1], [500, "£5", 1], [200, "£2", 0], [100, "£1", 0], [50, "50p", 0], [20, "20p", 0], [10, "10p", 0]],
        signs: { hotel: "HOTEL", shop: "MINI MARKET", cafe: "CAFÉ", station: "UNDERGROUND", museum: "MUSEUM", pharmacy: "PHARMACY", busstop: "BUS STOP" }, stationColor: "#d73a3a",
        decor: "phonebox", cars: [["bus", "#d32f2f"], ["car", "#2b2b33"], ["car", "#5a8ed8"], ["bus", "#d32f2f"], ["car", "#3fae5a"]], build: "brick",
        park: "Hyde Park",
        landmarks: [
          { id: "bigben", type: "clocktower", o: {}, name: "Big Ben", ru: "Биг-Бен", text: "This is Big Ben. It is a famous clock tower. It is very old and very tall.", quiz: ["Знаменитая старая башня с часами", "Колесо обозрения", "Дворец короля"] },
          { id: "eye", type: "wheel", o: { color: "#f2f2f2", pod: "#9fd6ee" }, name: "the London Eye", ru: "Лондонский глаз", text: "This is the London Eye. It is a big wheel. You can see all of London from the top. The photos are beautiful!", quiz: ["Большое колесо обозрения", "Старый собор", "Станция метро"] },
          { id: "palace", type: "palace", o: { stone: "#ebe3cf", fence: true, flag: "#c0392b" }, name: "Buckingham Palace", ru: "Букингемский дворец", text: "This is Buckingham Palace. It is the King's home in London. It is famous and beautiful.", quiz: ["Дом короля в Лондоне", "Музей современного искусства", "Вокзал"] }
        ] },
      us: { id: "newyork", name: "Нью-Йорк", inName: "в Нью-Йорке", label: "New York", tts: "en-US", cur: "$", minor: true, start: 5000, drive: "right",
        money: [[2000, "$20", 1], [1000, "$10", 1], [500, "$5", 1], [100, "$1", 1], [25, "25¢", 0], [10, "10¢", 0], [5, "5¢", 0]],
        signs: { hotel: "HOTEL", shop: "DELI", cafe: "COFFEE", station: "SUBWAY", museum: "MUSEUM", pharmacy: "DRUGSTORE", busstop: "BUS STOP" }, stationColor: "#2f7d4a",
        decor: "hydrant", cars: [["taxi", "#f6c945"], ["taxi", "#f6c945"], ["car", "#5a8ed8"], ["car", "#e9e4da"], ["bus", "#3f8fdf"]], build: "brown",
        park: "Central Park",
        landmarks: [
          { id: "liberty", type: "statue", o: {}, name: "the Statue of Liberty", ru: "Статуя Свободы", text: "This is the Statue of Liberty. It is a famous statue. It is green and very tall. It is a symbol of New York.", quiz: ["Знаменитая зелёная статуя — символ города", "Старая башня с часами", "Мост через реку"] },
          { id: "empire", type: "skyscraper", o: {}, name: "the Empire State Building", ru: "Эмпайр-стейт-билдинг", text: "This is the Empire State Building. It is a very tall building. It is old and famous. The view from the top is beautiful!", quiz: ["Очень высокий знаменитый небоскрёб", "Королевский дворец", "Колесо обозрения"] },
          { id: "bridge", type: "gate", o: { arch: true, stone: "#e8e0cc" }, name: "the Washington Square Arch", ru: "Арка на Вашингтон-сквер", text: "This is the Washington Square Arch. It is an old and beautiful arch in a famous park.", quiz: ["Старая красивая арка в парке", "Станция метро", "Небоскрёб"] }
        ] }
    },
    pages: function (C, US) {
      return [
        { t: "Вежливые слова", w: [["excuse me", "excuse", "извините (чтобы обратиться)"], ["please", "please", "пожалуйста"], ["thank you", "thanks", "спасибо"], ["sorry", "sorry", "простите"], ["here you are", "give", "вот, пожалуйста (протягивая)"]] },
        { t: "Дорога", w: [["left", "left", "налево"], ["right", "right", "направо"], ["straight on", "straight", "прямо"], ["turn", "turn", "повернуть"], ["where", "pin", "где"]] },
        { t: "Отель", w: [["key", "key", "ключ"], ["room", "door", "номер, комната"], ["passport", "passport", "паспорт"], [US ? "elevator" : "lift", "lift", "лифт"], ["night", "moon", "ночь"]] },
        { t: "Магазин", w: [["water", "water", "вода"], ["sandwich", "sandwich", "сэндвич"], ["bag", "bag", "пакет"], ["receipt", "receipt", "чек"]] },
        { t: "Деньги", w: [["cash", "cash", "наличные"], ["card", "card", "карта"], ["change", "coin", "сдача"]] },
        { t: "Кафе", w: [["coffee", "coffee", "кофе"], ["tea", "tea", "чай"], ["small", "cupS", "маленький"], ["large", "cupL", "большой"]] },
        { t: "Время", w: [["o'clock", "oclock", "ровно (о часах)"], ["half past", "halfpast", "половина (30 минут)"], ["quarter past", "quarterpast", "четверть (15 минут)"], ["quarter to", "quarterto", "без четверти"]] },
        { t: "Транспорт", w: [["ticket", "ticket", "билет"], [US ? "one-way" : "single", "n1", "в одну сторону"], [US ? "round trip" : "return", "n2", "туда и обратно"], ["museum", "house", "музей"]] },
        { t: "Город", w: [["famous", "star", "знаменитый"], ["old", "clock0", "старый"], ["tall", "straight", "высокий"], ["beautiful", "heart", "красивый"], ["photo", "camera", "фото"]] }
      ];
    },
    suffix: function () { return "(?:s|es)?"; },
    priceSay: function (c, C) { var d = Math.floor(c / 100), r = c % 100, us = C.cur === "$"; return n(d) + " " + (us ? (d === 1 ? "dollar" : "dollars") : (d === 1 ? "pound" : "pounds")) + (r ? " " + n(r) : ""); },
    timePhrase: function (t) { var h = Math.floor(t / 60) % 12 || 12, m = Math.round((t % 60) / 15) * 15; if (m === 60) { m = 0; h = h % 12 + 1; } if (m === 0) return H12[h] + " o'clock"; if (m === 15) return "quarter past " + H12[h]; if (m === 30) return "half past " + H12[h]; return "quarter to " + H12[h % 12 + 1]; },
    roles: { guide: ["Kate", "Officer Diaz"], hotel: "Receptionist", shop: "Cashier", cafe: "Barista", station: "Ticket office", museum: "Museum guide", sign: "Sign" },
    quests: function (C) {
      return { way: "Спросите у прохожего, как пройти к отелю", hotel: "Найдите отель по объяснению и заселитесь", shop: "Купите воду и сэндвич в магазине (" + C.signs.shop + ")", cafe: "Закажите большой латте с собой в кафе", metro: "Купите в метро (" + C.signs.station + ") билет до музея туда и обратно", museum: "Купите билет в музей и узнайте, во сколько он закрывается", sights: "Посмотрите и сфотографируйте достопримечательности: " + C.landmarks.map(function (l) { return l.ru; }).join(", "), free: "Гуляйте по городу: прохожие будут спрашивать время" };
    },
    goods: function (C) { var us = C.cur === "$"; return { list: [["water", "water", 100], ["sandwich", "sandwich", 250], ["apple", "apple", 50], [us ? "chips" : "crisps", "chips", 120], ["chocolate", "chocolate", 150], ["banana", "banana", 40], ["juice", "juice", 180], ["milk", "milk", 110]], want: ["water", "sandwich"], wantRu: "вода и сэндвич" }; },
    chat: function (C) { return ["Hello! Lovely day, isn't it?", "Hi! Enjoy " + C.label + "!", "Sorry, I'm in a hurry!", "Good morning!", "The museum is great, you know.", "Have you seen " + C.landmarks[0].name + "? It's beautiful!"]; },
    words: { cashKey: "cash", cardKey: "card", changeKey: "change", parkSay: function (C) { return "Welcome to " + C.park + "! It is a big and beautiful park."; }, notEnough: "Sorry, that's not enough.", tap: function (C) { return C.cur === "$" ? "Just tap your card here. Thank you!" : "Just tap your card on the reader, please. Thank you!"; }, change: function (s) { return "Thank you. Here's your change: " + s + "."; }, exact: "Thank you. That's exactly right.", closed: "Sorry, we're closed today.", photo: "Take a photo!" },
    script: function (E) {
      var C = E.C, US = C.cur === "$";
      return {
        guideAgain: [{ say: "Hi again! The hotel? Go straight on to the corner, turn left and walk up the street. At the next corner, turn right. The hotel is on your left." }],
        guide: [
          { say: "Hello! You look lost. Can I help you?" },
          { say: "What do you need?", opts: [{ t: "Excuse me, where is the hotel?", ok: true }, { t: "What time is it?", re: "It's " + E.time(E.now()) + ". But what are you looking for?", why: "Вы спросили время, а нужно спросить дорогу к отелю: «Where is…?»" }, { t: "A coffee, please.", re: "Sorry? I'm not a café!", why: "Это заказ в кафе. Чтобы спросить дорогу, начните с «Excuse me, where is…?»" }] },
          { say: "The hotel? Easy! Go straight on to the corner. Turn left and walk up the street. At the next corner, turn right. The hotel is on your left." },
          { say: "So, first…", quiz: "Куда идти сначала?", qopts: [E.ic("straight") + " Прямо до угла", E.ic("left") + " Налево", E.ic("right") + " Направо"], ok: 0, why: "Первое — «Go straight on to the corner»: прямо до угла." },
          { say: "And at the corner?", quiz: "Что делать на первом углу?", qopts: [E.ic("right") + " Повернуть направо", E.ic("left") + " Повернуть налево", E.ic("straight") + " Идти прямо"], ok: 1, why: "«Turn left» — повернуть налево." },
          { say: "Have a nice day!", opts: [{ t: "Thank you very much!", ok: true }, { t: "Here you are.", why: "«Here you are» говорят, когда что-то протягивают. За помощь благодарят: «Thank you»." }, { t: "Sorry.", why: "За помощь благодарят: «Thank you»." }] }
        ],
        hotelEarly: [{ say: "Good afternoon! Welcome to the hotel." }],
        hotelAgain: [{ say: "Hello again! Your room is " + E.room + ". Would you like to rest?", opts: [{ t: "Yes, please. Good night!", ok: true, then: E.rest }, { t: "No, thank you. See you later!", ok: true }] }],
        hotel: [
          { say: "Good afternoon! How can I help you?", opts: [{ t: "Hello! I have a reservation.", ok: true }, { t: "A sandwich, please.", re: "Sorry, this is a hotel, not a shop!", why: "Вы в отеле: скажите, что у вас бронь — «I have a reservation»." }, { t: "Goodbye!", re: "Oh… goodbye?", why: "Вы только пришли. Поздоровайтесь и скажите про бронь." }] },
          { say: "Lovely. What's your name, please?", opts: [{ t: "My name is Alex.", ok: true }, { t: "I'm fine, thank you.", re: "Sorry, I asked your name.", why: "Спросили имя: «What's your name?» → «My name is…»." }, { t: "Twenty pounds.", re: "Sorry? Your name, please.", why: "Спросили имя, а не цену." }] },
          { say: "Thank you, Alex. How many nights are you staying?", opts: [{ t: "Three nights.", ok: true }, { t: "Three o'clock.", re: "No, how many nights?", why: "«nights» — ночи. Ответ: «Three nights»." }, { t: "Room three.", re: "How many nights, please?", why: "Спрашивают, на сколько ночей." }] },
          { say: "Can I see your passport, please?", opts: [{ t: "Yes, here you are.", ok: true }, { t: "No, thank you.", re: "Sorry, I need your passport.", why: "Без паспорта не заселят — протяните его: «Here you are»." }, { t: "Excuse me, where is the hotel?", re: "You are in the hotel!", why: "Вы уже в отеле." }] },
          { say: "Perfect. Here's your key. Your room is " + E.room + ", on the " + ["", "first", "second", "third", "fourth", "fifth"][E.floor] + " floor. The " + (US ? "elevator" : "lift") + " is over there." },
          E.roomQuiz("So, which room?", "Послушайте ещё раз: «Your room is …»."),
          { fn: E.giveKey },
          { say: "Enjoy your stay!", opts: [{ t: "Thank you!", ok: true }, { t: "Sorry!", why: "Благодарим: «Thank you!»." }] }
        ],
        shopEarly: [{ say: "Hi! You look tired. Check in at your hotel first!" }], shopAfter: [{ say: "Hello again! Have a nice day!" }],
        shop: [
          { say: "Hi there! Let me know if you need anything." },
          { say: "Take what you need.", shop: true },
          { say: function () { return "That's " + E.say(E.total()) + ", please. Cash or card?"; }, opts: [{ t: "Cash, please.", ok: true }, { t: "Card, please.", ok: true }, { t: "Three nights.", re: "Sorry? Cash or card?", why: "Спрашивают, как платите: «Cash or card?» — наличными или картой." }] },
          { say: function () { return "OK. That's " + E.say(E.total()) + "."; }, pay: function () { return E.total(); } },
          { say: "Would you like a bag?", opts: [{ t: "No, thanks.", ok: true }, { t: "Yes, please.", ok: true }, { t: "Turn left.", re: "Sorry? A bag?", why: "Предлагают пакет: ответьте «Yes, please» или «No, thanks»." }] },
          { fn: E.giveShop },
          { say: "Here's your receipt. Have a nice day!", opts: [{ t: "Thanks, you too!", ok: true }, { t: "Excuse me.", why: "Отвечают на пожелание: «Thanks, you too!»" }] }
        ],
        cafeEarly: [{ say: "Hi! We're busy right now, come back later!" }], cafeAfter: [{ say: "Hi again! Enjoy your coffee!" }],
        cafe: [
          { say: "Hi! We have coffee and tea. What can I get you?", opts: [{ t: "Can I have a latte, please?", ok: true }, { t: "Where is the hotel?", re: "Sorry, what would you like to drink?", why: "Это кафе — закажите латте: «Can I have a latte, please?»" }, { t: "I have a reservation.", re: "This is a café!", why: "Бронь — в отеле. Здесь заказываем напиток." }] },
          { say: "Sure! Small or large?", opts: [{ t: "Large, please.", ok: true }, { t: "Small, please.", re: "Small?", why: "По заданию нужен большой — «large»." }, { t: "Three nights.", re: "Sorry? Small or large?", why: "Спрашивают размер: small — маленький, large — большой." }] },
          { say: US ? "For here or to go?" : "Is that to eat in or take away?", opts: [{ t: US ? "To go, please." : "Take away, please.", ok: true }, { t: US ? "For here, please." : "Eat in, please.", re: "Oh, here?", why: "Нужно с собой: " + (US ? "«to go»" : "«take away»") + "." }, { t: "Yes, please.", re: "Sorry, which one?", why: "Это вопрос «или — или»: выберите вариант." }] },
          US ? { say: "Can I get a name for the order?", opts: [{ t: "Alex.", ok: true }, { t: "Large.", re: "No, your name!", why: "Спросили имя для заказа." }] } : { fn: function () {} },
          { say: "That's " + E.say(US ? 425 : 340) + ", please.", pay: US ? 425 : 340 },
          { fn: E.giveCoffee },
          { say: US ? "Here you go! One large latte for Alex." : "Here you are. One large latte. Enjoy!", opts: [{ t: "Thank you!", ok: true }, { t: "Sorry.", why: "Благодарим: «Thank you!»" }] }
        ],
        stationEarly: [{ say: "Welcome to the " + (US ? "subway" : "Underground") + "! Trains run every five minutes." }], stationAfter: [{ say: "Have a good journey!" }],
        station: [
          { say: "Hello! Where to?", opts: [{ t: "To the museum, please.", ok: true }, { t: "To the hotel, please.", re: "The hotel? It's just up the street. You don't need a train!", why: "По заданию едем в музей: «To the museum, please»." }, { t: "A large latte, please.", re: "Ha! Not here.", why: "Это касса метро. Скажите, куда едете." }] },
          { say: US ? "One-way or round trip?" : "Single or return?", opts: [{ t: US ? "Round trip, please." : "Return, please.", ok: true }, { t: US ? "One-way, please." : "Single, please.", re: "Only one way?", why: "Нужно туда и обратно: " + (US ? "«round trip»" : "«return»") + ". " + (US ? "«One-way»" : "«Single»") + " — в одну сторону." }] },
          { say: "That's " + E.say(US ? 580 : 560) + ", please.", pay: US ? 580 : 560 },
          { say: "Here's your ticket. The train to the museum leaves from platform two." },
          { say: "Which platform?", quiz: "С какой платформы поезд?", qopts: [E.ic("n2") + " 2", E.ic("n1") + " 1", E.ic("n3") + " 3"], ok: 0, why: "«platform two» — платформа 2." },
          { fn: E.giveTicket }
        ],
        museumEarly: [{ say: "Hello! The museum is far from your hotel — take the " + (US ? "subway" : "Underground") + "!" }], museumAfter: [{ say: "Welcome back! Enjoy the museum!" }],
        museum: function () {
          var close = E.pick([[5, 0], [5, 30], [6, 0]]), w = ["", "", "", "", "", "five", "six"][close[0]], ct = close[1] ? "half past " + w : w + " o'clock";
          return [
            { say: "Good afternoon! Welcome to the museum.", opts: [{ t: "One adult ticket, please.", ok: true }, { t: "Large, please.", re: "Large what?", why: "Попросите билет: «One adult ticket, please»." }, { t: "Here's your key.", re: "Sorry?", why: "Здесь покупаем билет." }] },
            { say: "That's " + E.say(US ? 1500 : 1200) + ", please.", pay: US ? 1500 : 1200 },
            { say: "Here's your ticket and a map.", opts: [{ t: "Thank you! What time does the museum close?", ok: true }, { t: "Where is the hotel?", re: "The hotel? It's near the park.", why: "По заданию нужно узнать, во сколько закрывается музей: «What time does the museum close?»" }] },
            { say: "We close at " + ct + " today." },
            E.closeQuiz(close, "When?", "Во сколько закрывается музей?", "Послушайте: «half past» — половина, «o'clock» — ровно."),
            { say: "Enjoy your visit!", opts: [{ t: "Thanks!", ok: true }, { t: "Sorry.", why: "Благодарим: «Thanks!»" }] }
          ];
        },
        timeAsk: function (t) {
          var r = "It's " + E.time(t) + ".", w1 = "It's " + E.time(t + 60) + ".", w2 = "It's " + E.time(t + 30) + "."; if (w2 === r) w2 = "It's " + E.time(t - 45) + ".";
          return [{ say: "Excuse me, what time is it?", opts: [{ t: r, ok: true }, { t: w1, re: "Really? My phone says something else…", why: "Посмотрите на часы вверху (" + E.clock(t) + ") и округлите до четверти часа." }, { t: w2, re: "Hmm, are you sure?", why: "Сейчас " + E.clock(t) + ". «half past» — половина, «quarter past» — четверть, «quarter to» — без четверти." }] },
            { say: "Thank you so much!", opts: [{ t: "You're welcome!", ok: true }, { t: "Excuse me.", why: "На «спасибо» отвечают «You're welcome!»" }] }];
        },
        landmark: function (L) {
          return [{ say: L.text }, { say: "What is it?", quiz: "Что такое " + L.ru + "?", qopts: E.shuffleQuiz(L.quiz), ok: -1, why: "Прочитайте табличку ещё раз (кнопка ▶)." }, { say: "Take a photo!", opts: [{ t: "Say cheese!", ok: true, then: E.photo }, { t: "Goodbye!", re: "Wait, take a photo first!", why: "Сначала сделайте фото: «Say cheese!» — так говорят, когда фотографируют." }] }];
        }
      };
    }
  };
  (window.CITY_PACKS = window.CITY_PACKS || {}).en = P;
})();
