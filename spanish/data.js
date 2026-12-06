/* Испанский для чайников: данные курса. Формат — как в «Английском для чайников».
   Слово: [испанский, IPA Испания (ES), IPA Латинская Америка (LA; "" если совпадает), перевод, пример, перевод примера]
   Задание грамматики: ["c", вопрос, "вар1|вар2|вар3", индекс верного, почему] · ["t", по-русски, "ответ1|ответ2", почему] · ["b", предложение, перевод, почему]
   Предложение практики: [испанский, перевод, "другие верные варианты|…"]
   Внутренние ключи произношения: uk = ES (Испания), us = LA (Латинская Америка). */
window.ES = window.ES || { lessons: [] };
(function (ES) {
  var ACC = { uk: "ES", us: "LA" };
  function say(w, acc) { return "<button class='btn sm teal' type='button' data-say=\"" + w + "\"" + (acc ? " data-acc='" + acc + "'" : "") + ">▶ " + (acc ? ACC[acc] + " " : "") + w + "</button>"; }
  ES.say = say;
  ES.packs = [];

  // Пять миров основного курса. plan — уровни, которые ещё пишутся (на карте видны как «скоро»).
  ES.worlds = [
    { name: "Пуэбло звуков", sub: "Уровни 1–6: чтение и произношение, приветствия, ser и estar, числа, род и артикли, описание людей и мест.",
      plan: [[6, "¿Cómo es?"]] },
    { name: "Рынок слов", sub: "Уровни 7–12: hay и предлоги места, покупки на рынке и в кафе, вопросы, транспорт и указатели в городе.",
      plan: [[7, "Hay y está"], [8, "En el mercado"], [9, "¿Qué, dónde, cuándo?"], [10, "En la ciudad"], [11, "En el café"], [12, "Repaso: mi barrio"]] },
    { name: "Площадь друзей", sub: "Уровни 13–18: глаголы на -ar, -er, -ir, семья и притяжательные mi / tu / su, друзья, хобби, сравнения и союзы.",
      plan: [[13, "Hablo español"], [14, "Mi familia"], [15, "Mis amigos"], [16, "Me gusta"], [17, "Más que, menos que"], [18, "Y, pero, porque"]] },
    { name: "Город времени", sub: "Уровни 19–24: время и расписание, ir, hacer, querer, распорядок дня, tener que, встречи, врач и госучреждения.",
      plan: [[19, "¿Qué hora es?"], [20, "Voy, hago, quiero"], [21, "Mi rutina"], [22, "Tengo que…"], [23, "Quedamos"], [24, "En el médico"]] },
    { name: "Замок фиесты", sub: "Уровни 25–30: глаголы e → ie и o → ue, еда и частотность, жильё, симптомы, повелительное наклонение и финальный босс A1.",
      plan: [[25, "Quiero, puedo, duermo"], [26, "¿Qué comemos?"], [27, "Se alquila piso"], [28, "Me duele"], [29, "Abre, abra"], [30, "¡Gran final!"]] }
  ];

  ES.sounds = [
    { t: "Гласные: всего пять", note: "Испанские гласные всегда звучат чётко, даже без ударения: «о» не превращается в «а», «е» — в «и».", items: [
      ["a", "casa", "как русское «а» под ударением"], ["e", "mesa", "«э», но не слишком открытое"], ["i", "sí", "«и»"], ["o", "como", "«о», и без ударения тоже «о»"], ["u", "uno", "«у»"]] },
    { t: "Буквы, которые читаются иначе", note: "Правила почти без исключений: выучите их один раз.", items: [
      ["h", "hola", "не читается никогда"], ["x", "jamón", "j — твёрдое «х»"], ["ɲ", "año", "ñ — как «нь» в слове «осень»"], ["ʝ", "llamo", "ll и y — мягкое «й», почти «ж»"],
      ["tʃ", "chico", "ch — «ч»"], ["k", "queso", "qu перед e, i — «к», u не читается"], ["ɡ", "guitarra", "gu перед e, i — «г», u не читается"]] },
    { t: "C и Z: Испания и Латинская Америка", note: "Единственное заметное различие в произношении. Вас поймут с любым вариантом.", items: [
      ["θ", "gracias", "Испания: c перед e, i и z — как английское th в think"], ["s", "cinco", "Латинская Америка и юг Испании: просто «с»"], ["k", "casa", "c перед a, o, u — «к» везде"]] },
    { t: "R: одна или две", note: "Испанское r — дрожащее, как русское «р», но кончик языка работает активнее.", items: [
      ["ɾ", "pero", "одно r между гласными — один удар языка"], ["r", "perro", "rr и r в начале слова — раскатистое «ррр»"], ["r", "Rosa", "в начале слова всегда раскатистое"]] }
  ];

  ES.soundTopics = [
    { t: "Испания (ES) и Латинская Америка (LA)", html:
      "<p>В курсе у каждого слова две транскрипции: Испании и Латинской Америки. Различий немного, и вас поймут с любым вариантом. Главное — выбрать один и не смешивать.</p>" +
      "<table><tr><th>Что</th><th>Испания</th><th>Латинская Америка</th></tr>" +
      "<tr><td>c перед e, i и буква z</td><td>/θ/ — язык между зубами: gracias /ˈɡɾaθjas/</td><td>/s/: gracias /ˈɡɾasjas/</td></tr>" +
      "<tr><td>«вы» (несколько человек)</td><td>vosotros — с друзьями, ustedes — вежливо</td><td>только ustedes</td></tr>" +
      "<tr><td>j и g перед e, i</td><td>твёрдое «х» с хрипотцой</td><td>чаще мягче, почти «х» на выдохе</td></tr>" +
      "<tr><td>Слова</td><td>móvil, ordenador, coche, zumo</td><td>celular, computadora, carro / auto, jugo</td></tr>" +
      "<tr><td>Прошлое «сегодня»</td><td>Hoy he comido (я сегодня поел)</td><td>Hoy comí</td></tr></table>" +
      "<p>Послушайте разницу: " + say("gracias", "uk") + " " + say("gracias", "us") + " " + say("cinco", "uk") + " " + say("cinco", "us") + " " + say("zapato", "uk") + " " + say("zapato", "us") + "</p>" +
      "<p class='brk'>В Аргентине и Уругвае ll и y звучат как «ш» или «ж»: <i>me llamo</i> — «ме шамо». В курсе этого нет, но вы узнаете это на слух.</p>" },
    { t: "Ударение и знак ´", html:
      "<p>Ударение в испанском подчиняется трём правилам:</p>" +
      "<p><b>1.</b> Слово кончается на гласную, <b>n</b> или <b>s</b> → ударение на <b>предпоследний</b> слог: <i>CA-sa, HA-blan, LI-bros</i>.</p>" +
      "<p><b>2.</b> Слово кончается на другую согласную → ударение на <b>последний</b> слог: <i>ha-BLAR, ciu-DAD, es-pa-ÑOL</i>.</p>" +
      "<p><b>3.</b> Если ударение нарушает эти правила — над гласной ставят знак <mark>´</mark> (tilde): <i>a-DIÓS, ca-FÉ, ár-bol, mú-si-ca</i>.</p>" +
      "<div class='why'><b>Почему это удобно:</b> увидев слово впервые, вы всегда знаете, куда ставить ударение. Знак ´ иногда меняет смысл: <b>papa</b> (картошка) — <b>papá</b> (папа), <b>esta</b> (эта) — <b>está</b> (находится).</div>" +
      "<p>" + say("papa") + " " + say("papá") + " " + say("esta") + " " + say("está") + "</p>" },
    { t: "Интонация и знаки ¿ ¡", html:
      "<p>Вопрос и восклицание в испанском видно с самого начала: <b>¿</b>…<b>?</b> и <b>¡</b>…<b>!</b>. Так читатель заранее знает, с какой интонацией читать.</p>" +
      "<p><b>↗ Вопрос «да/нет»</b> — голос поднимается в конце, порядок слов можно не менять: <i>¿Eres estudiante↗?</i> " + say("¿Eres estudiante?") + "</p>" +
      "<p><b>↘ Вопрос со словом qué, dónde, cómo</b> — голос падает: <i>¿Dónde vives↘?</i> " + say("¿Dónde vives?") + "</p>" +
      "<p class='brk'>В ответах курса знаки ¿ ¡ можно не набирать — проверка их не требует. Но в письме они обязательны.</p>" }
  ];

  ES.about =
    "<h3>Что это</h3><p>«Испанский для чайников» — бесплатный курс испанского с нуля: основной курс из 30 уровней — до уровня <b>A1</b>, продолжение 31–180 — до <b>B1+</b>. Он входит в проект «Языки для чайников» вместе с казахским и английским курсами.</p>" +
    "<h3>Какой испанский</h3><p>Основа — испанский Испании. Везде, где в Латинской Америке говорят иначе, это отмечено: у каждого слова две транскрипции (ES и LA), есть озвучка обоих вариантов и пометки о словах (móvil — celular) и формах (vosotros — ustedes).</p>" +
    "<h3>Как устроен уровень</h3><p>Каждый уровень: <b>разминка</b> (повторение прошлого через 1, 3, 7 и 14 дней) → <b>диалог на слух</b> → <b>слова</b> (10 новых, с IPA и озвучкой) → <b>звуки</b> (чтение и произношение) → <b>грамматика</b> (правило с объяснением «почему» и сразу практика) → <b>практика</b> (сборка и перевод предложений, ответы вслух, задача урока) → <b>босс-тест</b> (нужно 80%). Теория всегда закрепляется практикой. Уровень занимает 30–45 минут, блоки сохраняются — можно прерваться.</p>" +
    "<h3>Что готово</h3><p>Уровни 1–10 уже открыты. Остальные уровни основного курса (до 30) пишутся и будут появляться по очереди. Дальше — продолжение в три ступени: A1 → A2 (уровни 31–90), A2 → B1 (91–150) и B1 → B1+ (151–180), потом отдельный курс B2. Программа целиком — в разделе «Программа».</p>" +
    "<h3>Озвучка и микрофон</h3><p>Слова и диалоги озвучивает голос вашего браузера или телефона, поэтому звучание зависит от устройства. Лучше всего — Chrome, Edge или Safari. Когда диктор запишет фразы в студии озвучки, вместо синтезатора будет звучать живой голос. Проверка кнопкой «Повторить вслух» сравнивает распознанный текст, а не звуки, — это ориентир, а не оценка произношения.</p>" +
    "<h3>Прогресс</h3><p>Сохраняется в аккаунте, отдельно для каждого курса, и синхронизируется между устройствами: войдите под тем же аккаунтом. Запасной вариант — код в разделе «Профиль и настройки».</p>" +
    "<h3>Кто сделал</h3><p>Сайт сделала студентка, у которой нет денег на языковые курсы, но есть на ИИшку. Испанский для автора не родной, поэтому в текстах возможны ошибки — если заметите, напишите в поддержку. Сайт не заменяет учителя и не выдаёт сертификатов.</p>" +
    "<p><b>Не для коммерческого использования:</b> только для развлекательных и познавательных целей. Здесь нет рекламы, платных разделов и продаж.</p><p>Автор: Сулустанова Анжелина.</p>";

  var A = ES.lessons;

  // ===================== МИР 1 =====================
  A.push({ id: 1, world: 1, en: "¡Hola!", ru: "Привет и знакомство", topic: "Приветствия",
    goal: "Поздороваться в разное время дня, представиться, спросить имя, сказать «спасибо» и «пожалуйста».",
    w: [
      ["hola", "ˈola", "", "привет; здравствуйте", "¡Hola, Ana!", "Привет, Ана!"],
      ["buenos días", "ˈbwenos ˈdias", "", "доброе утро; добрый день (до обеда)", "Buenos días, señor García.", "Доброе утро, сеньор Гарсия."],
      ["buenas tardes", "ˈbwenas ˈtaɾdes", "", "добрый день (после обеда)", "Buenas tardes, ¿qué tal?", "Добрый день, как дела?"],
      ["adiós", "aˈdjos", "", "до свидания; пока", "Adiós, hasta mañana.", "До свидания, до завтра."],
      ["hasta luego", "ˈasta ˈlweɣo", "", "до встречи; пока", "¡Hasta luego, Pablo!", "До встречи, Пабло!"],
      ["gracias", "ˈɡɾaθjas", "ˈɡɾasjas", "спасибо", "Muchas gracias.", "Большое спасибо."],
      ["de nada", "de ˈnaða", "", "не за что; пожалуйста (в ответ)", "—Gracias. —De nada.", "— Спасибо. — Не за что."],
      ["por favor", "poɾ faˈβoɾ", "", "пожалуйста (в просьбе)", "Un café, por favor.", "Кофе, пожалуйста."],
      ["perdón", "peɾˈðon", "", "извините; простите", "Perdón, ¿cómo te llamas?", "Извини, как тебя зовут?"],
      ["me llamo", "me ˈʝamo", "", "меня зовут", "Me llamo Ana.", "Меня зовут Ана."]
    ],
    p: { t: "Пять чистых гласных и немая h", ipa: "/a e i o u/",
      html: "<p>В испанском всего пять гласных, и они <b>всегда</b> звучат чётко. По-русски мы говорим «малако» вместо «молоко». В испанском так нельзя: <b>como</b> — «ко-мо», а не «кама». " + say("como") + " " + say("casa") + "</p>" +
        "<div class='why'><b>Почему важно:</b> если «съесть» гласную, получится другое слово: <b>casa</b> (дом) и <b>cosa</b> (вещь), <b>mesa</b> (стол) и <b>misa</b> (месса).</div>" +
        "<h3>Буква h не читается</h3><p><b>hola</b> — «о-ла», <b>hasta</b> — «ас-та». Буква h осталась от латыни и в испанском почти всегда немая. Исключения: сочетание ch (читается «ч») и несколько заимствований вроде hámster. " + say("hola") + " " + say("hasta luego") + "</p>" +
        "<h3>d между гласными — мягкое</h3><p>В <b>nada</b> и <b>adiós</b> d звучит мягко, почти как английское th в this: язык лишь касается зубов. В IPA это /ð/. " + say("de nada") + "</p>",
      ukus: "гласные одинаковые везде. А вот в слове gracias в Испании c звучит как /θ/ (язык между зубами), в Латинской Америке — как /s/. " + say("gracias", "uk") + " " + say("gracias", "us"),
      pairs: [["casa", "cosa"], ["mesa", "misa"], ["paso", "peso"]], drill: ["hola", "casa", "como", "adiós", "gracias"] },
    g: { t: "Знакомство: Me llamo… / Soy…",
      html: "<p><b>Me llamo Ana.</b> — Меня зовут Ана. Дословно: «Я себя называю Ана».</p>" +
        "<div class='why'><b>Почему me llamo?</b> Глагол <b>llamarse</b> — «называться». <b>me</b> значит «себя», <b>llamo</b> — «(я) называю». Слово «я» (yo) говорить не нужно: окончание <b>-o</b> в llam<b>o</b> уже показывает, что это «я».</div>" +
        "<table><tr><th>Фраза</th><th>Перевод</th><th>Когда</th></tr>" +
        "<tr><td>Me llamo Ana. / Soy Ana.</td><td>Меня зовут Ана. / Я Ана.</td><td>представиться</td></tr>" +
        "<tr><td>¿Cómo te llamas?</td><td>Как тебя зовут?</td><td>спросить имя на «ты»</td></tr>" +
        "<tr><td>Mucho gusto. / Encantado. / Encantada.</td><td>Очень приятно.</td><td>после знакомства</td></tr>" +
        "<tr><td>¿Qué tal?</td><td>Как дела?</td><td>сразу после «hola»</td></tr>" +
        "<tr><td>De nada.</td><td>Не за что.</td><td>ответ на «gracias»</td></tr></table>" +
        "<div class='why'><b>Encantado или encantada?</b> Слово меняется по роду того, <b>кто говорит</b>: мужчина скажет <b>encantado</b>, женщина — <b>encantada</b>. <b>Mucho gusto</b> подходит всем.</div>" +
        "<div class='why'><b>Два «пожалуйста».</b> <b>Por favor</b> — в просьбе («Кофе, пожалуйста»). <b>De nada</b> — в ответ на «спасибо». Сказать «por favor» в ответ на «gracias» — ошибка.</div>" +
        "<p class='brk'>Buenos días — до обеда (примерно до 14:00), buenas tardes — после обеда и до темноты, buenas noches — вечером и перед сном.</p>",
      tasks: [
        ["c", "___ llamo Ana.", "Me|Te|Yo", 0, "<b>me llamo</b> — «я себя называю». <b>me</b> = себя (о себе), <b>te</b> = тебя."],
        ["c", "¿Cómo ___ llamas?", "te|me|se", 0, "Спрашиваем собеседника на «ты»: <b>te llamas</b> — «ты себя называешь»."],
        ["c", "—Gracias. —___", "De nada.|Por favor.|Adiós.", 0, "На «спасибо» отвечают <b>de nada</b>. <b>Por favor</b> — только в просьбе."],
        ["c", "Un té, ___. (= Чай, пожалуйста.)", "por favor|gracias|perdón", 0, "В просьбе — <b>por favor</b>."],
        ["c", "Девушка говорит «Очень приятно»:", "Encantada.|Encantado.|De nada.", 0, "Род зависит от того, кто говорит: женщина — <b>encantada</b>."],
        ["c", "Вы встречаете друга в 18:00. Как поздороваться?", "Buenas tardes.|Buenos días.|Buenas noches.", 0, "После обеда и до темноты — <b>buenas tardes</b>."],
        ["t", "Меня зовут Ана.", "Me llamo Ana.|Soy Ana.|Yo me llamo Ana.", "Me llamo… или коротко Soy…"],
        ["t", "Как тебя зовут?", "¿Cómo te llamas?|Cómo te llamas", "¿Cómo te llamas? — знаки ¿ ? в ответе можно не ставить."],
        ["b", "Hola, me llamo Pablo.", "Привет, меня зовут Пабло.", "Порядок: приветствие, потом me llamo…"]
      ] },
    d: { t: "Знакомство в университете",
      l: [["A", "¡Hola! Me llamo Pablo.", "Привет! Меня зовут Пабло."], ["B", "Hola, Pablo. Soy Lucía.", "Привет, Пабло. Я Лусия."], ["A", "Mucho gusto, Lucía.", "Очень приятно, Лусия."],
        ["B", "Encantada. ¿Qué tal?", "Очень приятно. Как дела?"], ["A", "Bien, gracias. Perdón, ¿cómo se escribe Lucía?", "Хорошо, спасибо. Извини, как пишется «Лусия»?"], ["B", "L, U, C, Í, A. Con tilde.", "Л, У, С, И, А. Со знаком ударения."], ["A", "Gracias. ¡Hasta luego!", "Спасибо. До встречи!"], ["B", "¡Adiós, Pablo!", "Пока, Пабло!"]],
      q: [["Как зовут девушку?", "Лусия|Пабло|Ана", 0, "B: Soy Lucía."], ["О чём Пабло спрашивает?", "Как пишется её имя|Откуда она приехала|Сколько ей лет", 0, "¿Cómo se escribe Lucía? — как пишется?"], ["Как они прощаются?", "Hasta luego и adiós|Hola и qué tal|Gracias и de nada", 0, ""]] },
    s: [["Hola, me llamo Ana.", "Привет, меня зовут Ана.", "Hola, soy Ana.|Hola, yo me llamo Ana."], ["Mucho gusto.", "Очень приятно."], ["Gracias, adiós.", "Спасибо, до свидания.", "Gracias y adiós."]]
  });

  A.push({ id: 2, world: 1, en: "Soy estudiante", ru: "Глагол ser: кто я и откуда", topic: "Люди и страны",
    goal: "Сказать, кто вы и откуда, рассказать о другом человеке: формы глагола ser и местоимения.",
    w: [
      ["estudiante", "estuˈðjante", "", "студент, студентка", "Soy estudiante.", "Я студент(ка)."],
      ["profesor", "pɾofeˈsoɾ", "", "преподаватель (мужчина)", "Él es profesor.", "Он преподаватель."],
      ["profesora", "pɾofeˈsoɾa", "", "преподавательница", "Mi profesora es de Madrid.", "Моя преподавательница из Мадрида."],
      ["amigo", "aˈmiɣo", "", "друг", "Carlos es mi amigo.", "Карлос — мой друг."],
      ["amiga", "aˈmiɣa", "", "подруга", "Elena es mi amiga.", "Елена — моя подруга."],
      ["país", "paˈis", "", "страна", "Kazajistán es un país grande.", "Казахстан — большая страна."],
      ["ciudad", "θjuˈðað", "sjuˈðað", "город", "Almaty es una ciudad bonita.", "Алматы — красивый город."],
      ["de", "de", "", "из (откуда); от", "Soy de Almaty.", "Я из Алматы."],
      ["nosotros", "noˈsotɾos", "", "мы", "Nosotros somos amigos.", "Мы друзья."],
      ["usted", "usˈteð", "", "вы (вежливо, одному человеку)", "¿Usted es el profesor?", "Вы преподаватель?"]
    ],
    p: { t: "R: одна или две", ipa: "/ɾ/ /r/",
      html: "<p>Одно <b>r</b> между гласными — это <b>/ɾ/</b>: язык один раз быстро ударяет по нёбу. Похоже на русское «р» в слове «пара». " + say("pero") + " " + say("profesora") + "</p>" +
        "<p>Двойное <b>rr</b>, а также <b>r в начале слова</b> — это <b>/r/</b>: раскатистое «ррр», язык дрожит несколько раз. " + say("perro") + " " + say("Rosa") + "</p>" +
        "<div class='why'><b>Почему важно:</b> <b>pero</b> (но) и <b>perro</b> (собака), <b>caro</b> (дорогой) и <b>carro</b> (машина в Латинской Америке) отличаются только этим звуком.</div>",
      ukus: "звук r одинаковый везде. Различие в слове ciudad: в Испании c звучит как /θ/, в Латинской Америке — как /s/. " + say("ciudad", "uk") + " " + say("ciudad", "us"),
      pairs: [["pero", "perro"], ["caro", "carro"], ["coro", "corro"]], drill: ["pero", "perro", "Rosa", "profesora", "Rusia"] },
    g: { t: "Глагол ser: soy, eres, es…",
      html: "<p>По-русски: «Я студент». По-испански нужен глагол «быть» — <b>ser</b>: <b>Soy estudiante</b> — «(я) есть студент».</p>" +
        "<table><tr><th>Кто</th><th>ser</th><th>Пример</th></tr>" +
        "<tr><td>yo (я)</td><td>soy</td><td>Soy de Almaty.</td></tr>" +
        "<tr><td>tú (ты)</td><td>eres</td><td>¿Eres estudiante?</td></tr>" +
        "<tr><td>él, ella, usted (он, она, вы)</td><td>es</td><td>Ella es profesora.</td></tr>" +
        "<tr><td>nosotros, nosotras (мы)</td><td>somos</td><td>Somos amigos.</td></tr>" +
        "<tr><td>vosotros, vosotras (вы, друзья) — только Испания</td><td>sois</td><td>¿Sois de Madrid?</td></tr>" +
        "<tr><td>ellos, ellas, ustedes (они, вы)</td><td>son</td><td>Son de Kazajistán.</td></tr></table>" +
        "<div class='why'><b>Почему yo часто не говорят?</b> Форма глагола уже показывает, кто это: <b>soy</b> — только «я», <b>somos</b> — только «мы». Поэтому <i>Soy estudiante</i> звучит естественнее, чем <i>Yo soy estudiante</i>. Местоимение добавляют, когда хотят подчеркнуть: «А <b>я</b> — из Алматы».</div>" +
        "<div class='why'><b>Usted — это «вы», но глагол как у «он».</b> Usted появилось из старой формы «ваша милость», поэтому глагол стоит в 3-м лице: <b>usted es</b>, а не «usted eres».</div>" +
        "<p class='brk'>Перед профессией артикль не нужен: <i>Soy estudiante</i>, <i>Es profesor</i> (а не «un profesor»). Откуда — <b>ser de</b>: <i>Soy de Kazajistán</i>.</p>",
      tasks: [
        ["c", "Yo ___ estudiante.", "soy|es|eres", 0, "С <b>yo</b> — <b>soy</b>."],
        ["c", "¿Tú ___ de Madrid?", "eres|es|soy", 0, "<b>tú</b> → <b>eres</b>."],
        ["c", "Ella ___ profesora.", "es|son|eres", 0, "<b>ella</b> — один человек → <b>es</b>."],
        ["c", "Nosotros ___ amigos.", "somos|son|sois", 0, "<b>nosotros</b> → <b>somos</b>."],
        ["c", "¿Usted ___ el profesor?", "es|eres|soy", 0, "<b>usted</b> — вежливое «вы», но глагол как у «он»: <b>es</b>."],
        ["c", "Ellos ___ de Kazajistán.", "son|somos|es", 0, "<b>ellos</b> → <b>son</b>."],
        ["c", "Как естественнее сказать «Я студент»?", "Soy estudiante.|Yo es estudiante.|Soy un estudiante de.", 0, "Форма <b>soy</b> уже значит «я», а перед профессией артикль не нужен."],
        ["t", "Я из Алматы.", "Soy de Almaty.|Yo soy de Almaty.", "ser de + город."],
        ["t", "Мы друзья.", "Somos amigos.|Nosotros somos amigos.|Somos amigas.|Nosotras somos amigas.", "nosotros → somos."],
        ["b", "Ella es de Madrid.", "Она из Мадрида.", "ella + es + de."]
      ] },
    d: { t: "Новая подруга",
      l: [["A", "¡Hola! Soy Dana. Soy estudiante.", "Привет! Я Дана. Я студентка."], ["B", "Hola, Dana. Me llamo Marta. Yo también soy estudiante.", "Привет, Дана. Меня зовут Марта. Я тоже студентка."],
        ["A", "¿De dónde eres, Marta?", "Откуда ты, Марта?"], ["B", "Soy de Sevilla, en España. ¿Y tú?", "Я из Севильи, в Испании. А ты?"], ["A", "Soy de Almaty. Es una ciudad grande.", "Я из Алматы. Это большой город."], ["B", "¡Qué bien! Mi profesor también es de Kazajistán.", "Как здорово! Мой преподаватель тоже из Казахстана."]],
      q: [["Откуда Марта?", "Из Севильи|Из Алматы|Из Мадрида", 0, "Soy de Sevilla."], ["Кто Дана?", "Студентка|Преподавательница|Подруга преподавателя", 0, "Soy estudiante."], ["Откуда преподаватель Марты?", "Из Казахстана|Из Испании|Не сказано", 0, "Mi profesor también es de Kazajistán."]] },
    s: [["Soy de Kazajistán.", "Я из Казахстана.", "Yo soy de Kazajistán."], ["Ella es profesora.", "Она преподавательница."], ["Somos amigos.", "Мы друзья.", "Nosotros somos amigos."]]
  });

  A.push({ id: 3, world: 1, en: "¿Qué tal?", ru: "Глагол estar: как дела", topic: "Чувства и состояние",
    goal: "Спросить, как дела, рассказать о своём состоянии и ответить «да» или «нет»: глагол estar и отрицание no.",
    w: [
      ["sí", "si", "", "да", "Sí, estoy bien.", "Да, у меня всё хорошо."],
      ["bien", "bjen", "", "хорошо", "Estoy muy bien, gracias.", "У меня всё очень хорошо, спасибо."],
      ["mal", "mal", "", "плохо", "Hoy estoy un poco mal.", "Сегодня мне немного нехорошо."],
      ["muy", "mui", "", "очень", "Estoy muy cansada.", "Я очень устала."],
      ["cansado", "kanˈsaðo", "", "уставший (cansada — уставшая)", "¿Estás cansado?", "Ты устал?"],
      ["contento", "konˈtento", "", "довольный, радостный (contenta)", "Estoy contenta hoy.", "Я сегодня довольна."],
      ["triste", "ˈtɾiste", "", "грустный, грустная", "¿Por qué estás triste?", "Почему ты грустишь?"],
      ["ocupado", "okuˈpaðo", "", "занятой (ocupada)", "Él está ocupado ahora.", "Он сейчас занят."],
      ["enfermo", "emˈfeɾmo", "", "больной (enferma)", "Mi amiga está enferma.", "Моя подруга болеет."],
      ["también", "tamˈbjen", "", "тоже, также", "Yo también estoy bien.", "У меня тоже всё хорошо."]
    ],
    p: { t: "Ударение и знак ´", ipa: "ˈ  ´",
      html: "<p>Слово кончается на гласную, <b>n</b> или <b>s</b> → ударение на <b>предпоследний</b> слог: <i>CAN-sa-do, TRIS-te</i>. Кончается на другую согласную → на <b>последний</b>: <i>us-TED, ciu-DAD</i>.</p>" +
        "<p>Если ударение «нарушает» правило, над гласной ставят знак <mark>´</mark>: <i>tam-BIÉN, a-DIÓS, es-TÁ</i>. " + say("también") + " " + say("está") + "</p>" +
        "<div class='why'><b>Почему важно:</b> ударение меняет смысл. <b>esta</b> — «эта», <b>está</b> — «находится, есть (о состоянии)». <b>papa</b> — картошка, <b>papá</b> — папа. А <b>sí</b> со знаком — «да», <b>si</b> без знака — «если»: звучат одинаково, различаются только на письме.</div>",
      ukus: "правила ударения одинаковые во всём испаноязычном мире. Разница только в отдельных словах.",
      pairs: [["esta", "está"], ["papa", "papá"], ["hablo", "habló"]], drill: ["también", "está", "estás", "cansado", "triste"] },
    g: { t: "Estar: estoy, estás, está… и отрицание no",
      html: "<p>В испанском два глагола «быть». <b>Ser</b> (уровень 2) — кто вы и откуда, это постоянное. <b>Estar</b> — как вы себя чувствуете сейчас и где находитесь.</p>" +
        "<table><tr><th>Кто</th><th>estar</th><th>Пример</th></tr>" +
        "<tr><td>yo</td><td>estoy</td><td>Estoy bien.</td></tr>" +
        "<tr><td>tú</td><td>estás</td><td>¿Estás cansado?</td></tr>" +
        "<tr><td>él, ella, usted</td><td>está</td><td>Ella está triste.</td></tr>" +
        "<tr><td>nosotros</td><td>estamos</td><td>Estamos ocupados.</td></tr>" +
        "<tr><td>vosotros (Испания)</td><td>estáis</td><td>¿Estáis bien?</td></tr>" +
        "<tr><td>ellos, ellas, ustedes</td><td>están</td><td>Están contentos.</td></tr></table>" +
        "<div class='why'><b>Ser или estar?</b> Спросите себя: «это про то, <i>какой</i> человек вообще, или про то, <i>как он сейчас</i>?» <b>Soy estudiante</b> — кто я. <b>Estoy cansada</b> — как я сейчас. Усталость пройдёт, поэтому estar.</div>" +
        "<h3>Нет: no перед глаголом</h3><p><b>No estoy cansado.</b> — Я не устал. <b>No</b> всегда стоит <b>прямо перед глаголом</b>. Ответ «нет» часто звучит с двумя no: <i>—¿Estás ocupada? —<b>No, no</b> estoy ocupada.</i> Первое no — «нет», второе — «не».</p>" +
        "<h3>Вопрос — интонацией</h3><p>Порядок слов можно не менять: <i>Estás bien.</i> → <i>¿Estás bien?</i> Голос в конце поднимается, а на письме ставим <b>¿ ?</b>.</p>" +
        "<p class='brk'>Слова состояния меняются по роду: мужчина — cansad<b>o</b>, женщина — cansad<b>a</b>. Слова на -e (triste) одинаковы для всех. Несколько человек — cansad<b>os</b>, cansad<b>as</b>.</p>",
      tasks: [
        ["c", "Yo ___ bien, gracias.", "estoy|soy|está", 0, "Как я себя чувствую сейчас → estar, с yo — <b>estoy</b>."],
        ["c", "¿Tú ___ cansado?", "estás|eres|está", 0, "Состояние → estar, с tú — <b>estás</b>."],
        ["c", "Ella ___ enferma.", "está|es|están", 0, "Болезнь — временное состояние → <b>está</b>."],
        ["c", "Yo ___ estudiante.", "soy|estoy|es", 0, "Кто я — постоянное → <b>ser</b>: soy."],
        ["c", "Nosotros ___ ocupados hoy.", "estamos|somos|están", 0, "Сегодня заняты — состояние → <b>estamos</b>."],
        ["c", "Ана (девушка) говорит «Я устала»:", "Estoy cansada.|Estoy cansado.|Soy cansada.", 0, "Состояние → estar; женщина → cansad<b>a</b>."],
        ["c", "Где ставится no? «Я не занят».", "No estoy ocupado.|Estoy no ocupado.|Estoy ocupado no.", 0, "<b>no</b> — прямо перед глаголом."],
        ["t", "Ты устал?", "¿Estás cansado?|Estás cansado|¿Estás cansada?|¿Tú estás cansado?", "Вопрос интонацией: ¿Estás cansado?"],
        ["t", "Я не грустная.", "No estoy triste.|Yo no estoy triste.", "no + estoy + triste (triste одинаково для всех)."],
        ["b", "Mi amigo no está bien.", "Моему другу нехорошо.", "no — перед глаголом está."]
      ] },
    d: { t: "Как дела?",
      l: [["A", "¡Hola, Sergio! ¿Qué tal?", "Привет, Серхио! Как дела?"], ["B", "Hola. Bien, gracias, pero estoy muy cansado.", "Привет. Хорошо, спасибо, но я очень устал."], ["A", "¿Estás ocupado hoy?", "Ты сегодня занят?"],
        ["B", "Sí, estoy ocupado. ¿Y tú? ¿Estás bien?", "Да, занят. А ты? У тебя всё хорошо?"], ["A", "No, no estoy bien. Mi amiga está enferma y estoy triste.", "Нет, не очень. Моя подруга болеет, и мне грустно."], ["B", "Lo siento. Yo también estoy triste hoy.", "Мне жаль. Мне сегодня тоже грустно."]],
      q: [["Как дела у Серхио?", "Хорошо, но он очень устал|Плохо, он болеет|Отлично, он свободен", 0, "Bien, pero estoy muy cansado."], ["Почему грустит собеседница?", "Подруга болеет|Она устала|Она занята", 0, "Mi amiga está enferma."], ["Занят ли Серхио сегодня?", "Да|Нет|Не сказано", 0, "Sí, estoy ocupado."]] },
    s: [["Estoy muy cansada.", "Я очень устала.", "Yo estoy muy cansada."], ["No estoy ocupado.", "Я не занят.", "Yo no estoy ocupado."], ["¿Estás bien?", "У тебя всё хорошо?", "¿Tú estás bien?"]]
  });

  A.push({ id: 4, world: 1, en: "Los números", ru: "Числа, возраст и цена", topic: "Числа",
    goal: "Считать до ста, назвать свой возраст через tener и спросить, сколько что стоит.",
    w: [
      ["cero", "ˈθeɾo", "ˈseɾo", "ноль", "Cero, uno, dos…", "Ноль, один, два…"],
      ["uno", "ˈuno", "", "один", "Tengo un hermano. Solo uno.", "У меня один брат. Только один."],
      ["cinco", "ˈθiŋko", "ˈsiŋko", "пять", "Son cinco euros.", "Это стоит пять евро."],
      ["diez", "djeθ", "djes", "десять", "Tengo diez libros.", "У меня десять книг."],
      ["doce", "ˈdoθe", "ˈdose", "двенадцать", "Son las doce.", "Сейчас двенадцать."],
      ["quince", "ˈkinθe", "ˈkinse", "пятнадцать", "Tiene quince años.", "Ему пятнадцать лет."],
      ["veinte", "ˈbeinte", "", "двадцать", "Tengo veinte años.", "Мне двадцать лет."],
      ["treinta", "ˈtɾeinta", "", "тридцать", "Treinta y uno, treinta y dos…", "Тридцать один, тридцать два…"],
      ["cien", "θjen", "sjen", "сто", "Cuesta cien euros.", "Стоит сто евро."],
      ["¿cuánto cuesta?", "ˈkwanto ˈkwesta", "", "сколько стоит?", "¿Cuánto cuesta el café?", "Сколько стоит кофе?"]
    ],
    p: { t: "C и Z: /θ/ в Испании, /s/ в Латинской Америке", ipa: "/θ/ /s/ /k/",
      html: "<p>Буква <b>c</b> читается по-разному в зависимости от следующей буквы:</p>" +
        "<p><b>c + a, o, u</b> → «к»: <i>casa, cuánto</i>. <b>c + e, i</b> и буква <b>z</b> → в Испании <b>/θ/</b> (кончик языка между зубами, как английское th в think), в Латинской Америке — <b>/s/</b>.</p>" +
        "<p>" + say("cinco", "uk") + " " + say("cinco", "us") + " " + say("doce", "uk") + " " + say("doce", "us") + " " + say("diez", "uk") + " " + say("diez", "us") + "</p>" +
        "<div class='why'><b>Как писать «к» перед e и i?</b> Через <b>qu</b>: <i>quince, queso</i>. Буква u здесь не читается — она только «защищает» звук «к».</div>" +
        "<p class='brk'>Звук /θ/ — не шепелявость, а норма Испании. Если вам удобнее «с», говорите так: это норма для 90% испаноговорящих.</p>",
      ukus: "это главное различие: в Испании cinco — /ˈθiŋko/, в Мексике, Колумбии, Аргентине — /ˈsiŋko/. Выберите один вариант в «Профиле» и держитесь его.",
      pairs: [], drill: ["cero", "cinco", "doce", "quince", "cien"] },
    g: { t: "Числа 0–100 и «мне 20 лет»",
      html: "<table><tr><th>0–10</th><th>11–20</th><th>Десятки</th></tr>" +
        "<tr><td>0 cero, 1 uno, 2 dos, 3 tres</td><td>11 once, 12 doce, 13 trece</td><td>30 treinta</td></tr>" +
        "<tr><td>4 cuatro, 5 cinco, 6 seis</td><td>14 catorce, 15 quince</td><td>40 cuarenta, 50 cincuenta</td></tr>" +
        "<tr><td>7 siete, 8 ocho</td><td>16 dieciséis, 17 diecisiete</td><td>60 sesenta, 70 setenta</td></tr>" +
        "<tr><td>9 nueve, 10 diez</td><td>18 dieciocho, 19 diecinueve, 20 veinte</td><td>80 ochenta, 90 noventa, 100 cien</td></tr></table>" +
        "<div class='why'><b>Как собрать число?</b> 16–29 пишутся одним словом: diez + y + seis = <b>dieciséis</b>, veinte + y + uno = <b>veintiuno</b>. Начиная с 31 — тремя словами через <b>y</b> («и»): <b>treinta y uno</b>, <b>cuarenta y cinco</b>.</div>" +
        "<h3>Возраст — через tener («иметь»)</h3><p><b>Tengo veinte años.</b> — Мне двадцать лет. Дословно: «Я имею двадцать лет».</p>" +
        "<table><tr><th>Кто</th><th>tener</th></tr><tr><td>yo</td><td>tengo</td></tr><tr><td>tú</td><td>tienes</td></tr><tr><td>él, ella, usted</td><td>tiene</td></tr></table>" +
        "<div class='why'><b>Почему не ser?</b> Сказать «Soy veinte años» — ошибка, как по-русски «я есть двадцать лет». В испанском возраст «имеют». Вопрос: <b>¿Cuántos años tienes?</b> — «Сколько лет ты имеешь?»</div>" +
        "<h3>Цена</h3><p><b>¿Cuánto cuesta?</b> — Сколько стоит (одна вещь)? Ответ: <b>Cuesta</b> diez euros или <b>Son</b> diez euros.</p>" +
        "<p class='brk'>uno перед существительным мужского рода сокращается: <b>un</b> euro, veinti<b>ún</b> años. 100 ровно — <b>cien</b>, а 101 — ciento uno.</p>",
      tasks: [
        ["c", "15 — это…", "quince|cincuenta|cinco", 0, "<b>quince</b> = 15, <b>cincuenta</b> = 50, <b>cinco</b> = 5."],
        ["c", "Как пишется 16?", "dieciséis|diez y seis|dieseis", 0, "16–29 пишутся одним словом: <b>dieciséis</b>."],
        ["c", "Как сказать 45?", "cuarenta y cinco|cuarentaicinco|cuatro cinco", 0, "С 31 — через y: <b>cuarenta y cinco</b>."],
        ["c", "«Мне двадцать лет»:", "Tengo veinte años.|Soy veinte años.|Estoy veinte años.", 0, "Возраст — через <b>tener</b>: tengo… años."],
        ["c", "¿Cuántos años ___? (= Сколько тебе лет?)", "tienes|tengo|tiene", 0, "Спрашиваем «ты» → <b>tienes</b>."],
        ["c", "Ella ___ treinta años.", "tiene|tienes|es", 0, "ella → <b>tiene</b>."],
        ["c", "100 ровно — это…", "cien|ciento|cientos", 0, "Ровно сто — <b>cien</b>. Ciento — в составе: ciento uno."],
        ["t", "Сколько стоит кофе?", "¿Cuánto cuesta el café?|Cuánto cuesta el café", "¿Cuánto cuesta + предмет?"],
        ["t", "Мне девятнадцать лет.", "Tengo diecinueve años.|Yo tengo diecinueve años.", "tengo + число + años."],
        ["b", "Mi hermano tiene doce años.", "Моему брату двенадцать лет.", "tiene + doce + años."]
      ] },
    d: { t: "В кафе",
      l: [["A", "Buenas tardes. Un café y un zumo, por favor.", "Добрый день. Кофе и сок, пожалуйста."], ["B", "Muy bien. ¿Algo más?", "Хорошо. Что-нибудь ещё?"], ["A", "No, gracias. ¿Cuánto cuesta?", "Нет, спасибо. Сколько с меня?"],
        ["B", "El café cuesta dos euros y el zumo, tres. Son cinco euros.", "Кофе стоит два евро, а сок — три. Всего пять евро."], ["A", "¿Cinco o quince?", "Пять или пятнадцать?"], ["B", "Cinco. Cinco euros.", "Пять. Пять евро."], ["A", "Aquí tiene. Gracias.", "Вот, пожалуйста. Спасибо."]],
      q: [["Сколько стоит кофе?", "2 евро|3 евро|5 евро", 0, "El café cuesta dos euros."], ["Сколько всего нужно заплатить?", "5 евро|15 евро|50 евро", 0, "Son cinco euros."], ["Что заказали, кроме кофе?", "Сок|Чай|Воду", 0, "un zumo — сок (в Латинской Америке — un jugo)."]] },
    s: [["Tengo veinte años.", "Мне двадцать лет.", "Yo tengo veinte años."], ["¿Cuánto cuesta el té?", "Сколько стоит чай?"], ["Son quince euros.", "Это стоит пятнадцать евро.", "Cuesta quince euros."]]
  });

  A.push({ id: 5, world: 1, en: "Mi mochila", ru: "Род, артикли и множественное число", topic: "Вещи вокруг",
    goal: "Назвать вещи с правильным артиклем, сказать «два, три…» во множественном числе и спросить, где вещь.",
    w: [
      ["libro", "ˈliβɾo", "", "книга", "Es un libro de español.", "Это книга по испанскому."],
      ["mesa", "ˈmesa", "", "стол", "El libro está en la mesa.", "Книга на столе."],
      ["cuaderno", "kwaˈðeɾno", "", "тетрадь", "Tengo dos cuadernos.", "У меня две тетради."],
      ["bolígrafo", "boˈliɣɾafo", "", "ручка", "¿Tienes un bolígrafo?", "У тебя есть ручка?"],
      ["mochila", "moˈtʃila", "", "рюкзак", "Mi mochila es azul.", "Мой рюкзак синий."],
      ["llave", "ˈʝaβe", "", "ключ", "¿Dónde están las llaves?", "Где ключи?"],
      ["móvil", "ˈmoβil", "", "мобильный телефон (Испания; в Лат. Америке — celular)", "Mi móvil está en la mochila.", "Мой телефон в рюкзаке."],
      ["ordenador", "oɾðenaˈðoɾ", "", "компьютер (Испания; в Лат. Америке — computadora)", "El ordenador es nuevo.", "Компьютер новый."],
      ["manzana", "manˈθana", "manˈsana", "яблоко", "Tengo una manzana.", "У меня есть яблоко."],
      ["¿dónde está?", "ˈdonde esˈta", "", "где находится?", "¿Dónde está mi móvil?", "Где мой телефон?"]
    ],
    p: { t: "Ñ, LL и CH", ipa: "/ɲ/ /ʝ/ /tʃ/",
      html: "<p><b>ñ</b> — отдельная буква алфавита, звук <b>/ɲ/</b>: как «нь» в слове «осень». <i>España, mañana, año</i>. " + say("España") + " " + say("mañana") + "</p>" +
        "<p><b>ll</b> и <b>y</b> почти везде звучат одинаково — <b>/ʝ/</b>: мягкое «й» с лёгким «ж». <i>llave, me llamo, yo</i>. " + say("llave") + " " + say("yo") + "</p>" +
        "<p><b>ch</b> — <b>/tʃ/</b>, как русское «ч»: <i>mochila, noche</i>. " + say("mochila") + "</p>" +
        "<div class='why'><b>Почему важно:</b> n и ñ различают слова: <b>cana</b> (седой волос) — <b>caña</b> (тростник; бокал пива), <b>pena</b> (жалость) — <b>peña</b> (скала).</div>",
      ukus: "в Аргентине и Уругвае ll и y звучат как «ш» или «ж»: llave — «шаве». Есть и разные слова: móvil — celular, ordenador — computadora, coche — carro.",
      pairs: [["cana", "caña"], ["pena", "peña"], ["mono", "moño"]], drill: ["España", "mañana", "llave", "mochila", "año"] },
    g: { t: "Род, артикли el / la / un / una и множественное число",
      html: "<p>Каждое испанское существительное — мужского или женского рода. Как в русском, но род часто не совпадает: <i>la mesa</i> (женский), а по-русски «стол» — мужской.</p>" +
        "<div class='why'><b>Как узнать род?</b> Чаще всего по окончанию: <b>-o</b> → мужской (el libro), <b>-a</b> → женский (la mesa). Слова на -e и согласную запоминайте вместе с артиклем: <i>la llave, el móvil</i>. Есть исключения: <i>el día</i> (день), <i>la mano</i> (рука).</div>" +
        "<table><tr><th></th><th>Мужской</th><th>Женский</th></tr>" +
        "<tr><td>определённый («этот самый»)</td><td>el libro → los libros</td><td>la mesa → las mesas</td></tr>" +
        "<tr><td>неопределённый («какой-то»)</td><td>un libro → unos libros</td><td>una mesa → unas mesas</td></tr></table>" +
        "<div class='why'><b>el или un?</b> <b>Un</b> — когда предмет упоминается впервые или он «какой-то, один из»: <i>Tengo un libro.</i> <b>El</b> — когда понятно, о каком именно речь: <i>El libro está en la mesa</i> (тот самый, наш).</div>" +
        "<h3>Множественное число</h3><p>На гласную → <b>+s</b>: libro → libro<b>s</b>. На согласную → <b>+es</b>: móvil → móvil<b>es</b>, ordenador → ordenador<b>es</b>.</p>" +
        "<h3>Где вещь?</h3><p><b>¿Dónde está</b> el móvil? (одна вещь) — <b>¿Dónde están</b> las llaves? (несколько). Ответ: <i>Está en la mochila</i> — в рюкзаке, <i>en la mesa</i> — на столе.</p>" +
        "<p class='brk'>Предлог <b>en</b> значит и «в», и «на»: en la mochila — в рюкзаке, en la mesa — на столе.</p>",
      tasks: [
        ["c", "___ mesa", "la|el|los", 0, "mesa кончается на <b>-a</b> → женский род → <b>la</b>."],
        ["c", "___ libro", "el|la|las", 0, "libro на <b>-o</b> → мужской → <b>el</b>."],
        ["c", "Tengo ___ manzana. (впервые упоминаем)", "una|la|un", 0, "Впервые и «какое-то одно» → неопределённый; manzana — женский → <b>una</b>."],
        ["c", "Множественное от móvil:", "móviles|móvils|móvilos", 0, "На согласную → <b>+es</b>: móviles."],
        ["c", "Множественное от cuaderno:", "cuadernos|cuadernoes|cuadernas", 0, "На гласную → <b>+s</b>."],
        ["c", "¿Dónde ___ las llaves?", "están|está|es", 0, "Несколько вещей (las llaves) → <b>están</b>."],
        ["c", "___ llaves", "las|los|la", 0, "llave — женского рода (la llave), во множественном — <b>las</b> llaves."],
        ["t", "Где мой телефон?", "¿Dónde está mi móvil?|Dónde está mi móvil|¿Dónde está mi celular?|Dónde está mi celular", "¿Dónde está + вещь? (в Лат. Америке — celular)"],
        ["t", "У меня две книги.", "Tengo dos libros.|Yo tengo dos libros.", "dos + libro + s."],
        ["b", "El bolígrafo está en la mochila.", "Ручка в рюкзаке.", "el bolígrafo — уже известная ручка; en = в."]
      ] },
    d: { t: "Где мой телефон?",
      l: [["A", "¡Ay! ¿Dónde está mi móvil?", "Ой! Где мой телефон?"], ["B", "¿No está en la mochila?", "Он не в рюкзаке?"], ["A", "No. En la mochila hay un libro, dos cuadernos y una manzana.", "Нет. В рюкзаке книга, две тетради и яблоко."],
        ["B", "Mira, el móvil está en la mesa, al lado del ordenador.", "Смотри, телефон на столе, рядом с компьютером."], ["A", "¡Ah, sí! Gracias. ¿Y las llaves?", "А, точно! Спасибо. А ключи?"], ["B", "Las llaves están en tu bolsillo.", "Ключи у тебя в кармане."]],
      q: [["Где был телефон?", "На столе|В рюкзаке|В кармане", 0, "El móvil está en la mesa."], ["Что лежит в рюкзаке?", "Книга, две тетради и яблоко|Телефон, ключи и кошелёк|Компьютер, зарядка и ручка", 0, "un libro, dos cuadernos y una manzana."], ["Где ключи?", "В кармане|На столе|В рюкзаке", 0, "en tu bolsillo — в твоём кармане."]] },
    s: [["Tengo un libro y dos cuadernos.", "У меня книга и две тетради.", "Yo tengo un libro y dos cuadernos."], ["¿Dónde están las llaves?", "Где ключи?"], ["El móvil está en la mesa.", "Телефон на столе.", "El celular está en la mesa."]]
  });

  A.push({ id: 6, world: 1, en: "¿Cómo es?", ru: "Прилагательные: описать человека и место", topic: "Люди и места",
    goal: "Описать друга и свой город: какой он, и согласовать прилагательное с родом и числом.",
    w: [
      ["alto", "ˈalto", "", "высокий", "Mi hermano es alto.", "Мой брат высокий."],
      ["bajo", "ˈbaxo", "", "низкий, невысокий", "Ana es baja y simpática.", "Ана невысокая и милая."],
      ["simpático", "simˈpatiko", "", "приятный, симпатичный (по характеру)", "Tu amigo es muy simpático.", "Твой друг очень приятный."],
      ["inteligente", "inteliˈxente", "", "умный", "Es una chica inteligente.", "Она умная девушка."],
      ["joven", "ˈxoβen", "", "молодой", "Mi profesor es joven.", "Мой преподаватель молодой."],
      ["grande", "ˈɡɾande", "", "большой", "Madrid es una ciudad grande.", "Мадрид — большой город."],
      ["pequeño", "peˈkeɲo", "", "маленький", "Mi pueblo es pequeño.", "Моя деревня маленькая."],
      ["bonito", "boˈnito", "", "красивый (о вещах и местах; в Лат. Америке часто lindo)", "Es una plaza muy bonita.", "Это очень красивая площадь."],
      ["la ciudad", "la θjuˈðað", "la sjuˈðað", "город", "Almaty es una ciudad bonita.", "Алматы — красивый город."],
      ["muy", "mui̯", "", "очень", "Es muy alto.", "Он очень высокий."]
    ],
    p: { t: "R и RR", ipa: "/ɾ/ /r/",
      html: "<p>Одно <b>r</b> между гласными — <b>/ɾ/</b>: один быстрый удар кончиком языка, как в русском «пара». <i>pero, caro, Clara</i>. " + say("pero") + " " + say("caro") + "</p>" +
        "<p><b>rr</b> и <b>r в начале слова</b> — <b>/r/</b>: раскатистое «ррр», несколько ударов. <i>perro, carro, Rosa, rico</i>. " + say("perro") + " " + say("Rosa") + "</p>" +
        "<div class='why'><b>Почему важно:</b> r и rr различают слова: <b>pero</b> (но) — <b>perro</b> (собака), <b>caro</b> (дорогой) — <b>carro</b> (машина, тележка), <b>coro</b> (хор) — <b>corro</b> (я бегу).</div>",
      ukus: "r и rr звучат одинаково. В Пуэрто-Рико r в конце слога может звучать почти как «л»: puerta — «пуэлта». В Лат. Америке о красивом чаще говорят <b>lindo</b>: ¡Qué lindo!",
      pairs: [["pero", "perro"], ["caro", "carro"], ["coro", "corro"]], drill: ["perro", "Rosa", "grande", "bonito", "ciudad"] },
    g: { t: "Прилагательные: род, число и место после слова",
      html: "<p>Испанское прилагательное «подстраивается» под существительное — как в русском: <i>высок<b>ий</b> брат, высок<b>ая</b> сестра</i>.</p>" +
        "<table><tr><th>Окончание</th><th>Мужской</th><th>Женский</th><th>Множественное</th></tr>" +
        "<tr><td>-o / -a</td><td>alt<b>o</b></td><td>alt<b>a</b></td><td>alt<b>os</b> / alt<b>as</b></td></tr>" +
        "<tr><td>-e</td><td colspan='2'>grande, inteligente (одна форма)</td><td>grande<b>s</b></td></tr>" +
        "<tr><td>согласная</td><td colspan='2'>joven, azul (одна форма)</td><td>jóven<b>es</b>, azul<b>es</b></td></tr></table>" +
        "<div class='why'><b>Где ставить?</b> Обычно <b>после</b> существительного: <i>una ciudad grande, un chico simpático</i>. Перед словом ставят только несколько частых: <i>buen día, gran ciudad</i> — их пока достаточно узнавать.</div>" +
        "<div class='why'><b>ser или estar?</b> Какой человек или место по сути — <b>ser</b>: <i>Ana es alta, Madrid es grande</i>. Как он себя чувствует сейчас — <b>estar</b> (уровень 3): <i>Ana está cansada</i>.</div>" +
        "<p class='brk'><b>muy</b> — «очень» — никогда не меняется: <i>muy alto, muy alta, muy altos</i>. Вопрос «какой?» — <b>¿Cómo es…?</b>: <i>¿Cómo es tu ciudad?</i></p>",
      tasks: [
        ["c", "Mi hermana es ___.", "alta|alto|altos", 0, "hermana — женский род → <b>alta</b>."],
        ["c", "Mis amigos son ___.", "simpáticos|simpático|simpáticas", 0, "amigos — мужской, множественное → <b>simpáticos</b>."],
        ["c", "Es una ciudad ___.", "grande|granda|grandes", 0, "На -e одна форма для обоих родов: <b>grande</b>."],
        ["c", "Las chicas son ___.", "inteligentes|inteligente|inteligentas", 0, "Множественное от inteligente → <b>+s</b>."],
        ["c", "Mis profesores son ___.", "jóvenes|jóvens|jovenos", 0, "На согласную → <b>+es</b>: jóvenes (ударение сохраняется, поэтому появляется ´)."],
        ["c", "Где обычно стоит прилагательное?", "после существительного|перед существительным|в конце предложения", 0, "<i>un chico simpático</i> — после."],
        ["c", "¿Cómo ___ tu ciudad?", "es|está|son", 0, "Какой город по сути → <b>ser</b>: es."],
        ["t", "Мой город маленький и красивый.", "Mi ciudad es pequeña y bonita.|Mi ciudad es pequeña y linda.", "ciudad — женский род: pequeñ<b>a</b>, bonit<b>a</b>."],
        ["t", "Он очень умный.", "Es muy inteligente.|Él es muy inteligente.", "muy + inteligente; ser — черта характера."],
        ["b", "Mi profesora es joven y muy simpática.", "Моя преподавательница молодая и очень приятная.", "joven одна форма, simpátic<b>a</b> — женский род."]
      ] },
    d: { t: "Какой у тебя друг?",
      l: [["A", "¿Quién es el chico de la foto?", "Кто этот парень на фото?"], ["B", "Es mi amigo Pablo. Es de Sevilla.", "Это мой друг Пабло. Он из Севильи."], ["A", "¿Cómo es?", "Какой он?"],
        ["B", "Es alto, inteligente y muy simpático.", "Высокий, умный и очень приятный."], ["A", "¿Y cómo es Sevilla?", "А какая Севилья?"], ["B", "No es muy grande, pero es muy bonita.", "Не очень большая, но очень красивая."]],
      q: [["Откуда Пабло?", "Из Севильи|Из Мадрида|Из Мексики", 0, "Es de Sevilla."], ["Какой Пабло?", "Высокий, умный и приятный|Невысокий, молодой и весёлый|Высокий, уставший и грустный", 0, "alto, inteligente y muy simpático."], ["Какая Севилья?", "Не очень большая, но красивая|Очень большая и шумная|Маленькая и некрасивая", 0, "No es muy grande, pero es muy bonita."]] },
    s: [["Mi amiga es alta y simpática.", "Моя подруга высокая и приятная."], ["Es una ciudad grande y bonita.", "Это большой и красивый город.", "Es una ciudad grande y linda."], ["¿Cómo es tu profesor?", "Какой у тебя преподаватель?"]]
  });

  A.push({ id: 7, world: 2, en: "Hay y está", ru: "Hay и está: что где находится", topic: "Город и район",
    goal: "Рассказать, что есть в вашем районе, и объяснить, где находится конкретное место.",
    w: [
      ["hay", "ai̯", "", "есть, имеется (о существовании)", "Hay un banco cerca.", "Рядом есть банк."],
      ["el banco", "el ˈbaŋko", "", "банк; скамейка", "El banco está en la plaza.", "Банк на площади."],
      ["la farmacia", "la faɾˈmaθja", "la faɾˈmasja", "аптека", "¿Hay una farmacia por aquí?", "Здесь поблизости есть аптека?"],
      ["el supermercado", "el supeɾmeɾˈkaðo", "", "супермаркет", "El supermercado está al lado del banco.", "Супермаркет рядом с банком."],
      ["la calle", "la ˈkaʝe", "", "улица", "Vivo en la calle Mayor.", "Я живу на улице Майор."],
      ["cerca de", "ˈθeɾka ðe", "ˈseɾka ðe", "рядом с, недалеко от", "La parada está cerca de mi casa.", "Остановка недалеко от моего дома."],
      ["lejos de", "ˈlexos ðe", "", "далеко от", "El aeropuerto está lejos de la ciudad.", "Аэропорт далеко от города."],
      ["al lado de", "al ˈlaðo ðe", "", "рядом с, возле", "La farmacia está al lado del café.", "Аптека рядом с кафе."],
      ["enfrente de", "emˈfɾente ðe", "", "напротив", "El parque está enfrente de la escuela.", "Парк напротив школы."],
      ["entre", "ˈentɾe", "", "между", "El banco está entre la farmacia y el café.", "Банк между аптекой и кафе."]
    ],
    p: { t: "B и V: один и тот же звук", ipa: "/b/ /β/",
      html: "<p>В испанском <b>b</b> и <b>v</b> читаются <b>одинаково</b>. Разница только в положении в слове:</p>" +
        "<p>В начале фразы и после <b>m, n</b> — <b>/b/</b>, как русское «б»: <i>banco, vivo (в начале), un vaso</i>. " + say("banco") + " " + say("vaso") + "</p>" +
        "<p>Между гласными — <b>/β/</b>: губы почти смыкаются, но не до конца, получается мягкое «б-в». <i>Cuba, la villa, uva</i>. " + say("Cuba") + " " + say("uva") + "</p>" +
        "<div class='why'><b>Почему важно:</b> не нужно гадать, как читать: <b>vaca</b> и <b>baca</b>, <b>vello</b> и <b>bello</b> звучат одинаково. А вот при письме b и v различают слова — их запоминают вместе со словом.</div>",
      ukus: "b и v звучат одинаково и в Испании, и в Лат. Америке. Слова бывают разные: «квартал» — barrio везде, а «многоэтажка» в Испании — bloque, в Мексике — edificio.",
      pairs: [["vaca", "baca"], ["bello", "vello"], ["tubo", "tuvo"]], drill: ["banco", "Cuba", "uva", "vivo", "nuevo"] },
    g: { t: "Hay или está; предлоги места; de + el = del",
      html: "<p>Оба слова отвечают на «где?», но работают по-разному.</p>" +
        "<table><tr><th></th><th>hay</th><th>está / están</th></tr>" +
        "<tr><td>Когда</td><td>сообщаем, что что-то <b>есть</b> (новая информация)</td><td>говорим, <b>где находится</b> известная вещь</td></tr>" +
        "<tr><td>После него</td><td>un / una / dos / mucho… или без артикля</td><td>el / la / mi / имя</td></tr>" +
        "<tr><td>Пример</td><td><i>Hay una farmacia en mi calle.</i></td><td><i>La farmacia está en mi calle.</i></td></tr></table>" +
        "<div class='why'><b>Почему так?</b> <b>Hay</b> — «имеется»: слушатель ещё не знает об этой аптеке. <b>Está</b> — аптека уже известна, вопрос только в месте. Поэтому <i>Hay la farmacia</i> — ошибка. <b>Hay</b> не меняется: <i>hay un banco, hay dos bancos</i>.</div>" +
        "<h3>Предлоги места</h3><p><b>cerca de</b> (рядом), <b>lejos de</b> (далеко), <b>al lado de</b> (возле), <b>enfrente de</b> (напротив), <b>entre … y …</b> (между), <b>en</b> (в, на).</p>" +
        "<p class='brk'><b>de + el = del</b>: <i>al lado <b>del</b> banco</i> (не de el). С la, los, las не сливается: <i>cerca de la plaza</i>.</p>",
      tasks: [
        ["c", "En mi calle ___ un supermercado.", "hay|está|es", 0, "Сообщаем, что он есть (un) → <b>hay</b>."],
        ["c", "El supermercado ___ en mi calle.", "está|hay|es", 0, "Известный (el) супермаркет и его место → <b>está</b>."],
        ["c", "___ dos farmacias en el centro.", "Hay|Están|Son", 0, "Hay не меняется во множественном."],
        ["c", "La farmacia está al lado ___ banco.", "del|de el|de la", 0, "de + el = <b>del</b>."],
        ["c", "El parque está cerca ___ la escuela.", "de|del|en", 0, "С la не сливается: cerca <b>de</b> la."],
        ["c", "«Напротив» —", "enfrente de|al lado de|entre", 0, "<b>enfrente de</b> — напротив."],
        ["c", "¿Dónde ___ las llaves?", "están|hay|está", 0, "Известные ключи (las) → están."],
        ["t", "Здесь поблизости есть аптека?", "¿Hay una farmacia por aquí?|Hay una farmacia por aquí|¿Hay una farmacia cerca?|Hay una farmacia cerca", "Спрашиваем, есть ли вообще → hay + una."],
        ["t", "Банк между аптекой и кафе.", "El banco está entre la farmacia y el café.", "Известный банк → está; entre … y …"],
        ["b", "Mi casa está lejos del centro.", "Мой дом далеко от центра.", "lejos de + el = lejos <b>del</b>."]
      ] },
    d: { t: "Где здесь аптека?",
      l: [["A", "Perdone, ¿hay una farmacia por aquí?", "Извините, здесь поблизости есть аптека?"], ["B", "Sí, hay una en la calle Mayor.", "Да, есть на улице Майор."], ["A", "¿Está lejos?", "Это далеко?"],
        ["B", "No, está muy cerca. Está al lado del banco, enfrente del parque.", "Нет, совсем рядом. Возле банка, напротив парка."], ["A", "¿Y hay un supermercado también?", "А супермаркет тоже есть?"], ["B", "Sí, entre la farmacia y el café.", "Да, между аптекой и кафе."]],
      q: [["Где аптека?", "На улице Майор, возле банка|На площади, напротив парка|В супермаркете, рядом с кафе", 0, "en la calle Mayor… al lado del banco."], ["Что напротив аптеки?", "Парк|Кафе|Банк", 0, "enfrente del parque."], ["Где супермаркет?", "Между аптекой и кафе|Возле парка, напротив банка|Далеко от центра города", 0, "entre la farmacia y el café."]] },
    s: [["Hay un banco en mi calle.", "На моей улице есть банк."], ["La farmacia está al lado del supermercado.", "Аптека рядом с супермаркетом."], ["¿Hay un café cerca de aquí?", "Здесь рядом есть кафе?", "¿Hay un café por aquí?"]]
  });

  A.push({ id: 8, world: 2, en: "En el mercado", ru: "Покупки: quiero, ¿cuánto cuesta?, este и ese", topic: "Покупки",
    goal: "Купить продукты на рынке: попросить нужное количество, узнать цену и выбрать «вот этот» или «тот».",
    w: [
      ["el mercado", "el meɾˈkaðo", "", "рынок", "Voy al mercado los sábados.", "Я хожу на рынок по субботам."],
      ["el kilo", "el ˈkilo", "", "килограмм", "Un kilo de tomates, por favor.", "Килограмм помидоров, пожалуйста."],
      ["el tomate", "el toˈmate", "", "помидор (в Мексике также jitomate)", "Los tomates son muy rojos.", "Помидоры очень красные."],
      ["la patata", "la paˈtata", "", "картофель (в Лат. Америке — la papa)", "Quiero dos kilos de patatas.", "Мне два килограмма картошки."],
      ["el pan", "el pan", "", "хлеб", "El pan está muy rico.", "Хлеб очень вкусный."],
      ["el queso", "el ˈkeso", "", "сыр", "¿Cuánto cuesta este queso?", "Сколько стоит этот сыр?"],
      ["la fruta", "la ˈfɾuta", "", "фрукты", "La fruta es muy fresca.", "Фрукты очень свежие."],
      ["barato", "baˈɾato", "", "дешёвый", "Aquí la fruta es barata.", "Здесь фрукты дешёвые."],
      ["caro", "ˈkaɾo", "", "дорогой (о цене)", "Ese queso es muy caro.", "Тот сыр очень дорогой."],
      ["¿algo más?", "ˈalɣo mas", "", "что-нибудь ещё?", "—¿Algo más? —No, gracias.", "— Что-нибудь ещё? — Нет, спасибо."]
    ],
    p: { t: "G и J: «г» или «х»", ipa: "/x/ /ɡ/",
      html: "<p><b>j</b> — всегда <b>/x/</b>, твёрдое «х»: <i>jamón, julio, ajo</i>. " + say("jamón") + "</p>" +
        "<p><b>g перед e, i</b> — тоже <b>/x/</b>: <i>gente, girar</i>. " + say("gente") + "</p>" +
        "<p><b>g перед a, o, u</b> и согласными — <b>/ɡ/</b>, как «г»: <i>gato, algo, grande</i>. " + say("gato") + " " + say("algo") + "</p>" +
        "<p>Чтобы получить «ге», «ги», пишут <b>gue, gui</b> — u не читается: <i>guerra, guitarra</i>. " + say("guitarra") + "</p>" +
        "<div class='why'><b>Почему важно:</b> одна и та же буква читается по-разному: <b>gato</b> (кот) — «гато», а <b>gente</b> (люди) — «хенте». Ошибка меняет слово.</div>",
      ukus: "в Испании j и ge, gi звучат с хрипотцой, глубоко в горле. В Лат. Америке и на Канарах — мягче, почти как английское h. Слова: patata — papa, zumo — jugo, melocotón — durazno.",
      pairs: [["gota", "jota"], ["higo", "hijo"], ["mago", "majo"]], drill: ["jamón", "gente", "algo", "guitarra", "naranja"] },
    g: { t: "Quiero…, ¿cuánto cuesta?, este и ese",
      html: "<p>Чтобы купить, хватит трёх фраз: <b>Quiero…</b> (я хочу), <b>¿Cuánto cuesta…?</b> (сколько стоит) и <b>¿Algo más?</b> (что-нибудь ещё?).</p>" +
        "<div class='why'><b>cuesta или cuestan?</b> Одна вещь — <b>cuesta</b>: <i>¿Cuánto cuesta el queso?</i> Несколько — <b>cuestan</b>: <i>¿Cuánto cuestan los tomates?</i> Количество без артикля: <i>un kilo <b>de</b> tomates, medio kilo de queso</i>.</div>" +
        "<h3>Этот и тот</h3><table><tr><th></th><th>Мужской</th><th>Женский</th><th>Мн. м.</th><th>Мн. ж.</th></tr>" +
        "<tr><td>этот (здесь, рядом со мной)</td><td>este</td><td>esta</td><td>estos</td><td>estas</td></tr>" +
        "<tr><td>тот (рядом с вами)</td><td>ese</td><td>esa</td><td>esos</td><td>esas</td></tr></table>" +
        "<p class='brk'>Вежливее, чем quiero, — <b>Quería…</b> или <b>¿Me pone…?</b> (Испания), <b>¿Me da…?</b> (везде): <i>¿Me da un kilo de tomates, por favor?</i></p>",
      tasks: [
        ["c", "¿Cuánto ___ los tomates?", "cuestan|cuesta|cuestas", 0, "Несколько (los tomates) → <b>cuestan</b>."],
        ["c", "¿Cuánto ___ el pan?", "cuesta|cuestan|es", 0, "Одна вещь → <b>cuesta</b>."],
        ["c", "Un kilo ___ patatas.", "de|del|los", 0, "Количество + <b>de</b> + слово без артикля."],
        ["c", "___ queso (здесь, у меня в руке)", "Este|Esta|Ese", 0, "queso — мужской, рядом со мной → <b>este</b>."],
        ["c", "___ manzanas (у вас, рядом с продавцом)", "Esas|Estas|Esos", 0, "manzanas — женский, мн., рядом с собеседником → <b>esas</b>."],
        ["c", "«Дешёвый» —", "barato|caro|rico", 0, "<b>barato</b> — дешёвый, caro — дорогой."],
        ["c", "La fruta es muy ___.", "barata|barato|baratos", 0, "fruta — женский род → <b>barata</b>."],
        ["t", "Сколько стоит этот сыр?", "¿Cuánto cuesta este queso?|Cuánto cuesta este queso", "Одна вещь → cuesta; queso мужской → este."],
        ["t", "Мне килограмм помидоров, пожалуйста.", "Un kilo de tomates, por favor.|Quiero un kilo de tomates, por favor.|¿Me da un kilo de tomates, por favor?|Me da un kilo de tomates, por favor", "un kilo de + tomates."],
        ["b", "Esas patatas son baratas.", "Та картошка дешёвая.", "patatas — женский, мн. → esas, baratas."]
      ] },
    d: { t: "На рынке",
      l: [["A", "Buenos días. ¿Cuánto cuestan los tomates?", "Доброе утро. Сколько стоят помидоры?"], ["B", "Dos euros el kilo.", "Два евро за килограмм."], ["A", "Quiero un kilo, por favor. ¿Y este queso?", "Мне килограмм, пожалуйста. А этот сыр?"],
        ["B", "Ese es un poco caro: doce euros. Pero este es más barato, ocho euros.", "Тот немного дорогой: двенадцать евро. А этот дешевле, восемь."], ["A", "Pues este, medio kilo.", "Тогда этот, полкило."], ["B", "Muy bien. ¿Algo más?", "Хорошо. Что-нибудь ещё?"], ["A", "No, gracias. ¿Cuánto es?", "Нет, спасибо. Сколько с меня?"], ["B", "Seis euros.", "Шесть евро."]],
      q: [["Сколько стоят помидоры?", "2 евро за кило|12 евро|8 евро за кило", 0, "Dos euros el kilo."], ["Какой сыр выбрала покупательница?", "Более дешёвый, за 8 евро|Более дорогой, за 12 евро|Никакой, купила только помидоры", 0, "este es más barato, ocho euros."], ["Сколько она заплатила?", "6 евро|8 евро|12 евро", 0, "Seis euros: 2 за помидоры и 4 за полкило сыра."]] },
    s: [["¿Cuánto cuestan las manzanas?", "Сколько стоят яблоки?"], ["Quiero un kilo de patatas.", "Мне килограмм картошки.", "Quiero un kilo de papas."], ["Este queso es muy caro.", "Этот сыр очень дорогой."]]
  });

  A.push({ id: 9, world: 2, en: "¿Qué, dónde, cuándo?", ru: "Вопросительные слова", topic: "Вопросы",
    goal: "Задавать вопросы «что, кто, где, когда, как, почему, сколько» и понимать ответы.",
    w: [
      ["¿qué?", "ke", "", "что? какой?", "¿Qué es esto?", "Что это?"],
      ["¿quién?", "kjen", "", "кто?", "¿Quién es tu profesor?", "Кто твой преподаватель?"],
      ["¿dónde?", "ˈdonde", "", "где?", "¿Dónde vives?", "Где ты живёшь?"],
      ["¿cuándo?", "ˈkwando", "", "когда?", "¿Cuándo es la clase?", "Когда занятие?"],
      ["¿cómo?", "ˈkomo", "", "как? какой?", "¿Cómo se dice «книга» en español?", "Как сказать «книга» по-испански?"],
      ["¿por qué?", "poɾ ˈke", "", "почему?", "¿Por qué estudias español?", "Почему ты учишь испанский?"],
      ["porque", "ˈpoɾke", "", "потому что", "Porque quiero viajar.", "Потому что хочу путешествовать."],
      ["¿cuánto?", "ˈkwanto", "", "сколько?", "¿Cuántos años tienes?", "Сколько тебе лет?"],
      ["¿cuál?", "kwal", "", "какой? который? (из нескольких)", "¿Cuál es tu número?", "Какой у тебя номер?"],
      ["vivir", "biˈβiɾ", "", "жить", "Vivo en Astana.", "Я живу в Астане."]
    ],
    p: { t: "Знак ´ в вопросах: qué и que", ipa: "´",
      html: "<p>Вопросительные слова всегда пишутся со знаком <b>´</b> и произносятся с ударением: <b>qué, quién, dónde, cuándo, cómo, cuánto, cuál</b>.</p>" +
        "<p>Те же слова без знака — служебные, безударные: <i>que</i> (что, который), <i>donde</i> (где — в середине фразы), <i>como</i> (как, словно; я ем).</p>" +
        "<p>" + say("¿Qué quieres?") + " " + say("Creo que sí.") + " " + say("¿Cómo estás?") + " " + say("Como pan.") + "</p>" +
        "<div class='why'><b>Почему важно:</b> знак меняет смысл: <b>¿Cómo?</b> — «как?», а <b>como</b> — «я ем». <b>¿Por qué?</b> (почему, два слова, со знаком) — <b>porque</b> (потому что, одно слово, без знака).</div>",
      ukus: "вопросительные слова одинаковые везде. В Лат. Америке вместо <b>¿Cómo?</b> («что-что?», когда не расслышали) часто говорят <b>¿Mande?</b> (Мексика) или <b>¿Qué?</b>. В Испании <b>¿Qué tal?</b> встречается чаще.",
      pairs: [["¿cómo?", "como"], ["¿qué?", "que"], ["¿por qué?", "porque"]], drill: ["¿Dónde vives?", "¿Cuándo?", "¿Por qué?", "porque", "¿Cuál?"] },
    g: { t: "Вопросительные слова: порядок и согласование",
      html: "<p>Вопросительное слово ставят в начало, глагол — сразу после него, подлежащее — после глагола: <i>¿Dónde <b>vive</b> Ana?</i> (а не ¿Dónde Ana vive?).</p>" +
        "<table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr>" +
        "<tr><td>qué</td><td>что; какой</td><td>¿Qué estudias?</td></tr><tr><td>quién / quiénes</td><td>кто (один / несколько)</td><td>¿Quiénes son?</td></tr>" +
        "<tr><td>dónde · adónde · de dónde</td><td>где · куда · откуда</td><td>¿De dónde eres?</td></tr><tr><td>cuándo</td><td>когда</td><td>¿Cuándo es la fiesta?</td></tr>" +
        "<tr><td>cómo</td><td>как; какой</td><td>¿Cómo es tu casa?</td></tr><tr><td>cuánto / cuánta / cuántos / cuántas</td><td>сколько</td><td>¿Cuántas personas hay?</td></tr>" +
        "<tr><td>cuál / cuáles</td><td>какой (из нескольких)</td><td>¿Cuál es tu nombre?</td></tr><tr><td>por qué</td><td>почему</td><td>¿Por qué no vienes?</td></tr></table>" +
        "<div class='why'><b>cuánto меняется:</b> оно согласуется с существительным, как прилагательное: <i>¿cuánt<b>os</b> años?</i> (años — м. р., мн.), <i>¿cuánt<b>as</b> personas?</i></div>" +
        "<div class='why'><b>qué или cuál с ser?</b> С <b>es / son</b> «какой твой…» — почти всегда <b>cuál</b>: <i>¿Cuál es tu teléfono?</i> <b>¿Qué es…?</b> — просьба дать определение: <i>¿Qué es un «churro»?</i></div>",
      tasks: [
        ["c", "¿___ vives? — En Almaty.", "Dónde|Cuándo|Quién", 0, "Ответ — место → <b>dónde</b>."],
        ["c", "¿___ es tu cumpleaños? — En mayo.", "Cuándo|Dónde|Cómo", 0, "Ответ — время → <b>cuándo</b>."],
        ["c", "¿___ años tienes?", "Cuántos|Cuántas|Cuánto", 0, "años — мужской, мн. → <b>cuántos</b>."],
        ["c", "¿___ personas hay en la clase?", "Cuántas|Cuántos|Cuál", 0, "personas — женский, мн. → <b>cuántas</b>."],
        ["c", "¿___ es tu número de teléfono?", "Cuál|Qué|Quién", 0, "«Какой твой…?» с es → <b>cuál</b>."],
        ["c", "—¿Por qué estudias español? —___ quiero vivir en Madrid.", "Porque|Por qué|Que", 0, "«Потому что» — одно слово без знака: <b>porque</b>."],
        ["c", "Правильный порядок:", "¿Dónde vive Ana?|¿Dónde Ana vive?|¿Ana dónde vive?", 0, "Вопросительное слово → глагол → подлежащее."],
        ["t", "Кто твой преподаватель?", "¿Quién es tu profesor?|Quién es tu profesor|¿Quién es tu profesora?|Quién es tu profesora", "quién + es."],
        ["t", "Откуда ты?", "¿De dónde eres?|De dónde eres", "«Откуда» — de dónde."],
        ["b", "¿Cómo se dice «спасибо» en español?", "Как сказать «спасибо» по-испански?", "Полезная фраза на уроке: ¿Cómo se dice…?"]
      ] },
    d: { t: "Анкета на курсах",
      l: [["A", "Hola. ¿Cómo te llamas?", "Привет. Как тебя зовут?"], ["B", "Me llamo Dana.", "Меня зовут Дана."], ["A", "¿De dónde eres y dónde vives?", "Откуда ты и где живёшь?"],
        ["B", "Soy de Shymkent, pero vivo en Almaty.", "Я из Шымкента, но живу в Алматы."], ["A", "¿Por qué estudias español?", "Почему ты учишь испанский?"], ["B", "Porque quiero viajar a México.", "Потому что хочу поехать в Мексику."], ["A", "¿Y cuándo tienes tiempo para la clase?", "А когда у тебя есть время на занятие?"], ["B", "Los martes y los jueves.", "По вторникам и четвергам."]],
      q: [["Где живёт Дана?", "В Алматы|В Шымкенте|В Мексике", 0, "vivo en Almaty."], ["Почему она учит испанский?", "Хочет поехать в Мексику|Для работы|У неё испанские друзья", 0, "Porque quiero viajar a México."], ["Когда у неё есть время?", "По вторникам и четвергам|По понедельникам и средам|Только по выходным", 0, "Los martes y los jueves."]] },
    s: [["¿Dónde vives?", "Где ты живёшь?"], ["¿Por qué estudias español?", "Почему ты учишь испанский?"], ["¿Cuántos años tiene tu hermano?", "Сколько лет твоему брату?"]]
  });

  A.push({ id: 10, world: 2, en: "En la ciudad", ru: "Транспорт и дорога: ir a, en autobús, a pie", topic: "Город и транспорт",
    goal: "Сказать, куда и на чём вы едете, и спросить или объяснить дорогу.",
    w: [
      ["ir", "iɾ", "", "идти, ехать", "Voy a la universidad.", "Я иду в университет."],
      ["el autobús", "el au̯toˈβus", "", "автобус (в Мексике — el camión, в Аргентине — el colectivo)", "Voy en autobús.", "Я еду на автобусе."],
      ["el metro", "el ˈmetɾo", "", "метро", "El metro es rápido.", "Метро быстрое."],
      ["el coche", "el ˈkotʃe", "", "машина (в Лат. Америке — el carro или el auto)", "Mi padre va en coche.", "Мой папа ездит на машине."],
      ["a pie", "a ˈpje", "", "пешком", "Voy a clase a pie.", "Я хожу на занятия пешком."],
      ["la parada", "la paˈɾaða", "", "остановка", "La parada está enfrente.", "Остановка напротив."],
      ["la estación", "la estaˈθjon", "la estaˈsjon", "станция, вокзал", "¿Dónde está la estación de tren?", "Где железнодорожный вокзал?"],
      ["a la derecha", "a la ðeˈɾetʃa", "", "направо, справа", "El banco está a la derecha.", "Банк справа."],
      ["a la izquierda", "a la iθˈkjeɾða", "a la isˈkjeɾða", "налево, слева", "Gira a la izquierda.", "Поверни налево."],
      ["todo recto", "ˈtoðo ˈrekto", "", "прямо (в Лат. Америке — derecho)", "Sigue todo recto.", "Иди прямо."]
    ],
    p: { t: "Дифтонги: ie, ue, au", ipa: "/je/ /we/ /au̯/",
      html: "<p>Две гласные рядом часто читаются <b>одним слогом</b> — это дифтонг. <b>i</b> и <b>u</b> рядом с другой гласной становятся короткими, как «й» и «ў».</p>" +
        "<p><b>ie</b> — «йе»: <i>bien, pie, siete</i>. " + say("pie") + " " + say("bien") + "</p>" +
        "<p><b>ue</b> — «уэ» одним слогом: <i>bueno, puerta, nueve</i>. " + say("bueno") + "</p>" +
        "<p><b>au</b> — «ау»: <i>autobús, auto</i>. " + say("autobús") + "</p>" +
        "<div class='why'><b>Почему важно:</b> если растянуть дифтонг на два слога, ударение «съедет»: <i>bue-no</i> (2 слога), а не «бу-э-но». Если на i или u стоит знак ´, дифтонга нет: <i>dí-a, Ma-rí-a</i>. Так различаются слова: <b>seria</b> (серьёзная, 2 слога) — <b>sería</b> (было бы, 3 слога).</div>",
      ukus: "дифтонги звучат одинаково. А слова разные: coche — carro / auto, autobús — camión (Мексика), colectivo (Аргентина), guagua (Куба, Канары); todo recto — derecho.",
      pairs: [["seria", "sería"], ["sabia", "sabía"], ["continuo", "continúo"]], drill: ["autobús", "bueno", "pie", "estación", "izquierda"] },
    g: { t: "Глагол ir; a + el = al; en autobús, a pie",
      html: "<table><tr><th>ir — идти, ехать</th><th></th></tr>" +
        "<tr><td>yo <b>voy</b></td><td>nosotros <b>vamos</b></td></tr><tr><td>tú <b>vas</b></td><td>vosotros <b>vais</b> (Испания)</td></tr>" +
        "<tr><td>él, ella, usted <b>va</b></td><td>ellos, ustedes <b>van</b></td></tr></table>" +
        "<div class='why'><b>Почему такие формы?</b> ir — неправильный глагол, формы просто запоминаются. Хорошая новость: окончания -s, -mos, -n такие же, как у других глаголов.</div>" +
        "<h3>Куда — a, на чём — en</h3><p>Куда: <b>ir a</b> + место: <i>Voy a la estación.</i> <b>a + el = al</b>: <i>Voy <b>al</b> mercado</i> (не a el).</p>" +
        "<p>На чём: <b>en</b> + транспорт без артикля: <i>en autobús, en metro, en coche, en tren</i>. Пешком — <b>a pie</b>.</p>" +
        "<h3>Как пройти?</h3><p><b>¿Cómo llego a…?</b> — Как добраться до…? Ответы: <i>Sigue todo recto</i> (иди прямо), <i>Gira a la derecha / a la izquierda</i> (поверни направо / налево). С usted: <i>Siga… Gire…</i></p>" +
        "<p class='brk'><b>¿Adónde vas?</b> — Куда ты идёшь? (с движением), но <b>¿Dónde estás?</b> — Где ты? (место).</p>",
      tasks: [
        ["c", "Yo ___ a la universidad.", "voy|va|vas", 0, "yo → <b>voy</b>."],
        ["c", "Nosotros ___ en metro.", "vamos|van|vais", 0, "nosotros → <b>vamos</b>."],
        ["c", "Ellos ___ al cine.", "van|va|vamos", 0, "ellos → <b>van</b>."],
        ["c", "Voy ___ mercado.", "al|a el|en el", 0, "a + el = <b>al</b>."],
        ["c", "Voy a clase ___ autobús.", "en|a|al", 0, "Транспорт — <b>en</b> без артикля."],
        ["c", "Пешком —", "a pie|en pie|al pie", 0, "Единственное исключение: <b>a pie</b>."],
        ["c", "¿___ vas? — A la estación.", "Adónde|Dónde|Cuándo", 0, "Направление → <b>adónde</b> (куда)."],
        ["t", "Я еду на работу на автобусе.", "Voy al trabajo en autobús.|Yo voy al trabajo en autobús.|Voy al trabajo en camión.|Voy al trabajo en colectivo.", "ir a + el = al trabajo; en autobús."],
        ["t", "Иди прямо и поверни направо.", "Sigue todo recto y gira a la derecha.|Sigue derecho y gira a la derecha.", "sigue todo recto (Лат. Ам. — derecho), gira a la derecha."],
        ["b", "¿Cómo llego a la estación?", "Как добраться до вокзала?", "¿Cómo llego a…? — главный вопрос туриста."]
      ] },
    d: { t: "Как добраться до вокзала?",
      l: [["A", "Perdone, ¿cómo llego a la estación de tren?", "Извините, как добраться до вокзала?"], ["B", "¿A pie? Está un poco lejos.", "Пешком? Это немного далеко."], ["A", "¿Hay un autobús?", "А автобус есть?"],
        ["B", "Sí, el autobús número cinco. La parada está ahí, a la izquierda.", "Да, пятый автобус. Остановка вон там, слева."], ["A", "¿Y en metro?", "А на метро?"], ["B", "También. Siga todo recto y gire a la derecha. El metro está al lado del banco.", "Тоже можно. Идите прямо и поверните направо. Метро рядом с банком."], ["A", "¡Muchas gracias!", "Большое спасибо!"]],
      q: [["Далеко ли вокзал пешком?", "Немного далеко|Совсем рядом|Нельзя дойти", 0, "Está un poco lejos."], ["Какой автобус идёт к вокзалу?", "№ 5|№ 15|№ 50", 0, "el autobús número cinco."], ["Где метро?", "Рядом с банком|Слева от остановки|Напротив вокзала", 0, "El metro está al lado del banco."]] },
    s: [["Voy a la universidad en metro.", "Я еду в университет на метро."], ["¿Cómo llego al centro?", "Как добраться до центра?"], ["La parada está a la derecha.", "Остановка справа."]]
  });

  // ---------- Новая методика: задача урока, «я умею», ответы вслух, письмо ----------
  ES.v2 = {
    1: { task: "Поздороваться с новым человеком, представиться, спросить его имя и попрощаться.",
      can: ["Могу поздороваться в разное время дня: buenos días, buenas tardes", "Могу представиться и спросить имя: Me llamo… ¿Cómo te llamas?", "Могу поблагодарить и ответить на «спасибо»"],
      speak: [["¡Hola! ¿Cómo te llamas?", "Привет! Как тебя зовут?", "Hola, me llamo Aigerim."], ["¿Qué tal?", "Как дела?", "Bien, gracias. ¿Y tú?"], ["Mucho gusto.", "Очень приятно.", "Encantada. Mucho gusto."]],
      write: "Напишите короткий диалог знакомства: поздоровайтесь, представьтесь, спросите имя, скажите «очень приятно» и попрощайтесь." },
    2: { task: "Рассказать, кто вы и откуда, и спросить об этом собеседника.",
      can: ["Могу сказать, кто я: Soy estudiante", "Могу сказать, откуда я: Soy de…", "Могу рассказать о другом человеке: Él es… / Ella es…"],
      speak: [["¿De dónde eres?", "Откуда ты?", "Soy de Almaty, en Kazajistán."], ["¿Eres estudiante?", "Ты студент(ка)?", "Sí, soy estudiante."], ["¿De dónde es tu profesor?", "Откуда твой преподаватель?", "Mi profesor es de Astana."]],
      write: "Напишите о себе и о друге: кто вы, откуда, кто ваш друг или подруга и откуда он или она." },
    3: { task: "Спросить, как дела, сказать, как вы себя чувствуете, и ответить «да» или «нет».",
      can: ["Могу спросить: ¿Qué tal? ¿Estás bien?", "Могу описать состояние: estoy cansada, contento, ocupado", "Могу ответить «нет» с no перед глаголом"],
      speak: [["¿Qué tal?", "Как дела?", "Bien, gracias, pero estoy un poco cansada."], ["¿Estás ocupado hoy?", "Ты сегодня занят?", "No, no estoy ocupado."], ["¿Estás triste?", "Тебе грустно?", "No, estoy contenta."]],
      write: "Напишите переписку с другом: спросите, как дела и занят ли он, ответьте о своём состоянии." },
    4: { task: "Назвать свой возраст, узнать цену и не перепутать cinco, quince и cincuenta.",
      can: ["Могу считать до ста", "Могу назвать возраст: Tengo veinte años", "Могу спросить цену: ¿Cuánto cuesta?"],
      speak: [["¿Cuántos años tienes?", "Сколько тебе лет?", "Tengo diecinueve años."], ["¿Cuánto cuesta el café?", "Сколько стоит кофе?", "Cuesta dos euros."], ["¿Cinco o quince?", "Пять или пятнадцать?", "Quince. Uno, cinco."]],
      write: "Напишите диалог в кафе: закажите две вещи, спросите цену каждой и посчитайте, сколько всего." },
    5: { task: "Рассказать, что у вас с собой, и найти потерянную вещь.",
      can: ["Могу назвать вещь с правильным артиклем: el, la, un, una", "Могу говорить о нескольких вещах: dos libros, tres llaves", "Могу спросить и ответить, где вещь: ¿Dónde está…? Está en…"],
      speak: [["¿Qué tienes en la mochila?", "Что у тебя в рюкзаке?", "Tengo un libro, dos cuadernos y una manzana."], ["¿Dónde está tu móvil?", "Где твой телефон?", "Está en la mochila."], ["¿Dónde están las llaves?", "Где ключи?", "Las llaves están en la mesa."]],
      write: "Напишите, что лежит в вашем рюкзаке или сумке: 4–5 вещей с артиклями, в единственном и множественном числе, и где лежит телефон." },
    6: { task: "Описать друга и свой город так, чтобы собеседник их себе представил.",
      can: ["Могу описать внешность и характер: alto, simpático, inteligente", "Могу согласовать прилагательное: alto — alta — altos", "Могу спросить: ¿Cómo es tu ciudad?"],
      speak: [["¿Cómo es tu mejor amigo?", "Какой твой лучший друг?", "Es alto, simpático y muy inteligente."], ["¿Cómo es tu ciudad?", "Какой твой город?", "Es grande y muy bonita."], ["¿Tu profesora es joven?", "Твоя преподавательница молодая?", "Sí, es joven y simpática."]],
      write: "Опишите лучшего друга или подругу и свой город: 4–5 предложений с прилагательными в правильном роде и числе." },
    7: { task: "Рассказать, что есть в вашем районе, и объяснить, где находится аптека или банк.",
      can: ["Могу сказать, что что-то есть: Hay un banco", "Могу сказать, где находится: Está al lado de…", "Могу использовать del: al lado del café"],
      speak: [["¿Hay una farmacia cerca de tu casa?", "Рядом с твоим домом есть аптека?", "Sí, hay una al lado del supermercado."], ["¿Dónde está el banco?", "Где банк?", "Está enfrente del parque."], ["¿Qué hay en tu calle?", "Что есть на твоей улице?", "Hay un café, una farmacia y dos tiendas."]],
      write: "Опишите свою улицу или район: что там есть (hay) и где что находится (está), 5–6 предложений." },
    8: { task: "Купить на рынке три продукта, узнать цены и выбрать между «этим» и «тем».",
      can: ["Могу попросить: Quiero un kilo de…, ¿Me da…?", "Могу спросить цену: ¿Cuánto cuesta / cuestan?", "Могу показать: este, esta, ese, esa"],
      speak: [["¿Qué quiere?", "Что вы хотите?", "Un kilo de tomates, por favor."], ["¿Cuánto cuestan las manzanas?", "Сколько стоят яблоки?", "Cuestan dos euros el kilo."], ["¿Este queso o ese?", "Этот сыр или тот?", "Este, por favor. Es más barato."]],
      write: "Напишите диалог на рынке: попросите три продукта с количеством, спросите цены и скажите, сколько всего." },
    9: { task: "Взять у человека короткое интервью: имя, откуда, где живёт, почему учит язык.",
      can: ["Могу задать вопросы: ¿qué?, ¿quién?, ¿dónde?, ¿cuándo?, ¿cómo?", "Могу спросить и ответить «почему»: ¿Por qué…? Porque…", "Могу согласовать cuánto: ¿cuántos años?, ¿cuántas personas?"],
      speak: [["¿Dónde vives?", "Где ты живёшь?", "Vivo en Almaty."], ["¿Por qué estudias español?", "Почему ты учишь испанский?", "Porque quiero viajar a España."], ["¿Cuántas personas hay en tu familia?", "Сколько человек в твоей семье?", "Hay cuatro personas."]],
      write: "Напишите 6 вопросов для знакомства с новым одногруппником и ответьте на них сами." },
    10: { task: "Рассказать, как вы добираетесь на учёбу, и объяснить туристу дорогу.",
      can: ["Могу сказать, куда иду: Voy a la… / al…", "Могу сказать, на чём: en autobús, en metro, a pie", "Могу объяснить дорогу: todo recto, a la derecha, a la izquierda"],
      speak: [["¿Cómo vas a la universidad?", "Как ты добираешься до университета?", "Voy en autobús."], ["¿Adónde vas?", "Куда ты идёшь?", "Voy al mercado."], ["¿Cómo llego a la estación?", "Как добраться до вокзала?", "Siga todo recto y gire a la derecha."]],
      write: "Опишите свою дорогу от дома до учёбы или работы: на чём едете, где выходите, куда поворачиваете." }
  };

  // ---------- Разговорная речь и сленг: [фраза, значение, пример, регион uk=Испания / us=Лат. Америка / "" — везде] ----------
  ES.slang = [
    ["¿Qué tal?", "как дела? (нейтрально, везде)", "¡Hola, Marta! ¿Qué tal?", ""],
    ["vale", "ладно, хорошо, окей", "—¿Nos vemos a las ocho? —Vale.", "uk"],
    ["¡Qué guay!", "как круто!", "¿Vas a Barcelona? ¡Qué guay!", "uk"],
    ["tío / tía", "чувак; подруга (обращение к другу)", "Tío, ¿dónde estás?", "uk"],
    ["mola", "нравится, круто (me mola — мне нравится)", "Esta canción mola mucho.", "uk"],
    ["currar", "работать (разговорно)", "Mañana curro todo el día.", "uk"],
    ["¡Venga!", "давай! ну же!; ладно, пока", "¡Venga, vamos!", "uk"],
    ["¡Qué padre!", "как здорово! (Мексика)", "¿Tienes boletos para el concierto? ¡Qué padre!", "us"],
    ["¿Qué onda?", "как оно?, что как? (Мексика, Центр. Америка)", "¿Qué onda, güey?", "us"],
    ["chévere", "классный, отличный (Венесуэла, Колумбия, Перу)", "La fiesta estuvo chévere.", "us"],
    ["bacán", "крутой, классный (Чили, Перу, Колумбия)", "Tu casa es muy bacán.", "us"],
    ["plata", "деньги (Лат. Америка; буквально «серебро»)", "No tengo plata.", "us"],
    ["ahorita", "сейчас; через минутку (Мексика: может значить «потом»)", "Ahorita vengo.", "us"],
    ["¡Dale!", "давай! договорились! (Аргентина, Карибы)", "—¿Vamos al cine? —¡Dale!", "us"],
    ["chamba", "работа (Мексика, Перу)", "Tengo mucha chamba esta semana.", "us"],
    ["¡Ojo!", "осторожно!, внимание! (везде)", "¡Ojo! El café está muy caliente.", ""],
    ["ni idea", "понятия не имею", "—¿Dónde está Juan? —Ni idea.", ""],
    ["¡Qué rollo!", "какая скука!, какая морока!", "Otro examen… ¡qué rollo!", "uk"]
  ];

  // ---------- Вежливый испанский: [с другом (tú), вежливо (usted), "перевод — пояснение"] ----------
  ES.registerPairs = [
    ["¿Cómo estás?", "¿Cómo está usted?", "Как дела? / Как вы поживаете? — с usted глагол в 3-м лице"],
    ["¿Cómo te llamas?", "¿Cómo se llama usted?", "Как тебя / вас зовут? — te → se"],
    ["¿De dónde eres?", "¿De dónde es usted?", "Откуда ты / вы? — eres → es"],
    ["¿Tienes un bolígrafo?", "¿Tiene usted un bolígrafo?", "У тебя / у вас есть ручка? — tienes → tiene"],
    ["Quiero un café.", "Quisiera un café, por favor.", "Я хочу кофе / Я бы хотел кофе — quisiera мягче, чем quiero"],
    ["¿Puedes ayudarme?", "¿Podría ayudarme, por favor?", "Можешь помочь? / Не могли бы вы помочь? — podría"],
    ["Perdona.", "Perdone. / Disculpe.", "Извини / Извините — форма для usted"],
    ["Mira.", "Mire.", "Смотри / Посмотрите — повелительное для usted"],
    ["Gracias por tu ayuda.", "Gracias por su ayuda.", "Спасибо за помощь — tu (твой) → su (ваш)"],
    ["¡Hola! ¿Qué tal?", "Buenos días, ¿cómo está?", "Привет / Здравствуйте — с незнакомыми лучше buenos días"]
  ];
  ES.formalPhrases = [
    ["Estimado señor García:", "Уважаемый сеньор Гарсия, (начало письма; после обращения — двоеточие)"],
    ["Estimada profesora:", "Уважаемая преподавательница,"],
    ["Le escribo para…", "Пишу вам, чтобы… (сообщить, спросить)"],
    ["Quisiera saber si…", "Я хотел(а) бы узнать, …ли"],
    ["¿Podría enviarme…?", "Не могли бы вы прислать мне…?"],
    ["Muchas gracias por su atención.", "Большое спасибо за внимание."],
    ["Quedo a la espera de su respuesta.", "Жду вашего ответа."],
    ["Atentamente,", "С уважением, (официально)"],
    ["Un saludo,", "С приветом, (нейтрально, коллегам)"],
    ["Disculpe las molestias.", "Извините за беспокойство."]
  ];
  ES.formalNote = "<p>Вежливость в испанском держится на трёх приёмах:</p>" +
    "<p><b>1. Usted вместо tú.</b> С незнакомыми взрослыми, преподавателем, врачом, в банке и магазине говорят <b>usted</b>. Глагол при этом в 3-м лице: <i>¿Cómo <b>está</b> usted?</i>, а «твой» превращается в <b>su</b> («ваш»). Несколько человек — <b>ustedes</b>.</p>" +
    "<p><b>2. Смягчение: quisiera, podría.</b> <i>Quiero</i> («хочу») звучит прямо. <i>Quisiera</i> («я бы хотел») и <i>¿Podría…?</i> («не могли бы вы…») — вежливо.</p>" +
    "<p><b>3. Обращение.</b> <i>señor / señora + фамилия</i>, в письме — <i>Estimado / Estimada</i>. <i>Don / Doña + имя</i> — уважительно к старшим.</p>" +
    "<div class='why'><b>Испания и Латинская Америка.</b> В Испании на «ты» переходят быстро, даже со многими незнакомыми ровесниками. В Латинской Америке usted встречается чаще, а в Колумбии и Коста-Рике бывает даже между друзьями. Во всей Латинской Америке «вы» для нескольких человек — всегда <b>ustedes</b>, vosotros там не используют.</div>";

  // ---------- Подготовка к DELE (структура раздела как у IELTS в английском курсе) ----------
  ES.ielts = {
    intro: "<p><b>DELE</b> (Diplomas de Español como Lengua Extranjera) — официальные дипломы испанского языка. Их выдаёт Институт Сервантеса от имени Министерства образования Испании; экзамен составляется вместе с Университетом Саламанки. Есть уровни от <b>A1</b> до <b>C2</b> — сдаётся один выбранный уровень.</p>" +
      "<p>Диплом <b>бессрочный</b>. Результат — «apto» (сдал) или «no apto» (не сдал). После основного курса можно готовиться к <b>DELE A1</b>, после уровня 90 — к <b>A2</b>, после уровня 150 — к <b>B1</b>.</p>" +
      "<p class='brk'>Есть и другой экзамен — <b>SIELE</b>: проходит на компьютере, даёт баллы вместо «сдал/не сдал», результат действует 5 лет. Точный формат, даты и цены смотрите на официальных сайтах examenes.cervantes.es и siele.org — они меняются.</p>",
    format: [
      ["Comprensión de lectura — чтение", "около 60 мин", "Короткие тексты, объявления, письма: найти информацию, выбрать ответ"],
      ["Comprensión auditiva — аудирование", "около 35 мин", "Диалоги, объявления, сообщения на автоответчике"],
      ["Expresión e interacción escritas — письмо", "около 45–50 мин", "Письмо или сообщение и короткий текст о себе или о прошлом"],
      ["Expresión e interacción orales — устная часть", "около 15 мин + подготовка", "Монолог на тему, описание фото, диалог в ситуации"]
    ],
    bands: [
      ["100 баллов", "Максимум за весь экзамен."],
      ["Группа 1", "Чтение + письмо. Нужно набрать не меньше 30 баллов."],
      ["Группа 2", "Аудирование + устная часть. Тоже не меньше 30 баллов."],
      ["Apto", "Сдал: минимум 30 в каждой группе (всего от 60)."],
      ["No apto", "Не сдал: хотя бы в одной группе меньше 30."]
    ],
    tips: [
      ["Чтение. ", "Сначала прочитайте вопросы, потом текст. Ищите синонимы: в вопросе «trabajar», в тексте «currar» или «el trabajo»."],
      ["Аудирование. ", "Запись звучит дважды. В первый раз поймите ситуацию, во второй — проверьте детали: числа, время, места."],
      ["Письмо. ", "Ответьте на каждый пункт задания, иначе потеряете баллы. Используйте связки (primero, además, por eso) и прошедшее время."],
      ["Устная часть. ", "Говорите полными фразами. Не знаете слово — опишите его: «una cosa para…». Молчание оценивается хуже ошибки."]
    ],
    linking: [
      ["primero… después… al final", "сначала… потом… в конце", "рассказ по порядку"],
      ["además", "кроме того", "добавить мысль"],
      ["pero", "но", "противопоставить"],
      ["porque", "потому что", "объяснить причину"],
      ["por eso", "поэтому", "вывод"],
      ["en mi opinión…", "по-моему…", "высказать мнение"],
      ["por ejemplo", "например", "привести пример"],
      ["sin embargo", "однако", "вежливое противопоставление в письме"]
    ],
    speaking: [
      ["¿Cómo te llamas y de dónde eres?", "Me llamo Aigerim y soy de Almaty, en Kazajistán."],
      ["¿Qué estudias?", "Estudio medicina en la universidad."],
      ["¿Cómo es tu ciudad?", "Mi ciudad es grande y bonita. Hay montañas y muchos parques."],
      ["¿Qué haces los fines de semana?", "Los fines de semana descanso, veo a mis amigos y estudio español."],
      ["¿Por qué estudias español?", "Estudio español porque me gusta viajar y quiero hablar con mis amigos de México."]
    ],
    essay: "<p>На уровне A2 письмо короткое: около 60–80 слов в каждой задаче. Обычно это письмо другу или сообщение и короткий рассказ о себе или о прошлом событии.</p>" +
      "<p><b>Схема письма другу:</b> приветствие (<i>¡Hola, Marta!</i>) → зачем пишете (<i>Te escribo para contarte…</i>) → 2–3 детали с связками → вопрос другу (<i>¿Y tú, qué tal?</i>) → прощание (<i>Un abrazo, Dana</i>).</p>" +
      "<div class='why'><b>Что проверяют:</b> выполнили ли вы все пункты задания, понятна ли структура, разнообразны ли слова и грамматика и насколько точно вы пишете.</div>",
    quiz: [
      ["Кто выдаёт дипломы DELE?", "Институт Сервантеса|Британский совет|Королевская академия (RAE)", 0, "DELE выдаёт <b>Институт Сервантеса</b> от имени Министерства образования Испании."],
      ["Сколько действует диплом DELE?", "Бессрочно|2 года|5 лет", 0, "Диплом DELE <b>бессрочный</b>. 5 лет действует результат SIELE."],
      ["Какой результат бывает у DELE?", "Apto или no apto|Баллы от 0 до 9|Буквы от A до F", 0, "«Apto» — сдал, «no apto» — не сдал."],
      ["Сколько нужно набрать в каждой группе на DELE A2?", "Не меньше 30|Не меньше 50|Не меньше 10", 0, "Минимум <b>30 баллов</b> в каждой из двух групп."],
      ["Какая связка значит «поэтому»?", "por eso|porque|pero", 0, "<b>por eso</b> — поэтому (вывод), <b>porque</b> — потому что (причина)."],
      ["Что лучше сделать, если на устной части забыли слово?", "Описать его другими словами|Замолчать|Сказать по-русски", 0, "Описание (<i>una cosa para…</i>) оценивается лучше, чем пауза."],
      ["Какая связка значит «кроме того»?", "además|sin embargo|al final", 0, "<b>además</b> — кроме того, <b>sin embargo</b> — однако."]
    ]
  };

  // ---------- Программа: основной курс (уровни 1–30) и продолжение до B1 (31–180) ----------
  // [название, CEFR, что вы сможете, грамматика, [темы по уровням]]
  ES.b1 = [
    ["Основной курс: знакомство, быт и город", "A0 → A1", "Поздороваться и представиться, описать людей и вещи, сделать покупки, спросить дорогу.", "ser и estar, tener, род и число, артикли и указательные, hay, предлоги места, числа до 100, вопросительные слова",
      ["¡Hola! Знакомство и чтение", "Soy estudiante: ser", "¿Qué tal? estar", "Числа, возраст, цена", "Mi mochila: род и артикли", "¿Cómo es? Прилагательные, este / ese", "Hay y está: предлоги места", "En el mercado: покупки", "¿Qué, dónde, cuándo? Вопросы", "En la ciudad: транспорт и указатели"]],
    ["Основной курс: люди и время", "A1", "Рассказать о семье, друзьях и хобби, сравнивать, говорить о времени и планах на день.", "глаголы на -ar, -er, -ir, mi / tu / su, gustar, más… que, y / pero / o / porque, ir, hacer, querer",
      ["En el café: вежливые просьбы", "Повторение: мой район", "Hablo español: глаголы на -ar", "Mi familia: mi, tu, su", "Mis amigos: -er и -ir", "Me gusta: хобби", "Más que, menos que", "Y, pero, porque: рассказ о себе", "¿Qué hora es? hoy, mañana, a las ocho", "Voy, hago, quiero"]],
    ["Основной курс: повседневная жизнь", "A1", "Описать свой день, договориться о встрече, заказать еду, снять жильё, объяснить врачу, что болит.", "возвратные глаголы, tener que, e → ie и o → ue, siempre / a veces / nunca, poder / deber / necesitar, imperativo tú и usted",
      ["Mi rutina: распорядок дня", "Tengo que…", "Quedamos: встречи", "En el médico y en la oficina", "Quiero, puedo, duermo: e → ie, o → ue", "¿Qué comemos? Еда и частотность", "Se alquila piso: жильё", "Me duele: симптомы, poder и deber", "Abre, abra: повелительное", "¡Gran final! Мини-презентация и экзамен A1"]],
    // ---- Продолжение, ступень A1 → A2 (уровни 31–90) ----
    ["О себе подробно", "A1+", "Уверенно рассказывать о себе и своих занятиях, поддерживать разговор на личные темы.", "повторение presente; знакомство с pretérito perfecto; cuál, cuánto, quién; me gusta, me interesa, me molesta", ["Кто я и чем занимаюсь", "Мои интересы: me interesa", "Что меня раздражает: me molesta", "Cuál или qué?", "Cuánto, cuánta, cuántos", "Знакомство с he hecho", "Что я уже видел", "Разговор о личном", "Повторение", "Проверка модуля"]],
    ["Бытовые дела", "A1+", "Справиться на почте, в банке и со страховкой, переписываться, писать запросы и жалобы.", "возвратные глаголы; poder, deber, querer; сложные просьбы и вежливые обороты", ["На почте", "В банке", "Страховка и документы", "Возвратные глаголы в быту", "Вежливые просьбы: ¿le importaría…?", "Сообщения и чаты", "Запрос и уточнение", "Жалоба", "Повторение", "Проверка модуля"]],
    ["Семья и чувства", "A2", "Говорить о чувствах и семье, рассказывать о событиях и праздниках, сравнивать традиции.", "pretérito indefinido (правильные формы); tan… como, más… que; grande, viejo, pobre до и после слова; estar contento de…", ["Вчера: indefinido -ar", "Indefinido -er и -ir", "Праздник в семье", "Tan… como", "Un gran hombre и un hombre grande", "Как я себя чувствую", "Estoy contento de…", "Семьи в разных странах", "Повторение", "Проверка модуля"]],
    ["Город, жильё, досуг", "A2", "Описать район, квартиру и маршрут, спланировать выходные и культурные события.", "предлоги направления и места; ir a + infinitivo; acabar de + infinitivo; разговорные обороты Испании и Латинской Америки", ["Мой район", "Как пройти: a, hasta, hacia", "Квартира мечты", "Voy a…: планы на выходные", "Acabo de…", "Кино, музей, концерт", "Говорят в Мадриде", "Говорят в Мехико и Буэнос-Айресе", "Повторение", "Проверка модуля"]],
    ["Учёба и работа", "A2", "Вести разговор по делу на работе и в учёбе, описывать задачи и давать инструкции.", "indefinido и perfecto вместе; si tengo tiempo, voy…; para, por, desde, hasta, durante; составные слова (el horario laboral)", ["Профессии и роли", "Что я сделал сегодня и вчера", "Si tengo tiempo…", "Para или por?", "Desde, hasta, durante", "Расписание и задачи", "Инструкции", "Учебный курс", "Повторение", "Проверка модуля"]],
    ["Говорим свободнее", "A2+", "Связно рассказывать, переключаясь между временами, высказывать и обосновывать мнение.", "повторение perfecto и indefinido; согласование прилагательных, наречий и времён; en mi opinión, creo que, la verdad es que", ["Рассказ о неделе", "Переключаем времена", "Наречия: rápidamente", "En mi opinión…", "Creo que… / La verdad es que…", "Небольшая дискуссия", "Кто я и куда иду", "Пробный экзамен A2", "Повторение", "Проверка: уровень A2"]],
    // ---- Ступень A2 → B1 (уровни 91–150) ----
    ["Истории и опыт", "A2+", "Связно рассказывать о себе, семье и переезде, с деталями, эмоциями и логикой.", "indefinido, perfecto и imperfecto; cuando, mientras, entonces, después; desde que, hace, desde hace", ["Как всё было: imperfecto", "Три прошедших вместе", "Cuando, mientras", "Entonces, después", "Hace dos años…", "Desde hace", "Моя адаптация", "История с эмоциями", "Повторение", "Проверка модуля"]],
    ["Работа и проекты", "B1", "Распределять задачи, вести звонки и переписку, поддерживать деловой небольшой разговор.", "perfecto с глаголами результата; перефраз через пассив; tener que ver con, estar a cargo de; начало косвенной речи: dice que, pregunta si", ["Задачи в команде", "Estar a cargo de…", "Это связано с… : tener que ver con", "Пассив: fue hecho", "Звонок по работе", "Деловое письмо", "Dice que…, pregunta si…", "Небольшой разговор в офисе", "Повторение", "Проверка модуля"]],
    ["Эмоции, мнения, аргументы", "B1", "Выражать эмоции, желания и сомнения, спорить и приводить контраргументы, обсуждать новости.", "введение в subjuntivo; me parece que, creo que no, es posible que; aunque, para que, a pesar de que; muy, mucho, demasiado, bastante", ["Quiero que…: subjuntivo", "Me alegra que…", "Es posible que…", "Me parece que / creo que no", "Aunque и a pesar de que", "Para que…", "Muy, mucho, demasiado, bastante", "Комментируем новость", "Повторение", "Проверка модуля"]],
    ["Здоровье, администрация, досуг", "B1", "Говорить с врачом, общаться с администрацией и страховой, заполнять формы, писать заявления.", "imperativo negativo; lo que, el que, donde, cuando; прямое и косвенное дополнение вместе (se lo); условные предложения первого типа", ["В поликлинике", "No comas, no salgas", "Lo que, el que", "Анкеты и формы", "Заявление", "Se lo doy: два местоимения", "Si llamas, te ayudo", "Страховая компания", "Повторение", "Проверка модуля"]],
    ["Путешествия и культура", "B1", "Узнавать информацию, писать жалобы, давать советы, обсуждать культуру и стереотипы.", "степени сравнения наречий; se puede, no se permite, está prohibido; me gustaría, sería mejor; пассив se + глагол", ["Маршрут и информация", "Se puede / está prohibido", "Жалоба в отеле", "Советы: sería mejor", "Se vende, se habla", "Особенности стран", "Стереотипы", "Впечатления о поездке", "Повторение", "Проверка модуля"]],
    ["Итог: уровень B1", "B1", "Свободно говорить на знакомые темы, делать развёрнутые высказывания и мини-дискуссии.", "все времена в речи; subjuntivo и условные фразы; косвенная речь dijo que, preguntó si; идиомы и синонимы", ["Все времена вместе", "Subjuntivo и условия", "Dijo que…, preguntó si…", "Идиомы", "Синонимы вместо повторов", "Мой путь: презентация", "Мини-дискуссия", "Пробный экзамен DELE B1", "Повторение", "Проверка: уровень B1"]],
    // ---- Ступень B1 → B1+ (уровни 151–180) ----
    ["Мой путь и общество", "B1+", "Подробно рассказывать о целях и опыте, комментировать новости, вежливо не соглашаться, писать официальные письма.", "повторение прошедших времён; aunque, mientras, sin embargo; условные второго типа; subjuntivo presente: es importante que, no creo que; se dice que, según dicen", ["Мои цели и опыт", "Aunque, sin embargo", "Si tuviera…: второй тип", "Es importante que…", "No creo que…", "Se dice que…, según dicen", "Официальное письмо и заявление", "Нормы и ценности", "Повторение", "Проверка модуля"]],
    ["Работа, споры, переговоры", "B1+", "Готовить и представлять идеи, вести деловую переписку и звонки, отстаивать позицию дипломатично.", "косвенная речь: me dijo que…, quería saber si…; пассив; tener previsto, estar encargado de; en primer lugar, por otro lado; введение в subjuntivo pasado: ojalá, si yo fuera tú; no estoy del todo de acuerdo, pero…; sin duda, tal vez, probablemente", ["Me dijo que…, quería saber si…", "Tener previsto, estar encargado de", "Презентация: en primer lugar…", "Ojalá + subjuntivo pasado", "Si yo fuera tú…", "Согласие и несогласие", "Sin duda, tal vez, probablemente", "Собрание и спор", "Повторение", "Проверка модуля"]],
    ["Сложные темы: итог B1+", "B1+", "Говорить об экологии, технологиях и обществе, вести долгий разговор и выступать.", "seguir + gerundio, acabar + participio; номинализация; связки и вводные конструкции; формальный и неформальный стиль; интервью, дебаты, рассказ", ["Экология", "Технологии", "Seguir + gerundio", "От глагола к существительному", "Формально и неформально", "Интервью", "Дебаты", "Рассказ-история", "Итоговое повторение", "Экзамен: уровень B1+"]]
  ];
  ES.b2 = [
    ["Все времена subjuntivo", "B2", "Уверенно выбирать subjuntivo во всех временах.", "imperfecto и pluscuamperfecto de subjuntivo; согласование времён", ["Imperfecto de subjuntivo", "Pluscuamperfecto", "Согласование времён", "Como si…", "Практика"]],
    ["Условия и сожаления", "B2", "Говорить о несбывшемся и сожалеть корректно.", "Si hubiera…, habría…; ojalá hubiera", ["Si hubiera sabido…", "Смешанные условия", "Сожаления", "Упрёки и оправдания", "Практика"]],
    ["Аргументы и дебаты", "B2", "Аргументированно спорить и уступать.", "Связки уступки и противопоставления: aunque + subjuntivo, a pesar de que, no obstante", ["Структура аргумента", "Aunque + subjuntivo", "Уступка", "Опровержение", "Практика"]],
    ["Академический испанский", "B2", "Понимать лекции и писать эссе.", "Безличные конструкции, номинализация, пассив", ["Лекция: конспект", "Эссе за и против", "Цитаты и источники", "Презентация", "Практика"]],
    ["Деловой испанский", "B2", "Вести переговоры, переписку и созвоны.", "Вежливые формы, condicional, смягчение", ["Переговоры", "Деловая переписка", "Созвон", "Жалоба и ответ", "Практика"]],
    ["Идиомы и разговорная речь", "B2", "Понимать живую речь, сериалы и шутки.", "Частые идиомы и устойчивые выражения", ["Идиомы Испании", "Идиомы Мексики", "Идиомы Аргентины", "Сериалы и подкасты", "Практика"]],
    ["Варианты испанского", "B2", "Понимать испанский разных стран.", "voseo (Аргентина, Уругвай), региональная лексика и произношение", ["Voseo", "Карибский испанский", "Андский испанский", "Испания: регионы", "Практика"]],
    ["Медиа и критика", "B2", "Анализировать статьи, рекламу и фейки.", "Модальные значения будущего и condicional: estará, habrá sido", ["Как устроена статья", "Предположения", "Реклама", "Фейки и факты", "Практика"]],
    ["Итог: уровень B2", "B2", "Свободно говорить на абстрактные темы; готовность к DELE B2.", "Повторение грамматики B2", ["Пробное чтение", "Пробное аудирование", "Пробное письмо", "Пробная устная часть", "Итоговый тест"]]
  ];
})(window.ES);

/* ==== placement-es ==== */
/* Входной тест: испанский. [навык, этап, вариант, вопрос, "верный|…", тема, озвучка]
   Этапы: уровни 1–5 и 6–10. Новые этапы добавятся вместе с новыми уровнями. */
window.PLACE_ES = {
  // Тест A0–C2: уровни сверх курса (этап 0 = первый уровень после курса)
  cefr: {
    stages: [
    { name: "Уровень A2: бытовое общение", label: "A2", cefr: "A2" },
    { name: "Уровень B1: самостоятельный", label: "B1", cefr: "B1" },
    { name: "Уровень B2: свободное общение", label: "B2", cefr: "B2" },
    { name: "Уровень C1: продвинутый", label: "C1", cefr: "C1" },
    { name: "Уровень C2: почти как носитель", label: "C2", cefr: "C2" }
    ],
    bank: [
    ["v", 0, 0, "Что значит <b lang='es'>cansado</b>?", "уставший|скучный|женатый|занятой", "прилагательные"],
    ["v", 0, 0, "Что значит <b lang='es'>el billete</b>?", "билет|кошелёк|бутылка|счёт", "путешествия"],
    ["g", 0, 0, "<span lang='es'>Ayer ___ al cine con mis amigos.</span>", "fui|voy|iré|he ido mañana", "прошедшее время"],
    ["g", 0, 0, "<span lang='es'>A mí me ___ los perros.</span>", "gustan|gusta|gusto|gustas", "gustar"],
    ["r", 0, 0, "<p lang='es'>Mañana vamos a la playa si no llueve. Si llueve, nos quedamos en casa y vemos una película.</p>Что они будут делать, если пойдёт дождь?", "останутся дома и посмотрят фильм|поедут на пляж|пойдут в кино|ещё не решили", "чтение"],
    ["l", 0, 0, "", "Я ищу железнодорожный вокзал.|Я на вокзале.|Поезд уже ушёл.|Где автобусная остановка?", "город", "Estoy buscando la estación de tren."],
    ["v", 0, 1, "Что значит <b lang='es'>todavía</b>?", "ещё, всё ещё|уже|никогда|сразу", "наречия"],
    ["v", 0, 1, "Что значит <b lang='es'>alquilar</b>?", "снимать, арендовать|продавать|убирать|переезжать", "жильё"],
    ["g", 0, 1, "<span lang='es'>Cuando era niño, siempre ___ al fútbol con mi padre.</span>", "jugaba|jugué|juego|jugaré", "imperfecto"],
    ["g", 0, 1, "<span lang='es'>Este año ___ a Madrid dos veces.</span>", "he ido|iba|ir|ido", "pretérito perfecto"],
    ["r", 0, 1, "<p lang='es'>Busco piso cerca de la universidad. Tiene que tener dos habitaciones y no puede costar más de 600 euros.</p>Какую квартиру ищет автор?", "двухкомнатную до 600 евро рядом с университетом|любую в центре|однокомнатную за 600 евро|дом за городом", "чтение"],
    ["l", 0, 1, "", "Ты когда-нибудь был в Мексике?|Ты живёшь в Мексике?|Ты поедешь в Мексику?|Когда ты был в Мексике?", "опыт", "¿Has estado alguna vez en México?"],
    ["v", 1, 0, "Что значит <b lang='es'>darse cuenta de</b>?", "осознать, заметить|отдать|сдаться|рассчитывать на", "выражения"],
    ["v", 1, 0, "Что значит <b lang='es'>el sueldo</b>?", "зарплата|пол|сон|мечта", "работа"],
    ["g", 1, 0, "<span lang='es'>Espero que ___ buen tiempo mañana.</span>", "haga|hace|hará|hizo", "subjuntivo"],
    ["g", 1, 0, "<span lang='es'>Si tuviera dinero, ___ un coche.</span>", "compraría|compraré|compro|compré", "условные предложения"],
    ["r", 1, 0, "<p lang='es'>Aunque el hotel era caro, valió la pena: las vistas eran increíbles y el personal muy amable.</p>Как автор оценивает отель?", "дорого, но того стоило|дёшево и плохо|дорого и не стоило|не понравился персонал", "чтение"],
    ["l", 1, 0, "", "Я скажу тебе, когда приду домой.|Я сказал тебе это дома.|Скажи мне, когда придёшь домой.|Я дома и всё тебе говорю.", "cuando + subjuntivo", "Te lo diré cuando llegue a casa."],
    ["v", 1, 1, "Что значит <b lang='es'>echar de menos</b>?", "скучать по|выбросить|недоставать денег|ошибиться", "выражения"],
    ["v", 1, 1, "Что значит <b lang='es'>quedar con alguien</b>?", "договориться встретиться|остаться у кого-то|поссориться|подойти по размеру", "выражения"],
    ["g", 1, 1, "<span lang='es'>No creo que ___ razón.</span>", "tengas|tienes|tendrás|tenías", "subjuntivo"],
    ["g", 1, 1, "<span lang='es'>Me dijo que ___ cansado.</span>", "estaba|está mañana|esté|estuviera ayer", "косвенная речь"],
    ["r", 1, 1, "<p lang='es'>Se busca camarero con experiencia. Horario de tarde, de martes a domingo. Imprescindible hablar inglés.</p>Что обязательно для этой работы?", "говорить по-английски|работать по утрам|иметь машину|работать по понедельникам", "чтение"],
    ["l", 1, 1, "", "Жаль, что я не могу пойти с тобой.|Я обязательно пойду с тобой.|Можно пойти с тобой?|Я ходил с тобой вчера.", "ojalá", "Ojalá pudiera ir contigo."],
    ["v", 2, 0, "Что значит <b lang='es'>llevar a cabo</b>?", "осуществить, провести|отвезти|нести на голове|довести до слёз", "выражения"],
    ["v", 2, 0, "Что значит <b lang='es'>a pesar de</b>?", "несмотря на|благодаря|вместо|из-за", "связки"],
    ["g", 2, 0, "<span lang='es'>Si me lo hubieras dicho, te ___.</span>", "habría ayudado|ayudé|ayudo|había ayudado", "условные предложения"],
    ["g", 2, 0, "<span lang='es'>Busco a alguien que ___ chino.</span>", "hable|habla|hablará|habló", "subjuntivo"],
    ["r", 2, 0, "<p lang='es'>El estudio no demuestra que el café sea perjudicial; solo sugiere que su consumo excesivo podría afectar al sueño.</p>Что говорит исследование?", "избыток кофе может мешать сну|кофе доказанно вреден|кофе полезен для сна|кофе нужно запретить", "чтение"],
    ["l", 2, 0, "", "Дело не в том, что я не хочу, — я не могу.|Я не хочу и не могу.|Я могу, но не хочу.|Я хочу и могу.", "no es que", "No es que no quiera, es que no puedo."],
    ["v", 2, 1, "Что значит <b lang='es'>de hecho</b>?", "на самом деле, фактически|сделанный|с тех пор|в любом случае", "связки"],
    ["v", 2, 1, "Что значит <b lang='es'>agotado</b>?", "измотанный; распроданный|взволнованный|расстроенный|разочарованный", "прилагательные"],
    ["g", 2, 1, "<span lang='es'>Cuando ___ a Madrid, llámame.</span>", "llegues|llegas|llegarás|llegaste", "cuando + subjuntivo"],
    ["g", 2, 1, "<span lang='es'>Me molesta que la gente ___ tan alto.</span>", "hable|habla|hablará|hablando", "subjuntivo"],
    ["r", 2, 1, "<p lang='es'>La empresa ha decidido aplazar la apertura de la nueva tienda hasta que mejore la situación económica.</p>Что решила компания?", "отложить открытие магазина|открыть магазин сейчас|закрыть все магазины|продать компанию", "чтение"],
    ["l", 2, 1, "", "Лучше поздно, чем никогда.|Никогда не поздно учиться.|Поздно — значит никогда.|Время дороже денег.", "пословицы", "Más vale tarde que nunca."],
    ["v", 3, 0, "Что значит <b lang='es'>a raíz de</b>?", "вследствие, после|в корне|наравне с|в ущерб", "связки"],
    ["v", 3, 0, "Что значит <b lang='es'>escueto</b>?", "краткий, лаконичный|скучный|ясный|грубый", "редкая лексика"],
    ["g", 3, 0, "<span lang='es'>Por mucho que ___, no lo vas a convencer.</span>", "insistas|insistes|insistirás|insistiendo", "уступка"],
    ["g", 3, 0, "<span lang='es'>De ___ sabido, no habría venido.</span>", "haberlo|habiéndolo|haber le|lo haber", "de + infinitivo"],
    ["r", 3, 0, "<p lang='es'>Lejos de calmar los ánimos, las declaraciones del ministro avivaron la polémica.</p>Какой эффект имели слова министра?", "спор только разгорелся|все успокоились|министр ушёл в отставку|никто не заметил", "чтение"],
    ["l", 3, 0, "", "Нет худа без добра.|Беда не приходит одна.|Всё хорошо, что хорошо кончается.|Без труда не вытащишь рыбку.", "пословицы", "No hay mal que por bien no venga."],
    ["v", 3, 1, "Что значит <b lang='es'>paulatinamente</b>?", "постепенно|внезапно|тщательно|втайне", "редкая лексика"],
    ["v", 3, 1, "Что значит <b lang='es'>dar por sentado</b>?", "считать само собой разумеющимся|сесть|подвести итог|отказаться", "выражения"],
    ["g", 3, 1, "<span lang='es'>Me habría gustado que ___ a la fiesta.</span>", "vinieras|vengas|vienes|vendrás", "согласование времён"],
    ["g", 3, 1, "<span lang='es'>Sea como ___, tenemos que terminarlo.</span>", "sea|es|fue|será", "устойчивые конструкции"],
    ["r", 3, 1, "<p lang='es'>El informe, si bien reconoce ciertos avances, advierte de que la brecha salarial sigue siendo considerable.</p>Что утверждает доклад?", "есть прогресс, но разрыв в зарплатах всё ещё большой|разрыв в зарплатах исчез|прогресса нет|зарплаты сильно выросли", "чтение"],
    ["l", 3, 1, "", "Поздно спохватились.|Всему своё время.|Тебе идёт зелёный.|Хорошо, что ты пришёл вовремя.", "идиомы", "A buenas horas, mangas verdes."],
    ["v", 4, 0, "Что значит <b lang='es'>baladí</b>?", "пустяковый, незначительный|балладный|бесплатный|бледный", "редкая лексика"],
    ["v", 4, 0, "Что значит <b lang='es'>andarse por las ramas</b>?", "ходить вокруг да около|лазить по деревьям|заблудиться|хвастаться", "идиомы"],
    ["g", 4, 0, "<span lang='es'>Quienquiera que ___, dile que no estoy.</span>", "sea|es|fue|será", "subjuntivo"],
    ["g", 4, 0, "<span lang='es'>Ni que ___ millonario gastaría tanto.</span>", "fuera|sea|soy|seré", "ni que + subjuntivo"],
    ["r", 4, 0, "<p lang='es'>Su prosa, de una sobriedad casi ascética, rehúye todo adorno superfluo.</p>Какой стиль у автора?", "сдержанный, без лишних украшений|пышный и цветистый|разговорный и небрежный|запутанный", "стиль"],
    ["l", 4, 0, "", "Это совсем другое дело.|Это из одного теста.|Это мелочи.|Это дело вкуса.", "идиомы", "Eso es harina de otro costal."],
    ["v", 4, 1, "Что значит <b lang='es'>soslayar</b>?", "обходить, уклоняться от|подчёркивать|освещать|смягчать", "редкая лексика"],
    ["v", 4, 1, "Что значит <b lang='es'>a regañadientes</b>?", "неохотно, скрепя сердце|с радостью|наугад|по очереди", "идиомы"],
    ["g", 4, 1, "<span lang='es'>Por más vueltas que le ___, no encuentro la solución.</span>", "dé|doy|daré|di", "уступка"],
    ["g", 4, 1, "<span lang='es'>Como no ___ ya, perderemos el tren.</span>", "salgamos|salimos|saldremos|salir", "como + subjuntivo"],
    ["r", 4, 1, "<p lang='es'>No es que el plan carezca de méritos, pero sus defensores pecan de un optimismo difícilmente justificable.</p>Что думает автор о плане?", "у плана есть плюсы, но сторонники слишком оптимистичны|план идеален|у плана нет плюсов|сторонники слишком осторожны", "подтекст"],
    ["l", 4, 1, "", "Я совсем забыл, что хотел сказать.|Я очень обрадовался.|Я помолился.|Я сильно разозлился.", "идиомы", "Se me fue el santo al cielo."]
    ]
  },

  stages: [
    { name: "Основы (уровни 1–5)", label: "A1 (начало)", cefr: "A1", from: 1, to: 5 },
    { name: "Город и люди (уровни 6–10)", label: "A1 (уверенно)", cefr: "A1", from: 6, to: 10 }
  ],
  zeroLabel: "с нуля",
  bank: [
    // Вариант A
    ["v", 0, 0, "Что значит <b lang='es'>gracias</b>?", "спасибо|пожалуйста|привет|извините", "приветствия"],
    ["v", 0, 0, "Что значит <b lang='es'>quince</b>?", "15|50|5|14", "числа"],
    ["v", 0, 0, "Что значит <b lang='es'>cansado</b>?", "уставший|грустный|занятой|больной", "состояние"],
    ["g", 0, 0, "<span lang='es'>Yo ___ estudiante.</span>", "soy|estoy|es|eres", "ser"],
    ["g", 0, 0, "<span lang='es'>¿Cómo ___ llamas?</span>", "te|me|se|tú", "llamarse"],
    ["g", 0, 0, "<span lang='es'>Hoy ___ muy cansada.</span>", "estoy|soy|tengo|es", "ser и estar"],
    ["g", 0, 0, "<span lang='es'>___ mesa</span>", "la|el|los|un", "род и артикли"],
    ["r", 0, 0, "<p lang='es'>Hola, me llamo Javier. Tengo veinte años y soy de Valencia.</p>Сколько лет Хавьеру?", "20|12|30|не сказано", "о себе"],
    ["l", 0, 0, "", "Очень приятно.|До свидания.|Как дела?|Спасибо.", "приветствия", "Mucho gusto."],
    ["l", 0, 0, "", "50|15|5|60", "числа", "cincuenta"],
    // Вариант B
    ["v", 0, 1, "Что значит <b lang='es'>por favor</b>?", "пожалуйста (в просьбе)|не за что|до свидания|спасибо", "приветствия"],
    ["v", 0, 1, "Что значит <b lang='es'>llave</b>?", "ключ|рюкзак|ручка|тетрадь", "вещи"],
    ["v", 0, 1, "Что значит <b lang='es'>triste</b>?", "грустный|довольный|уставший|тихий", "состояние"],
    ["g", 0, 1, "<span lang='es'>Ellos ___ de México.</span>", "son|es|somos|están", "ser"],
    ["g", 0, 1, "<span lang='es'>Mi hermano ___ doce años.</span>", "tiene|es|está|tengo", "возраст: tener"],
    ["g", 0, 1, "<span lang='es'>¿Dónde ___ las llaves?</span>", "están|está|son|es", "estar: где"],
    ["g", 0, 1, "<span lang='es'>dos ___</span>", "libros|libro|libroes|los libro", "множественное число"],
    ["r", 0, 1, "<p lang='es'>El móvil no está en la mochila. Está en la mesa, al lado del ordenador.</p>Где телефон?", "на столе|в рюкзаке|в кармане|не сказано", "где вещь"],
    ["l", 0, 1, "", "Сколько стоит?|Сколько тебе лет?|Где это?|Как тебя зовут?", "покупки", "¿Cuánto cuesta?"],
    ["l", 0, 1, "", "Я очень устал.|Я очень доволен.|Я не занят.|Я из Мадрида.", "состояние", "Estoy muy cansado."],
    // Этап 2: уровни 6–10 · вариант A
    ["v", 1, 0, "Что значит <b lang='es'>barato</b>?", "дешёвый|дорогой|вкусный|свежий", "покупки"],
    ["v", 1, 0, "Что значит <b lang='es'>a la izquierda</b>?", "налево|направо|прямо|напротив", "дорога"],
    ["g", 1, 0, "<span lang='es'>Mis amigas son muy ___.</span>", "simpáticas|simpáticos|simpática|simpático", "прилагательные"],
    ["g", 1, 0, "<span lang='es'>En mi calle ___ una farmacia.</span>", "hay|está|es|son", "hay и está"],
    ["g", 1, 0, "<span lang='es'>¿Cuánto ___ los tomates?</span>", "cuestan|cuesta|cuestas|es", "покупки"],
    ["g", 1, 0, "<span lang='es'>Voy ___ mercado.</span>", "al|a el|en el|del", "ir a"],
    ["g", 1, 0, "<span lang='es'>¿___ años tienes?</span>", "Cuántos|Cuántas|Cuál|Qué", "вопросы"],
    ["r", 1, 0, "<p lang='es'>La farmacia está entre el banco y el café, enfrente del parque.</p>Что напротив аптеки?", "парк|банк|кафе|не сказано", "где что"],
    ["l", 1, 0, "", "Как добраться до вокзала?|Где остановка?|Сколько стоит билет?|Куда ты идёшь?", "дорога", "¿Cómo llego a la estación?"],
    ["l", 1, 0, "", "Он высокий и очень приятный.|Он низкий и умный.|Она высокая и молодая.|Он очень уставший.", "описание", "Es alto y muy simpático."],
    // Этап 2 · вариант B
    ["v", 1, 1, "Что значит <b lang='es'>la ciudad</b>?", "город|улица|площадь|деревня", "город"],
    ["v", 1, 1, "Что значит <b lang='es'>porque</b>?", "потому что|почему|который|когда", "вопросы"],
    ["g", 1, 1, "<span lang='es'>Es una ciudad ___.</span>", "grande|granda|grandes|grando", "прилагательные"],
    ["g", 1, 1, "<span lang='es'>El banco ___ al lado del café.</span>", "está|hay|es|están", "hay и está"],
    ["g", 1, 1, "<span lang='es'>___ manzanas (рядом с продавцом)</span>", "Esas|Estas|Esos|Ese", "этот и тот"],
    ["g", 1, 1, "<span lang='es'>Nosotros ___ en metro.</span>", "vamos|van|vais|voy", "ir"],
    ["g", 1, 1, "<span lang='es'>¿___ es tu número de teléfono?</span>", "Cuál|Qué|Quién|Cómo", "вопросы"],
    ["r", 1, 1, "<p lang='es'>El queso cuesta ocho euros. Los tomates cuestan dos euros el kilo.</p>Сколько стоит килограмм помидоров?", "2 евро|8 евро|10 евро|не сказано", "покупки"],
    ["l", 1, 1, "", "Здесь поблизости есть аптека?|Где банк?|Аптека далеко?|Я иду в аптеку.", "город", "¿Hay una farmacia por aquí?"],
    ["l", 1, 1, "", "Почему ты учишь испанский?|Где ты учишь испанский?|Когда у тебя испанский?|Ты учишь испанский?", "вопросы", "¿Por qué estudias español?"]
  ]
};

/* ==== goals-es ==== */
/* Цели обучения для личной программы. Темы уровней 1–30 — из программы основного курса (ES.b1, модули 1–3). */
(function (ES) {
  ES.lessonMin = 40;
  ES.courseTotal = 30;
  ES.goalTitles = [];
  ES.b1.slice(0, 3).forEach(function (m, mi) { m[4].forEach(function (t, i) { ES.goalTitles.push([mi * 10 + i + 1, t]); }); });
  ES.goalOrder = ["travel", "study", "work", "life", "people", "exam", "self"];
  ES.goals = {
    travel: { extra: [["#speech", "Разговорная речь и сленг"], ["#listen", "Аудирование"], ["#sounds", "Звуки и чтение"]] },
    study: { extra: [["#hw", "Домашние задания"], ["#grammar", "Грамматика"], ["#formal", "Tú и usted"]] },
    work: { extra: [["#formal", "Вежливый испанский: tú и usted"], ["#hw", "Домашние задания"], ["#next", "Модуль «Учёба и работа»"]] },
    life: { extra: [["#speech", "Разговорная речь"], ["#listen", "Аудирование"], ["#formal", "Tú и usted"]] },
    people: { extra: [["#speech", "Разговорная речь и сленг"], ["#listen", "Аудирование"], ["#cards", "Карточки"]] },
    exam: { hint: "DELE, SIELE, вступительные, сертификат", extra: [["#ielts", "Подготовка к DELE"], ["#hw", "Домашние задания"], ["#grammar", "Грамматика"]] },
    self: { extra: [["#media", "Видео и аудирование"], ["#speech", "Сленг"], ["#cards", "Карточки"]] }
  };
})(window.ES);

/* ==== dialects-es ==== */
/* Выбор варианта языка в начале курса. Внутренние ключи: uk = Испания, us = Латинская Америка. */
ES.flagId = "es";
ES.dialects = [
  { id: "uk", flag: "es", name: "Испанский Испании", short: "вариант Испании", region: "Испания · Мадрид, Барселона, Севилья",
    desc: "<p>c перед e, i и буква z звучат как /θ/ (язык между зубами): <b>gracias</b> /ˈɡɾaθjas/. «Вы» для нескольких друзей — <b>vosotros</b>. Слова: móvil, ordenador, coche, zumo.</p><p class='notice-small'>Подойдёт для учёбы и жизни в Испании и Европе; по этой норме написаны многие учебники.</p>",
    sample: "¡Hola! ¿Qué tal? Muy bien, gracias.", words: ["gracias", "cinco", "zapato"] },
  { id: "us", flag: "la", name: "Латиноамериканский испанский", short: "латиноамериканский", region: "Мексика, Колумбия, Аргентина, Перу и ещё больше десяти стран · около 90% носителей",
    desc: "<p>c и z звучат как простое /s/: <b>gracias</b> /ˈɡɾasjas/. Вместо vosotros везде <b>ustedes</b>. Слова: celular, computadora, carro, jugo.</p><p class='notice-small'>Подойдёт для поездок в Латинскую Америку, общения с большинством носителей, сериалов и музыки.</p>",
    sample: "¡Hola! ¿Qué tal? Muy bien, gracias.", words: ["gracias", "cinco", "zapato"] }
];
ES.dialectNote = "<p>Грамматика в уроках общая; формы vosotros даны с пометкой «Испания». Если вы выбрали Латинскую Америку, их достаточно узнавать, а говорить — ustedes. Слова, которые различаются (móvil — celular), даны в уроках с пометкой, где как говорят. Экзамен DELE принимает любой вариант.</p>";
