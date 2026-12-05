window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 6,
  title: "Układy równań",
  teaser: "Z treści na równania",
  samplePoints: 2,
  whySpeech:
    "Po co to jest. W arkuszu przykładowym ten dział był za 2 punkty. Nie trzeba było rozwiązywać układu do końca. Trzeba było wskazać, które dwa układy mówią to samo co treść. W kluczu tej próbki jeden dobry wybór z dwóch dawał już 1 punkt. W podstawie jest też układ, w którym jedno równanie jest liniowe, a drugie kwadratowe. To zostawiasz. Ta lekcja kończy się na dwóch równaniach liniowych i na czytaniu tekstu.",
  explainSpeech:
    "Od zera. Układ to dwa zdania o tych samych niewiadomych, spięte klamrą. Oba mają być prawdziwe naraz. x plus y równa się 10. x minus y równa się 2. x to jedna liczba, y druga. Pierwsze zdanie: razem jest ich 10. Drugie: x jest o 2 większe od y. Jak czytać treść. Szukasz dwóch różnych informacji. Zwykle jedna o sztukach: jest 10 monet, kupiono 3 notesy i 2 długopisy. Druga o pieniądzach: cena razy liczba sztuk. Litery wybierasz sam i piszesz, co znaczą. Na egzaminie czasem litery są już narzucone. Jednostki są pułapką. 50 groszy to 0,50 złotego, a nie 50 złotych. Jeśli kwota w treści jest w złotych, ceny w równaniu też mają być w złotych. Jeśli wszystko jest w groszach, wszystko jest w groszach. Mieszanie 2 złotych z 50 groszami w jednym dodawaniu psuje równanie. Rozwiązanie prostego układu. Gdy oba równania są liniowe i liczby są małe, odejmij je albo dodaj tak, żeby jedna litera zniknęła. x plus y równa się 10 oraz x minus y równa się 2. Dodanie: 2 x równa się 12, czyli x równa się 6. Wtedy y równa się 4. Sprawdzenie w drugim równaniu: 6 minus 4 równa się 2. Zgadza się. Jeśli zadanie każe tylko wybrać układ, nie licz x i y. Porównaj zdania z treścią.",
  whyHtml: `
    <p>W arkuszu przykładowym ten dział był za 2 punkty. Nie trzeba było rozwiązywać układu do końca. Trzeba było wskazać, które dwa układy mówią to samo co treść.</p>
    <p>W kluczu tej próbki jeden dobry wybór z dwóch dawał już 1 punkt. Dobrej odpowiedzi dopisanej obok złej klucz nie nagradza. Zaznaczasz tę, której jesteś pewien.</p>
    <p>W podstawie jest też układ, w którym jedno równanie jest liniowe, a drugie kwadratowe. To zostawiasz. Ta lekcja kończy się na dwóch równaniach liniowych i na czytaniu tekstu.</p>
  `,
  explainHtml: `
    <p>Układ to dwa zdania o tych samych niewiadomych, spięte klamrą. Oba mają być prawdziwe naraz.</p>
    <p class="formula">x + y = 10<br>x − y = 2</p>
    <p>x to jedna liczba, y druga. Pierwsze zdanie: razem jest ich 10. Drugie: x jest o 2 większe od y.</p>
    <h3>Jak czytać treść</h3>
    <p>Szukasz dwóch różnych informacji. Zwykle:</p>
    <ul class="cases">
      <li>jedna o sztukach: „jest 10 monet”, „kupiono 3 notesy i 2 długopisy”,</li>
      <li>druga o pieniądzach: cena razy liczba sztuk.</li>
    </ul>
    <p>Litery wybierasz sam i piszesz, co znaczą. Na egzaminie czasem litery są już narzucone.</p>
    <p class="mistake"><strong>Jednostki.</strong> 50 groszy to 0,50 zł, a nie 50 zł. Jeśli kwota w treści jest w złotych, ceny w równaniu też mają być w złotych. Jeśli wszystko jest w groszach, wszystko jest w groszach. Mieszanie 2 zł z 50 groszami w jednym dodawaniu psuje równanie.</p>
    <h3>Rozwiązanie prostego układu</h3>
    <p>Gdy oba równania są liniowe i liczby są małe, dodaj je albo odejmij tak, żeby jedna litera zniknęła.</p>
    <p>Dodanie tych dwóch: (x + y) + (x − y) = 10 + 2, czyli 2x = 12, czyli x = 6. Wtedy 6 + y = 10, czyli y = 4.</p>
    <p>Sprawdzenie w drugim równaniu: 6 − 4 = 2. Zgadza się.</p>
    <p>Jeśli zadanie każe tylko wybrać układ, nie licz x i y. Porównaj zdania z treścią.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Który układ pasuje do tekstu</h3>
      <p class="ask">Za 3 notesy i 2 długopisy zapłacono 22 zł. Jeden notes kosztuje o 4 zł więcej niż jeden długopis. n to cena notesu w złotych, d to cena długopisu w złotych. Wybierz dwie odpowiedzi.</p>
      <ol class="options-static">
        <li>A. n + d = 22 oraz n = d + 4</li>
        <li>B. 3n + 2d = 22 oraz n − d = 4</li>
        <li>C. 3n + 2d = 22 oraz n = d + 4</li>
        <li>D. 3n + 2d = 4 oraz n = d + 22</li>
        <li>E. n + d = 4 oraz 3n + 2d = 22</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Sztuki i ceny: 3 notesy i 2 długopisy dają 22 zł. To jest 3n + 2d = 22. Odpada A, bo tam notes i długopis są dodane po jednej sztuce.</p>
        <p>Notes jest droższy o 4 zł: n = d + 4. To samo zdanie inaczej zapisane: n − d = 4.</p>
        <p>Pasują B i C. D ma liczby z treści zamienione miejscami. E zamienia różnicę cen („o 4 zł więcej”) na sumę cen.</p>
        <p>W takim zadaniu zaznaczasz dwie odpowiedzi. W kluczu próbki 1 punkt był za jedną poprawną, a 2 punkty za obie. Nie dopisuj odpowiedzi, której nie jesteś pewien.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Rozwiąż układ do końca</h3>
      <p class="ask">Rozwiąż układ. x + y = 8 oraz 2x + y = 13.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Odejmij pierwsze od drugiego. y się znosi.</p>
        <p>(2x + y) − (x + y) = 13 − 8</p>
        <p>2x + y − x − y = 5</p>
        <p>x = 5</p>
        <p>Z pierwszego: 5 + y = 8, więc y = 3.</p>
        <p>Sprawdzenie w drugim: 2 · 5 + 3 = 13. Zgadza się.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Jednostki</h3>
      <p class="ask">Bilet normalny kosztuje 20 zł, bilet ulgowy 15 zł. Kupiono bilety za 100 zł, łącznie 6 biletów. a to liczba biletów normalnych, b to liczba ulgowych. Który układ jest zgodny z treścią?</p>
      <ol class="options-static">
        <li>A. a + b = 6 oraz 20a + 15b = 100</li>
        <li>B. a + b = 100 oraz 20a + 15b = 6</li>
        <li>C. a + b = 6 oraz 20a + 15b = 10000</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>A trzyma się tekstu: sztuki osobno, złote osobno.</p>
        <p>B zamienia te informacje miejscami.</p>
        <p>C bierze 100 zł jako 10000 groszy, a ceny zostawia w złotych. Tak nie wolno.</p>
        <p>Odpowiedź: A.</p>
      </div>
    </article>
  `,
  quiz: [
    {
      id: "q1",
      prompt: "<p>Dwa długopisy i jeden zeszyt kosztują 14 zł. Zeszyt kosztuje o 2 zł więcej niż długopis. d to cena długopisu, z to cena zeszytu. Który układ jest dobry?</p>",
      choices: [
        { id: "b", html: "d + z = 14 oraz z = d + 2", correct: false },
        { id: "c", html: "2d + z = 2 oraz z = d + 14", correct: false },
        { id: "d", html: "2d + z = 14 oraz z + d = 2", correct: false },
        { id: "a", html: "2d + z = 14 oraz z = d + 2", correct: true }
      ],
      explain: "<p>Sztuki i ceny: 2d + z = 14. Zeszyt droższy o 2 zł: z = d + 2. Równie dobrze drugie równanie: z − d = 2. Jedna sztuka długopisu w sumie zgubiłaby drugi długopis.</p>"
    },
    {
      id: "q2",
      prompt: "<p>Rozwiąż: x + y = 9 oraz x − y = 1.</p>",
      choices: [
        { id: "b", html: "x = 4, y = 5", correct: false },
        { id: "c", html: "x = 5, y = 9", correct: false },
        { id: "a", html: "x = 5, y = 4", correct: true },
        { id: "d", html: "x = 10, y = 1", correct: false }
      ],
      explain: "<p>Dodanie: 2x = 10, więc x = 5. Wtedy 5 + y = 9, więc y = 4. Sprawdzenie: 5 − 4 = 1.</p>"
    },
    {
      id: "q3",
      prompt: "<p>Herbata po 2 zł i cukierki po 50 gr stoją w jednym równaniu z 10 zł. Co jest nie tak?</p>",
      choices: [
        { id: "b", html: "Równanie ma za dużo liter.", correct: false },
        { id: "c", html: "50 groszy trzeba wpisać jako 50 zł.", correct: false },
        { id: "a", html: "Złote są pomieszane z groszami.", correct: true },
        { id: "d", html: "10 zł i 2 zł wolno dodać do groszy bez przeliczenia.", correct: false }
      ],
      explain: "<p>Ceny są w różnych jednostkach. 2 zł to 200 groszy, a 10 zł to 1000 groszy. Albo wszystko w złotych: cukierek za 0,50 zł. Wpisanie 50 groszy jako 50 złotych pogłębia ten sam błąd.</p>"
    }
  ]
});
