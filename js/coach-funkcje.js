/* Wyjaśnienia i podobne przykłady: funkcje, wykresy, odbicia, okręgi */
(function () {
  "use strict";
  const C = window.COACH;
  const T = C.types;
  const H = C.h;
  const S = C.svg;
  const n = H.num;
  const M = H.MINUS;
  const sup = H.sup;
  const pw = H.pw;
  const lin = H.lin;
  const nz = (a, b) => {
    let v = 0;
    while (v === 0) v = H.ri(a, b);
    return v;
  };
  const sub = (s) => "<sub>" + s + "</sub>";

  /* układ dobrany do prostej y = ax + b na odcinku x */
  function linePlane(a, b, xlo, xhi, extraY) {
    const ys = [a * xlo + b, a * xhi + b, 0].concat(extraY || []);
    const ymin = Math.min.apply(null, ys) - 1;
    const ymax = Math.max.apply(null, ys) + 1;
    const big = ymax - ymin > 14;
    return S.plane({ xmin: xlo, xmax: xhi, ymin, ymax, W: 340, H: 280, equal: !big });
  }
  function drawLine(P, a, b, xlo, xhi) {
    return S.l(P.X(xlo), P.Y(a * xlo + b), P.X(xhi), P.Y(a * xhi + b), "ln");
  }

  /* ---------- wartość funkcji liniowej ---------- */
  T["lin-eval"] = {
    explain(p) {
      const a = p.a;
      const b = p.b;
      const x0 = p.x;
      const f = p.f || "f";
      const y0 = a * x0 + b;
      const xlo = Math.min(-1, x0) - 1;
      const xhi = Math.max(1, x0) + 1;
      const P = linePlane(a, b, xlo, xhi, [y0]);
      let svg = S.open(340, 280, "Wykres " + f + "(x) = " + lin(a, b) + " i punkt dla x = " + x0);
      svg += P.svg + drawLine(P, a, b, xlo, xhi);
      svg += S.l(P.X(x0), P.Y(0), P.X(x0), P.Y(y0), "dash");
      svg += S.l(P.X(0), P.Y(y0), P.X(x0), P.Y(y0), "dash");
      svg += S.c(P.X(x0), P.Y(y0), 6.5, "pt2");
      svg += S.tag(P.X(x0), P.Y(y0) < 40 ? P.Y(y0) + 28 : P.Y(y0) - 12, "(" + n(x0) + ", " + n(y0) + ")", "s b r", 340);
      svg += S.close();
      const steps = [
        f + "(" + n(x0) + ") to wartość funkcji dla x = " + n(x0) + ". W miejsce x we wzorze wstawiasz " + n(x0) + ".",
        f + "(" + n(x0) + ") = " + n(a) + " · " + H.par(x0) + (b ? H.sg(b) : "") + ".",
      ];
      if (b) steps.push("Najpierw mnożenie: " + n(a) + " · " + H.par(x0) + " = " + n(a * x0) + ". Potem " + (b > 0 ? "dodajesz " + b : "odejmujesz " + -b) + ": " + n(a * x0) + H.sg(b) + " = " + n(y0) + ".");
      else steps.push(n(a) + " · " + H.par(x0) + " = " + n(y0) + ".");
      steps.push("Na wykresie: od x = " + n(x0) + " idziesz pionowo do prostej i odczytujesz wysokość, y = " + n(y0) + " (kreskowane linie).");
      if (b) steps.push("Częste błędy: zgubiony znak przy " + n(b) + " albo dodanie " + n(a) + " i " + n(x0) + " zamiast mnożenia.");
      return { fig: svg, cap: "Punkt na prostej nad x = " + n(x0) + ".", steps, result: f + "(" + n(x0) + ") = " + n(y0) };
    },
    gen() {
      return { a: nz(-4, 4), b: H.ri(-6, 6), x: nz(-3, 4), f: H.pick(["f", "g", "h"]) };
    },
    ask(p) {
      const a = p.a;
      const b = p.b;
      const x0 = p.x;
      const f = p.f || "f";
      return {
        prompt: f + "(x) = " + lin(a, b) + ". " + f + "(" + n(x0) + ") = ?",
        correct: n(a * x0 + b),
        wrong: [
          { html: n(a * x0 - b), why: "Przy " + n(b) + " zostaje jego znak. Liczysz " + n(a) + " · " + H.par(x0) + H.sg(b) + "." },
          { html: n(a + x0 + b), why: "Liczbę przy x mnożysz przez " + n(x0) + ", a nie dodajesz." },
          { html: n(a * x0), why: "Zapomniany wyraz wolny " + n(b) + "." },
          { html: n(a * (x0 + b)), why: "Najpierw mnożenie " + n(a) + " · " + H.par(x0) + ", dopiero potem dodawanie." },
          { html: n(a * x0 + b + 1), why: "Policz jeszcze raz: najpierw mnożenie, potem dodawanie." },
        ],
      };
    },
  };

  /* ---------- czy punkt leży na wykresie ---------- */
  T["lin-pt"] = {
    explain(p) {
      const a = p.a;
      const b = p.b;
      const x = p.x;
      const y = p.y;
      const f = p.f || "f";
      const v = a * x + b;
      const on = v === y;
      const xlo = Math.min(-1, x) - 1;
      const xhi = Math.max(1, x) + 1;
      const P = linePlane(a, b, xlo, xhi, [y, v]);
      let svg = S.open(340, 280, "Prosta i punkt (" + x + ", " + y + ")");
      svg += P.svg + drawLine(P, a, b, xlo, xhi);
      if (!on) {
        svg += S.l(P.X(x), P.Y(y), P.X(x), P.Y(v), "dash");
        svg += S.c(P.X(x), P.Y(v), 6, "pt");
        svg += S.tag(P.X(x), P.Y(v) + (v > y ? -12 : 26), "(" + n(x) + ", " + n(v) + ") na prostej", "xs b a", 340);
      }
      svg += S.c(P.X(x), P.Y(y), 6.5, on ? "pt" : "pt2");
      svg += S.tag(P.X(x), (on ? P.Y(y) < 40 : y < v) ? P.Y(y) + 28 : P.Y(y) - 12, "(" + n(x) + ", " + n(y) + ")", "s b " + (on ? "a" : "r"), 340);
      svg += S.close();
      return {
        fig: svg,
        cap: on ? "Punkt leży dokładnie na prostej." : "Punkt jest obok prostej: nad x = " + n(x) + " prosta ma wysokość " + n(v) + ".",
        steps: [
          "Punkt (" + n(x) + ", " + n(y) + ") leży na wykresie, gdy po wstawieniu x = " + n(x) + " do wzoru wychodzi dokładnie y = " + n(y) + ".",
          f + "(" + n(x) + ") = " + n(a) + " · " + H.par(x) + (b ? H.sg(b) : "") + " = " + (b ? n(a * x) + H.sg(b) + " = " : "") + n(v) + ".",
          on
            ? "Wyszło " + n(v) + ", czyli tyle samo, co druga współrzędna punktu. Punkt leży na wykresie."
            : "Wyszło " + n(v) + ", a punkt ma y = " + n(y) + ". To różne liczby, więc punkt nie leży na wykresie. Na prostej nad x = " + n(x) + " jest punkt (" + n(x) + ", " + n(v) + ").",
          "Pierwsza współrzędna to zawsze x (wstawiasz ją do wzoru), druga to y (porównujesz ją z wynikiem).",
        ],
        result: on ? "tak, " + f + "(" + n(x) + ") = " + n(y) : "nie, " + f + "(" + n(x) + ") = " + n(v) + ", a nie " + n(y),
      };
    },
    gen() {
      const a = nz(-3, 3);
      const b = H.ri(-6, 6);
      const x = nz(-3, 5);
      const v = a * x + b;
      const y = Math.random() < 0.5 ? v : v + H.pick([-3, -2, -1, 1, 2, 3]);
      return { a, b, x, y, f: H.pick(["f", "g"]) };
    },
    ask(p) {
      const f = p.f || "f";
      const v = p.a * p.x + p.b;
      const on = v === p.y;
      const head = f + "(" + n(p.x) + ") = ";
      const wrong = on
        ? [
            { html: "Nie. " + head + n(p.a * p.x - p.b), why: "Zgubiony znak przy wyrazie wolnym. Policz jeszcze raz." },
            { html: "Tak. " + head + n(p.a + p.x + p.b), why: "Liczbę przy x mnożysz przez x, a nie dodajesz." },
            { html: "Nie. Do wzoru wstawia się " + n(p.y) + ", nie " + n(p.x), why: "Do wzoru wstawiasz pierwszą współrzędną (x), a drugą porównujesz z wynikiem." },
          ]
        : [
            { html: "Tak. " + head + n(p.y) + ", punkt leży", why: "Policz jeszcze raz: " + head + n(v) + "." },
            { html: "Tak. " + head + n(v) + ", punkt leży", why: "Wynik " + n(v) + " nie równa się y punktu (" + n(p.y) + "), więc punkt nie leży na wykresie." },
            { html: "Nie. " + head + n(p.a * p.x - p.b) + ", a punkt ma y = " + n(p.y), why: "Zgubiony znak przy wyrazie wolnym." },
          ];
      return {
        prompt: "Czy punkt (" + n(p.x) + ", " + n(p.y) + ") leży na wykresie " + f + "(x) = " + lin(p.a, p.b) + "? Policz " + f + "(" + n(p.x) + ").",
        correct: on ? "Tak. " + head + n(v) + ", punkt leży" : "Nie. " + head + n(v) + ", a punkt ma y = " + n(p.y),
        wrong,
      };
    },
  };

  /* ---------- miejsce zerowe funkcji liniowej ---------- */
  T["lin-zero"] = {
    explain(p) {
      const a = p.a;
      const b = p.b;
      const f = p.f || "f";
      const z = H.fr(-b, a);
      const zv = H.frv(z);
      const xlo = Math.floor(Math.min(0, zv)) - 1;
      const xhi = Math.ceil(Math.max(0, zv)) + 1;
      const P = linePlane(a, b, xlo, xhi);
      let svg = S.open(340, 280, "Prosta przecina oś x w miejscu zerowym");
      svg += P.svg + drawLine(P, a, b, xlo, xhi);
      svg += S.c(P.X(0), P.Y(b), 5, "pt3");
      svg += S.tag(P.X(0) + 64, P.Y(b) + 5, "(0, " + n(b) + ") to nie to", "xs m", 340);
      svg += S.c(P.X(zv), P.Y(0), 7, "pt2");
      svg += S.tag(P.X(zv), P.Y(0) + 38 < 266 ? P.Y(0) + 38 : P.Y(0) - 14, "x = " + H.frs(z), "b r", 340);
      svg += S.close();
      const steps = [
        "Miejsce zerowe to x, dla którego " + f + "(x) = 0. Na wykresie to punkt, w którym prosta przecina oś x (czerwona kropka).",
        "Przyrównujesz wzór do zera: " + lin(a, b) + " = 0.",
        "Przenosisz " + n(b) + " na drugą stronę ze zmianą znaku: " + lin(a, 0) + " = " + n(-b) + ".",
      ];
      if (a !== 1) steps.push("Dzielisz obie strony przez " + n(a) + ": x = " + n(-b) + " : " + H.par(a) + " = " + H.frs(z) + ".");
      steps.push("Sprawdzenie: " + f + "(" + H.frs(z) + ") = " + n(a) + " · " + (zv < 0 ? "(" + H.frs(z) + ")" : H.frs(z)) + H.sg(b) + " = 0 ✓.");
      steps.push("Nie myl z punktem (0, " + n(b) + "). To przecięcie z osią y, a nie miejsce zerowe.");
      return { fig: svg, cap: "Miejsce zerowe leży na osi x.", steps, result: "x = " + H.frs(z) };
    },
    gen() {
      const a = nz(-4, 4);
      const x0 = nz(-5, 6);
      return { a, b: -a * x0, f: H.pick(["f", "g"]) };
    },
    ask(p) {
      const f = p.f || "f";
      const z = H.fr(-p.b, p.a);
      const wrong = [
        { html: "x = " + H.frs(H.fr(p.b, p.a)), why: "Przy przenoszeniu " + n(p.b) + " zmieniasz znak, dopiero potem dzielisz." },
        { html: "x = " + n(p.b), why: "To miejsce, gdzie prosta przecina oś y, a nie oś x." },
        { html: "x = 0", why: "Zero to wartość funkcji w miejscu zerowym, a nie samo x." },
      ];
      if (p.a !== 1 && p.a !== -1) wrong.push({ html: "x = " + n(-p.b), why: "Zapomniane dzielenie przez " + n(p.a) + "." });
      wrong.push({ html: "x = " + H.frs(H.fr(-p.b + 1, p.a)), why: "Policz jeszcze raz: " + lin(p.a, p.b) + " = 0." });
      return { prompt: f + "(x) = " + lin(p.a, p.b) + ". Miejsce zerowe?", correct: "x = " + H.frs(z), wrong };
    },
  };

  /* ---------- czytanie wykresu ---------- */
  const TPL = [
    [2, 0, -1, -1, 0, 2],
    [-1, 0, 2, 2],
    [1, 0, -2, 0, 3],
    [3, 1, 0, -1, -2],
    [-2, -1, 0, 1, 3],
    [2, 0, -2, -1, 0, 1],
    [0, -1, -2, 0, 2],
    [3, 0, -3, 0],
    [-3, -1, 0, 2, 1],
  ];
  function negInfo(xs, ys) {
    const idx = [];
    ys.forEach((y, i) => {
      if (y < 0) idx.push(i);
    });
    const i0 = idx[0];
    const i1 = idx[idx.length - 1];
    const L = i0 === 0 ? { x: xs[0], inc: true, y: ys[0] } : { x: xs[i0 - 1], inc: false, y: ys[i0 - 1] };
    const R = i1 === xs.length - 1 ? { x: xs[i1], inc: true, y: ys[i1] } : { x: xs[i1 + 1], inc: false, y: ys[i1 + 1] };
    return { L, R };
  }
  function ival(L, R) {
    return (L.inc ? "[" : "(") + n(L.x) + ", " + n(R.x) + (R.inc ? "]" : ")");
  }
  function graphFig(p, mode) {
    const xs = p.xs;
    const ys = p.ys;
    const P = S.plane({ xmin: xs[0] - 1, xmax: xs[xs.length - 1] + 1, ymin: Math.min.apply(null, ys.concat(0)) - 1, ymax: Math.max.apply(null, ys.concat(0)) + 1, W: 340, H: 270 });
    let svg = S.open(340, 270, "Wykres funkcji");
    svg += P.svg;
    const lo = p.lo != null ? p.lo : xs[0];
    const hi = p.hi != null ? p.hi : xs[xs.length - 1];
    if (p.ask === "max" && (p.lo != null || mode === "explain")) {
      svg += S.rect(P.X(lo), P.Y(Math.max.apply(null, ys) + 1), P.X(hi) - P.X(lo), P.Y(Math.min.apply(null, ys.concat(0)) - 1) - P.Y(Math.max.apply(null, ys) + 1), "band", 0);
    }
    svg += S.poly(xs.map((x, i) => [P.X(x), P.Y(ys[i])]), "ln");
    xs.forEach((x, i) => (svg += S.c(P.X(x), P.Y(ys[i]), 4, "pt")));
    if (mode === "explain" && p.ask === "max") {
      let best = -Infinity;
      xs.forEach((x, i) => {
        if (x >= lo && x <= hi) best = Math.max(best, ys[i]);
      });
      xs.forEach((x, i) => {
        if (x >= lo && x <= hi && ys[i] === best) svg += S.c(P.X(x), P.Y(ys[i]), 7, "pt2");
      });
      svg += S.l(P.X(0), P.Y(best), P.X(hi), P.Y(best), "dash");
      svg += S.tag(P.X(xs[0] - 1) + 30, P.Y(best) - 8, "y = " + n(best), "s b r", 340);
    }
    if (mode === "explain" && p.ask === "neg") {
      const g = negInfo(xs, ys);
      svg += S.l(P.X(g.L.x), P.Y(0), P.X(g.R.x), P.Y(0), "neg");
      [g.L, g.R].forEach((e) => (svg += S.c(P.X(e.x), P.Y(0), 6, e.inc ? "pt2" : "open")));
      svg += S.tag((P.X(g.L.x) + P.X(g.R.x)) / 2, P.Y(0) - 12, "y &lt; 0", "s b r", 340);
    }
    svg += S.close();
    return svg;
  }
  T["graph"] = {
    explain(p) {
      const xs = p.xs;
      const ys = p.ys;
      if (p.ask === "max") {
        const lo = p.lo != null ? p.lo : xs[0];
        const hi = p.hi != null ? p.hi : xs[xs.length - 1];
        const pts = [];
        let best = -Infinity;
        xs.forEach((x, i) => {
          if (x >= lo && x <= hi) {
            pts.push("(" + n(x) + ", " + n(ys[i]) + ")");
            best = Math.max(best, ys[i]);
          }
        });
        const at = xs.filter((x, i) => x >= lo && x <= hi && ys[i] === best).map((x) => "x = " + n(x));
        return {
          fig: graphFig(p, "explain"),
          cap: "Zaznaczony pas to zakres x, na który patrzysz. Najwyższy punkt jest czerwony.",
          steps: [
            "Największa wartość funkcji to największe y, czyli wysokość najwyższego punktu wykresu. Nie chodzi o punkt najbardziej w prawo.",
            p.lo != null ? "Patrzysz tylko na x od " + n(lo) + " do " + n(hi) + " (zaznaczony pas). Resztę wykresu pomijasz." : "Patrzysz na cały wykres, od x = " + n(lo) + " do x = " + n(hi) + ".",
            "Odczytujesz wysokości punktów załamania w tym zakresie: " + pts.join(", ") + ". Między nimi wykres to odcinki, więc wyżej niż te punkty nie wychodzi.",
            "Najwyżej wykres jest na wysokości y = " + n(best) + " (" + at.join(", ") + ").",
          ],
          result: "największa wartość to " + n(best),
          tip: "Wartość funkcji to y, czyli wysokość. Argument to x, czyli położenie w poziomie.",
        };
      }
      const g = negInfo(xs, ys);
      const endTxt = (e, side) =>
        e.inc
          ? "W x = " + n(e.x) + " (" + side + " koniec) wartość to " + n(e.y) + ". To liczba ujemna, więc ten koniec należy do zbioru: nawias kwadratowy " + (side === "lewy" ? "„[”" : "„]”") + "."
          : "W x = " + n(e.x) + " (" + side + " koniec) wartość to 0. Zero nie jest ujemne, więc ten koniec nie należy do zbioru: nawias okrągły " + (side === "lewy" ? "„(”" : "„)”") + ".";
      return {
        fig: graphFig(p, "explain"),
        cap: "Czerwony odcinek na osi to x, dla których wykres jest pod osią. Pełna kropka: koniec należy, pusta: nie należy.",
        steps: [
          "Wartości ujemne to y &lt; 0, czyli te części wykresu, które leżą pod osią x.",
          "Wykres jest pod osią od x = " + n(g.L.x) + " do x = " + n(g.R.x) + " (czerwony odcinek na osi).",
          endTxt(g.L, "lewy"),
          endTxt(g.R, "prawy"),
          "Odpowiedź: " + ival(g.L, g.R) + ".",
        ],
        result: ival(g.L, g.R),
        tip: "Nawias kwadratowy: koniec należy do zbioru. Okrągły: nie należy. W miejscu zerowym wartość to 0, a 0 nie jest ani dodatnie, ani ujemne.",
      };
    },
    gen() {
      const ys = H.pick(TPL).slice();
      const xs = [];
      let x = H.ri(-4, -2);
      ys.forEach(() => {
        xs.push(x);
        x += H.pick([1, 1, 2]);
      });
      const ask = H.pick(["max", "neg"]);
      const p = { xs, ys, ask };
      if (ask === "max" && Math.random() < 0.5 && xs.length >= 4) {
        const i = H.ri(0, xs.length - 3);
        const j = H.ri(i + 2, xs.length - 1);
        p.lo = xs[i];
        p.hi = xs[j];
      }
      return p;
    },
    ask(p) {
      const xs = p.xs;
      const ys = p.ys;
      if (p.ask === "max") {
        const lo = p.lo != null ? p.lo : xs[0];
        const hi = p.hi != null ? p.hi : xs[xs.length - 1];
        let best = -Infinity;
        let worst = Infinity;
        let atHi = 0;
        xs.forEach((x, i) => {
          if (x >= lo && x <= hi) {
            best = Math.max(best, ys[i]);
            worst = Math.min(worst, ys[i]);
          }
          if (x === hi) atHi = ys[i];
        });
        const glob = Math.max.apply(null, ys);
        const wrong = [
          { html: n(hi), why: n(hi) + " to największy x w zakresie. Pytają o y, czyli wysokość." },
          { html: n(worst), why: "To najmniejsza wartość, a pytają o największą." },
          { html: n(atHi), why: "To wartość na prawym końcu. Najwyżej wykres jest gdzie indziej." },
        ];
        if (p.lo != null) wrong.push({ html: n(glob), why: "Poza przedziałem [" + n(lo) + ", " + n(hi) + "] nie patrzysz." });
        wrong.push({ html: n(best + 1), why: "Odczytaj wysokość najwyższego punktu jeszcze raz." });
        return {
          prompt: "<p>Wykres funkcji jest na rysunku." + (p.lo != null ? " Patrzysz na przedział [" + n(lo) + ", " + n(hi) + "]." : "") + " Jaka jest największa wartość funkcji" + (p.lo != null ? " w tym przedziale" : "") + "?</p>",
          fig: graphFig(p, "ask"),
          correct: n(best),
          wrong,
        };
      }
      const g = negInfo(xs, ys);
      const combos = [
        [true, true],
        [false, false],
        [true, false],
        [false, true],
      ];
      const wrong = combos
        .filter((c) => !(c[0] === g.L.inc && c[1] === g.R.inc))
        .map((c) => {
          const L = { x: g.L.x, inc: c[0] };
          const R = { x: g.R.x, inc: c[1] };
          const bad = c[0] !== g.L.inc ? g.L : g.R;
          const why = bad.inc ? "W x = " + n(bad.x) + " wartość jest ujemna (" + n(bad.y) + "), więc ten koniec należy do zbioru: nawias kwadratowy." : "W x = " + n(bad.x) + " wartość to 0, a zero nie jest ujemne: nawias okrągły.";
          return { html: ival(L, R), why };
        });
      return { prompt: "<p>Wykres funkcji jest na rysunku. Dla jakich x wartości funkcji są ujemne?</p>", fig: graphFig(p, "ask"), correct: ival(g.L, g.R), wrong };
    },
  };

  /* ---------- parametr m: kiedy prosta maleje ---------- */
  function coefStr(s, pp) {
    const ms = (Math.abs(s) === 1 ? "" : Math.abs(s)) + "m";
    if (s < 0) return n(pp) + " " + M + " " + ms;
    return ms + (pp < 0 ? " " + M + " " + -pp : " + " + pp);
  }
  T["lin-par"] = {
    explain(p) {
      const s = p.s;
      const pp = p.p;
      const c = p.c;
      const cs = coefStr(s, pp);
      const bnd = H.fr(-pp, s);
      const bv = H.frv(bnd);
      const less = s > 0;
      const op = less ? "&lt;" : "&gt;";
      let svg = S.open(360, 200, "Kiedy prosta maleje i rozwiązanie na osi m");
      const panels = [
        ["a &gt; 0 rośnie", [14, 86], [104, 26], "ln3"],
        ["a = 0 stała", [134, 56], [224, 56], "ln3"],
        ["a &lt; 0 maleje", [254, 26], [344, 86], "ln"],
      ];
      panels.forEach((q, i) => {
        const x0 = 8 + i * 120;
        svg += S.rect(x0, 14, 104, 84, i === 2 ? "box-hl" : "box", 8);
        svg += S.l(q[1][0], q[1][1], q[2][0], q[2][1], q[3]);
        svg += S.t(x0 + 52, 116, q[0], i === 2 ? "xs b a" : "xs m");
      });
      const ax = S.axis({ min: Math.floor(bv) - 4, max: Math.ceil(bv) + 4, y: 162, W: 360 });
      svg += ax.svg;
      const end = less ? Math.floor(bv) - 4 : Math.ceil(bv) + 4;
      svg += S.l(ax.X(bv), 162, ax.X(end), 162, "neg");
      svg += S.c(ax.X(bv), 162, 6, "open");
      svg += S.t(ax.X(bv), 146, "m = " + H.frs(bnd), "s b r");
      svg += S.close();
      const mTerm = s === 1 ? "m" : s === -1 ? M + "m" : n(s) + "m";
      const steps = [
        "Funkcja liniowa f(x) = ax + b maleje, gdy współczynnik a przy x jest ujemny (a &lt; 0). Wyraz wolny (tu " + n(c) + ") nie ma znaczenia (górne obrazki).",
        "Tu przy x stoi " + cs + ". Piszesz warunek: " + cs + " &lt; 0.",
        "Przenosisz " + n(pp) + " na drugą stronę ze zmianą znaku: " + mTerm + " &lt; " + n(-pp) + ".",
      ];
      if (s > 0 && s !== 1) steps.push("Dzielisz przez " + s + ": m &lt; " + H.frs(bnd) + ".");
      if (s < 0) steps.push("Dzielisz przez " + n(s) + ", czyli przez liczbę ujemną. Przy dzieleniu nierówności przez liczbę ujemną znak się odwraca: m &gt; " + H.frs(bnd) + ".");
      steps.push("Dla m = " + H.frs(bnd) + " współczynnik jest równy 0 i prosta jest pozioma, a nie malejąca. Dlatego samo " + H.frs(bnd) + " nie wchodzi (pusta kropka na osi).");
      const test = less ? Math.floor(bv) - 1 : Math.ceil(bv) + 1;
      steps.push("Sprawdzenie: dla m = " + n(test) + " przy x stoi " + n(s * test + pp) + ", liczba ujemna ✓.");
      return { fig: svg, cap: "Na osi m czerwona półprosta to wszystkie m, dla których funkcja maleje.", steps, result: "m " + op + " " + H.frs(bnd) };
    },
    gen() {
      return { s: H.pick([1, -1, 2, -2, 3, -3, 4, -4]), p: nz(-8, 8), c: nz(-6, 6) };
    },
    ask(p) {
      const cs = coefStr(p.s, p.p);
      const bnd = H.frs(H.fr(-p.p, p.s));
      const nb = H.frs(H.fr(p.p, p.s));
      const less = p.s > 0;
      const op = less ? "&lt;" : "&gt;";
      const opp = less ? "&gt;" : "&lt;";
      return {
        prompt: "f(x) = (" + cs + ")x" + H.sg(p.c) + ". Dla jakich m funkcja jest malejąca?",
        correct: "m " + op + " " + bnd,
        wrong: [
          { html: "m " + opp + " " + bnd, why: less ? "Funkcja maleje, gdy liczba przy x jest ujemna, czyli " + cs + " &lt; 0." : "Dzielisz przez liczbę ujemną, więc znak nierówności się odwraca." },
          { html: "m " + op + " " + nb, why: "Przy przenoszeniu " + n(p.p) + " na drugą stronę zmieniasz znak." },
          { html: "m = " + bnd, why: "Dla tego m prosta jest pozioma, a nie malejąca." },
          { html: "m " + (less ? "≤" : "≥") + " " + bnd, why: "Samo " + bnd + " nie wchodzi, bo wtedy prosta jest pozioma." },
        ],
      };
    },
  };

  /* ---------- funkcja wykładnicza: po ilu krokach ---------- */
  const U = {
    rok: { co: "rok", one: "roku", many: "latach", gen: "lat" },
    godz: { co: "godzinę", one: "godzinie", many: "godzinach", gen: "godzin" },
  };
  T["exp-solve"] = {
    explain(p) {
      const s = p.s;
      const q = p.q;
      const k = p.n;
      const u = U[p.u] || U.rok;
      const Tt = s * q ** k;
      const R = q ** k;
      const W = 360;
      const cnt = k + 1;
      const bw = Math.min(46, Math.floor(300 / cnt) - 14);
      const gap = (W - 30 - cnt * bw) / (cnt - 1 || 1);
      let svg = S.open(W, 210, "Ilość rośnie " + q + " razy w każdym kroku");
      for (let i = 0; i < cnt; i++) {
        const v = s * q ** i;
        const h = Math.max(6, (v / Tt) * 120);
        const x = 15 + i * (bw + gap);
        svg += S.rect(x, 160 - h, bw, h, i === k ? "bar-hl" : "bar", 4);
        svg += S.t(x + bw / 2, 160 - h - 8, String(v), i === k ? "s b r" : "s b");
        svg += S.t(x + bw / 2, 180, i === 0 ? "start" : "po " + i, "xs m");
        if (i < k) svg += S.t(x + bw + gap / 2, 150, "×" + q, "xs b a");
      }
      svg += S.t(W / 2, 202, k + " " + H.pl(k, "krok", "kroki", "kroków") + " ×" + q + "  →  " + s + " · " + pw(q, k) + " = " + Tt, "s b a");
      svg += S.close();
      const list = [];
      for (let i = 1; i <= k; i++) list.push(pw(q, i) + " = " + q ** i);
      return {
        fig: svg,
        cap: "Każdy słupek to kolejny krok. Liczysz strzałki ×" + q + ", a nie wartości.",
        steps: [
          "Co " + u.co + " ilość mnoży się przez " + q + ". Po 1 " + u.one + " jest " + s + " · " + q + ", po 2 " + u.many + " " + s + " · " + q + "², a po n " + u.many + " " + s + " · " + q + sup("n") + " (słupki na rysunku).",
          "Równanie: " + s + " · " + q + sup("n") + " = " + Tt + ".",
          "Dzielisz obie strony przez " + s + ": " + q + sup("n") + " = " + Tt + " : " + s + " = " + R + ".",
          "Szukasz wykładnika: " + list.join(", ") + ". Więc n = " + k + ". To to samo co log" + sub(q) + " " + R + " = " + k + ".",
          "Sprawdzenie: " + s + " · " + pw(q, k) + " = " + s + " · " + R + " = " + Tt + " ✓.",
          "Nie odpowiadasz " + R + ". To jest " + Tt + " : " + s + ", a pytanie jest o liczbę " + u.gen + ", czyli o wykładnik.",
        ],
        result: "po " + k + " " + (k === 1 ? u.one : u.many),
      };
    },
    gen() {
      let s;
      let q;
      let k;
      do {
        s = H.ri(2, 9);
        q = H.pick([2, 3, 5]);
        k = H.ri(2, 4);
      } while (s * q ** k > 2000);
      return { s, q, n: k, u: H.pick(["rok", "godz"]) };
    },
    ask(p) {
      const u = U[p.u] || U.rok;
      const Tt = p.s * p.q ** p.n;
      const R = p.q ** p.n;
      const po = (v) => "po " + v + " " + (v === 1 ? u.one : u.many);
      return {
        prompt: "Na starcie jest " + p.s + ". Co " + u.co + " ilość jest " + p.q + " razy większa. Po ilu " + u.many + " jest " + Tt + "?",
        correct: po(p.n),
        wrong: [
          { html: po(R), why: R + " to " + Tt + " : " + p.s + ". Pytanie jest o wykładnik, czyli liczbę kroków." },
          { html: po(p.n + 1), why: "O jeden krok za dużo. Start to jeszcze nie pierwszy krok." },
          { html: po(p.n - 1), why: "O jeden krok za mało. Sprawdź: " + p.s + " · " + pw(p.q, p.n - 1) + " = " + p.s * p.q ** (p.n - 1) + "." },
          { html: po(p.q * p.n), why: "Wykładnik to liczba mnożeń przez " + p.q + ", a nie iloczyn." },
        ],
      };
    },
  };

  /* ---------- funkcja wykładnicza: wartość ze wzoru ---------- */
  function expFormula(p) {
    return p.b + "<sup>" + p.c + " " + M + " t/" + p.d + "</sup> + " + p.add;
  }
  T["exp-eval"] = {
    explain(p) {
      const w = p.c - p.t / p.d;
      const P = p.b ** w;
      const V = P + p.add;
      let svg = S.open(360, 250, "Liczenie od środka: wykładnik, potęga, dodawanie");
      const rows = [
        "t = " + p.t,
        "wykładnik: " + p.c + " " + M + " " + p.t + "/" + p.d + " = " + w,
        "potęga: " + p.b + "<sup>" + w + "</sup> = " + P,
        "na końcu: " + P + " + " + p.add + " = " + V,
      ];
      rows.forEach((r, i) => {
        const y = 12 + i * 60;
        svg += S.tile(40, y, 280, 40, r, i === 3 ? "box-hl" : "box", "s b");
        if (i < 3) svg += S.a(180, y + 42, 180, y + 58, "arr");
      });
      svg += S.close();
      return {
        fig: svg,
        cap: "Kolejność liczenia od góry do dołu.",
        steps: [
          "Wstawiasz t = " + p.t + " wszędzie, gdzie we wzorze T(t) = " + expFormula(p) + " stoi t.",
          "Liczysz od środka, najpierw wykładnik: " + p.c + " " + M + " " + p.t + "/" + p.d + " = " + p.c + " " + M + " " + p.t / p.d + " = " + w + ".",
          "Teraz potęga: " + pw(p.b, w) + " = " + P + (w > 1 ? " (" + Array(w).fill(p.b).join(" · ") + ")" : w === 0 ? " (każda liczba różna od zera do potęgi 0 to 1)" : "") + ".",
          "Na końcu dodajesz " + p.add + ": " + P + " + " + p.add + " = " + V + ".",
          "Częste błędy: " + p.b + " · " + w + " zamiast " + pw(p.b, w) + " oraz dodanie " + p.add + " przed potęgowaniem.",
        ],
        result: "T(" + p.t + ") = " + V,
      };
    },
    gen() {
      const b = H.pick([2, 3]);
      const c = b === 3 ? H.ri(3, 5) : H.ri(3, 6);
      const d = H.pick([2, 5, 10]);
      const j = H.ri(0, c - 1);
      return { b, c, d, add: H.pick([5, 10, 20, 22]), t: d * j };
    },
    ask(p) {
      const w = p.c - p.t / p.d;
      const P = p.b ** w;
      const wrong = [
        { html: String(p.b * w + p.add), why: pw(p.b, w) + " to nie " + p.b + " · " + w + ". Potęga to mnożenie " + p.b + " przez siebie." },
        { html: String(P), why: "Zapomniane + " + p.add + " na końcu." },
        { html: String(p.b ** (w + 1) + p.add), why: "Policz wykładnik jeszcze raz: " + p.c + " " + M + " " + p.t + "/" + p.d + " = " + w + "." },
      ];
      if (p.t) wrong.push({ html: String(p.b ** p.c + p.add), why: "Nie wstawiłeś t do wykładnika." });
      wrong.push({ html: String(p.b * p.c + p.add), why: "Potęga to nie mnożenie podstawy przez wykładnik. Najpierw policz wykładnik z t." });
      return { prompt: "T(t) = " + expFormula(p) + ". Ile to T(" + p.t + ")?", correct: String(P + p.add), wrong };
    },
  };

  /* ---------- odbicie punktu względem (0, 0) ---------- */
  function pt(x, y) {
    return "(" + n(x) + ", " + n(y) + ")";
  }
  T["refl-pt"] = {
    explain(p) {
      const x = p.x;
      const y = p.y;
      const R = Math.max(Math.abs(x), Math.abs(y)) + 1;
      const P = S.plane({ xmin: -R, xmax: R, ymin: -R, ymax: R, W: 320, H: 300 });
      let svg = S.open(320, 300, "Odbicie punktu względem początku układu");
      svg += P.svg;
      svg += S.l(P.X(x), P.Y(y), P.X(-x), P.Y(-y), "dash2");
      svg += S.c(P.X(0), P.Y(0), 5, "pt");
      svg += S.c(P.X(x), P.Y(y), 6.5, "pt");
      svg += S.c(P.X(-x), P.Y(-y), 6.5, "pt2");
      svg += S.tag(P.X(x), P.Y(y) + (y >= 0 ? -12 : 26), "P" + pt(x, y), "s b a", 320);
      svg += S.tag(P.X(-x), P.Y(-y) + (-y >= 0 ? -12 : 26), "P'" + pt(-x, -y), "s b r", 320);
      svg += S.close();
      return {
        fig: svg,
        cap: "Punkt (0, 0) jest dokładnie w połowie odcinka PP'.",
        steps: [
          "Symetria względem punktu (0, 0) przenosi punkt na drugą stronę początku układu, w tej samej odległości. Punkt (0, 0) jest środkiem odcinka PP' (rysunek).",
          "Obie współrzędne zmieniają znak: (x, y) → (" + M + "x, " + M + "y). Ten wzór jest na karcie, w dziale „Przekształcenia geometryczne”.",
          "x: " + n(x) + " → " + n(-x) + ". y: " + n(y) + " → " + n(-y) + ".",
          "Sprawdzenie: środek odcinka to ((" + n(x) + " + " + H.par(-x) + ")/2, (" + n(y) + " + " + H.par(-y) + ")/2) = (0, 0) ✓.",
          "Nie myl z odbiciem względem osi. Względem osi x zmienia się tylko y, względem osi y tylko x.",
        ],
        result: pt(x, y) + " → " + pt(-x, -y),
      };
    },
    gen() {
      let x;
      let y;
      do {
        x = nz(-6, 6);
        y = nz(-6, 6);
      } while (Math.abs(x) === Math.abs(y));
      return { x, y };
    },
    ask(p) {
      return {
        prompt: "Odbijasz punkt " + pt(p.x, p.y) + " względem (0, 0). Gdzie trafia?",
        correct: pt(-p.x, -p.y),
        wrong: [
          { html: pt(-p.x, p.y), why: "To odbicie względem osi y. Względem (0, 0) zmieniasz oba znaki." },
          { html: pt(p.x, -p.y), why: "To odbicie względem osi x. Względem (0, 0) zmieniasz oba znaki." },
          { html: pt(-p.y, -p.x), why: "Współrzędnych nie zamieniasz miejscami, tylko zmieniasz ich znaki." },
          { html: pt(p.y, p.x), why: "Współrzędnych nie zamieniasz miejscami." },
        ],
      };
    },
  };

  /* ---------- okrąg: równanie ---------- */
  function sqPart(v, name) {
    return v === 0 ? name + "<sup>2</sup>" : "(" + name + " " + (v > 0 ? M + " " + v : "+ " + -v) + ")<sup>2</sup>";
  }
  function circEq(a, b, r) {
    return sqPart(a, "x") + " + " + sqPart(b, "y") + " = " + r * r;
  }
  function circFig(list, pts) {
    const side = list.length > 1;
    let lo = 0;
    let hi = 0;
    list.forEach((c) => {
      lo = Math.min(lo, c.a - c.r, c.b - c.r);
      hi = Math.max(hi, c.a + c.r, c.b + c.r);
    });
    (pts || []).forEach((q) => {
      lo = Math.min(lo, q.x, q.y);
      hi = Math.max(hi, q.x, q.y);
    });
    lo -= 1;
    hi += 1;
    const P = S.plane({ xmin: lo, xmax: hi, ymin: lo, ymax: hi, W: 320, H: 320, xstep: hi - lo > 16 ? 2 : 1, ystep: hi - lo > 16 ? 2 : 1 });
    let svg = S.open(320, 320, "Okręgi w układzie współrzędnych");
    svg += P.svg;
    list.forEach((c) => {
      svg += '<circle cx="' + S.r(P.X(c.a)) + '" cy="' + S.r(P.Y(c.b)) + '" r="' + S.r(c.r * P.ux) + '" class="' + (c.cls || "ln") + '"/>';
      svg += S.c(P.X(c.a), P.Y(c.b), 5, c.cls === "dash" ? "pt3" : "pt2");
      if (c.label) svg += S.tag(P.X(c.a), P.Y(c.b) + 24, c.label, c.cls === "dash" ? "xs m" : "s b r", 320);
      if (c.rad) {
        if (side) {
          svg += S.l(P.X(c.a), P.Y(c.b), P.X(c.a + c.r), P.Y(c.b), "ln2");
          svg += S.tag(P.X(c.a + c.r / 2), P.Y(c.b) - 10, "r = " + c.r, "s b r", 320);
        } else {
          svg += S.l(P.X(c.a), P.Y(c.b), P.X(c.a), P.Y(c.b + c.r), "ln2");
          svg += S.tag(P.X(c.a) + 32, P.Y(c.b + c.r / 2) + 5, "r = " + c.r, "s b r", 320);
        }
      }
    });
    (pts || []).forEach((q) => {
      svg += S.c(P.X(q.x), P.Y(q.y), 6, q.cls || "pt");
      if (q.label) svg += S.tag(P.X(q.x) + 18, P.Y(q.y) + 4, q.label, "xs b", 320);
    });
    svg += S.close();
    return svg;
  }
  T["circ-read"] = {
    explain(p) {
      const a = p.a;
      const b = p.b;
      const r = p.r;
      const part = (v, name) =>
        v === 0
          ? "Samo " + name + "² to (" + name + " " + M + " 0)², więc ta współrzędna środka to 0."
          : "W nawiasie z " + name + " stoi " + name + " " + (v > 0 ? M + " " + v : "+ " + -v) + " = " + name + " " + M + " " + H.par(v) + ", więc ta współrzędna środka to " + n(v) + ".";
      return {
        fig: circFig([{ a, b, r, label: "S" + pt(a, b), rad: true }]),
        cap: "Środek S i promień odczytane z równania.",
        steps: [
          "Równanie okręgu z karty wzorów: (x " + M + " a)² + (y " + M + " b)² = r². Środek to (a, b), promień to r.",
          part(a, "x") + (a ? " Znak w nawiasie jest odwrotny niż we współrzędnej." : ""),
          part(b, "y"),
          "Po prawej stronie jest r² = " + r * r + ". Promień to liczba dodatnia, której kwadrat daje " + r * r + ": r = √" + r * r + " = " + r + ".",
          "Środek " + pt(a, b) + ", promień " + r + " (rysunek).",
          "Pułapki: znak w nawiasie jest odwrotny niż we współrzędnej środka, a po prawej stoi r², nie r.",
        ],
        result: "środek " + pt(a, b) + ", promień " + r,
      };
    },
    gen() {
      let a;
      let b;
      do {
        a = H.ri(-5, 5);
        b = H.ri(-5, 5);
      } while (a === 0 && b === 0);
      return { a, b, r: H.ri(2, 6) };
    },
    ask(p) {
      const a = p.a;
      const b = p.b;
      const r = p.r;
      const ch = (x, y, rr) => "środek " + pt(x, y) + ", promień " + rr;
      return {
        prompt: circEq(a, b, r) + ". Środek i promień?",
        correct: ch(a, b, r),
        wrong: [
          { html: ch(-a, -b, r), why: "Znak w nawiasie jest odwrotny niż we współrzędnej: (x " + M + " a) oznacza środek w a." },
          { html: ch(a, b, r * r), why: "Po prawej stoi r², więc r = √" + r * r + " = " + r + "." },
          { html: ch(b, a, r), why: "Pierwsza współrzędna środka pochodzi z nawiasu z x, druga z nawiasu z y." },
          { html: ch(a, b, n((r * r) / 2)), why: "Promień to pierwiastek z prawej strony, a nie jej połowa." },
        ],
      };
    },
  };

  /* ---------- okrąg odbity względem (0, 0) ---------- */
  T["circ-refl"] = {
    explain(p) {
      const a = p.a;
      const b = p.b;
      const r = p.r;
      return {
        fig: circFig([
          { a, b, r, cls: "dash", label: "przed" },
          { a: -a, b: -b, r, label: "po", rad: true },
        ]),
        cap: "Przerywany okrąg przed odbiciem, ciągły po odbiciu. Promień się nie zmienia.",
        steps: [
          "Odczytujesz środek i promień: " + circEq(a, b, r) + " to środek " + pt(a, b) + " i promień √" + r * r + " = " + r + ".",
          "Odbicie względem (0, 0) zmienia oba znaki środka: " + pt(a, b) + " → " + pt(-a, -b) + ".",
          "Promień się nie zmienia, bo odbicie nie zmienia odległości. Zostaje " + r + ", więc po prawej dalej stoi " + r * r + ".",
          "Nowe równanie: środek " + pt(-a, -b) + " wstawiasz do (x " + M + " a)² + (y " + M + " b)²: " + circEq(-a, -b, r) + ".",
          "Zwróć uwagę na znaki w nawiasach: dla środka " + pt(-a, -b) + " są odwrotne niż w jego współrzędnych.",
        ],
        result: circEq(-a, -b, r),
      };
    },
    gen() {
      return T["circ-read"].gen();
    },
    ask(p) {
      const a = p.a;
      const b = p.b;
      const r = p.r;
      return {
        prompt: "Okrąg " + circEq(a, b, r) + " odbijasz względem (0, 0). Nowe równanie?",
        correct: circEq(-a, -b, r),
        wrong: [
          { html: sqPart(-a, "x") + " + " + sqPart(-b, "y") + " = " + r, why: "Po prawej zostaje r² = " + r * r + ", a nie sam promień." },
          { html: circEq(a, b, r), why: "Środek zmienia położenie, więc równanie też się zmienia." },
          { html: circEq(-b, -a, r), why: "Współrzędnych środka nie zamieniasz miejscami." },
          { html: circEq(-a, b, r), why: "Zmieniają się oba znaki środka, nie tylko jeden." },
          { html: circEq(a, -b, r), why: "Zmieniają się oba znaki środka, nie tylko jeden." },
        ],
      };
    },
  };

  /* ---------- odbicie punktu i okręgu naraz ---------- */
  T["refl-circ"] = {
    explain(p) {
      return {
        fig: circFig(
          [
            { a: p.cx, b: p.cy, r: p.r, cls: "dash", label: "przed" },
            { a: -p.cx, b: -p.cy, r: p.r, label: "po", rad: true },
          ],
          [
            { x: p.px, y: p.py, cls: "pt3", label: "P" },
            { x: -p.px, y: -p.py, cls: "pt2", label: "P'" },
          ]
        ),
        cap: "Punkt i środek przechodzą na drugą stronę (0, 0). Promień zostaje.",
        steps: [
          "Odbicie względem (0, 0) zmienia znaki obu współrzędnych: (x, y) → (" + M + "x, " + M + "y).",
          "Punkt: " + pt(p.px, p.py) + " → " + pt(-p.px, -p.py) + ".",
          "Środek okręgu to też punkt: " + pt(p.cx, p.cy) + " → " + pt(-p.cx, -p.cy) + ".",
          "Promień to odległość, a odbicie odległości nie zmienia. Zostaje " + p.r + ". Promień nigdy nie jest ujemny.",
          "Współrzędnych nie zamieniasz miejscami. Zmieniasz tylko ich znaki.",
        ],
        result: "punkt " + pt(-p.px, -p.py) + "; środek " + pt(-p.cx, -p.cy) + ", promień " + p.r,
      };
    },
    gen() {
      let cx;
      let cy;
      do {
        cx = H.ri(-3, 3);
        cy = H.ri(-3, 3);
      } while (cx === 0 && cy === 0);
      return { px: nz(-5, 5), py: nz(-5, 5), cx, cy, r: H.ri(1, 4) };
    },
    ask(p) {
      const f = (a, b, c, d, r) => "punkt " + pt(a, b) + "; środek " + pt(c, d) + ", promień " + r;
      return {
        prompt: "Odbij względem (0, 0) punkt " + pt(p.px, p.py) + " oraz okrąg o środku " + pt(p.cx, p.cy) + " i promieniu " + p.r + ".",
        correct: f(-p.px, -p.py, -p.cx, -p.cy, p.r),
        wrong: [
          { html: f(p.px, -p.py, -p.cx, -p.cy, p.r), why: "Punkt zmienia oba znaki, nie tylko jeden." },
          { html: f(-p.px, -p.py, -p.cx, -p.cy, n(-p.r)), why: "Promień to odległość, nie zmienia się i nie jest ujemny." },
          { html: f(-p.py, -p.px, -p.cy, -p.cx, p.r), why: "Współrzędnych nie zamieniasz miejscami." },
          { html: f(-p.px, -p.py, p.cx, p.cy, p.r), why: "Środek okręgu też się odbija." },
        ],
      };
    },
  };
})();
