window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 7,
  title: "Prawdopodobieństwo",
  teaser: "Klasyczna definicja i tabelka",
  samplePoints: 3,
  whySpeech:
    "Po co to jest. W arkuszu przykładowym było jedno zadanie otwarte za 3 punkty: losowanie dwa razy ze zwracaniem i pytanie, w ilu przypadkach suma ma podaną własność. W kluczu tej próbki sam poprawny licznik wszystkich możliwości dawał 1 punkt. Dopisanie listy przypadków sprzyjających podnosiło wynik, zanim jeszcze powstał ułamek. Wzór jest na karcie wzorów, w dziale prawdopodobieństwa: liczba wyników sprzyjających przez liczbę wszystkich wyników. Pisane: kreski A przez kreski omega. Kreski to liczba elementów, nie wartość bezwzględna. Omega to komplet wszystkich równie możliwych wyników. Odchylenie standardowe i wartość oczekiwana są w podstawie i na karcie. W próbce ich nie było. Na tej ścieżce ich nie liczysz.",
  explainSpeech:
    "Od zera. Model klasyczny działa, gdy każdy pojedynczy wynik jest tak samo prawdopodobny. Rzut uczciwą monetą, losowanie liczby z podanego zbioru, kość do gry. Wtedy nie zgadujesz na czucie. Dzielisz dwie liczby. Losowanie ze zwracaniem znaczy: po pierwszym losowaniu liczba wraca do puli. Drugie losowanie ma ten sam zestaw. Para 1, 2 jest inna niż para 2, 1. Kolejność się liczy. Zbiór 1, 2, 3, 4, dwa razy ze zwracaniem. Wszystkich par jest 4 razy 4, czyli 16. To jest liczba elementów omega. W zadaniu otwartym tabelka wszystkich par jest już robotą, za którą w próbce dawali punkt. Najpierw ją zrób, potem szukaj warunku. Suma równa 5. Pary: 1 i 4, 2 i 3, 3 i 2, 4 i 1. Cztery pary. Prawdopodobieństwo 4 przez 16, czyli 1 przez 4. Skracasz ułamek, jeśli się da. 4 przez 16 i 1 przez 4 to ten sam wynik. W próbce klucz przyjmował ułamek skrócony. Suma jest dzielnikiem liczby 12 znaczy: suma dzieli 12 bez reszty. Dzielniki 12 to 1, 2, 3, 4, 6 i 12. Zanim liczysz pary, wypisz tę listę. Potem zostawiasz tylko te sumy, które na liście są.",
  whyHtml: `
    <p>W arkuszu przykładowym było jedno zadanie otwarte za 3 punkty: losowanie dwa razy ze zwracaniem i pytanie, w ilu przypadkach suma ma podaną własność.</p>
    <p>W kluczu tej próbki sam poprawny licznik wszystkich możliwości dawał 1 punkt. Dopisanie listy przypadków sprzyjających podnosiło wynik, zanim jeszcze powstał ułamek. Najpierw tabelka, potem warunek, na końcu ułamek.</p>
    <p class="card-note"><strong>Karta wzorów.</strong> P(A) = (liczba wyników sprzyjających) / (liczba wszystkich wyników), pisane |A| / |Ω|. Kreski to liczba elementów, nie wartość bezwzględna. Ω to komplet wszystkich równie możliwych wyników.</p>
    <p>Odchylenie standardowe i wartość oczekiwana są w podstawie i na karcie. W próbce ich nie było. Na tej ścieżce ich nie liczysz.</p>
  `,
  explainHtml: `
    <p>Model klasyczny działa, gdy każdy pojedynczy wynik jest tak samo prawdopodobny. Rzut uczciwą monetą, losowanie liczby z podanego zbioru, kość do gry. Wtedy nie zgadujesz „na czucie”. Dzielisz dwie liczby.</p>
    <p class="formula">P(A) = <span class="frac"><span>|A|</span><span>|Ω|</span></span></p>
    <h3>Losowanie ze zwracaniem</h3>
    <p>„Ze zwracaniem” znaczy: po pierwszym losowaniu liczba wraca do puli. Drugie losowanie ma ten sam zestaw. Para (1, 2) jest inna niż (2, 1). Kolejność się liczy.</p>
    <p>Zbiór {1, 2, 3, 4}, dwa razy ze zwracaniem. Wszystkich par jest 4 · 4 = 16. To jest |Ω|.</p>
    <div class="table-wrap">
      <table class="pairs">
        <caption>Wszystkie pary. Wiersz to pierwsza liczba, kolumna druga.</caption>
        <thead>
          <tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
        </thead>
        <tbody>
          <tr><th>1</th><td>(1, 1)</td><td>(1, 2)</td><td>(1, 3)</td><td>(1, 4)</td></tr>
          <tr><th>2</th><td>(2, 1)</td><td>(2, 2)</td><td>(2, 3)</td><td>(2, 4)</td></tr>
          <tr><th>3</th><td>(3, 1)</td><td>(3, 2)</td><td>(3, 3)</td><td>(3, 4)</td></tr>
          <tr><th>4</th><td>(4, 1)</td><td>(4, 2)</td><td>(4, 3)</td><td>(4, 4)</td></tr>
        </tbody>
      </table>
    </div>
    <p>W zadaniu otwartym taka tabelka jest już robotą, za którą w próbce dawali punkt. Najpierw ją zrób, potem szukaj warunku.</p>
    <h3>Warunek na sumę</h3>
    <p>Suma równa 5. Przechodzisz tabelkę i liczysz pary: (1, 4), (2, 3), (3, 2), (4, 1). Cztery pary. |A| = 4.</p>
    <p class="formula">P(A) = 4/16 = 1/4</p>
    <p>Skracasz ułamek, jeśli się da. 4/16 i 1/4 to ten sam wynik. W próbce klucz przyjmował ułamek skrócony.</p>
    <h3>Dzielniki, gdy treść ich używa</h3>
    <p>„Suma jest dzielnikiem liczby 12” znaczy: suma dzieli 12 bez reszty. Dzielniki 12 to 1, 2, 3, 4, 6, 12. Zanim liczysz pary, wypisz tę listę. Potem zostawiasz tylko te sumy, które na liście są.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Iloczyn, mały zbiór</h3>
      <p class="ask">Ze zbioru {1, 2, 3} losujemy dwa razy po jednej liczbie ze zwracaniem. Oblicz prawdopodobieństwo, że iloczyn wylosowanych liczb jest równy 6.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Wynik to para (pierwsza, druga). |Ω| = 3 · 3 = 9.</p>
        <p>Wszystkie pary: (1,1), (1,2), (1,3), (2,1), (2,2), (2,3), (3,1), (3,2), (3,3).</p>
        <p>Iloczyn 6: 2 · 3 = 6 i 3 · 2 = 6. Pary (2, 3) i (3, 2). Para (1, 6) nie istnieje, bo 6 nie ma w zbiorze.</p>
        <p>|A| = 2. P(A) = 2/9.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Suma parzysta</h3>
      <p class="ask">Ze zbioru {1, 2, 3, 4} losujemy dwa razy ze zwracaniem. Oblicz prawdopodobieństwo, że suma jest parzysta.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>|Ω| = 16. Tabelka jest wyżej.</p>
        <p>Suma parzysta, gdy obie liczby są parzyste albo obie nieparzyste.</p>
        <p>Nieparzyste: 1 i 3. Pary: (1,1), (1,3), (3,1), (3,3). Cztery.</p>
        <p>Parzyste: 2 i 4. Pary: (2,2), (2,4), (4,2), (4,4). Cztery.</p>
        <p>|A| = 8. P(A) = 8/16 = 1/2.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Dzielnik</h3>
      <p class="ask">Ze zbioru {1, 2, 3} losujemy dwa razy ze zwracaniem. Zdarzenie A: suma jest dzielnikiem liczby 6.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Dzielniki 6: 1, 2, 3, 6. |Ω| = 9.</p>
        <p>(1,1) suma 2, jest. (1,2) suma 3, jest. (1,3) suma 4, nie. (2,1) suma 3, jest. (2,2) suma 4, nie. (2,3) suma 5, nie. (3,1) suma 4, nie. (3,2) suma 5, nie. (3,3) suma 6, jest.</p>
        <p>Sprzyjają cztery pary: (1,1), (1,2), (2,1), (3,3). P(A) = 4/9.</p>
      </div>
    </article>
  `,
  quizIntro: "<p>Ze zbioru {1, 2, 3, 4} losujemy dwa razy ze zwracaniem. Tabelka 16 par jest w omówieniu wyżej.</p>",
  quiz: [
    {
      id: "q1",
      prompt: "<p>Ile jest wszystkich par?</p>",
      choices: [
        { id: "b", html: "8", correct: false },
        { id: "a", html: "16", correct: true },
        { id: "c", html: "4", correct: false },
        { id: "d", html: "12", correct: false }
      ],
      explain: "<p>|Ω| = 4 · 4 = 16. Ze zwracaniem druga liczba ma ten sam zestaw co pierwsza. W zadaniu otwartym sam ten licznik bywał wart punkt. Zapisz go, zanim liczysz warunek.</p>"
    },
    {
      id: "q2",
      prompt: "<p>Ile jest par o sumie 5? Jakie jest prawdopodobieństwo?</p>",
      choices: [
        { id: "b", html: "3 pary, P = 3/16", correct: false },
        { id: "c", html: "5 par, P = 5/16", correct: false },
        { id: "d", html: "4 pary, P = 4/5", correct: false },
        { id: "a", html: "4 pary, P = 1/4", correct: true }
      ],
      explain: "<p>Pary: (1, 4), (2, 3), (3, 2), (4, 1). |A| = 4. P = 4/16 = 1/4. Kolejność się liczy, więc (1, 4) i (4, 1) to dwie pary. Ułamek skracasz.</p>"
    },
    {
      id: "q3",
      prompt: "<p>Ile jest par, w których obie liczby są równe? Jakie jest prawdopodobieństwo?</p>",
      choices: [
        { id: "b", html: "4 pary, P = 1/2", correct: false },
        { id: "c", html: "1 para, P = 1/16", correct: false },
        { id: "a", html: "4 pary, P = 1/4", correct: true },
        { id: "d", html: "8 par, P = 1/2", correct: false }
      ],
      explain: "<p>(1,1), (2,2), (3,3), (4,4). |A| = 4. P = 4/16 = 1/4.</p>"
    }
  ]
});
