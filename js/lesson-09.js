window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: 9,
  title: "Stereometria",
  teaser: "Bryły podobne i rozpoznanie kąta",
  samplePoints: 3,
  whySpeech:
    "Po co to jest. W arkuszu przykładowym ten kawałek był za 3 punkty. Jedno zadanie zamknięte: objętość bryły podobnej, 1 punkt. Jedno zadanie na dobieranie: na którym rysunku zaznaczono kąt ściany z podstawą, a na którym kąt krawędzi z podstawą, 2 punkty. W kluczu tej próbki jeden dobrze wskazany rysunek dawał 1 punkt. Liczenie miary kąta, przekroje i pola powierzchni są w podstawie. Wzory na objętość walca, stożka, ostrosłupa i kuli są na karcie. Na tej lekcji ich nie używasz. Zostawiasz je razem z optymalizacją. W odczytanym tekście karty wzorów widać objętości pojedynczych brył. Osobnego zdania „objętość razy sześcian skali” tam nie widać. Tę jedną zasadę masz pamiętać.",
  explainSpeech:
    "Od zera. Bryły podobne. Dwie bryły są podobne w skali k, gdy każda długość drugiej jest k razy większa od odpowiadającej długości pierwszej. Wysokość, promień, krawędź. Wszystkie naraz, tym samym k. Objętość rośnie szybciej niż długość, bo objętość to trzy długości pomnożone przez siebie. Każda z trzech jest k razy większa, więc objętość jest k razy k razy k razy większa. Objętość drugiej równa się objętość pierwszej razy k do trzeciej. Skala 2: objętość razy 8, bo 2 razy 2 razy 2 to 8. Skala 3: objętość razy 27. Skala 1/2: objętość razy 1/8. Zdanie „stożek 2 jest podobny do stożka 1 w skali 3” znaczy, że długości stożka 2 są trzy razy większe. Mnożysz objętość stożka 1 przez 27. Nie przez 3. Pole powierzchni, gdyby padło później, mnożysz przez k kwadrat. Na tej ścieżce wystarczy objętość. Dwa kąty w ostrosłupie. Ostrosłup prawidłowy czworokątny: podstawa jest kwadratem, czubek jest nad środkiem kwadratu. Ściany boczne są trójkątami. Podstawa A B C D, środek podstawy O, czubek S, M to środek krawędzi A B. O i M leżą na podłodze. S jest w górze. Odcinek S O to wysokość, prostopadła do podłogi. Kąt nachylenia krawędzi bocznej do podstawy to kąt, pod jakim krawędź S A odrywa się od podłogi. Leży przy rogu A, między krawędzią S A a jej cieniem na podłodze. Cieniem S A jest odcinek A O. Szukasz kąta przy A w trójkącie S A O. Kąt nachylenia ściany bocznej do podstawy to kąt, pod jakim cała ściana S A B odchyla się od podłogi. Widać go w przekroju przez środek tej ściany: trójkąt S M O. Kąt leży przy M, między S M a odcinkiem M O na podłodze. Krótko: krawędź z podstawą to kąt przy rogu podstawy. Ściana z podstawą to kąt przy środku krawędzi podstawy. Kąt przy czubku S, w ścianie bocznej, nie jest żadnym z tych dwóch. To najczęstszy zły wybór na rysunku. Gdy w zadaniu są cztery rysunki i masz wpisać numery, wpisz ten, którego jesteś pewien, nawet jeśli drugiego nie widzisz. W próbce jedna dobra odpowiedź z dwóch była warta punkt.",
  whyHtml: `
    <p>W arkuszu przykładowym ten kawałek był za 3 punkty. Jedno zadanie zamknięte: objętość bryły podobnej, 1 punkt. Jedno zadanie na dobieranie: na którym rysunku jest kąt ściany z podstawą, a na którym kąt krawędzi z podstawą, 2 punkty.</p>
    <p>W kluczu tej próbki jeden dobrze wskazany rysunek dawał 1 punkt. Wpisz ten, którego jesteś pewien, nawet gdy drugiego nie widzisz.</p>
    <p>Liczenie miary kąta, przekroje i pola powierzchni są w podstawie. Wzory na objętość walca, stożka, ostrosłupa i kuli są na karcie. Na tej lekcji ich nie używasz.</p>
    <p class="card-note"><strong>Jedna zasada spoza odczytanej karty.</strong> W odczytanym tekście karty widać objętości pojedynczych brył. Osobnego zdania „objętość razy sześcian skali” tam nie widać. Tę jedną zasadę masz pamiętać. Tekst karty z PDF-a jest miejscami porwany, więc nie da się przysiąc, że takiego zdania na papierowej karcie nie ma.</p>
  `,
  explainHtml: `
    <h3>Bryły podobne</h3>
    <p>Dwie bryły są podobne w skali k, gdy każda długość drugiej jest k razy większa od odpowiadającej długości pierwszej. Wysokość, promień, krawędź. Wszystkie naraz, tym samym k.</p>
    <p>Objętość rośnie szybciej niż długość, bo objętość to trzy długości pomnożone przez siebie. Każda z trzech jest k razy większa, więc objętość jest k · k · k razy większa.</p>
    <p class="formula">objętość drugiej = objętość pierwszej · k<sup>3</sup></p>
    <div class="tiles">
      <p><span>skala 2</span><span class="tile-v">objętość × 8</span></p>
      <p><span>skala 3</span><span class="tile-v">objętość × 27</span></p>
      <p><span>skala 1/2</span><span class="tile-v">objętość × 1/8</span></p>
    </div>
    <p>„Stożek 2 jest podobny do stożka 1 w skali 3” znaczy, że długości stożka 2 są trzy razy większe. Mnożysz objętość stożka 1 przez 27. Nie przez 3.</p>
    <p>Pole powierzchni, gdyby padło później, mnożysz przez k<sup>2</sup>. Na tej ścieżce wystarczy objętość.</p>
    <h3>Dwa kąty w ostrosłupie</h3>
    <p>Ostrosłup prawidłowy czworokątny: podstawa jest kwadratem, czubek jest nad środkiem kwadratu. Ściany boczne są trójkątami. Podstawa ABCD, środek podstawy O, czubek S, M to środek krawędzi AB.</p>
    <div class="pair">
      <figure>
        <svg class="figure" viewBox="0 0 320 220" role="img" aria-label="Trójkąt S A O. S nad punktem O, A na podłodze w prawo. Kąt przy A, między krawędzią SA i odcinkiem AO na podłodze.">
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
        <figcaption>Kąt krawędzi SA z podstawą. Leży przy rogu A, między SA a jej cieniem AO. SO to wysokość.</figcaption>
      </figure>
      <figure>
        <svg class="figure" viewBox="0 0 320 220" role="img" aria-label="Trójkąt S M O. S nad punktem O, M na podłodze w lewo. Kąt przy M, między SM i odcinkiem MO na podłodze.">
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
        <figcaption>Kąt ściany z podstawą. Leży przy środku krawędzi M, między SM a odcinkiem MO na podłodze.</figcaption>
      </figure>
    </div>
    <ul class="cases">
      <li><strong>Krawędź z podstawą:</strong> kąt przy rogu podstawy, w trójkącie od czubka do rogu i do środka podłogi.</li>
      <li><strong>Ściana z podstawą:</strong> kąt przy środku krawędzi podstawy, w trójkącie od czubka do środka boku i do środka podłogi.</li>
    </ul>
    <p class="mistake"><strong>Częsty zły wybór.</strong> Kąt przy czubku S, w ścianie bocznej, nie jest żadnym z tych dwóch.</p>
    <p class="mistake"><strong>Druga pułapka.</strong> Kąt przy rogu A między krawędzią boczną SA a krawędzią podstawy AB też leży przy rogu, ale w ścianie bocznej. To nie jest kąt nachylenia krawędzi do podstawy. Kąt nachylenia zawsze ma drugie ramię na podłodze, skierowane do środka podstawy O.</p>
  `,
  examplesHtml: `
    <article class="example">
      <h3>Przykład 1. Skala 3</h3>
      <p class="ask">Objętość stożka 1 jest równa 4. Stożek 2 jest podobny do stożka 1 w skali 3. Objętość stożka 2 jest równa</p>
      <ol class="options-static">
        <li>A. 12</li>
        <li>B. 16</li>
        <li>C. 36</li>
        <li>D. 108</li>
      </ol>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>Skala k = 3, k<sup>3</sup> = 27. 4 · 27 = 108.</p>
        <p>Odpowiedź: D.</p>
        <p>A to mnożenie przez 3, czyli przez skalę długości. Przy objętości tak się nie robi.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 2. Skala w drugą stronę</h3>
      <p class="ask">Objętość dużej kuli jest równa 80. Mała kula jest podobna do dużej w skali 1/2. Jaka jest objętość małej?</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>k = 1/2, k<sup>3</sup> = 1/8. 80 · 1/8 = 10.</p>
        <p>Mała kula ma objętość 10.</p>
      </div>
    </article>
    <article class="example">
      <h3>Przykład 3. Który kąt</h3>
      <p>W ostrosłupie z rysunku wyżej zaznaczono kąt przy punkcie M, między odcinkami SM i MO.</p>
      <div class="solution">
        <p class="label">Krok po kroku</p>
        <p>To jest kąt nachylenia ściany bocznej do podstawy. M jest środkiem krawędzi podstawy, MO leży na podłodze, SM idzie po ścianie.</p>
        <p>Gdyby zaznaczono kąt przy punkcie A, między SA i AO, byłby to kąt nachylenia krawędzi bocznej do podstawy.</p>
        <p>Gdyby zaznaczono kąt przy S w trójkącie ściany bocznej, nie wskazywałbyś go przy żadnym z tych dwóch pytań.</p>
      </div>
    </article>
  `,
  quiz: [
    {
      id: "q1",
      prompt: "<p>Objętość ostrosłupa jest równa 5. Drugi, podobny, jest w skali 2. Jaka jest jego objętość?</p>",
      choices: [
        { id: "b", html: "10", correct: false },
        { id: "c", html: "20", correct: false },
        { id: "a", html: "40", correct: true },
        { id: "d", html: "15", correct: false }
      ],
      explain: "<p>2<sup>3</sup> = 8. 5 · 8 = 40. Mnożenie przez 2 to skala długości. Przy objętości potrzeba trzech dwójek.</p>"
    },
    {
      id: "q2",
      prompt: "<p>Objętość walca jest równa 54. Mniejszy, podobny walec jest w skali 1/3. Jaka jest jego objętość?</p>",
      choices: [
        { id: "b", html: "18", correct: false },
        { id: "a", html: "2", correct: true },
        { id: "c", html: "6", correct: false },
        { id: "d", html: "27", correct: false }
      ],
      explain: "<p>(1/3)<sup>3</sup> = 1/27. 54 / 27 = 2. Dzielenie przez 3, które daje 18, zostawia skalę długości, nie objętości.</p>"
    },
    {
      id: "q3",
      prompt: "<p>Kąt przy M, czyli przy środku krawędzi podstawy, między SM a odcinkiem MO do środka podstawy. Który to kąt?</p>",
      choices: [
        { id: "b", html: "kąt krawędzi bocznej do podstawy", correct: false },
        { id: "c", html: "kąt przy czubku", correct: false },
        { id: "a", html: "kąt ściany bocznej do podstawy", correct: true },
        { id: "d", html: "kąt prosty w środku podłogi", correct: false }
      ],
      explain: "<p>Kąt ściany bocznej do podstawy. Środek krawędzi to punkt M. Kąt krawędzi leży przy rogu podstawy, nie przy środku boku.</p>"
    },
    {
      id: "q4",
      prompt: "<p>Czy kąt przy czubku ściany bocznej to nachylenie tej ściany do podstawy?</p>",
      choices: [
        { id: "b", html: "Tak. Każdy kąt w ścianie bocznej jest kątem nachylenia.", correct: false },
        { id: "a", html: "Nie. Ten kąt leży przy podstawie, nie przy czubku.", correct: true },
        { id: "c", html: "Tak, jeśli ściana jest trójkątem.", correct: false },
        { id: "d", html: "Nie, bo ostrosłup nie ma ścian bocznych.", correct: false }
      ],
      explain: "<p>Nie. Kąt nachylenia ściany do podstawy leży przy podstawie, przy środku krawędzi, nie przy czubku. Kąt przy czubku to najczęstszy zły wybór na rysunku.</p>"
    }
  ]
});
