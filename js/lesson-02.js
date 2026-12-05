window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 2,
  title: "Wyrażenia",
  teaser: "Trzy wzory na nawiasy",
  samplePoints: 2,
  whySpeech:
    "Po co to jest. W arkuszu przykładowym dwa krótkie zadania zamknięte były właśnie o tym: kwadrat sumy i różnica kwadratów. Razem 2 punkty. Sześciany, dzielenie wielomianów i ułamki z x są w podstawie, a na tej ścieżce ich nie ruszasz. Wszystkie trzy wzory są na karcie wzorów, w dziale wzory skróconego mnożenia. Nie wkuwasz ich. Masz rozpoznać, który pasuje, i podstawić.",
  explainSpeech:
    "Od zera. Nawias do kwadratu to nawias razy ten sam nawias. a plus b w nawiasie, do kwadratu, to a plus b razy a plus b. Pomnóż każdy wyraz z pierwszego nawiasu przez każdy z drugiego. a razy a to a kwadrat. a razy b to a b. b razy a to znowu a b. b razy b to b kwadrat. Razem a kwadrat plus a b plus a b plus b kwadrat, czyli a kwadrat plus 2 a b plus b kwadrat. Środkowy wyraz jest podwójny. To jest cały sekret. Ludzie gubią właśnie to 2 a b i piszą a kwadrat plus b kwadrat. Tak nie wolno. Trzy wzory. Pierwszy: a plus b do kwadratu równa się a kwadrat plus 2 a b plus b kwadrat. Drugi: a minus b do kwadratu równa się a kwadrat minus 2 a b plus b kwadrat. Trzeci: a minus b razy a plus b równa się a kwadrat minus b kwadrat. Trzeci jest inny. Tu nawiasy są różne: w jednym minus, w drugim plus. Środkowe wyrazy a b oraz minus a b się znoszą. Zostają same kwadraty. Dlatego nie ma środka. a i b mogą być liczbami, x, albo pierwiastkami. Pierwiastek do kwadratu wraca do liczby. Pierwiastek z 5 do kwadratu to 5. Pierwiastek z 2 do kwadratu to 2.",
  whyHtml: `
    <p>W arkuszu przykładowym dwa krótkie zadania zamknięte były właśnie o tym: kwadrat sumy i różnica kwadratów. Razem 2 punkty.</p>
    <p>Sześciany, dzielenie wielomianów i ułamki z x są w podstawie. Na tej ścieżce ich nie ruszasz.</p>
    <p class="card-note"><strong>Karta wzorów.</strong> Wszystkie trzy wzory są w dziale „wzory skróconego mnożenia”. Nie wkuwasz ich. Masz rozpoznać, który pasuje, i podstawić.</p>
  `,
  explainHtml: `
    <p>Nawias do kwadratu to nawias razy ten sam nawias.</p>
    <p class="formula">(a + b)<sup>2</sup> = (a + b)(a + b)</p>
    <p>Pomnóż każdy wyraz z pierwszego nawiasu przez każdy z drugiego:</p>
    <ul class="cases">
      <li>a · a = a<sup>2</sup></li>
      <li>a · b = ab</li>
      <li>b · a = ab</li>
      <li>b · b = b<sup>2</sup></li>
    </ul>
    <p>Razem a<sup>2</sup> + ab + ab + b<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>. Środkowy wyraz jest podwójny. To jest cały sekret.</p>
    <p class="mistake"><strong>Częsty błąd.</strong> Zostawienie a<sup>2</sup> + b<sup>2</sup> bez środka 2ab. Tak nie wolno.</p>
    <h3>Trzy wzory</h3>
    <p class="formula">(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></p>
    <p class="formula">(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup></p>
    <p class="formula">(a − b)(a + b) = a<sup>2</sup> − b<sup>2</sup></p>
    <p>Trzeci jest inny. Tu nawiasy są różne: w jednym minus, w drugim plus. Środkowe wyrazy ab i −ab się znoszą. Zostają same kwadraty. Dlatego nie ma środka.</p>
    <p>a i b mogą być liczbami, x, albo pierwiastkami. Pierwiastek do kwadratu wraca do liczby: (√5)<sup>2</sup> = 5, (√2)<sup>2</sup> = 2.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Kwadrat sumy</h3>
      <p class="ask">Liczba (4 + √3)<sup>2</sup> jest równa</p>
      <ol class="options-static">
        <li>A. 16 + 3</li>
        <li>B. 16 + √3</li>
        <li>C. 19 + 8√3</li>
        <li>D. 16 + 8√3</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>a = 4, b = √3.</p>
        <p>(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup> = 16 + 2 · 4 · √3 + (√3)<sup>2</sup> = 16 + 8√3 + 3 = 19 + 8√3.</p>
        <p>Odpowiedź: C.</p>
        <p>A gubi środek 2ab. D zostawia środek, ale nie dodaje 3 do 16.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Różnica kwadratów</h3>
      <p class="ask">Wyrażenie (3x − √7)(3x + √7) jest równe</p>
      <ol class="options-static">
        <li>A. 9x<sup>2</sup> − 7</li>
        <li>B. 9x<sup>2</sup> + 7</li>
        <li>C. 9x<sup>2</sup> − 6x√7 − 7</li>
        <li>D. 6x − 7</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>To trzeci wzór. a = 3x, b = √7.</p>
        <p>(a − b)(a + b) = a<sup>2</sup> − b<sup>2</sup> = (3x)<sup>2</sup> − (√7)<sup>2</sup> = 9x<sup>2</sup> − 7.</p>
        <p>Odpowiedź: A.</p>
        <p>C wygląda jak kwadrat sumy. Tu nawiasy mają różne znaki, więc środka nie ma.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Kwadrat różnicy</h3>
      <p class="ask">Rozwiń (x − 5)<sup>2</sup>.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>a = x, b = 5, między nimi jest minus, więc drugi wzór.</p>
        <p>(x − 5)<sup>2</sup> = x<sup>2</sup> − 2 · x · 5 + 5<sup>2</sup> = x<sup>2</sup> − 10x + 25.</p>
        <p>Sprawdzenie mnożeniem: (x − 5)(x − 5) = x<sup>2</sup> − 5x − 5x + 25 = x<sup>2</sup> − 10x + 25. To samo.</p>
      </div>
    </article>
  `,
  quiz: [
    {
      id: "q1",
      prompt: "<p>(2 + √5)<sup>2</sup>. Który wynik jest dobry?</p>",
      choices: [
        { id: "a", html: "4 + 5", correct: false },
        { id: "c", html: "4 + 4√5", correct: false },
        { id: "d", html: "4 + 2√5", correct: false },
        { id: "b", html: "9 + 4√5", correct: true }
      ],
      explain: "<p>4 + 2 · 2 · √5 + 5 = 4 + 4√5 + 5 = 9 + 4√5. Środek 2ab zostaje, a (√5)<sup>2</sup> wraca do 5 i dodaje się do 4.</p>"
    },
    {
      id: "q2",
      prompt: "<p>(5x − 1)(5x + 1). Jaki jest wynik?</p>",
      choices: [
        { id: "b", html: "25x<sup>2</sup> − 10x − 1", correct: false },
        { id: "c", html: "25x<sup>2</sup> + 1", correct: false },
        { id: "d", html: "10x<sup>2</sup> − 1", correct: false },
        { id: "a", html: "25x<sup>2</sup> − 1", correct: true }
      ],
      explain: "<p>Nawiasy mają różne znaki, więc to różnica kwadratów. (5x)<sup>2</sup> − 1<sup>2</sup> = 25x<sup>2</sup> − 1. Środka nie ma.</p>"
    },
    {
      id: "q3",
      prompt: "<p>(x − 3)<sup>2</sup>. Jaki jest wynik?</p>",
      choices: [
        { id: "b", html: "x<sup>2</sup> + 9", correct: false },
        { id: "a", html: "x<sup>2</sup> − 6x + 9", correct: true },
        { id: "c", html: "x<sup>2</sup> − 9", correct: false },
        { id: "d", html: "x<sup>2</sup> + 6x + 9", correct: false }
      ],
      explain: "<p>x<sup>2</sup> − 2 · x · 3 + 9 = x<sup>2</sup> − 6x + 9. Między x i 3 jest minus, więc środek też jest z minusem.</p>"
    },
    {
      id: "q4",
      prompt: "<p>Prawda czy fałsz: (a + b)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>.</p>",
      choices: [
        { id: "b", html: "Prawda. Środek się skraca.", correct: false },
        { id: "a", html: "Fałsz. Brakuje 2ab.", correct: true }
      ],
      explain: "<p>Fałsz. Poprawnie: a<sup>2</sup> + 2ab + b<sup>2</sup>. Samo a<sup>2</sup> + b<sup>2</sup> gubi podwójny środek.</p>"
    }
  ]
});
