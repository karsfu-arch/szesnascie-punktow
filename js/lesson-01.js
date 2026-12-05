window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 1,
  title: "Liczby",
  teaser: "Potęgi, pierwiastki, wartość bezwzględna, logarytm",
  samplePoints: 3,
  whySpeech:
    "Po co to jest. Bez liczb sypie się każda następna lekcja. W arkuszu przykładowym potęgi i wartość bezwzględna były za dwa punkty. Dwa krótkie zadania, w których tylko zaznaczasz. Logarytm jest w tym samym dziale. W tej próbce był za jeden punkt. Bierzesz go też, ale krótko. Łatwo pomylić go z potęgą. Kalkulator prosty mnoży, dzieli i wyciąga pierwiastek. Nie ma przycisku potęgi ani logarytmu. Potęgi o tej samej podstawie robisz regułą. Wzory są na karcie. Ta lekcja mówi, kiedy którego użyć.",
  explainSpeech:
    "Od zera. Minus przy liczbie to kierunek. Minus 5 jest pięć kroków w lewo od zera. Minus razy minus daje plus. Minus 2 razy minus 3 równa się 6. Minus razy plus daje minus. Minus 2 razy 3 równa się minus 6. Odejmowanie minusa to dodawanie. 7 minus minus 2 równa się 9. Potęga. 2 do potęgi 5 znaczy pięć dwójek pomnożonych przez siebie, nie 2 razy 5. Gdy podstawa jest ta sama, przy mnożeniu wykładniki się dodaje. 2 do trzeciej razy 2 do czwartej to 2 do siódmej, bo 3 plus 4 równa się 7. Przy dzieleniu wykładniki się odejmuje. 2 do siódmej przez 2 do czwartej to 2 do trzeciej, bo 7 minus 4 równa się 3. Potęga potęgi: nawias, 2 do trzeciej, do potęgi drugiej, to 2 do szóstej, bo 3 razy 2 równa się 6. To działa dla każdej dodatniej podstawy, nie tylko dla 2. 5 do trzeciej razy 5 do drugiej to 5 do piątej, nie 25 do piątej i nie 5 do szóstej. Każda liczba do potęgi pierwszej to ta sama liczba. 5 do pierwszej to 5. Każda liczba różna od zera do potęgi zero to 1. Na tej ścieżce wykładniki są dodatnie. Pierwiastek kwadratowy. Pierwiastek z 36 to 6, bo 6 razy 6 to 36. Pierwiastek z 49 to 7. Pierwiastek z 2 zostaje pierwiastkiem z 2. Kalkulator poda przybliżenie, a w odpowiedziach zwykle jest dokładna postać. Rozkładaj liczbę pod pierwiastkiem na kwadrat razy resztę. 50 to 25 razy 2, więc pierwiastek z 50 to 5 pierwiastków z 2. 48 to 16 razy 3, więc pierwiastek z 48 to 4 pierwiastki z 3. Kwadraty, które warto znać od ręki: 4, 9, 16, 25, 36, 49, 64, 81 i 100. Czyli kwadraty liczb od 2 do 10. Wartość bezwzględna. Kreski wyrzucają znak. Zostaje odległość od zera. Wartość bezwzględna z 5 i z minus 5 to 5. Równanie: wartość bezwzględna z x plus 4 równa się 5. Liczba x plus 4 leży 5 kroków od zera. Są dwa takie miejsca. Albo x plus 4 równa się 5, stąd x równa się 1. Albo x plus 4 równa się minus 5, stąd x równa się minus 9. Sprawdzenie: wartość bezwzględna z 1 plus 4 to 5. Wartość bezwzględna z minus 9 plus 4 to wartość bezwzględna z minus 5, czyli 5. Oba wyniki są dobre. Na egzaminie szukasz pary liczb, nie jednej liczby. Logarytm. To pytanie o wykładnik. Zapis: logarytm przy podstawie 2 z liczby 8 równa się 3. Znaczy to, że 2 do potęgi 3 równa się 8. Mała liczba przy logarytmie to podstawa. Ta sama, co podstawa potęgi. Logarytm przy podstawie 10 ze 100 równa się 2, bo 10 do kwadratu to 100. Kalkulator prosty tego nie policzy. Zostaje ta definicja albo karta. Na karcie są trzy wzory. Logarytm iloczynu to suma logarytmów. Logarytm ilorazu to różnica. Logarytm potęgi to wykładnik razy logarytm. Nie wkuwasz ich. Masz poznać, który pasuje. Częsty błąd: zobaczyć logarytm przy podstawie 2 z 8 i policzyć 2 do potęgi 8. To nie to. Logarytm pyta, jaki wykładnik. Potęga ten wykładnik już ma.",
  whyHtml: `
    <p>Bez tego sypią się wszystkie następne lekcje. W arkuszu przykładowym z informatora CKE same potęgi i wartość bezwzględna były za 2 punkty. Dwa krótkie zadania zamknięte.</p>
    <p>Logarytm jest w tym samym dziale. W próbce był za 1 punkt. Bierzesz go tutaj, krótko. Łatwo pomylić go z potęgą, więc najpierw jest jedno zdanie: logarytm pyta o wykładnik.</p>
    <p class="card-note"><strong>Kalkulator i karta.</strong> Kalkulator prosty mnoży, dzieli i wyciąga pierwiastek kwadratowy. Nie zakładaj, że ma przycisk potęgi. Potęgi o tej samej podstawie rób regułą. Wzory są na karcie. Ta lekcja uczy, kiedy której użyć.</p>
  `,
  explainHtml: `
    <h3>Minusy</h3>
    <p>Minus przy liczbie to kierunek. −5 jest pięć kroków w lewo od zera.</p>
    <ul class="cases">
      <li>Minus razy minus daje plus. (−2) · (−3) = 6.</li>
      <li>Minus razy plus daje minus. (−2) · 3 = −6.</li>
      <li>Odejmowanie minusa to dodawanie. 7 − (−2) = 9.</li>
    </ul>
    <h3>Potęga</h3>
    <p>2<sup>5</sup> znaczy 2 · 2 · 2 · 2 · 2. Pięć dwójek, nie 2 · 5.</p>
    <p>Gdy podstawa jest ta sama, wykładniki się dodaje, odejmuje albo mnoży.</p>
    <p class="formula">2<sup>3</sup> · 2<sup>4</sup> = 2<sup>7</sup></p>
    <p>Bo 3 + 4 = 7. Mnożenie potęg o tej samej podstawie: wykładniki się dodaje.</p>
    <p class="formula">2<sup>7</sup> / 2<sup>4</sup> = 2<sup>3</sup></p>
    <p>Bo 7 − 4 = 3. Dzielenie: wykładnik się odejmuje.</p>
    <p class="formula">(2<sup>3</sup>)<sup>2</sup> = 2<sup>6</sup></p>
    <p>Bo 3 · 2 = 6. Potęga potęgi: wykładniki się mnoży.</p>
    <p>To działa dla każdej dodatniej podstawy, nie tylko dla 2. Na karcie wzorów jest ten sam zestaw.</p>
    <p class="formula">5<sup>3</sup> · 5<sup>2</sup> = 5<sup>5</sup></p>
    <p class="mistake"><strong>Częsty błąd.</strong> Wynik to nie 25<sup>5</sup> i nie 5<sup>6</sup>. Podstawa zostaje 5. Wykładniki tylko się dodają.</p>
    <p>Każda liczba do potęgi 1 to ta sama liczba. 5<sup>1</sup> = 5. Każda liczba różna od zera do potęgi 0 to 1. Tego na razie nie mieszaj z resztą. Na tej ścieżce wykładniki są dodatnie.</p>
    <h3>Pierwiastek kwadratowy</h3>
    <p>√36 = 6, bo 6 · 6 = 36. √49 = 7. √2 zostaje √2. Kalkulator poda z niego przybliżenie, a w odpowiedziach zwykle jest dokładna postać.</p>
    <p>Rozkładaj liczbę pod pierwiastkiem na kwadrat razy resztę.</p>
    <ul class="cases">
      <li>36 = 36 · 1, więc √36 = 6.</li>
      <li>50 = 25 · 2, więc √50 = √25 · √2 = 5√2.</li>
      <li>48 = 16 · 3, więc √48 = 4√3.</li>
    </ul>
    <p>Kwadraty, które warto znać od ręki: 4, 9, 16, 25, 36, 49, 64, 81, 100. Czyli 2<sup>2</sup>, 3<sup>2</sup>, 4<sup>2</sup>, 5<sup>2</sup>, 6<sup>2</sup>, 7<sup>2</sup>, 8<sup>2</sup>, 9<sup>2</sup>, 10<sup>2</sup>.</p>
    <h3>Pierwiastek jako potęga</h3>
    <p>Pierwiastek kwadratowy to potęga 1/2: √a = a<sup>1/2</sup>. Pierwiastek z sześcianu to potęga 3/2: √(a<sup>3</sup>) = a<sup>3/2</sup>. Ten wzór jest na karcie.</p>
    <p>Gdy w zadaniu są potęgi i pierwiastki naraz, zamień wszystko na potęgi jednej podstawy. 9 = 3<sup>2</sup>, a 27 = 3<sup>3</sup>.</p>
    <p class="formula">9<sup>2</sup> · √3 / √27 = 3<sup>4</sup> · 3<sup>1/2</sup> / 3<sup>3/2</sup> = 3<sup>3</sup></p>
    <p>Bo 4 + 1/2 − 3/2 = 3. Taki typ był w arkuszu przykładowym jako pierwsze zadanie.</p>
    <h3>Wartość bezwzględna</h3>
    <p>|5| = 5 i |−5| = 5. Kreski wyrzucają znak. Zostaje odległość od zera.</p>
    <p>|x + 4| = 5 czyta się tak: liczba x + 4 leży 5 kroków od zera. Są dwa takie miejsca.</p>
    <p class="formula">x + 4 = 5 &nbsp; albo &nbsp; x + 4 = −5</p>
    <p>Z pierwszego x = 1. Z drugiego x = −9.</p>
    <p>Sprawdzenie: |1 + 4| = 5. |−9 + 4| = |−5| = 5. Oba wyniki są dobre.</p>
    <p>Na egzaminie to bywa zadanie zamknięte: „rozwiązaniami są liczby…”. Szukasz pary, nie jednej liczby.</p>
    <h3>Logarytm</h3>
    <p>Logarytm to pytanie o wykładnik. Mała liczba na dole to podstawa. Ta sama, co podstawa potęgi.</p>
    <p class="formula">log<sub>2</sub> 8 = 3, &nbsp; bo &nbsp; 2<sup>3</sup> = 8</p>
    <p class="formula">log<sub>a</sub> b = c &nbsp; oznacza &nbsp; a<sup>c</sup> = b</p>
    <p>log<sub>10</sub> 100 = 2, bo 10<sup>2</sup> = 100. log<sub>5</sub> 5 = 1, bo 5<sup>1</sup> = 5.</p>
    <p>Kalkulator prosty nie ma logarytmu. Zostaje ta definicja albo karta wzorów.</p>
    <p>Na karcie są trzy wzory. Nie wkuwasz ich. Masz poznać, który pasuje. Podstawa jest ta sama w całym wzorze.</p>
    <ul class="cases">
      <li>logarytm iloczynu to suma logarytmów: log (x · y) = log x + log y,</li>
      <li>logarytm ilorazu to różnica: log (x / y) = log x − log y,</li>
      <li>logarytm potęgi to wykładnik razy logarytm: log (x<sup>n</sup>) = n · log x.</li>
    </ul>
    <p>Przykład: log<sub>2</sub> 4 + log<sub>2</sub> 8 = log<sub>2</sub> (4 · 8) = log<sub>2</sub> 32 = 5.</p>
    <p>Liczba przed logarytmem wchodzi do potęgi: 3 · log<sub>5</sub> 2 = log<sub>5</sub> 2<sup>3</sup> = log<sub>5</sub> 8. Potem 3 · log<sub>5</sub> 2 + log<sub>5</sub> 3 = log<sub>5</sub> (8 · 3) = log<sub>5</sub> 24.</p>
    <p class="mistake"><strong>Częsty błąd.</strong> Zobaczyć log<sub>2</sub> 8 i policzyć 2<sup>8</sup>. To nie to. Logarytm pyta „jaki wykładnik”. Potęga ten wykładnik już ma.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Potęgi o tej samej podstawie</h3>
      <p class="ask">Liczba 3<sup>5</sup> · 3<sup>2</sup> / 3<sup>4</sup> jest równa</p>
      <ol class="options-static">
        <li>A. 3<sup>3</sup></li>
        <li>B. 3<sup>11</sup></li>
        <li>C. 9<sup>3</sup></li>
        <li>D. 3</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Wykładniki: 5 + 2 − 4 = 3. Podstawa zostaje 3.</p>
        <p>Odpowiedź: A. 3<sup>3</sup>.</p>
        <p>B byłoby przy dodaniu wszystkich wykładników, także tego z dzielenia. Przy dzieleniu wykładnik się odejmuje.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Pierwiastek w odpowiedzi</h3>
      <p class="ask">Liczba √72 jest równa</p>
      <ol class="options-static">
        <li>A. 6√2</li>
        <li>B. 8√3</li>
        <li>C. 36√2</li>
        <li>D. 2√6</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>72 = 36 · 2, a 36 jest kwadratem. √72 = √36 · √2 = 6√2.</p>
        <p>Odpowiedź: A.</p>
        <p>Sprawdzenie przez kalkulator, jeśli chcesz: √72 to około 8,49. A: 6 · 1,41 ≈ 8,49. D: 2 · 2,45 ≈ 4,9, za mało. C jest sześć razy za duże, bo 36 nie zostało spierwiastkowane.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Wartość bezwzględna</h3>
      <p class="ask">Rozwiązaniem równania |x − 2| = 6 są liczby</p>
      <ol class="options-static">
        <li>A. 4 i 8</li>
        <li>B. −4 i 8</li>
        <li>C. −8 i 4</li>
        <li>D. 8 i −8</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Liczba x − 2 jest równa 6 albo równa −6.</p>
        <p>x − 2 = 6 daje x = 8.</p>
        <p>x − 2 = −6 daje x = −4.</p>
        <p>Odpowiedź: B. −4 i 8.</p>
        <p>Sprawdzenie: |8 − 2| = 6. |−4 − 2| = |−6| = 6.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 4. Logarytm, czyli jaki wykładnik</h3>
      <p class="ask">Ile wynosi log<sub>2</sub> 32?</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Pytanie brzmi: 2 do której potęgi daje 32.</p>
        <p>2<sup>5</sup> = 32. Więc log<sub>2</sub> 32 = 5.</p>
        <p>To nie jest 2<sup>32</sup> i nie jest 16. Szesnaście to 2<sup>4</sup>.</p>
      </div>
    </article>
  `,
  quiz: [
    {
      id: "q1",
      prompt: "<p>Ile to jest 2<sup>4</sup> · 2<sup>3</sup> / 2<sup>5</sup>?</p>",
      choices: [
        { id: "b", html: "2<sup>12</sup>", correct: false },
        { id: "a", html: "2<sup>2</sup>, czyli 4", correct: true },
        { id: "c", html: "2<sup>6</sup>", correct: false },
        { id: "d", html: "4<sup>2</sup>", correct: false }
      ],
      explain: "<p>Wykładniki: 4 + 3 − 5 = 2. Podstawa zostaje 2. 2<sup>2</sup> = 4. Przy dzieleniu wykładnik się odejmuje, nie dodaje.</p>"
    },
    {
      id: "q2",
      prompt: "<p>Zapisz √45 w postaci „liczba razy pierwiastek”.</p>",
      choices: [
        { id: "b", html: "9√5", correct: false },
        { id: "c", html: "5√3", correct: false },
        { id: "a", html: "3√5", correct: true },
        { id: "d", html: "5√9", correct: false }
      ],
      explain: "<p>45 = 9 · 5, a 9 jest kwadratem. √45 = √9 · √5 = 3√5.</p>"
    },
    {
      id: "q3",
      prompt: "<p>Rozwiąż |x + 1| = 4. Podaj obie liczby.</p>",
      choices: [
        { id: "b", html: "x = 3 oraz x = 5", correct: false },
        { id: "a", html: "x = 3 oraz x = −5", correct: true },
        { id: "c", html: "x = −3 oraz x = 5", correct: false },
        { id: "d", html: "tylko x = 3", correct: false }
      ],
      explain: "<p>x + 1 = 4 albo x + 1 = −4. Stąd x = 3 albo x = −5. Sprawdzenie: |3 + 1| = 4, |−5 + 1| = 4. Szukasz pary.</p>"
    },
    {
      id: "q4",
      prompt: "<p>Która liczba jest większa: |−9| czy |4|? O ile?</p>",
      choices: [
        { id: "b", html: "|4| jest większa o 5", correct: false },
        { id: "a", html: "|−9| jest większa o 5", correct: true },
        { id: "c", html: "są równe", correct: false },
        { id: "d", html: "|−9| jest większa o 13", correct: false }
      ],
      explain: "<p>|−9| = 9, |4| = 4. Kreski wyrzucają znak. Większa jest 9, o 5.</p>"
    },
    {
      id: "q5",
      prompt: "<p>Ile wynosi log<sub>2</sub> 16?</p>",
      choices: [
        { id: "a", html: "4, bo 2<sup>4</sup> = 16", correct: true },
        { id: "b", html: "8, bo 16 / 2 = 8", correct: false },
        { id: "c", html: "32, bo 2 · 16 = 32", correct: false },
        { id: "d", html: "2, bo podstawa to 2", correct: false }
      ],
      explain: "<p>Logarytm pyta o wykładnik. 2<sup>4</sup> = 16, więc log<sub>2</sub> 16 = 4. To nie jest 2<sup>16</sup>.</p>"
    },
    {
      id: "q6",
      prompt: "<p>Które zdanie mówi to samo co log<sub>3</sub> 9 = 2?</p>",
      choices: [
        { id: "b", html: "2<sup>3</sup> = 9", correct: false },
        { id: "c", html: "9<sup>2</sup> = 3", correct: false },
        { id: "d", html: "3 · 2 = 9", correct: false },
        { id: "a", html: "3<sup>2</sup> = 9", correct: true }
      ],
      explain: "<p>log<sub>3</sub> 9 = 2 oznacza 3<sup>2</sup> = 9. Podstawa logarytmu staje się podstawą potęgi. Wynik logarytmu staje się wykładnikiem.</p>"
    }
  ]
});
