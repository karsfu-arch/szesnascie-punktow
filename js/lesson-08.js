window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 8,
  title: "Planimetria",
  teaser: "Proporcja i typ trójkąta",
  samplePoints: 3,
  whySpeech:
    "Po co to jest. W arkuszu przykładowym ten kawałek był za 3 punkty: twierdzenie Talesa w zadaniu zamkniętym za 1 punkt oraz zadanie otwarte „wykaż, że trójkąt jest rozwartokątny” za 2 punkty. W kluczu tej próbki samo zapisanie właściwego porównania kwadratów boków dawało 1 punkt. Drugi punkt dochodził za zdanie z wnioskiem. Pole rombu i twierdzenie o stycznej zostawiasz. Romb w próbce wymagał sinusa kąta 120 stopni. Na karcie wzorów jest twierdzenie Pitagorasa razem z odwrotnym: jeśli a kwadrat plus b kwadrat równa się c kwadrat, to kąt naprzeciw boku c jest prosty. Jest też twierdzenie Talesa. Nierówność dla kąta rozwartego w odczytanym tekście karty nie jest wypisana osobno. Uczysz się jej tutaj. W próbce taka nierówność była uznana za pełne rozwiązanie.",
  explainSpeech:
    "Od zera. Tales, wersja na 1 punkt. Dwie proste wychodzą z jednego punktu. Przecina je para prostych równoległych. Odcinki na jednej prostej są w tej samej proporcji co odcinki na drugiej. B leży na jednej prostej między A i C. D leży na drugiej między A i E. Równoległe są odcinki B D i C E, nie boki idące od A. Wtedy odcinki od wierzchołka są w tej samej proporcji: długość A B przez długość A C równa się długość A D przez długość A E. Tak samo kawałki między punktami: A B przez B C równa się A D przez D E. Zasada jest jedna: odpowiadające sobie odcinki dzielisz przez siebie i dostajesz to samo. Liczby z rysunku wstawiasz do proporcji i rozwiązujesz jak zwykłe równanie. 4 przez 6 równa się 6 przez x oznacza 4 x równa się 36, czyli x równa się 9. Zanim podzielisz, sprawdź, które odcinki sobie odpowiadają. Krótszy z dłuższym na jednej prostej idzie w parze z krótszym i dłuższym na drugiej. Nie mieszaj kawałka do wierzchołka z całością do wierzchołka w jednej proporcji. Typ trójkąta po bokach. Najdłuższy bok leży naprzeciw największego kąta. To zdanie warto napisać w rozwiązaniu. Nazwij najdłuższy bok c, a dwa pozostałe a i b. Gdy a kwadrat plus b kwadrat równa się c kwadrat, kąt naprzeciw c jest prosty. To jest na karcie. Gdy a kwadrat plus b kwadrat jest mniejsze od c kwadrat, kąt naprzeciw c jest rozwarty. Najdłuższy bok jest za długi na kąt prosty. Gdy a kwadrat plus b kwadrat jest większe od c kwadrat, kąt naprzeciw c jest ostry, a skoro to największy kąt, cały trójkąt jest ostrokątny. Boki 3, 4, 5: 9 plus 16 równa się 25. Kąt prosty. Boki 2, 3, 6 nie tworzą trójkąta, bo 2 plus 3 nie jest większe od 6. Zanim liczysz kwadraty, sprawdź: suma dwóch krótszych ma być większa od najdłuższego. W zadaniu „wykaż” ostatnie zdanie ma paść wprost: trójkąt jest rozwartokątny. Same liczby bez tego zdania w próbce nie brały pełnych punktów.",
  whyHtml: `
    <p>W arkuszu przykładowym ten kawałek był za 3 punkty: twierdzenie Talesa w zadaniu zamkniętym za 1 punkt oraz zadanie otwarte „wykaż, że trójkąt jest rozwartokątny” za 2 punkty.</p>
    <p>W kluczu tej próbki samo zapisanie właściwego porównania kwadratów boków dawało 1 punkt. Drugi punkt dochodził za zdanie z wnioskiem.</p>
    <p>Pole rombu i twierdzenie o stycznej zostawiasz. Romb w próbce wymagał sinusa kąta 120°.</p>
    <p class="card-note"><strong>Karta wzorów.</strong> Jest twierdzenie Pitagorasa razem z odwrotnym: jeśli a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>, to kąt naprzeciw boku c jest prosty. Jest też Tales. Nierówność dla kąta rozwartego w odczytanym tekście karty nie jest wypisana osobno. Uczysz się jej tutaj. W próbce taka nierówność była uznana za pełne rozwiązanie.</p>
  `,
  explainHtml: `
    <h3>Tales, wersja na 1 punkt</h3>
    <p>Dwie proste wychodzą z jednego punktu. Przecina je para prostych równoległych. Odcinki na jednej prostej są w tej samej proporcji co odcinki na drugiej.</p>
    <figure>
      <svg class="figure" viewBox="0 0 440 320" role="img" aria-label="Z punktu A wychodzą dwie proste. Na jednej leżą B i C, na drugiej D i E. Odcinek BD jest równoległy do odcinka CE.">
        <line class="edge" x1="190" y1="28" x2="40" y2="250" />
        <line class="edge" x1="190" y1="28" x2="360" y2="250" />
        <line class="edge" x1="107" y1="150" x2="283" y2="150" />
        <line class="edge" x1="40" y1="250" x2="360" y2="250" />
        <line class="mark" x1="186" y1="142" x2="186" y2="158" />
        <line class="mark" x1="200" y1="142" x2="200" y2="158" />
        <line class="mark" x1="190" y1="242" x2="190" y2="258" />
        <line class="mark" x1="204" y1="242" x2="204" y2="258" />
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
      <figcaption>B jest między A i C. D jest między A i E. Równoległe są BD i CE, nie boki idące od A.</figcaption>
    </figure>
    <p>Odcinki od wierzchołka są w tej samej proporcji:</p>
    <p class="formula"><span class="frac"><span>|AB|</span><span>|AC|</span></span> = <span class="frac"><span>|AD|</span><span>|AE|</span></span></p>
    <p>Tak samo kawałki między punktami:</p>
    <p class="formula"><span class="frac"><span>|AB|</span><span>|BC|</span></span> = <span class="frac"><span>|AD|</span><span>|DE|</span></span></p>
    <p>Zasada jest jedna: odpowiadające sobie odcinki dzielisz przez siebie i dostajesz to samo.</p>
    <p>Liczby z rysunku wstawiasz do proporcji i rozwiązujesz jak zwykłe równanie. 4/6 = 6/x oznacza 4x = 36, czyli x = 9.</p>
    <p>Odcinki równoległe też są w tej proporcji, ale tylko z odcinkami liczonymi od wierzchołka:</p>
    <p class="formula"><span class="frac"><span>|BD|</span><span>|CE|</span></span> = <span class="frac"><span>|AB|</span><span>|AC|</span></span></p>
    <p>|AB| = 2, |AC| = 6 i |CE| = 9 dają |BD| = 9 · 2/6 = 3. Kawałka |BC| tu nie bierzesz.</p>
    <p>Proste mogą też krzyżować się w punkcie S między dwiema równoległymi, jak litera X. A i C leżą na jednej równoległej, B i D na drugiej. Wtedy |AC| / |BD| = |SA| / |SB|. Na karcie wzorów twierdzenie Talesa ma oba te rysunki.</p>
    <p class="mistake"><strong>Częsty błąd.</strong> Pomieszanie „kawałka do wierzchołka” z „całością do wierzchołka” w jednej proporcji. Krótszy z dłuższym na jednej prostej idzie w parze z krótszym i dłuższym na drugiej.</p>
    <h3>Typ trójkąta po bokach</h3>
    <p>Najdłuższy bok leży naprzeciw największego kąta. To zdanie jest w podstawie i warto je napisać w rozwiązaniu.</p>
    <p>Nazwij najdłuższy bok c, a dwa pozostałe a i b.</p>
    <ul class="cases">
      <li>a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup> — kąt naprzeciw c jest prosty. To jest na karcie.</li>
      <li>a<sup>2</sup> + b<sup>2</sup> &lt; c<sup>2</sup> — kąt naprzeciw c jest rozwarty. Najdłuższy bok jest „za długi” na kąt prosty.</li>
      <li>a<sup>2</sup> + b<sup>2</sup> &gt; c<sup>2</sup> — kąt naprzeciw c jest ostry, a skoro to największy kąt, cały trójkąt jest ostrokątny.</li>
    </ul>
    <p>Boki 3, 4, 5: 9 + 16 = 25. Kąt prosty.</p>
    <p>Boki 2, 3, 6 nie tworzą trójkąta, bo 2 + 3 nie jest większe od 6. Zanim liczysz kwadraty, sprawdź: suma dwóch krótszych ma być większa od najdłuższego.</p>
    <p>W zadaniu „wykaż” ostatnie zdanie ma paść wprost: „trójkąt jest rozwartokątny”. Same liczby bez tego zdania w próbce nie brały pełnych punktów.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Proporcja</h3>
      <p class="ask">Z punktu A wychodzą dwie proste. Na pierwszej B jest między A i C, |AB| = 4, |AC| = 6. Na drugiej D jest między A i E, |AD| = 6. Prosta BD jest równoległa do prostej CE. Oblicz |AE|.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Odpowiadają sobie odcinki od wierzchołka A:</p>
        <p>|AB| / |AC| = |AD| / |AE|</p>
        <p>4/6 = 6/|AE|</p>
        <p>4 · |AE| = 36</p>
        <p>|AE| = 9</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Trójkąt rozwartokątny, zapis jak w zadaniu otwartym</h3>
      <p class="ask">Dany jest trójkąt o bokach 4, 5 i 7. Wykaż, że trójkąt jest rozwartokątny.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Najdłuższy bok ma długość 7. Największy kąt leży naprzeciw tego boku.</p>
        <p>Sprawdzenie, że trójkąt w ogóle istnieje: 4 + 5 = 9, a 9 &gt; 7.</p>
        <p>Kwadraty dwóch krótszych boków: 4<sup>2</sup> + 5<sup>2</sup> = 16 + 25 = 41.</p>
        <p>Kwadrat najdłuższego: 7<sup>2</sup> = 49.</p>
        <p>41 &lt; 49, czyli 4<sup>2</sup> + 5<sup>2</sup> &lt; 7<sup>2</sup>.</p>
        <p>Suma kwadratów dwóch krótszych boków jest mniejsza od kwadratu najdłuższego, więc kąt naprzeciw boku o długości 7 jest większy od 90°. Trójkąt jest rozwartokątny.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Trójkąt prostokątny</h3>
      <p class="ask">Boki 6, 8 i 10.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Najdłuższy ma 10. 6<sup>2</sup> + 8<sup>2</sup> = 36 + 64 = 100. 10<sup>2</sup> = 100.</p>
        <p>36 + 64 = 100, więc kąt naprzeciw boku 10 jest prosty. Trójkąt jest prostokątny.</p>
        <p>To jest twierdzenie z karty. W zadaniu „wykaż, że prostokątny” piszesz tę równość i wniosek.</p>
      </div>
    </article>
  `,
  quiz: [
    {
      id: "q1",
      prompt: "<p>|AB| = 3, |AC| = 9, |AD| = 4, ten sam układ co na rysunku: BD równoległe do CE. Oblicz |AE|.</p>",
      choices: [
        { id: "b", html: "10", correct: false },
        { id: "c", html: "9", correct: false },
        { id: "d", html: "6", correct: false },
        { id: "a", html: "12", correct: true }
      ],
      explain: "<p>3/9 = 4/|AE|, więc 3 · |AE| = 36, |AE| = 12. Krótszy z dłuższym od wierzchołka na jednej prostej idzie w parze z krótszym i dłuższym na drugiej.</p>"
    },
    {
      id: "q2",
      prompt: "<p>Boki 5, 5 i 6. Jaki to trójkąt?</p>",
      choices: [
        { id: "b", html: "prostokątny, bo 25 + 25 = 50", correct: false },
        { id: "c", html: "rozwartokątny, bo 6 jest najdłuższe", correct: false },
        { id: "d", html: "to nie jest trójkąt", correct: false },
        { id: "a", html: "ostrokątny, bo 50 &gt; 36", correct: true }
      ],
      explain: "<p>Najdłuższy bok 6. 5 + 5 &gt; 6, więc trójkąt istnieje. 5<sup>2</sup> + 5<sup>2</sup> = 25 + 25 = 50. 6<sup>2</sup> = 36. 50 &gt; 36, więc największy kąt jest ostry. Trójkąt jest ostrokątny.</p>"
    },
    {
      id: "q3",
      prompt: "<p>Boki 5, 6 i 10. Jaki to trójkąt?</p>",
      choices: [
        { id: "b", html: "prostokątny", correct: false },
        { id: "a", html: "rozwartokątny", correct: true },
        { id: "c", html: "ostrokątny", correct: false },
        { id: "d", html: "to nie jest trójkąt", correct: false }
      ],
      explain: "<p>Najdłuższy bok 10. 5 + 6 = 11 &gt; 10, więc trójkąt istnieje. 25 + 36 = 61, a 100 &gt; 61. 5<sup>2</sup> + 6<sup>2</sup> &lt; 10<sup>2</sup>, więc kąt naprzeciw boku 10 jest rozwarty. Trójkąt jest rozwartokątny. W zadaniu „wykaż” to ostatnie zdanie piszesz wprost.</p>"
    }
  ]
});
