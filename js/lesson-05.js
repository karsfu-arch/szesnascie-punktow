window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 5,
  title: "Ciągi",
  teaser: "Następny wyraz i suma rat",
  samplePoints: 4,
  whySpeech:
    "Po co to jest. W arkuszu przykładowym ciągi były za 4 punkty. Jeden wyraz z przepisu „następny z poprzedniego”, 1 punkt, zadanie zamknięte. Jeden wyraz ciągu geometrycznego, 1 punkt, zadanie zamknięte. I zadanie otwarte o ratach, które maleją o stałą kwotę, 2 punkty. Wzory na n-ty wyraz i na sumę są na karcie wzorów, w dziale ciągi. Nie wkuwasz liter. Masz wiedzieć, która liczba jest pierwszym wyrazem, która różnicą, a która ilorazem. Badanie, czy ciąg rośnie, oraz suma ciągu geometrycznego są w podstawie. Na tej lekcji ich nie ma. Procent składany też jest na karcie. Zostawiasz go.",
  explainSpeech:
    "Od zera. Ciąg to lista liczb w kolejności: a 1, a 2, a 3. Przepis rekurencyjny. Dostajesz pierwszy wyraz i sposób na następny. Nie ma jednego wzoru na setny wyraz. Liczysz po kolei, tyle kroków, o ile pytają. Przykład: a 1 równa się 3 oraz a następne równa się a poprzednie plus 5. Każdy następny jest o 5 większy. a 2 równa się 8. a 3 równa się 13. Na egzaminie zwykle pytają o drugi albo trzeci. Nie licz dwudziestego, jeśli pytają o trzeci. Ciąg geometryczny. Każdy wyraz powstaje z poprzedniego przez mnożenie przez tę samą liczbę. Ta liczba to iloraz q. a 1 równa się 2, q równa się 3: lista to 2, 6, 18, 54. Na karcie jest wzór: a n równa się a 1 razy q do potęgi n minus 1. Dla trzeciego wyrazu n minus 1 równa się 2, więc a 3 to a 1 razy q kwadrat. Dwa mnożenia, nie trzy. Łatwo tu dodać jedno q za dużo. Gdy znasz dwa wyrazy oddalone o dwa kroki i wiesz, że q jest dodatnie, środkowy wyraz jest pośrodku mnożenia. a 3 równa się minus 2, a 5 równa się minus 18, q większe od zera. Od a 3 do a 5 są dwa mnożenia przez q. Minus 18 równa się minus 2 razy q kwadrat, więc q kwadrat równa się 9, więc q równa się 3. Bierzesz dodatni, bo tak jest w treści. a 4 równa się minus 2 razy 3, czyli minus 6. Gdy oba dane wyrazy są ujemne i iloraz jest dodatni, wyraz między nimi też jest ujemny. Dodatni iloraz nie zmienia znaku. Ciąg arytmetyczny i raty. Każdy wyraz powstaje z poprzedniego przez dodanie tej samej liczby. Ta liczba to różnica r. Może być ujemna. Raty, z których każda jest o 20 złotych niższa od poprzedniej, mają r równe minus 20. Suma n pierwszych wyrazów, w postaci której tu używasz: S n równa się n przez 2, razy nawias: 2 razy a 1 plus n minus 1 razy r. n to liczba rat. a 1 to pierwsza rata, której szukasz. r to stała zmiana. S n to cała kwota. W zadaniu otwartym zapisujesz to równanie i liczysz. W kluczu próbki 1 punkt był już za samo poprawne równanie, zanim wyszła kwota.",
  whyHtml: `
    <p>W arkuszu przykładowym ciągi były za 4 punkty: jeden wyraz z przepisu „następny z poprzedniego” (1 punkt), jeden wyraz ciągu geometrycznego (1 punkt) i zadanie otwarte o ratach, które maleją o stałą kwotę (2 punkty).</p>
    <p class="card-note"><strong>Karta wzorów.</strong> Wzory na n-ty wyraz i na sumę są w dziale „ciągi”. Nie wkuwasz liter. Masz wiedzieć, która liczba jest pierwszym wyrazem, która różnicą, a która ilorazem.</p>
    <p>Badanie, czy ciąg rośnie, oraz suma ciągu geometrycznego są w podstawie. Na tej lekcji ich nie ma. Procent składany też jest na karcie. Zostawiasz go.</p>
  `,
  explainHtml: `
    <p>Ciąg to lista liczb w kolejności: a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>, …</p>
    <h3>Przepis rekurencyjny</h3>
    <p>Dostajesz pierwszy wyraz i sposób na następny. Nie ma jednego wzoru na setny wyraz. Liczysz po kolei, tyle kroków, o ile pytają.</p>
    <p>Przykład: a<sub>1</sub> = 3 oraz a<sub>n+1</sub> = a<sub>n</sub> + 5. Każdy następny jest o 5 większy od poprzedniego.</p>
    <ul class="cases">
      <li>a<sub>2</sub> = 3 + 5 = 8,</li>
      <li>a<sub>3</sub> = 8 + 5 = 13.</li>
    </ul>
    <p>Trzeci wyraz to 13. Na egzaminie zwykle pytają o drugi albo trzeci. Nie licz dwudziestego, jeśli pytają o trzeci.</p>
    <p>Czasem w przepisie stoi samo n, na przykład a<sub>1</sub> = 1 oraz a<sub>n+1</sub> = a<sub>n</sub> + n. Za n wstawiasz numer wyrazu, od którego liczysz:</p>
    <ul class="cases">
      <li>a<sub>2</sub> = a<sub>1</sub> + 1 = 1 + 1 = 2,</li>
      <li>a<sub>3</sub> = a<sub>2</sub> + 2 = 2 + 2 = 4,</li>
      <li>a<sub>4</sub> = a<sub>3</sub> + 3 = 4 + 3 = 7.</li>
    </ul>
    <h3>Ciąg geometryczny</h3>
    <p>Każdy wyraz powstaje z poprzedniego przez mnożenie przez tę samą liczbę. Ta liczba to iloraz q.</p>
    <p>a<sub>1</sub> = 2, q = 3: lista to 2, 6, 18, 54, …</p>
    <p>Na karcie jest wzór:</p>
    <p class="formula">a<sub>n</sub> = a<sub>1</sub> · q<sup>n − 1</sup></p>
    <p>Dla trzeciego wyrazu n − 1 = 2, więc a<sub>3</sub> = a<sub>1</sub> · q<sup>2</sup>. Dwa mnożenia, nie trzy.</p>
    <p class="mistake"><strong>Częsty błąd.</strong> Jedno q za dużo. Od pierwszego do trzeciego wyrazu są dwa kroki, nie trzy.</p>
    <p>Gdy znasz dwa wyrazy oddalone o dwa kroki i wiesz, że q jest dodatnie, środkowy wyraz jest pośrodku mnożenia.</p>
    <p>a<sub>3</sub> = −2, a<sub>5</sub> = −18, q &gt; 0.</p>
    <p>Od a<sub>3</sub> do a<sub>5</sub> są dwa mnożenia przez q: a<sub>5</sub> = a<sub>3</sub> · q<sup>2</sup>.</p>
    <p>−18 = −2 · q<sup>2</sup>, więc q<sup>2</sup> = 9, więc q = 3. Bierzesz dodatni, bo tak jest w treści.</p>
    <p>a<sub>4</sub> = a<sub>3</sub> · q = −2 · 3 = −6.</p>
    <p>Gdy oba dane wyrazy są ujemne i iloraz jest dodatni, wyraz między nimi też jest ujemny. Dodatni iloraz nie zmienia znaku.</p>
    <h3>Ciąg arytmetyczny i raty</h3>
    <p>Każdy wyraz powstaje z poprzedniego przez dodanie tej samej liczby. Ta liczba to różnica r. Może być ujemna. Raty, z których każda jest o 20 zł niższa od poprzedniej, mają r = −20.</p>
    <p>Suma n pierwszych wyrazów jest na karcie. W postaci, której tu używasz:</p>
    <p class="formula">S<sub>n</sub> = <span class="frac"><span>n</span><span>2</span></span> · (2 · a<sub>1</sub> + (n − 1) · r)</p>
    <p>n to liczba rat. a<sub>1</sub> to pierwsza rata, której szukasz. r to stała zmiana. S<sub>n</sub> to cała kwota.</p>
    <p>W zadaniu otwartym zapisujesz to równanie i liczysz. W kluczu próbki 1 punkt był już za samo poprawne równanie, zanim wyszła kwota.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Trzeci wyraz z przepisu</h3>
      <p class="ask">Ciąg: a<sub>1</sub> = 4 oraz a<sub>n+1</sub> = 2 · a<sub>n</sub> + 1. Trzeci wyraz a<sub>3</sub> jest równy</p>
      <ol class="options-static">
        <li>A. 9</li>
        <li>B. 11</li>
        <li>C. 19</li>
        <li>D. 21</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>a<sub>2</sub> = 2 · 4 + 1 = 9.</p>
        <p>a<sub>3</sub> = 2 · 9 + 1 = 19.</p>
        <p>Odpowiedź: C. 19.</p>
        <p>A to dopiero drugi wyraz. Kto zatrzyma się o krok za wcześnie, zaznaczy 9.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Wyraz ciągu geometrycznego</h3>
      <p class="ask">Ciąg geometryczny ma dodatni iloraz, a<sub>3</sub> = 5 i a<sub>5</sub> = 45. Czwarty wyraz a<sub>4</sub> jest równy</p>
      <ol class="options-static">
        <li>A. 15</li>
        <li>B. 25</li>
        <li>C. 9</li>
        <li>D. 50</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>a<sub>5</sub> = a<sub>3</sub> · q<sup>2</sup>, więc 45 = 5 · q<sup>2</sup>, więc q<sup>2</sup> = 9. q = 3, bo iloraz jest dodatni.</p>
        <p>a<sub>4</sub> = 5 · 3 = 15.</p>
        <p>Odpowiedź: A.</p>
        <p>C to samo q<sup>2</sup>, bez pomnożenia przez a<sub>3</sub>. B to dodawanie, nie mnożenie.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Raty, zadanie otwarte</h3>
      <p class="ask">Rower kosztuje 1200 zł. Spłata jest w 8 ratach. Każda następna rata jest o 10 zł niższa od poprzedniej. Oblicz pierwszą ratę.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Raty tworzą ciąg arytmetyczny. n = 8, r = −10, suma S<sub>8</sub> = 1200, szukasz a<sub>1</sub>.</p>
        <p>8/2 · (2 · a<sub>1</sub> + (8 − 1) · (−10)) = 1200</p>
        <p>4 · (2 · a<sub>1</sub> − 70) = 1200</p>
        <p>2 · a<sub>1</sub> − 70 = 300</p>
        <p>2 · a<sub>1</sub> = 370</p>
        <p>a<sub>1</sub> = 185</p>
        <p>Pierwsza rata jest równa 185 zł.</p>
        <p>Sprawdzenie parami, od końców: 185 + 115 = 300, 175 + 125 = 300, 165 + 135 = 300, 155 + 145 = 300. Cztery pary po 300 zł to 1200 zł.</p>
      </div>
    </article>
  `,
  quiz: [
    {
      id: "q1",
      prompt: "<p>a<sub>1</sub> = 6, a<sub>n+1</sub> = a<sub>n</sub> − 2. Podaj a<sub>4</sub>.</p>",
      choices: [
        { id: "b", html: "2", correct: false },
        { id: "c", html: "4", correct: false },
        { id: "d", html: "−2", correct: false },
        { id: "a", html: "0", correct: true }
      ],
      explain: "<p>a<sub>2</sub> = 4, a<sub>3</sub> = 2, a<sub>4</sub> = 0. Dwa i cztery to wcześniejsze wyrazy. Pytanie jest o czwarty, więc liczysz trzy kroki od szóstki.</p>"
    },
    {
      id: "q2",
      prompt: "<p>Ciąg geometryczny, q &gt; 0, a<sub>2</sub> = 3, a<sub>4</sub> = 12. Podaj a<sub>3</sub>.</p>",
      choices: [
        { id: "b", html: "2", correct: false },
        { id: "c", html: "4", correct: false },
        { id: "a", html: "6", correct: true },
        { id: "d", html: "9", correct: false }
      ],
      explain: "<p>12 = 3 · q<sup>2</sup>, więc q<sup>2</sup> = 4, q = 2. a<sub>3</sub> = 3 · 2 = 6. Dwa to sam iloraz. Cztery to q<sup>2</sup>. Środkowy wyraz jest 6.</p>"
    },
    {
      id: "q3",
      prompt: "<p>Słuchawki kosztują 900 zł, 6 rat, każda następna o 10 zł niższa. Jaka jest pierwsza rata?</p>",
      choices: [
        { id: "b", html: "150 zł", correct: false },
        { id: "c", html: "160 zł", correct: false },
        { id: "d", html: "185 zł", correct: false },
        { id: "a", html: "175 zł", correct: true }
      ],
      explain: "<p>n = 6, r = −10, suma 900. 6/2 · (2 · a<sub>1</sub> + 5 · (−10)) = 900. 3 · (2 · a<sub>1</sub> − 50) = 900. 2 · a<sub>1</sub> − 50 = 300. 2 · a<sub>1</sub> = 350. a<sub>1</sub> = 175. Pierwsza rata: 175 zł. Kolejne: 175, 165, 155, 145, 135, 125. W zadaniu otwartym sam zapis równania bywa wart punkt. 185 zł to wynik z przykładu o rowerze, nie z tego zadania.</p>"
    }
  ]
});
