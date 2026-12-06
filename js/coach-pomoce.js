/* Karta wzorów i kalkulator prosty: instrukcja do każdego typu zadania, na liczbach z zadania.
   Strony według „Wybrane wzory matematyczne na egzamin eksternistyczny z zakresu branżowej szkoły II stopnia” (CKE).
   Sekwencje klawiszy dają ten sam wynik na kalkulatorze liczącym od lewej i na takim, który zna kolejność działań. */
(function () {
  "use strict";
  const C = window.COACH;
  const H = C.h;
  const M = H.MINUS;
  const n = H.num;
  const sup = H.sup;
  const pw = H.pw;
  const sub = (s) => "<sub>" + s + "</sub>";
  const A = (C.aidTypes = {});
  const PDF = "https://cke.gov.pl/images/_EGZAMIN_EKSTERNISTYCZNY/Szkola_branzowa_II/Informatory/2024/Informator_2024_BS2_matematyka.pdf_wzory.pdf";

  /* ---------- kalkulator prosty: liczy po kolei, √ po liczbie ---------- */
  function run(keys) {
    let acc = null;
    let op = null;
    let cur = null;
    let disp = 0;
    const ap = (a, o, b) => (o === "+" ? a + b : o === M ? a - b : o === "×" ? a * b : a / b);
    keys.split(" ").forEach((k) => {
      if (k === "√") {
        disp = Math.sqrt(disp);
        cur = disp;
      } else if (k === "=") {
        if (op && cur != null) acc = ap(acc, op, cur);
        else if (cur != null) acc = cur;
        op = null;
        cur = acc;
        disp = acc;
      } else if (k === "+" || k === M || k === "×" || k === "÷") {
        if (op && cur != null) acc = ap(acc, op, cur);
        else if (cur != null) acc = cur;
        op = k;
        cur = null;
        disp = acc;
      } else {
        cur = Number(k.replace(",", "."));
        disp = cur;
      }
    });
    return disp;
  }
  function lcd(v) {
    const r = Number(v.toPrecision(8));
    if (Number.isInteger(r)) return n(r);
    const s = String(Math.abs(r));
    const parts = s.split(".");
    const dec = parts[1] || "";
    return (r < 0 ? M : "") + parts[0] + "," + dec.slice(0, 4) + (dec.length > 4 ? "…" : "");
  }
  C.calc = { run: run, lcd: lcd };

  const rep = (x, k, op) => Array(k).fill(n(x)).join(" " + (op || "×") + " ");
  /* suma liczb ze znakami; liczbę ujemną na początku zaczynasz od 0 − */
  const chain = (a) => a.map((t, i) => (i === 0 ? (t < 0 ? "0 " + M + " " + n(-t) : n(t)) : (t < 0 ? M : "+") + " " + n(Math.abs(t)))).join(" ");
  const ref = (p, s, f) => ({ p: p, s: s, f: f });
  const times = (k) => k + " " + H.pl(k, "raz", "razy", "razy");
  const POW = "Potęgi i pierwiastki";
  const LOG = "Logarytmy";
  const SKR = "Wzory skróconego mnożenia";
  const KW = "Funkcja kwadratowa";
  const CG = "Ciągi";
  const PL = "Planimetria";
  const AN = "Geometria analityczna";
  const ST = "Stereometria";
  const PR = "Rachunek prawdopodobieństwa";
  const LOGDEF = "log" + sub("a") + " b = c wtedy i tylko wtedy, gdy a" + sup("c") + " = b";
  const LINE = "y = ax + b";

  /* ---------- liczby ---------- */
  A["abs-val"] = (p) => ({
    refs: [ref(4, "Wartość bezwzględna liczby", "|x| = x dla x ≥ 0, |x| = " + M + "x dla x &lt; 0")],
    how: p.v < 0 ? "x = " + n(p.v) + " jest ujemne, więc bierzesz drugą część: |" + n(p.v) + "| = " + M + "(" + n(p.v) + ") = " + -p.v + "." : "x = " + n(p.v) + " jest dodatnie, więc bierzesz pierwszą część: liczba zostaje bez zmian.",
    noCalc: "Nie jest potrzebny. Prosty kalkulator nie ma kresek, minus opuszczasz sam.",
  });
  A["abs-cmp"] = (p) => {
    const a = Math.abs(p.a);
    const b = Math.abs(p.b);
    return {
      refs: [ref(4, "Wartość bezwzględna liczby", "|x| to odległość na osi liczbowej punktu x od punktu 0")],
      how: "Najpierw zapisujesz obie liczby bez minusów: " + a + " i " + b + ".",
      lines: [[Math.max(a, b) + " " + M + " " + Math.min(a, b) + " =", "o tyle większa jest większa liczba"]],
    };
  };
  A["abs-eq"] = (p) => {
    const c = -p.a;
    return {
      refs: [ref(4, "Wartość bezwzględna liczby", "|x " + M + " a| ≤ r wtedy i tylko wtedy, gdy a " + M + " r ≤ x ≤ a + r")],
      how: "Końce tego przedziału, a " + M + " r oraz a + r, to rozwiązania równania |x " + M + " a| = r. Tu r = " + p.b + ", a " + H.lin(1, p.a) + " = x " + M + " " + H.par(c) + ", więc a = " + n(c) + ". Pilnuj znaku: a ma znak przeciwny niż liczba w kreskach.",
      lines: [
        [chain([c, -p.b]) + " =", "pierwsze rozwiązanie, a " + M + " r"],
        [chain([c, p.b]) + " =", "drugie rozwiązanie, a + r"],
      ],
    };
  };
  A["pow-eval"] = (p) => ({
    refs: [ref(4, POW, "a" + sup("n") + " = a · a · … · a (n razy)")],
    how: "Tu a = " + p.b + ", n = " + p.e + ".",
    lines: [[rep(p.b, p.e) + " =", "liczbę " + p.b + " wpisujesz " + times(p.e)]],
  });
  A["pow-ops"] = (p) => {
    const down = p.down || [];
    const e = p.up.concat(down.map((x) => -x));
    const vals = p.up.map((x) => p.b ** x);
    const dv = down.map((x) => p.b ** x);
    const E = e.reduce((a, b) => a + b, 0);
    const prod = vals.reduce((a, b) => a * b, 1);
    const lines = [[chain(e) + " =", "sam wykładnik, podstawa zostaje " + p.b]];
    if (prod <= 99999999) {
      lines.push([vals.join(" × ") + dv.map((v) => " ÷ " + v).join("") + " =", "sprawdzenie: wpisujesz obliczone potęgi (" + p.up.concat(down).map((x) => pw(p.b, x) + " = " + p.b ** x).join(", ") + ")"]);
      lines.push([rep(p.b, E) + " =", "tyle samo daje " + pw(p.b, E) + ", więc się zgadza"]);
    }
    return {
      refs: [ref(5, POW, (p.up.length > 1 ? "a" + sup("r") + " · a" + sup("s") + " = a" + sup("r+s") : "") + (p.up.length > 1 && down.length ? " oraz " : "") + (down.length ? "a" + sup("r") + " / a" + sup("s") + " = a" + sup("r" + M + "s") : ""))],
      how: "Tu a = " + p.b + ". Podstawiasz same wykładniki: " + chain(e) + ".",
      lines,
    };
  };
  A["pow-pow"] = (p) => ({
    refs: [ref(5, POW, "(a" + sup("r") + ")" + sup("s") + " = a" + sup("r·s"))],
    how: "Tu a = " + p.b + ", r = " + p.m + ", s = " + p.k + ".",
    lines: [[p.m + " × " + p.k + " =", "wykładnik wyniku, podstawa zostaje " + p.b]],
  });
  A["sqrt"] = (p) => {
    const K = p.k * p.k;
    const N = K * p.r;
    return {
      refs: [ref(5, POW, "(a · b)" + sup("r") + " = a" + sup("r") + " · b" + sup("r"))],
      how: "Pierwiastek kwadratowy to potęga 1/2, więc ten wzór daje √(" + K + " · " + p.r + ") = √" + K + " · √" + p.r + ".",
      lines: [
        [N + " ÷ " + K + " =", "wyszła liczba całkowita, więc " + K + " dzieli " + N],
        [N + " √", "przybliżenie √" + N],
        [p.r + " √ × " + p.k + " =", "przybliżenie " + p.k + "√" + p.r + ": to samo, więc odpowiedź jest dobra"],
      ],
      note: "W zadaniu zamkniętym policz tak każdą odpowiedź A–D i wybierz tę, która daje to samo co √" + N + ".",
    };
  };
  A["root-pow"] = (p) => ({
    refs: [ref(5, POW, "a" + sup("m/n") + " = pierwiastek stopnia n z a" + sup("m"))],
    how: "Pierwiastek kwadratowy ma stopień n = 2. Tu a = " + p.a + ", m = " + p.m + ", więc wykładnik to " + p.m + "/2.",
    noCalc: "Nie jest potrzebny. Prosty kalkulator nie ma potęg z ułamkiem, przepisujesz wzór z karty.",
  });
  A["rebase"] = (p) => ({
    refs: [ref(5, POW, "(a" + sup("r") + ")" + sup("s") + " = a" + sup("r·s"))],
    how: "Tu a = " + p.b + ", r = " + p.k + " (bo " + p.b ** p.k + " = " + pw(p.b, p.k) + "), s = " + p.e + ".",
    lines: [
      [rep(p.b, p.k) + " =", "sprawdzasz, że " + p.b ** p.k + " = " + pw(p.b, p.k)],
      [p.k + " × " + p.e + " =", "wykładnik wyniku"],
    ],
  });
  A["mix"] = (p) => {
    const E = p.k * p.e + (p.r1 - p.r2) / 2;
    return {
      refs: [ref(5, POW, "a" + sup("m/n") + " = pierwiastek stopnia n z a" + sup("m") + ", a" + sup("r") + " · a" + sup("s") + " = a" + sup("r+s") + ", a" + sup("r") + " / a" + sup("s") + " = a" + sup("r" + M + "s"))],
      how: "Najpierw zamieniasz wszystko na potęgi liczby " + p.b + ", potem podstawiasz wykładniki: " + p.k * p.e + " + " + p.r1 + "/2 " + M + " " + p.r2 + "/2.",
      lines: [
        [rep(p.b ** p.k, p.e) + " × " + p.b ** p.r1 + " √ ÷ " + p.b ** p.r2 + " √ =", "całe wyrażenie z zadania"],
        [rep(p.b, E) + " =", pw(p.b, E) + " daje tyle samo"],
      ],
      note: "Kalkulator może pokazać na przykład " + (p.b ** E - 1) + ",99999 zamiast " + p.b ** E + ". To tylko zaokrąglenie pierwiastków.",
    };
  };
  const divLine = (N, b, e) => [N + " ÷ " + rep(b, e, "÷") + " =", "dzielisz przez " + b + ", aż zostanie 1. Dzieliłeś " + times(e) + ", więc wynik to " + e];
  A["log-def"] = (p) => ({
    refs: [ref(5, LOG, LOGDEF)],
    how: "Tu a = " + p.b + ", b = " + p.b ** p.e + ". Szukasz c, czyli wykładnika.",
    lines: [divLine(p.b ** p.e, p.b, p.e)],
    note: "Prosty kalkulator nie ma klawisza log. To dzielenie go zastępuje, gdy wynik jest liczbą całkowitą.",
  });
  A["log-rw"] = (p) => ({
    refs: [ref(5, LOG, LOGDEF)],
    how: "Podpisujesz litery: a = " + p.b + ", b = " + p.b ** p.e + ", c = " + p.e + ". Przepisujesz prawą stronę wzoru: a" + sup("c") + " = b.",
    lines: [[rep(p.b, p.e) + " =", "sprawdzasz, że " + pw(p.b, p.e) + " = " + p.b ** p.e]],
  });
  A["log-sum"] = (p) => {
    const P = p.x * p.y;
    const lines = [[p.x + " × " + p.y + " =", "liczba pod wspólnym logarytmem"]];
    let e = 0;
    let v = 1;
    while (v < P) {
      v *= p.b;
      e += 1;
    }
    if (v === P) lines.push(divLine(P, p.b, e));
    return { refs: [ref(5, LOG, "log" + sub("a") + "(x · y) = log" + sub("a") + " x + log" + sub("a") + " y")], how: "Czytasz wzór od prawej do lewej: a = " + p.b + ", x = " + p.x + ", y = " + p.y + ".", lines };
  };
  A["log-ksum"] = (p) => ({
    refs: [ref(5, LOG, "log" + sub("a") + " x" + sup("r") + " = r · log" + sub("a") + " x oraz log" + sub("a") + "(x · y) = log" + sub("a") + " x + log" + sub("a") + " y")],
    how: "Oba wzory czytasz od prawej do lewej. Najpierw r = " + p.k + " idzie do potęgi nad " + p.x + ", potem mnożysz przez " + p.y + ".",
    lines: [[rep(p.x, p.k) + " × " + p.y + " =", "liczba pod wspólnym logarytmem"]],
  });

  /* ---------- funkcje ---------- */
  function linLines(a, b, x) {
    const P = a * x;
    if (P >= 0) return [[n(Math.abs(a)) + " × " + n(Math.abs(x)) + (b ? " " + (b < 0 ? M : "+") + " " + n(Math.abs(b)) : "") + " =", P > 0 && a < 0 ? "minus razy minus daje plus, więc wpisujesz bez minusów" : "wartość funkcji"]];
    const out = [[n(Math.abs(a)) + " × " + n(Math.abs(x)) + " =", "mnożysz bez minusów i zapisujesz wynik z minusem: " + n(P)]];
    if (b) out.push([chain([P, b]) + " =", "dopiero teraz wyraz wolny " + n(b)]);
    return out;
  }
  A["lin-eval"] = (p) => ({
    refs: [ref(17, AN, LINE)],
    how: "Tu a = " + n(p.a) + ", b = " + n(p.b) + ", a za x wstawiasz " + n(p.x) + ". Wynik y to wartość funkcji.",
    lines: linLines(p.a, p.b, p.x),
  });
  A["lin-pt"] = (p) => ({
    refs: [ref(17, AN, LINE)],
    how: "Tu a = " + n(p.a) + ", b = " + n(p.b) + ". Za x wstawiasz pierwszą współrzędną, " + n(p.x) + ", a wynik porównujesz z drugą, " + n(p.y) + ".",
    lines: linLines(p.a, p.b, p.x),
  });
  A["lin-zero"] = (p) => ({
    refs: [ref(17, AN, LINE + ". Prosta przecina oś Oy w punkcie (0, b)")],
    how: "Gotowego wzoru na miejsce zerowe prostej na karcie nie ma. Wstawiasz y = 0 i wychodzi x = " + M + "b / a, tu b = " + n(p.b) + ", a = " + n(p.a) + ".",
    lines: [[n(Math.abs(p.b)) + " ÷ " + n(Math.abs(p.a)) + " =", "dzielisz bez minusów, znak dopisujesz sam: x = " + H.frs(H.fr(-p.b, p.a))]],
  });
  A["graph"] = (p) => ({
    miss: "Na karcie nic o tym nie ma. Trzeba pamiętać, że wartość to y, czyli wysokość wykresu.",
    noCalc: p.ask === "max" ? "Nie jest potrzebny. Przyda się linijka: połóż ją poziomo na najwyższym punkcie i odczytaj liczbę na osi y." : "Nie jest potrzebny. Przyda się linijka: połóż ją wzdłuż osi x i patrz tylko na to, co jest pod nią.",
  });
  A["lin-par"] = (p) => {
    const s = Math.abs(p.s);
    const q = Math.abs(p.p);
    return {
      refs: [ref(17, AN, LINE + ", liczba a to współczynnik kierunkowy prostej")],
      how: "Z karty wiesz, która liczba to a: ta, która stoi przy x.",
      miss: "Karta nie mówi, kiedy prosta maleje. To trzeba pamiętać: maleje, gdy a &lt; 0.",
      lines: [[q + " ÷ " + s + " =", "graniczna wartość bez znaku. Tu granica to m = " + H.frs(H.fr(-p.p, p.s))]],
    };
  };
  A["exp-solve"] = (p) => {
    const t = p.s * p.q ** p.n;
    return {
      refs: [ref(5, LOG, LOGDEF)],
      how: "Po podzieleniu przez " + p.s + " masz " + p.q + sup("n") + " = " + p.q ** p.n + ". To prawa strona wzoru: a = " + p.q + ", b = " + p.q ** p.n + ", a szukane n to c.",
      lines: [
        [t + " ÷ " + p.s + " =", "dzielisz przez wartość na starcie"],
        divLine(p.q ** p.n, p.q, p.n),
      ],
    };
  };
  A["exp-eval"] = (p) => {
    const w = p.c - p.t / p.d;
    const lines = [];
    if (p.t) {
      lines.push([p.t + " ÷ " + p.d + " =", "ułamek z wykładnika"]);
      lines.push([p.c + " " + M + " " + p.t / p.d + " =", "cały wykładnik"]);
    }
    lines.push([rep(p.b, w) + " + " + p.add + " =", "liczbę " + p.b + " wpisujesz " + times(w) + ", na końcu dodajesz " + p.add]);
    return { refs: [ref(4, POW, "a" + sup("n") + " = a · a · … · a (n razy)")], how: "Wzór na T(t) masz w treści zadania. Z karty bierzesz tylko znaczenie potęgi: a = " + p.b + ", n = " + w + ".", lines };
  };
  A["refl-pt"] = (p) => ({
    refs: [ref(19, AN, "symetria względem początku układu: P = (x, y) przechodzi na P' = (" + M + "x, " + M + "y)")],
    how: "Tu x = " + n(p.x) + ", y = " + n(p.y) + ". Zmieniasz oba znaki.",
    noCalc: "Nie jest potrzebny. Zmieniasz tylko znaki.",
  });
  A["refl-circ"] = (p) => ({
    refs: [ref(19, AN, "symetria względem początku układu: P = (x, y) przechodzi na P' = (" + M + "x, " + M + "y)")],
    how: "Ten sam wzór stosujesz dwa razy: do punktu (" + n(p.px) + ", " + n(p.py) + ") i do środka okręgu (" + n(p.cx) + ", " + n(p.cy) + ").",
    noCalc: "Nie jest potrzebny. Zmieniasz tylko znaki, promień przepisujesz.",
  });
  const CIRC = "(x " + M + " a)² + (y " + M + " b)² = r²";
  A["circ-read"] = (p) => ({
    refs: [ref(18, AN, CIRC + ", środek S = (a, b), promień r")],
    how: "Przykładasz wzór do równania z zadania: a = " + n(p.a) + ", b = " + n(p.b) + ", r² = " + p.r * p.r + ".",
    lines: [[p.r * p.r + " √", "promień r"]],
  });
  A["circ-refl"] = (p) => ({
    refs: [ref(18, AN, CIRC), ref(19, AN, "P = (x, y) przechodzi na P' = (" + M + "x, " + M + "y)")],
    how: "Z pierwszego wzoru odczytujesz środek (" + n(p.a) + ", " + n(p.b) + "), z drugiego jego odbicie (" + n(-p.a) + ", " + n(-p.b) + "). Nowy środek wstawiasz znów do pierwszego wzoru.",
    lines: [[p.r * p.r + " √", "promień. Po prawej stronie i tak zostaje " + p.r * p.r]],
  });

  /* ---------- algebra ---------- */
  A["sm"] = (p) => {
    const F = { sum: "(a + b)² = a² + 2ab + b²", diff: "(a " + M + " b)² = a² " + M + " 2ab + b²", dsq: "a² " + M + " b² = (a " + M + " b)(a + b)", root: "(a + b)² = a² + 2ab + b²" }[p.kind];
    if (p.kind === "root") {
      const v = Math.round((p.a + Math.sqrt(p.r)) * 1000) / 1000;
      return {
        refs: [ref(6, SKR, F)],
        how: "Tu a = " + p.a + ", b = √" + p.r + ".",
        lines: [
          [p.r + " √ + " + p.a + " =", "wartość nawiasu. Zapisujesz około " + n(v)],
          [n(v) + " × " + n(v) + " =", "nawias do kwadratu"],
          [p.r + " √ × " + 2 * p.a + " + " + (p.a * p.a + p.r) + " =", "wynik " + (p.a * p.a + p.r) + " + " + 2 * p.a + "√" + p.r + " daje prawie to samo"],
        ],
        note: "Małe różnice na końcu biorą się z zaokrąglenia. W zadaniu zamkniętym policz tak każdą odpowiedź A–D.",
      };
    }
    const X = p.p * 10;
    const l = p.kind === "sum" ? X + p.q : X - p.q;
    const r = p.kind === "diff" ? X - p.q : X + p.q;
    const t = [p.p * p.p * 100];
    if (p.kind === "sum") t.push(20 * p.p * p.q);
    if (p.kind === "diff") t.push(-20 * p.p * p.q);
    t.push(p.kind === "dsq" ? -p.q * p.q : p.q * p.q);
    return {
      refs: [ref(6, SKR, F)],
      how: "Tu a = " + (p.p === 1 ? "x" : p.p + "x") + ", b = " + p.q + "." + (p.kind === "dsq" ? " Wzór czytasz od prawej do lewej." : ""),
      lines: [
        [l + " × " + r + " =", "sprawdzenie: wstawiasz x = 10 do wyrażenia z zadania"],
        [chain(t) + " =", "wstawiasz x = 10 do wyniku. Wyszło tyle samo, więc wynik jest dobry"],
      ],
      note: "Sposób z x = 10 szybko odrzuca złe odpowiedzi w zadaniu zamkniętym. W otwartym zapisujesz przekształcenie ze wzoru.",
    };
  };
  const TF = [
    ["sum", [9, 4]],
    ["diff", [9, -4]],
    ["dsq", [9, -4]],
    ["sum", [9, 12, 4]],
    ["diff", [9, -12, 4]],
    ["diff", [9, -12, -4]],
    ["sum", [9, 6, 4]],
  ];
  A["sm-tf"] = (p) => {
    const t = TF[p.i];
    return {
      refs: [ref(6, SKR, { sum: "(a + b)² = a² + 2ab + b²", diff: "(a " + M + " b)² = a² " + M + " 2ab + b²", dsq: "a² " + M + " b² = (a " + M + " b)(a + b)" }[t[0]])],
      how: "Porównujesz zdanie z zadania ze wzorem na karcie, znak po znaku.",
      lines: [
        [{ sum: "5 × 5", diff: "1 × 1", dsq: "1 × 5" }[t[0]] + " =", "lewa strona dla a = 3, b = 2"],
        [chain(t[1]) + " =", "prawa strona dla a = 3, b = 2. Różne wyniki oznaczają fałsz"],
      ],
    };
  };
  A["pz"] = (p) => {
    const lines = [];
    p.fs.forEach((f) => {
      if (f[0] > 1) lines.push([Math.abs(f[1]) + " ÷ " + f[0] + " =", "z nawiasu (" + H.lin(f[0], -f[1]) + "): to ułamek " + H.frs(H.fr(Math.abs(f[1]), f[0])) + ", znak dopisujesz sam"]);
      else if (f[1]) lines.push([chain([f[1], -f[1]]) + " =", "sprawdzenie: x = " + n(f[1]) + " wstawione do nawiasu (" + H.lin(1, -f[1]) + ") daje zero"]);
    });
    return {
      refs: [ref(7, KW, "postać iloczynowa: f(x) = a(x " + M + " x" + sub(1) + ")(x " + M + " x" + sub(2) + ")")],
      how: "Z tego wzoru widać, że z nawiasu x " + M + " x" + sub(1) + " odczytujesz rozwiązanie x" + sub(1) + ", czyli liczbę z przeciwnym znakiem.",
      miss: "Samej zasady „iloczyn jest zerem, gdy któryś czynnik jest zerem” na karcie nie ma. Trzeba ją pamiętać.",
      lines,
    };
  };
  A["quad"] = (p) => {
    const D = p.b * p.b - 4 * p.a * p.c;
    const ac = 4 * p.a * Math.abs(p.c);
    const b = Math.abs(p.b);
    const lines = [];
    if (p.c) lines.push(["4 × " + p.a + " × " + Math.abs(p.c) + " =", "część 4ac, na razie bez znaku"]);
    lines.push([b + " × " + b + (p.c ? " " + (p.c < 0 ? "+" : M) + " " + ac : "") + " =", "delta" + (p.c < 0 ? ". c jest ujemne, więc jest plus" : "") + (D < 0 ? ". Wyszła ujemna, więc nie ma rozwiązań" : "")]);
    if (D > 0) {
      const s = Math.sqrt(D);
      lines.push([D + " √", "pierwiastek z delty"]);
      lines.push([chain([-p.b, -s]) + " = ÷ " + 2 * p.a + " =", "x" + sub(1) + " = " + H.frs(H.fr(-p.b - s, 2 * p.a))]);
      lines.push([chain([-p.b, s]) + " = ÷ " + 2 * p.a + " =", "x" + sub(2) + " = " + H.frs(H.fr(-p.b + s, 2 * p.a))]);
    } else if (D === 0) lines.push([chain([-p.b]) + " = ÷ " + 2 * p.a + " =", "jedyne rozwiązanie"]);
    return {
      refs: [ref(6, KW, "Δ = b² " + M + " 4ac"), ref(7, KW, "x" + sub(1) + " = (" + M + "b " + M + " √Δ) / 2a<br>x" + sub(2) + " = (" + M + "b + √Δ) / 2a")],
      how: "Wypisujesz litery obok siebie: a = " + n(p.a) + ", b = " + n(p.b) + ", c = " + n(p.c) + ". Na stronie 7 jest też napisane, ile jest rozwiązań, gdy Δ jest dodatnia, zero albo ujemna.",
      lines,
      note: D >= 0 ? "Po policzeniu góry ułamka naciśnij = i dopiero dziel. Inaczej część kalkulatorów podzieli tylko ostatnią liczbę." : "",
    };
  };
  A["sys-add"] = (p) => {
    const s = p.x + p.y;
    const d = p.x - p.y;
    return {
      miss: "Układów równań na karcie nie ma. Sposób dodawania równań trzeba umieć.",
      lines: [
        [s + " + " + d + " = ÷ 2 =", "x: dodajesz prawe strony i dzielisz przez 2"],
        [s + " " + M + " " + p.x + " =", "y: z pierwszego równania"],
        [p.x + " " + M + " " + p.y + " =", "sprawdzenie w drugim równaniu, ma wyjść " + d],
      ],
    };
  };
  A["sys-build"] = (p) => {
    const km = p.more === "A" ? p.k1 : p.k2;
    const k = p.k1 + p.k2;
    const low = (p.T - km * p.d) / k;
    const hi = low + p.d;
    const a = p.more === "A" ? hi : low;
    const b = p.more === "A" ? low : hi;
    return {
      miss: "Na karcie nic o tym nie ma. Układ budujesz z treści zadania.",
      lines: [
        [km + " × " + p.d + " =", "o tyle drożej wychodzi przez droższe rzeczy"],
        [p.T + " " + M + " " + km * p.d + " = ÷ " + k + " =", "cena tańszej rzeczy"],
        [n(low) + " + " + p.d + " =", "cena droższej rzeczy"],
        [n(p.k1 * a) + " + " + n(p.k2 * b) + " =", "sprawdzenie: " + p.k1 + " · " + n(a) + " i " + p.k2 + " · " + n(b) + " razem dają całą kwotę"],
      ],
      note: "Gdy zadanie pyta tylko, który układ pasuje, cen nie musisz liczyć. To sposób na sprawdzenie.",
    };
  };
  A["units"] = (p) => {
    const miss = "Na karcie nic o tym nie ma. Trzeba pamiętać: 1 zł = 100 gr.";
    if (p.kind === "gr2zl") return { miss, lines: [[p.N + " ÷ 100 =", "grosze na złote"]] };
    if (p.kind === "zl2gr") return { miss, lines: [[n(p.X) + " × 100 =", "złote na grosze"]] };
    if (p.kind === "mix")
      return {
        miss,
        lines: [
          [p.C + " ÷ 100 =", "cena cukierka w złotych"],
          [p.C + " ÷ 100 × " + p.K + " + " + p.H + " =", "cukierki razem z herbatą, w złotych"],
        ],
      };
    return {
      miss,
      lines: [
        [p.C + " ÷ 100 =", "cena cukierka w złotych"],
        [p.H + " × 100 =", "albo odwrotnie: cena herbaty w groszach"],
      ],
    };
  };
  A["rec"] = (p) => ({
    refs: [ref(8, CG, "a" + sub("n") + " = a" + sub(1) + " + (n " + M + " 1)r")],
    how: "Przepis dodaje zawsze tę samą liczbę, więc to ciąg arytmetyczny: a" + sub(1) + " = " + n(p.a1) + ", r = " + n(p.d) + ", n = " + p.k + ".",
    lines: [[chain([p.a1].concat(Array(p.k - 1).fill(p.d))) + " =", "krok powtarzasz " + times(p.k - 1) + ", czyli n " + M + " 1"]],
  });
  A["rec-n"] = (p) => {
    const inc = [];
    for (let i = 1; i < p.k; i++) inc.push(p.m * i + p.c);
    return {
      miss: "Wzory ze strony 8 tu nie pasują, bo w każdym kroku dodajesz inną liczbę. Liczysz po kolei z przepisu w zadaniu.",
      lines: [[chain([p.a1].concat(inc)) + " =", "kolejno dodajesz " + inc.map((v, i) => v + " (n = " + (i + 1) + ")").join(", ")]],
    };
  };
  A["geo"] = (p) => {
    const hi = p.lo * p.q * p.q;
    return {
      refs: [ref(8, CG, "(a" + sub("n") + ")² = a" + sub("n" + M + "1") + " · a" + sub("n+1"))],
      how: "To najkrótsza droga: kwadrat środkowego wyrazu to iloczyn sąsiadów. Tu sąsiedzi to " + n(p.lo) + " i " + n(hi) + ".",
      lines: [[Math.abs(p.lo) + " × " + Math.abs(hi) + " = √", p.lo < 0 ? "środkowy wyraz bez znaku. Iloraz jest dodatni, a sąsiedzi ujemni, więc dopisujesz minus: " + n(p.lo * p.q) : "środkowy wyraz"]],
    };
  };
  A["inst"] = (p) => {
    const r = -p.r;
    const X = (p.n - 1) * r;
    const Y = (2 * p.S) / p.n;
    return {
      refs: [ref(8, CG, "S" + sub("n") + " = (2a" + sub(1) + " + (n " + M + " 1)r) / 2 · n")],
      how: "Na karcie są dwa wzory na sumę. Bierzesz ten z r, bo ostatniej raty nie znasz. Podstawiasz S" + sub("n") + " = " + p.S + ", n = " + p.n + ", r = " + n(p.r) + ".",
      lines: [
        [p.n - 1 + " × " + r + " =", "część (n " + M + " 1)r bez minusa"],
        [p.S + " × 2 ÷ " + p.n + " =", "suma pierwszej i ostatniej raty"],
        [n(Y) + " + " + X + " = ÷ 2 =", "pierwsza rata w złotych"],
      ],
    };
  };

  /* ---------- prawdopodobieństwo i geometria ---------- */
  A["prob"] = (p) => {
    const all = p.n * p.n;
    const om = [p.n + " × " + p.n + " =", "wszystkie pary, |Ω|"];
    const W = ref(22, "Kombinatoryka", "wariacje z powtórzeniami: n" + sup("k"));
    if (p.ask === "omega") return { refs: [W], how: "Tu n = " + p.n + " (tyle liczb jest w zbiorze), k = 2 (tyle razy losujesz).", lines: [om] };
    let f = 0;
    for (let i = 1; i <= p.n; i++) for (let j = 1; j <= p.n; j++) if (p.ask === "sum" ? i + j === p.s : p.ask === "equal" ? i === j : p.ask === "div" ? p.d % (i + j) === 0 : i * j === p.s) f += 1;
    const q = H.fr(f, all);
    const lines = [om, [f + " ÷ " + all + " =", "prawdopodobieństwo jako ułamek dziesiętny"]];
    if (q.d !== all) lines.push([q.n + " ÷ " + q.d + " =", "skrócony ułamek " + H.frs(q) + " daje to samo, więc skróciłeś dobrze"]);
    return {
      refs: [W, ref(22, PR, "P(A) = |A| / |Ω|")],
      how: "Pierwszy wzór daje |Ω| = " + p.n + "² = " + all + ". Do drugiego wstawiasz |A| = " + f + ", policzone z tabelki.",
      lines,
      note: "W odpowiedzi zostaw ułamek zwykły. Dziesiętny służy tylko do sprawdzenia.",
    };
  };
  A["tales"] = (p) => {
    if (p.v === "arm")
      return {
        refs: [ref(13, PL, "twierdzenie Talesa: |AB| / |PA| = |CD| / |PC|")],
        how: "Litery na karcie są inne niż w zadaniu. Punkt P z karty to nasz punkt A, z którego wychodzą proste. Karta porównuje kawałek między równoległymi z kawałkiem od wierzchołka. Proporcja z całymi odcinkami, której używasz wyżej, daje ten sam wynik.",
        lines: [[n(p.ac) + " × " + n(p.ad) + " ÷ " + n(p.ab) + " =", "mnożysz na krzyż i dzielisz przez liczbę, która została przy x"]],
      };
    const k = ref(13, PL, "cecha podobieństwa trójkątów „kąt–kąt–kąt”");
    const how = "Wzór Talesa z karty nie zawiera samych odcinków równoległych, więc korzystasz z podobieństwa trójkątów: odpowiadające boki są w tej samej proporcji.";
    if (p.v === "par") return { refs: [k], how, lines: [[n(p.ce) + " × " + n(p.ab) + " ÷ " + n(p.ac) + " =", "mnożysz na krzyż i dzielisz przez |AC|"]] };
    return { refs: [k], how, lines: [[n(p.bd) + " × " + n(p.sa) + " ÷ " + n(p.sb) + " =", "mnożysz na krzyż i dzielisz przez |SB|"]] };
  };
  A["tri"] = (p) => {
    const s = [p.a, p.b, p.c].sort((x, y) => x - y);
    if (s[0] + s[1] <= s[2]) return { miss: "Warunku istnienia trójkąta na karcie nie ma. Trzeba pamiętać: dwa krótsze boki razem muszą być dłuższe od najdłuższego.", lines: [[s[0] + " + " + s[1] + " =", "to nie jest więcej niż " + s[2] + ", więc trójkąta nie ma"]] };
    return {
      refs: [ref(10, PL, "twierdzenie Pitagorasa i odwrotne do niego: a² + b² = c², wtedy kąt γ jest prosty")],
      how: "Za c bierzesz najdłuższy bok, " + s[2] + ", za a i b dwa krótsze.",
      miss: "Karta mówi tylko o kącie prostym. Resztę trzeba pamiętać: a² + b² &lt; c² to kąt rozwarty, a² + b² &gt; c² to kąt ostry.",
      lines: [
        [s[0] + " × " + s[0] + " =", "kwadrat najkrótszego boku, zapisujesz"],
        [s[1] + " × " + s[1] + " + " + s[0] * s[0] + " =", "suma kwadratów krótszych boków"],
        [s[2] + " × " + s[2] + " =", "kwadrat najdłuższego, porównujesz z poprzednim wynikiem"],
      ],
    };
  };
  A["vol"] = (p) => {
    const up = p.kn > 1;
    const k = up ? p.kn : p.kd;
    return {
      miss: "Zasady „objętość razy k³” na karcie nie ma. Trzeba ją pamiętać. Na stronach 20 i 21 są tylko wzory na objętość pojedynczych brył, tu niepotrzebne.",
      lines: [[p.V + " " + (up ? "×" : "÷") + " " + rep(k, 3, up ? "×" : "÷") + " =", (up ? "mnożysz" : "dzielisz") + " przez " + k + " trzy razy, nie raz"]],
      note: p.pi ? "Liczby π nie wpisujesz. Dopisujesz ją do wyniku." : "",
    };
  };
  A["pyr"] = () => ({
    refs: [ref(20, ST, "rysunek ostrosłupa: wierzchołek S, wysokość h opuszczona do punktu O na podstawie")],
    how: "Na rysunku z karty dorysuj w myślach drugie ramię kąta: po podstawie, do punktu O.",
    miss: "Nazw kątów nachylenia na karcie nie ma. Trzeba je pamiętać.",
    noCalc: "Nie jest potrzebny. W tym zadaniu nic się nie liczy.",
  });

  /* ---------- wyświetlanie ---------- */
  const keysHtml = (keys) => keys.split(" ").map((k) => "<kbd" + (/^[\d,]+$/.test(k) ? "" : ' class="op"') + ">" + k + "</kbd>").join("");
  const lineHtml = (l) => '<li><div class="keys">' + keysHtml(l[0]) + '<span class="lcd"><span class="visually-hidden">na ekranie: </span>' + lcd(run(l[0])) + "</span></div>" + (l[1] ? "<p>" + l[1] + "</p>" : "") + "</li>";

  C.aids = (skill) => {
    const f = skill && A[skill.type];
    if (!f) return null;
    try {
      return f(skill.p);
    } catch (err) {
      if (window.console) console.error("COACH aids", skill, err);
      return null;
    }
  };
  C.renderAids = (skill) => {
    const a = C.aids(skill);
    if (!a) return "";
    const refs = (a.refs || []).map((r) => '<div class="aid-ref"><p class="aid-where"><strong>Strona ' + r.p + "</strong>, dział „" + r.s + '”</p><p class="aid-formula">' + r.f + "</p></div>").join("");
    const card = '<section class="aid"><h4>Z kartą wzorów</h4>' + refs + (a.how ? "<p>" + a.how + "</p>" : "") + (a.miss ? '<p class="aid-miss">' + a.miss + "</p>" : "") + "</section>";
    const calc = '<section class="aid"><h4>Na kalkulatorze</h4>' + (a.lines && a.lines.length ? '<ol class="key-lines">' + a.lines.map(lineHtml).join("") + "</ol>" : "<p>" + (a.noCalc || "Nie jest potrzebny.") + "</p>") + (a.note ? "<p>" + a.note + "</p>" : "") + "</section>";
    return '<div class="aids">' + card + calc + '<p class="aid-more"><a href="#/poradnik">Cały poradnik: kartka, karta wzorów i kalkulator</a></p></div>';
  };

  /* ---------- strona z poradnikiem ---------- */
  const ex = (list) => '<ol class="key-lines">' + list.map(lineHtml).join("") + "</ol>";
  const MAP = [
    ["4", "Wartość bezwzględna", "równania z kreskami, np. |x + 4| = 5"],
    ["4–5", "Potęgi i pierwiastki", "mnożenie i dzielenie potęg, pierwiastek jako potęga"],
    ["5", "Logarytmy", "definicja, suma logarytmów, liczba przed logarytmem"],
    ["6", "Wzory skróconego mnożenia", "nawias do kwadratu, różnica kwadratów"],
    ["6–7", "Funkcja kwadratowa", "delta, x₁ i x₂, liczba rozwiązań"],
    ["8", "Ciągi", "kolejne wyrazy, wyraz środkowy, suma rat"],
    ["10", "Twierdzenie Pitagorasa", "typ trójkąta po bokach"],
    ["13", "Twierdzenie Talesa", "proporcje przy prostych równoległych"],
    ["17", "Równanie prostej", "funkcja liniowa y = ax + b"],
    ["18", "Równanie okręgu", "środek i promień"],
    ["19", "Przekształcenia geometryczne", "odbicie względem (0, 0)"],
    ["20–21", "Objętości brył", "graniastosłup, ostrosłup, walec, stożek, kula"],
    ["22", "Prawdopodobieństwo", "P(A) = |A| / |Ω|, liczba wszystkich par"],
  ];
  C.guideHtml = () =>
    '<div class="wrap guide"><p class="back"><a href="#/">← Spis lekcji</a></p><h1>Kartka, karta wzorów i kalkulator</h1>' +
    (C.paperGuideHtml ? C.paperGuideHtml() : "") +
    '<section class="block"><h2>Jaki kalkulator</h2>' +
    "<p>Na egzaminie wolno mieć kalkulator prosty. CKE opisuje go tak: dodaje, odejmuje, mnoży i dzieli, a oprócz tego może liczyć procenty i pierwiastki kwadratowe. Przynosisz go sam. Weź taki z klawiszem √.</p>" +
    "<h3>Sprawdź swój kalkulator w domu</h3>" +
    ex([["2 + 3 × 4 =", "Kalkulator prosty zwykle pokaże 20, bo liczy po kolei od lewej. Jeśli Twój pokaże 14, zna kolejność działań."], ["9 √", "Jeśli nie wyjdzie 3, Twój kalkulator chce √ przed liczbą: najpierw √, potem 9."]]) +
    "<p>Klawisze w tej aplikacji są ułożone tak, żeby wynik był dobry w obu przypadkach z pierwszego testu.</p></section>" +
    '<section class="block"><h2>Sześć zasad</h2>' +
    "<h3>1. Po dodawaniu naciśnij =, zanim podzielisz</h3><p>Tak liczysz ułamek z działaniem na górze, np. (5 + 7) / 4.</p>" + ex([["5 + 7 = ÷ 4 =", ""]]) +
    "<h3>2. Najpierw mnożenie, potem dodawanie</h3><p>25 + 6 · 6 wpisujesz od mnożenia.</p>" + ex([["6 × 6 + 25 =", ""]]) +
    "<h3>3. Liczba ujemna na początku: zacznij od 0 " + M + "</h3><p>" + M + "5 + 7 wpisujesz tak:</p>" + ex([["0 " + M + " 5 + 7 =", ""]]) + "<p>Przy mnożeniu i dzieleniu wpisuj liczby bez minusów, a znak ustal sam.</p>" +
    "<h3>4. Potęga to powtórzone mnożenie</h3><p>Klawisza potęgi nie ma. 2⁵ to pięć dwójek.</p>" + ex([["2 × 2 × 2 × 2 × 2 =", ""]]) +
    "<h3>5. Logarytm to powtórzone dzielenie</h3><p>log₂ 32: dzielisz przez 2, aż zostanie 1, i liczysz dzielenia.</p>" + ex([["32 ÷ 2 ÷ 2 ÷ 2 ÷ 2 ÷ 2 =", "pięć dzieleń, więc wynik to 5"]]) +
    "<h3>6. Pierwiastek to przybliżenie</h3><p>Nie wpisuj 6,92 tam, gdzie odpowiedzią jest 4√3. Kalkulatorem tylko porównujesz.</p>" + ex([["48 √", "√48"], ["3 √ × 4 =", "4√3, czyli to samo"]]) +
    "</section>" +
    '<section class="block"><h2>Jak sprawdzić odpowiedzi A–D</h2><ul class="cases"><li><strong>Pierwiastki:</strong> policz przybliżenie liczby z zadania i każdej odpowiedzi. Dobra daje to samo.</li><li><strong>Nawiasy z x:</strong> wstaw x = 10 do zadania i do odpowiedzi. Dobra daje to samo.</li><li><strong>Równania:</strong> wstaw liczby z odpowiedzi do równania. Dobra daje równość.</li><li><strong>Ułamki:</strong> podziel górę przez dół i porównaj ułamki dziesiętne.</li></ul></section>' +
    '<section class="block"><h2>Co jest na karcie wzorów</h2><p>Kartę dostajesz od komisji. Nie musisz uczyć się tych wzorów na pamięć, ale warto wiedzieć, na której są stronie.</p><p><a href="' + PDF + '" target="_blank" rel="noopener">Otwórz kartę wzorów CKE (PDF)</a> i najlepiej ją wydrukuj. To wersja, którą CKE publikuje do tego egzaminu, więc ucz się właśnie z nią.</p><dl class="card-map">' +
    MAP.map((r) => "<div><dt><span>str. " + r[0] + "</span><span>" + r[1] + "</span></dt><dd>" + r[2] + "</dd></div>").join("") +
    "</dl></section>" +
    '<section class="block"><h2>Czego na karcie nie ma</h2><p>To musisz pamiętać:</p><ul class="cases"><li>Bryły podobne: objętość mnożysz przez skalę trzy razy (k³).</li><li>Prosta maleje, gdy liczba przy x jest ujemna.</li><li>a² + b² &lt; c² to kąt rozwarty, a² + b² &gt; c² to kąt ostry.</li><li>Iloczyn jest zerem, gdy któryś czynnik jest zerem.</li><li>Miejsce zerowe to x, dla którego y = 0.</li><li>Jak rozwiązać układ równań.</li><li>1 zł = 100 gr.</li></ul></section>' +
    '<section class="block"><h2>Jak używać karty w zadaniu</h2><ol class="coach-steps"><li>Nazwij temat zadania i otwórz właściwą stronę.</li><li>Przepisz wzór do arkusza.</li><li>Obok wypisz, co znaczy każda litera, np. a = 2, b = 5, c = ' + M + "3. Znak przepisujesz razem z liczbą.</li><li>Zapisz wzór jeszcze raz z liczbami zamiast liter.</li><li>Dopiero teraz weź kalkulator.</li></ol><p>W zadaniu otwartym z poleceniem „Zapisz obliczenia” sam wynik z kalkulatora nie wystarczy. Zapisuj wzór i podstawienie.</p></section>" +
    '<div class="actions"><a class="btn" href="#/">Spis lekcji</a></div></div>';

  /* wyjaśnienie = rysunek i kroki + karta wzorów i kalkulator */
  const base = C.render;
  C.render = (skill) => {
    const body = base(skill);
    return body ? body + C.renderAids(skill) : "";
  };
})();
