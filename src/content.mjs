// Single source of truth for the site. Text that differs by language is t(en, pl).
// Talks are in talks.json (language-neutral; places and labels are translated in strings.mjs).
export const t = (en, pl) => ({ en, pl });

export const site = {
  name: "Marcin Moskała",
  linkedin: "https://www.linkedin.com/in/marcin-moskala/",
  domains: { en: "https://marcinmoskala.com", pl: "https://marcinmoskala.pl" },
  portrait: "/static/img/portrait.jpg",
  social: [
    { name: "kt.academy", url: "https://kt.academy" },
    { name: "GitHub", url: "https://github.com/MarcinMoskala" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/marcin-moskala/" },
    { name: "X", url: "https://x.com/marcinmoskala" },
  ],
};

export const books = {
  ek: { name: "Effective Kotlin", url: "https://kt.academy/book/effectivekotlin", cover: "/static/img/books/ek.jpg" },
  kc: { name: "Kotlin Coroutines: Deep Dive", url: "https://kt.academy/book/coroutines", cover: "/static/img/books/kc.jpg" },
  ke: { name: "Kotlin Essentials", url: "https://kt.academy/book/kotlin_essentials", cover: "/static/img/books/ke.jpg" },
  fk: { name: "Functional Kotlin", url: "https://kt.academy/book/functional_kotlin", cover: "/static/img/books/fk.jpg" },
  ak: { name: "Advanced Kotlin", url: "https://kt.academy/book/advanced_kotlin", cover: "/static/img/books/ak.jpg" },
  js: { name: "JavaScript od podstaw", url: "https://kt.academy/pl/book/js", cover: "/static/img/books/js.jpg", lang: "pl" },
  py: { name: "Python od podstaw", url: "https://kt.academy/pl/book/py", cover: "/static/img/books/py.jpg", lang: "pl" },
  pyua: { name: "Python з нуля", url: "https://kt.academy/ua/book/py", cover: "/static/img/books/pyua.jpg", lang: "uk" },
  awdk: { name: "Android Development with Kotlin", url: "https://www.oreilly.com/library/view/-/9781787123687/", cover: "/static/img/books/awdk.jpg" },
};

// Books shown on the home page shelf, per language.
export const shelf = { en: ["ek", "kc", "ke", "fk", "ak"], pl: ["py", "js", "ek", "kc", "ke"] };

export const about = {
  subtitle: t("Software architect, teacher and author of popular books.",
              "Architekt oprogramowania, nauczyciel i autor popularnych książek."),
  bio: t(
    [
      `I am a practising programmer, currently a software architect at Bank Pekao. Building real systems is what everything else I do grows out of.`,
      `I write books. Developers around the world learn from <a href="https://kt.academy/book/effectivekotlin"><cite>Effective Kotlin</cite></a> and <a href="https://kt.academy/book/coroutines"><cite>Kotlin Coroutines: Deep Dive</cite></a>, my books on Kotlin, the main language for building Android apps. For complete beginners, I wrote <a href="https://kt.academy/pl/book/js" lang="pl"><cite>JavaScript od podstaw</cite></a> and <a href="https://kt.academy/pl/book/py" lang="pl"><cite>Python od podstaw</cite></a> in Polish. I also write beyond programming, about critical thinking and stoicism.`,
      `I teach. I run workshops for developer teams at companies around the world and have spoken over 100 times, at conferences such as KotlinConf and droidcon. That work grew into <a href="https://kt.academy">kt.academy</a>, the training company I founded, today an official training partner of JetBrains, the creators of Kotlin.`,
      `I believe knowledge should be passed on. Through <a href="/projects/#podaj-dalej" lang="pl">Podaj Dalej Programowanie</a> I have given away over 3,000 books to people who want to start programming, and I make free games and cheat sheets for developers.`,
    ],
    [
      `Jestem aktywnym programistą, obecnie architektem oprogramowania w Banku Pekao. Z budowania prawdziwych systemów wyrasta wszystko inne, czym się zajmuję.`,
      `Piszę książki. Z <a href="https://kt.academy/book/effectivekotlin"><cite>Effective Kotlin</cite></a> i <a href="https://kt.academy/book/coroutines"><cite>Kotlin Coroutines: Deep Dive</cite></a> uczą się programiści na całym świecie. To moje książki o Kotlinie, głównym języku do tworzenia aplikacji na Androida. Dla osób, które zaczynają od zera, napisałem <a href="https://kt.academy/pl/book/js"><cite>JavaScript od podstaw</cite></a> i <a href="https://kt.academy/pl/book/py"><cite>Python od podstaw</cite></a>. Piszę też nie tylko o programowaniu, ale także o krytycznym myśleniu i stoicyzmie.`,
      `Uczę. Prowadzę warsztaty dla zespołów programistów w firmach na całym świecie i wystąpiłem ponad 100 razy, m.in. na KotlinConf i droidconach. Z tej pracy wyrosła <a href="https://kt.academy">kt.academy</a>, firma szkoleniowa, którą założyłem, dziś oficjalny partner szkoleniowy JetBrains, twórców Kotlina.`,
      `Wierzę, że wiedzę trzeba podawać dalej. W akcji <a href="/projects/#podaj-dalej">Podaj Dalej Programowanie</a> rozdałem ponad 3000 książek osobom, które chcą zacząć programować, a za darmo udostępniam gry i ściągawki dla programistów.`,
    ],
  ),
  contact: t(
    `Looking for a workshop for your team? See <a href="https://kt.academy">kt.academy</a>. Want to invite me to a conference or a podcast? Message me on <a href="{linkedin}">LinkedIn</a>.`,
    `Szukasz warsztatów dla zespołu? Zajrzyj na <a href="https://kt.academy">kt.academy</a>. Chcesz zaprosić mnie na konferencję albo do podcastu? Napisz do mnie na <a href="{linkedin}">LinkedInie</a>.`,
  ),
};

// Game pages: /games/ (list) and /games/<slug>/. `stores` links are null until the app is published
// there (the page then says "soon"). `web` is the playable browser version.
export const games = [
  { slug: "bystrzak", theme: ["#4b34b8", "#241a5c"], name: "Bystrzak", lang: "pl", cover: "/static/img/projects/games/bystrzak.jpg", shots: 4,
    ages: t("ages 2–7", "2–7 lat"),
    title: t("Bystrzak: learning game for kids (numbers, letters, animals)", "Bystrzak: gra edukacyjna dla dzieci (liczby, litery, zwierzątka)"),
    tagline: t("A calm learning game for children aged 2–7: numbers, letters, animals and first words.",
               "Spokojna gra dla dzieci w wieku 2–7 lat: liczby, litery, zwierzątka i pierwsze słowa."),
    summary: t("Bystrzak teaches small children numbers, letters, animals and first words. A little star speaks every instruction, so no reading is needed. No ads, accounts or countdown timers.",
               "Bystrzak uczy małe dzieci liczb, liter, zwierzątek i pierwszych słów. Mała gwiazdka czyta każde polecenie, więc nie trzeba umieć czytać. Bez reklam, kont i odliczania czasu."),
    web: "https://marcinmoskala.com/bystrzak/", ios: null, android: "https://play.google.com/store/apps/details?id=com.marcinmoskala.bystrzak",
    idea: t(
      [`Bystrzak is a learning game for young children who cannot read yet. A little star says what to look for, in a warm, unhurried voice, and the child taps the right tile. Every instruction is spoken aloud, in Polish or in English.`,
       `The game follows the child. It tracks every item separately, mixes new things with review and keeps the difficulty near 80% correct answers. After a mistake the voice says what was tapped and asks again; after another one, a hint appears. Things not practised for a while come back.`],
      [`Bystrzak to gra edukacyjna dla małych dzieci, które jeszcze nie czytają. Mała gwiazdka mówi, czego szukać, ciepłym, spokojnym głosem, a dziecko dotyka odpowiedniego kafla. Każde polecenie jest czytane na głos, po polsku albo po angielsku.`,
       `Gra dopasowuje się do dziecka. Pamięta wyniki osobno dla każdej pozycji, przeplata nowe rzeczy z powtórkami i dobiera trudność tak, by dziecko trafiało w około 80% przypadków. Po pomyłce głos mówi, co zostało wskazane, i ponawia pytanie, a po kolejnej pojawia się podpowiedź. Rzeczy dawno niećwiczone wracają do powtórki.`]),
    insideTitle: t("What children practise", "Czego dzieci się uczą"),
    inside: t(
      [`<b>Ages 2–3:</b> animals and the sounds they make, everyday things, colours.`,
       `<b>Ages 4–5:</b> numbers from −10 to 20, capital and lower-case letters, the first letter of a word, writing simple words.`,
       `<b>Ages 6–7:</b> addition and multiplication up to 10, with dots that show what a sum means.`],
      [`<b>2–3 lata:</b> zwierzątka i ich odgłosy, codzienne rzeczy, kolory.`,
       `<b>4–5 lat:</b> liczby od −10 do 20, duże i małe litery, pierwsza litera słowa, pisanie prostych słów.`,
       `<b>6–7 lat:</b> dodawanie i mnożenie do 10, z kropkami, które pokazują, co znaczy działanie.`]),
    facts: t(
      [`No ads, purchases, accounts, leaderboards or countdown timers. Parents can set a play-time limit. Works offline.`,
       `Each child has a profile (name, picture, age range, language) and their own progress, kept on the device.`,
       `Only anonymous statistics are sent, nothing about the child. A parents' corner, behind a parental gate, lets you tell me what to improve. See the <a href="/privacy-policy/">privacy policy</a>.`],
      [`Bez reklam, zakupów, kont, rankingów i odliczania czasu. Rodzic może ustawić limit czasu gry. Działa bez internetu.`,
       `Każde dziecko ma profil (imię, obrazek, przedział wieku, język) i własny postęp, zapisany na urządzeniu.`,
       `Wysyłane są tylko anonimowe statystyki, nic o dziecku. W kąciku dla rodziców, za blokadą rodzicielską, możesz napisać, co ulepszyć. Zobacz <a href="/privacy-policy/">politykę prywatności</a>.`]),
    shotAlts: t(["Choosing a challenge", "Meeting a new thing", "A question with tiles to tap", "Writing a word"],
                ["Wybór wyzwania", "Poznawanie nowej rzeczy", "Pytanie z kaflami do dotknięcia", "Pisanie słowa"]) },

  { slug: "kto-zajrzal", landscape: true, theme: ["#9fd6ff", "#7cc47a"], name: t("Who Peeked?", "Kto zajrzał?"), altName: t("Kto zajrzał?", "Who Peeked?"), cover: "/static/img/projects/games/kto-zajrzal.jpg", shots: 4,
    ages: t("ages 2–7", "2–7 lat"),
    title: t("Who Peeked?: logic and critical thinking game for kids", "Kto zajrzał?: gra logiczna o myśleniu krytycznym dla dzieci"),
    tagline: t("A game for children aged 2–7 about how we know what we know: whom should you believe?",
               "Gra dla dzieci w wieku 2–7 lat o tym, skąd wiemy to, co wiemy: komu warto wierzyć?"),
    summary: t("Something is hidden in a chest, and the animals disagree about what. A game that teaches small children whom to believe: who looked, who slept, who only heard it from someone.",
               "W skrzyni coś się chowa, a zwierzątka nie zgadzają się, co. Gra, która uczy małe dzieci, komu wierzyć: kto zajrzał, kto spał, a kto tylko coś usłyszał."),
    web: "https://marcinmoskala.com/kto-zajrzal/", ios: "https://apps.apple.com/app/who-peeked-kids-logic-game/id6845455968", android: "https://play.google.com/store/apps/details?id=com.marcinmoskala.ktozajrzal",
    idea: t(
      [`Something is hidden in a chest in the meadow. The Bear says it is a ball. The Fox says it is a duck. But the Bear was asleep! Who really looked, and whom is it wise to believe?`,
       `The child watches a short scene, listens to the animals and chooses whom to believe. Then the chest opens, and a calm narrator explains why one animal knew and another was only guessing. It is a first, playful lesson in critical thinking.`],
      [`W skrzyni na polanie coś się chowa. Miś mówi, że piłka. Lis mówi, że kaczuszka. Ale Miś przecież spał! Kto naprawdę zajrzał i komu warto uwierzyć?`,
       `Dziecko ogląda krótką scenkę, słucha zwierzątek i wybiera, komu uwierzyć. Potem skrzynia się otwiera, a narratorka spokojnie tłumaczy, dlaczego ktoś wiedział, a ktoś tylko zgadywał. To pierwsza, zabawna lekcja krytycznego myślenia.`]),
    insideTitle: t("What it teaches", "Czego uczy"),
    inside: t(
      [`Who saw it, and who was asleep or looking the other way.`,
       `“I heard it from someone” is not the same as “I saw it myself”.`,
       `The majority can be wrong too.`,
       `Someone could be right yesterday, while today the chest holds something else.`,
       `Sometimes nobody knows, and the best thing is to check for yourself.`],
      [`Kto widział, a kto spał albo patrzył w inną stronę.`,
       `„Słyszałem od kogoś” to nie to samo co „sam widziałem”.`,
       `Większość też może się mylić.`,
       `Ktoś mógł mieć rację wczoraj, a dziś w skrzyni jest już coś innego.`,
       `Czasem nikt nie wie i najlepiej samemu sprawdzić.`]),
    facts: t(
      [`44 kinds of puzzles, from the simplest to rumours, swaps, two chests and little fibs. Good answers unlock the next levels.`,
       `Spoken aloud in English or Polish, each animal with its own voice. No reading needed.`,
       `No ads, purchases, accounts or countdown timers. Parents can set a play-time limit. Works offline. Only anonymous statistics are sent, never names. See the <a href="/privacy-policy/">privacy policy</a>.`],
      [`44 rodzaje zagadek, od najprostszych po plotki, zamiany, dwie skrzynie i drobne kłamstewka. Dobre odpowiedzi otwierają kolejne poziomy.`,
       `Wszystko nagrane po polsku albo po angielsku, każde zwierzątko ma własny głos. Bez czytania.`,
       `Bez reklam, zakupów, kont i odliczania czasu. Rodzic może ustawić limit czasu gry. Działa bez internetu. Wysyłane są tylko anonimowe statystyki, bez imion. Zobacz <a href="/privacy-policy/">politykę prywatności</a>.`]),
    shotAlts: t(["Whom do you believe?", "Peeking into the chest", "A swap puzzle", "A night scene"],
                ["Komu uwierzyć?", "Zaglądanie do skrzyni", "Zagadka z podmianką", "Scena nocna"]) },

  { slug: "szachowy-ogrod", shotSize: [480, 848], theme: ["#e9efd8", "#9db98b"], name: t("Chess Garden", "Szachowy Ogród"), altName: t("Szachowy Ogród", "Chess Garden"), cover: "/static/img/projects/games/szachowy-ogrod.jpg", shots: 4,
    ages: t("ages 3–4", "3–4 lata"),
    title: t("Chess Garden: first chess game for small kids", "Szachowy Ogród: pierwsza gra w szachy dla małych dzieci"),
    tagline: t("A first chess game for children aged 3–4, made for a parent and a child to play together.",
               "Pierwsza gra w szachy dla dzieci w wieku 3–4 lat, stworzona do wspólnej zabawy rodzica z dzieckiem."),
    summary: t("A little garden, a few chess pieces and a flower at the end of every path. Children learn how the pieces look and move, without reading.",
               "Mały ogród, kilka bierek i kwiatek na końcu każdej ścieżki. Dzieci uczą się, jak wyglądają i jak chodzą bierki, bez czytania."),
    web: "https://marcinmoskala.com/szachowy-ogrod/", ios: "https://apps.apple.com/app/chess-garden-for-kids/id6845895438", android: "https://play.google.com/store/apps/details?id=com.marcinmoskala.chessgarden",
    idea: t(
      [`A little garden, a few chess pieces and a flower waiting at the end of the path. Chess Garden is a first chess game for children aged 3 to 4, made for a parent and a child to play together.`,
       `The child meets the rook, bishop, king, queen, knight and pawn by their shapes, then learns how each of them moves: first by watching, then by trying. Every move ends at a flower, so every success is a small celebration.`],
      [`Mały ogród, kilka szachowych bierek i kwiatek czekający na końcu ścieżki. Szachowy Ogród to pierwsza gra w szachy dla dzieci w wieku 3–4 lat, stworzona do wspólnej zabawy rodzica z dzieckiem.`,
       `Dziecko poznaje wieżę, gońca, króla, hetmana, skoczka i pionka po kształtach, a potem uczy się ich ruchów: najpierw patrzy, potem próbuje samo. Każdy ruch kończy się przy kwiatku, więc każdy sukces to małe święto.`]),
    insideTitle: t("Seven chapters, one gentle path", "Siedem rozdziałów, jedna łagodna ścieżka"),
    inside: t(
      [`<b>Meet the pieces:</b> find the right piece among two or three cards.`,
       `<b>First moves:</b> watch a piece go, then make the same move.`,
       `<b>Little trips:</b> take every piece to a flower, with stops on the way.`,
       `<b>I can do it myself:</b> the dots hide and the child finds the way from memory.`,
       `<b>Short paths, first check, double attack:</b> reach the flower in two or three moves, attack the king, and fork two targets with one jump of the knight.`],
      [`<b>Poznajemy bierki:</b> odnajdź właściwą bierkę wśród dwóch lub trzech kart.`,
       `<b>Pierwsze ruchy:</b> popatrz, jak jedzie bierka, i zrób taki sam ruch.`,
       `<b>Małe wyprawy:</b> zaprowadź każdą bierkę do kwiatka, z przystankami po drodze.`,
       `<b>Umiem samodzielnie:</b> kropki się chowają, a dziecko szuka drogi z pamięci.`,
       `<b>Krótkie ścieżki, pierwszy szach, podwójny atak:</b> dojdź do kwiatka w dwóch lub trzech ruchach, zaatakuj króla i jednym skokiem skoczka zaatakuj dwa cele.`]),
    facts: t(
      [`A friendly narrator says everything aloud, in English or Polish. No reading needed.`,
       `Every child has their own garden: a profile with a name and a favourite piece, with separate progress.`,
       `No ads, purchases, accounts or countdown timers. Works offline once installed. The browser version only counts visits, anonymously, and sends nothing about the child. See the <a href="/privacy-policy/#en-szachowy-ogrod">privacy policy</a>.`],
      [`Przyjazna lektorka mówi wszystko na głos, po polsku albo po angielsku. Bez czytania.`,
       `Każde dziecko ma własny ogród: profil z imieniem i ulubioną bierką oraz osobny postęp.`,
       `Bez reklam, zakupów, kont i odliczania czasu. Po zainstalowaniu działa bez internetu. Wersja w przeglądarce tylko anonimowo liczy wejścia i nie wysyła niczego o dziecku. Zobacz <a href="/privacy-policy/#szachowy-ogrod">politykę prywatności</a>.`]),
    shotAlts: t(["The queen's trip: the dots show where she can go", "One color only: the bishop walks the diagonals to a flower", "Hopping through the meadow: the knight jumps to a flower", "Double attack: one jump of the knight attacks the king and the rook"],
                ["Wyprawa hetmana: kropki pokazują, dokąd może iść", "Goniec chodzi po przekątnych do kwiatka", "Skoki przez łąkę: skoczek skacze do kwiatka", "Podwójny atak: jeden skok skoczka atakuje króla i wieżę"]) },

  { slug: "polytopia-trainer", theme: ["#1c2a55", "#080c1c"], name: "Polytopia Trainer", lang: "en", cover: "/static/img/projects/polytopia-trainer.jpg", shots: 4,
    video: "/static/video/games/polytopia-trainer/two-knights-zoom.mp4", poster: "/static/video/games/polytopia-trainer/two-knights-zoom.jpg",
    ages: t("free fan project", "darmowy projekt fanowski"),
    title: t("Polytopia Trainer: puzzles that make you better at The Battle of Polytopia", "Polytopia Trainer: zagadki, które uczą grać w The Battle of Polytopia"),
    tagline: t("Short puzzles that train the tactics of the strategy game The Battle of Polytopia.",
               "Krótkie zagadki, które ćwiczą taktykę gry strategicznej The Battle of Polytopia."),
    summary: t("133 short puzzles for The Battle of Polytopia players: economy, combat and naval combat. An unofficial fan project, published with the permission of Midjiwan AB.",
               "133 krótkie zagadki dla graczy The Battle of Polytopia: ekonomia, walka i walka morska. Nieoficjalny projekt fanowski, opublikowany za zgodą Midjiwan AB."),
    web: "https://polytopia-trainer.marcinmoskala.com", ios: "https://apps.apple.com/app/polytopia-trainer-fan-puzzles/id6840116291", android: null,
    idea: t(
      [`Instead of learning from lost games, you practise on short puzzles. Every level gives you a small map, a clear goal and a limited number of turns, and you look for a plan that gets there. That trains the single decisions that settle real games.`,
       `Any plan that reaches the goal counts, and every level is checked to be solvable. When you are stuck there are hints, and you can undo a move or restart at any time.`],
      [`Zamiast uczyć się na przegranych partiach, ćwiczysz na krótkich zagadkach. Każdy poziom daje małą mapę, jasny cel i ograniczoną liczbę tur, a ty szukasz planu, który do niego prowadzi. Tak trenujesz pojedyncze decyzje, które rozstrzygają prawdziwe partie.`,
       `Liczy się każdy plan, który osiąga cel, a każdy poziom jest sprawdzony, że da się go rozwiązać. Gdy utkniesz, masz podpowiedzi, a ruch możesz cofnąć lub zacząć poziom od nowa w każdej chwili.`]),
    insideTitle: t("Three learning paths, 133 levels", "Trzy ścieżki nauki, 133 poziomy"),
    inside: t(
      [`<b>Economy (39 levels):</b> grow your cities with resources, buildings and technologies, for as many stars as possible.`,
       `<b>Combat (64 levels):</b> tactics on a small map: moves, attacks and capturing cities.`,
       `<b>Naval combat (30 levels):</b> Rafts, Scouts, Rammers and Bombers: win on the water and from the water.`],
      [`<b>Ekonomia (39 poziomów):</b> rozwijaj miasta: surowce, budynki i technologie, żeby zdobyć jak najwięcej gwiazdek.`,
       `<b>Walka (64 poziomy):</b> taktyka na małej mapie: ruchy, ataki i zdobywanie miast.`,
       `<b>Walka morska (30 poziomów):</b> tratwy, zwiadowcy, taranowce i bombowce: wygrywaj na wodzie i z wody.`]),
    facts: t(
      [`All levels are open from the start. Progress is saved on the device; optional sign-in syncs it across devices.`,
       `A level editor lets you build your own puzzles and share them by link.`,
       `No ads, no purchases. The interface is in English.`,
       `Unofficial fan project, not developed by Midjiwan AB. All rights to The Battle of Polytopia® belong to Midjiwan AB. Published with their permission.`],
      [`Wszystkie poziomy są otwarte od początku. Postęp zapisuje się na urządzeniu; opcjonalne logowanie przenosi go na inne urządzenia.`,
       `Edytor poziomów pozwala tworzyć własne zagadki i udostępniać je linkiem.`,
       `Bez reklam i zakupów. Interfejs jest po angielsku.`,
       `Nieoficjalny projekt fanowski, niebędący produktem Midjiwan AB. Wszelkie prawa do The Battle of Polytopia® należą do Midjiwan AB. Opublikowano za ich zgodą.`]),
    shotAlts: t(["An economy level", "A combat level", "The learning paths", "The menu"],
                ["Poziom ekonomii", "Poziom walki", "Ścieżki nauki", "Menu"]) },
];


// Projects page: more important cards first; the page shows two cards per row, so neighbours
// (1–2, 3–4, …) are paired to have descriptions of similar length.
// A card has an image, a fan of book covers or overlapping game screenshots (shots, each a link);
// links are optional extra links under the text.
export const projects = {
  featured: [
    { id: "kt-academy", name: "kt.academy", url: "https://kt.academy", image: "/static/img/projects/ktacademy.jpg", meta: t("since 2017", "od 2017"),
      desc: t("My Kotlin training company and an official JetBrains training partner: workshops for teams, books, articles and a newsletter.",
              "Moja firma szkoleniowa z Kotlina, oficjalny partner szkoleniowy JetBrains: warsztaty dla zespołów, książki, artykuły i newsletter."),
      links: [
        { name: t("Workshops", "Warsztaty"), url: "https://kt.academy/workshop/coroutines" },
        { name: t("Articles", "Artykuły"), url: "https://kt.academy/article" },
      ] },
    { id: "cohort-courses", name: t("Cohort courses", "Kursy kohortowe"), image: "/static/img/projects/coroutines-mastery.jpg", meta: t("kt.academy", "kt.academy"),
      desc: t("Structured, live cohort courses that go deep on a single topic over several weeks, with weekly Q&A sessions.",
              "Zorganizowane, prowadzone na żywo kursy kohortowe, które przez kilka tygodni dogłębnie uczą jednego tematu, z cotygodniowymi sesjami Q&A."),
      links: [
        { name: "Coroutines Mastery", url: "https://coroutinesmastery.com/?utm_source=ktwebsite&utm_medium=main_button" },
        { name: "Kotlin Mastery", url: "https://kt.academy/kotlin-mastery" },
        { name: "Advanced Compose", url: "https://advancedcompose.com/?utm_source=ktwebsite&utm_medium=main_button" },
        { name: "Polished Compose", url: "https://www.polishedcompose.com/?utm_source=ktwebsite&utm_medium=main_button" },
      ] },
    { id: "kotlin-books", name: t("Kotlin for Developers books", "Książki z serii Kotlin for Developers"), url: "https://kt.academy/book", fan: ["ek", "kc", "ke", "fk", "ak"],
      meta: t("5 books", "5 książek"),
      desc: t("A series that takes you from the basics to advanced Kotlin. Effective Kotlin is also published in Polish by Helion, and Kotlin Coroutines in Turkish.",
              "Seria od podstaw do zaawansowanego Kotlina. Effective Kotlin wydał też po polsku Helion, a Kotlin Coroutines ukazało się po turecku."),
      bookLinks: true },
    { id: "od-podstaw", name: t("Programming from scratch", "Programowanie od podstaw"), fan: ["js", "py", "pyua"],
      meta: t("in Polish and Ukrainian", "po polsku i ukraińsku"),
      desc: t("Books for people who have never programmed: JavaScript and Python from zero. The Ukrainian edition was made to support Ukraine.",
              "Książki dla osób, które nigdy nie programowały: JavaScript i Python od zera. Wydanie ukraińskie powstało, by wesprzeć Ukrainę."),
      bookLinks: true },
    { id: "rarog", name: t("Raróg publishing house", "Wydawnictwo Raróg"), url: "https://www.wydawnictworarog.pl/", image: "/static/img/projects/rarog.jpg", meta: t("since 2019", "od 2019"),
      desc: t("My publishing house, for books that explain things in plain language and teach through practice. It sells them directly, in print and as e-books.",
              "Moje wydawnictwo. Wydaje książki, które tłumaczą prostym językiem i uczą przez praktykę, i sprzedaje je bezpośrednio, w druku i jako e-booki."),
      links: [
        { name: t("Catalogue", "Katalog"), url: "https://www.wydawnictworarog.pl/katalog" },
        { name: t("About", "O wydawnictwie"), url: "https://www.wydawnictworarog.pl/wydawnictwo" },
      ] },
    { id: "myslenie-krytyczne", name: t("Critical Thinking in Practice", "Myślenie krytyczne w praktyce"), url: "https://www.wydawnictworarog.pl/czytaj/myslenie-krytyczne", image: "/static/img/projects/myslenie-krytyczne.jpg", meta: t("online book, in Polish, early access", "książka online, wczesny dostęp"),
      desc: t("My book on critical thinking, read in the browser as short lessons. You answer questions, then compare your answers with mine. Some lessons are free.",
              "Moja książka do czytania w przeglądarce, w krótkich lekcjach. Odpowiadasz na pytania i porównujesz odpowiedzi z moimi. Część lekcji jest za darmo."),
      links: [
        { name: t("Start reading", "Zacznij czytać"), url: "https://www.wydawnictworarog.pl/czytaj/myslenie-krytyczne/wstep/poczatek" },
        { name: t("About the book", "O książce"), url: "https://www.wydawnictworarog.pl/myslenie-krytyczne" },
      ] },
    { id: "podaj-dalej", name: "Podaj Dalej Programowanie", image: "/static/img/projects/podajdalej.jpg", meta: "2021–2024",
      desc: t("“Pass on programming”: we gave away over 3,000 books for learning to program, to people starting out and to hospitals, libraries, schools and job centres. Every reader passes their copy on. In 2024 came a Ukrainian edition: 500 copies of “Python з нуля” handed out in Ukraine and Poland. Alongside it ran “Czwartki z programowaniem”, a lecture series with the student councils of SGH and the University of Warsaw.",
              "Rozdaliśmy ponad 3000 książek do nauki programowania osobom, które zaczynają, oraz szpitalom, bibliotekom, szkołom i urzędom pracy. Każdy czytelnik przekazuje swój egzemplarz dalej. W 2024 roku doszła edycja ukraińska: 500 egzemplarzy „Python з нуля” rozdawanych w Ukrainie i w Polsce. Równolegle prowadziliśmy „Czwartki z programowaniem”, cykl wykładów z samorządami studentów SGH i Uniwersytetu Warszawskiego."),
      links: [
        { name: t("1st edition: JavaScript (2021)", "Edycja 1: JavaScript (2021)"), url: "https://kt.academy/podajdalej" },
        { name: t("2nd edition: Python (2023)", "Edycja 2: Python (2023)"), url: "https://kt.academy/podajdalej2" },
        { name: t("Ukrainian edition: Python з нуля (2024)", "Edycja ukraińska: Python з нуля (2024)"), url: "https://kt.academy/pl/article/podaj-dalej-ua" },
      ] },
    { id: "open-source", name: "Open source", url: "https://github.com/MarcinMoskala", image: "/static/img/projects/github.jpg", meta: "GitHub",
      desc: t("Libraries from the days when Kotlin was arriving on Android, such as [ArcSeekBar](https://github.com/MarcinMoskala/ArcSeekBar), [ActivityStarter](https://github.com/MarcinMoskala/ActivityStarter) and [PreferenceHolder](https://github.com/MarcinMoskala/PreferenceHolder); [KtAcademyPortal](https://github.com/MarcinMoskala/KtAcademyPortal), one of the first Kotlin Multiplatform showcase apps; [Kotlin Coroutines Recipes](https://github.com/MarcinMoskala/kotlin-coroutines-recipes); and contributions to the JetBrains [KotlinConf app](https://github.com/JetBrains/kotlinconf-app).",
              "Biblioteki z czasów, gdy Kotlin wchodził na Androida, m.in. [ArcSeekBar](https://github.com/MarcinMoskala/ArcSeekBar), [ActivityStarter](https://github.com/MarcinMoskala/ActivityStarter) i [PreferenceHolder](https://github.com/MarcinMoskala/PreferenceHolder); [KtAcademyPortal](https://github.com/MarcinMoskala/KtAcademyPortal), jedna z pierwszych pokazowych aplikacji Kotlin Multiplatform; [Kotlin Coroutines Recipes](https://github.com/MarcinMoskala/kotlin-coroutines-recipes) oraz kontrybucje do [aplikacji KotlinConf](https://github.com/JetBrains/kotlinconf-app) od JetBrains.") },
    { id: "games", name: t("Kotlin games", "Gry Kotlinowe"), url: "https://game.kt.academy/?game=coroutines", image: "/static/img/games/coroutines.jpg", meta: t("free, in the browser", "za darmo, w przeglądarce"),
      desc: t("Short games that train you to read Kotlin: guess what the code will do before it runs, or find the bug hidden in it.",
              "Krótkie gry, które uczą czytać kod w Kotlinie: zgadnij, co zrobi kod, zanim się wykona, albo znajdź ukryty w nim błąd."),
      links: [
        { name: "Coroutines", url: "https://game.kt.academy/?game=coroutines" },
        { name: "Collections", url: "https://game.kt.academy/?game=collection-processing" },
        { name: "Modifiers", url: "https://game.kt.academy/?game=modifiers" },
        { name: "Flow", url: "https://game.kt.academy/?game=flow" },
        { name: "Dispatchers", url: "https://game.kt.academy/?game=dispatcher" },
        { name: "Coroutines Bug Hunter", url: "https://game.kt.academy/?game=coroutines-bug-hunter" },
        { name: "Compose Bug Hunter", url: "https://game.kt.academy/?game=compose-bug-hunter" },
      ] },
    { id: "kids-games", name: t("Games for kids", "Gry dla dzieci"), meta: t("free, in the browser and on Android", "za darmo, w przeglądarce i na Androidzie"),
      desc: t("Calm games for young children, with no ads: Bystrzak teaches numbers, letters and words, Kto zajrzał? whom to believe, and Szachowy Ogród the first steps in chess.",
              "Spokojne gry dla małych dzieci, bez reklam: Bystrzak uczy liczb, liter i słów, Kto zajrzał? tego, komu wierzyć, a Szachowy Ogród pierwszych kroków w szachach."),
      shots: [
        { name: "Bystrzak", url: "/games/bystrzak/", image: "/static/img/projects/games/bystrzak.jpg" },
        { name: t("Who Peeked?", "Kto zajrzał?"), url: "/games/kto-zajrzal/", image: "/static/img/projects/games/kto-zajrzal.jpg" },
        { name: t("Chess Garden", "Szachowy Ogród"), url: "/games/szachowy-ogrod/", image: "/static/img/projects/games/szachowy-ogrod.jpg" },
      ],
      links: [{ name: t("All games", "Wszystkie gry"), url: "/games/" }] },
    { id: "polytopia-trainer", name: "Polytopia Trainer", url: "/games/polytopia-trainer/", image: "/static/img/projects/polytopia-trainer.jpg", meta: t("free, in the browser and on iPhone", "za darmo, w przeglądarce i na iPhonie"),
      desc: t("Levels that train the tactics of the strategy game The Battle of Polytopia. An unofficial fan project, published with the permission of Midjiwan AB.",
              "Poziomy, które ćwiczą taktykę gry strategicznej The Battle of Polytopia. Nieoficjalny projekt fanowski, opublikowany za zgodą Midjiwan AB.") },
    { id: "cheat-sheets", name: "Kotlin Cheat Sheets", url: "https://cheat-sheet.kt.academy", image: "/static/img/projects/cheatsheets.jpg", meta: t("free PDFs", "darmowe PDF-y"),
      desc: t("One-page references for Kotlin Coroutines, Flow and Jetpack Compose.", "Jednostronicowe ściągawki z Kotlin Coroutines, Flow i Jetpack Compose."),
      links: [
        { name: "Coroutines", url: "https://cheat-sheet.kt.academy/coroutines" },
        { name: "Flow", url: "https://cheat-sheet.kt.academy/flow" },
        { name: t("Adopting Coroutines", "Wdrażanie Coroutines"), url: "https://cheat-sheet.kt.academy/adopting-kotlin-coroutines-a-practical-guide-for-managers" },
        { name: "Compose Essential", url: "https://cheat-sheet.kt.academy/compose8" },
        { name: "Compose Advanced", url: "https://cheat-sheet.kt.academy/advanced-compose09" },
      ] },
    { id: "android-development-with-kotlin", name: "Android Development with Kotlin", url: "https://www.oreilly.com/library/view/-/9781787123687/", fan: ["awdk"], meta: "2017 · Packt",
      desc: t("My first book, written with Igor Wojda when Kotlin was just arriving on Android.",
              "Moja pierwsza książka, napisana z Igorem Wojdą, gdy Kotlin dopiero wchodził na Androida.") },
  ],
};

// Talks offered to conference organizers (conf page).
export const offeredTalks = [
  { title: "Structured Concurrency: The Paradigm Shift", video: "https://www.youtube.com/watch?v=Sj0ooKlwmDo",
    desc: t("Why structured concurrency changes how we write concurrent code, and what it means in practice for Kotlin developers.",
            "Dlaczego structured concurrency zmienia sposób pisania kodu współbieżnego i co to oznacza w praktyce dla programistów Kotlina.") },
  { title: "Taming Asynchronous Beasts: Debugging and Performance Tuning in a Coroutine World", video: "https://www.youtube.com/watch?v=QTX5_JV4TVU",
    desc: t("How to debug, profile and speed up code built on Kotlin Coroutines.", "Jak debugować, profilować i przyspieszać kod oparty na Kotlin Coroutines.") },
  { title: "Mistakes You Make Using Kotlin Coroutines", video: "https://www.youtube.com/watch?v=fsvfv_CNY2w",
    desc: t("Common coroutine mistakes I see in real projects, and how to avoid them.", "Typowe błędy z coroutines, które widzę w prawdziwych projektach, i jak ich unikać.") },
  { title: "Kotlin Variance Modifiers", video: "https://vimeo.com/1115480340",
    desc: t("What in and out really mean, and the Covariant Nothing Object pattern.", "Co naprawdę znaczą in i out oraz wzorzec Covariant Nothing Object.") },
  { title: "Mastering Recomposition: Optimizing State Changes for Efficient UI",
    desc: t("How Compose decides what to recompose, and how to keep your UI fast.", "Jak Compose decyduje, co rekomponować, i jak utrzymać szybki interfejs.") },
];
