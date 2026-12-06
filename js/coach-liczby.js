/* Wyjaśnienia i podobne przykłady: wartość bezwzględna, potęgi, pierwiastki, logarytmy */
(function () {
  "use strict";
  const C = window.COACH;
  const T = C.types;
  const H = C.h;
  const S = C.svg;
  const n = H.num;
  const M = H.MINUS;
  const sub = (s) => "<sub>" + s + "</sub>";
  const sup = H.sup;
  const pw = H.pw;
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const prod = (a) => a.reduce((x, y) => x * y, 1);
  const lg = (b, x) => "log" + sub(b) + " " + x;

  /* ---------- wartość bezwzględna liczby ---------- */
  T["abs-val"] = {
    explain(p) {
      const v = p.v;
      const a = Math.abs(v);
      const R = Math.max(a + 1, 3);
      let svg = S.open(360, 120, "Oś liczbowa: odległość liczby " + n(v) + " od zera");
      const ax = S.axis({ min: -R, max: R, y: 84, W: 360 });
      svg += ax.svg;
      if (a) svg += S.hop(ax.X(0), ax.X(v), 78, 18, "hop");
      svg += S.c(ax.X(0), 84, 5, "pt");
      svg += S.c(ax.X(v), 84, 6.5, "pt2");
      svg += S.t((ax.X(0) + ax.X(v)) / 2, 50, "odległość " + a, "b a");
      svg += S.close();
      const side = v < 0 ? "w lewo" : "w prawo";
      const steps = [
        "Kreski |…| to <b>wartość bezwzględna</b>. Pytanie brzmi: jak daleko od zera leży liczba " + n(v) + "?",
        v === 0 ? "Liczba 0 leży w samym zerze." : "Na osi liczbowej (rysunek) liczba " + n(v) + " leży " + a + " " + H.pl(a, "krok", "kroki", "kroków") + " " + side + " od zera.",
        "Odległość nie ma kierunku, więc nie ma też minusa. Dlatego |" + n(v) + "| = " + a + ".",
      ];
      if (a) steps.push("Tak samo |" + n(-v) + "| = " + a + ": ta liczba też leży " + a + " " + H.pl(a, "krok", "kroki", "kroków") + " od zera, tylko po drugiej stronie.");
      return {
        fig: svg,
        cap: "Liczysz kroki od zera do liczby. Kierunek nie ma znaczenia.",
        steps,
        result: "|" + n(v) + "| = " + a,
        tip: "Wartość bezwzględna nigdy nie jest ujemna. Z liczby ujemnej zdejmujesz minus, dodatnia zostaje bez zmian.",
      };
    },
    gen() {
      const a = H.ri(2, 12);
      return { v: Math.random() < 0.8 ? -a : a };
    },
    ask(p) {
      const a = Math.abs(p.v);
      return {
        prompt: "|" + n(p.v) + "| = ?",
        correct: n(a),
        wrong: [
          { html: n(-a), why: p.v < 0 ? "Minus nie zostaje. Wartość bezwzględna to odległość od zera, a odległość nie jest ujemna." : "Liczba dodatnia zostaje bez zmian. Kreski nie dopisują minusa." },
          { html: "0", why: "Zero wychodzi tylko z |0|." },
          { html: n(2 * a), why: "Nie podwajasz liczby. Liczysz kroki od zera." },
          { html: n(a + 1), why: "Policz kroki od zera jeszcze raz." },
        ],
      };
    },
  };

  /* ---------- porównanie wartości bezwzględnych ---------- */
  T["abs-cmp"] = {
    explain(p) {
      const A = Math.abs(p.a);
      const B = Math.abs(p.b);
      const lo = Math.min(p.a, p.b, 0) - 1;
      const hi = Math.max(p.a, p.b, 0) + 1;
      let svg = S.open(360, 130, "Odległości dwóch liczb od zera");
      const ax = S.axis({ min: lo, max: hi, y: 96, W: 360 });
      svg += ax.svg;
      svg += S.hop(ax.X(0), ax.X(p.a), 90, 24, "hop");
      svg += S.hop(ax.X(0), ax.X(p.b), 90, 14, "hop2");
      svg += S.t((ax.X(0) + ax.X(p.a)) / 2, 58, "|" + n(p.a) + "| = " + A, "s b a");
      svg += S.t((ax.X(0) + ax.X(p.b)) / 2, 76, "|" + n(p.b) + "| = " + B, "s b r");
      svg += S.c(ax.X(p.a), 96, 6, "pt");
      svg += S.c(ax.X(p.b), 96, 6, "pt2");
      svg += S.close();
      const big = A >= B ? p.a : p.b;
      const small = A >= B ? p.b : p.a;
      const d = Math.abs(A - B);
      return {
        fig: svg,
        cap: "Dłuższy łuk to większa wartość bezwzględna.",
        steps: [
          "Najpierw zdejmujesz znaki: |" + n(p.a) + "| = " + A + ", bo " + n(p.a) + " leży " + A + " " + H.pl(A, "krok", "kroki", "kroków") + " od zera.",
          "|" + n(p.b) + "| = " + B + ".",
          A === B ? "Obie odległości są równe." : "Porównujesz już liczby bez znaków: " + Math.max(A, B) + " &gt; " + Math.min(A, B) + ", więc większa jest |" + n(big) + "|.",
          A === B ? "Różnica wynosi 0." : "O ile? Odejmujesz: " + Math.max(A, B) + " " + M + " " + Math.min(A, B) + " = " + d + ".",
          "Uwaga: same liczby porównują się inaczej. " + n(Math.min(p.a, p.b)) + " jest mniejsze od " + n(Math.max(p.a, p.b)) + ", ale po zdjęciu znaków wynik może się odwrócić.",
        ],
        result: A === B ? "są równe" : "|" + n(big) + "| jest większa od |" + n(small) + "| o " + d,
      };
    },
    gen() {
      const a = -H.ri(3, 12);
      let b = H.ri(1, 9);
      if (b === -a) b += 1;
      return Math.random() < 0.5 ? { a, b } : { a: b, b: a };
    },
    ask(p) {
      const A = Math.abs(p.a);
      const B = Math.abs(p.b);
      const big = A > B ? p.a : p.b;
      const small = A > B ? p.b : p.a;
      const d = Math.abs(A - B);
      return {
        prompt: "Która liczba jest większa: |" + n(p.a) + "| czy |" + n(p.b) + "|? O ile?",
        correct: "|" + n(big) + "| jest większa o " + d,
        wrong: [
          { html: "|" + n(small) + "| jest większa o " + d, why: "Porównujesz odległości od zera, a nie same liczby ze znakiem." },
          { html: "są równe", why: "Odległości od zera są różne: " + A + " i " + B + "." },
          { html: "|" + n(big) + "| jest większa o " + (A + B), why: "Odejmujesz wartości bez znaków: " + Math.max(A, B) + " " + M + " " + Math.min(A, B) + ", a nie dodajesz." },
        ],
      };
    },
  };

  /* ---------- równanie |x + a| = b ---------- */
  T["abs-eq"] = {
    explain(p) {
      const a = p.a;
      const b = p.b;
      const c = -a;
      const r1 = b - a;
      const r2 = -b - a;
      const e = H.lin(1, a);
      const lo = Math.min(r2, 0) - 1;
      const hi = Math.max(r1, 0) + 1;
      let svg = S.open(360, 140, "Oś liczbowa: rozwiązania leżą " + b + " kroków od " + n(c));
      const ax = S.axis({ min: lo, max: hi, y: 104, W: 360 });
      svg += ax.svg;
      svg += S.hop(ax.X(c), ax.X(r2), 98, 22, "hop2");
      svg += S.hop(ax.X(c), ax.X(r1), 98, 22, "hop2");
      svg += S.t((ax.X(c) + ax.X(r2)) / 2, 68, String(b), "b r");
      svg += S.t((ax.X(c) + ax.X(r1)) / 2, 68, String(b), "b r");
      svg += S.c(ax.X(c), 104, 5, "pt");
      svg += S.t(ax.X(c), 40, "tu " + e + " = 0", "s m");
      svg += S.c(ax.X(r2), 104, 7, "pt2");
      svg += S.c(ax.X(r1), 104, 7, "pt2");
      svg += S.close();
      const mv = a > 0 ? M + " " + a : "+ " + -a;
      return {
        fig: svg,
        cap: "Oba rozwiązania leżą " + b + " " + H.pl(b, "krok", "kroki", "kroków") + " od liczby " + n(c) + ": jedno w lewo, drugie w prawo.",
        steps: [
          "|" + e + "| = " + b + " czytasz tak: liczba " + e + " leży " + b + " " + H.pl(b, "krok", "kroki", "kroków") + " od zera. Na osi są dwa takie miejsca: " + b + " i " + M + b + ". Dlatego są dwa przypadki.",
          "Przypadek 1: " + e + " = " + b + ". Przenosisz " + n(a) + " na prawą stronę ze zmianą znaku: x = " + b + " " + mv + " = " + n(r1) + ".",
          "Przypadek 2: " + e + " = " + M + b + ". Tak samo: x = " + M + b + " " + mv + " = " + n(r2) + ".",
          "Na rysunku: oba rozwiązania leżą " + b + " " + H.pl(b, "krok", "kroki", "kroków") + " od " + n(c) + " (tam " + e + " = 0), jedno w lewo, drugie w prawo.",
          "Sprawdzenie: |" + n(r1) + H.sg(a) + "| = |" + b + "| = " + b + " ✓ oraz |" + n(r2) + H.sg(a) + "| = |" + M + b + "| = " + b + " ✓.",
        ],
        result: "x = " + n(Math.min(r1, r2)) + " albo x = " + n(Math.max(r1, r2)),
        tip: "Równanie z wartością bezwzględną zwykle ma dwa rozwiązania. W zadaniu zamkniętym szukasz pary liczb.",
      };
    },
    gen() {
      let a = 0;
      while (a === 0) a = H.ri(-6, 6);
      return { a, b: H.ri(2, 7) };
    },
    ask(p) {
      const a = p.a;
      const b = p.b;
      const r1 = b - a;
      const r2 = -b - a;
      const e = H.lin(1, a);
      return {
        prompt: "|" + e + "| = " + b + ". Która para?",
        correct: "x = " + n(r1) + " oraz x = " + n(r2),
        wrong: [
          { html: "x = " + n(b + a) + " oraz x = " + n(-b + a), why: "Przy przenoszeniu " + n(a) + " na drugą stronę zmieniasz znak." },
          { html: "tylko x = " + n(r1), why: "To tylko jeden przypadek. Drugi daje " + e + " = " + M + b + "." },
          { html: "x = " + n(r1) + " oraz x = " + n(-r1), why: "Drugie rozwiązanie to nie liczba przeciwna do pierwszej. Liczysz je z " + e + " = " + M + b + "." },
          { html: "x = " + n(b) + " oraz x = " + n(-b), why: "Pominięte " + n(a) + " w środku kresek." },
        ],
      };
    },
  };

  /* ---------- rysunek: kwadraty z podstawą ---------- */
  function boxesRow(svg0, xs, y, w, label, cls) {
    let svg = svg0;
    xs.forEach((x) => {
      svg += S.rect(x, y, w, w, cls || "box-hl", 5);
      svg += S.t(x + w / 2, y + w / 2 + 5, label, w >= 22 ? "s b" : "xs b");
    });
    return svg;
  }

  /* ---------- potęga: wartość ---------- */
  T["pow-eval"] = {
    explain(p) {
      const b = p.b;
      const e = p.e;
      const val = b ** e;
      const W = 360;
      const gap = 16;
      const w = Math.min(40, Math.floor((W - 30 - (e - 1) * gap) / e));
      const total = e * w + (e - 1) * gap;
      let x = (W - total) / 2;
      let svg = S.open(W, 130, b + " do potęgi " + e + ": mnożenie po kolei");
      svg += S.t(W / 2, 22, e + " " + H.pl(e, "czynnik", "czynniki", "czynników") + " " + b, "s m");
      let run = 1;
      for (let i = 0; i < e; i++) {
        run *= b;
        svg += S.rect(x, 34, w, w, i === e - 1 ? "box-hl" : "box", 6);
        svg += S.t(x + w / 2, 34 + w / 2 + 6, String(b), "b");
        svg += S.t(x + w / 2, 34 + w + 24, "= " + run, i === e - 1 ? "s b a" : "s m");
        if (i < e - 1) svg += S.t(x + w + gap / 2, 34 + w / 2 + 6, "·", "b");
        x += w + gap;
      }
      svg += S.t(W / 2, 122, pw(b, e) + " = " + val, "b a");
      svg += S.close();
      const chain = [];
      let r = 1;
      for (let i = 0; i < e; i++) {
        r *= b;
        chain.push(r);
      }
      return {
        fig: svg,
        cap: "Pod każdym kwadratem jest wynik mnożenia do tego miejsca.",
        steps: [
          "Wykładnik " + e + " mówi, ile razy podstawa " + b + " stoi w mnożeniu: " + pw(b, e) + " = " + Array(e).fill(b).join(" · ") + ".",
          "Mnożysz po kolei (liczby pod kwadratami): " + chain.join(" → ") + ".",
          "Ostatni wynik to " + val + ".",
          "Częsty błąd: " + b + " · " + e + " = " + b * e + ". To jest mnożenie podstawy przez wykładnik, a potęga to mnożenie podstawy przez samą siebie.",
        ],
        result: pw(b, e) + " = " + val,
      };
    },
    gen() {
      const opts = [];
      for (let b = 2; b <= 5; b++) for (let e = 2; e <= 6; e++) if (b ** e <= 1000 && !(b === 2 && e === 2)) opts.push({ b, e });
      return H.pick(opts);
    },
    ask(p) {
      const b = p.b;
      const e = p.e;
      return {
        prompt: pw(b, e) + " = ?",
        correct: String(b ** e),
        wrong: [
          { html: String(b * e), why: "To " + b + " · " + e + ". Potęga to " + e + " razy " + b + " w mnożeniu, nie mnożenie przez wykładnik." },
          { html: String(b + e), why: "Dodawanie nie ma tu nic do rzeczy. Mnożysz " + b + " przez siebie " + e + " razy." },
          { html: String(b ** (e - 1)), why: "O jedno mnożenie za mało. Czynników " + b + " ma być " + e + "." },
          { html: String(e ** b), why: "Zamieniona podstawa z wykładnikiem." },
          { html: String(b ** (e + 1)), why: "O jedno mnożenie za dużo. Czynników " + b + " ma być " + e + "." },
        ],
      };
    },
  };

  /* ---------- potęgi o tej samej podstawie: mnożenie i dzielenie ---------- */
  function exprOps(b, up, down) {
    return up.map((e) => pw(b, e)).join(" · ") + (down.length ? " / " + down.map((e) => pw(b, e)).join(" · ") : "");
  }
  T["pow-ops"] = {
    explain(p) {
      const b = p.b;
      const up = p.up;
      const down = p.down || [];
      const Su = sum(up);
      const K = sum(down);
      const E = Su - K;
      const W = 360;
      const groups = up.length;
      const gap = 14;
      const w = Math.max(14, Math.min(28, Math.floor((W - 30 - (groups - 1) * gap - (Su - groups) * 4) / Su)));
      const total = Su * w + (Su - groups) * 4 + (groups - 1) * gap;
      let x = (W - total) / 2;
      const yTop = 34;
      const Hh = down.length ? 172 : 118;
      let svg = S.open(W, Hh, "Czynniki " + b + " w liczniku i mianowniku");
      const xs = [];
      up.forEach((e) => {
        const gx = x;
        for (let i = 0; i < e; i++) {
          xs.push(x);
          x += w + 4;
        }
        svg += S.t((gx + x - 4) / 2, yTop - 10, pw(b, e), "s m");
        x += gap - 4;
      });
      const cross = down.length ? xs.slice(Su - K) : [];
      xs.forEach((bx, i) => {
        const crossed = i >= Su - K && down.length;
        svg += S.rect(bx, yTop, w, w, crossed ? "box-x" : "box-hl", 5);
        svg += S.t(bx + w / 2, yTop + w / 2 + 5, String(b), w >= 22 ? "s b" : "xs b");
        if (crossed) svg += S.l(bx + 3, yTop + w - 3, bx + w - 3, yTop + 3, "x");
      });
      let bottom = yTop + w + 34;
      if (down.length) {
        const ly = yTop + w + 14;
        svg += S.l(14, ly, W - 14, ly, "ax");
        const dy = ly + 12;
        cross.forEach((bx) => {
          svg += S.rect(bx, dy, w, w, "box-x", 5);
          svg += S.t(bx + w / 2, dy + w / 2 + 5, String(b), w >= 22 ? "s b" : "xs b");
          svg += S.l(bx + 3, dy + w - 3, bx + w - 3, dy + 3, "x");
        });
        svg += S.t((cross[0] + cross[cross.length - 1] + w) / 2, dy + w + 18, pw(b, K), "s m");
        bottom = dy + w + 44;
      }
      svg += S.t(W / 2, bottom, "zostaje " + E + " × " + b + "  →  " + pw(b, E), "b a");
      svg += S.close();
      const val = b ** E;
      const steps = ["Wszystkie potęgi mają tę samą podstawę " + b + ". Tylko wtedy wolno liczyć na samych wykładnikach."];
      if (up.length > 1) {
        steps.push(up.map((e) => pw(b, e)).join(" · ") + " to razem " + up.join(" + ") + " = " + Su + " " + H.pl(Su, "czynnik", "czynniki", "czynników") + " " + b + " (kwadraty w górnym rzędzie). Przy mnożeniu wykładniki dodajesz: " + pw(b, Su) + ".");
      } else {
        steps.push("W liczniku jest " + pw(b, Su) + ", czyli " + Su + " " + H.pl(Su, "czynnik", "czynniki", "czynników") + " " + b + ".");
      }
      if (down.length) {
        steps.push("Dzielenie przez " + pw(b, K) + " skraca " + K + " " + H.pl(K, "czynnik", "czynniki", "czynników") + " " + b + " z góry i z dołu (przekreślone na rysunku). Przy dzieleniu wykładnik odejmujesz: " + Su + " " + M + " " + K + " = " + E + ".");
      }
      steps.push("Podstawa się nie zmienia, zostaje " + b + ". Wynik: " + pw(b, E) + (val <= 1000 ? ", czyli " + val : "") + ".");
      steps.push(
        down.length
          ? "Najczęstszy błąd to dodanie wszystkich wykładników (" + Su + " + " + K + " = " + (Su + K) + "). Wykładnik z dzielenia zawsze odejmujesz."
          : "Najczęstszy błąd to mnożenie wykładników (" + up.join(" · ") + " = " + prod(up) + ") albo podstaw (" + b + " · " + b + " = " + b * b + "). Przy mnożeniu potęg o tej samej podstawie wykładniki dodajesz."
      );
      return {
        fig: svg,
        cap: down.length ? "Każdy przekreślony czynnik z dołu zjada jeden czynnik z góry." : "Liczysz wszystkie kwadraty razem.",
        steps,
        result: exprOps(b, up, down) + " = " + pw(b, E),
      };
    },
    gen() {
      const b = H.ri(2, 7);
      const v = H.pick(["mul", "div", "muldiv"]);
      if (v === "mul") return { b, up: [H.ri(2, 5), H.ri(2, 5)], down: [] };
      if (v === "div") {
        const m = H.ri(4, 9);
        return { b, up: [m], down: [H.ri(2, m - 2)] };
      }
      const m = H.ri(2, 5);
      const k = H.ri(2, 5);
      return { b, up: [m, k], down: [H.ri(2, m + k - 2)] };
    },
    ask(p) {
      const b = p.b;
      const up = p.up;
      const down = p.down || [];
      const Su = sum(up);
      const K = sum(down);
      const E = Su - K;
      const wrong = [];
      if (down.length) wrong.push({ html: pw(b, Su + K), why: "Dodałeś też wykładnik z dzielenia. Przy dzieleniu wykładnik odejmujesz." });
      if (up.length > 1) wrong.push({ html: pw(b, prod(up) - K), why: "Wykładniki mnożysz tylko przy potędze potęgi. Przy mnożeniu potęg dodajesz je." });
      if (down.length && up.length === 1 && Su % K === 0) wrong.push({ html: pw(b, Su / K), why: "Przy dzieleniu potęg nie dzielisz wykładników, tylko je odejmujesz." });
      wrong.push({ html: (b * b) + sup(E), why: "Podstawy się nie mnoży. Zostaje ta sama podstawa " + b + "." });
      wrong.push({ html: pw(b, E + 1), why: "Policz jeszcze raz: dodaj wykładniki z mnożenia i odejmij te z dzielenia." });
      wrong.push({ html: pw(b, E - 1), why: "Policz jeszcze raz: dodaj wykładniki z mnożenia i odejmij te z dzielenia." });
      return { prompt: exprOps(b, up, down) + " = ?", correct: pw(b, E), wrong };
    },
  };

  /* ---------- grupy czynników: potęga potęgi ---------- */
  function groupsFig(b, m, k, groupLabel, label) {
    const W = 360;
    const gap = 16;
    const tot = m * k;
    const w = Math.max(14, Math.min(28, Math.floor((W - 30 - (k - 1) * gap - (tot - k) * 4) / tot)));
    const total = tot * w + (tot - k) * 4 + (k - 1) * gap;
    let x = (W - total) / 2;
    let svg = S.open(W, 126, label);
    for (let g = 0; g < k; g++) {
      const gx = x;
      for (let i = 0; i < m; i++) {
        svg += S.rect(x, 26, w, w, "box-hl", 5);
        svg += S.t(x + w / 2, 26 + w / 2 + 5, String(b), w >= 22 ? "s b" : "xs b");
        x += w + 4;
      }
      svg += S.brace(gx, x - 4, 26 + w + 6, groupLabel, "s m");
      x += gap - 4;
    }
    svg += S.t(W / 2, 118, k + " " + H.pl(k, "grupa", "grupy", "grup") + " po " + m + "  →  " + m + " · " + k + " = " + m * k + " " + H.pl(m * k, "czynnik", "czynniki", "czynników"), "s b a");
    svg += S.close();
    return svg;
  }

  T["pow-pow"] = {
    explain(p) {
      const b = p.b;
      const m = p.m;
      const k = p.k;
      return {
        fig: groupsFig(b, m, k, pw(b, m), "Potęga potęgi: " + k + " grupy po " + m + " czynników"),
        cap: "Każda klamra to jedno " + pw(b, m) + ".",
        steps: [
          "(" + pw(b, m) + ")" + sup(k) + " znaczy: " + pw(b, m) + " mnożysz przez siebie " + k + " razy: " + Array(k).fill(pw(b, m)).join(" · ") + ".",
          "Każde " + pw(b, m) + " to " + m + " czynniki " + b + ". Grup jest " + k + " (rysunek), więc wszystkich czynników jest " + m + " · " + k + " = " + m * k + ".",
          "Przy potędze potęgi wykładniki mnożysz: (" + pw(b, m) + ")" + sup(k) + " = " + pw(b, m * k) + ".",
          "Częsty błąd: dodanie wykładników (" + m + " + " + k + " = " + (m + k) + "). Dodajesz tylko przy mnożeniu " + pw(b, m) + " · " + pw(b, k) + ".",
        ],
        result: "(" + pw(b, m) + ")" + sup(k) + " = " + pw(b, m * k),
      };
    },
    gen() {
      let m;
      let k;
      do {
        m = H.ri(2, 4);
        k = H.ri(2, 4);
      } while (m * k > 12);
      return { b: H.ri(2, 7), m, k };
    },
    ask(p) {
      const b = p.b;
      const m = p.m;
      const k = p.k;
      return {
        prompt: "(" + pw(b, m) + ")" + sup(k) + " = ?",
        correct: pw(b, m * k),
        wrong: [
          { html: pw(b, m + k), why: "Przy potędze potęgi wykładniki mnożysz, nie dodajesz." },
          { html: b ** m + sup(m * k), why: "Podstawa zostaje " + b + ". Nie zamieniasz jej na " + b ** m + "." },
          { html: pw(b, m ** k), why: "Wykładnik to " + m + " · " + k + ", a nie " + m + " do potęgi " + k + "." },
          { html: pw(b, m * k + 1), why: "Policz grupy jeszcze raz: " + k + " grupy po " + m + "." },
        ],
      };
    },
  };

  /* ---------- pierwiastek: wyłączanie czynnika ---------- */
  T["sqrt"] = {
    explain(p) {
      const k = p.k;
      const r = p.r;
      const K = k * k;
      const N = K * r;
      const W = 360;
      const s = Math.min(18, Math.floor(108 / k));
      let svg = S.open(W, 180, N + " = " + K + " · " + r);
      const gx = 24;
      const gy = 30;
      for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) svg += S.rect(gx + j * s, gy + i * s, s, s, "cell-sq", 0);
      svg += S.t(gx + (k * s) / 2, gy - 8, k + " × " + k + " = " + K, "s b a");
      const cx = gx + k * s + 26;
      svg += S.t(cx - 12, gy + (k * s) / 2 + 6, "·", "b");
      const cs = Math.min(16, Math.floor((W - cx - 16) / r));
      for (let j = 0; j < r; j++) svg += S.rect(cx + j * cs, gy + (k * s) / 2 - cs / 2, cs, cs, "cell", 0);
      svg += S.t(cx + (r * cs) / 2, gy + (k * s) / 2 - cs / 2 - 8, String(r), "s b");
      svg += S.t(W / 2, gy + k * s + 30, "√" + N + " = √" + K + " · √" + r + " = " + k + "√" + r, "b a");
      svg += S.close();
      const squares = [];
      for (let q = 2; q * q <= N; q++) if (N % (q * q) === 0) squares.push(q * q);
      return {
        fig: svg,
        cap: "Kwadrat " + k + " × " + k + " wychodzi spod pierwiastka jako " + k + ". Reszta " + r + " zostaje pod pierwiastkiem.",
        steps: [
          N + " nie jest kwadratem żadnej liczby całkowitej, więc √" + N + " nie wychodzi „na równo”. Wyciągasz spod pierwiastka tyle, ile się da.",
          "Szukasz największego kwadratu (4, 9, 16, 25, 36, 49, 64, 81, 100…), przez który dzieli się " + N + ". Dzielą: " + squares.join(", ") + ". Największy to " + K + " = " + k + "².",
          N + " = " + K + " · " + r + " (na rysunku kwadrat " + k + " × " + k + " i obok " + r + ").",
          "Pierwiastek z iloczynu to iloczyn pierwiastków: √" + N + " = √(" + K + " · " + r + ") = √" + K + " · √" + r + " = " + k + " · √" + r + ".",
          r + " nie dzieli się już przez żaden kwadrat większy od 1, więc √" + r + " zostaje.",
          "Sprawdzenie: (" + k + "√" + r + ")² = " + k + "² · " + r + " = " + K + " · " + r + " = " + N + " ✓.",
        ],
        result: "√" + N + " = " + k + "√" + r,
        tip: "Z kwadratu " + K + " spod pierwiastka wychodzi " + k + ", a nie " + K + ".",
      };
    },
    gen() {
      let k;
      let r;
      do {
        k = H.ri(2, 7);
        r = H.pick([2, 3, 5, 6, 7, 10, 11]);
      } while (k * k * r > 300 || k === r);
      return { k, r };
    },
    ask(p) {
      const k = p.k;
      const r = p.r;
      const N = k * k * r;
      return {
        prompt: "√" + N + " = ?",
        correct: k + "√" + r,
        wrong: [
          { html: k * k + "√" + r, why: "Z kwadratu " + k * k + " wyciągasz " + k + ", a nie całe " + k * k + "." },
          { html: r + "√" + k, why: "Zamienione miejscami: przed pierwiastkiem stoi " + k + ", pod nim " + r + "." },
          { html: k + 1 + "√" + r, why: "Sprawdź: (" + (k + 1) + "√" + r + ")² = " + (k + 1) * (k + 1) * r + ", a nie " + N + "." },
          { html: k - 1 + "√" + r, why: "Sprawdź: (" + (k - 1) + "√" + r + ")² = " + (k - 1) * (k - 1) * r + ", a nie " + N + "." },
        ],
      };
    },
  };

  /* ---------- pierwiastek jako potęga ---------- */
  T["root-pow"] = {
    explain(p) {
      const a = p.a;
      const m = p.m;
      const ex = H.frs(H.fr(m, 2));
      let svg = S.open(360, 168, "Dwie połówki wykładnika dają całość");
      svg += S.t(180, 28, "√" + a + " · √" + a + " = " + a, "b");
      svg += S.tile(60, 46, 120, 40, "1/2", "box-hl", "b a");
      svg += S.tile(180, 46, 120, 40, "1/2", "box-hl", "b a");
      svg += S.brace(60, 300, 92, "1/2 + 1/2 = 1", "s b");
      svg += S.t(180, 156, a + "<sup>1/2</sup> · " + a + "<sup>1/2</sup> = " + a + "<sup>1</sup>   →   √" + a + " = " + a + "<sup>1/2</sup>", "s b a");
      svg += S.close();
      const steps = [
        "√" + a + " to liczba, która pomnożona przez siebie daje " + a + ": √" + a + " · √" + a + " = " + a + ".",
        "Szukasz wykładnika w, dla którego " + a + sup("w") + " · " + a + sup("w") + " = " + a + sup(1) + ". Przy mnożeniu wykładniki dodajesz, więc w + w = 1, czyli w = 1/2. Dwie połówki dają całość (rysunek).",
        "Stąd √" + a + " = " + a + sup("1/2") + ". Na karcie wzorów jest to zapisane ogólnie: a" + sup("m/n") + " = ⁿ√(a" + sup("m") + ").",
      ];
      if (m > 1) steps.push("Tu pod pierwiastkiem jest " + pw(a, m) + ", więc √(" + pw(a, m) + ") = (" + pw(a, m) + ")" + sup("1/2") + " = " + a + sup(ex) + ". Wykładniki mnożysz: " + m + " · 1/2 = " + ex + ".");
      return {
        fig: svg,
        cap: "Pierwiastek kwadratowy to potęga 1/2.",
        steps,
        result: (m === 1 ? "√" + a : "√(" + pw(a, m) + ")") + " = " + a + sup(ex),
      };
    },
    gen() {
      return { a: H.pick([2, 3, 5, 6, 7, 10, 11]), m: H.pick([1, 1, 1, 3, 5]) };
    },
    ask(p) {
      const a = p.a;
      const m = p.m;
      const ex = H.frs(H.fr(m, 2));
      return {
        prompt: (m === 1 ? "√" + a : "√(" + pw(a, m) + ")") + " zapisany jako potęga to",
        correct: a + sup(ex),
        wrong: [
          { html: pw(a, 2 * m), why: "Kwadrat to działanie odwrotne do pierwiastka, a nie to samo." },
          { html: a + sup(M + 2), why: "Wykładnik ujemny oznacza odwrotność (1 przez " + a + "²), a nie pierwiastek." },
          { html: "2" + sup(a), why: "Zamienione liczby. Podstawą zostaje " + a + "." },
          { html: a + sup(H.frs(H.fr(2, m))), why: "Odwrócony ułamek. Pierwiastek to wykładnik 1/2, więc wychodzi " + m + "/2." },
          { html: pw(a, m), why: "Pierwiastek zmienia wykładnik: mnożysz go przez 1/2." },
        ],
      };
    },
  };

  /* ---------- zmiana podstawy: 9³ = 3⁶ ---------- */
  T["rebase"] = {
    explain(p) {
      const b = p.b;
      const k = p.k;
      const e = p.e;
      const B = b ** k;
      return {
        fig: groupsFig(b, k, e, String(B), B + " do potęgi " + e + " jako potęga " + b),
        cap: "Każda klamra to jedno " + B + " = " + pw(b, k) + ".",
        steps: [
          "Najpierw zapisz " + B + " jako potęgę liczby " + b + ": " + B + " = " + Array(k).fill(b).join(" · ") + " = " + pw(b, k) + ".",
          "Wtedy " + pw(B, e) + " = (" + pw(b, k) + ")" + sup(e) + ".",
          "To potęga potęgi: " + e + " grupy po " + k + " czynniki " + b + " (rysunek), razem " + k + " · " + e + " = " + k * e + ".",
          "Wynik: " + pw(B, e) + " = " + pw(b, k * e) + ".",
          "Częste błędy: " + pw(b, k + e) + " (dodane wykładniki zamiast pomnożonych) albo " + pw(b, e) + " (zgubione to, że " + B + " = " + pw(b, k) + ").",
        ],
        result: pw(B, e) + " = " + pw(b, k * e),
        tip: "Warto znać: 4 = 2², 8 = 2³, 9 = 3², 27 = 3³, 25 = 5², 125 = 5³.",
      };
    },
    gen() {
      let b;
      let k;
      do {
        b = H.pick([2, 3, 5]);
        k = H.pick([2, 3]);
      } while (b ** k > 125);
      return { b, k, e: H.ri(2, 4) };
    },
    ask(p) {
      const b = p.b;
      const k = p.k;
      const e = p.e;
      const B = b ** k;
      return {
        prompt: pw(B, e) + " zapisane jako potęga liczby " + b + " to",
        correct: pw(b, k * e),
        wrong: [
          { html: pw(b, k + e), why: "Przy potędze potęgi wykładniki mnożysz, nie dodajesz." },
          { html: pw(b, e), why: "Najpierw zamień " + B + " na " + pw(b, k) + ". Dopiero potem liczysz wykładnik." },
          { html: pw(b, B * e), why: "Wykładnikiem jest " + k + " · " + e + ", a nie " + B + " · " + e + "." },
          { html: pw(b, k * e + 1), why: "Policz czynniki jeszcze raz: " + e + " grupy po " + k + "." },
        ],
      };
    },
  };

  /* ---------- potęgi i pierwiastki razem ---------- */
  function mixExpr(p) {
    return pw(p.b ** p.k, p.e) + " · √" + p.b ** p.r1 + " / √" + p.b ** p.r2;
  }
  T["mix"] = {
    explain(p) {
      const b = p.b;
      const k = p.k;
      const e = p.e;
      const r1 = p.r1;
      const r2 = p.r2;
      const B = b ** k;
      const R1 = b ** r1;
      const R2 = b ** r2;
      const ke = k * e;
      const E = ke + (r1 - r2) / 2;
      const h1 = H.frs(H.fr(r1, 2));
      const h2 = H.frs(H.fr(r2, 2));
      const mx = Math.ceil(Math.max(ke + r1 / 2, ke)) + 1;
      let svg = S.open(360, 156, "Skoki na osi wykładników");
      svg += S.t(180, 20, "wykładniki przy podstawie " + b, "s m");
      const ax = S.axis({ min: 0, max: mx, y: 128, W: 360 });
      svg += ax.svg;
      const p1 = ke;
      const p2 = ke + r1 / 2;
      svg += S.hop(ax.X(0), ax.X(p1), 122, 26, "hop");
      svg += S.t(ax.X(p1 / 2), 122 - 26 - 8, "+" + ke, "s b a");
      svg += S.hop(ax.X(p1), ax.X(p2), 122, 14, "hop");
      svg += S.t((ax.X(p1) + ax.X(p2)) / 2 + 8, 122 - 14 - 10, "+" + h1, "s b a");
      svg += S.hop(ax.X(p2), ax.X(E), 122, 40, "hop2");
      svg += S.t((ax.X(p2) + ax.X(E)) / 2, 122 - 40 - 10, M + h2, "s b r");
      svg += S.c(ax.X(E), 128, 7, "pt2");
      svg += S.close();
      const s1 = r1 === 1 ? "√" + b + " = " + b + sup("1/2") + " (pierwiastek to potęga 1/2)." : R1 + " = " + pw(b, r1) + ", więc √" + R1 + " = " + b + sup(h1) + " (pierwiastek mnoży wykładnik przez 1/2).";
      const s2 = r2 === 1 ? "√" + b + " = " + b + sup("1/2") + "." : R2 + " = " + pw(b, r2) + ", więc √" + R2 + " = " + b + sup(h2) + ".";
      return {
        fig: svg,
        cap: "Mnożenie to skok w prawo, dzielenie to skok w lewo.",
        steps: [
          "Wszystko zamieniasz na potęgi jednej podstawy, " + b + ". Wtedy zostaje tylko rachunek na wykładnikach.",
          B + " = " + pw(b, k) + ", więc " + pw(B, e) + " = (" + pw(b, k) + ")" + sup(e) + " = " + pw(b, ke) + ".",
          s1,
          s2,
          "Mnożenie dodaje wykładniki, dzielenie odejmuje: " + ke + " + " + h1 + " " + M + " " + h2 + " = " + E + " (skoki na osi na rysunku).",
          "Wynik: " + pw(b, E) + ".",
        ],
        result: mixExpr(p) + " = " + pw(b, E),
        tip: "Gdy w jednym zadaniu są potęgi i pierwiastki, zamień wszystko na potęgi tej samej podstawy.",
      };
    },
    gen() {
      for (;;) {
        const b = H.pick([2, 3]);
        const e = H.pick([2, 3]);
        const r1 = H.pick([1, 3]);
        const r2 = H.pick([1, 3, 5]);
        const E = 2 * e + (r1 - r2) / 2;
        if (E >= 2 && b ** r2 <= 243 && !(r1 === r2)) return { b, k: 2, e, r1, r2 };
      }
    },
    ask(p) {
      const b = p.b;
      const ke = p.k * p.e;
      const E = ke + (p.r1 - p.r2) / 2;
      return {
        prompt: mixExpr(p) + " = ?",
        correct: pw(b, E),
        wrong: [
          { html: pw(b, ke), why: "Pierwiastki też trzeba zamienić na potęgi i policzyć. Same się nie skracają." },
          { html: pw(b, ke + (p.r1 + p.r2) / 2), why: "Dzielenie odejmuje wykładnik. " + H.frs(H.fr(p.r2, 2)) + " trzeba odjąć, nie dodać." },
          { html: pw(b, p.e + (p.r1 - p.r2) / 2), why: b ** p.k + " to " + pw(b, p.k) + ", więc z " + pw(b ** p.k, p.e) + " robi się " + pw(b, ke) + "." },
          { html: pw(b, E + 1), why: "Policz wykładniki jeszcze raz: dodaj przy mnożeniu, odejmij przy dzieleniu." },
        ],
      };
    },
  };

  /* ---------- logarytm z definicji ---------- */
  function logPairs() {
    const out = [];
    [2, 3, 5, 10].forEach((b) => {
      for (let e = 2; e <= 5; e++) if (b ** e <= 1000 && !(b === 5 && e === 5)) out.push({ b, e });
    });
    return out;
  }
  T["log-def"] = {
    explain(p) {
      const b = p.b;
      const e = p.e;
      const N = b ** e;
      const W = 360;
      const gap = 16;
      const w = Math.min(66, Math.floor((W - 20 - (e - 1) * gap) / e));
      const total = e * w + (e - 1) * gap;
      let x = (W - total) / 2;
      let svg = S.open(W, 134, "Kolejne potęgi " + b + " aż do " + N);
      for (let i = 1; i <= e; i++) {
        svg += S.tile(x, 42, w, 40, b + "<sup>" + i + "</sup>=" + b ** i, i === e ? "box-hl" : "box", w >= 56 ? "s b" : "xs b");
        if (i < e) {
          svg += S.a(x + w + 2, 62, x + w + gap - 2, 62, "arr");
          svg += S.t(x + w + gap / 2, 34, "·" + b, "xs m");
        }
        x += w + gap;
      }
      svg += S.t(W / 2, 118, pw(b, e) + " = " + N + "   →   " + lg(b, N) + " = " + e, "b a");
      svg += S.close();
      const list = [];
      for (let i = 1; i <= e; i++) list.push(pw(b, i) + " = " + b ** i);
      return {
        fig: svg,
        cap: "Idziesz po potęgach " + b + ", aż trafisz na " + N + ". Wykładnik w tym miejscu to wynik.",
        steps: [
          lg(b, N) + " czytasz: „do której potęgi trzeba podnieść " + b + ", żeby dostać " + N + "?”. Logarytm to wykładnik.",
          "Wypisujesz kolejne potęgi " + b + " (rysunek): " + list.join(", ") + ".",
          pw(b, e) + " = " + N + ", więc " + lg(b, N) + " = " + e + ".",
          "Sprawdzenie: podstawa " + b + " podniesiona do wyniku " + e + " daje " + N + " ✓.",
          "To nie jest " + N + " : " + b + " = " + n(N / b) + " ani " + b + " · " + N + " = " + b * N + ". Logarytm nie dzieli i nie mnoży, tylko pyta o wykładnik.",
        ],
        result: lg(b, N) + " = " + e,
      };
    },
    gen() {
      return H.pick(logPairs());
    },
    ask(p) {
      const b = p.b;
      const e = p.e;
      const N = b ** e;
      return {
        prompt: lg(b, N) + " = ?",
        correct: String(e),
        wrong: [
          { html: n(N / b), why: "Logarytm to nie dzielenie przez podstawę. Pyta o wykładnik." },
          { html: String(b), why: "Podstawa to nie wynik. Wynik to wykładnik, przy którym " + b + " daje " + N + "." },
          { html: String(e + 1), why: "Sprawdź: " + pw(b, e + 1) + " = " + b ** (e + 1) + ", a nie " + N + "." },
          { html: String(e - 1), why: "Sprawdź: " + pw(b, e - 1) + " = " + b ** (e - 1) + ", a nie " + N + "." },
          { html: String(b * N), why: "Logarytm to nie mnożenie." },
        ],
      };
    },
  };

  /* ---------- logarytm zapisany jako potęga ---------- */
  T["log-rw"] = {
    explain(p) {
      const b = p.b;
      const e = p.e;
      const N = b ** e;
      let svg = S.open(360, 232, "Przepisanie logarytmu na potęgę");
      svg += S.t(180, 32, lg(b, N) + " = " + e, "lg b");
      const rows = [
        ["podstawa " + b, "podstawa " + b],
        ["wynik " + e, "wykładnik " + e],
        ["liczba " + N, "wynik " + N],
      ];
      rows.forEach((r, i) => {
        const y = 56 + i * 46;
        svg += S.tile(14, y, 136, 34, r[0], "box", "s b");
        svg += S.tile(210, y, 136, 34, r[1], "box-hl", "s b");
        svg += S.a(152, y + 17, 206, y + 17, "arr");
      });
      svg += S.t(180, 218, pw(b, e) + " = " + N, "lg b a");
      svg += S.close();
      return {
        fig: svg,
        cap: "Każdy kawałek logarytmu ma swoje miejsce w potędze.",
        steps: [
          "Definicja z karty: log" + sub("a") + " b = c znaczy dokładnie to samo co a" + sup("c") + " = b.",
          "Podstawa logarytmu (" + b + ") zostaje podstawą potęgi. Wynik logarytmu (" + e + ") idzie do wykładnika. Liczba spod logarytmu (" + N + ") jest wynikiem potęgi.",
          "Więc " + lg(b, N) + " = " + e + " to to samo co " + pw(b, e) + " = " + N + ".",
          "Sprawdzenie: " + Array(e).fill(b).join(" · ") + " = " + N + " ✓.",
        ],
        result: lg(b, N) + " = " + e + " ⇔ " + pw(b, e) + " = " + N,
      };
    },
    gen() {
      return H.pick(logPairs());
    },
    ask(p) {
      const b = p.b;
      const e = p.e;
      const N = b ** e;
      const wrong = [];
      if (e ** b !== N) wrong.push({ html: pw(e, b) + " = " + N, why: "Zamieniona podstawa z wykładnikiem. Podstawą potęgi jest podstawa logarytmu, " + b + "." });
      wrong.push({ html: pw(N, e) + " = " + b, why: "Liczba spod logarytmu to wynik potęgi, a nie jej podstawa." });
      wrong.push({ html: b + " · " + e + " = " + N, why: "Logarytm to nie mnożenie. To pytanie o wykładnik." });
      wrong.push({ html: pw(b, N) + " = " + e, why: "Liczba " + N + " jest wynikiem, a nie wykładnikiem." });
      return { prompt: "Które zdanie mówi to samo co " + lg(b, N) + " = " + e + "?", correct: pw(b, e) + " = " + N, wrong };
    },
  };

  /* ---------- suma logarytmów ---------- */
  function powOf(b, x) {
    let e = 0;
    let v = 1;
    while (v < x) {
      v *= b;
      e += 1;
    }
    return v === x ? e : null;
  }
  T["log-sum"] = {
    explain(p) {
      const b = p.b;
      const x = p.x;
      const y = p.y;
      const P = x * y;
      const i = powOf(b, x);
      const j = powOf(b, y);
      const E = powOf(b, P);
      const both = i != null && j != null;
      let svg = S.open(360, both ? 150 : 96, "Suma logarytmów to logarytm iloczynu");
      svg += S.tile(6, 26, 102, 40, lg(b, x), "box", "s b");
      svg += S.t(120, 52, "+", "b");
      svg += S.tile(132, 26, 102, 40, lg(b, y), "box", "s b");
      svg += S.t(246, 52, "=", "b");
      svg += S.tile(258, 26, 98, 40, lg(b, P), "box-hl", "s b");
      svg += S.t(307, 84, "bo " + x + " · " + y + " = " + P, "xs m");
      if (both) {
        svg += S.t(57, 92, "= " + i, "s b a");
        svg += S.t(183, 92, "= " + j, "s b a");
        svg += S.t(180, 136, i + " + " + j + " = " + E + "   i   " + pw(b, E) + " = " + P + " ✓", "s b a");
      }
      svg += S.close();
      const steps = [
        "Oba logarytmy mają tę samą podstawę " + b + ". Tylko wtedy możesz je połączyć w jeden.",
        "Wzór z karty: log" + sub("a") + " x + log" + sub("a") + " y = log" + sub("a") + "(x · y). Dodawanie logarytmów zamienia się w mnożenie liczb pod logarytmem.",
        "Tu: " + lg(b, x) + " + " + lg(b, y) + " = log" + sub(b) + "(" + x + " · " + y + ") = " + lg(b, P) + ".",
      ];
      if (E != null) steps.push("Da się policzyć do końca: " + pw(b, E) + " = " + P + ", więc " + lg(b, P) + " = " + E + ".");
      if (both) steps.push("Zgadza się z liczeniem osobno: " + lg(b, x) + " = " + i + ", " + lg(b, y) + " = " + j + ", a " + i + " + " + j + " = " + E + " ✓.");
      steps.push("Częsty błąd: log" + sub(b) + "(" + x + " + " + y + ") = " + lg(b, x + y) + ". Liczby pod logarytmem mnożysz, nie dodajesz.");
      return {
        fig: svg,
        cap: "Plus między logarytmami zamienia się w razy pod jednym logarytmem.",
        steps,
        result: lg(b, x) + " + " + lg(b, y) + " = " + lg(b, P) + (E != null ? " = " + E : ""),
      };
    },
    gen() {
      const b = H.pick([2, 3, 5]);
      if (Math.random() < 0.6) {
        const lim = b === 2 ? 6 : b === 3 ? 4 : 3;
        let i;
        let j;
        do {
          i = H.ri(1, 3);
          j = H.ri(1, 3);
        } while (i + j > lim);
        return { b, x: b ** i, y: b ** j };
      }
      let x;
      let y;
      do {
        x = H.ri(2, 9);
        y = H.ri(2, 9);
      } while (x + y === x * y);
      return { b, x, y };
    },
    ask(p) {
      const b = p.b;
      const P = p.x * p.y;
      const E = powOf(b, P);
      const tail = E != null ? ", czyli " + E : "";
      return {
        prompt: lg(b, p.x) + " + " + lg(b, p.y) + " = ?",
        correct: lg(b, P) + tail,
        wrong: [
          { html: lg(b, p.x + p.y), why: "Liczby pod logarytmem mnożysz, nie dodajesz." },
          { html: lg(b * b, P), why: "Podstawa się nie zmienia, zostaje " + b + "." },
          { html: "2 · " + lg(b, p.x + p.y), why: "Wzór zamienia sumę logarytmów w logarytm iloczynu. Nie ma w nim dwójki." },
          { html: lg(b, P) + (E != null ? ", czyli " + (E + 1) : ", czyli " + P), why: E != null ? "Sprawdź: " + pw(b, E + 1) + " to nie " + P + "." : "Logarytm to wykładnik, a nie sama liczba spod logarytmu." },
        ],
      };
    },
  };

  /* ---------- liczba przed logarytmem i suma ---------- */
  T["log-ksum"] = {
    explain(p) {
      const b = p.b;
      const k = p.k;
      const x = p.x;
      const y = p.y;
      const X = x ** k;
      const P = X * y;
      let svg = S.open(360, 156, "Najpierw potęga, potem iloczyn");
      svg += S.tile(4, 22, 106, 38, k + " · " + lg(b, x), "box", "s b");
      svg += S.a(112, 41, 128, 41, "arr");
      svg += S.tile(130, 22, 106, 38, lg(b, x + "<sup>" + k + "</sup>"), "box", "s b");
      svg += S.a(238, 41, 252, 41, "arr");
      svg += S.tile(254, 22, 102, 38, lg(b, X), "box-hl", "s b");
      svg += S.tile(4, 96, 106, 38, lg(b, X), "box-hl", "s b");
      svg += S.t(120, 120, "+", "b");
      svg += S.tile(130, 96, 106, 38, lg(b, y), "box", "s b");
      svg += S.a(238, 115, 252, 115, "arr");
      svg += S.tile(254, 96, 102, 38, lg(b, P), "box-hl", "s b");
      svg += S.t(180, 84, "1. liczba " + k + " idzie do wykładnika", "xs m");
      svg += S.t(180, 150, "2. dodawanie logarytmów to mnożenie liczb: " + X + " · " + y + " = " + P, "xs m");
      svg += S.close();
      return {
        fig: svg,
        cap: "Dwa kroki z karty wzorów, zawsze w tej kolejności.",
        steps: [
          "Najpierw liczba przed logarytmem. Wzór z karty: r · log" + sub("a") + " x = log" + sub("a") + " x" + sup("r") + ". Liczba " + k + " wchodzi do wykładnika.",
          k + " · " + lg(b, x) + " = " + lg(b, pw(x, k)) + " = " + lg(b, X) + ".",
          "Teraz suma: " + lg(b, X) + " + " + lg(b, y) + " = log" + sub(b) + "(" + X + " · " + y + ") = " + lg(b, P) + ".",
          "Kolejność ma znaczenie: najpierw potęga (liczba przed logarytmem), potem mnożenie liczb pod logarytmami.",
          "Częste błędy: " + lg(b, k * x * y) + " (pomnożone przez " + k + " zamiast podniesione do potęgi) i " + lg(b, X + y) + " (dodane zamiast pomnożone).",
        ],
        result: k + " · " + lg(b, x) + " + " + lg(b, y) + " = " + lg(b, P),
      };
    },
    gen() {
      let b;
      let k;
      let x;
      let y;
      do {
        b = H.pick([2, 3, 5, 7]);
        k = H.pick([2, 3]);
        x = H.pick([2, 3]);
        y = H.ri(2, 7);
      } while (x ** k * y > 200 || y === x);
      return { b, k, x, y };
    },
    ask(p) {
      const b = p.b;
      const X = p.x ** p.k;
      return {
        prompt: p.k + " · " + lg(b, p.x) + " + " + lg(b, p.y) + " = ?",
        correct: lg(b, X * p.y),
        wrong: [
          { html: lg(b, p.k * p.x * p.y), why: "Liczba przed logarytmem idzie do wykładnika: " + pw(p.x, p.k) + ", a nie " + p.k + " · " + p.x + "." },
          { html: lg(b, X + p.y), why: "Logarytmy dodane do siebie dają logarytm iloczynu. Liczby mnożysz, nie dodajesz." },
          { html: p.k + " · " + lg(b, p.x * p.y), why: "Liczba " + p.k + " dotyczy tylko " + lg(b, p.x) + ", nie całego iloczynu." },
          { html: lg(b, (p.x * p.y) ** p.k), why: "Do potęgi " + p.k + " podnosisz tylko " + p.x + ", bo tylko przy nim stoi " + p.k + "." },
        ],
      };
    },
  };
})();
