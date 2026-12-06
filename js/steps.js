(function () {
  const byId = {};
  (window.LESSONS || []).forEach((lesson) => {
    byId[lesson.id] = lesson;
  });

  window.COURSE_ORDER = [1, 7, 4, 2, 3, 6, 5, 8, 9];

  const wykres = `<figure>
    <svg class="figure" viewBox="0 0 680 390" role="img" aria-label="Wykres od x równego −2 do 4. Linia przez (−2, −1), (0, 0), (1, 2) i płasko do (4, 2).">
      <line class="axis" x1="56" y1="208" x2="656" y2="208" />
      <line class="axis" x1="296" y1="28" x2="296" y2="340" />
      <polyline class="plot" points="176,268 296,208 356,88 536,88" />
      <circle class="dot" cx="176" cy="268" r="5" />
      <circle class="dot" cx="296" cy="208" r="5" />
      <circle class="dot" cx="356" cy="88" r="5" />
      <circle class="dot" cx="536" cy="88" r="5" />
      <text x="96" y="292">(−2, −1)</text>
      <text x="312" y="236">(0, 0)</text>
      <text x="364" y="78">(1, 2)</text>
      <text x="500" y="78">(4, 2)</text>
      <text x="640" y="200">x</text>
      <text x="306" y="24">y</text>
    </svg>
  </figure>`;

  const tales = `<figure>
    <svg class="figure" viewBox="0 0 440 320" role="img" aria-label="Z punktu A wychodzą dwie proste. Na jednej B i C, na drugiej D i E. BD równoległe do CE.">
      <line class="edge" x1="190" y1="28" x2="40" y2="250" />
      <line class="edge" x1="190" y1="28" x2="360" y2="250" />
      <line class="edge" x1="107" y1="150" x2="283" y2="150" />
      <line class="edge" x1="40" y1="250" x2="360" y2="250" />
      <circle class="dot" cx="190" cy="28" r="4.5" />
      <circle class="dot" cx="107" cy="150" r="4.5" />
      <circle class="dot" cx="40" cy="250" r="4.5" />
      <circle class="dot" cx="283" cy="150" r="4.5" />
      <circle class="dot" cx="360" cy="250" r="4.5" />
      <text x="176" y="20">A</text>
      <text x="78" y="142">B</text>
      <text x="22" y="278">C</text>
      <text x="292" y="142">D</text>
      <text x="368" y="278">E</text>
      <text x="168" y="128">BD || CE</text>
    </svg>
  </figure>`;

  const pary = `<div class="table-wrap"><table class="pairs">
    <caption>Pary ze zbioru 1, 2, 3, 4. Dwa razy ze zwracaniem.</caption>
    <thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
    <tbody>
      <tr><th>1</th><td>(1, 1)</td><td>(1, 2)</td><td>(1, 3)</td><td>(1, 4)</td></tr>
      <tr><th>2</th><td>(2, 1)</td><td>(2, 2)</td><td>(2, 3)</td><td>(2, 4)</td></tr>
      <tr><th>3</th><td>(3, 1)</td><td>(3, 2)</td><td>(3, 3)</td><td>(3, 4)</td></tr>
      <tr><th>4</th><td>(4, 1)</td><td>(4, 2)</td><td>(4, 3)</td><td>(4, 4)</td></tr>
    </tbody>
  </table></div>`;

  const talesX = `<figure>
    <svg class="figure" viewBox="0 0 440 330" role="img" aria-label="Dwie równoległe proste, AC na górze i BD na dole. Proste AB i CD przecinają się w punkcie S między nimi.">
      <line class="edge" x1="60" y1="60" x2="400" y2="60" />
      <line class="edge" x1="40" y1="285" x2="380" y2="285" />
      <line class="edge" x1="160" y1="60" x2="310" y2="285" />
      <line class="edge" x1="300" y1="60" x2="100" y2="285" />
      <circle class="dot" cx="160" cy="60" r="4.5" />
      <circle class="dot" cx="300" cy="60" r="4.5" />
      <circle class="dot" cx="220" cy="150" r="4.5" />
      <circle class="dot" cx="310" cy="285" r="4.5" />
      <circle class="dot" cx="100" cy="285" r="4.5" />
      <text x="146" y="46">A</text>
      <text x="300" y="46">C</text>
      <text x="234" y="156">S</text>
      <text x="314" y="310">B</text>
      <text x="86" y="310">D</text>
      <text x="318" y="180">AC || BD</text>
    </svg>
  </figure>`;

  const katKrawedzi = `<figure>
    <svg class="figure" viewBox="0 0 320 220" role="img" aria-label="Trójkąt S A O. S nad punktem O, A na podłodze w prawo. Kąt przy A, między krawędzią SA i odcinkiem AO do środka podstawy.">
      <line class="floor" x1="24" y1="170" x2="296" y2="170" />
      <line class="ghost" x1="90" y1="36" x2="90" y2="170" />
      <line class="edge" x1="90" y1="36" x2="230" y2="170" />
      <line class="mark" x1="150" y1="170" x2="214" y2="170" />
      <circle class="dot" cx="90" cy="36" r="4.5" />
      <circle class="dot" cx="90" cy="170" r="4.5" />
      <circle class="dot" cx="230" cy="170" r="4.5" />
      <text x="78" y="28">S</text>
      <text x="74" y="196">O</text>
      <text x="222" y="196">A</text>
      <text x="124" y="156">kąt przy A</text>
    </svg>
  </figure>`;

  const katSciany = `<figure>
    <svg class="figure" viewBox="0 0 320 220" role="img" aria-label="Trójkąt S M O. S nad punktem O, M na podłodze w lewo. Kąt przy M, między SM i odcinkiem MO do środka podstawy.">
      <line class="floor" x1="24" y1="170" x2="296" y2="170" />
      <line class="ghost" x1="220" y1="36" x2="220" y2="170" />
      <line class="edge" x1="220" y1="36" x2="70" y2="170" />
      <line class="mark" x1="86" y1="170" x2="150" y2="170" />
      <circle class="dot" cx="220" cy="36" r="4.5" />
      <circle class="dot" cx="220" cy="170" r="4.5" />
      <circle class="dot" cx="70" cy="170" r="4.5" />
      <text x="208" y="28">S</text>
      <text x="210" y="196">O</text>
      <text x="58" y="196">M</text>
      <text x="96" y="156">kąt przy M</text>
    </svg>
  </figure>`;

  const katWScianie = `<figure>
    <svg class="figure" viewBox="0 0 320 220" role="img" aria-label="Ściana boczna S A B. Kąt przy A, między krawędzią boczną SA a krawędzią podstawy AB.">
      <line class="floor" x1="40" y1="180" x2="280" y2="180" />
      <line class="edge" x1="160" y1="30" x2="40" y2="180" />
      <line class="edge" x1="160" y1="30" x2="280" y2="180" />
      <line class="mark" x1="56" y1="180" x2="120" y2="180" />
      <circle class="dot" cx="160" cy="30" r="4.5" />
      <circle class="dot" cx="40" cy="180" r="4.5" />
      <circle class="dot" cx="280" cy="180" r="4.5" />
      <text x="152" y="22">S</text>
      <text x="30" y="204">A</text>
      <text x="274" y="204">B</text>
      <text x="62" y="166">kąt przy A</text>
    </svg>
  </figure>`;

  byId[9].quiz.forEach((question) => {
    if (question.id === "q3") question.figure = katSciany;
  });

  byId[4].quiz.forEach((question) => {
    if (question.id === "q3" || question.id === "q4") question.figure = wykres;
  });
  byId[7].quiz.forEach((question) => {
    if (question.id === "q2" || question.id === "q3") question.figure = pary;
  });
  const talesQuiz = byId[8].quiz.find((question) => question.id === "q1");
  if (talesQuiz) talesQuiz.figure = tales;

  function choice(id, html, correct) {
    return { id: id, html: html, correct: correct };
  }

  function card(id, say, prompt, choices, fix, figure) {
    return { id: id, say: say, prompt: prompt, choices: choices, fix: fix, figure: figure || "", how: "", demo: "" };
  }

  function writeCard(id, say, prompt, blanks, how, demo) {
    return { id: id, kind: "write", say: say, prompt: prompt, blanks: blanks, how: how, demo: demo, fix: "" };
  }

  function blank(id, label, accept, why) {
    return { id: id, label: label, accept: accept, why: why };
  }

  function fromQuiz(lessonId, qid, say, fix) {
    const question = byId[lessonId].quiz.find((item) => item.id === qid);
    return {
      id: "q-" + qid,
      say: say,
      prompt: question.prompt,
      choices: question.choices,
      fix: fix,
      figure: question.figure || "",
      how: "",
      demo: ""
    };
  }

  function again(lessonId, qid, say, fix) {
    const taken = fromQuiz(lessonId, qid, say, fix);
    taken.id = "again-" + lessonId + "-" + qid;
    return taken;
  }

  byId[1].steps = [
    card("c1", "Kreski wyrzucają znak.", "|−5| = ?", [
      choice("b", "−5", false),
      choice("c", "0", false),
      choice("a", "5", true),
      choice("d", "10", false)
    ], "Minus pod kreskami znika, zostaje 5."),
    fromQuiz(1, "q4", "Porównujesz liczby już bez znaku.", "Zostaje 9 i 4, więc większa jest 9, o 5."),
    card("c2", "Potęga to ta sama liczba razy siebie.", "2<sup>5</sup> = ?", [
      choice("b", "10", false),
      choice("c", "7", false),
      choice("d", "25", false),
      choice("a", "32", true)
    ], "Pięć dwójek razy siebie daje 32, nie 2 razy 5."),
    card("c3", "Ta sama podstawa przy mnożeniu: wykładniki dodajesz.", "5<sup>3</sup> · 5<sup>2</sup> = ?", [
      choice("a", "5<sup>5</sup>", true),
      choice("b", "5<sup>6</sup>", false),
      choice("c", "25<sup>5</sup>", false),
      choice("d", "10<sup>5</sup>", false)
    ], "Podstawa zostaje 5, a 3 plus 2 to 5."),
    card("c4", "Ta sama podstawa przy dzieleniu: wykładnik odejmujesz.", "3<sup>5</sup> / 3<sup>2</sup> = ?", [
      choice("b", "3<sup>7</sup>", false),
      choice("a", "3<sup>3</sup>", true),
      choice("c", "3<sup>10</sup>", false),
      choice("d", "9<sup>3</sup>", false)
    ], "5 minus 2 to 3, podstawa zostaje 3."),
    fromQuiz(1, "q1", "Najpierw dodajesz wykładniki, potem odejmujesz.", "4 plus 3 minus 5 to 2, czyli 2 do potęgi 2."),
    card("c5", "Potęga potęgi: wykładniki mnożysz.", "(5<sup>2</sup>)<sup>3</sup> = ?", [
      choice("b", "5<sup>5</sup>", false),
      choice("c", "25<sup>6</sup>", false),
      choice("d", "5<sup>8</sup>", false),
      choice("a", "5<sup>6</sup>", true)
    ], "2 razy 3 to 6, podstawa zostaje 5."),
    card("c6", "Spod pierwiastka wyciągasz kwadrat.", "√48 = ?", [
      choice("b", "16√3", false),
      choice("c", "6√8", false),
      choice("a", "4√3", true),
      choice("d", "12√2", false)
    ], "48 to 16 razy 3, więc zostaje 4 razy pierwiastek z 3."),
    fromQuiz(1, "q2", "Znów wyciągasz kwadrat, reszta zostaje pod pierwiastkiem.", "45 to 9 razy 5, więc zostaje 3 razy pierwiastek z 5."),
    card("c10", "Pierwiastek to potęga z ułamkiem: √a to a do potęgi 1/2.", "√7 zapisany jako potęga to", [
      choice("b", "7<sup>2</sup>", false),
      choice("a", "7<sup>1/2</sup>", true),
      choice("c", "7<sup>−2</sup>", false),
      choice("d", "2<sup>7</sup>", false)
    ], "Pierwiastek kwadratowy to potęga 1/2. Ten wzór jest na karcie."),
    card("c11", "Inną podstawę zamieniasz na tę samą: 9 to 3 do kwadratu.", "9<sup>3</sup> zapisane jako potęga liczby 3 to", [
      choice("b", "3<sup>5</sup>", false),
      choice("c", "3<sup>9</sup>", false),
      choice("a", "3<sup>6</sup>", true),
      choice("d", "6<sup>3</sup>", false)
    ], "9 to 3 do kwadratu, więc 9 do trzeciej to 3 do szóstej. Wykładniki 2 i 3 mnożysz."),
    card("c12", "Wszystko na jedną podstawę, potem dodajesz i odejmujesz wykładniki.", "9<sup>2</sup> · √3 / √27 = ?", [
      choice("b", "3<sup>4</sup>", false),
      choice("c", "3<sup>5</sup>", false),
      choice("d", "3<sup>2</sup>", false),
      choice("a", "3<sup>3</sup>", true)
    ], "9 do kwadratu to 3 do czwartej, √3 to 3 do 1/2, √27 to 3 do 3/2. 4 plus 1/2 minus 3/2 to 3."),
    card("c7", "Równanie z kreskami ma dwa wyniki: plus i minus.", "|x − 2| = 5. Która para?", [
      choice("b", "x = 7 oraz x = 3", false),
      choice("c", "tylko x = 7", false),
      choice("d", "x = −7 oraz x = 3", false),
      choice("a", "x = 7 oraz x = −3", true)
    ], "x minus 2 równa się 5 albo minus 5."),
    fromQuiz(1, "q3", "Znowu szukasz dwóch liczb, nie jednej.", "x plus 1 równa się 4 albo minus 4, czyli 3 i minus 5."),
    card("c8", "Logarytm pyta o wykładnik.", "log<sub>2</sub> 32 = ?", [
      choice("b", "16", false),
      choice("c", "64", false),
      choice("a", "5", true),
      choice("d", "8", false)
    ], "2 do piątej to 32, więc wynik to 5."),
    fromQuiz(1, "q5", "Znów szukasz wykładnika przy podstawie 2.", "2 do czwartej to 16, więc logarytm to 4."),
    fromQuiz(1, "q6", "Wynik logarytmu wędruje do wykładnika, podstawa zostaje.", "To zdanie 3 do drugiej równa się 9."),
    card("c13", "Suma logarytmów o tej samej podstawie to logarytm iloczynu.", "log<sub>2</sub> 4 + log<sub>2</sub> 8 = ?", [
      choice("b", "log<sub>2</sub> 12", false),
      choice("a", "log<sub>2</sub> 32, czyli 5", true),
      choice("c", "log<sub>4</sub> 32", false),
      choice("d", "2 · log<sub>2</sub> 12", false)
    ], "Dodawanie logarytmów to mnożenie liczb pod nimi: 4 razy 8 to 32. Podstawa zostaje 2."),
    card("c14", "Liczba przed logarytmem wchodzi do potęgi liczby pod logarytmem.", "3 · log<sub>5</sub> 2 + log<sub>5</sub> 3 = ?", [
      choice("b", "log<sub>5</sub> 18", false),
      choice("c", "log<sub>5</sub> 9", false),
      choice("a", "log<sub>5</sub> 24", true),
      choice("d", "3 · log<sub>5</sub> 6", false)
    ], "3 razy log 2 to log 2 do trzeciej, czyli log 8. Potem 8 razy 3 to 24."),
    card("c9", "Wracamy do kresek: znowu dwa miejsca.", "|x + 4| = 5. Która para?", [
      choice("b", "x = 1 oraz x = 9", false),
      choice("a", "x = 1 oraz x = −9", true),
      choice("c", "tylko x = 1", false),
      choice("d", "x = −1 oraz x = 9", false)
    ], "x plus 4 równa się 5 albo minus 5.")
  ];

  byId[7].steps = [
    fromQuiz(7, "q1", "Ze zbioru 1, 2, 3, 4 losujesz dwa razy ze zwracaniem.", "4 razy 4 to 16 par."),
    fromQuiz(7, "q2", "Suma 5: liczysz tylko takie pary, kolejność się liczy.", "Cztery pary, 4 przez 16 to 1 przez 4."),
    fromQuiz(7, "q3", "Równe liczby leżą na przekątnej tabelki.", "Cztery pary, 4 przez 16 to 1 przez 4."),
    again(1, "q1", "Powrót do potęg: dodajesz wykładniki, potem odejmujesz.", "4 plus 3 minus 5 to 2.")
  ];

  byId[4].steps = [
    card("c1", "Wstawiasz x do wzoru i liczysz y.", "f(x) = 3x − 1. f(2) = ?", [
      choice("b", "7", false),
      choice("c", "6", false),
      choice("d", "4", false),
      choice("a", "5", true)
    ], "3 razy 2 minus 1 to 5."),
    fromQuiz(4, "q1", "Punkt leży na wykresie, gdy wychodzi dokładnie jego y.", "2 razy 5 minus 6 to 4, czyli y z punktu."),
    card("c2", "Miejsce zerowe to x, przy którym wychodzi zero.", "f(x) = 2x − 8. Miejsce zerowe?", [
      choice("b", "−4", false),
      choice("a", "4", true),
      choice("c", "8", false),
      choice("d", "0", false)
    ], "2x minus 8 równa się zero, więc x to 4."),
    fromQuiz(4, "q2", "Znów ustawiasz wzór na zero i liczysz x.", "2x minus 6 równa się zero, więc x to 3."),
    fromQuiz(4, "q3", "Największa wartość to najwyższe y, nie największe x.", "Najwyżej wykres jest na 2."),
    fromQuiz(4, "q4", "Ujemne y jest pod osią, a samo zero do przedziału nie wchodzi.", "Pod osią jest od minus 2 włącznie do 0, bez zera."),
    card("c3", "Prosta maleje, gdy liczba przy x jest ujemna.", "f(x) = (1 − m)x + 4 maleje, gdy", [
      choice("b", "m &lt; 1", false),
      choice("c", "m &gt; −1", false),
      choice("a", "m &gt; 1", true),
      choice("d", "m = 1", false)
    ], "1 minus m ma być mniejsze od zera, czyli m większe od 1."),
    fromQuiz(4, "q5", "Znów patrzysz tylko na liczbę przy x.", "m plus 2 ma być mniejsze od zera, czyli m mniejsze od minus 2."),
    again(1, "q5", "Powrót: logarytm to pytanie o wykładnik.", "2 do czwartej to 16, więc logarytm to 4."),
    card("c4", "Dzielisz przez start i szukasz potęgi.", "Start 6, co rok razy 3. Po ilu latach jest 54?", [
      choice("b", "po 3 latach", false),
      choice("a", "po 2 latach", true),
      choice("c", "po 9 latach", false),
      choice("d", "po 6 latach", false)
    ], "6 razy 3 do n równa się 54, więc 3 do n to 9 i n to 2."),
    fromQuiz(4, "q6", "Ten sam ruch: dzielisz przez start i szukasz potęgi.", "4 razy 3 do n równa się 36, więc n to 2."),
    card("c6", "Wstawiasz liczbę do wykładnika, liczysz potęgę, dopiero potem dodajesz.", "T(t) = 3<sup>4 − t/2</sup> + 10. Ile to T(0)?", [
      choice("b", "22", false),
      choice("c", "81", false),
      choice("a", "91", true),
      choice("d", "13", false)
    ], "Przy t = 0 wykładnik to 4. 3 do czwartej to 81, plus 10 daje 91."),
    card("c5", "Odbicie względem zera zmienia oba znaki.", "Gdzie przechodzi punkt (4, −1)?", [
      choice("b", "(−4, −1)", false),
      choice("c", "(4, 1)", false),
      choice("d", "(1, −4)", false),
      choice("a", "(−4, 1)", true)
    ], "Oba znaki na odwrót: minus 4 i plus 1."),
    fromQuiz(4, "q7", "Punkt i środek okręgu zmieniają oba znaki, promień nie.", "Minus 3 i 4 przechodzi na 3 i minus 4, promień zostaje 6."),
    card("c7", "Z równania okręgu środek czytasz ze zmienionymi znakami, a po prawej stoi r do kwadratu.", "(x − 2)<sup>2</sup> + (y + 3)<sup>2</sup> = 16. Środek i promień?", [
      choice("b", "środek (−2, 3), promień 4", false),
      choice("c", "środek (2, −3), promień 16", false),
      choice("a", "środek (2, −3), promień 4", true),
      choice("d", "środek (2, 3), promień 8", false)
    ], "x − 2 daje 2, a y + 3 daje −3. 16 to r do kwadratu, więc r to 4."),
    card("c8", "Po odbiciu względem (0, 0) środek zmienia znaki, a prawa strona zostaje.", "Okrąg (x − 2)<sup>2</sup> + (y + 3)<sup>2</sup> = 16 odbijasz względem (0, 0). Nowe równanie?", [
      choice("b", "(x + 2)<sup>2</sup> + (y − 3)<sup>2</sup> = 4", false),
      choice("c", "(x − 2)<sup>2</sup> + (y + 3)<sup>2</sup> = 16", false),
      choice("d", "(x + 3)<sup>2</sup> + (y − 2)<sup>2</sup> = 16", false),
      choice("a", "(x + 2)<sup>2</sup> + (y − 3)<sup>2</sup> = 16", true)
    ], "Nowy środek to (−2, 3), więc w nawiasach x + 2 i y − 3. Po prawej dalej 16.")
  ];

  byId[2].steps = [
    card("c1", "Kwadrat sumy to pierwszy kwadrat, podwójny środek i drugi kwadrat.", "(x + 5)<sup>2</sup> = ?", [
      choice("b", "x<sup>2</sup> + 25", false),
      choice("c", "x<sup>2</sup> + 5x + 25", false),
      choice("a", "x<sup>2</sup> + 10x + 25", true),
      choice("d", "x<sup>2</sup> + 10x + 5", false)
    ], "Środek to 2 razy x razy 5, a 5 do kwadratu to 25."),
    fromQuiz(2, "q1", "Ten sam wzór, także gdy w nawiasie jest pierwiastek.", "4 plus 4 pierwiastki z 5 plus 5, czyli 9 plus 4 pierwiastki z 5."),
    card("c2", "Kwadrat różnicy ma środek z minusem.", "(2x − 1)<sup>2</sup> = ?", [
      choice("b", "4x<sup>2</sup> + 1", false),
      choice("c", "4x<sup>2</sup> − 2x + 1", false),
      choice("d", "2x<sup>2</sup> − 4x + 1", false),
      choice("a", "4x<sup>2</sup> − 4x + 1", true)
    ], "Kwadrat 2x to 4x kwadrat, środek to minus 4x."),
    fromQuiz(2, "q3", "Minus w nawiasie zostaje przy podwójnym środku.", "Środek to minus 2 razy x razy 3, czyli minus 6x."),
    card("c3", "Plus i minus w nawiasach to różnica kwadratów, bez środka.", "(3x − 2)(3x + 2) = ?", [
      choice("b", "9x<sup>2</sup> + 4", false),
      choice("c", "9x<sup>2</sup> − 12x − 4", false),
      choice("a", "9x<sup>2</sup> − 4", true),
      choice("d", "6x<sup>2</sup> − 4", false)
    ], "Kwadrat 3x minus kwadrat 2, czyli 9x kwadrat minus 4."),
    fromQuiz(2, "q2", "Znów różnica kwadratów, środka nie dopisujesz.", "25x kwadrat minus 1, bez środkowego wyrazu."),
    fromQuiz(2, "q4", "Sam wzór bez podwójnego środka jest fałszywy.", "Brakuje 2ab, więc to nie jest prawda."),
    card("c4", "Powrót do potęg: dodajesz wykładniki, potem odejmujesz.", "3<sup>5</sup> · 3<sup>2</sup> / 3<sup>4</sup> = ?", [
      choice("b", "3<sup>11</sup>", false),
      choice("a", "3<sup>3</sup>", true),
      choice("c", "9<sup>3</sup>", false),
      choice("d", "3", false)
    ], "5 plus 2 minus 4 to 3, podstawa zostaje 3.")
  ];

  byId[3].steps = [
    card("c1", "Iloczyn jest zerem, gdy choć jeden nawias jest zerem.", "(x + 3)(x − 5) = 0. Rozwiązania?", [
      choice("b", "x = 3 oraz x = 5", false),
      choice("c", "x = −3 oraz x = −5", false),
      choice("a", "x = −3 oraz x = 5", true),
      choice("d", "tylko x = 5", false)
    ], "x plus 3 to zero albo x minus 5 to zero."),
    fromQuiz(3, "q1", "Znów zerujesz każdy nawias osobno.", "x plus 2 to zero albo x minus 7 to zero."),
    fromQuiz(3, "q2", "Każdy czynnik, także samo x, daje osobne rozwiązanie.", "Wychodzi zero, minus 1 i 1, więc zera nie wyrzucasz."),
    card("c3", "Nawias z 2x też daje rozwiązanie, tylko wychodzi ułamek.", "x(x + 3)(2x − 1) = 0. Rozwiązania?", [
      choice("b", "trzy: 0, 3 i −1/2", false),
      choice("a", "trzy: 0, −3 i 1/2", true),
      choice("c", "dwa: −3 i 1/2", false),
      choice("d", "trzy: 0, −3 i 2", false)
    ], "2x − 1 = 0 daje 2x = 1, czyli x = 1/2. Samo x daje 0, a x + 3 daje −3."),
    card("c2", "Delta poniżej zera znaczy, że rozwiązań nie ma.", "x<sup>2</sup> + 2x + 5 = 0. Co z deltą?", [
      choice("b", "Δ = 4, dwa rozwiązania", false),
      choice("c", "Δ = 0, jedno rozwiązanie", false),
      choice("d", "Δ = 16, x = −2", false),
      choice("a", "Δ = −16, brak rozwiązań", true)
    ], "4 minus 20 to minus 16, rozwiązań nie ma."),
    fromQuiz(3, "q3", "Delta to b kwadrat minus 4ac, potem liczysz dwa x.", "Delta to 1, x wychodzi 3 i 2."),
    fromQuiz(3, "q4", "Delta zero to jedno rozwiązanie, nie brak.", "16 minus 16 to zero, x to minus 2."),
    card("c4", "Gdy przed x kwadrat stoi 2, dzielisz przez 2a, czyli przez 4.", "2x<sup>2</sup> + 5x − 3 = 0. Rozwiązania?", [
      choice("b", "x = 1 oraz x = −6", false),
      choice("c", "x = 3 oraz x = −1/2", false),
      choice("a", "x = 1/2 oraz x = −3", true),
      choice("d", "brak rozwiązań", false)
    ], "Delta to 25 plus 24, czyli 49, pierwiastek 7. Minus 5 plus 7 przez 4 to 1/2, minus 5 minus 7 przez 4 to −3."),
    again(2, "q2", "Powrót: plus i minus w nawiasach to różnica kwadratów.", "25x kwadrat minus 1, bez środka.")
  ];

  byId[6].steps = [
    card("c1", "Dodajesz równania, gdy jedna litera wtedy znika.", "x + y = 7 oraz x − y = 3. Rozwiązanie?", [
      choice("b", "x = 2, y = 5", false),
      choice("c", "x = 7, y = 3", false),
      choice("d", "x = 4, y = 3", false),
      choice("a", "x = 5, y = 2", true)
    ], "Suma daje 2x równe 10, więc x to 5, a y to 2."),
    fromQuiz(6, "q2", "Ten sam dodatek: litera y znika.", "2x to 10, x to 5, y to 4."),
    card("c2", "Ile sztuk, tyle razy cena.", "Trzy notesy i jeden długopis kosztują 20 zł. Długopis jest o 5 zł droższy od notesu. Który układ?", [
      choice("b", "n + d = 20 oraz d = n + 5", false),
      choice("a", "3n + d = 20 oraz d = n + 5", true),
      choice("c", "3n + d = 5 oraz d = n + 20", false),
      choice("d", "3n + d = 20 oraz d + n = 5", false)
    ], "Trzy notesy to 3n, długopis droższy o 5 to d równa się n plus 5."),
    fromQuiz(6, "q1", "Dwie sztuki w sumie dają 2d, nie jedno d.", "2d plus z to 14, a zeszyt to d plus 2."),
    fromQuiz(6, "q3", "Złote i grosze nie stoją razem bez przeliczenia.", "2 zł to 200 groszy, albo cukierek kosztuje 0,50 zł."),
    again(3, "q1", "Powrót: iloczyn równy zero rozbijasz na nawiasy.", "x plus 2 to zero albo x minus 7 to zero.")
  ];

  byId[5].steps = [
    card("c1", "Liczysz kolejny wyraz z poprzedniego, bez skakania.", "a<sub>1</sub> = 5, a<sub>n+1</sub> = a<sub>n</sub> + 3. Ile to a<sub>3</sub>?", [
      choice("b", "8", false),
      choice("c", "14", false),
      choice("a", "11", true),
      choice("d", "15", false)
    ], "Drugi wyraz to 8, trzeci to 11."),
    fromQuiz(5, "q1", "Schodzisz po jednym kroku, aż do czwartego wyrazu.", "Od 6 schodzisz trzy razy: 4, 2, 0."),
    card("c3", "Gdy w przepisie stoi n, wstawiasz numer wyrazu, od którego liczysz.", "a<sub>1</sub> = 2, a<sub>n+1</sub> = a<sub>n</sub> + 2n. Ile to a<sub>3</sub>?", [
      choice("b", "6", false),
      choice("c", "10", false),
      choice("d", "12", false),
      choice("a", "8", true)
    ], "Drugi wyraz to 2 + 2 · 1 = 4. Trzeci to 4 + 2 · 2 = 8. Za n wstawiasz najpierw 1, potem 2."),
    card("c2", "Dwa kroki to q do kwadratu, q dodatnie.", "q &gt; 0, a<sub>2</sub> = 2, a<sub>4</sub> = 18. Ile to a<sub>3</sub>?", [
      choice("b", "9", false),
      choice("a", "6", true),
      choice("c", "10", false),
      choice("d", "3", false)
    ], "18 to 2 razy q kwadrat, q to 3, trzeci wyraz to 6."),
    fromQuiz(5, "q2", "Znów q z dwóch kroków, potem jeden krok do środka.", "12 to 3 razy q kwadrat, q to 2, trzeci wyraz to 6."),
    fromQuiz(5, "q3", "Suma rat to liczba rat przez 2, razy pierwsza plus ostatnia.", "Sześć rat, spadek o 10 zł, suma 900: pierwsza rata to 175 zł."),
    again(1, "q1", "Powrót do potęg o tej samej podstawie.", "4 plus 3 minus 5 to 2.")
  ];

  byId[8].steps = [
    card("c1", "Równoległe tną obie proste w tym samym stosunku.", "|AB| = 2, |AC| = 6, |AD| = 5. Ile wynosi |AE|?", [
      choice("b", "9", false),
      choice("c", "12", false),
      choice("a", "15", true),
      choice("d", "8", false)
    ], "2 przez 6 równa się 5 przez x, więc x to 15.", tales),
    fromQuiz(8, "q1", "Krótszy do całego po jednej stronie, tak samo po drugiej.", "3 przez 9 równa się 4 przez x, więc x to 12."),
    card("c4", "Odcinki równoległe są w tej samej proporcji co odcinki od wierzchołka.", "|AB| = 2, |AC| = 6, |CE| = 9. Ile wynosi |BD|?", [
      choice("b", "4,5", false),
      choice("c", "6", false),
      choice("a", "3", true),
      choice("d", "27", false)
    ], "|BD| przez |CE| równa się |AB| przez |AC|, czyli |BD| przez 9 to 2 przez 6, więc |BD| = 3. Bierzesz odcinki od A, nie kawałek BC.", tales),
    card("c5", "Gdy proste krzyżują się między równoległymi, proporcja jest ta sama.", "AC || BD, proste przecinają się w S. |SA| = 4, |SB| = 6, |BD| = 9. Ile wynosi |AC|?", [
      choice("b", "13,5", false),
      choice("a", "6", true),
      choice("c", "3", false),
      choice("d", "8", false)
    ], "|AC| przez |BD| równa się |SA| przez |SB|, czyli |AC| przez 9 to 4 przez 6, więc |AC| = 6.", talesX),
    card("c2", "Kwadraty się zgadzają: kąt prosty.", "Boki 6, 8 i 10. Jaki trójkąt?", [
      choice("b", "ostrokątny", false),
      choice("a", "prostokątny", true),
      choice("c", "rozwartokątny", false),
      choice("d", "to nie jest trójkąt", false)
    ], "36 plus 64 to 100, czyli kwadrat boku 10."),
    fromQuiz(8, "q2", "Sumę kwadratów krótszych porównujesz z kwadratem najdłuższego.", "25 plus 25 to 50, a 36 jest mniejsze, więc kąt jest ostry."),
    card("c3", "Kwadrat najdłuższego większy: kąt rozwarty.", "Boki 4, 5 i 7. Jaki trójkąt?", [
      choice("b", "prostokątny", false),
      choice("c", "ostrokątny", false),
      choice("a", "rozwartokątny", true),
      choice("d", "to nie jest trójkąt", false)
    ], "16 plus 25 to 41, a 49 jest większe."),
    fromQuiz(8, "q3", "Znów porównujesz kwadraty, najdłuższy bok leży naprzeciw największego kąta.", "25 plus 36 to 61, a 100 jest większe, więc kąt jest rozwarty."),
    again(8, "q1", "Powrót do proporcji z równoległych.", "3 przez 9 równa się 4 przez x, więc x to 12.")
  ];

  byId[9].steps = [
    card("c1", "Przy objętości skalę mnożysz trzy razy, nie raz.", "Objętość jest 3, podobna bryła w skali 2. Nowa objętość?", [
      choice("b", "6", false),
      choice("c", "12", false),
      choice("d", "9", false),
      choice("a", "24", true)
    ], "2 razy 2 razy 2 to 8, a 3 razy 8 to 24."),
    fromQuiz(9, "q1", "Znów trzy razy skala, nie jedna.", "2 do trzeciej to 8, 5 razy 8 to 40."),
    fromQuiz(9, "q2", "Skala mniejsza niż 1 też idzie do trzeciej potęgi.", "1 trzecia do trzeciej to 1 dwudziesta siódma, 54 przez 27 to 2."),
    card("c2", "Kąt krawędzi leży przy rogu podstawy, a drugie ramię idzie po podłodze do środka podstawy O.", "Kąt przy rogu A, między krawędzią boczną SA a odcinkiem AO do środka podstawy, to", [
      choice("b", "kąt ściany bocznej do podstawy", false),
      choice("c", "kąt przy czubku", false),
      choice("d", "kąt dwóch ścian bocznych", false),
      choice("a", "kąt krawędzi bocznej do podstawy", true)
    ], "Róg podstawy i odcinek do środka podstawy to kąt krawędzi. Środek boku to kąt ściany.", katKrawedzi),
    fromQuiz(9, "q3", "Środek krawędzi podstawy, kąt na podłodze, to kąt ściany.", "To kąt ściany bocznej do podstawy, nie kąt krawędzi."),
    fromQuiz(9, "q4", "Kąt przy czubku nie jest nachyleniem ściany do podstawy.", "Nachylenie ściany leży przy podstawie, przy środku krawędzi."),
    card("c4", "Sam róg podstawy nie wystarczy. Liczy się, gdzie idzie drugie ramię.", "Kąt przy rogu A, między krawędzią boczną SA a krawędzią podstawy AB. Który to kąt?", [
      choice("b", "kąt krawędzi bocznej do podstawy", false),
      choice("c", "kąt ściany bocznej do podstawy", false),
      choice("a", "kąt w ścianie bocznej, żaden z tych dwóch", true),
      choice("d", "kąt prosty", false)
    ], "Ramię AB idzie po brzegu podstawy, a nie do jej środka. Ten kąt leży w ścianie bocznej SAB.", katWScianie),
    card("c3", "Potęga trzecia to liczba trzy razy przez siebie.", "2<sup>3</sup> = ?", [
      choice("b", "6", false),
      choice("c", "9", false),
      choice("a", "8", true),
      choice("d", "5", false)
    ], "2 razy 2 razy 2 to 8, nie 2 razy 3.")
  ];

  byId[3].steps.push(writeCard(
    "w1",
    "Dwa x wychodzą z delty, nie z samego −b.",
    "Rozwiąż x<sup>2</sup> − x − 6 = 0. Wpisz oba x.",
    [
      blank("x1", "większe x", ["3"], "Wpisałeś {got}, a większe x to (1 + 5) / 2 = 3, bo delta to 25 i −b to 1, nie liczba stojąca przy x."),
      blank("x2", "mniejsze x", ["-2", "−2"], "Wpisałeś {got}, a mniejsze x to (1 − 5) / 2 = −2. Minus przy 6 nie jest od razu rozwiązaniem.")
    ],
    "Delta wychodzi 25, pierwiastek 5, i dzielisz przez 2.",
    "W 2x² + x − 3 = 0 dzielisz przez 4, więc x to 1 oraz −3/2."
  ));

  byId[5].steps.push(writeCard(
    "w1",
    "Pierwszą ratę wyciągasz z sumy, nie dzielisz kwoty przez liczbę rat.",
    "Rower kosztuje 1200 zł, 8 rat, każda następna o 10 zł niższa. Wpisz liczbę rat, różnicę i pierwszą ratę.",
    [
      blank("n", "liczba rat", ["8"], "Wpisałeś {got}, a rat jest 8, bo tyle jest w spłacie. 10 to spadek w złotych, a 1200 to cała kwota."),
      blank("r", "różnica", ["-10", "−10"], "Wpisałeś {got}, a różnica to −10, bo rata jest niższa. Samo 10 bez minusa odwraca spadek."),
      blank("a", "pierwsza rata", ["185"], "Wpisałeś {got}, a z 4 · (2 · pierwsza − 70) = 1200 wychodzi 185. 150 to 1200 przez 8, czyli rata bez spadku.")
    ],
    "8 / 2 · (2 · pierwsza rata − 70) = 1200, czyli 4 · (2 · pierwsza rata − 70) = 1200.",
    "Słuchawki za 900 zł w 6 ratach, spadek o 10 zł, dają pierwszą ratę 175 zł."
  ));

  byId[6].steps.push(writeCard(
    "w1",
    "Przy cenie stoi liczba sztuk, a różnica cen jest osobnym zdaniem.",
    "3 notesy i 2 długopisy kosztują 22 zł. Notes jest o 4 zł droższy od długopisu. Wpisz cztery liczby z układu.",
    [
      blank("n", "notesy przy cenie", ["3"], "Wpisałeś {got}, a przy notesie stoi 3, bo notesy są trzy. 22 to złote, a 4 to różnica cen."),
      blank("d", "długopisy przy cenie", ["2"], "Wpisałeś {got}, a przy długopisie stoi 2, bo długopisy są dwa. 4 to różnica cen, nie liczba sztuk."),
      blank("z", "złote razem", ["22"], "Wpisałeś {got}, a 22 to zapłacona kwota. 3 i 2 to liczby sztuk, nie złote."),
      blank("o", "o ile notes droższy", ["4"], "Wpisałeś {got}, a notes jest droższy o 4 zł. 22 nie jest różnicą cen.")
    ],
    "Układ to 3n + 2d = 22 oraz n = d + 4.",
    "Dwa długopisy i zeszyt za 14 zł, zeszyt o 2 zł droższy, to 2d + z = 14 oraz z = d + 2."
  ));

  byId[7].steps.push(writeCard(
    "w1",
    "Najpierw wszystkie pary, potem tylko sumy, które dzielą 6.",
    "Ze zbioru 1, 2, 3 losujesz dwa razy ze zwracaniem. Suma ma być dzielnikiem 6. Wpisz licznik i mianownik.",
    [
      blank("a", "licznik", ["4"], "Wpisałeś {got}, a sprzyjają 4 pary: (1, 1), (1, 2), (2, 1) i (3, 3). 9 to wszystkie pary, a 6 to liczba z warunku."),
      blank("o", "mianownik", ["9"], "Wpisałeś {got}, a mianownik to 3 · 3 = 9. 6 to liczba, którą suma ma dzielić, nie liczba par.")
    ],
    "Dzielniki 6 to 1, 2, 3 i 6, a pasują sumy 2, 3, 3 i 6.",
    "Iloczyn równy 6 w tym samym zbiorze daje 2 pary na 9, czyli 2/9."
  ));

  byId[8].steps.push(writeCard(
    "w1",
    "Najpierw dwa kwadraty, potem znak między nimi.",
    "Boki 5, 6 i 10. Wpisz sumę kwadratów dwóch krótszych i kwadrat najdłuższego.",
    [
      blank("k", "suma kwadratów krótszych", ["61"], "Wpisałeś {got}, a krótsze to 5 i 6, więc 25 + 36 = 61. 11 to suma boków, nie kwadratów."),
      blank("d", "kwadrat najdłuższego", ["100"], "Wpisałeś {got}, a najdłuższy bok to 10, więc 10 · 10 = 100. 61 stoi już po drugiej stronie.")
    ],
    "61 jest mniejsze od 100, więc kąt naprzeciw boku 10 jest rozwarty.",
    "Boki 4, 5 i 7 dają 16 + 25 = 41 oraz 49, i 41 < 49 też jest rozwarte."
  ));

  const taught = {
    "1:c1": ["Kreski zostawiają odległość od zera.", "Tak samo |−8| = 8, nie −8."],
    "1:q-q4": ["Najpierw zdejmujesz znaki, potem odejmujesz.", "|−7| = 7 i |2| = 2, więc większa o 5."],
    "1:c2": ["Mnożysz liczbę przez siebie tyle razy, ile mówi wykładnik.", "2 do czwartej to 16, nie 8."],
    "1:c3": ["Ta sama podstawa: wykładniki się dodają.", "3 do czwartej razy 3 do pierwszej to 3 do piątej."],
    "1:c4": ["Ta sama podstawa: wykładnik odejmujesz.", "7 do szóstej przez 7 do czwartej to 7 do drugiej."],
    "1:q-q1": ["Najpierw dodajesz wykładniki z mnożenia, potem odejmujesz dzielenie.", "2 do trzeciej razy 2 do drugiej przez 2 do czwartej to 2."],
    "1:c5": ["Przy potędze potęgi wykładniki mnożysz.", "(2 do trzeciej) do drugiej to 2 do szóstej, czyli 64."],
    "1:c6": ["Wyciągasz największy kwadrat, reszta zostaje pod pierwiastkiem.", "Pierwiastek z 18 to 3 razy pierwiastek z 2."],
    "1:q-q2": ["Znowu kwadrat na zewnątrz.", "Pierwiastek z 12 to 2 razy pierwiastek z 3."],
    "1:c7": ["Środek kresek równa się plus albo minus ta sama liczba.", "|x − 1| = 3 daje x = 4 albo x = −2."],
    "1:q-q3": ["Szukasz dwóch liczb, bo są dwa znaki.", "|x + 2| = 3 daje x = 1 albo x = −5."],
    "1:c8": ["Logarytm pyta, do której potęgi podnieść podstawę.", "Logarytm przy 2 z 8 to 3, bo 2 do trzeciej to 8."],
    "1:q-q5": ["Znowu szukasz wykładnika, nie iloczynu.", "Logarytm przy 2 z 4 to 2, bo 2 do drugiej to 4."],
    "1:q-q6": ["Wynik logarytmu staje się wykładnikiem, podstawa zostaje.", "Logarytm przy 5 z 25 równy 2 znaczy 5 do drugiej równa się 25."],
    "1:c9": ["Środek to 5 albo −5, stąd dwa x.", "|x + 3| = 2 daje x = −1 albo x = −5."],
    "1:c10": ["Pierwiastek kwadratowy to potęga 1/2. Na karcie wzorów jest to zapisane ogólnie.", "√5 to 5 do 1/2, a √125 to 5 do 3/2, bo 125 to 5 do trzeciej."],
    "1:c11": ["Gdy podstawy są różne, zamieniasz je na jedną. 9 to 3², 25 to 5², 8 to 2³.", "25 do trzeciej to (5²)³, czyli 5 do szóstej."],
    "1:c12": ["Najpierw każda liczba jako potęga tej samej podstawy, potem dodajesz i odejmujesz wykładniki.", "4² · √2 / √8: 4² to 2⁴, √2 to 2 do 1/2, √8 to 2 do 3/2. Wychodzi 2³."],
    "1:c13": ["Logarytm iloczynu to suma logarytmów, więc suma logarytmów to logarytm iloczynu.", "log₃ 3 + log₃ 9 to log₃ 27, czyli 3."],
    "1:c14": ["Najpierw liczba przed logarytmem idzie do wykładnika, potem mnożysz liczby pod logarytmami.", "2 · log₃ 2 + log₃ 6 to log₃ 4 + log₃ 6, czyli log₃ 24."],
    "7:q-q1": ["Ze zwracaniem mnożysz wielkość zbioru przez siebie.", "Zbiór 1, 2, 3 dwa razy to 9 par."],
    "7:q-q2": ["Wypisujesz pary o tej sumie i dzielisz przez wszystkie.", "Suma 3 ze zbioru 1, 2 to dwie pary na cztery."],
    "7:q-q3": ["Równe liczby leżą na przekątnej, po jednej na element.", "Zbiór 1, 2, 3 ma trzy takie pary, czyli 3 przez 9."],
    "7:again-1-q1": ["Dodajesz wykładniki, potem odejmujesz.", "3 do czwartej razy 3 przez 3 do drugiej to 3 do trzeciej."],
    "4:c1": ["Wstawiasz x i liczysz jak zwykłe działania.", "Przy f(x) = 2x + 1 liczba f(3) to 7."],
    "4:q-q1": ["Punkt leży, gdy z wzoru wyjdzie jego y.", "g(x) = x + 1 w punkcie (2, 3) daje 3, więc leży."],
    "4:c2": ["Ustawiasz wzór na zero i liczysz x.", "3x − 6 = 0 daje x = 2."],
    "4:q-q2": ["Znowu y = 0, nie najniższy punkt rysunku.", "x + 4 = 0 daje miejsce zerowe x = −4."],
    "4:q-q3": ["Bierzesz najwyższe y, nie największe x.", "Gdy linia dochodzi do 3 i tam stoi, największa wartość to 3."],
    "4:q-q4": ["Ujemne y wchodzi, samo zero już nie.", "Pod osią od −1 włącznie do zera w 2 daje przedział [−1, 2)."],
    "4:c3": ["Liczba przy x ma być ujemna, nierówność odwraca znak.", "f(x) = (2 − m)x maleje, gdy m > 2."],
    "4:q-q5": ["Patrzysz tylko na nawias przy x.", "f(x) = (m + 1)x maleje, gdy m < −1."],
    "4:again-1-q5": ["Logarytm to wykładnik.", "Logarytm przy 3 z 27 to 3, bo 3 do trzeciej to 27."],
    "4:c4": ["Dzielisz przez start i szukasz potęgi.", "Start 5, razy 2, po 3 krokach jest 40, bo 5 · 8 = 40."],
    "4:q-q6": ["Ten sam ruch na innych liczbach.", "Start 2, razy 3, po 2 krokach jest 18."],
    "4:c5": ["Odbicie przez zero zmienia oba znaki.", "Punkt (2, 3) przechodzi na (−2, −3)."],
    "4:q-q7": ["Punkt i środek zmieniają znaki, promień zostaje.", "Punkt (1, −2) przechodzi na (−1, 2), promień 6 zostaje 6."],
    "4:c6": ["Wzór z wykładnikiem liczysz od środka: najpierw wykładnik, potem potęga, na końcu dodawanie.", "Dla t = 2 wykładnik to 4 − 1 = 3, więc T(2) = 27 + 10 = 37."],
    "4:c7": ["Okrąg (x − a)² + (y − b)² = r² ma środek (a, b) i promień r. Wzór jest na karcie.", "(x + 1)² + (y − 5)² = 9 to środek (−1, 5) i promień 3."],
    "4:c8": ["Odbijasz sam środek, a prawa strona równania się nie zmienia.", "Okrąg (x − 5)² + (y + 1)² = 9 po odbiciu to (x + 5)² + (y − 1)² = 9."],
    "2:c1": ["Kwadrat sumy ma podwójny środek.", "(x + 2) do kwadratu to x kwadrat plus 4x plus 4."],
    "2:q-q1": ["Ten sam wzór, gdy w nawiasie jest pierwiastek.", "(3 + √2) do kwadratu to 9 + 6√2 + 2, czyli 11 + 6√2."],
    "2:c2": ["Minus w nawiasie zostaje przy środku.", "(3x − 1) do kwadratu to 9x kwadrat minus 6x plus 1."],
    "2:q-q3": ["Znowu środek z minusem.", "(x − 1) do kwadratu to x kwadrat minus 2x plus 1."],
    "2:c3": ["Plus i minus kasują środek.", "(2x − 5)(2x + 5) to 4x kwadrat minus 25."],
    "2:q-q2": ["Różnica kwadratów nie dostaje środkowego wyrazu.", "(4x − 1)(4x + 1) to 16x kwadrat minus 1."],
    "2:q-q4": ["Bez 2ab kwadrat sumy jest za krótki.", "(x + 1) do kwadratu to x kwadrat plus 2x plus 1, nie samo x kwadrat plus 1."],
    "2:c4": ["Dodajesz wykładniki, potem odejmujesz.", "2 do czwartej razy 2 przez 2 do drugiej to 2 do trzeciej."],
    "3:c1": ["Iloczyn jest zerem, gdy któryś nawias jest zerem.", "(x + 1)(x − 4) = 0 daje x = −1 albo x = 4."],
    "3:q-q1": ["Każdy nawias zerujesz osobno.", "(x − 2)(x + 6) = 0 daje x = 2 albo x = −6."],
    "3:q-q2": ["Samo x też jest czynnikiem i daje zero.", "x(x − 3) = 0 daje x = 0 albo x = 3."],
    "3:c3": ["Nawias z liczbą przy x zerujesz jak równanie: najpierw przenosisz, potem dzielisz.", "3x + 6 = 0 daje 3x = −6, czyli x = −2."],
    "3:c4": ["Przy a różnym od 1 w mianowniku stoi 2a.", "2x² − 3x − 2 = 0: delta 9 + 16 = 25, x to (3 + 5) / 4 = 2 albo (3 − 5) / 4 = −1/2."],
    "3:c2": ["Delta poniżej zera znaczy brak x.", "x kwadrat plus x plus 1 ma deltę 1 − 4 = −3, więc nic."],
    "3:q-q3": ["Delta to b kwadrat minus 4ac, potem dwa x.", "x kwadrat minus 3x plus 2 = 0 ma deltę 1, a x to 2 i 1."],
    "3:q-q4": ["Delta zero to jedno x, nie brak.", "x kwadrat minus 2x plus 1 = 0 ma deltę 0 i x = 1."],
    "3:again-2-q2": ["Plus i minus w nawiasach to różnica kwadratów.", "(2x − 3)(2x + 3) to 4x kwadrat minus 9."],
    "6:c1": ["Dodanie kasuje y, gdy znaki przy y są przeciwne.", "x + y = 6 oraz x − y = 2 daje x = 4 i y = 2."],
    "6:q-q2": ["Znowu suma równań, potem podstawienie.", "x + y = 5 oraz x − y = 3 daje x = 4 i y = 1."],
    "6:c2": ["Ile sztuk, tyle razy litera ceny.", "Dwa notesy i długopis za 11 zł, długopis o 1 zł droższy, to 2n + d = 11 oraz d = n + 1."],
    "6:q-q1": ["Dwie sztuki w sumie dają 2 przy cenie.", "Trzy długopisy i zeszyt za 17 zł, zeszyt o 2 zł droższy, to 3d + z = 17 oraz z = d + 2."],
    "6:q-q3": ["Złote i grosze przeliczasz, zanim dodasz.", "3 zł obok 50 gr to albo 300 gr, albo 0,50 zł."],
    "6:again-3-q1": ["Iloczyn równy zero rozbijasz na czynniki.", "(x − 1)(x + 8) = 0 daje x = 1 albo x = −8."],
    "5:c1": ["Liczysz kolejny wyraz z poprzedniego, bez skakania.", "Start 2, plus 4: drugi wyraz 6, trzeci 10."],
    "5:q-q1": ["Tyle kroków, o ile wyraz jest dalej od pierwszego.", "Start 5, minus 1: czwarty wyraz to 2."],
    "5:c3": ["Przy każdym kroku za n wstawiasz numer wyrazu, od którego liczysz.", "a1 = 4 i przepis a(n+1) = a(n) + 3n + 1 dają 4, 8, 15."],
    "5:c2": ["Dwa kroki to q do kwadratu, q dodatnie.", "a2 = 4 i a4 = 36 dają q = 3, a a3 = 12."],
    "5:q-q2": ["Środkowy wyraz to iloczyn sąsiada i q.", "a2 = 5 i a4 = 20 dają q = 2, a a3 = 10."],
    "5:q-q3": ["Suma to liczba rat przez 2, razy pierwsza plus ostatnia.", "Cztery raty, spadek o 10 zł, suma 100: pierwsza rata to 40 zł."],
    "5:again-1-q1": ["Przy tej samej podstawie wykładniki najpierw dodajesz.", "5 do drugiej razy 5 do trzeciej przez 5 do czwartej to 5."],
    "8:c1": ["Odcinki od wierzchołka są w tej samej proporcji.", "|AB| = 4, |AC| = 6 i |AD| = 6 dają |AE| = 9."],
    "8:q-q1": ["Krótszy do całego po jednej stronie, tak samo po drugiej.", "|AB| = 3, |AC| = 6 i |AD| = 5 dają |AE| = 10."],
    "8:c4": ["Przy odcinkach równoległych porównujesz je z odcinkami liczonymi od wierzchołka.", "|AB| = 3, |AC| = 9 i |CE| = 12 dają |BD| = 4."],
    "8:c5": ["Gdy S leży między równoległymi, bierzesz odcinki od S po obu stronach.", "|SA| = 6, |SB| = 8 i |BD| = 12 dają |AC| = 9."],
    "8:c2": ["Równe kwadraty znaczą kąt prosty.", "Boki 5, 12 i 13: 25 + 144 = 169."],
    "8:q-q2": ["Suma kwadratów krótszych większa od największego: kąt ostry.", "Boki 6, 6 i 6: 36 + 36 jest większe od 36."],
    "8:c3": ["Kwadrat najdłuższego większy: kąt rozwarty.", "Boki 2, 3 i 4: 4 + 9 = 13, a 16 jest większe."],
    "8:q-q3": ["Znowu porównujesz kwadraty, nie same boki.", "Boki 3, 5 i 7: 9 + 25 = 34, a 49 jest większe."],
    "8:again-8-q1": ["Ta sama proporcja, liczby z rysunku.", "|AB| = 2, |AC| = 4 i |AD| = 7 dają |AE| = 14."],
    "9:c1": ["Przy objętości skalę mnożysz trzy razy.", "Objętość 4 i skala 2 dają 4 · 8 = 32."],
    "9:q-q1": ["Znowu sześcian skali, nie sama skala.", "Objętość 2 i skala 3 dają 2 · 27 = 54."],
    "9:q-q2": ["Skala mniejsza niż 1 też idzie do trzeciej potęgi.", "Objętość 16 i skala 1/2 dają 16 · 1/8 = 2."],
    "9:c2": ["Kąt krawędzi leży przy rogu podstawy, między krawędzią a jej cieniem na podłodze, czyli odcinkiem do środka podstawy.", "Środek boku to już kąt ściany, nie krawędzi."],
    "9:c4": ["Kąt nachylenia zawsze ma jedno ramię na podłodze, skierowane do środka podstawy.", "Kąt SAB i kąt SBA leżą w ścianie bocznej. Na rysunkach z egzaminu to częsta pułapka."],
    "9:q-q3": ["Środek krawędzi na podłodze to kąt ściany.", "Róg podstawy zostałby kątem krawędzi."],
    "9:q-q4": ["Kąt przy czubku nie leży na podstawie.", "Nachylenie ściany jest przy środku krawędzi podstawy."],
    "9:c3": ["Potęga trzecia to trzy mnożenia.", "3 do trzeciej to 27, nie 9."]
  };

  window.LESSONS.forEach(function (lesson) {
    (lesson.steps || []).forEach(function (step) {
      const pair = taught[lesson.id + ":" + step.id];
      if (!pair) return;
      step.how = pair[0];
      step.demo = pair[1];
    });
  });

  /* typ zadania i liczby z karty: do wyjaśnienia po złej odpowiedzi i do podobnych przykładów */
  const skills = {
    "1:c1": ["abs-val", { v: -5 }],
    "1:q-q4": ["abs-cmp", { a: -9, b: 4 }],
    "1:c2": ["pow-eval", { b: 2, e: 5 }],
    "1:c3": ["pow-ops", { b: 5, up: [3, 2], down: [] }],
    "1:c4": ["pow-ops", { b: 3, up: [5], down: [2] }],
    "1:q-q1": ["pow-ops", { b: 2, up: [4, 3], down: [5] }],
    "1:c5": ["pow-pow", { b: 5, m: 2, k: 3 }],
    "1:c6": ["sqrt", { k: 4, r: 3 }],
    "1:q-q2": ["sqrt", { k: 3, r: 5 }],
    "1:c10": ["root-pow", { a: 7, m: 1 }],
    "1:c11": ["rebase", { b: 3, k: 2, e: 3 }],
    "1:c12": ["mix", { b: 3, k: 2, e: 2, r1: 1, r2: 3 }],
    "1:c7": ["abs-eq", { a: -2, b: 5 }],
    "1:q-q3": ["abs-eq", { a: 1, b: 4 }],
    "1:c8": ["log-def", { b: 2, e: 5 }],
    "1:q-q5": ["log-def", { b: 2, e: 4 }],
    "1:q-q6": ["log-rw", { b: 3, e: 2 }],
    "1:c13": ["log-sum", { b: 2, x: 4, y: 8 }],
    "1:c14": ["log-ksum", { b: 5, k: 3, x: 2, y: 3 }],
    "1:c9": ["abs-eq", { a: 4, b: 5 }],
    "7:q-q1": ["prob", { n: 4, ask: "omega" }],
    "7:q-q2": ["prob", { n: 4, ask: "sum", s: 5 }],
    "7:q-q3": ["prob", { n: 4, ask: "equal" }],
    "7:again-1-q1": ["pow-ops", { b: 2, up: [4, 3], down: [5] }],
    "7:w1": ["prob", { n: 3, ask: "div", d: 6 }],
    "4:c1": ["lin-eval", { a: 3, b: -1, x: 2, f: "f" }],
    "4:q-q1": ["lin-pt", { a: 2, b: -6, x: 5, y: 4, f: "g" }],
    "4:c2": ["lin-zero", { a: 2, b: -8, f: "f" }],
    "4:q-q2": ["lin-zero", { a: 2, b: -6, f: "g" }],
    "4:q-q3": ["graph", { xs: [-2, 0, 1, 4], ys: [-1, 0, 2, 2], ask: "max" }],
    "4:q-q4": ["graph", { xs: [-2, 0, 1, 4], ys: [-1, 0, 2, 2], ask: "neg" }],
    "4:c3": ["lin-par", { s: -1, p: 1, c: 4 }],
    "4:q-q5": ["lin-par", { s: 1, p: 2, c: -5 }],
    "4:again-1-q5": ["log-def", { b: 2, e: 4 }],
    "4:c4": ["exp-solve", { s: 6, q: 3, n: 2, u: "rok" }],
    "4:q-q6": ["exp-solve", { s: 4, q: 3, n: 2, u: "godz" }],
    "4:c6": ["exp-eval", { b: 3, c: 4, d: 2, add: 10, t: 0 }],
    "4:c5": ["refl-pt", { x: 4, y: -1 }],
    "4:q-q7": ["refl-circ", { px: -3, py: 4, cx: 0, cy: 2, r: 6 }],
    "4:c7": ["circ-read", { a: 2, b: -3, r: 4 }],
    "4:c8": ["circ-refl", { a: 2, b: -3, r: 4 }],
    "2:c1": ["sm", { kind: "sum", p: 1, q: 5 }],
    "2:q-q1": ["sm", { kind: "root", a: 2, r: 5 }],
    "2:c2": ["sm", { kind: "diff", p: 2, q: 1 }],
    "2:q-q3": ["sm", { kind: "diff", p: 1, q: 3 }],
    "2:c3": ["sm", { kind: "dsq", p: 3, q: 2 }],
    "2:q-q2": ["sm", { kind: "dsq", p: 5, q: 1 }],
    "2:q-q4": ["sm-tf", { i: 0 }],
    "2:c4": ["pow-ops", { b: 3, up: [5, 2], down: [4] }],
    "3:c1": ["pz", { fs: [[1, -3], [1, 5]] }],
    "3:q-q1": ["pz", { fs: [[1, -2], [1, 7]] }],
    "3:q-q2": ["pz", { fs: [[1, 0], [1, -1], [1, 1]] }],
    "3:c3": ["pz", { fs: [[1, 0], [1, -3], [2, 1]] }],
    "3:c2": ["quad", { a: 1, b: 2, c: 5 }],
    "3:q-q3": ["quad", { a: 1, b: -5, c: 6 }],
    "3:q-q4": ["quad", { a: 1, b: 4, c: 4 }],
    "3:c4": ["quad", { a: 2, b: 5, c: -3 }],
    "3:again-2-q2": ["sm", { kind: "dsq", p: 5, q: 1 }],
    "3:w1": ["quad", { a: 1, b: -1, c: -6 }],
    "6:c1": ["sys-add", { x: 5, y: 2 }],
    "6:q-q2": ["sys-add", { x: 5, y: 4 }],
    "6:c2": ["sys-build", { A: "notes", k1: 3, B: "dlugopis", k2: 1, T: 20, d: 5, more: "B" }],
    "6:q-q1": ["sys-build", { A: "dlugopis", k1: 2, B: "zeszyt", k2: 1, T: 14, d: 2, more: "B" }],
    "6:q-q3": ["units", { kind: "concept", H: 2, C: 50, T: 10 }],
    "6:again-3-q1": ["pz", { fs: [[1, -2], [1, 7]] }],
    "6:w1": ["sys-build", { A: "notes", k1: 3, B: "dlugopis", k2: 2, T: 22, d: 4, more: "A" }],
    "5:c1": ["rec", { a1: 5, d: 3, k: 3 }],
    "5:q-q1": ["rec", { a1: 6, d: -2, k: 4 }],
    "5:c3": ["rec-n", { a1: 2, m: 2, c: 0, k: 3 }],
    "5:c2": ["geo", { lo: 2, q: 3, i: 2 }],
    "5:q-q2": ["geo", { lo: 3, q: 2, i: 2 }],
    "5:q-q3": ["inst", { S: 900, n: 6, r: -10, what: "Słuchawki" }],
    "5:again-1-q1": ["pow-ops", { b: 2, up: [4, 3], down: [5] }],
    "5:w1": ["inst", { S: 1200, n: 8, r: -10, what: "Rower" }],
    "8:c1": ["tales", { v: "arm", ab: 2, ac: 6, ad: 5 }],
    "8:q-q1": ["tales", { v: "arm", ab: 3, ac: 9, ad: 4 }],
    "8:c4": ["tales", { v: "par", ab: 2, ac: 6, ce: 9 }],
    "8:c5": ["tales", { v: "x", sa: 4, sb: 6, bd: 9 }],
    "8:c2": ["tri", { a: 6, b: 8, c: 10 }],
    "8:q-q2": ["tri", { a: 5, b: 5, c: 6 }],
    "8:c3": ["tri", { a: 4, b: 5, c: 7 }],
    "8:q-q3": ["tri", { a: 5, b: 6, c: 10 }],
    "8:again-8-q1": ["tales", { v: "arm", ab: 3, ac: 9, ad: 4 }],
    "8:w1": ["tri", { a: 5, b: 6, c: 10 }],
    "9:c1": ["vol", { V: 3, kn: 2, kd: 1, solid: "bryla" }],
    "9:q-q1": ["vol", { V: 5, kn: 2, kd: 1, solid: "ostroslup" }],
    "9:q-q2": ["vol", { V: 54, kn: 1, kd: 3, solid: "walec" }],
    "9:c2": ["pyr", { w: "edge" }],
    "9:q-q3": ["pyr", { w: "face" }],
    "9:q-q4": ["pyr", { w: "apex" }],
    "9:c4": ["pyr", { w: "faceEdge" }],
    "9:c3": ["pow-eval", { b: 2, e: 3 }]
  };

  window.LESSONS.forEach(function (lesson) {
    (lesson.steps || []).forEach(function (step) {
      const s = skills[lesson.id + ":" + step.id];
      if (s) step.skill = { type: s[0], p: s[1] };
    });
  });
})();
