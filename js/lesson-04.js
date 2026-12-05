window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 4,
  title: "Funkcje",
  teaser: "Wykres, wzór, parametr, wykładnicza, odbicie punktu",
  samplePoints: 7,
  whySpeech:
    "Po co to jest. W arkuszu przykładowym samo czytanie jednego wykresu było za 3 punkty. Trzy krótkie pytania o ten sam rysunek. Sprawdzenie, czy punkt leży na prostej, było za 1 punkt. Razem 4 punkty, prawie bez algebry. Do tego dochodzą trzy krótkie typy, każdy za 1 punkt w tej próbce. Pierwszy: dla jakiego parametru prosta jest malejąca. Drugi: funkcja wykładnicza w treści. Robisz ją podstawieniem albo logarytmem z lekcji o liczbach. Trzeci: odbicie punktu względem zera. Oba znaki się zmieniają. Funkcja kwadratowa w pełnej wersji i f od x równe a przez x zostają na później.",
  explainSpeech:
    "Od zera. Funkcja przypisuje liczbie x dokładnie jedną liczbę y. Wzór f od x równa się minus 2 x plus 6 mówi: weź x, pomnóż przez minus 2, dodaj 6. To, co wyjdzie, jest wartością. Punkt na wykresie ma dwie współrzędne: x i y. Pierwsza to argument, druga to wartość. Punkt 1, 4 leży na wykresie wtedy, gdy po podstawieniu x równego 1 wychodzi y równe 4. Trzy pytania wracają na egzaminie. Miejsce zerowe: x, przy którym wykres przecina oś poziomą. Wtedy y równa się zero. Szukasz punktów na osi x, nie najniższego punktu. Wartość największa na przedziale: największe y w podanym kawałku osi x. To wysokość, nie najbardziej w prawo. Wartości ujemne: kawałek osi x, na którym wykres jest pod osią poziomą. Na samych miejscach zerowych wartość jest zerem, a zero nie jest ujemne. Do przedziału otwartego zer nie wciągasz. Zapis od 1 do 3 w nawiasach zwykłych znaczy od 1 do 3, bez końców. Zapis w nawiasach kwadratowych wciąga końce. Oś pozioma to x. Oś pionowa to y. W prawo x rośnie. W górę y rośnie. Funkcja liniowa f od x równa się a x plus b to prosta. Na tej lekcji tylko podstawiasz liczbę. f od x równa się minus 2 x plus 6 i x równa się 1: f od 1 równa się minus 2 razy 1 plus 6, czyli 4. Punkt 1, 4 leży na wykresie. Punkt 1, 5 nie leży, bo wyszło 4, a nie 5. Ujemne a nachyla prostą w dół, gdy idziesz w prawo. Teraz bierzesz ten warunek z literą. Funkcja m x plus b maleje, gdy m jest mniejsze od zera. Rośnie, gdy m jest większe od zera. Gdy m jest zerem, prosta jest pozioma i nie jest malejąca. Wolny wyraz b nie nachyla prostej. Patrzysz tylko na liczbę przy x. Jeśli ta liczba jest wyrażeniem, na przykład 2 m minus 6, piszesz: 2 m minus 6 mniejsze od zera. Stąd m mniejsze od 3. Częsty błąd to odwrócenie znaku. W dół idzie liczba ujemna przy x. Funkcja wykładnicza. f od x równa się a do potęgi x. Podstawiasz liczbę i liczysz potęgę. Przykład. Startujesz od 5. Co godzinę ilość się podwaja. Po 3 godzinach masz 5 razy 2 do trzeciej. Czyli 5 razy 8, czyli 40. Pytanie odwrotne. Po ilu godzinach jest 40. 5 razy 2 do n równa się 40. Dzielisz przez 5. 2 do n równa się 8. n równa się 3, bo 2 do trzeciej to 8. To jest ten sam logarytm. Logarytm przy podstawie 2 z 8 równa się 3. W próbce ten typ był za 1 punkt. Odbicie punktu. Punkt a, b odbity względem zera przechodzi na minus a, minus b. Oba znaki się zmieniają. Środek okręgu tak samo. Promień zostaje. W próbce to było 1 punkt. Równanie prostej zostaje na później.",
  whyHtml: `
    <p>W arkuszu przykładowym samo czytanie jednego wykresu było za 3 punkty. Trzy krótkie pytania o ten sam rysunek. Sprawdzenie, czy punkt leży na prostej danej wzorem, było za 1 punkt. Razem 4 punkty, prawie bez algebry.</p>
    <p>W tej samej próbce doszły trzy krótkie typy, każdy za 1 punkt: „dla jakiego m prosta jest malejąca”, funkcja wykładnicza w treści oraz odbicie punktu (a, b) względem (0, 0). Funkcja kwadratowa w pełnej wersji i f(x) = a/x zostają na później.</p>
  `,
  explainHtml: `
    <p>Funkcja przypisuje liczbie x dokładnie jedną liczbę y. Wzór f(x) = −2x + 6 mówi: weź x, pomnóż przez −2, dodaj 6. To, co wyjdzie, jest wartością.</p>
    <p>Punkt na wykresie ma dwie współrzędne: (x, y). Pierwsza to argument, druga to wartość. Punkt (1, 4) leży na wykresie wtedy, gdy po podstawieniu x = 1 wychodzi y = 4.</p>
    <h3>Co czytać z wykresu</h3>
    <p>Trzy pytania wracają na egzaminie. Nazwy znaczą coś prostego.</p>
    <ul class="cases">
      <li><strong>Miejsce zerowe.</strong> x, przy którym wykres przecina oś poziomą. Wtedy y = 0. Szukasz punktów na osi x, nie „najniższego punktu”.</li>
      <li><strong>Wartość największa na przedziale.</strong> Największe y w podanym kawałku osi x. To wysokość, nie „najbardziej w prawo”.</li>
      <li><strong>Wartości ujemne.</strong> Kawałek osi x, na którym wykres jest pod osią poziomą. Na miejscach zerowych wartość jest zerem, a zero nie jest ujemne. Do przedziału otwartego zer nie wciągasz.</li>
    </ul>
    <p class="formula">(1, 3) &nbsp; bez końców &nbsp;&nbsp; [1, 3] &nbsp; z końcami</p>
    <p>Oś pozioma to x. Oś pionowa to y. W prawo x rośnie. W górę y rośnie.</p>
    <h3>Funkcja liniowa</h3>
    <p>f(x) = ax + b to prosta. Na tej lekcji tylko podstawiasz liczbę.</p>
    <p class="formula">f(x) = −2x + 6, &nbsp; x = 1 &nbsp;→&nbsp; f(1) = 4</p>
    <p>Punkt (1, 4) leży na wykresie. Punkt (1, 5) nie leży, bo wyszło 4, a nie 5.</p>
    <p>Ujemne a nachyla prostą w dół, gdy idziesz w prawo.</p>
    <h3>Kiedy prosta maleje</h3>
    <p>f(x) = mx + b maleje, gdy liczba przy x jest ujemna. Rośnie, gdy jest dodatnia. Gdy jest zerem, prosta jest pozioma i nie jest malejąca.</p>
    <p class="formula">malejąca, gdy m &lt; 0</p>
    <p>Wolny wyraz b przesuwa prostą w górę albo w dół. Nie on decyduje o malejącej.</p>
    <p>Gdy przy x stoi wyrażenie, piszesz nierówność na to wyrażenie. f(x) = (2m − 6)x + 1 maleje, gdy 2m − 6 &lt; 0, czyli m &lt; 3.</p>
    <p class="mistake"><strong>Częsty błąd.</strong> Napisać m &gt; 0 przy pytaniu „kiedy maleje”. W dół idzie liczba ujemna przy x.</p>
    <h3>Funkcja wykładnicza, przez podstawienie</h3>
    <p>f(x) = a<sup>x</sup>. Podstawiasz liczbę i liczysz potęgę. W próbce ten typ, w treści praktycznej, był za 1 punkt. Da się go ruszyć logarytmem z lekcji o liczbach albo samym podstawieniem, gdy potęgę znasz.</p>
    <p>Startujesz od 5. Co godzinę ilość się podwaja. Po 3 godzinach: 5 · 2<sup>3</sup> = 5 · 8 = 40.</p>
    <p>Pytanie odwrotne: po ilu godzinach jest 40. 5 · 2<sup>n</sup> = 40. Dzielisz przez 5. 2<sup>n</sup> = 8. n = 3, bo 2<sup>3</sup> = 8. To samo zdanie co log<sub>2</sub> 8 = 3.</p>
    <p>Gdy w wykładniku stoi wyrażenie z literą, liczysz od środka: najpierw wykładnik, potem potęgę, na końcu resztę. T(t) = 3<sup>4 − t/2</sup> + 10. Dla t = 0 wykładnik to 4, więc T(0) = 81 + 10 = 91. Dla t = 2 wykładnik to 3, więc T(2) = 27 + 10 = 37.</p>
    <h3>Odbicie punktu względem zera</h3>
    <p>To już geometria analityczna, jeden krótki typ. W próbce był za 1 punkt. Odbicie punktu (a, b) względem (0, 0) to (−a, −b). Oba znaki się zmieniają.</p>
    <p class="formula">(a, b) → (−a, −b)</p>
    <p>Środek okręgu zmienia znaki tak samo. Promień zostaje. Równanie prostej zostaje na później. W próbce cały dział geometrii analitycznej był za 4 punkty, a samo równanie prostej za 3.</p>
    <p>Okrąg bywa podany równaniem. (x − a)<sup>2</sup> + (y − b)<sup>2</sup> = r<sup>2</sup> ma środek (a, b) i promień r. Znak w nawiasie jest odwrotny niż we współrzędnej, a po prawej stoi r do kwadratu.</p>
    <p class="formula">(x − 2)<sup>2</sup> + (y + 3)<sup>2</sup> = 16 &nbsp;→&nbsp; środek (2, −3), r = 4</p>
    <p>Po odbiciu względem (0, 0) środek to (−2, 3), więc równanie to (x + 2)<sup>2</sup> + (y − 3)<sup>2</sup> = 16. Prawa strona się nie zmienia.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Czy punkt leży na wykresie</h3>
      <p class="ask">Funkcja liniowa jest określona wzorem f(x) = −3x + 7. Na wykresie tej funkcji leży punkt</p>
      <ol class="options-static">
        <li>A. (−1, 4)</li>
        <li>B. (−1, 10)</li>
        <li>C. (−1, 11)</li>
        <li>D. (2, 7)</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Podstaw x = −1, bo trzy pierwsze odpowiedzi mają właśnie ten x.</p>
        <p>f(−1) = −3 · (−1) + 7 = 3 + 7 = 10.</p>
        <p>Punkt ma współrzędne (−1, 10). To odpowiedź B.</p>
        <p>Dla pewności D: f(2) = −6 + 7 = 1, a nie 7. Nie leży.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Jeden wykres, trzy pytania</h3>
      <p>Funkcja jest określona dla x od −3 do 5. Wykres to odcinki łączące po kolei punkty (−3, 2), (−1, 0), (0, −1), (2, −1), (3, 0), (5, 2). Między podanymi punktami linia jest prosta. Nie ma innych załamań.</p>
      <figure>
        <svg class="figure" viewBox="0 0 680 390" role="img" aria-label="Wykres od x równego −3 do x równego 5. Linia przez punkty (−3, 2), (−1, 0), (0, −1), (2, −1), (3, 0) i (5, 2).">
          <line class="axis" x1="56" y1="208" x2="656" y2="208" />
          <line class="axis" x1="296" y1="28" x2="296" y2="340" />
          <line class="tick" x1="176" y1="202" x2="176" y2="214" />
          <line class="tick" x1="416" y1="202" x2="416" y2="214" />
          <line class="tick" x1="536" y1="202" x2="536" y2="214" />
          <line class="tick" x1="290" y1="88" x2="302" y2="88" />
          <line class="tick" x1="290" y1="268" x2="302" y2="268" />
          <polyline class="plot" points="116,88 236,208 296,268 416,268 476,208 596,88" />
          <circle class="dot" cx="116" cy="88" r="5" />
          <circle class="dot" cx="236" cy="208" r="5" />
          <circle class="dot" cx="296" cy="268" r="5" />
          <circle class="dot" cx="416" cy="268" r="5" />
          <circle class="dot" cx="476" cy="208" r="5" />
          <circle class="dot" cx="596" cy="88" r="5" />
          <text x="78" y="78">(−3, 2)</text>
          <text x="168" y="198">(−1, 0)</text>
          <text x="304" y="292">(0, −1)</text>
          <text x="392" y="292">(2, −1)</text>
          <text x="488" y="232">(3, 0)</text>
          <text x="548" y="78">(5, 2)</text>
          <text x="640" y="200">x</text>
          <text x="306" y="24">y</text>
        </svg>
        <figcaption>Między (−3, 2) a (−1, 0) wykres schodzi na oś. Między (0, −1) a (2, −1) jest płasko, pod osią. Między (3, 0) a (5, 2) wchodzi na wysokość 2.</figcaption>
      </figure>
      <div class="solution">
        <p class="label">2a. Największa wartość w przedziale [0, 5]</p>
        <p>Patrzysz tylko na x od 0 do 5, łącznie z końcami. Wysokości: w x = 0 jest −1, do x = 2 nadal −1, w x = 3 jest 0, w x = 5 jest 2. Między 3 a 5 linia idzie od 0 do 2, więc nie przekracza 2. Największa wartość to 2.</p>
        <p class="label">2b. Gdzie wartości są ujemne</p>
        <p>Wykres jest pod osią od x = −1 do x = 3. W x = −1 i w x = 3 wartość jest 0, więc tych końców nie wciągasz. Przedział: (−1, 3).</p>
        <p class="label">2c. Miejsca zerowe</p>
        <p>Wykres siada na osi w (−1, 0) i w (3, 0). Innych przecięć z osią x nie ma. Liczby: −1 i 3.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Wartość z wzoru, bez wykresu</h3>
      <p class="ask">Funkcja f(x) = 4x − 5. Oblicz f(3).</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>f(3) = 4 · 3 − 5 = 12 − 5 = 7.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 4. Dla jakiego m prosta maleje</h3>
      <p class="ask">f(x) = (4 − m)x + 1. Dla jakich m funkcja jest malejąca?</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Liczba przy x to 4 − m. Ma być ujemna: 4 − m &lt; 0.</p>
        <p>4 &lt; m, czyli m &gt; 4.</p>
        <p>Wolne +1 nie wchodzi do warunku. Sprawdzenie: weź m = 5. Liczba przy x to 4 − 5 = −1. Ujemna, prosta maleje.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 5. Wykładnicza w treści</h3>
      <p class="ask">Na starcie jest 6. Co rok ilość jest 3 razy większa. Po ilu latach jest 54?</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Po n latach: 6 · 3<sup>n</sup> = 54.</p>
        <p>3<sup>n</sup> = 9. 3<sup>2</sup> = 9, więc n = 2.</p>
        <p>To samo: log<sub>3</sub> 9 = 2. Po 2 latach.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 6. Odbicie względem (0, 0)</h3>
      <p class="ask">Punkt (2, −5) i okrąg o środku (1, −4) oraz promieniu 3. Co z nich zostaje po odbiciu względem (0, 0)?</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Punkt: oba znaki na odwrót. (−2, 5).</p>
        <p>Środek okręgu: (−1, 4). Promień zostaje 3.</p>
      </div>
    </article>
  `,
  quizIntro: `
    <p>Pytania 1 i 2 są o wzorze g(x) = 2x − 6. Pytania 3 i 4 są o wykresie niżej. Odcinki przez punkty (−2, −1), (0, 0), (1, 2), (4, 2). Zakres x od −2 do 4.</p>
    <figure>
      <svg class="figure" viewBox="0 0 680 390" role="img" aria-label="Wykres od x równego −2 do x równego 4. Linia przez punkty (−2, −1), (0, 0), (1, 2) i dalej płasko do (4, 2).">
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
      <figcaption>Od x = −2 wykres jest pod osią, w x = 0 dotyka osi, potem wchodzi na wysokość 2 i do x = 4 idzie płasko.</figcaption>
    </figure>
  `,
  quiz: [
    {
      id: "q1",
      prompt: "<p>Czy punkt (5, 4) leży na wykresie g(x) = 2x − 6? Policz g(5).</p>",
      choices: [
        { id: "b", html: "Nie. g(5) = 4, a na wykresie miałoby być 5", correct: false },
        { id: "a", html: "Tak. g(5) = 4, punkt leży", correct: true },
        { id: "c", html: "Nie. g(5) = 16", correct: false },
        { id: "d", html: "Tak. g(5) = 10", correct: false }
      ],
      explain: "<p>g(5) = 2 · 5 − 6 = 10 − 6 = 4. Wyszło dokładnie y z punktu (5, 4). Punkt leży na wykresie.</p>"
    },
    {
      id: "q2",
      prompt: "<p>Podaj miejsce zerowe funkcji g(x) = 2x − 6, czyli x, dla którego g(x) = 0.</p>",
      choices: [
        { id: "a", html: "x = 3", correct: true },
        { id: "b", html: "x = −3", correct: false },
        { id: "c", html: "x = 6", correct: false },
        { id: "d", html: "x = 0", correct: false }
      ],
      explain: "<p>2x − 6 = 0, czyli 2x = 6, czyli x = 3. Miejsce zerowe to przecięcie z osią poziomą, nie „najniższy punkt”.</p>"
    },
    {
      id: "q3",
      prompt: "<p>Jaka jest największa wartość tej funkcji na całym zakresie wykresu?</p>",
      choices: [
        { id: "b", html: "4", correct: false },
        { id: "c", html: "−1", correct: false },
        { id: "d", html: "0", correct: false },
        { id: "a", html: "2", correct: true }
      ],
      explain: "<p>Najwyższy punkt z listy ma y = 2. Od x = 1 do x = 4 wykres jest płasko na 2. Największa wartość to wysokość, nie „najbardziej w prawo”. To 2, nie 4.</p>"
    },
    {
      id: "q4",
      prompt: "<p>Dla jakich x wartość jest ujemna? Podaj przedział.</p>",
      choices: [
        { id: "b", html: "(−2, 0)", correct: false },
        { id: "a", html: "[−2, 0)", correct: true },
        { id: "c", html: "[−2, 0]", correct: false },
        { id: "d", html: "(−2, 0]", correct: false }
      ],
      explain: "<p>Pod osią jest tylko kawałek od x = −2 do x = 0. W x = −2 wartość −1 jest ujemna, więc lewy koniec wchodzi. W x = 0 wartość jest już zerem, a zero nie jest ujemne. Przedział: [−2, 0).</p>"
    },
    {
      id: "q5",
      prompt: "<p>f(x) = (m + 2)x − 5. Dla jakich m funkcja jest malejąca?</p>",
      choices: [
        { id: "b", html: "m &gt; −2", correct: false },
        { id: "c", html: "m &lt; 2", correct: false },
        { id: "d", html: "m = −2", correct: false },
        { id: "a", html: "m &lt; −2", correct: true }
      ],
      explain: "<p>Liczba przy x to m + 2. Ma być ujemna: m + 2 &lt; 0, czyli m &lt; −2. Wolne −5 nie decyduje. Przy m = −2 liczba przy x jest zerem, prosta jest pozioma i nie maleje.</p>"
    },
    {
      id: "q6",
      prompt: "<p>Na starcie jest 4. Co godzinę ilość jest 3 razy większa. Po ilu godzinach jest 36?</p>",
      choices: [
        { id: "b", html: "po 3 godzinach", correct: false },
        { id: "c", html: "po 9 godzinach", correct: false },
        { id: "a", html: "po 2 godzinach", correct: true },
        { id: "d", html: "po 12 godzinach", correct: false }
      ],
      explain: "<p>4 · 3<sup>n</sup> = 36. 3<sup>n</sup> = 9. 3<sup>2</sup> = 9, więc n = 2. To samo zdanie: log<sub>3</sub> 9 = 2. Po 2 godzinach jest 4 · 9 = 36.</p>"
    },
    {
      id: "q7",
      prompt: "<p>Odbij względem (0, 0) punkt (−3, 4) oraz okrąg o środku (0, 2) i promieniu 6.</p>",
      choices: [
        { id: "b", html: "punkt (−3, −4); środek (0, −2), promień 6", correct: false },
        { id: "a", html: "punkt (3, −4); środek (0, −2), promień 6", correct: true },
        { id: "c", html: "punkt (3, −4); środek (0, −2), promień −6", correct: false },
        { id: "d", html: "punkt (4, −3); środek (2, 0), promień 6", correct: false }
      ],
      explain: "<p>Oba znaki punktu się zmieniają: (−3, 4) przechodzi na (3, −4). Środek (0, 2) przechodzi na (0, −2). Promień zostaje 6. Nie zamieniasz współrzędnych miejscami i nie zmieniasz znaku promienia.</p>"
    }
  ]
});
