window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 3,
  title: "Równania",
  teaser: "Iloczyn równy zero i równanie kwadratowe",
  samplePoints: 3,
  whySpeech:
    "Po co to jest. W arkuszu przykładowym ten kawałek był za 3 punkty: zadanie otwarte z równaniem kwadratowym za 2 punkty i zadanie zamknięte „ile jest rozwiązań” za 1 punkt. W kluczu tej próbki sama poprawnie policzona delta dawała już 1 punkt, nawet gdy ktoś nie doszedł do obu wyników. Wzór na deltę i na rozwiązania jest na karcie wzorów, w dziale funkcja kwadratowa. Twoja robota to ustawić równanie do postaci a x kwadrat plus b x plus c równa się zero i podstawić. Równania z ułamkami i równania dwukwadratowe są w podstawie. Na razie ich nie ruszasz.",
  explainSpeech:
    "Od zera. Iloczyn równy zero. Gdy mnożenie daje zero, któryś z czynników jest zerem. Innej drogi nie ma. Liczba razy liczba jest zerem tylko wtedy, gdy w mnożeniu siedzi zero. x minus 2 razy x plus 5 równa się zero oznacza: albo x minus 2 równa się zero, czyli x równa się 2, albo x plus 5 równa się zero, czyli x równa się minus 5. Dwa nawiasy, dwa rozwiązania. Trzy nawiasy, trzy rozwiązania. Zero z nawiasu też jest rozwiązaniem. x razy x minus 4 równa się zero daje x równa się 0 albo x równa się 4. Ludzie gubią x równa się 0, bo przy x nic nie napisano. Napisane jest: jeden czynnik to samo x. Równanie kwadratowe ma postać a x kwadrat plus b x plus c równa się zero. a, b i c to liczby. a nie może być zerem, bo wtedy nie ma x kwadrat. Przykład: x kwadrat minus x minus 6 równa się zero. Tu a równa się 1, b równa się minus 1, c równa się minus 6. Znak stoi przy liczbie. Minus przed x to b równa się minus 1, nie b równa się 1. Na karcie jest wyróżnik, czyli delta. Delta równa się b kwadrat minus 4 a c. Gdy delta jest większa od zera, są dwa rozwiązania: x równa się minus b plus pierwiastek z delty, przez 2 a, oraz x równa się minus b minus pierwiastek z delty, przez 2 a. Gdy delta jest równa zero, jest jedno rozwiązanie: x równa się minus b przez 2 a. Gdy delta jest mniejsza od zera, nie ma rozwiązań w liczbach rzeczywistych. Na tej ścieżce ćwiczysz przypadek, w którym delta jest kwadratem: 1, 4, 9, 16, 25, 36, 49. Wtedy pierwiastek jest liczbą całkowitą i kalkulator nie jest potrzebny. Jak delta nie jest kwadratem, pierwiastek z delty zostawiasz albo liczysz kalkulatorem. W zadaniu otwartym piszesz kolejne linie. Sam wynik na boku, bez liczenia, nie wystarcza.",
  whyHtml: `
    <p>W arkuszu przykładowym ten kawałek był za 3 punkty: zadanie otwarte z równaniem kwadratowym za 2 punkty i zadanie zamknięte „ile jest rozwiązań” za 1 punkt.</p>
    <p>W kluczu tej próbki sama poprawnie policzona delta dawała już 1 punkt, nawet gdy ktoś nie doszedł do obu wyników. W zadaniu otwartym piszesz kolejne linie.</p>
    <p class="card-note"><strong>Karta wzorów.</strong> Delta i rozwiązania są w dziale „funkcja kwadratowa”. Twoja robota to ustawić równanie do postaci ax<sup>2</sup> + bx + c = 0 i podstawić.</p>
    <p>Równania z ułamkami i równania dwukwadratowe są w podstawie. Na razie ich nie ruszasz.</p>
  `,
  explainHtml: `
    <h3>Iloczyn równy zero</h3>
    <p>Gdy mnożenie daje zero, któryś z czynników jest zerem. Innej drogi nie ma. Liczba razy liczba jest zerem tylko wtedy, gdy w mnożeniu siedzi zero.</p>
    <p>(x − 2)(x + 5) = 0 oznacza:</p>
    <ul class="cases">
      <li>albo x − 2 = 0, czyli x = 2,</li>
      <li>albo x + 5 = 0, czyli x = −5.</li>
    </ul>
    <p>Dwa nawiasy, dwa rozwiązania. Trzy nawiasy, trzy rozwiązania. Zero z nawiasu też jest rozwiązaniem.</p>
    <p class="formula">x(x − 4) = 0</p>
    <p>daje x = 0 albo x = 4.</p>
    <p class="mistake"><strong>Częsty błąd.</strong> Zgubienie x = 0, bo „przy x nic nie napisano”. Napisane jest: jeden czynnik to samo x.</p>
    <h3>Równanie kwadratowe</h3>
    <p>Ma postać ax<sup>2</sup> + bx + c = 0. a, b i c to liczby. a nie może być zerem, bo wtedy nie ma x<sup>2</sup>.</p>
    <p>Przykład: x<sup>2</sup> − x − 6 = 0. Tu a = 1, b = −1, c = −6. Znak stoi przy liczbie. Minus przed x to b = −1, nie b = 1.</p>
    <p>Na karcie jest wyróżnik, czyli delta:</p>
    <p class="formula">Δ = b<sup>2</sup> − 4ac</p>
    <ul class="cases">
      <li>gdy Δ jest większa od 0, są dwa rozwiązania,</li>
      <li>gdy Δ jest równa 0, jest jedno rozwiązanie: x = −b / (2a),</li>
      <li>gdy Δ jest mniejsza od 0, nie ma rozwiązań w liczbach rzeczywistych.</li>
    </ul>
    <p class="formula">x = <span class="frac"><span>−b ± √Δ</span><span>2a</span></span></p>
    <p>Bierzesz raz plus i raz minus. Dzielisz przez 2a, nie przez samo 2, gdy a nie jest jedynką.</p>
    <p>Na tej ścieżce ćwiczysz przypadek, w którym delta jest kwadratem: 1, 4, 9, 16, 25, 36, 49. Wtedy pierwiastek jest liczbą całkowitą i kalkulator nie jest potrzebny. Jak delta nie jest kwadratem, √Δ zostawiasz albo liczysz kalkulatorem.</p>
    <p class="mistake"><strong>Dwa miejsca, w których ginie punkt.</strong> Podwójny minus przy −b, gdy b samo jest ujemne. Oraz dzielenie przez 2, gdy w mianowniku ma być 2a.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Trzy nawiasy, trzy rozwiązania</h3>
      <p class="ask">Równanie x(x − 5)(2x + 6) = 0 ma w zbiorze liczb rzeczywistych dokładnie</p>
      <ol class="options-static">
        <li>A. dwa rozwiązania: 0 i 5</li>
        <li>B. dwa rozwiązania: 5 i −3</li>
        <li>C. trzy rozwiązania: 0, 5 i −3</li>
        <li>D. trzy rozwiązania: 0, 5 i 3</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>x = 0.</p>
        <p>x − 5 = 0, czyli x = 5.</p>
        <p>2x + 6 = 0, czyli 2x = −6, czyli x = −3.</p>
        <p>Odpowiedź: C.</p>
        <p>D ma zły znak przy trzecim rozwiązaniu. Z 2x + 6 = 0 wychodzi minus.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Równanie kwadratowe, zapis jak w zadaniu otwartym</h3>
      <p class="ask">Rozwiąż x<sup>2</sup> − x − 6 = 0.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>a = 1, b = −1, c = −6.</p>
        <p>Δ = (−1)<sup>2</sup> − 4 · 1 · (−6) = 1 + 24 = 25.</p>
        <p>√Δ = 5. Delta jest większa od zera, więc są dwa rozwiązania.</p>
        <p>x<sub>1</sub> = (−b + 5) / (2a) = (1 + 5) / 2 = 6 / 2 = 3.</p>
        <p>x<sub>2</sub> = (−b − 5) / (2a) = (1 − 5) / 2 = −4 / 2 = −2.</p>
        <p>Tu −b = −(−1) = 1. Ten podwójny minus jest miejscem, w którym najczęściej ginie punkt.</p>
        <p>Rozwiązania: x = 3 albo x = −2.</p>
        <p>Sprawdzenie. Dla 3: 9 − 3 − 6 = 0. Dla −2: 4 − (−2) − 6 = 4 + 2 − 6 = 0.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Delta, gdy a nie jest jedynką</h3>
      <p class="ask">Rozwiąż 2x<sup>2</sup> + x − 3 = 0.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>a = 2, b = 1, c = −3.</p>
        <p>Δ = 1<sup>2</sup> − 4 · 2 · (−3) = 1 + 24 = 25. √Δ = 5.</p>
        <p>x<sub>1</sub> = (−1 + 5) / (2 · 2) = 4 / 4 = 1.</p>
        <p>x<sub>2</sub> = (−1 − 5) / 4 = −6 / 4 = −3/2.</p>
        <p>Rozwiązania: x = 1 albo x = −3/2.</p>
        <p>Dzielenie jest przez 2a, czyli przez 4, nie przez 2. To drugi częsty zgon punktu.</p>
        <p>Sprawdzenie dla x = 1: 2 + 1 − 3 = 0. Dla x = −3/2: 2 · 9/4 + (−3/2) − 3 = 9/2 − 3/2 − 3 = 3 − 3 = 0.</p>
      </div>
    </article>
  `,
  quiz: [
    {
      id: "q1",
      prompt: "<p>Podaj wszystkie rozwiązania równania (x + 2)(x − 7) = 0.</p>",
      choices: [
        { id: "b", html: "x = 2 oraz x = 7", correct: false },
        { id: "c", html: "x = −2 oraz x = −7", correct: false },
        { id: "d", html: "tylko x = 7", correct: false },
        { id: "a", html: "x = −2 oraz x = 7", correct: true }
      ],
      explain: "<p>x + 2 = 0 albo x − 7 = 0. Czyli x = −2 albo x = 7. Dwa nawiasy, dwa rozwiązania.</p>"
    },
    {
      id: "q2",
      prompt: "<p>Ile rozwiązań ma równanie x(x + 1)(x − 1) = 0? Wypisz je.</p>",
      choices: [
        { id: "b", html: "dwa: −1 i 1", correct: false },
        { id: "a", html: "trzy: 0, −1 i 1", correct: true },
        { id: "c", html: "trzy: −1, 1 i 2", correct: false },
        { id: "d", html: "jedno: 0", correct: false }
      ],
      explain: "<p>Czynniki: x = 0, x + 1 = 0 daje x = −1, x − 1 = 0 daje x = 1. Zero z pierwszego nawiasu też jest rozwiązaniem.</p>"
    },
    {
      id: "q3",
      prompt: "<p>Rozwiąż x<sup>2</sup> − 5x + 6 = 0. Która linia jest dobra?</p>",
      choices: [
        { id: "b", html: "Δ = 1, x = 6 oraz x = 4", correct: false },
        { id: "c", html: "Δ = 1, x = −3 oraz x = −2", correct: false },
        { id: "a", html: "Δ = 1, x = 3 oraz x = 2", correct: true },
        { id: "d", html: "Δ = 49, x = 6 oraz x = −1", correct: false }
      ],
      explain: "<p>a = 1, b = −5, c = 6. Δ = (−5)<sup>2</sup> − 4 · 1 · 6 = 25 − 24 = 1. √Δ = 1. −b = 5. x = (5 + 1) / 2 = 3 oraz x = (5 − 1) / 2 = 2. Samo policzenie delty w zadaniu otwartym bywa już warte punkt. Zapisz ją.</p>"
    },
    {
      id: "q4",
      prompt: "<p>W równaniu x<sup>2</sup> + 4x + 4 = 0 policz deltę. Ile jest rozwiązań?</p>",
      choices: [
        { id: "b", html: "Δ = 0, brak rozwiązań", correct: false },
        { id: "a", html: "Δ = 0, jedno rozwiązanie: x = −2", correct: true },
        { id: "c", html: "Δ = 32, dwa rozwiązania", correct: false },
        { id: "d", html: "Δ = 0, x = 2", correct: false }
      ],
      explain: "<p>a = 1, b = 4, c = 4. Δ = 16 − 16 = 0. Jedno rozwiązanie: x = −b / (2a) = −4 / 2 = −2. Sprawdzenie: 4 − 8 + 4 = 0.</p>"
    }
  ]
});
