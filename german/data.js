/* Немецкий для чайников: данные курса. Формат — как в английском и испанском курсах.
   Слово: [немецкий (существительное — с артиклем), IPA Германия (DE), IPA Австрия (AT; "" если совпадает), перевод, пример, перевод примера]
   Задание грамматики: ["c", вопрос, "вар1|вар2|вар3", индекс верного, почему] · ["t", по-русски, "ответ1|ответ2", почему] · ["b", предложение, перевод, почему]
   Предложение практики: [немецкий, перевод, "другие верные варианты|…"]
   Внутренние ключи произношения: uk = DE (Германия), us = AT (Австрия).
   Порядок тем и грамматики — по учебнику DaF kompakt A1–B1 (Klett); тексты, слова и задания написаны для курса. */
window.DE = window.DE || { lessons: [] };
(function (DE) {
  var ACC = { uk: "DE", us: "AT" };
  function say(w, acc) { return "<button class='btn sm teal' type='button' data-say=\"" + w + "\"" + (acc ? " data-acc='" + acc + "'" : "") + ">▶ " + (acc ? ACC[acc] + " " : "") + w + "</button>"; }
  DE.say = say;
  DE.packs = [];

  DE.worlds = [
    { name: "Деревня Hallo", sub: "Уровни 1–6: приветствия, sein и правильные глаголы, числа, артикли der / die / das, время, месяцы.",
      plan: [[6, "Monate und Musik"]] },
    { name: "Рынок у ратуши", sub: "Уровни 7–12: семья и mein / dein, покупки и цены, können и müssen, хобби, спорт, «вчера я был…».",
      plan: [[7, "Meine Familie"], [8, "Im Supermarkt"], [9, "Ich kann, ich muss"], [10, "Hobbys"], [11, "Sport im Verein"], [12, "Gestern war ich…"]] },
    { name: "Квартал фахверка", sub: "Уровни 13–18: прошедшее Perfekt, поиск комнаты и мебель, выходные, одежда и цвета, просьбы и предложения.",
      plan: [[13, "Ich habe gemacht"], [14, "Ein Zimmer suchen"], [15, "Mein Wochenende"], [16, "Kleidung und Farben"], [17, "Mach mal!"], [18, "Sollen wir…?"]] },
    { name: "Альпийская дорога", sub: "Уровни 19–24: дорога по городу, где что находится, билеты, приглашения, искусство и планы.",
      plan: [[19, "Wo ist der Bahnhof?"], [20, "In der Stadt"], [21, "Am Automaten"], [22, "Eine Einladung"], [23, "Bilder und Kunst"], [24, "Was machst du morgen?"]] },
    { name: "Замок пира", sub: "Уровни 25–30: еда и напитки, ресторан, бронирование, вечеринка, согласие и отказ и финальный босс A1.",
      plan: [[25, "Essen und Trinken"], [26, "Im Restaurant"], [27, "Einen Tisch reservieren"], [28, "Eine kleine Party"], [29, "Zusagen und absagen"], [30, "Großes Finale!"]] }
  ];

  DE.sounds = [
    { t: "Гласные и умлауты", note: "Долгие и короткие гласные различают слова. Умлауты ä, ö, ü — отдельные звуки.", items: [
      ["aː", "Staat", "долгое «а»"], ["a", "Stadt", "короткое «а»"], ["ɛː", "spät", "ä — долгое открытое «э»"], ["øː", "schön", "ö — губы как для «о», язык как для «э»"],
      ["yː", "Tür", "ü — губы как для «у», язык как для «и»"], ["ə", "bitte", "безударное -e: короткое неясное «э»"]] },
    { t: "Сочетания гласных", note: "Читаются не по буквам: запомните их один раз.", items: [
      ["aɪ̯", "mein", "ei — «ай»"], ["iː", "Wien", "ie — долгое «и»"], ["ɔɪ̯", "heute", "eu и äu — «ой»"], ["aʊ̯", "Haus", "au — «ау»"]] },
    { t: "Согласные", note: "Этих правил хватит, чтобы прочитать почти любое слово.", items: [
      ["ç", "ich", "ch после e, i, ä, ö, ü, ei — мягкое «хь»"], ["x", "Buch", "ch после a, o, u, au — твёрдое «х»"], ["ʃ", "Schule", "sch — «ш»; st- и sp- в начале — «шт», «шп»"],
      ["ts", "Zeit", "z — «ц»"], ["v", "Wien", "w — «в»"], ["f", "Vater", "v — обычно «ф»"], ["ʁ", "rot", "r — горловое, как картавое «р»"], ["h", "Haus", "h в начале — выдох; после гласной не читается"]] },
    { t: "Оглушение на конце", note: "Звонкие согласные в конце слова и слога звучат глухо.", items: [
      ["t", "Tag", "g на конце — «к»: Tag — «так»"], ["p", "halb", "b на конце — «п»"], ["t", "Hund", "d на конце — «т»"]] }
  ];

  DE.soundTopics = [
    { t: "Германия (DE) и Австрия (AT)", html:
      "<p>В курсе у каждого слова транскрипция Германии, а где Австрия говорит иначе — вторая транскрипция. Литературный немецкий одинаково понимают в Германии, Австрии и Швейцарии.</p>" +
      "<table><tr><th>Что</th><th>Германия</th><th>Австрия (и юг Германии)</th></tr>" +
      "<tr><td>-ig в конце слова</td><td>/ɪç/: zwanzig /ˈtsvantsɪç/</td><td>/ɪk/: zwanzig /ˈtsvantsɪk/</td></tr>" +
      "<tr><td>China, Chemie</td><td>/ç/: /ˈçiːna/</td><td>/k/: /ˈkiːna/</td></tr>" +
      "<tr><td>Приветствие</td><td>Hallo, Guten Tag, Moin (север)</td><td>Grüß Gott, Servus, Grüß dich</td></tr>" +
      "<tr><td>Прощание</td><td>Tschüss</td><td>Baba, Servus, Pfiat di</td></tr>" +
      "<tr><td>Слова</td><td>Januar, Kartoffel, Tomate, Sahne</td><td>Jänner, Erdapfel, Paradeiser, Schlagobers</td></tr></table>" +
      "<p>Послушайте разницу: " + say("zwanzig", "uk") + " " + say("zwanzig", "us") + " " + say("Guten Tag", "uk") + " " + say("Grüß Gott", "us") + "</p>" +
      "<p class='brk'>В Швейцарии пишут без ß (Strasse вместо Straße) и говорят Grüezi, Velo (велосипед), Merci. Между собой швейцарцы говорят на диалектах, но литературный немецкий понимают все.</p>" },
    { t: "Ударение", html:
      "<p>В исконно немецких словах ударение почти всегда на <b>первом</b> слоге корня: <i>HEU-te, MOR-gen, AR-bei-ten</i>.</p>" +
      "<p>Приставки <b>be-, ge-, er-, ver-, zer-, ent-, emp-</b> ударения не берут: <i>be-SU-chen, ver-STE-hen</i>. Отделяемые приставки, наоборот, ударные: <i>AN-ru-fen, AUF-ste-hen</i>.</p>" +
      "<div class='why'><b>Заимствованные слова</b> часто ударны в конце: <i>Stu-DENT, Ter-MIN, Uni-ver-si-TÄT</i>. " + say("Student") + " " + say("Termin") + "</div>" },
    { t: "Интонация и порядок слов", html:
      "<p><b>↘ Утверждение и вопрос с вопросительным словом</b> — голос падает: <i>Woher kommst du↘?</i> " + say("Woher kommst du?") + "</p>" +
      "<p><b>↗ Вопрос «да/нет»</b> — глагол первым, голос в конце поднимается: <i>Kommst du aus Wien↗?</i> " + say("Kommst du aus Wien?") + "</p>" +
      "<p class='brk'>Существительные в немецком всегда пишутся с большой буквы. В ответах курса регистр букв не проверяется, но в письме он важен.</p>" }
  ];

  DE.about =
    "<h3>Что это</h3><p>«Немецкий для чайников» — бесплатный курс немецкого с нуля: основной курс из 30 уровней — до уровня <b>A1</b>, продолжение 31–180 — до <b>B1</b>. Он входит в проект «Языки для чайников» вместе с казахским, английским и испанским курсами.</p>" +
    "<h3>Какой немецкий</h3><p>Основа — литературный немецкий Германии. Где в Австрии говорят иначе, это отмечено: вторая транскрипция (AT), озвучка и пометки о словах (Januar — Jänner) и приветствиях (Grüß Gott). Про Швейцарию — в разделе «Звуки и чтение».</p>" +
    "<h3>Программа</h3><p>Порядок тем и грамматики сверен с учебником DaF kompakt A1–B1: уровни 1–30 — его ступень A1, уровни 31–90 — A2, уровни 91–180 — B1. Тексты, слова и задания составлены для этого курса.</p>" +
    "<h3>Как устроен уровень</h3><p>Каждый уровень: <b>разминка</b> (повторение через 1, 3, 7 и 14 дней) → <b>диалог на слух</b> → <b>слова</b> (10 новых, существительные — с артиклем) → <b>звуки</b> → <b>грамматика</b> с объяснением «почему» → <b>практика</b> (сборка и перевод предложений, ответы вслух, задача урока) → <b>босс-тест</b> (нужно 80%). Уровень занимает 30–45 минут, блоки сохраняются.</p>" +
    "<h3>Что готово</h3><p>Уровни 1–10 уже открыты. Остальные пишутся и будут появляться по очереди.</p>" +
    "<h3>Как набирать ä, ö, ü, ß</h3><p>На телефоне — долгим нажатием на a, o, u, s. Можно писать и ae, oe, ue, ss: ответ засчитается. Если умлаут забыт совсем (schon вместо schön), курс засчитает ответ, но покажет правильное написание.</p>" +
    "<h3>Озвучка и микрофон</h3><p>Слова и диалоги озвучивает голос вашего браузера или телефона. Немецкий голос Германии есть почти везде, австрийский — не на всех устройствах. Проверка «Повторить вслух» сравнивает распознанный текст, а не звуки, — это ориентир.</p>" +
    "<h3>Прогресс</h3><p>Сохраняется в аккаунте, отдельно для каждого курса, и синхронизируется между устройствами: войдите под тем же аккаунтом. Запасной вариант — код в разделе «Профиль и настройки».</p>" +
    "<h3>Кто сделал</h3><p>Сайт сделала студентка, у которой нет денег на языковые курсы, но есть на ИИшку. Немецкий для автора не родной, поэтому в текстах возможны ошибки — если заметите, напишите в поддержку. Сайт не заменяет учителя и не выдаёт сертификатов.</p>" +
    "<p><b>Не для коммерческого использования:</b> только для развлекательных и познавательных целей. Здесь нет рекламы, платных разделов и продаж.</p><p>Автор: Сулустанова Анжелина.</p>";

  var A = DE.lessons;

  // ===================== МИР 1 =====================
  A.push({ id: 1, world: 1, en: "Hallo!", ru: "Привет и знакомство", topic: "Приветствия",
    goal: "Поздороваться и попрощаться, представиться, спросить имя на «ты» и на «вы», поблагодарить.",
    w: [
      ["hallo", "ˈhalo", "", "привет; здравствуйте", "Hallo, Anna!", "Привет, Анна!"],
      ["guten Tag", "ˈɡuːtn̩ ˈtaːk", "", "добрый день; здравствуйте", "Guten Tag, Frau Müller!", "Добрый день, госпожа Мюллер!"],
      ["guten Morgen", "ˈɡuːtn̩ ˈmɔʁɡn̩", "", "доброе утро", "Guten Morgen! Wie geht's?", "Доброе утро! Как дела?"],
      ["tschüss", "tʃʏs", "", "пока", "Tschüss, bis morgen!", "Пока, до завтра!"],
      ["auf Wiedersehen", "aʊ̯f ˈviːdɐˌzeːən", "", "до свидания", "Auf Wiedersehen, Herr Klein!", "До свидания, господин Кляйн!"],
      ["danke", "ˈdaŋkə", "", "спасибо", "Danke schön!", "Большое спасибо!"],
      ["bitte", "ˈbɪtə", "", "пожалуйста (и в просьбе, и в ответ на «спасибо»)", "Ein Wasser, bitte.", "Воды, пожалуйста."],
      ["Entschuldigung", "ɛntˈʃʊldɪɡʊŋ", "", "извините", "Entschuldigung, wie heißen Sie?", "Извините, как вас зовут?"],
      ["ich heiße", "ɪç ˈhaɪ̯sə", "", "меня зовут", "Ich heiße Anna.", "Меня зовут Анна."],
      ["freut mich", "ˈfʁɔɪ̯t mɪç", "", "очень приятно", "Freut mich, Tom!", "Очень приятно, Том!"]
    ],
    p: { t: "ei, ie и eu: читаются не по буквам", ipa: "/aɪ̯/ /iː/ /ɔɪ̯/",
      html: "<p><b>ei</b> читается как «ай»: <i>heiße, mein, zwei</i>. <b>ie</b> — как долгое «и»: <i>Wien, Wiedersehen, Lied</i>. " + say("heiße") + " " + say("Wiedersehen") + "</p>" +
        "<p><b>eu</b> (и <b>äu</b>) — как «ой»: <i>freut, heute, Deutschland</i>. " + say("freut mich") + " " + say("Deutschland") + "</p>" +
        "<div class='why'><b>Как не перепутать ei и ie?</b> Читайте <b>вторую</b> букву: ei → «ай» (как в английском my), ie → «и». <b>Wein</b> (вино) и <b>Wien</b> (Вена) отличаются только этим.</div>" +
        "<h3>ß и ss</h3><p>Буква <b>ß</b> («эсцет») всегда читается как глухое «с»: <i>heißen</i> — «хайсэн». Одна s перед гласной звучит звонко, как «з»: <i>Sie</i> — «зи». В Швейцарии вместо ß пишут ss.</p>",
      ukus: "звуки одинаковые. В Австрии и на юге Германии вместо Guten Tag часто говорят Grüß Gott, а вместо Tschüss — Servus или Baba. " + say("Grüß Gott", "us") + " " + say("Servus", "us"),
      pairs: [["Wein", "Wien"], ["Leid", "Lied"], ["Reise", "Riese"]], drill: ["heiße", "Wiedersehen", "freut", "tschüss", "bitte"] },
    g: { t: "Знакомство: ich heiße… / ich bin…, du и Sie",
      html: "<p><b>Ich heiße Anna.</b> — Меня зовут Анна. Дословно: «Я зовусь Анна». Можно и короче: <b>Ich bin Anna.</b> — Я Анна.</p>" +
        "<table><tr><th>Кто</th><th>heißen</th><th>Вопрос</th></tr>" +
        "<tr><td>ich (я)</td><td>heiß<b>e</b></td><td>—</td></tr>" +
        "<tr><td>du (ты)</td><td>heiß<b>t</b></td><td>Wie heißt du?</td></tr>" +
        "<tr><td>Sie (вы, вежливо)</td><td>heiß<b>en</b></td><td>Wie heißen Sie?</td></tr></table>" +
        "<div class='why'><b>Почему окончание меняется?</b> Немецкий глагол показывает, кто действует: <b>-e</b> — я, <b>-st</b> — ты (у heißen просто -t, потому что корень уже кончается на ß), <b>-en</b> — вы (вежливо). Но местоимение всё равно нужно: «Heiße Anna» без ich — ошибка.</div>" +
        "<div class='why'><b>du или Sie?</b> <b>du</b> — с друзьями, детьми, родственниками, одногруппниками. <b>Sie</b> (всегда с большой буквы) — со взрослыми незнакомыми людьми, преподавателем, в магазине и офисе. Не знаете, что выбрать, — говорите Sie: на «ты» вам предложат перейти сами.</div>" +
        "<div class='why'><b>bitte — два значения.</b> В просьбе: <i>Ein Wasser, bitte</i> — «воды, пожалуйста». В ответ на «спасибо»: <i>—Danke! —Bitte!</i> — «не за что». В отличие от английского и испанского, слово одно.</div>" +
        "<p class='brk'>Guten Morgen — до 10–11 часов, Guten Tag — днём, Guten Abend — вечером, Gute Nacht — перед сном.</p>",
      tasks: [
        ["c", "Ich ___ Anna.", "heiße|heißt|heißen", 0, "С <b>ich</b> окончание <b>-e</b>: ich heiß<b>e</b>."],
        ["c", "Wie ___ du?", "heißt|heiße|heißen", 0, "С <b>du</b> — heiß<b>t</b>."],
        ["c", "Wie heißen ___? (вежливо, к преподавателю)", "Sie|du|ich", 0, "Вежливое «вы» — <b>Sie</b>, с большой буквы."],
        ["c", "—Danke! —___", "Bitte!|Tschüss!|Hallo!", 0, "В ответ на «спасибо» — <b>bitte</b> (не за что)."],
        ["c", "Вы встречаете преподавателя в 8 утра:", "Guten Morgen!|Tschüss!|Gute Nacht!", 0, "Утром — <b>Guten Morgen</b>."],
        ["c", "Как попрощаться с другом?", "Tschüss!|Guten Tag!|Freut mich!", 0, "С друзьями — <b>tschüss</b>. Официально — auf Wiedersehen."],
        ["c", "Как правильно: «Я Том»?", "Ich bin Tom.|Bin Tom.|Ich Tom.", 0, "В немецком нужны и местоимение, и глагол: <b>Ich bin</b> Tom."],
        ["t", "Меня зовут Анна.", "Ich heiße Anna.|Ich bin Anna.", "Ich heiße… или Ich bin…"],
        ["t", "Как вас зовут?", "Wie heißen Sie?", "Вежливо: Sie + heißen."],
        ["b", "Guten Tag, ich heiße Tom.", "Добрый день, меня зовут Том.", "Приветствие, потом ich heiße…"]
      ] },
    d: { t: "Первый день на курсе",
      l: [["A", "Hallo! Ich heiße Jonas. Und wie heißt du?", "Привет! Меня зовут Йонас. А как тебя зовут?"], ["B", "Hallo, Jonas. Ich bin Aigerim.", "Привет, Йонас. Я Айгерим."], ["A", "Freut mich, Aigerim. Wie schreibt man das?", "Очень приятно, Айгерим. Как это пишется?"],
        ["B", "A, I, G, E, R, I, M.", "А, И, Гэ, Е, Эр, И, Эм."], ["A", "Danke!", "Спасибо!"], ["B", "Bitte! Bis morgen!", "Не за что! До завтра!"], ["A", "Tschüss!", "Пока!"]],
      q: [["Как зовут девушку?", "Айгерим|Йонас|Анна", 0, "B: Ich bin Aigerim."], ["О чём спрашивает Йонас?", "Как пишется её имя|Откуда она приехала|Сколько ей лет", 0, "Wie schreibt man das? — как это пишется?"], ["Что Айгерим отвечает на «Danke»?", "Bitte|Danke|Hallo", 0, "На «спасибо» отвечают bitte."]] },
    s: [["Hallo, ich heiße Anna.", "Привет, меня зовут Анна.", "Hallo, ich bin Anna."], ["Freut mich.", "Очень приятно."], ["Danke, tschüss!", "Спасибо, пока!", "Danke und tschüss!"]]
  });

  A.push({ id: 2, world: 1, en: "Woher kommst du?", ru: "Откуда ты: sein и правильные глаголы", topic: "Люди и страны",
    goal: "Сказать, откуда вы и где живёте, спросить об этом собеседника, задать вопрос «да/нет».",
    w: [
      ["kommen", "ˈkɔmən", "", "приходить; быть родом (kommen aus — быть из)", "Ich komme aus Kasachstan.", "Я из Казахстана."],
      ["wohnen", "ˈvoːnən", "", "жить (где-то)", "Wo wohnst du?", "Где ты живёшь?"],
      ["aus", "aʊ̯s", "", "из (откуда)", "Sie kommt aus Wien.", "Она из Вены."],
      ["in", "ɪn", "", "в", "Ich wohne in Almaty.", "Я живу в Алматы."],
      ["das Land", "das lant", "", "страна", "Kasachstan ist ein großes Land.", "Казахстан — большая страна."],
      ["die Stadt", "diː ʃtat", "", "город", "Berlin ist eine Stadt.", "Берлин — это город."],
      ["Deutschland", "ˈdɔɪ̯tʃlant", "", "Германия", "Jonas wohnt in Deutschland.", "Йонас живёт в Германии."],
      ["Österreich", "ˈøːstəʁaɪ̯ç", "", "Австрия", "Wien liegt in Österreich.", "Вена находится в Австрии."],
      ["der Student", "deːɐ̯ ʃtuˈdɛnt", "", "студент", "Er ist Student.", "Он студент."],
      ["die Studentin", "diː ʃtuˈdɛntɪn", "", "студентка", "Ich bin Studentin.", "Я студентка."]
    ],
    p: { t: "ch, sch: три разных звука", ipa: "/ç/ /x/ /ʃ/",
      html: "<p><b>ch</b> после e, i, ä, ö, ü, ei, eu и согласных — мягкое <b>/ç/</b>: как будто шёпотом говорите «хь» с улыбкой. <i>ich, mich, Österreich</i>. " + say("ich") + " " + say("Österreich") + "</p>" +
        "<p><b>ch</b> после a, o, u, au — твёрдое <b>/x/</b>, как русское «х»: <i>Buch, acht, auch</i>. " + say("Buch") + " " + say("auch") + "</p>" +
        "<p><b>sch</b> — <b>/ʃ/</b>, как «ш»: <i>Deutschland, schön</i>. А <b>st</b> и <b>sp</b> в начале слова читаются как «шт» и «шп»: <i>Student, Stadt, sprechen</i>. " + say("Student") + " " + say("Stadt") + "</p>" +
        "<div class='why'><b>Почему важно:</b> «ich» с твёрдым «х» звучит грубо, а с «ш» — как другое слово. <b>Kirche</b> (церковь) и <b>Kirsche</b> (вишня), <b>mich</b> (меня) и <b>misch</b> (смешивай) различаются именно /ç/ и /ʃ/.</div>",
      ukus: "ich и ach звучат одинаково. Но в Австрии и на юге Германии ch в начале слов звучит как «к»: China — «кина», Chemie — «кеми». " + say("China", "uk") + " " + say("China", "us"),
      pairs: [["Kirche", "Kirsche"], ["mich", "misch"], ["Fläche", "Flasche"]], drill: ["ich", "Österreich", "Buch", "Deutschland", "Student"] },
    g: { t: "sein и правильные глаголы; порядок слов",
      html: "<table><tr><th>Кто</th><th>sein (быть)</th><th>wohnen</th><th>kommen</th></tr>" +
        "<tr><td>ich (я)</td><td>bin</td><td>wohn<b>e</b></td><td>komm<b>e</b></td></tr>" +
        "<tr><td>du (ты)</td><td>bist</td><td>wohn<b>st</b></td><td>komm<b>st</b></td></tr>" +
        "<tr><td>er, sie, es (он, она, оно)</td><td>ist</td><td>wohn<b>t</b></td><td>komm<b>t</b></td></tr>" +
        "<tr><td>wir (мы)</td><td>sind</td><td>wohn<b>en</b></td><td>komm<b>en</b></td></tr>" +
        "<tr><td>ihr (вы, друзья)</td><td>seid</td><td>wohn<b>t</b></td><td>komm<b>t</b></td></tr>" +
        "<tr><td>sie, Sie (они; вы вежливо)</td><td>sind</td><td>wohn<b>en</b></td><td>komm<b>en</b></td></tr></table>" +
        "<div class='why'><b>Как образуются формы?</b> Отбросьте <b>-en</b> от словарной формы (wohn-en) и добавьте окончание лица. Глагол <b>sein</b> неправильный — его формы нужно просто запомнить, как русские «есть, был».</div>" +
        "<h3>Глагол — на втором месте</h3><p>В утверждении и в вопросе с вопросительным словом спрягаемый глагол всегда <b>второй</b>: <i>Ich <b>komme</b> aus Almaty. Woher <b>kommst</b> du? Heute <b>wohne</b> ich in Berlin.</i> Союзы und, aber, oder, denn места не занимают: <i>Ich lerne Deutsch, <b>aber</b> ich <b>spreche</b> wenig.</i> В придаточных (с dass, weil) порядок другой — это будет на уровне A2.</p>" +
        "<div class='why'><b>Почему «Heute wohne ich», а не «Heute ich wohne»?</b> Второе место занимает глагол, а не подлежащее. Если первым стоит другое слово (heute — сегодня), подлежащее уходит за глагол.</div>" +
        "<h3>Вопрос «да/нет» — глагол первым</h3><p><i>Du wohnst in Wien.</i> → <i><b>Wohnst</b> du in Wien?</i> Ответ: <i>Ja. / Nein, ich wohne in Graz.</i></p>" +
        "<p class='brk'>Перед профессией и национальностью артикль не нужен: Ich bin Student. Woher? — aus + страна или город: aus Kasachstan, aus Wien.</p>",
      tasks: [
        ["c", "Ich ___ aus Kasachstan.", "komme|kommst|kommt", 0, "С <b>ich</b> — окончание <b>-e</b>."],
        ["c", "Woher ___ du?", "kommst|komme|kommen", 0, "С <b>du</b> — <b>-st</b>: kommst."],
        ["c", "Er ___ in Berlin.", "wohnt|wohnst|wohne", 0, "<b>er</b> → окончание <b>-t</b>."],
        ["c", "Wir ___ Studenten.", "sind|seid|ist", 0, "<b>wir</b> → <b>sind</b>."],
        ["c", "___ du Student?", "Bist|Ist|Sind", 0, "Вопрос «да/нет»: глагол первым; du → <b>bist</b>."],
        ["c", "Ihr ___ aus Wien?", "seid|sind|seit", 0, "<b>ihr</b> → <b>seid</b>. (seit — другое слово, «с тех пор как».)"],
        ["c", "Какой порядок слов верный?", "Heute wohne ich in Graz.|Heute ich wohne in Graz.|Heute in Graz ich wohne.", 0, "Глагол — второй, подлежащее — после него."],
        ["t", "Я живу в Алматы.", "Ich wohne in Almaty.", "ich + wohne + in."],
        ["t", "Откуда вы? (вежливо)", "Woher kommen Sie?", "Woher + глагол + Sie."],
        ["b", "Sie kommt aus Österreich.", "Она из Австрии.", "sie (она) + kommt + aus."]
      ] },
    d: { t: "Откуда ты?",
      l: [["A", "Woher kommst du, Aigerim?", "Откуда ты, Айгерим?"], ["B", "Ich komme aus Kasachstan, aus Almaty. Und du?", "Я из Казахстана, из Алматы. А ты?"], ["A", "Ich komme aus Österreich, aus Wien.", "Я из Австрии, из Вены."],
        ["B", "Wohnst du jetzt in Berlin?", "Ты сейчас живёшь в Берлине?"], ["A", "Ja, ich wohne in Berlin. Ich bin Student.", "Да, я живу в Берлине. Я студент."], ["B", "Ich bin auch Studentin!", "Я тоже студентка!"]],
      q: [["Откуда Йонас?", "Из Вены|Из Берлина|Из Алматы", 0, "Ich komme aus Österreich, aus Wien."], ["Где он живёт сейчас?", "В Берлине|В Вене|Не сказано", 0, "Ja, ich wohne in Berlin."], ["Кто Айгерим?", "Студентка|Преподавательница|Не сказано", 0, "Ich bin auch Studentin."]] },
    s: [["Ich komme aus Kasachstan.", "Я из Казахстана."], ["Wo wohnst du?", "Где ты живёшь?"], ["Wir sind Studenten.", "Мы студенты."]]
  });

  A.push({ id: 3, world: 1, en: "Zahlen", ru: "Числа, возраст и телефон", topic: "Числа",
    goal: "Считать до ста, назвать возраст и номер телефона, продиктовать имя по буквам.",
    w: [
      ["null", "nʊl", "", "ноль", "Null, eins, zwei…", "Ноль, один, два…"],
      ["eins", "aɪ̯ns", "", "один (при счёте)", "Eins, zwei, drei!", "Раз, два, три!"],
      ["zwei", "tsvaɪ̯", "", "два", "Ich habe zwei Brüder.", "У меня два брата."],
      ["drei", "dʁaɪ̯", "", "три", "Es ist drei Uhr.", "Сейчас три часа."],
      ["zehn", "tseːn", "", "десять", "Das kostet zehn Euro.", "Это стоит десять евро."],
      ["zwölf", "tsvœlf", "", "двенадцать", "Er ist zwölf Jahre alt.", "Ему двенадцать лет."],
      ["zwanzig", "ˈtsvantsɪç", "ˈtsvantsɪk", "двадцать", "Ich bin zwanzig Jahre alt.", "Мне двадцать лет."],
      ["einundzwanzig", "ˈaɪ̯nʊntˌtsvantsɪç", "ˈaɪ̯nʊntˌtsvantsɪk", "двадцать один", "Sie ist einundzwanzig.", "Ей двадцать один год."],
      ["hundert", "ˈhʊndɐt", "", "сто", "Das kostet hundert Euro.", "Это стоит сто евро."],
      ["die Telefonnummer", "diː teleˈfoːnˌnʊmɐ", "", "номер телефона", "Wie ist deine Telefonnummer?", "Какой у тебя номер телефона?"]
    ],
    p: { t: "Z, W и V", ipa: "/ts/ /v/ /f/",
      html: "<p><b>z</b> читается как <b>«ц»</b>: <i>zwei, zehn, zwölf</i>. " + say("zwei") + " " + say("zehn") + "</p>" +
        "<p><b>w</b> — как русское <b>«в»</b>: <i>Wien, wohnen</i>. А <b>v</b> — чаще как <b>«ф»</b>: <i>vier, Vater</i>. " + say("Wien") + " " + say("vier") + "</p>" +
        "<div class='why'><b>Почему важно:</b> <b>Zeit</b> (время) и <b>seit</b> (с тех пор), <b>Zoo</b> (зоопарк) и <b>so</b> (так), <b>Wein</b> (вино) и <b>Bein</b> (нога) различаются этими звуками. Буква s перед гласной звучит звонко, как «з».</div>",
      ukus: "это главное различие в числах: в Германии -ig в конце звучит как мягкое «ихь» (zwanzig — «цванцихь»), в Австрии и на юге — как «ик» («цванцик»). " + say("zwanzig", "uk") + " " + say("zwanzig", "us"),
      pairs: [["Zeit", "seit"], ["Zoo", "so"], ["Wein", "Bein"]], drill: ["zwei", "zehn", "zwölf", "zwanzig", "vier"] },
    g: { t: "Числа 0–100, возраст и телефон",
      html: "<table><tr><th>0–12</th><th>13–19</th><th>Десятки</th></tr>" +
        "<tr><td>0 null, 1 eins, 2 zwei, 3 drei</td><td>13 dreizehn, 14 vierzehn</td><td>20 zwanzig, 30 <b>dreißig</b></td></tr>" +
        "<tr><td>4 vier, 5 fünf, 6 sechs</td><td>15 fünfzehn, 16 <b>sechzehn</b></td><td>40 vierzig, 50 fünfzig</td></tr>" +
        "<tr><td>7 sieben, 8 acht, 9 neun</td><td>17 <b>siebzehn</b>, 18 achtzehn</td><td>60 <b>sechzig</b>, 70 <b>siebzig</b></td></tr>" +
        "<tr><td>10 zehn, 11 elf, 12 zwölf</td><td>19 neunzehn</td><td>80 achtzig, 90 neunzig, 100 hundert</td></tr></table>" +
        "<div class='why'><b>Как читать 21–99?</b> Сначала единицы, потом десятки, через <b>und</b> («и»), одним словом: 21 = <b>ein-und-zwanzig</b> («один-и-двадцать»), 47 = <b>sieben-und-vierzig</b>. Поэтому, услышав число, записывайте цифры справа налево: сначала 7, потом 4.</div>" +
        "<p>Выделены неправильные формы: в 16, 17, 60, 70 «теряется» часть слова (sechs → sech-, sieben → sieb-), а 30 пишется через ß.</p>" +
        "<h3>Возраст — через sein</h3><p><b>Ich bin zwanzig Jahre alt.</b> — Мне двадцать лет. Дословно: «Я двадцать лет старый». Можно короче: <i>Ich bin zwanzig.</i> Вопрос: <b>Wie alt bist du?</b> / <b>Wie alt sind Sie?</b></p>" +
        "<h3>Телефон</h3><p><b>Wie ist deine Telefonnummer?</b> Номер диктуют по одной цифре или парами: <i>null – eins – sieben…</i>. По телефону вместо zwei часто говорят <b>zwo</b>, чтобы не спутать с drei.</p>" +
        "<p class='brk'>При счёте «один» — eins, а перед существительным — ein / eine: ein Bruder, eine Schwester.</p>",
      tasks: [
        ["c", "21 —", "einundzwanzig|zwanzigeins|zweiundzwanzig", 0, "Сначала единицы, потом десятки: <b>ein-und-zwanzig</b>."],
        ["c", "30 —", "dreißig|dreizig|dreizehn", 0, "30 — неправильная форма: <b>dreißig</b> с ß. dreizehn — это 13."],
        ["c", "13 —", "dreizehn|dreißig|zehndrei", 0, "13–19: единицы + zehn: <b>drei-zehn</b>."],
        ["c", "Ich ___ neunzehn Jahre alt.", "bin|habe|heiße", 0, "Возраст в немецком — через <b>sein</b>: ich bin … Jahre alt."],
        ["c", "Wie alt ___ du?", "bist|hast|ist", 0, "du → <b>bist</b>."],
        ["c", "17 —", "siebzehn|siebenzehn|siebzig", 0, "В 17 sieben сокращается: <b>sieb-zehn</b>. siebzig — 70."],
        ["c", "Вы слышите «sechsundvierzig». Это…", "46|64|406", 0, "Единицы первыми: sechs (6) und vierzig (40) = <b>46</b>."],
        ["t", "Мне двадцать лет.", "Ich bin zwanzig Jahre alt.|Ich bin zwanzig.|Ich bin 20 Jahre alt.|Ich bin 20.", "ich bin + число + Jahre alt."],
        ["t", "Какой у тебя номер телефона?", "Wie ist deine Telefonnummer?|Wie ist deine Nummer?", "Wie ist deine Telefonnummer?"],
        ["b", "Sie ist zweiundzwanzig Jahre alt.", "Ей двадцать два года.", "sein + число + Jahre alt."]
      ] },
    d: { t: "Запись на языковой курс",
      l: [["A", "Guten Tag! Wie ist Ihr Name, bitte?", "Добрый день! Как ваше имя, пожалуйста?"], ["B", "Ich heiße Aigerim Sadykova.", "Меня зовут Айгерим Садыкова."], ["A", "Wie schreibt man Sadykova?", "Как пишется «Садыкова»?"],
        ["B", "S, A, D, Y, K, O, V, A.", "Эс, А, Дэ, Ипсилон, Ка, О, Фау, А."], ["A", "Danke. Wie alt sind Sie?", "Спасибо. Сколько вам лет?"], ["B", "Ich bin neunzehn Jahre alt.", "Мне девятнадцать лет."], ["A", "Und Ihre Telefonnummer?", "А ваш номер телефона?"], ["B", "Null, eins, sieben, sechs, drei, vier, fünf.", "Ноль, один, семь, шесть, три, четыре, пять."], ["A", "Danke schön!", "Большое спасибо!"]],
      q: [["Сколько лет Айгерим?", "19|90|9", 0, "Ich bin neunzehn Jahre alt."], ["Где происходит разговор?", "На записи в языковой курс|В кафе за столиком|На вокзале у кассы", 0, "Спрашивают имя, возраст и телефон — это анкета."], ["Что она диктует в конце?", "Номер телефона|Адрес|Дату рождения", 0, "Und Ihre Telefonnummer?"]] },
    s: [["Ich bin zwanzig Jahre alt.", "Мне двадцать лет.", "Ich bin 20 Jahre alt."], ["Wie alt bist du?", "Сколько тебе лет?"], ["Meine Telefonnummer ist null, eins, zwei.", "Мой номер телефона: ноль, один, два.", "Meine Nummer ist null, eins, zwei."]]
  });

  A.push({ id: 4, world: 1, en: "Der, die, das", ru: "Артикли, множественное число, nicht и kein", topic: "Вещи вокруг",
    goal: "Назвать вещь с правильным артиклем, сказать «два, три…» во множественном числе и ответить «нет, это не…».",
    w: [
      ["der Tisch", "deːɐ̯ tɪʃ", "", "стол", "Der Tisch ist neu.", "Стол новый."],
      ["der Stuhl", "deːɐ̯ ʃtuːl", "", "стул", "Das ist ein Stuhl.", "Это стул."],
      ["der Schlüssel", "deːɐ̯ ˈʃlʏsl̩", "", "ключ", "Wo ist der Schlüssel?", "Где ключ?"],
      ["der Kuli", "deːɐ̯ ˈkuːli", "", "ручка (шариковая)", "Hast du einen Kuli?", "У тебя есть ручка?"],
      ["die Lampe", "diː ˈlampə", "", "лампа", "Die Lampe ist kaputt.", "Лампа сломана."],
      ["die Tasche", "diː ˈtaʃə", "", "сумка", "Das ist meine Tasche.", "Это моя сумка."],
      ["die Uhr", "diː uːɐ̯", "", "часы", "Die Uhr ist alt.", "Часы старые."],
      ["das Buch", "das buːx", "", "книга", "Das Buch ist gut.", "Книга хорошая."],
      ["das Heft", "das hɛft", "", "тетрадь", "Ich brauche ein Heft.", "Мне нужна тетрадь."],
      ["das Handy", "das ˈhɛndi", "", "мобильный телефон", "Das Handy ist neu.", "Телефон новый."]
    ],
    p: { t: "Умлауты ü и ö", ipa: "/yː/ /ʏ/ /øː/",
      html: "<p><b>ü</b>: скажите «и», не двигая языком, вытяните губы трубочкой, как для «у». Получится <b>/yː/</b>: <i>Tür, für, Schlüssel</i>. " + say("Tür") + " " + say("Schlüssel") + "</p>" +
        "<p><b>ö</b>: скажите «э» и округлите губы, как для «о»: <b>/øː/</b> — <i>schön, Österreich</i>. " + say("schön") + "</p>" +
        "<div class='why'><b>Почему важно:</b> умлаут меняет слово. <b>Tür</b> (дверь) — <b>Tier</b> (животное), <b>schön</b> (красивый) — <b>schon</b> (уже), <b>Mütter</b> (матери) — <b>Mutter</b> (мать). Множественное число часто образуется именно умлаутом: Buch — Bücher.</div>",
      ukus: "умлауты одинаковые. Различаются слова: в Германии das Handy, в Швейцарии das Natel; в Германии die Tüte (пакет), в Австрии das Sackerl.",
      pairs: [["Tür", "Tier"], ["schön", "schon"], ["Mütter", "Mutter"]], drill: ["Schlüssel", "Tür", "schön", "Bücher", "Österreich"] },
    g: { t: "der, die, das; ein, eine; множественное; nicht и kein",
      html: "<p>У каждого немецкого существительного свой род: мужской (<b>der</b>), женский (<b>die</b>) или средний (<b>das</b>). Род часто не совпадает с русским: <i>die Uhr</i> (часы), <i>das Buch</i> (книга), <i>der Tisch</i> (стол).</p>" +
        "<div class='why'><b>Как запомнить род?</b> Учите слово только вместе с артиклем: не «Tisch», а «der Tisch». Есть подсказки: слова на <b>-e</b> чаще die (die Lampe, die Tasche), на <b>-ung, -heit, -keit</b> — всегда die, на <b>-chen</b> — всегда das (das Mädchen — девочка).</div>" +
        "<table><tr><th></th><th>der</th><th>die</th><th>das</th><th>множественное</th></tr>" +
        "<tr><td>«этот самый»</td><td>der Tisch</td><td>die Lampe</td><td>das Buch</td><td><b>die</b> Tische, Lampen, Bücher</td></tr>" +
        "<tr><td>«какой-то, один»</td><td>ein Tisch</td><td>eine Lampe</td><td>ein Buch</td><td>— Tische (без артикля)</td></tr>" +
        "<tr><td>«ни одного, не»</td><td>kein Tisch</td><td>keine Lampe</td><td>kein Buch</td><td>keine Tische</td></tr></table>" +
        "<div class='why'><b>Множественное число</b> во всех родах — с артиклем <b>die</b>. Но окончание у каждого слова своё: Tisch → Tisch<b>e</b>, Lampe → Lampe<b>n</b>, Buch → B<b>ü</b>ch<b>er</b>, Handy → Handy<b>s</b>. Его тоже учат вместе со словом.</div>" +
        "<h3>nicht или kein?</h3><p><b>kein</b> отрицает существительное, перед которым стояло бы ein или ничего: <i>Das ist ein Handy. → Das ist <b>kein</b> Handy.</i> <b>nicht</b> отрицает всё остальное — глагол, прилагательное, слово с der/die/das: <i>Das Buch ist <b>nicht</b> neu. Ich wohne <b>nicht</b> hier.</i></p>" +
        "<p class='brk'>Существительные в немецком всегда с большой буквы: der Tisch, das Buch. В ответах курса это не проверяется, но в письме важно.</p>",
      tasks: [
        ["c", "___ Lampe", "die|der|das", 0, "Слова на <b>-e</b> чаще женского рода: <b>die</b> Lampe."],
        ["c", "___ Buch", "das|der|die", 0, "Buch — средний род: <b>das</b> Buch. Это нужно запомнить."],
        ["c", "Das ist ___ Tisch. (впервые, «какой-то»)", "ein|eine|einen", 0, "der Tisch → <b>ein</b> Tisch."],
        ["c", "Das ist ___ Tasche.", "eine|ein|einer", 0, "die Tasche → <b>eine</b> Tasche."],
        ["c", "das Buch → zwei ___", "Bücher|Buchs|Buche", 0, "Множественное от Buch — <b>Bücher</b>: с умлаутом и -er."],
        ["c", "Das ist ___ Handy, das ist ein Buch.", "kein|nicht|keine", 0, "Отрицаем существительное с ein → <b>kein</b>. das Handy → kein Handy."],
        ["c", "Das Buch ist ___ neu.", "nicht|kein|keine", 0, "Отрицаем прилагательное neu → <b>nicht</b>."],
        ["t", "Это не стол.", "Das ist kein Tisch.", "ein Tisch → kein Tisch."],
        ["t", "Где ключ?", "Wo ist der Schlüssel?|Wo ist mein Schlüssel?", "Wo ist + der Schlüssel?"],
        ["b", "Die Uhr ist nicht neu.", "Часы не новые.", "nicht — перед прилагательным."]
      ] },
    d: { t: "Что это?",
      l: [["A", "Was ist das?", "Что это?"], ["B", "Das ist ein Kuli.", "Это ручка."], ["A", "Und das? Ist das ein Handy?", "А это? Это телефон?"],
        ["B", "Nein, das ist kein Handy. Das ist eine Uhr.", "Нет, это не телефон. Это часы."], ["A", "Ach so! Wo ist meine Tasche?", "А, понятно! Где моя сумка?"], ["B", "Die Tasche ist dort. Und das Buch ist auch dort.", "Сумка там. И книга тоже там."]],
      q: [["Что за второй предмет?", "Часы|Телефон|Ручка", 0, "Das ist kein Handy. Das ist eine Uhr."], ["Где сумка?", "Там|На столе|Дома", 0, "Die Tasche ist dort."], ["Что за первый предмет?", "Ручка|Книга|Часы", 0, "Das ist ein Kuli."]] },
    s: [["Das ist ein Tisch.", "Это стол."], ["Das ist kein Handy.", "Это не телефон."], ["Die Lampe ist nicht neu.", "Лампа не новая."]]
  });

  A.push({ id: 5, world: 1, en: "Wie spät ist es?", ru: "Время, дни недели и встречи", topic: "Время и расписание",
    goal: "Спросить и назвать время официально и разговорно, договориться о встрече на день и час.",
    w: [
      ["spät", "ʃpɛːt", "", "поздно; поздний", "Wie spät ist es?", "Который час?"],
      ["halb", "halp", "", "половина", "Es ist halb drei.", "Половина третьего (2:30)."],
      ["das Viertel", "das ˈfɪʁtl̩", "", "четверть", "Es ist Viertel nach zehn.", "Четверть одиннадцатого (10:15)."],
      ["nach", "naːx", "", "после (о времени)", "Es ist fünf nach acht.", "Пять минут девятого (8:05)."],
      ["vor", "foːɐ̯", "", "до, без (о времени)", "Es ist zehn vor neun.", "Без десяти девять (8:50)."],
      ["um", "ʊm", "", "в (о времени)", "Der Kurs beginnt um neun Uhr.", "Курс начинается в девять."],
      ["heute", "ˈhɔɪ̯tə", "", "сегодня", "Heute habe ich Zeit.", "Сегодня у меня есть время."],
      ["morgen", "ˈmɔʁɡn̩", "", "завтра", "Bis morgen!", "До завтра!"],
      ["der Termin", "deːɐ̯ tɛʁˈmiːn", "", "встреча, запись (на приём)", "Ich habe um vier einen Termin.", "У меня в четыре встреча."],
      ["der Montag", "deːɐ̯ ˈmoːntaːk", "", "понедельник", "Am Montag habe ich Zeit.", "В понедельник у меня есть время."]
    ],
    p: { t: "Долгие и короткие гласные", ipa: "ː",
      html: "<p>В немецком гласная бывает <b>долгой</b> или <b>короткой</b>, и это различает слова. Долгая — когда после неё одна согласная, буква <b>h</b>, сдвоенная гласная или <b>ie</b>: <i>Staat, Uhr, wohnen, spät</i>. Короткая — перед двумя согласными: <i>Stadt, Mitte, offen, halb</i>.</p>" +
        "<p>" + say("Staat") + " " + say("Stadt") + " " + say("Miete") + " " + say("Mitte") + "</p>" +
        "<div class='why'><b>Почему важно:</b> <b>Staat</b> (государство) и <b>Stadt</b> (город), <b>Miete</b> (квартплата) и <b>Mitte</b> (середина), <b>Ofen</b> (печь) и <b>offen</b> (открытый) отличаются только длиной гласной. Буква h после гласной не читается — она только «растягивает» звук: Uhr — «у-ур».</div>",
      ukus: "длина гласных одинаковая. А время называют по-разному: в Австрии и на востоке Германии 10:15 — «Viertel elf» (четверть одиннадцатого), а на западе и севере — «Viertel nach zehn». Halb работает везде одинаково.",
      pairs: [["Staat", "Stadt"], ["Miete", "Mitte"], ["Ofen", "offen"]], drill: ["Staat", "Stadt", "heute", "Viertel", "Termin"] },
    g: { t: "Который час: официально и разговорно; um и am",
      html: "<p>Вопрос: <b>Wie spät ist es?</b> или <b>Wie viel Uhr ist es?</b> — Который час?</p>" +
        "<table><tr><th>Время</th><th>Официально (вокзал, радио)</th><th>Разговорно</th></tr>" +
        "<tr><td>8:05</td><td>acht Uhr fünf</td><td>fünf nach acht</td></tr>" +
        "<tr><td>10:15</td><td>zehn Uhr fünfzehn</td><td>Viertel nach zehn</td></tr>" +
        "<tr><td>14:30</td><td>vierzehn Uhr dreißig</td><td><b>halb drei</b></td></tr>" +
        "<tr><td>8:45</td><td>acht Uhr fünfundvierzig</td><td>Viertel vor neun</td></tr>" +
        "<tr><td>18:50</td><td>achtzehn Uhr fünfzig</td><td>zehn vor sieben</td></tr></table>" +
        "<div class='why'><b>Почему «halb drei» — это 2:30, а не 3:30?</b> Немцы считают, как и русские: «половина <b>третьего</b>» — половина пути <b>к трём</b>. Поэтому halb всегда «смотрит» на следующий час: halb acht = 7:30.</div>" +
        "<div class='why'><b>um или am?</b> <b>um</b> — с часами: <i>um neun Uhr, um halb sieben</i>. <b>am</b> — с днями и частями дня: <i>am Montag, am Abend</i>. Исключение: <i>in der Nacht</i> (ночью).</div>" +
        "<p class='brk'><b>morgen</b> с маленькой буквы — «завтра», <b>der Morgen</b> с большой — «утро». Завтра утром — morgen früh. Дни недели: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag (в Австрии и на севере также Sonnabend), Sonntag — все мужского рода.</p>",
      tasks: [
        ["c", "14:30 (разговорно) — Es ist ___ drei.", "halb|Viertel|nach", 0, "2:30 — половина третьего: <b>halb drei</b>."],
        ["c", "9:15 — Es ist Viertel ___ neun.", "nach|vor|halb", 0, "Четверть <b>после</b> девяти: Viertel <b>nach</b> neun."],
        ["c", "8:45 — Es ist Viertel ___ neun.", "vor|nach|halb", 0, "Без четверти девять: Viertel <b>vor</b> neun."],
        ["c", "Der Kurs beginnt ___ zehn Uhr.", "um|am|im", 0, "С часами — <b>um</b>."],
        ["c", "Der Termin ist ___ Montag.", "am|um|im", 0, "С днями недели — <b>am</b>."],
        ["c", "Официально 18:20 —", "achtzehn Uhr zwanzig|zwanzig nach achtzehn Uhr|halb achtzehn", 0, "Официально: часы + Uhr + минуты: <b>achtzehn Uhr zwanzig</b>."],
        ["c", "«Завтра» —", "morgen|der Morgen|heute", 0, "<b>morgen</b> — завтра; der Morgen — утро; heute — сегодня."],
        ["t", "Который час?", "Wie spät ist es?|Wie viel Uhr ist es?", "Wie spät ist es? или Wie viel Uhr ist es?"],
        ["t", "Встреча в понедельник.", "Der Termin ist am Montag.", "am + день недели."],
        ["b", "Es ist halb acht.", "Сейчас половина восьмого (7:30).", "halb смотрит на следующий час."]
      ] },
    d: { t: "Договариваемся о встрече",
      l: [["A", "Hast du heute Zeit?", "У тебя сегодня есть время?"], ["B", "Heute nicht. Ich habe um vier einen Termin.", "Сегодня нет. У меня в четыре встреча."], ["A", "Und morgen?", "А завтра?"],
        ["B", "Morgen ist Montag. Am Montag habe ich Zeit.", "Завтра понедельник. В понедельник у меня есть время."], ["A", "Super! Um halb sieben?", "Отлично! В половине седьмого?"], ["B", "Um halb sieben, gut. Bis morgen!", "В половине седьмого, хорошо. До завтра!"]],
      q: [["Почему сегодня не получится?", "У неё встреча в четыре|Она заболела и лежит дома|Она уезжает к родителям", 0, "Ich habe um vier einen Termin."], ["Когда они встретятся?", "Завтра в 18:30|Сегодня в 16:00|Завтра в 7:30", 0, "Morgen, um halb sieben — половина седьмого, вечером."], ["Какой день завтра?", "Понедельник|Вторник|Воскресенье", 0, "Morgen ist Montag."]] },
    s: [["Es ist halb drei.", "Сейчас половина третьего (2:30)."], ["Der Kurs beginnt um neun Uhr.", "Курс начинается в девять часов.", "Der Kurs beginnt um neun."], ["Am Montag habe ich Zeit.", "В понедельник у меня есть время.", "Ich habe am Montag Zeit."]]
  });

  A.push({ id: 6, world: 1, en: "Monate und Musik", ru: "Месяцы, времена года и даты", topic: "Календарь и праздники",
    goal: "Назвать месяц и дату, сказать, когда у вас день рождения, и договориться о концерте.",
    w: [
      ["der Januar", "deːɐ̯ ˈjanuaːɐ̯", "deːɐ̯ ˈjɛnɐ", "январь (в Австрии — der Jänner)", "Im Januar ist es kalt.", "В январе холодно."],
      ["der Mai", "deːɐ̯ maɪ̯", "", "май", "Mein Geburtstag ist im Mai.", "Мой день рождения в мае."],
      ["der Sommer", "deːɐ̯ ˈzɔmɐ", "", "лето", "Im Sommer fahre ich ans Meer.", "Летом я еду на море."],
      ["der Winter", "deːɐ̯ ˈvɪntɐ", "", "зима", "Der Winter in Astana ist lang.", "Зима в Астане долгая."],
      ["das Jahr", "das jaːɐ̯", "", "год", "Das Jahr hat zwölf Monate.", "В году двенадцать месяцев."],
      ["der Geburtstag", "deːɐ̯ ɡəˈbuːɐ̯tstaːk", "", "день рождения", "Wann hast du Geburtstag?", "Когда у тебя день рождения?"],
      ["das Konzert", "das kɔnˈtsɛʁt", "", "концерт", "Das Konzert ist am Samstag.", "Концерт в субботу."],
      ["die Musik", "diː muˈziːk", "", "музыка", "Ich höre gern Musik.", "Я люблю слушать музыку."],
      ["wann", "van", "", "когда", "Wann beginnt das Konzert?", "Когда начинается концерт?"],
      ["der erste", "deːɐ̯ ˈeːɐ̯stə", "", "первый", "Heute ist der erste Mai.", "Сегодня первое мая."]
    ],
    p: { t: "R в конце слова: -er и -r", ipa: "/ɐ/",
      html: "<p>В начале слова и после согласной немецкое r — горловое <b>/ʁ/</b>: <i>rot, Brot</i>. " + say("rot") + "</p>" +
        "<p>А в конце слова и в окончании <b>-er</b> r почти не слышно: оно превращается в короткое <b>/ɐ/</b>, похожее на «а». <i>Sommer</i> — «зома», <i>Winter</i> — «винта», <i>Lehrer</i> — «лера». " + say("Sommer") + " " + say("Winter") + "</p>" +
        "<p>После долгой гласной — тоже «а»: <i>Jahr</i> — «яа», <i>hier</i> — «хиа». " + say("Jahr") + " " + say("hier") + "</p>" +
        "<div class='why'><b>Почему важно:</b> если чётко раскатывать «р» в конце, звучит неестественно, а на слух вы не узнаете знакомые слова. <b>Lehrer</b> (учитель) и <b>Lehrerin</b> (учительница) — во втором слове r снова слышно, потому что за ним гласная.</div>",
      ukus: "в Австрии и Баварии r часто раскатистое, как русское «р», и в конце слова слышно лучше. Месяцы: в Австрии <b>Jänner</b> вместо Januar, иногда <b>Feber</b> вместо Februar.",
      pairs: [["Lehrer", "Lehrerin"], ["Tür", "Türen"], ["Jahr", "Jahre"]], drill: ["Sommer", "Winter", "Jahr", "Konzert", "Geburtstag"] },
    g: { t: "im Mai, am ersten Mai: месяцы и даты",
      html: "<p>Все месяцы и времена года — мужского рода: <i>der Januar, der Mai, der Sommer</i>. Отвечая на «когда?», говорят <b>im</b> (= in dem):</p>" +
        "<p><b>im</b> + месяц или время года: <i>im Mai, im Winter</i>. <b>am</b> + день недели или дата: <i>am Montag, am ersten Mai</i>. <b>um</b> + час (уровень 5).</p>" +
        "<h3>Порядковые числа</h3><table><tr><th>Число</th><th>Какое число?</th><th>Когда? (am …)</th></tr>" +
        "<tr><td>1–19: +t</td><td>der zwei<b>te</b>, der fünf<b>te</b></td><td>am zwei<b>ten</b>, am fünf<b>ten</b></td></tr>" +
        "<tr><td>от 20: +st</td><td>der zwanzig<b>ste</b></td><td>am zwanzig<b>sten</b></td></tr>" +
        "<tr><td>Исключения</td><td>der <b>erste</b>, der <b>dritte</b>, der <b>siebte</b></td><td>am ersten, am dritten, am siebten</td></tr></table>" +
        "<div class='why'><b>Почему окончание меняется?</b> «Какое сегодня число?» — <i>Heute ist der dritt<b>e</b> Mai</i>. «Когда?» — после am окончание <b>-en</b>: <i>am dritt<b>en</b> Mai</i>. На письме — точка после цифры: <i>am 3. Mai</i>, <i>der 1. Januar</i>.</div>" +
        "<p class='brk'>«Когда у тебя день рождения?» — <b>Wann hast du Geburtstag?</b> Ответ: <i>Am zwölften April.</i> Поздравление: <b>Alles Gute zum Geburtstag!</b></p>",
      tasks: [
        ["c", "Mein Geburtstag ist ___ Juni.", "im|am|um", 0, "Месяц → <b>im</b>."],
        ["c", "Das Konzert ist ___ Samstag.", "am|im|um", 0, "День недели → <b>am</b>."],
        ["c", "___ Winter ist es kalt.", "Im|Am|Um", 0, "Время года → <b>im</b>."],
        ["c", "Heute ist der ___ Mai. (1.)", "erste|einte|einste", 0, "Исключение: 1 → <b>erste</b>."],
        ["c", "Am ___ März. (3.)", "dritten|dreiten|drittem", 0, "3 → dritte; после am → <b>dritten</b>."],
        ["c", "Am ___ Oktober. (20.)", "zwanzigsten|zwanzigten|zwanzigen", 0, "От 20 → +st: <b>zwanzigsten</b>."],
        ["c", "Какого рода месяцы?", "мужского|женского|среднего", 0, "Все месяцы — <b>der</b>."],
        ["t", "Когда у тебя день рождения?", "Wann hast du Geburtstag?|Wann ist dein Geburtstag?", "Wann hast du Geburtstag?"],
        ["t", "Концерт пятого мая.", "Das Konzert ist am fünften Mai.|Das Konzert ist am 5. Mai.", "am + fünf<b>ten</b> + Mai."],
        ["b", "Im Sommer höre ich gern Musik im Park.", "Летом я люблю слушать музыку в парке.", "im Sommer; gern — «с удовольствием»."]
      ] },
    d: { t: "Пойдём на концерт?",
      l: [["A", "Wann hast du Geburtstag?", "Когда у тебя день рождения?"], ["B", "Am zwölften Mai. Und du?", "Двенадцатого мая. А у тебя?"], ["A", "Im Januar, am dritten.", "В январе, третьего."],
        ["B", "Am zwölften Mai gibt es ein Konzert im Park. Kommst du mit?", "Двенадцатого мая в парке концерт. Пойдёшь со мной?"], ["A", "Super! Was für Musik?", "Супер! Какая музыка?"], ["B", "Jazz. Das ist mein Geburtstagsgeschenk!", "Джаз. Это мой подарок на день рождения!"]],
      q: [["Когда день рождения у B?", "12 мая|3 января|20 мая", 0, "Am zwölften Mai."], ["Когда день рождения у A?", "3 января|12 января|3 мая", 0, "Im Januar, am dritten."], ["Какая музыка на концерте?", "Джаз|Рок|Классика", 0, "Jazz."]] },
    s: [["Mein Geburtstag ist im Mai.", "Мой день рождения в мае."], ["Heute ist der erste Juni.", "Сегодня первое июня.", "Heute ist der 1. Juni."], ["Wann beginnt das Konzert?", "Когда начинается концерт?"]]
  });

  A.push({ id: 7, world: 2, en: "Meine Familie", ru: "Семья: mein, dein, sein, ihr", topic: "Семья",
    goal: "Рассказать о своей семье и спросить о семье собеседника.",
    w: [
      ["die Familie", "diː faˈmiːli̯ə", "", "семья", "Meine Familie ist groß.", "Моя семья большая."],
      ["die Mutter", "diː ˈmʊtɐ", "", "мать, мама", "Meine Mutter ist Ärztin.", "Моя мама врач."],
      ["der Vater", "deːɐ̯ ˈfaːtɐ", "", "отец, папа", "Mein Vater arbeitet viel.", "Мой папа много работает."],
      ["die Eltern", "diː ˈɛltɐn", "", "родители (только мн. ч.)", "Meine Eltern wohnen in Almaty.", "Мои родители живут в Алматы."],
      ["der Bruder", "deːɐ̯ ˈbʁuːdɐ", "", "брат (мн. ч. die Brüder)", "Das ist mein Bruder.", "Это мой брат."],
      ["die Schwester", "diː ˈʃvɛstɐ", "", "сестра", "Meine Schwester ist zehn.", "Моей сестре десять."],
      ["die Geschwister", "diː ɡəˈʃvɪstɐ", "", "братья и сёстры (мн. ч.)", "Hast du Geschwister?", "У тебя есть братья или сёстры?"],
      ["der Sohn", "deːɐ̯ zoːn", "", "сын (мн. ч. die Söhne)", "Ihr Sohn heißt Tim.", "Её сына зовут Тим."],
      ["die Tochter", "diː ˈtɔxtɐ", "", "дочь (мн. ч. die Töchter)", "Seine Tochter studiert.", "Его дочь учится в университете."],
      ["verheiratet", "fɛɐ̯ˈhaɪ̯ʁaːtət", "", "женат, замужем", "Mein Bruder ist verheiratet.", "Мой брат женат."]
    ],
    p: { t: "Умлаут во множественном: Bruder → Brüder", ipa: "/ʊ/ → /ʏ/",
      html: "<p>Многие слова образуют множественное число с <b>умлаутом</b>: гласная меняется, и это слышно.</p>" +
        "<p><b>u → ü</b>: <i>Bruder → Brüder, Mutter → Mütter</i>. Для <b>ü</b> скажите «и» и вытяните губы, как для «у». " + say("Bruder") + " " + say("Brüder") + "</p>" +
        "<p><b>o → ö</b>: <i>Tochter → Töchter, Sohn → Söhne</i>. Для <b>ö</b> скажите «э» с губами, как для «о». " + say("Tochter") + " " + say("Töchter") + "</p>" +
        "<div class='why'><b>Почему важно:</b> иногда умлаут — единственный признак множественного: <b>die Mutter</b> (мама) — <b>die Mütter</b> (мамы), <b>der Bruder</b> — <b>die Brüder</b>. Не произнесёте — вас поймут как «один».</div>",
      ukus: "умлауты звучат одинаково. В Австрии и на юге Германии о родителях и детях говорят и по-домашнему: <b>Mama, Papa</b> — везде; бабушка — <b>Oma</b>, дедушка — <b>Opa</b>.",
      pairs: [["Bruder", "Brüder"], ["Mutter", "Mütter"], ["Tochter", "Töchter"]], drill: ["Brüder", "Töchter", "Söhne", "Geschwister", "Familie"] },
    g: { t: "mein, dein, sein, ihr: притяжательные слова",
      html: "<table><tr><th>Чей?</th><th>der / das (м., ср.)</th><th>die (ж.) и мн. ч.</th></tr>" +
        "<tr><td>ich → мой</td><td>mein Bruder</td><td>mein<b>e</b> Schwester, mein<b>e</b> Eltern</td></tr>" +
        "<tr><td>du → твой</td><td>dein Vater</td><td>dein<b>e</b> Mutter</td></tr>" +
        "<tr><td>er → его</td><td>sein Sohn</td><td>sein<b>e</b> Tochter</td></tr>" +
        "<tr><td>sie → её</td><td>ihr Sohn</td><td>ihr<b>e</b> Tochter</td></tr>" +
        "<tr><td>wir → наш</td><td>unser Vater</td><td>unser<b>e</b> Familie</td></tr>" +
        "<tr><td>Sie → ваш (вежливо)</td><td><b>I</b>hr Bruder</td><td><b>I</b>hr<b>e</b> Eltern</td></tr></table>" +
        "<div class='why'><b>Почему -e?</b> Притяжательные слова изменяются, как артикль <b>ein</b>: <i>ein Bruder → mein Bruder</i>, <i>eine Schwester → meine Schwester</i>. Во множественном тоже <b>-e</b>: <i>meine Eltern</i>.</div>" +
        "<div class='why'><b>sein или ihr?</b> Смотрите на хозяина: у него — <b>sein</b>, у неё — <b>ihr</b>. <i>Tim und seine Schwester</i>, <i>Anna und ihr Bruder</i>. Вежливое «ваш» — <b>Ihr</b> с большой буквы.</div>" +
        "<p class='brk'>Один человек — <b>Das ist</b> mein Bruder. Несколько — <b>Das sind</b> meine Eltern.</p>",
      tasks: [
        ["c", "Das ist ___ Schwester.", "meine|mein|meinen", 0, "Schwester — die → <b>meine</b>."],
        ["c", "Das ist ___ Vater.", "mein|meine|meiner", 0, "Vater — der → <b>mein</b>."],
        ["c", "Das sind ___ Eltern.", "meine|mein|meinen", 0, "Множественное → <b>meine</b>."],
        ["c", "Anna und ___ Bruder.", "ihr|sein|dein", 0, "Хозяйка — она → <b>ihr</b>."],
        ["c", "Tim und ___ Tochter.", "seine|ihre|sein", 0, "Хозяин — он, Tochter — die → <b>seine</b>."],
        ["c", "Herr Weber, wie heißt ___ Sohn?", "Ihr|dein|sein", 0, "Вежливо «ваш» → <b>Ihr</b>."],
        ["c", "die Mutter → zwei ___", "Mütter|Muttern|Mutters", 0, "Множественное с умлаутом: <b>Mütter</b>."],
        ["t", "Это моя семья.", "Das ist meine Familie.", "Familie — die → meine."],
        ["t", "У тебя есть братья или сёстры?", "Hast du Geschwister?", "Geschwister — одно слово для братьев и сестёр."],
        ["b", "Meine Eltern wohnen in Almaty, mein Bruder wohnt in Wien.", "Мои родители живут в Алматы, мой брат — в Вене.", "meine (мн.), mein (der Bruder)."]
      ] },
    d: { t: "Фото семьи",
      l: [["A", "Ist das deine Familie?", "Это твоя семья?"], ["B", "Ja. Das sind meine Eltern, und das ist mein Bruder Arman.", "Да. Это мои родители, а это мой брат Арман."], ["A", "Ist dein Bruder verheiratet?", "Твой брат женат?"],
        ["B", "Ja, und das ist seine Tochter. Sie ist drei.", "Да, а это его дочь. Ей три года."], ["A", "Und wer ist das?", "А это кто?"], ["B", "Meine Schwester Dana. Sie studiert in Wien.", "Моя сестра Дана. Она учится в Вене."]],
      q: [["Как зовут брата?", "Арман|Дана|Тим", 0, "mein Bruder Arman."], ["Сколько лет его дочери?", "3 года|13 лет|10 лет", 0, "Sie ist drei."], ["Где учится сестра?", "В Вене|В Берлине|В Алматы", 0, "Sie studiert in Wien."]] },
    s: [["Das ist mein Bruder.", "Это мой брат."], ["Meine Eltern wohnen in Astana.", "Мои родители живут в Астане."], ["Hast du Geschwister?", "У тебя есть братья или сёстры?"]]
  });

  A.push({ id: 8, world: 2, en: "Im Supermarkt", ru: "Покупки: möchte и винительный падеж", topic: "Покупки",
    goal: "Купить продукты: сказать, что вам нужно, спросить цену и ответить продавцу.",
    w: [
      ["der Supermarkt", "deːɐ̯ ˈzuːpɐmaʁkt", "", "супермаркет", "Der Supermarkt ist neben dem Bahnhof.", "Супермаркет рядом с вокзалом."],
      ["das Brot", "das bʁoːt", "", "хлеб", "Ich kaufe ein Brot.", "Я покупаю хлеб."],
      ["die Milch", "diː mɪlç", "", "молоко", "Die Milch kostet einen Euro.", "Молоко стоит один евро."],
      ["der Apfel", "deːɐ̯ ˈapfl̩", "", "яблоко (мн. ч. die Äpfel)", "Ich möchte einen Apfel.", "Мне яблоко."],
      ["die Kartoffel", "diː kaʁˈtɔfl̩", "", "картофель (в Австрии — der Erdapfel)", "Ein Kilo Kartoffeln, bitte.", "Килограмм картошки, пожалуйста."],
      ["die Tomate", "diː toˈmaːtə", "", "помидор (в Австрии — der Paradeiser)", "Die Tomaten sind frisch.", "Помидоры свежие."],
      ["der Käse", "deːɐ̯ ˈkɛːzə", "", "сыр", "Ich brauche Käse.", "Мне нужен сыр."],
      ["kosten", "ˈkɔstn̩", "", "стоить", "Was kostet das?", "Сколько это стоит?"],
      ["ich möchte", "ɪç ˈmœçtə", "", "я хотел(а) бы", "Ich möchte zwei Brötchen.", "Я хотел(а) бы две булочки."],
      ["brauchen", "ˈbʁaʊ̯xn̩", "", "нуждаться, нужно", "Wir brauchen Milch.", "Нам нужно молоко."]
    ],
    p: { t: "Ch: «хь» или «х»", ipa: "/ç/ /x/",
      html: "<p>Буква <b>ch</b> читается двумя способами — смотрите на гласную <b>перед</b> ней.</p>" +
        "<p>После <b>a, o, u, au</b> — твёрдое <b>/x/</b>, как русское «х»: <i>Buch, auch, acht, brauchen</i>. " + say("brauchen") + " " + say("acht") + "</p>" +
        "<p>После <b>e, i, ä, ö, ü, ei, eu</b> и после <b>l, n, r</b> — мягкое <b>/ç/</b>: язык как для «й», но с шипящим выдохом, «хь». <i>ich, Milch, möchte, Küche</i>. " + say("Milch") + " " + say("möchte") + "</p>" +
        "<div class='why'><b>Почему важно:</b> в одном слове могут быть оба звука, а во множественном звук меняется вместе с гласной: <b>Buch /x/ → Bücher /ç/</b>, <b>Tochter /x/ → Töchter /ç/</b>. Мягкое «хь» нельзя заменять на «ш»: <i>ich</i> — не «иш».</div>",
      ukus: "в Австрии и Баварии в словах вроде China, Chemie ch читается как «к»: «кина», «кеми». Продукты называются по-своему: Kartoffel — <b>Erdapfel</b>, Tomate — <b>Paradeiser</b>, Sahne — <b>Obers</b>, Brötchen — <b>Semmel</b>.",
      pairs: [["Buch", "Bücher"], ["Nacht", "Nächte"], ["Tochter", "Töchter"]], drill: ["Milch", "möchte", "brauchen", "ich", "Kuchen"] },
    g: { t: "ich möchte + винительный падеж: einen, eine, ein",
      html: "<p>Когда предмет — <b>объект</b> действия (кого? что?), артикль ставится в <b>винительный падеж</b> (Akkusativ). Хорошая новость: меняется только <b>мужской род</b>.</p>" +
        "<table><tr><th></th><th>Кто? Что? (Nominativ)</th><th>Кого? Что? (Akkusativ)</th></tr>" +
        "<tr><td>мужской</td><td>der / ein / kein Apfel</td><td><b>den / einen / keinen</b> Apfel</td></tr>" +
        "<tr><td>женский</td><td>die / eine Milch</td><td>die / eine Milch</td></tr>" +
        "<tr><td>средний</td><td>das / ein Brot</td><td>das / ein Brot</td></tr>" +
        "<tr><td>мн. ч.</td><td>die / — Tomaten</td><td>die / — Tomaten</td></tr></table>" +
        "<div class='why'><b>Почему так?</b> Падеж показывает роль слова: <i><b>Der</b> Käse ist teuer</i> (сыр — подлежащее) — <i>Ich kaufe <b>den</b> Käse</i> (сыр — объект). После <b>möchte, brauche, kaufe, habe</b> — всегда Akkusativ.</div>" +
        "<h3>möchte — вежливое «хочу»</h3><p>ich <b>möchte</b>, du <b>möchtest</b>, er / sie <b>möchte</b>, wir / sie / Sie <b>möchten</b>. Нет -t у er: <i>er möchte</i>.</p>" +
        "<p class='brk'>Цена: <b>Was kostet</b> der Käse? (одна вещь) — <b>Was kosten</b> die Äpfel? (несколько). Количество без артикля: <i>ein Kilo Kartoffeln, eine Flasche Milch</i>.</p>",
      tasks: [
        ["c", "Ich möchte ___ Apfel.", "einen|ein|eine", 0, "der Apfel → Akkusativ <b>einen</b>."],
        ["c", "Ich brauche ___ Milch.", "eine|einen|ein", 0, "Женский род не меняется: <b>eine</b>."],
        ["c", "Wir kaufen ___ Brot.", "ein|einen|eine", 0, "Средний род не меняется: <b>ein</b>."],
        ["c", "___ Käse ist teuer.", "Der|Den|Einen", 0, "Сыр — подлежащее (Nominativ) → <b>der</b>."],
        ["c", "Ich nehme ___ Käse.", "den|der|dem", 0, "Объект → Akkusativ → <b>den</b>."],
        ["c", "Er ___ ein Kilo Tomaten.", "möchte|möchtet|möchtest", 0, "er → <b>möchte</b> (без -t)."],
        ["c", "Was ___ die Äpfel?", "kosten|kostet|kostest", 0, "Несколько → <b>kosten</b>."],
        ["t", "Я хотел(а) бы хлеб.", "Ich möchte ein Brot.|Ich möchte Brot.", "das Brot → ein Brot."],
        ["t", "Сколько стоит сыр?", "Was kostet der Käse?|Wie viel kostet der Käse?", "Одна вещь → kostet."],
        ["b", "Ich habe keinen Apfel, aber ich habe eine Tomate.", "У меня нет яблока, но есть помидор.", "der Apfel → keinen; die Tomate → eine."]
      ] },
    d: { t: "В супермаркете",
      l: [["A", "Was brauchen wir?", "Что нам нужно?"], ["B", "Wir brauchen Milch, ein Brot und einen Käse.", "Нам нужно молоко, хлеб и сыр."], ["A", "Und Obst?", "А фрукты?"],
        ["B", "Ja, ein Kilo Äpfel. Was kosten die Äpfel?", "Да, килограмм яблок. Сколько стоят яблоки?"], ["A", "Zwei Euro zwanzig das Kilo.", "Два евро двадцать за килограмм."], ["B", "Gut. Und ich möchte noch Tomaten.", "Хорошо. И я ещё хочу помидоры."]],
      q: [["Что им нужно?", "Молоко, хлеб и сыр|Только хлеб и масло|Молоко, картошка и яблоки", 0, "Milch, ein Brot und einen Käse."], ["Сколько стоят яблоки?", "2,20 € за кило|2 € за штуку|12 €", 0, "Zwei Euro zwanzig das Kilo."], ["Что ещё хочет B?", "Помидоры|Картошку|Булочки", 0, "ich möchte noch Tomaten."]] },
    s: [["Ich möchte einen Apfel.", "Мне яблоко."], ["Was kostet die Milch?", "Сколько стоит молоко?", "Wie viel kostet die Milch?"], ["Wir brauchen ein Kilo Kartoffeln.", "Нам нужен килограмм картошки.", "Wir brauchen ein Kilo Erdäpfel."]]
  });

  A.push({ id: 9, world: 2, en: "Ich kann, ich muss", ru: "können и müssen; глагол в конце предложения", topic: "Умения и обязанности",
    goal: "Сказать, что вы умеете и чего не умеете, и что вам нужно сделать.",
    w: [
      ["können", "ˈkœnən", "", "мочь, уметь", "Ich kann gut kochen.", "Я хорошо умею готовить."],
      ["müssen", "ˈmʏsn̩", "", "быть должным, надо", "Ich muss heute arbeiten.", "Мне сегодня надо работать."],
      ["schwimmen", "ˈʃvɪmən", "", "плавать", "Kannst du schwimmen?", "Ты умеешь плавать?"],
      ["kochen", "ˈkɔxn̩", "", "готовить (еду)", "Mein Vater kocht gern.", "Мой папа любит готовить."],
      ["singen", "ˈzɪŋən", "", "петь", "Sie kann sehr gut singen.", "Она очень хорошо поёт."],
      ["Auto fahren", "ˈaʊ̯to ˈfaːʁən", "", "водить машину", "Ich kann nicht Auto fahren.", "Я не умею водить машину."],
      ["sprechen", "ˈʃpʁɛçn̩", "", "говорить", "Wir können ein bisschen Deutsch sprechen.", "Мы немного говорим по-немецки."],
      ["lernen", "ˈlɛʁnən", "", "учить, учиться", "Ich muss Wörter lernen.", "Мне нужно учить слова."],
      ["leider", "ˈlaɪ̯dɐ", "", "к сожалению", "Leider kann ich nicht kommen.", "К сожалению, я не могу прийти."],
      ["heute Abend", "ˈhɔɪ̯tə ˈaːbn̩t", "", "сегодня вечером", "Heute Abend muss ich lernen.", "Сегодня вечером мне надо учиться."]
    ],
    p: { t: "S: [z], [s] и ß", ipa: "/z/ /s/",
      html: "<p><b>s перед гласной</b> — звонкое <b>/z/</b>, как «з»: <i>singen, Sohn, Musik, lesen</i>. " + say("singen") + " " + say("lesen") + "</p>" +
        "<p><b>ss</b>, <b>ß</b> и <b>s на конце</b> — глухое <b>/s/</b>, «с»: <i>müssen, heißen, Fuß, das</i>. " + say("müssen") + " " + say("heißen") + "</p>" +
        "<p><b>ß</b> пишут после долгой гласной и дифтонга (<i>Straße, heißen</i>), <b>ss</b> — после короткой (<i>müssen, Wasser</i>). Звук одинаковый.</p>" +
        "<div class='why'><b>Почему важно:</b> звонкость различает слова: <b>reisen</b> /z/ (путешествовать) — <b>reißen</b> /s/ (рвать), <b>Weise</b> /z/ (способ) — <b>weiße</b> /s/ (белые).</div>",
      ukus: "в Австрии, Баварии и Швейцарии s перед гласной часто звучит глухо: <i>singen</i> — «синген». В Швейцарии вместо ß всегда пишут ss: Strasse.",
      pairs: [["reisen", "reißen"], ["Weise", "weiße"], ["Muse", "Muße"]], drill: ["singen", "müssen", "heißen", "Musik", "Sohn"] },
    g: { t: "können и müssen; рамка предложения",
      html: "<table><tr><th></th><th>können — мочь, уметь</th><th>müssen — надо</th></tr>" +
        "<tr><td>ich</td><td><b>kann</b></td><td><b>muss</b></td></tr><tr><td>du</td><td><b>kannst</b></td><td><b>musst</b></td></tr>" +
        "<tr><td>er, sie, es</td><td><b>kann</b></td><td><b>muss</b></td></tr><tr><td>wir</td><td>können</td><td>müssen</td></tr>" +
        "<tr><td>ihr</td><td>könnt</td><td>müsst</td></tr><tr><td>sie, Sie</td><td>können</td><td>müssen</td></tr></table>" +
        "<div class='why'><b>Особенность:</b> у ich и er форма одинаковая и <b>без окончания</b>: <i>ich kann, er kann</i> (не «er kannt»). Умлаута нет у ich, du, er: <i>kann, muss</i>.</div>" +
        "<h3>Рамка: второй глагол — в конец</h3><p>Модальный глагол стоит на <b>втором месте</b>, а основной — в <b>неопределённой форме</b> в самом <b>конце</b>:</p>" +
        "<p><i>Ich <b>kann</b> sehr gut <b>schwimmen</b>.</i> · <i>Heute <b>muss</b> ich lange <b>arbeiten</b>.</i> · <i><b>Kannst</b> du Auto <b>fahren</b>?</i></p>" +
        "<div class='why'><b>Почему так?</b> Немецкое предложение похоже на «рамку»: два глагола обнимают всё остальное. Слушатель узнаёт главное действие в конце — поэтому немцы слушают до последнего слова.</div>" +
        "<p class='brk'>Отрицание — <b>nicht</b> перед последним глаголом: <i>Ich kann nicht kommen.</i></p>",
      tasks: [
        ["c", "Ich ___ gut kochen.", "kann|kannst|können", 0, "ich → <b>kann</b>."],
        ["c", "Du ___ heute arbeiten.", "musst|muss|müsst", 0, "du → <b>musst</b>."],
        ["c", "Er ___ nicht schwimmen.", "kann|kannt|könnt", 0, "er → <b>kann</b> (без окончания)."],
        ["c", "Wir ___ Deutsch lernen.", "müssen|muss|müsst", 0, "wir → <b>müssen</b>."],
        ["c", "Правильный порядок:", "Ich kann gut singen.|Ich kann singen gut.|Ich singen kann gut.", 0, "Модальный — 2-е место, основной — в конце."],
        ["c", "Heute Abend ___ ich lernen.", "muss|ich muss|müssen", 0, "Если в начале heute Abend, глагол всё равно 2-й: <b>muss</b> ich."],
        ["c", "Kannst du Auto ___?", "fahren|fährst|fährt", 0, "В конце — неопределённая форма: <b>fahren</b>."],
        ["t", "Ты умеешь плавать?", "Kannst du schwimmen?", "Вопрос: глагол на 1-м месте, schwimmen в конце."],
        ["t", "К сожалению, я не могу прийти.", "Leider kann ich nicht kommen.", "Leider на 1-м месте → kann на 2-м, kommen в конце."],
        ["b", "Ich muss heute Abend Wörter lernen.", "Мне сегодня вечером надо учить слова.", "muss — 2-е место, lernen — в конце."]
      ] },
    d: { t: "Пойдём плавать?",
      l: [["A", "Kannst du schwimmen?", "Ты умеешь плавать?"], ["B", "Ja, ein bisschen. Warum?", "Да, немного. А что?"], ["A", "Gehen wir heute Abend ins Schwimmbad?", "Пойдём сегодня вечером в бассейн?"],
        ["B", "Heute Abend kann ich leider nicht. Ich muss Deutsch lernen.", "Сегодня вечером, к сожалению, не могу. Мне надо учить немецкий."], ["A", "Und am Samstag?", "А в субботу?"], ["B", "Am Samstag kann ich. Aber ich muss um zwölf zu Hause sein.", "В субботу могу. Но в двенадцать мне надо быть дома."]],
      q: [["Умеет ли B плавать?", "Да, немного|Нет|Очень хорошо", 0, "Ja, ein bisschen."], ["Почему B не может сегодня вечером?", "Надо учить немецкий|Надо работать допоздна|Заболел и лежит дома", 0, "Ich muss Deutsch lernen."], ["Когда они пойдут?", "В субботу|Сегодня вечером|В воскресенье", 0, "Am Samstag kann ich."]] },
    s: [["Ich kann ein bisschen Deutsch sprechen.", "Я немного говорю по-немецки."], ["Heute muss ich arbeiten.", "Сегодня мне надо работать.", "Ich muss heute arbeiten."], ["Kannst du Auto fahren?", "Ты умеешь водить машину?"]]
  });

  A.push({ id: 10, world: 2, en: "Hobbys", ru: "Хобби: gern и глаголы с меняющейся гласной", topic: "Хобби и свободное время",
    goal: "Рассказать о своих хобби, спросить о чужих и сказать, что нравится больше.",
    w: [
      ["das Hobby", "das ˈhɔbi", "", "хобби (мн. ч. die Hobbys)", "Was sind deine Hobbys?", "Какие у тебя хобби?"],
      ["die Freizeit", "diː ˈfʁaɪ̯tsaɪ̯t", "", "свободное время", "In meiner Freizeit lese ich.", "В свободное время я читаю."],
      ["lesen", "ˈleːzn̩", "", "читать (er liest)", "Sie liest gern Romane.", "Она любит читать романы."],
      ["fahren", "ˈfaːʁən", "", "ехать, ездить (er fährt)", "Er fährt gern Fahrrad.", "Он любит кататься на велосипеде."],
      ["das Fahrrad", "das ˈfaːɐ̯ʁaːt", "", "велосипед (разговорно das Rad)", "Mein Fahrrad ist neu.", "Мой велосипед новый."],
      ["spielen", "ˈʃpiːlən", "", "играть", "Wir spielen Fußball.", "Мы играем в футбол."],
      ["tanzen", "ˈtantsn̩", "", "танцевать", "Tanzt du gern?", "Ты любишь танцевать?"],
      ["malen", "ˈmaːlən", "", "рисовать (красками)", "Meine Schwester malt sehr gut.", "Моя сестра очень хорошо рисует."],
      ["oft", "ɔft", "", "часто", "Ich gehe oft ins Kino.", "Я часто хожу в кино."],
      ["lieber", "ˈliːbɐ", "", "охотнее, больше нравится", "Ich lese lieber.", "Я больше люблю читать."]
    ],
    p: { t: "Ei и ie: не перепутать", ipa: "/aɪ̯/ /iː/",
      html: "<p>Два сочетания, которые русскоговорящие часто путают. Правило: <b>читайте вторую букву</b>.</p>" +
        "<p><b>ei</b> — «ай»: <i>Freizeit, mein, leider</i>. " + say("Freizeit") + " " + say("leider") + "</p>" +
        "<p><b>ie</b> — долгое «и»: <i>spielen, lieber, liest, sieht</i>. " + say("spielen") + " " + say("lieber") + "</p>" +
        "<div class='why'><b>Почему важно:</b> слова различаются только этим: <b>Leid</b> (горе) — <b>Lied</b> (песня), <b>Wein</b> (вино) — <b>Wien</b> (Вена), <b>bei</b> (у) — <b>Biene</b> (пчела).</div>",
      ukus: "ei и ie звучат одинаково. Велосипед в Австрии и на юге чаще <b>das Rad</b>, в Швейцарии — <b>das Velo</b>. «Играть в футбол» — везде Fußball spielen, в Австрии говорят ещё <b>kicken</b>.",
      pairs: [["Leid", "Lied"], ["Wein", "Wien"], ["Reise", "Riese"]], drill: ["Freizeit", "spielen", "lieber", "leider", "liest"] },
    g: { t: "gern / lieber; глаголы с меняющейся гласной",
      html: "<p>«Люблю что-то делать» по-немецки — глагол + <b>gern</b>: <i>Ich lese <b>gern</b></i> (я люблю читать). Не люблю — <b>nicht gern</b>. Больше люблю — <b>lieber</b>: <i>Ich tanze gern, aber ich male lieber.</i></p>" +
        "<h3>Гласная меняется у du и er</h3><p>У некоторых глаголов в формах <b>du</b> и <b>er / sie / es</b> меняется гласная. У ich, wir, ihr, sie — нет.</p>" +
        "<table><tr><th>Тип</th><th>ich</th><th>du</th><th>er / sie</th></tr>" +
        "<tr><td>a → ä</td><td>fahre</td><td>f<b>ä</b>hrst</td><td>f<b>ä</b>hrt</td></tr>" +
        "<tr><td>e → ie</td><td>lese</td><td>l<b>ie</b>st</td><td>l<b>ie</b>st</td></tr>" +
        "<tr><td>e → i</td><td>spreche</td><td>spr<b>i</b>chst</td><td>spr<b>i</b>cht</td></tr></table>" +
        "<div class='why'><b>Как запомнить?</b> Это частые глаголы: fahren, schlafen (a → ä), lesen, sehen (e → ie), sprechen, essen, treffen (e → i). В словарях курса такая форма указана в скобках: <i>lesen (er liest)</i>. У du после s окончание просто <b>-t</b>: du liest (не «du liesst»).</div>" +
        "<p class='brk'>Вопрос: <b>Was machst du in deiner Freizeit?</b> — Что ты делаешь в свободное время? <b>Was sind deine Hobbys?</b> — Какие у тебя хобби?</p>",
      tasks: [
        ["c", "Er ___ gern Fahrrad.", "fährt|fahrt|fährst", 0, "a → ä у er: <b>fährt</b>."],
        ["c", "Du ___ viel.", "liest|lest|liesst", 0, "e → ie, после s — только -t: <b>liest</b>."],
        ["c", "Sie ___ Deutsch und Englisch.", "spricht|sprecht|sprichst", 0, "e → i у sie (она): <b>spricht</b>."],
        ["c", "Wir ___ gern Fußball.", "spielen|spielt|spiele", 0, "wir → <b>spielen</b>."],
        ["c", "Ich ___ jeden Tag.", "lese|liese|lies", 0, "У ich гласная не меняется: <b>lese</b>."],
        ["c", "«Я люблю танцевать» —", "Ich tanze gern.|Ich gern tanze.|Ich liebe tanze.", 0, "Глагол + <b>gern</b>."],
        ["c", "Ich male gern, aber ich lese ___.", "lieber|gerner|mehr gern", 0, "Сравнение от gern — <b>lieber</b>."],
        ["t", "Что ты делаешь в свободное время?", "Was machst du in deiner Freizeit?", "in deiner Freizeit — в твоё свободное время."],
        ["t", "Она любит читать.", "Sie liest gern.", "lesen → sie liest + gern."],
        ["b", "Mein Bruder spielt gern Fußball, aber ich tanze lieber.", "Мой брат любит играть в футбол, а я больше люблю танцевать.", "gern — любит; lieber — больше нравится."]
      ] },
    d: { t: "Что ты делаешь в свободное время?",
      l: [["A", "Was machst du in deiner Freizeit?", "Что ты делаешь в свободное время?"], ["B", "Ich lese gern und ich fahre oft Fahrrad. Und du?", "Я люблю читать и часто катаюсь на велосипеде. А ты?"], ["A", "Ich tanze gern. Mein Freund spielt Fußball, aber ich finde Fußball langweilig.", "Я люблю танцевать. Мой друг играет в футбол, а мне футбол кажется скучным."],
        ["B", "Tanzt du oft?", "Ты часто танцуешь?"], ["A", "Zweimal pro Woche. Und am Wochenende male ich.", "Два раза в неделю. А по выходным рисую."], ["B", "Toll! Malst du lieber oder tanzt du lieber?", "Здорово! Тебе больше нравится рисовать или танцевать?"], ["A", "Ich tanze lieber!", "Танцевать!"]],
      q: [["Чем занимается B?", "Читает и катается на велосипеде|Танцует и рисует|Играет в футбол и плавает", 0, "Ich lese gern und ich fahre oft Fahrrad."], ["Как часто A танцует?", "Два раза в неделю|Один раз в месяц|Только по выходным", 0, "Zweimal pro Woche."], ["Что A больше любит?", "Танцевать|Рисовать|Читать", 0, "Ich tanze lieber!"]] },
    s: [["Ich lese gern.", "Я люблю читать."], ["Er fährt oft Fahrrad.", "Он часто катается на велосипеде.", "Er fährt oft Rad."], ["Was machst du in deiner Freizeit?", "Что ты делаешь в свободное время?"]]
  });

  // ---------- Новая методика: задача урока, «я умею», ответы вслух, письмо ----------
  DE.v2 = {
    1: { task: "Поздороваться с новым человеком, представиться, спросить его имя и попрощаться — на «ты» и на «вы».",
      can: ["Могу поздороваться и попрощаться: Hallo, Guten Tag, Tschüss, Auf Wiedersehen", "Могу представиться и спросить имя: Ich heiße… Wie heißt du? Wie heißen Sie?", "Могу выбрать du или Sie"],
      speak: [["Hallo! Wie heißt du?", "Привет! Как тебя зовут?", "Hallo! Ich heiße Aigerim."], ["Guten Tag! Wie heißen Sie?", "Добрый день! Как вас зовут?", "Guten Tag! Ich heiße Aigerim Sadykova."], ["Freut mich!", "Очень приятно!", "Freut mich auch!"]],
      write: "Напишите два коротких диалога знакомства: с одногруппником (du) и с преподавателем (Sie)." },
    2: { task: "Рассказать, откуда вы и где живёте, и спросить об этом собеседника.",
      can: ["Могу сказать, откуда я: Ich komme aus…", "Могу сказать, где живу: Ich wohne in…", "Могу задать вопрос «да/нет»: Wohnst du in Berlin?"],
      speak: [["Woher kommst du?", "Откуда ты?", "Ich komme aus Kasachstan, aus Almaty."], ["Wo wohnst du?", "Где ты живёшь?", "Ich wohne in Astana."], ["Bist du Student?", "Ты студент?", "Ja, ich bin Studentin."]],
      write: "Напишите о себе и о друге: как вас зовут, откуда вы, где живёте и кто вы." },
    3: { task: "Назвать возраст и номер телефона и продиктовать имя по буквам.",
      can: ["Могу считать до ста и понимать числа на слух", "Могу назвать возраст: Ich bin … Jahre alt", "Могу продиктовать номер телефона и имя"],
      speak: [["Wie alt bist du?", "Сколько тебе лет?", "Ich bin neunzehn Jahre alt."], ["Wie ist deine Telefonnummer?", "Какой у тебя номер телефона?", "Null, sieben, null, eins, zwei, drei."], ["Wie schreibt man das?", "Как это пишется?", "A, I, G, E, R, I, M."]],
      write: "Заполните анкету о себе словами: имя, откуда вы, где живёте, возраст и номер телефона (можно придуманный)." },
    4: { task: "Назвать вещи вокруг с правильным артиклем и ответить «нет, это не…».",
      can: ["Могу назвать вещь с артиклем: der Tisch, die Lampe, das Buch", "Могу сказать множественное число: zwei Bücher", "Могу отрицать: kein Handy, nicht neu"],
      speak: [["Was ist das?", "Что это?", "Das ist ein Kuli."], ["Ist das ein Handy?", "Это телефон?", "Nein, das ist kein Handy. Das ist eine Uhr."], ["Ist das Buch neu?", "Книга новая?", "Nein, das Buch ist nicht neu."]],
      write: "Опишите 5 вещей на вашем столе: что это (с артиклем), сколько их и какие они — с nicht или kein хотя бы один раз." },
    5: { task: "Сказать, который час, и договориться о встрече на конкретный день и время.",
      can: ["Могу спросить и назвать время: Wie spät ist es? Es ist halb drei", "Могу понять официальное время: vierzehn Uhr dreißig", "Могу договориться о встрече: am Montag um sieben"],
      speak: [["Wie spät ist es?", "Который час?", "Es ist Viertel nach zehn."], ["Hast du am Montag Zeit?", "У тебя есть время в понедельник?", "Ja, am Montag habe ich Zeit."], ["Um wie viel Uhr?", "Во сколько?", "Um halb sieben."]],
      write: "Напишите сообщение другу: предложите встретиться, назовите день и время, ответьте, если у него нет времени." },
    6: { task: "Назвать дату своего дня рождения и договориться пойти на концерт в определённый день.",
      can: ["Могу назвать месяц и время года: im Mai, im Winter", "Могу назвать дату: am ersten Mai, am 12. Juni", "Могу спросить: Wann hast du Geburtstag?"],
      speak: [["Wann hast du Geburtstag?", "Когда у тебя день рождения?", "Am zwölften Mai."], ["Welcher Tag ist heute?", "Какое сегодня число?", "Heute ist der erste Juni."], ["Wann ist das Konzert?", "Когда концерт?", "Am Samstag, im Park."]],
      write: "Напишите, когда дни рождения у вас и у трёх близких людей, и в каком месяце ваш любимый праздник." },
    7: { task: "Показать фото семьи и рассказать, кто есть кто.",
      can: ["Могу назвать членов семьи: Mutter, Vater, Bruder, Schwester", "Могу сказать «мой, твой, его, её»: mein, dein, sein, ihr", "Могу спросить: Hast du Geschwister?"],
      speak: [["Hast du Geschwister?", "У тебя есть братья или сёстры?", "Ja, ich habe einen Bruder und eine Schwester."], ["Wo wohnen deine Eltern?", "Где живут твои родители?", "Meine Eltern wohnen in Almaty."], ["Wie heißt deine Mutter?", "Как зовут твою маму?", "Meine Mutter heißt Gulnara."]],
      write: "Опишите свою семью: кто есть, как зовут, где живут, чем занимаются — 5–6 предложений с mein / meine, sein / ihr." },
    8: { task: "Составить список покупок и купить продукты, спросив цены.",
      can: ["Могу сказать, что мне нужно: Ich brauche…, Ich möchte…", "Могу поставить артикль в Akkusativ: einen Apfel, eine Tomate, ein Brot", "Могу спросить цену: Was kostet / kosten…?"],
      speak: [["Was möchten Sie?", "Что вы хотите?", "Ich möchte ein Brot und einen Käse."], ["Was kosten die Äpfel?", "Сколько стоят яблоки?", "Zwei Euro das Kilo."], ["Brauchen wir Milch?", "Нам нужно молоко?", "Ja, wir brauchen eine Flasche Milch."]],
      write: "Напишите список покупок на неделю (6–8 продуктов) и короткий диалог с продавцом." },
    9: { task: "Рассказать, что вы умеете, и отказаться от приглашения, объяснив, что вам нужно сделать.",
      can: ["Могу сказать, что умею: Ich kann gut kochen", "Могу сказать, что надо: Ich muss lernen", "Могу поставить второй глагол в конец предложения"],
      speak: [["Kannst du schwimmen?", "Ты умеешь плавать?", "Ja, ich kann gut schwimmen."], ["Kommst du heute Abend?", "Придёшь сегодня вечером?", "Leider kann ich nicht. Ich muss arbeiten."], ["Was kannst du gut?", "Что ты хорошо умеешь?", "Ich kann gut singen und kochen."]],
      write: "Напишите 3 вещи, которые вы умеете, 2 — которые не умеете, и что вам нужно сделать на этой неделе." },
    10: { task: "Рассказать о своих хобби и узнать, что любит собеседник.",
      can: ["Могу сказать, что люблю: Ich lese gern, ich tanze lieber", "Могу спрягать fahren, lesen, sprechen: er fährt, sie liest", "Могу спросить: Was machst du in deiner Freizeit?"],
      speak: [["Was machst du in deiner Freizeit?", "Что ты делаешь в свободное время?", "Ich lese gern und ich fahre Fahrrad."], ["Spielst du Fußball?", "Ты играешь в футбол?", "Nein, ich tanze lieber."], ["Was macht deine Schwester gern?", "Что любит делать твоя сестра?", "Sie liest gern und malt."]],
      write: "Напишите о хобби — своих и одного друга: что вы любите, как часто этим занимаетесь и что нравится больше." }
  };

  // ---------- Разговорная речь и сленг: [фраза, значение, пример, регион uk=Германия / us=Австрия / "" — везде] ----------
  DE.slang = [
    ["Wie geht's?", "как дела? (разговорно, везде)", "Hallo, Tom! Wie geht's?", ""],
    ["Alles klar!", "всё ясно!, понял!, окей", "—Wir treffen uns um acht. —Alles klar!", ""],
    ["Kein Problem!", "без проблем!", "—Danke! —Kein Problem!", ""],
    ["Na?", "ну?, как ты? (короткое приветствие)", "Na, alles gut?", ""],
    ["Krass!", "ничего себе!, жесть! (и хорошее, и плохое)", "Du warst in Japan? Krass!", ""],
    ["Geil!", "круто! (молодёжное, грубоватое)", "Das Konzert war geil!", "uk"],
    ["Moin!", "привет! (север Германии, весь день)", "Moin, Leute!", "uk"],
    ["Digga", "братан, чувак (молодёжное, Германия)", "Digga, wo bist du?", "uk"],
    ["Bock haben", "хотеть, быть в настроении", "Ich habe keinen Bock auf Hausaufgaben.", "uk"],
    ["Servus!", "привет! и пока! (Австрия, Бавария)", "Servus, Lukas!", "us"],
    ["Baba!", "пока! (Австрия)", "Baba, bis morgen!", "us"],
    ["Leiwand!", "классно! (Австрия, Вена)", "Das Wetter ist heute leiwand!", "us"],
    ["Oida", "чувак!, ну ты даёшь! (Австрия)", "Oida, das ist teuer!", "us"],
    ["Passt!", "подходит!, договорились! (Австрия, юг)", "—Um sieben? —Passt!", "us"],
    ["Grüezi!", "здравствуйте! (Швейцария)", "Grüezi mitenand!", ""],
    ["Quatsch!", "ерунда!", "Das ist doch Quatsch!", ""],
    ["Mahlzeit!", "приятного аппетита! (на работе в обед — и как приветствие)", "Mahlzeit, Kollegen!", ""],
    ["Feierabend", "конец рабочего дня; «всё, отдыхаем»", "Endlich Feierabend!", ""]
  ];

  // ---------- Вежливый немецкий: [с другом (du), вежливо (Sie), "перевод — пояснение"] ----------
  DE.registerPairs = [
    ["Wie geht's dir?", "Wie geht es Ihnen?", "Как дела? / Как вы поживаете? — dir → Ihnen"],
    ["Wie heißt du?", "Wie heißen Sie?", "Как тебя / вас зовут? — du heißt → Sie heißen"],
    ["Woher kommst du?", "Woher kommen Sie?", "Откуда ты / вы? — kommst → kommen"],
    ["Hast du einen Kuli?", "Haben Sie einen Kuli?", "У тебя / у вас есть ручка? — hast → haben"],
    ["Ich will einen Kaffee.", "Ich möchte einen Kaffee, bitte.", "Я хочу кофе / Я бы хотел кофе — möchte мягче, чем will"],
    ["Kannst du mir helfen?", "Könnten Sie mir bitte helfen?", "Можешь помочь? / Не могли бы вы помочь? — könnten"],
    ["Sorry!", "Entschuldigung! / Entschuldigen Sie!", "Извини / Извините"],
    ["Komm!", "Kommen Sie bitte!", "Иди сюда / Подойдите, пожалуйста — повелительное для Sie"],
    ["Danke für deine Hilfe.", "Vielen Dank für Ihre Hilfe.", "Спасибо за помощь — dein (твой) → Ihr (ваш)"],
    ["Hallo! Na?", "Guten Tag! Wie geht es Ihnen?", "Привет / Здравствуйте — с незнакомыми лучше Guten Tag"]
  ];
  DE.formalPhrases = [
    ["Sehr geehrte Frau Müller,", "Уважаемая госпожа Мюллер, (начало письма)"],
    ["Sehr geehrte Damen und Herren,", "Уважаемые дамы и господа, (если не знаете имени)"],
    ["Ich schreibe Ihnen, weil…", "Я пишу вам, потому что…"],
    ["Ich möchte gern wissen, ob…", "Я хотел(а) бы узнать, …ли"],
    ["Könnten Sie mir bitte … schicken?", "Не могли бы вы прислать мне…?"],
    ["Vielen Dank im Voraus.", "Заранее большое спасибо."],
    ["Ich freue mich auf Ihre Antwort.", "Жду вашего ответа."],
    ["Mit freundlichen Grüßen", "С уважением, (официально, без запятой в конце)"],
    ["Viele Grüße", "С приветом, (нейтрально)"],
    ["Entschuldigen Sie die Störung.", "Извините за беспокойство."]
  ];
  DE.formalNote = "<p>Вежливость в немецком держится на трёх приёмах:</p>" +
    "<p><b>1. Sie вместо du.</b> С незнакомыми взрослыми, преподавателем, врачом, в офисе и магазине говорят <b>Sie</b> — всегда с большой буквы. Глагол стоит в форме «они»: <i>Woher <b>kommen</b> Sie?</i>, а «твой» превращается в <b>Ihr</b> («ваш»). На «ты» обычно предлагает перейти старший: <i>Wollen wir uns duzen?</i></p>" +
    "<p><b>2. Смягчение: möchte, könnten, würden.</b> <i>Ich will</i> («я хочу») звучит резко. <i>Ich möchte</i> («я бы хотел») и <i>Könnten Sie…?</i> («не могли бы вы…») — вежливо.</p>" +
    "<p><b>3. Обращение.</b> <i>Frau / Herr + фамилия</i> (не имя!), в письме — <i>Sehr geehrte Frau…, Sehr geehrter Herr…</i>. Титулы важны: <i>Frau Doktor Weber</i>.</p>" +
    "<div class='why'><b>Германия, Австрия, Швейцария.</b> В немецкоязычных странах на «вы» остаются дольше, чем в России. В Австрии особенно любят титулы (Frau Magister, Herr Ingenieur). На работе в стартапах и среди студентов почти сразу говорят du.</div>";

  // ---------- Подготовка к экзаменам (структура раздела как у IELTS в английском курсе) ----------
  DE.ielts = {
    intro: "<p>Чаще всего сдают <b>Goethe-Zertifikat</b> (Гёте-институт, уровни A1–C2), <b>telc</b> и австрийский <b>ÖSD</b>. Для учёбы в немецком вузе нужен уровень B2–C1 — экзамены <b>TestDaF</b>, <b>DSH</b> или Goethe C1. Для воссоединения семьи в Германии обычно нужен сертификат <b>A1</b> (Start Deutsch 1 или аналог).</p>" +
      "<p>Сам сертификат бессрочный, но многие организации просят свежий — например, не старше года или двух. После основного курса можно готовиться к <b>Goethe A1</b>, после уровня 90 — к <b>A2</b>, после уровня 180 — к <b>B1</b>.</p>" +
      "<p class='brk'>Точный формат, даты и цены смотрите на официальных сайтах goethe.de, telc.net и osd.at — они меняются. Ниже — формат Goethe-Zertifikat A1 (Start Deutsch 1).</p>",
    format: [
      ["Hören — аудирование", "около 20 мин", "Короткие диалоги, объявления, сообщения на автоответчике"],
      ["Lesen — чтение", "около 25 мин", "Короткие письма, объявления, вывески"],
      ["Schreiben — письмо", "около 20 мин", "Заполнить анкету и написать короткое сообщение"],
      ["Sprechen — устная часть (в группе)", "около 15 мин", "Рассказать о себе, задать вопросы и ответить, попросить о чём-то"]
    ],
    bands: [
      ["100 баллов", "Максимум на Goethe A1."],
      ["60 баллов", "Минимум, чтобы сдать (60%)."],
      ["Письменная часть", "Hören, Lesen и Schreiben сдаются в один день."],
      ["Устная часть", "Проходит в группе из нескольких человек, часто в тот же день."],
      ["B1 и выше", "Экзамен модульный: каждую часть можно сдать и пересдать отдельно."]
    ],
    tips: [
      ["Hören. ", "Сначала прочитайте задание и варианты. Записи звучат один или два раза — следите за числами, временем и днями недели."],
      ["Lesen. ", "Не переводите каждое слово: ищите в тексте ответ на конкретный вопрос — время, цену, место."],
      ["Schreiben. ", "Ответьте на все пункты задания, иначе потеряете баллы. Не забудьте обращение и подпись."],
      ["Sprechen. ", "Говорите полными предложениями. Не поняли — переспросите: Wie bitte? Können Sie das wiederholen? Это не ошибка."]
    ],
    linking: [
      ["und", "и", "соединить две мысли"],
      ["aber", "но", "противопоставить"],
      ["oder", "или", "выбор"],
      ["denn", "потому что (порядок слов не меняется)", "объяснить причину"],
      ["zuerst… dann… zum Schluss", "сначала… потом… в конце", "рассказ по порядку"],
      ["ich finde…", "я считаю…", "высказать мнение"],
      ["zum Beispiel", "например", "привести пример"],
      ["leider", "к сожалению", "вежливо отказать"]
    ],
    speaking: [
      ["Wie heißen Sie und woher kommen Sie?", "Ich heiße Aigerim und ich komme aus Kasachstan."],
      ["Wo wohnen Sie?", "Ich wohne in Almaty."],
      ["Was sind Sie von Beruf?", "Ich bin Studentin. Ich studiere Medizin."],
      ["Welche Sprachen sprechen Sie?", "Ich spreche Russisch, Kasachisch und ein bisschen Deutsch."],
      ["Was ist Ihr Hobby?", "Mein Hobby ist Musik. Ich höre gern Musik und tanze."]
    ],
    essay: "<p>На уровне A1 письмо очень короткое: заполнить анкету (имя, адрес, дата) и написать сообщение примерно на 30 слов — например, другу или в языковую школу.</p>" +
      "<p><b>Схема сообщения:</b> обращение (<i>Liebe Anna,</i> / <i>Sehr geehrte Damen und Herren,</i>) → зачем пишете (<i>ich habe eine Frage.</i>) → 2–3 пункта задания → прощание (<i>Viele Grüße, Aigerim</i>).</p>" +
      "<div class='why'><b>Что проверяют:</b> выполнили ли вы все пункты задания и понятно ли написано. Мелкие ошибки на A1 допустимы, если смысл ясен.</div>",
    quiz: [
      ["Кто проводит экзамен Goethe-Zertifikat?", "Гёте-институт|Университет Вены|Министерство Казахстана", 0, "Goethe-Zertifikat проводит <b>Гёте-институт</b>; ÖSD — австрийская организация."],
      ["Сколько процентов нужно набрать на Goethe A1?", "60%|50%|80%", 0, "Минимум — <b>60 из 100</b> баллов."],
      ["Какой экзамен — австрийский?", "ÖSD|TestDaF|DSH", 0, "<b>ÖSD</b> — Österreichisches Sprachdiplom. TestDaF и DSH — для учёбы в Германии."],
      ["Как вежливо переспросить на экзамене?", "Wie bitte?|Was?|Hä?", 0, "<b>Wie bitte?</b> — «простите, что?». Was? и Hä? звучат грубо."],
      ["Какая связка значит «но»?", "aber|oder|denn", 0, "<b>aber</b> — но, <b>oder</b> — или, <b>denn</b> — потому что."],
      ["Как закончить официальное письмо?", "Mit freundlichen Grüßen|Tschüss|Bis bald, Digga", 0, "Официально — <b>Mit freundlichen Grüßen</b>."],
      ["Для учёбы в немецком вузе обычно нужен уровень…", "B2–C1|A1|A2", 0, "Вузы обычно требуют <b>B2–C1</b> (TestDaF, DSH, Goethe C1)."]
    ]
  };

  // ---------- Программа: основной курс (1–30, A1) и продолжение до B1 (31–180) по DaF kompakt ----------
  DE.b1 = [
    ["Основной курс: знакомство и время", "A0 → A1", "Поздороваться и представиться, назвать числа и время, договориться о встрече.", "sein и правильные глаголы, порядок слов, W-вопросы, артикли и множественное, nicht и kein, время, винительный падеж (einen)",
      ["Hallo! Знакомство", "Woher kommst du? sein и глаголы", "Zahlen: числа, возраст, телефон", "Der, die, das: артикли", "Wie spät ist es? Время и встречи", "Monate und Musik: даты, einen / keinen", "Meine Familie: mein, dein", "Im Supermarkt: продукты и цены", "Ich kann, ich muss: модальные глаголы", "Hobbys: глаголы со сменой гласной, gern"]],
    ["Основной курс: свободное время и дом", "A1", "Рассказать о хобби и спорте, о прошлых выходных, найти комнату, описать одежду, попросить и предложить.", "wollen, dürfen, mögen; denn / oder / aber; war и hatte; Perfekt; отделяемые приставки; Imperativ; doch, mal",
      ["Sport im Verein: wollen, dürfen", "Gestern war ich… : war, hatte", "Ich habe gemacht: Perfekt", "Ein Zimmer suchen: мебель, отделяемые приставки", "Mein Wochenende: Perfekt неправильных глаголов", "Kleidung und Farben", "Mach mal! Повелительное", "Sollen wir…? Предложения", "Wo ist der Bahnhof? Дорога", "In der Stadt: где что находится"]],
    ["Основной курс: город, гости и еда", "A1", "Купить билет, понять приглашение, сказать, что нравится, заказать в ресторане, согласиться и отказаться.", "места с Akkusativ и Dativ, etwas / nichts / man, Präsens для будущего, сложные существительные, прилагательные после ein / kein / mein",
      ["Am Automaten: билеты", "Eine Einladung: etwas, nichts, man", "Bilder und Kunst: gefallen", "Was machst du morgen? Будущее через Präsens", "Essen und Trinken: сложные слова", "Im Restaurant: прилагательные", "Einen Tisch reservieren", "Eine kleine Party", "Zusagen und absagen", "Großes Finale! Экзамен A1"]],
    // ---- Ступень A1 → A2 (уровни 31–90) ----
    ["Праздники и квартира", "A1+", "Приглашать, дарить подарки, рассказывать о праздниках, снять и обставить квартиру.", "Dativ: мне, тебе, ему; порядок Dativ и Akkusativ; n-склонение; прилагательные без артикля; притяжательные местоимения; предлоги места (Wechselpräpositionen)", ["Кого пригласить?", "Кому что подарить: Dativ", "Праздники в Германии и у нас", "Ihm, ihr, ihnen", "Квартира: объявление", "Хороший район: прилагательные", "Stell das dorthin! Wechselpräpositionen", "Meins, deins", "Повторение", "Проверка модуля"]],
    ["Новый город, учёба за границей", "A2", "Устроиться в новом городе и общежитии, рассказать о первых днях, объяснить причины.", "придаточные с weil и dass; возвратные глаголы; предлоги времени; прилагательные после der и ein", ["Переезд в новый город", "Правила общежития (WG)", "Weil и dass", "Sich freuen, sich treffen", "Vor, nach, seit, ab", "Учёба за границей", "Чужой город — чужой язык", "Письмо о первых днях", "Повторение", "Проверка модуля"]],
    ["Банк, полиция, сказки", "A2", "Справиться в банке и бюро находок, рассказать, что случилось, пересказать сказку.", "придаточные с wenn и als; Präteritum правильных и неправильных глаголов; глаголы с Dativ (helfen, gehören)", ["В банке", "В бюро находок", "Что случилось? Заявление", "Wenn или als?", "Präteritum: es war einmal…", "Сказки братьев Гримм", "Сказка моей страны", "Благодарственное письмо", "Повторение", "Проверка модуля"]],
    ["Здоровье, погода, покупки", "A2", "Описать симптомы, понять врача и инструкцию к лекарству, поговорить о погоде и одежде в магазине.", "seit и bis; значения модальных глаголов; brauchen … zu; darum, deshalb, deswegen; уменьшительные -chen; welch-, dies-, jed-, all-", ["У врача: что болит", "Инструкция к лекарству", "Seit wann? Bis wann?", "Du brauchst nicht zu…", "Deshalb, darum", "Прогноз погоды", "В магазине одежды: welcher?", "Октоберфест и народные праздники", "Повторение", "Проверка модуля"]],
    ["Путешествие и профессия", "A2+", "Спланировать поездку, понять дорогу и экскурсию, выбрать профессию и рассказать о планах.", "косвенные вопросы (ob, wo, wann); предлоги места bei, zu, entlang; вежливый Konjunktiv II: hätte, könnte, würde, sollte; Genitiv; относительные придаточные", ["Подготовка к поездке", "Können Sie mir sagen, wo…?", "Дорога на машине", "Экскурсия по Вене", "Кем стать?", "Консультация по профессии: Konjunktiv II", "Genitiv: das Auto meines Vaters", "Der Beruf, der mir gefällt", "Повторение", "Проверка модуля"]],
    ["Практика и отпуск: итог A2", "A2+", "Написать резюме и сопроводительное письмо, пройти собеседование, рассказать об отпуске и сравнить.", "Passiv в Präsens и Präteritum; порядок слов в предложении; Komparativ и Superlativ; so … wie, als; придаточные wenn и als", ["Резюме (Lebenslauf)", "Сопроводительное письмо", "Собеседование", "Первый день на практике: Passiv", "Куда поехать в отпуск?", "Größer, am größten", "So schön wie…", "Рассказ об отпуске", "Пробный экзамен A2", "Проверка: уровень A2"]],
    // ---- Ступень A2 → B1 (уровни 91–180) ----
    ["Поездка и стажировка", "B1", "Объясняться на вокзале и в аэропорту, жаловаться на потерянный багаж, давать советы.", "Konjunktiv II от sein: wäre; Komparativ и Superlativ перед существительным; относительные придаточные с wo", ["Объявления в аэропорту", "Справка о поездах", "Потерянный багаж", "Письмо авиакомпании", "An deiner Stelle wäre ich…", "Der schnellste Zug", "Die Stadt, wo ich wohne", "Первые дни на стажировке", "Повторение", "Проверка модуля"]],
    ["Происшествия и страховка", "B1", "Рассказать о ДТП или происшествии, заполнить заявление в страховую, выразить удивление и злость.", "Passiv в Perfekt; Passiv с модальными глаголами; Zustandspassiv (sein-Passiv); причастие как прилагательное", ["Что случилось?", "Газетная заметка", "Es ist repariert worden", "Muss operiert werden", "Die Tür ist geschlossen", "Заявление о страховом случае", "Das reparierte Auto", "Удивление и злость", "Повторение", "Проверка модуля"]],
    ["Культура и досуг", "B1", "Предлагать совместные планы, соглашаться и отказываться, рассказывать о спектакле или фильме.", "прилагательные в Genitiv; инфинитив с zu; entweder … oder", ["Что посмотреть в городе?", "Hast du Lust, … zu …?", "Entweder Kino oder Theater", "Театр: краткое содержание", "Интервью о городе", "Gutes Wetter vorausgesetzt", "Афиша и объявления", "Мой культурный выходной", "Повторение", "Проверка модуля"]],
    ["Почта и жалобы", "B1", "Отправить посылку, пожаловаться устно и письменно, дать совет на форуме.", "irgend-; Konjunktiv II всех глаголов; нереальные условия с wenn и без", ["На почте", "Irgendwo, irgendwann", "Жалоба: посылка не пришла", "Wenn ich du wäre…", "Hätte ich das gewusst…", "Совет на форуме", "Письмо-жалоба", "История о почте", "Повторение", "Проверка модуля"]],
    ["Учёба в Германии", "B1", "Разобраться в системе вузов, обосновать выбор, рассказать необычную биографию.", "wegen и nämlich; trotzdem, dennoch, zwar … aber, obwohl; Konjunktiv II: нереальные желания", ["Какие бывают вузы", "Wegen des Studiums", "Obwohl es schwer ist…", "Zwar … aber", "Wenn ich doch … hätte!", "Необычный путь", "Совет другу: какой вуз выбрать", "Краткая биография", "Повторение", "Проверка модуля"]],
    ["Работа на природе и волонтёрство", "B1", "Найти волонтёрскую программу, написать письмо с вопросами и мотивационное письмо.", "damit, um … zu; вопросительные wo(r)-: worauf, wofür; da(r)-: darauf, dafür; Partizip I как прилагательное", ["Волонтёрство: где?", "Um … zu / damit", "Worauf freust du dich?", "Ich freue mich darauf", "Ферма в Альпах", "Письмо с вопросами", "Мотивационное письмо", "Опыт волонтёра", "Повторение", "Проверка модуля"]],
    ["Этикет и работа", "B1", "Понимать правила small talk, du и Sie, обращений и стиля писем; разобраться в трудовом договоре.", "взаимные возвратные (sich kennen); also, folglich, sodass, so … dass; (sich) lassen; модальные глаголы в Perfekt", ["Приветствия в разных странах", "Duzen oder siezen?", "Small Talk", "Sich kennen, sich helfen", "So müde, dass…", "Трудовой договор", "Ich lasse mein Fahrrad reparieren", "Ich habe arbeiten müssen", "Повторение", "Проверка модуля"]],
    ["История, переезд, будущее", "B1", "Рассказать историю города, понять, почему люди уезжают, описать свои планы и мечты.", "Plusquamperfekt; nachdem, bevor, während; Futur I; brauchen … nur zu; sowohl … als auch, nicht nur … sondern auch, weder … noch", ["История Берлина", "Nachdem ich gegessen hatte…", "Bevor, während", "Почему люди уезжают?", "Информация для переселенцев", "Ich werde … : Futur I", "Sowohl … als auch", "Мои мечты", "Повторение", "Проверка модуля"]],
    ["Общество и язык: итог B1", "B1", "Обсудить политическую систему и выборы, рассказать о вариантах немецкого языка, сдать B1.", "je … desto / umso; относительные с was и wo(r)-; manch-, einig-; относительные местоимения в Genitiv", ["Политическая система", "Выборы", "Je mehr, desto besser", "Alles, was ich weiß", "Немецкий в Германии, Австрии и Швейцарии", "Диалекты", "Как учить язык", "Пробный экзамен B1", "Повторение", "Проверка: уровень B1"]]
  ];
  DE.b2 = [
    ["Konjunktiv I и косвенная речь", "B2", "Передавать чужие слова в новостях и официальных текстах.", "Konjunktiv I; косвенная речь; согласование времён", ["Konjunktiv I", "Новости: er sagte, er sei…", "Косвенные вопросы", "Цитаты и пересказ", "Практика"]],
    ["Сложные придаточные", "B2", "Строить длинные связные предложения без ошибок в порядке слов.", "je nachdem, sofern, falls, indem, ohne dass, anstatt dass", ["Indem и dadurch, dass", "Ohne dass / anstatt dass", "Falls, sofern", "Порядок слов", "Практика"]],
    ["Аргументы и дискуссия", "B2", "Аргументированно спорить, уступать и возражать.", "связки уступки и противопоставления; модальные частицы", ["Структура аргумента", "Einerseits … andererseits", "Уступка и возражение", "Частицы: ja, eben, halt", "Практика"]],
    ["Академический немецкий", "B2", "Понимать лекции и писать реферат.", "номинализация; Passiv-Ersatz; причастные обороты", ["Лекция: конспект", "Реферат", "Номинализация", "Цитаты и источники", "Практика"]],
    ["Деловой немецкий", "B2", "Вести переговоры, переписку и созвоны.", "вежливый Konjunktiv II, официальный стиль", ["Переговоры", "Деловая переписка", "Созвон и презентация", "Жалоба и ответ", "Практика"]],
    ["Идиомы и разговорная речь", "B2", "Понимать живую речь, сериалы и шутки.", "идиомы и устойчивые выражения", ["Идиомы Германии", "Австрийский немецкий", "Швейцарский немецкий", "Сериалы и подкасты", "Практика"]],
    ["Медиа и критика", "B2", "Анализировать статьи, рекламу и фейки.", "модальные глаголы в значении предположения: muss gewesen sein", ["Как устроена статья", "Предположения", "Реклама", "Фейки и факты", "Практика"]],
    ["Наука и технологии", "B2", "Объяснять сложные процессы простыми словами.", "распространённое определение, Passiv в сложных временах", ["Как это работает", "Технологии будущего", "Медицина", "Экология", "Практика"]],
    ["Итог: уровень B2", "B2", "Свободно говорить на абстрактные темы; готовность к Goethe B2 и TestDaF.", "повторение грамматики B2", ["Пробное чтение", "Пробное аудирование", "Пробное письмо", "Пробная устная часть", "Итоговый тест"]]
  ];
})(window.DE);

/* ==== placement-de ==== */
/* Входной тест: немецкий. [навык, этап, вариант, вопрос, "верный|…", тема, озвучка]. Этапы: уровни 1–5 и 6–10. */
window.PLACE_DE = {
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
    ["v", 0, 0, "Что значит <b lang='de'>der Termin</b>?", "назначенная встреча, приём|срок годности|термин|поезд", "быт"],
    ["v", 0, 0, "Что значит <b lang='de'>müde</b>?", "уставший|скучный|голодный|больной", "прилагательные"],
    ["g", 0, 0, "<span lang='de'>Gestern ___ ich ins Kino gegangen.</span>", "bin|habe|war|hatte", "Perfekt"],
    ["g", 0, 0, "<span lang='de'>Ich helfe ___ Mutter.</span>", "meiner|meine|meinen|mein", "Dativ"],
    ["r", 0, 0, "<p lang='de'>Die Praxis ist am Mittwochnachmittag geschlossen. Termine nur nach telefonischer Vereinbarung.</p>Как записаться на приём?", "по телефону|прийти в среду днём|без записи|по почте", "чтение"],
    ["l", 0, 0, "", "Как мне пройти к вокзалу?|Где автобусная остановка?|Когда приходит поезд?|Я уже на вокзале.", "город", "Wie komme ich zum Bahnhof?"],
    ["v", 0, 1, "Что значит <b lang='de'>schon</b>?", "уже|ещё|никогда|скоро", "наречия"],
    ["v", 0, 1, "Что значит <b lang='de'>umziehen</b>?", "переезжать; переодеваться|убирать|обнимать|разворачиваться", "жильё"],
    ["g", 0, 1, "<span lang='de'>Ich habe das Buch ___.</span>", "gelesen|gelest|lesen|las", "Partizip II"],
    ["g", 0, 1, "<span lang='de'>Ich bleibe zu Hause, ___ ich krank bin.</span>", "weil|denn|aber|und", "придаточные"],
    ["r", 0, 1, "<p lang='de'>Lieber Tom, ich kann am Samstag leider nicht kommen, weil meine Oma Geburtstag hat. Wollen wir uns am Sonntag treffen?</p>Что предлагает автор?", "встретиться в воскресенье|встретиться в субботу|отменить встречу совсем|прийти на день рождения бабушки", "чтение"],
    ["l", 0, 1, "", "Мне, пожалуйста, кофе.|У меня был кофе.|Я не пью кофе.|Кофе уже готов.", "кафе", "Ich hätte gern einen Kaffee."],
    ["v", 1, 0, "Что значит <b lang='de'>sich bewerben</b>?", "подавать заявление, откликаться на вакансию|защищаться|двигаться|жаловаться", "работа"],
    ["v", 1, 0, "Что значит <b lang='de'>die Erfahrung</b>?", "опыт|экзамен|поездка|ответственность", "работа"],
    ["g", 1, 0, "<span lang='de'>Wenn ich Zeit hätte, ___ ich dich besuchen.</span>", "würde|werde|wurde|wäre", "Konjunktiv II"],
    ["g", 1, 0, "<span lang='de'>Das ist der Mann, ___ ich gestern geholfen habe.</span>", "dem|den|der|dessen", "относительные местоимения"],
    ["r", 1, 0, "<p lang='de'>Obwohl es den ganzen Tag geregnet hat, war der Ausflug ein voller Erfolg.</p>Какой была поездка?", "очень удачной, несмотря на дождь|неудачной из-за дождя|её отменили из-за дождя|дождя не было", "чтение"],
    ["l", 1, 0, "", "Я жду не дождусь выходных.|Я рад, что выходные прошли.|Выходные были скучными.|Я работаю на выходных.", "sich freuen auf", "Ich freue mich auf das Wochenende."],
    ["v", 1, 1, "Что значит <b lang='de'>sich beschweren</b>?", "жаловаться|обременять|торопиться|отказываться", "возвратные глаголы"],
    ["v", 1, 1, "Что значит <b lang='de'>die Ausbildung</b>?", "профессиональное обучение|выставка|выход|исключение", "работа"],
    ["g", 1, 1, "<span lang='de'>Ich interessiere mich ___ Musik.</span>", "für|an|auf|über", "управление глаголов"],
    ["g", 1, 1, "<span lang='de'>Das Haus ___ 1900 gebaut.</span>", "wurde|wird|hat|ist worden", "Passiv"],
    ["r", 1, 1, "<p lang='de'>Wir suchen eine Aushilfe für das Wochenende. Erfahrung ist nicht nötig, aber Sie sollten freundlich und zuverlässig sein.</p>Что важно для работодателя?", "дружелюбие и надёжность|опыт работы|работа по будням|знание английского", "чтение"],
    ["l", 1, 1, "", "Можешь сказать, когда отходит поезд?|Поезд уже ушёл?|Где останавливается поезд?|Я опоздал на поезд.", "косвенный вопрос", "Kannst du mir sagen, wann der Zug abfährt?"],
    ["v", 2, 0, "Что значит <b lang='de'>die Voraussetzung</b>?", "предпосылка, условие|предположение|предсказание|переговоры", "абстрактная лексика"],
    ["v", 2, 0, "Что значит <b lang='de'>berücksichtigen</b>?", "учитывать|обвинять|наказывать|сопровождать", "глаголы"],
    ["g", 2, 0, "<span lang='de'>Wenn ich das gewusst ___, wäre ich gekommen.</span>", "hätte|wäre|würde|habe", "Konjunktiv II прошедшего"],
    ["g", 2, 0, "<span lang='de'>Er tut so, als ___ er alles.</span>", "wüsste|weiß|wusste|gewusst", "als ob"],
    ["r", 2, 0, "<p lang='de'>Die Studie zeigt zwar einen Zusammenhang zwischen Schlaf und Leistung, beweist aber keinen ursächlichen Effekt.</p>Что показывает исследование?", "связь есть, но причинность не доказана|сон доказанно повышает успеваемость|связи нет|сон вредит успеваемости", "чтение"],
    ["l", 2, 0, "", "Чем раньше начнём, тем лучше.|Начнём лучше попозже.|Мы начали слишком рано.|Неважно, когда начинать.", "je … desto", "Je früher wir anfangen, desto besser."],
    ["v", 2, 1, "Что значит <b lang='de'>die Herausforderung</b>?", "вызов, сложная задача|вызов врача|требование|выход", "абстрактная лексика"],
    ["v", 2, 1, "Что значит <b lang='de'>allerdings</b>?", "впрочем, однако|всё же нет|везде|всегда", "связки"],
    ["g", 2, 1, "<span lang='de'>Trotz ___ Regens gingen wir spazieren.</span>", "des|dem|den|der", "Genitiv"],
    ["g", 2, 1, "<span lang='de'>Der Brief muss bis morgen geschrieben ___.</span>", "werden|wird|worden|sein", "Passiv с модальным"],
    ["r", 2, 1, "<p lang='de'>Statt die Preise zu erhöhen, hat das Unternehmen beschlossen, Kosten in der Verwaltung zu senken.</p>Что решила компания?", "сократить расходы на управление вместо повышения цен|повысить цены|уволить всех сотрудников|закрыть производство", "чтение"],
    ["l", 2, 1, "", "Это зависит от обстоятельств.|Это уже пришло.|Это меня не касается.|Это точно.", "выражения", "Das kommt darauf an."],
    ["v", 3, 0, "Что значит <b lang='de'>nachvollziehen</b>?", "понять (ход мыслей), проследить|выполнить позже|наполнить снова|подражать", "абстрактная лексика"],
    ["v", 3, 0, "Что значит <b lang='de'>ausschlaggebend</b>?", "решающий|исключительный|выдающийся|отказной", "абстрактная лексика"],
    ["g", 3, 0, "<span lang='de'>___ ich das früher gewusst, hätte ich anders gehandelt.</span>", "Hätte|Wenn|Wäre|Würde", "условие без wenn"],
    ["g", 3, 0, "<span lang='de'>Die von der Regierung ___ Reform stößt auf Kritik.</span>", "geplante|planende|geplant|planen", "распространённое определение"],
    ["r", 3, 0, "<p lang='de'>Weit davon entfernt, das Problem zu lösen, hat die Maßnahme es eher verschärft.</p>Какой результат у меры?", "проблема скорее обострилась|проблема решена|мера ничего не изменила|меру отменили", "чтение"],
    ["l", 3, 0, "", "Это не моё дело.|Я не пью пиво.|Это не моё пиво.|Мне это не нравится.", "идиомы", "Das ist nicht mein Bier."],
    ["v", 3, 1, "Что значит <b lang='de'>zwangsläufig</b>?", "неизбежно|принудительно|случайно|охотно", "наречия"],
    ["v", 3, 1, "Что значит <b lang='de'>etwas in Kauf nehmen</b>?", "смириться с чем-то как с ценой|купить что-то|взять в аренду|продать дёшево", "выражения"],
    ["g", 3, 1, "<span lang='de'>Es wird behauptet, er ___ das Geld gestohlen.</span>", "habe|hat gehabt|hatte|haben", "Konjunktiv I"],
    ["g", 3, 1, "<span lang='de'>Je mehr man übt, ___ sicherer wird man.</span>", "desto|als|wie|so dass", "je … desto"],
    ["r", 3, 1, "<p lang='de'>Der Bericht räumt zwar Fortschritte ein, warnt jedoch davor, sich auf den Erfolgen auszuruhen.</p>Что советует доклад?", "не почивать на лаврах, несмотря на успехи|остановиться и отдохнуть|успехов нет|всё уже сделано", "чтение"],
    ["l", 3, 1, "", "Ты попал в самую точку.|Ты ударился головой.|Ты ошибся.|Ты забил гвоздь.", "идиомы", "Da hast du den Nagel auf den Kopf getroffen."],
    ["v", 4, 0, "Что значит <b lang='de'>lapidar</b>?", "краткий и сухой, лаконичный|каменный|ленивый|подробный", "редкая лексика"],
    ["v", 4, 0, "Что значит <b lang='de'>jemandem einen Bären aufbinden</b>?", "наврать, разыграть кого-то|помочь кому-то|напугать|связать кого-то", "идиомы"],
    ["g", 4, 0, "<span lang='de'>Sie sprach, als ___ nichts geschehen.</span>", "wäre|ist|war|sein", "als + Konjunktiv"],
    ["g", 4, 0, "<span lang='de'>Ungeachtet ___ Einwände wurde das Projekt genehmigt.</span>", "aller|allen|alle|allem", "Genitiv"],
    ["r", 4, 0, "<p lang='de'>Seine Kritik, so scharfsinnig sie im Einzelnen sein mag, verkennt den eigentlichen Kern des Problems.</p>Как автор оценивает критику?", "в деталях точная, но упускает суть|полностью верная|глупая во всём|слишком мягкая", "подтекст"],
    ["l", 4, 0, "", "Он почуял неладное.|Он приготовил жаркое.|Он проголодался.|Он сжёг ужин.", "идиомы", "Er hat den Braten gerochen."],
    ["v", 4, 1, "Что значит <b lang='de'>verklausuliert</b>?", "запутанно, витиевато сформулированный|запертый на ключ|простой и понятный|временный", "редкая лексика"],
    ["v", 4, 1, "Что значит <b lang='de'>etwas auf die lange Bank schieben</b>?", "откладывать в долгий ящик|сесть на скамейку|передать дело другому|растянуть удовольствие", "идиомы"],
    ["g", 4, 1, "<span lang='de'>Wie dem auch ___, wir müssen handeln.</span>", "sei|ist|wäre|sein", "устойчивые конструкции"],
    ["g", 4, 1, "<span lang='de'>Er bestritt, das Dokument jemals gesehen zu ___.</span>", "haben|sein|werden|hatten", "инфинитив прошедшего"],
    ["r", 4, 1, "<p lang='de'>Dass der Vorschlag auf wenig Gegenliebe stieß, dürfte niemanden überrascht haben.</p>Как приняли предложение?", "холодно, и это ожидаемо|с восторгом|все удивились отказу|его не обсуждали", "подтекст"],
    ["l", 4, 1, "", "Это очень жаль.|Это стыдно.|Это смешно.|Это неважно.", "выражения", "Das ist jammerschade."]
    ]
  },

  stages: [
    { name: "Основы (уровни 1–5)", label: "A1 (начало)", cefr: "A1", from: 1, to: 5 },
    { name: "Город и люди (уровни 6–10)", label: "A1 (уверенно)", cefr: "A1", from: 6, to: 10 }
  ],
  zeroLabel: "с нуля",
  bank: [
    ["v", 0, 0, "Что значит <b lang='de'>danke</b>?", "спасибо|пожалуйста|привет|извините", "приветствия"],
    ["v", 0, 0, "Что значит <b lang='de'>zwanzig</b>?", "20|12|2|200", "числа"],
    ["v", 0, 0, "Что значит <b lang='de'>der Schlüssel</b>?", "ключ|стол|сумка|часы", "вещи"],
    ["g", 0, 0, "<span lang='de'>Ich ___ aus Kasachstan.</span>", "komme|kommst|kommt|kommen", "правильные глаголы"],
    ["g", 0, 0, "<span lang='de'>Wie ___ Sie?</span>", "heißen|heißt|heiße|heiß", "du и Sie"],
    ["g", 0, 0, "<span lang='de'>___ Lampe</span>", "die|der|das|ein", "артикли"],
    ["g", 0, 0, "<span lang='de'>Das ist ___ Handy, das ist ein Buch.</span>", "kein|nicht|keine|nein", "nicht и kein"],
    ["r", 0, 0, "<p lang='de'>Hallo! Ich heiße Lukas. Ich bin zweiundzwanzig Jahre alt und wohne in Graz.</p>Сколько лет Лукасу?", "22|20|12|не сказано", "о себе"],
    ["l", 0, 0, "", "Очень приятно.|До свидания.|Как дела?|Спасибо.", "приветствия", "Freut mich."],
    ["l", 0, 0, "", "2:30|3:30|2:15|3:15", "время", "Es ist halb drei."],
    ["v", 0, 1, "Что значит <b lang='de'>tschüss</b>?", "пока|привет|спасибо|пожалуйста", "приветствия"],
    ["v", 0, 1, "Что значит <b lang='de'>heute</b>?", "сегодня|завтра|вчера|сейчас", "время"],
    ["v", 0, 1, "Что значит <b lang='de'>das Buch</b>?", "книга|тетрадь|ручка|часы", "вещи"],
    ["g", 0, 1, "<span lang='de'>Wir ___ Studenten.</span>", "sind|seid|ist|bin", "sein"],
    ["g", 0, 1, "<span lang='de'>Ich ___ neunzehn Jahre alt.</span>", "bin|habe|heiße|ist", "возраст"],
    ["g", 0, 1, "<span lang='de'>Der Kurs beginnt ___ neun Uhr.</span>", "um|am|im|an", "время: um и am"],
    ["g", 0, 1, "<span lang='de'>das Buch → zwei ___</span>", "Bücher|Buchs|Buche|Büche", "множественное число"],
    ["r", 0, 1, "<p lang='de'>Morgen ist Montag. Am Montag habe ich um vier einen Termin.</p>Когда встреча?", "в понедельник в 16:00|сегодня в 16:00|в понедельник в 4 утра|не сказано", "встречи"],
    ["l", 0, 1, "", "Откуда ты?|Где ты живёшь?|Как тебя зовут?|Сколько тебе лет?", "вопросы", "Woher kommst du?"],
    ["l", 0, 1, "", "47|74|407|57", "числа", "siebenundvierzig"],
    // Этап 2: уровни 6–10 · вариант A
    ["v", 1, 0, "Что значит <b lang='de'>die Geschwister</b>?", "братья и сёстры|родители|дети|бабушка и дедушка", "семья"],
    ["v", 1, 0, "Что значит <b lang='de'>leider</b>?", "к сожалению|конечно|часто|охотно", "умения"],
    ["g", 1, 0, "<span lang='de'>Mein Geburtstag ist ___ Mai.</span>", "im|am|um|in", "даты"],
    ["g", 1, 0, "<span lang='de'>Das sind ___ Eltern.</span>", "meine|mein|meinen|meiner", "притяжательные"],
    ["g", 1, 0, "<span lang='de'>Ich möchte ___ Apfel.</span>", "einen|ein|eine|einem", "Akkusativ"],
    ["g", 1, 0, "<span lang='de'>Er ___ gut kochen.</span>", "kann|kannt|kannst|können", "können"],
    ["g", 1, 0, "<span lang='de'>Sie ___ gern Romane.</span>", "liest|lest|lesen|liesst", "глаголы с меняющейся гласной"],
    ["r", 1, 0, "<p lang='de'>Heute Abend kann ich leider nicht. Ich muss Deutsch lernen. Aber am Samstag habe ich Zeit.</p>Когда у автора есть время?", "в субботу|сегодня вечером|в воскресенье|не сказано", "договорённости"],
    ["l", 1, 0, "", "Когда у тебя день рождения?|Сколько тебе лет?|Где ты живёшь?|Когда концерт?", "даты", "Wann hast du Geburtstag?"],
    ["l", 1, 0, "", "Мне нужно молоко и хлеб.|Мне нравится молоко.|У меня нет хлеба.|Сколько стоит хлеб?", "покупки", "Ich brauche Milch und Brot."],
    // Этап 2 · вариант B
    ["v", 1, 1, "Что значит <b lang='de'>die Freizeit</b>?", "свободное время|работа|выходные|отпуск", "хобби"],
    ["v", 1, 1, "Что значит <b lang='de'>kosten</b>?", "стоить|покупать|готовить|нуждаться", "покупки"],
    ["g", 1, 1, "<span lang='de'>Das Konzert ist am ___ Juni. (3.)</span>", "dritten|dreiten|dritte|drei", "даты"],
    ["g", 1, 1, "<span lang='de'>Anna und ___ Bruder.</span>", "ihr|sein|ihre|seine", "притяжательные"],
    ["g", 1, 1, "<span lang='de'>Ich brauche ___ Käse.</span>", "keinen|kein|keine|nicht", "Akkusativ"],
    ["g", 1, 1, "<span lang='de'>Heute ___ ich arbeiten.</span>", "muss|musst|müssen|ich muss", "müssen"],
    ["g", 1, 1, "<span lang='de'>Er ___ gern Fahrrad.</span>", "fährt|fahrt|fährst|fahren", "глаголы с меняющейся гласной"],
    ["r", 1, 1, "<p lang='de'>Meine Schwester Dana studiert in Wien. Mein Bruder ist verheiratet und hat eine Tochter.</p>Где учится сестра?", "в Вене|в Берлине|в Алматы|не сказано", "семья"],
    ["l", 1, 1, "", "Ты умеешь плавать?|Ты любишь плавать?|Ты часто плаваешь?|Где ты плаваешь?", "умения", "Kannst du schwimmen?"],
    ["l", 1, 1, "", "Я больше люблю танцевать.|Я не люблю танцевать.|Я часто танцую.|Я умею танцевать.", "хобби", "Ich tanze lieber."]
  ]
};

/* ==== dialects-de ==== */
(function (DE) {
  DE.flagId = "de";
  DE.dialects = [
    { id: "uk", flag: "de", name: "Немецкий Германии", short: "вариант Германии", region: "Германия · Берлин, Гамбург, Мюнхен · по нему написаны учебники",
      desc: "<p>-ig в конце — мягкое «ихь»: <b>zwanzig</b> /ˈtsvantsɪç/. Приветствия: <b>Hallo, Guten Tag, Tschüss</b>. Слова: Januar, Kartoffel, Tomate.</p><p class='notice-small'>Подойдёт для учёбы и работы в Германии, экзаменов Goethe и telc. Голос для этого варианта есть почти на всех устройствах.</p>",
      sample: "Guten Tag! Wie geht es Ihnen?", words: ["zwanzig", "China", "tschüss"] },
    { id: "us", flag: "at", name: "Австрийский немецкий", short: "австрийский", region: "Австрия · Вена, Зальцбург, Грац (похоже говорят и в Баварии)",
      desc: "<p>-ig в конце — «ик»: <b>zwanzig</b> /ˈtsvantsɪk/; China — «кина». Приветствия: <b>Grüß Gott, Servus, Baba</b>. Слова: Jänner, Erdapfel, Paradeiser.</p><p class='notice-small'>Подойдёт для жизни и учёбы в Австрии и экзамена ÖSD. Австрийский голос есть не на всех устройствах — тогда прозвучит голос Германии.</p>",
      sample: "Grüß Gott! Wie geht es Ihnen?", words: ["zwanzig", "China", "Servus"] }
  ];
  DE.dialectNote = "<p>Грамматика и письмо в Германии и Австрии почти одинаковые, литературный немецкий понимают везде. В уроках основа — Германия, а австрийские слова и выражения даны с пометкой. О Швейцарии — в разделе «Звуки и чтение».</p>";

  // ---------- Цели обучения для личной программы ----------
  DE.lessonMin = 40;
  DE.courseTotal = 30;
  DE.goalTitles = [];
  DE.b1.slice(0, 3).forEach(function (m, mi) { m[4].forEach(function (t, i) { DE.goalTitles.push([mi * 10 + i + 1, t]); }); });
  DE.goalOrder = ["travel", "study", "work", "life", "people", "exam", "self"];
  DE.goals = {
    travel: { extra: [["#speech", "Разговорная речь и сленг"], ["#listen", "Аудирование"], ["#sounds", "Звуки и чтение"]] },
    study: { hint: "Учёба в Германии или Австрии, языковой курс, вуз", extra: [["#hw", "Домашние задания"], ["#grammar", "Грамматика"], ["#formal", "Du и Sie"]] },
    work: { extra: [["#formal", "Вежливый немецкий: du и Sie"], ["#hw", "Домашние задания"], ["#next", "Модули «Практика» и «Этикет и работа»"]] },
    life: { hint: "Переезд: квартира, врач, банк, документы, ведомства", extra: [["#speech", "Разговорная речь"], ["#listen", "Аудирование"], ["#formal", "Du и Sie"]] },
    people: { extra: [["#speech", "Разговорная речь и сленг"], ["#listen", "Аудирование"], ["#cards", "Карточки"]] },
    exam: { hint: "Goethe-Zertifikat, telc, ÖSD, A1 для визы", extra: [["#ielts", "Подготовка к Goethe-Zertifikat"], ["#hw", "Домашние задания"], ["#grammar", "Грамматика"]] },
    self: { extra: [["#media", "Видео и аудирование"], ["#speech", "Сленг"], ["#cards", "Карточки"]] }
  };
})(window.DE);
