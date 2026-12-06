/* Wyjaśnienia i podobne przykłady: wzory skróconego mnożenia, równania, układy, ciągi */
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
  const poly = H.poly;
  const lin = H.lin;
  const sub = (s) => "<sub>" + s + "</sub>";
  const nz = (a, b) => {
    let v = 0;
    while (v === 0) v = H.ri(a, b);
    return v;
  };

  /* ---------- tabelka mnożenia dwóch nawiasów ---------- */
  function gridFig(rows, cols, cells, cls, sumLine, label) {
    const W = 360;
    let svg = S.open(W, 236, label);
    const x0 = 40;
    const hw = 64;
    const cw = 128;
    const y0 = 8;
    const hh = 40;
    const ch = 56;
    cols.forEach((c, j) => (svg += S.tile(x0 + hw + j * cw, y0, cw, hh, c, "head", "b")));
    rows.forEach((r, i) => (svg += S.tile(x0, y0 + hh + i * ch, hw, ch, r, "head", "b")));
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        const x = x0 + hw + j * cw;
        const y = y0 + hh + i * ch;
        const k = cls[i][j];
        svg += S.tile(x, y, cw, ch, cells[i][j], k, "b");
        if (k === "box-x") svg += S.l(x + 10, y + ch - 10, x + cw - 10, y + 10, "x");
      }
    }
    svg += S.t(W / 2, 190, "pola dodajesz:", "xs m");
    svg += S.t(W / 2, 220, sumLine, "b a");
    svg += S.close();
    return svg;
  }

  /* ---------- wzory skróconego mnożenia ---------- */
  function smParts(p) {
    if (p.kind === "root") {
      const a = p.a;
      const r = p.r;
      return { A: String(a), B: "√" + r, A2: String(a * a), B2: String(r), AB: a + "√" + r, AB2: 2 * a + "√" + r, res: a * a + r + " + " + 2 * a + "√" + r, left: "(" + a + " + √" + r + ")<sup>2</sup>" };
    }
    const pp = p.p;
    const q = p.q;
    const A = pp === 1 ? "x" : pp + "x";
    const A2 = poly([[pp * pp, 2]]);
    const AB = poly([[pp * q, 1]]);
    const AB2 = poly([[2 * pp * q, 1]]);
    let res;
    let left;
    if (p.kind === "sum") {
      res = poly([[pp * pp, 2], [2 * pp * q, 1], [q * q, 0]]);
      left = "(" + lin(pp, q) + ")<sup>2</sup>";
    } else if (p.kind === "diff") {
      res = poly([[pp * pp, 2], [-2 * pp * q, 1], [q * q, 0]]);
      left = "(" + lin(pp, -q) + ")<sup>2</sup>";
    } else {
      res = poly([[pp * pp, 2], [-q * q, 0]]);
      left = "(" + lin(pp, -q) + ")(" + lin(pp, q) + ")";
    }
    return { A, B: String(q), A2, B2: String(q * q), AB, AB2, res, left };
  }
  T["sm"] = {
    explain(p) {
      const z = smParts(p);
      const k = p.kind === "root" ? "sum" : p.kind;
      let rows;
      let cols;
      let cells;
      let cls;
      let sumLine;
      if (k === "sum") {
        rows = [z.A, "+" + z.B];
        cols = [z.A, "+" + z.B];
        cells = [[z.A2, z.AB], [z.AB, z.B2]];
        cls = [["cell-sq", "cell-mid"], ["cell-mid", "cell-sq"]];
        sumLine = z.A2 + " + " + z.AB + " + " + z.AB + " + " + z.B2 + " = " + z.res;
      } else if (k === "diff") {
        rows = [z.A, M + z.B];
        cols = [z.A, M + z.B];
        cells = [[z.A2, M + z.AB], [M + z.AB, "+" + z.B2]];
        cls = [["cell-sq", "cell-mid"], ["cell-mid", "cell-sq"]];
        sumLine = z.A2 + " " + M + " " + z.AB + " " + M + " " + z.AB + " + " + z.B2 + " = " + z.res;
      } else {
        rows = [z.A, M + z.B];
        cols = [z.A, "+" + z.B];
        cells = [[z.A2, "+" + z.AB], [M + z.AB, M + z.B2]];
        cls = [["cell-sq", "box-x"], ["box-x", "cell-sq"]];
        sumLine = z.A2 + " + " + z.AB + " " + M + " " + z.AB + " " + M + " " + z.B2 + " = " + z.res;
      }
      const fig = gridFig(rows, cols, cells, cls, sumLine, "Tabelka mnożenia nawiasów");
      const isRoot = p.kind === "root";
      const steps = [];
      if (k === "dsq") {
        steps.push(z.left + " to dwa nawiasy, które różnią się tylko znakiem: w pierwszym jest minus, w drugim plus.");
      } else {
        steps.push(z.left + " to nawias razy ten sam nawias: " + z.left.replace("<sup>2</sup>", "") + " · " + z.left.replace("<sup>2</sup>", "") + ".");
      }
      steps.push("Każdy wyraz z pierwszego nawiasu mnożysz przez każdy z drugiego. Wychodzą cztery pola tabelki na rysunku: wiersze to pierwszy nawias, kolumny drugi.");
      const sB = k === "sum" ? "" : M;
      const prods = [z.A + " · " + z.A + " = " + z.A2];
      if (k === "sum") prods.push(z.A + " · " + z.B + " = " + z.AB + " (dwa razy)", z.B + " · " + z.B + " = " + z.B2 + (isRoot ? " (pierwiastek do kwadratu wraca do liczby)" : ""));
      else if (k === "diff") prods.push(z.A + " · (" + M + z.B + ") = " + M + z.AB + " (dwa razy)", "(" + M + z.B + ") · (" + M + z.B + ") = +" + z.B2 + " (minus razy minus daje plus)");
      else prods.push(z.A + " · " + z.B + " = +" + z.AB, "(" + M + z.B + ") · " + z.A + " = " + M + z.AB, "(" + M + z.B + ") · " + z.B + " = " + M + z.B2);
      steps.push(prods.join("; ") + ".");
      if (k === "dsq") steps.push("Środkowe pola, +" + z.AB + " i " + M + z.AB + ", się znoszą (przekreślone). Zostają same kwadraty.");
      else steps.push("Dwa środkowe pola są takie same, razem " + sB + "2 · " + z.AB + " = " + sB + z.AB2 + ". To jest podwójny środek.");
      const formula = k === "sum" ? "(a + b)² = a² + 2ab + b²" : k === "diff" ? "(a " + M + " b)² = a² " + M + " 2ab + b²" : "(a " + M + " b)(a + b) = a² " + M + " b²";
      steps.push("Wynik: " + z.res + ". To wzór z karty " + formula + ", gdzie a = " + z.A + ", b = " + z.B + ".");
      if (k !== "dsq") steps.push("Najczęstszy błąd: zgubiony środek, czyli wynik " + z.A2 + (k === "sum" ? " + " : " + ") + z.B2 + ". Tak nie wolno.");
      if (!isRoot && p.p > 1) steps.push("Uwaga na (" + z.A + ")² = " + z.A2 + ": do kwadratu idzie i liczba " + p.p + ", i x.");
      return { fig, cap: "Każde pole to iloczyn wiersza i kolumny.", steps, result: z.left + " = " + z.res };
    },
    gen() {
      const kind = H.pick(["sum", "diff", "dsq", "root"]);
      if (kind === "root") return { kind, a: H.ri(1, 6), r: H.pick([2, 3, 5, 6, 7]) };
      return { kind, p: H.ri(1, 5), q: H.ri(1, 9) };
    },
    ask(p) {
      const z = smParts(p);
      const wrong = [];
      if (p.kind === "root") {
        const a = p.a;
        const r = p.r;
        wrong.push({ html: a * a + " + " + r, why: "Zgubiony środek 2 · " + a + " · √" + r + "." });
        wrong.push({ html: a * a + " + " + 2 * a + "√" + r, why: "Nie dodałeś (√" + r + ")² = " + r + " do " + a * a + "." });
        wrong.push({ html: a * a + r + " + " + a + "√" + r, why: "Środek to 2ab, a nie ab." });
        wrong.push({ html: String(a * a + r), why: "Środek 2 · " + a + " · √" + r + " nie znika." });
      } else {
        const pp = p.p;
        const q = p.q;
        if (p.kind === "sum") {
          wrong.push({ html: poly([[pp * pp, 2], [q * q, 0]]), why: "Zgubiony środek 2ab." });
          wrong.push({ html: poly([[pp * pp, 2], [pp * q, 1], [q * q, 0]]), why: "Środek jest podwójny: 2 · " + z.A + " · " + q + "." });
          if (pp > 1) wrong.push({ html: poly([[pp, 2], [2 * pp * q, 1], [q * q, 0]]), why: "(" + z.A + ")² = " + z.A2 + ": liczba " + pp + " też idzie do kwadratu." });
          wrong.push({ html: poly([[pp * pp, 2], [2 * pp * q, 1], [q, 0]]), why: "Drugi wyraz też podnosisz do kwadratu: " + q + "² = " + q * q + "." });
          wrong.push({ html: poly([[pp * pp, 2], [-2 * pp * q, 1], [q * q, 0]]), why: "W kwadracie sumy wszystkie wyrazy są z plusem." });
        } else if (p.kind === "diff") {
          wrong.push({ html: poly([[pp * pp, 2], [q * q, 0]]), why: "Zgubiony środek " + M + "2ab." });
          wrong.push({ html: poly([[pp * pp, 2], [2 * pp * q, 1], [q * q, 0]]), why: "W kwadracie różnicy środek jest z minusem." });
          wrong.push({ html: poly([[pp * pp, 2], [-2 * pp * q, 1], [-q * q, 0]]), why: "(" + M + q + ") · (" + M + q + ") = +" + q * q + ". Ostatni wyraz jest z plusem." });
          if (pp > 1) wrong.push({ html: poly([[pp, 2], [-2 * pp * q, 1], [q * q, 0]]), why: "(" + z.A + ")² = " + z.A2 + ": liczba " + pp + " też idzie do kwadratu." });
          wrong.push({ html: poly([[pp * pp, 2], [-pp * q, 1], [q * q, 0]]), why: "Środek jest podwójny: 2 · " + z.A + " · " + q + "." });
        } else {
          wrong.push({ html: poly([[pp * pp, 2], [q * q, 0]]), why: "Między kwadratami jest minus: (" + M + q + ") · " + q + " = " + M + q * q + "." });
          wrong.push({ html: poly([[pp * pp, 2], [-2 * pp * q, 1], [-q * q, 0]]), why: "Środkowe wyrazy +" + z.AB + " i " + M + z.AB + " się znoszą." });
          if (pp > 1) wrong.push({ html: poly([[2 * pp, 2], [-q * q, 0]]), why: "(" + z.A + ")² = " + z.A2 + ", a nie " + 2 * pp + "x²." });
          wrong.push({ html: poly([[pp * pp, 2], [-2 * pp * q, 1], [q * q, 0]]), why: "To kwadrat różnicy. Tu nawiasy mają różne znaki, więc środka nie ma." });
        }
      }
      return { prompt: z.left + " = ?", correct: z.res, wrong };
    },
  };

  /* ---------- prawda czy fałsz: wzory ---------- */
  const TF = [
    { l: "(a + b)²", r: "a² + b²", ok: false, good: "a² + 2ab + b²", L: "(3 + 2)² = 5² = 25", R: "3² + 2² = 9 + 4 = 13", k: "sum" },
    { l: "(a " + M + " b)²", r: "a² " + M + " b²", ok: false, good: "a² " + M + " 2ab + b²", L: "(3 " + M + " 2)² = 1² = 1", R: "3² " + M + " 2² = 9 " + M + " 4 = 5", k: "diff" },
    { l: "(a " + M + " b)(a + b)", r: "a² " + M + " b²", ok: true, L: "(3 " + M + " 2)(3 + 2) = 1 · 5 = 5", R: "3² " + M + " 2² = 9 " + M + " 4 = 5", k: "dsq" },
    { l: "(a + b)²", r: "a² + 2ab + b²", ok: true, L: "(3 + 2)² = 5² = 25", R: "9 + 12 + 4 = 25", k: "sum" },
    { l: "(a " + M + " b)²", r: "a² " + M + " 2ab + b²", ok: true, L: "(3 " + M + " 2)² = 1² = 1", R: "9 " + M + " 12 + 4 = 1", k: "diff" },
    { l: "(a " + M + " b)²", r: "a² " + M + " 2ab " + M + " b²", ok: false, good: "a² " + M + " 2ab + b²", L: "(3 " + M + " 2)² = 1² = 1", R: "9 " + M + " 12 " + M + " 4 = " + M + "7", k: "diff" },
    { l: "(a + b)²", r: "a² + ab + b²", ok: false, good: "a² + 2ab + b²", L: "(3 + 2)² = 5² = 25", R: "9 + 6 + 4 = 19", k: "sum" },
  ];
  T["sm-tf"] = {
    explain(p) {
      const s = TF[p.i];
      const rows = s.k === "sum" ? ["a", "+b"] : ["a", M + "b"];
      const cols = s.k === "dsq" ? ["a", "+b"] : s.k === "sum" ? ["a", "+b"] : ["a", M + "b"];
      const cells = s.k === "sum" ? [["a²", "ab"], ["ab", "b²"]] : s.k === "diff" ? [["a²", M + "ab"], [M + "ab", "+b²"]] : [["a²", "+ab"], [M + "ab", M + "b²"]];
      const cls = s.k === "dsq" ? [["cell-sq", "box-x"], ["box-x", "cell-sq"]] : [["cell-sq", "cell-mid"], ["cell-mid", "cell-sq"]];
      const truth = s.k === "sum" ? "a² + 2ab + b²" : s.k === "diff" ? "a² " + M + " 2ab + b²" : "a² " + M + " b²";
      const fig = gridFig(rows, cols, cells, cls, s.l + " = " + truth, "Tabelka mnożenia nawiasów");
      const steps = [
        "Najprościej sprawdzić na liczbach. Weź a = 3 i b = 2.",
        "Lewa strona: " + s.l + " → " + s.L + ".",
        "Prawa strona: " + s.r + " → " + s.R + ".",
      ];
      if (s.ok) steps.push("Wyszło tyle samo. To wzór skróconego mnożenia z karty i działa dla wszystkich liczb. Tabelka na rysunku pokazuje, skąd bierze się każdy wyraz.");
      else {
        steps.push("Wyniki są różne, więc zdanie jest fałszywe. Wystarczy jeden przykład, który się nie zgadza.");
        steps.push("Poprawnie: " + s.l + " = " + s.good + ". Tabelka na rysunku pokazuje, skąd bierze się środkowy wyraz.");
      }
      return { fig, cap: "Każde pole to iloczyn wiersza i kolumny.", steps, result: s.ok ? "prawda" : "fałsz, bo " + s.l + " = " + s.good };
    },
    gen() {
      return { i: H.ri(0, TF.length - 1) };
    },
    ask(p) {
      const s = TF[p.i];
      const correct = s.ok ? "Prawda. To wzór skróconego mnożenia." : "Fałsz. Poprawnie: " + s.l + " = " + s.good + ".";
      const wrong = s.ok
        ? [
            { html: "Fałsz. Brakuje wyrazu 2ab.", why: "Sprawdź na liczbach a = 3, b = 2: obie strony wychodzą tak samo." },
            { html: "Prawda, ale tylko dla liczb dodatnich.", why: "Wzory skróconego mnożenia działają dla wszystkich liczb." },
          ]
        : [
            { html: "Prawda. To wzór skróconego mnożenia.", why: "Sprawdź na liczbach a = 3, b = 2: lewa strona wychodzi inaczej niż prawa." },
            { html: "Prawda, ale tylko dla liczb dodatnich.", why: "Dla a = 3 i b = 2 (dodatnich) już się nie zgadza." },
          ];
      return { prompt: "Prawda czy fałsz: " + s.l + " = " + s.r + ".", correct, wrong };
    },
  };

  /* ---------- iloczyn równy zero ---------- */
  function fac(f) {
    return f[0] === 1 && f[1] === 0 ? "x" : "(" + lin(f[0], -f[1]) + ")";
  }
  function pzEq(fs) {
    return fs.map(fac).join("") + " = 0";
  }
  function pzList(fs) {
    const rs = fs.map((f) => H.frs(H.fr(f[1], f[0])));
    if (rs.length === 2) return "x = " + rs[0] + " oraz x = " + rs[1];
    return "trzy: " + rs.slice(0, -1).join(", ") + " i " + rs[rs.length - 1];
  }
  T["pz"] = {
    explain(p) {
      const fs = p.fs;
      const roots = fs.map((f) => H.fr(f[1], f[0]));
      const vals = roots.map(H.frv);
      const lo = Math.floor(Math.min.apply(null, vals.concat(0))) - 1;
      const hi = Math.ceil(Math.max.apply(null, vals.concat(0))) + 1;
      let svg = S.open(360, 150, "Rozwiązania na osi liczbowej");
      const ax = S.axis({ min: lo, max: hi, y: 116, W: 360 });
      svg += ax.svg;
      const order = vals.map((v, i) => i).sort((a, b) => vals[a] - vals[b]);
      order.forEach((i, k) => {
        const x = ax.X(vals[i]);
        const y = k % 2 ? 46 : 74;
        svg += S.l(x, y + 6, x, 108, "dash");
        svg += S.t(x, y, fac(fs[i]) + " = 0", "xs b");
        svg += S.c(x, 116, 6.5, "pt2");
        svg += S.t(x, y - 16, "x = " + H.frs(roots[i]), "xs b r");
      });
      svg += S.close();
      const steps = ["Iloczyn jest równy zero tylko wtedy, gdy co najmniej jeden czynnik jest zerem. Dlatego każdy nawias (i samo x) przyrównujesz do zera osobno."];
      fs.forEach((f, i) => {
        const k = f[0];
        const r = f[1];
        if (k === 1 && r === 0) steps.push("Samo x to też czynnik: x = 0. Łatwo go zgubić, bo nie stoi w nawiasie.");
        else if (k === 1) steps.push(lin(1, -r) + " = 0. Przenosisz " + n(-r) + " na drugą stronę ze zmianą znaku: x = " + n(r) + ".");
        else steps.push(lin(k, -r) + " = 0. Przenosisz " + n(-r) + ": " + k + "x = " + n(r) + ". Dzielisz przez " + k + ": x = " + H.frs(roots[i]) + ".");
      });
      steps.push("Czynników jest " + fs.length + ", więc rozwiązań jest " + fs.length + ": " + roots.map(H.frs).join(", ") + " (rysunek).");
      const ci = fs.findIndex((f) => f[1] !== 0);
      if (ci >= 0) steps.push("Sprawdzenie dla x = " + H.frs(roots[ci]) + ": nawias " + fac(fs[ci]) + " daje 0, a zero razy cokolwiek to zero ✓.");
      return { fig: svg, cap: "Każdy czynnik daje jedno rozwiązanie.", steps, result: roots.map((r) => "x = " + H.frs(r)).join(", ") };
    },
    gen() {
      for (;;) {
        const m = H.pick([2, 3, 3]);
        const fs = [];
        if (m === 3 && Math.random() < 0.7) fs.push([1, 0]);
        while (fs.length < m) {
          const k = H.pick([1, 1, 2, 3]);
          let r = nz(-7, 7);
          if (k > 1 && r % k === 0) r += 1;
          if (r === 0) continue;
          fs.push([k, r]);
        }
        const vals = fs.map((f) => f[1] / f[0]);
        const key = (a) => a.map((v) => v.toFixed(4)).sort().join("|");
        if (new Set(vals.map((v) => v.toFixed(4))).size === vals.length && key(vals) !== key(vals.map((v) => -v || 0))) return { fs };
      }
    },
    ask(p) {
      const fs = p.fs;
      const key = (list) => list.map((f) => (f[1] / f[0]).toFixed(4)).sort().join("|");
      const same = (list) => key(list) === key(fs);
      const flip = fs.map((f) => [f[0], -f[1]]);
      const wrong = [];
      if (!same(flip)) wrong.push({ html: pzList(flip), why: "Przy przenoszeniu zmieniasz znak: z " + lin(1, 3) + " = 0 wychodzi x = " + M + "3." });
      const z = fs.findIndex((f) => f[0] === 1 && f[1] === 0);
      if (z >= 0) {
        const rest = fs.filter((f, i) => i !== z).map((f) => H.frs(H.fr(f[1], f[0])));
        wrong.push({ html: "dwa: " + rest.join(" i "), why: "Samo x też jest czynnikiem i daje x = 0." });
      }
      const kf = fs.findIndex((f) => f[0] > 1);
      if (kf >= 0) {
        const bad = fs.map((f, i) => (i === kf ? [1, f[1]] : f));
        wrong.push({ html: pzList(bad), why: "Po przeniesieniu trzeba jeszcze podzielić przez liczbę przy x." });
      }
      fs.forEach((f0, idx) => {
        if (f0[1] === 0) return;
        const one = fs.map((f, i) => (i === idx ? [f[0], -f[1]] : f));
        if (!same(one)) wrong.push({ html: pzList(one), why: "Policz znak przy każdym nawiasie osobno." });
      });
      const last = fs[fs.length - 1];
      wrong.push({ html: "tylko x = " + H.frs(H.fr(last[1], last[0])), why: "Każdy czynnik daje osobne rozwiązanie." });
      return { prompt: pzEq(fs) + ". Rozwiązania?", correct: pzList(fs), wrong };
    },
  };

  /* ---------- równanie kwadratowe ---------- */
  function isqrt(v) {
    const s = Math.round(Math.sqrt(v));
    return s * s === v ? s : null;
  }
  function quadFig(a, b, c, roots, D) {
    const xv = -b / (2 * a);
    let xlo;
    let xhi;
    if (roots.length) {
      const rv = roots.map(H.frv);
      xlo = Math.floor(Math.min.apply(null, rv.concat(xv - 2))) - 1;
      xhi = Math.ceil(Math.max.apply(null, rv.concat(xv + 2))) + 1;
    } else {
      xlo = Math.floor(xv - 3);
      xhi = Math.ceil(xv + 3);
    }
    const f = (x) => a * x * x + b * x + c;
    const ys = [];
    for (let i = 0; i <= 60; i++) ys.push(f(xlo + ((xhi - xlo) * i) / 60));
    const ymin = Math.floor(Math.min.apply(null, ys.concat(0))) - 1;
    const ymax = Math.ceil(Math.max.apply(null, ys.concat(0))) + 1;
    const span = ymax - ymin;
    const P = S.plane({ xmin: xlo, xmax: xhi, ymin, ymax, W: 340, H: 270, equal: false, ystep: span > 40 ? 10 : span > 16 ? 5 : span > 8 ? 2 : 1 });
    let svg = S.open(340, 306, "Parabola y = " + poly([[a, 2], [b, 1], [c, 0]]));
    svg += S.tile(116, 4, 108, 28, "Δ = " + n(D), D < 0 ? "box-x" : "box-hl", "s b");
    svg += '<g transform="translate(0,36)">' + P.svg;
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = xlo + ((xhi - xlo) * i) / 60;
      pts.push([P.X(x), P.Y(f(x))]);
    }
    svg += S.poly(pts, "ln");
    const near = roots.length === 2 && Math.abs(P.X(H.frv(roots[0])) - P.X(H.frv(roots[1]))) < 80;
    roots.forEach((r, i) => {
      svg += S.c(P.X(H.frv(r)), P.Y(0), 7, "pt2");
      svg += S.tag(P.X(H.frv(r)), P.Y(0) - (near && i ? 32 : 12), "x = " + H.frs(r), "s b r", 340);
    });
    if (!roots.length) svg += S.t(170, 262, "parabola nie dotyka osi x", "xs b r");
    svg += "</g>" + S.close();
    return svg;
  }
  T["quad"] = {
    explain(p) {
      const a = p.a;
      const b = p.b;
      const c = p.c;
      const D = b * b - 4 * a * c;
      const s = D >= 0 ? isqrt(D) : null;
      const roots = [];
      if (D > 0 && s != null) roots.push(H.fr(-b - s, 2 * a), H.fr(-b + s, 2 * a));
      if (D === 0) roots.push(H.fr(-b, 2 * a));
      const fac4 = 4 * a * c;
      const steps = [
        "Równanie ma postać ax² + bx + c = 0. Odczytujesz współczynniki razem ze znakami: a = " + n(a) + ", b = " + n(b) + ", c = " + n(c) + ".",
        "Delta z karty: Δ = b² " + M + " 4ac = " + H.par(b) + "² " + M + " 4 · " + H.par(a) + " · " + H.par(c) + " = " + b * b + (fac4 < 0 ? " + " + -fac4 + " (minus razy minus daje plus)" : " " + M + " " + fac4) + " = " + n(D) + ".",
      ];
      if (D > 0) {
        steps.push("Δ &gt; 0, więc są dwa rozwiązania. √Δ = √" + D + " = " + s + ".");
        steps.push("−b = " + n(-b) + (b < 0 ? " (liczba przeciwna do " + n(b) + ")" : "") + ", a 2a = " + 2 * a + ".");
        steps.push("x" + sub(1) + " = (−b " + M + " √Δ) / (2a) = (" + n(-b) + " " + M + " " + s + ") / " + 2 * a + " = " + n(-b - s) + " / " + 2 * a + " = " + H.frs(roots[0]) + ".");
        steps.push("x" + sub(2) + " = (−b + √Δ) / (2a) = (" + n(-b) + " + " + s + ") / " + 2 * a + " = " + n(-b + s) + " / " + 2 * a + " = " + H.frs(roots[1]) + ".");
        steps.push("Na rysunku parabola przecina oś x dokładnie w tych dwóch punktach.");
      } else if (D === 0) {
        steps.push("Δ = 0, więc jest dokładnie jedno rozwiązanie: x = −b / (2a) = " + n(-b) + " / " + 2 * a + " = " + H.frs(roots[0]) + ".");
        steps.push("Na rysunku parabola dotyka osi x w jednym punkcie.");
      } else {
        steps.push("Δ &lt; 0, więc równanie nie ma rozwiązań w liczbach rzeczywistych. Na rysunku parabola w ogóle nie dotyka osi x.");
      }
      const ir = roots.find((r) => r.d === 1);
      if (ir) {
        const r = ir.n;
        steps.push("Sprawdzenie dla x = " + n(r) + ": " + n(a) + " · " + H.par(r) + "² " + (b < 0 ? M + " " + -b : "+ " + b) + " · " + H.par(r) + H.sg(c) + " = " + n(a * r * r) + H.sg(b * r) + H.sg(c) + " = 0 ✓.");
      }
      return {
        fig: quadFig(a, b, c, roots, D),
        cap: "Liczba punktów wspólnych paraboli z osią x to liczba rozwiązań.",
        steps,
        result: D < 0 ? "Δ = " + n(D) + ", brak rozwiązań" : D === 0 ? "Δ = 0, x = " + H.frs(roots[0]) : "Δ = " + D + ", x = " + H.frs(roots[0]) + " albo x = " + H.frs(roots[1]),
        tip: "Dzielisz przez 2a, a nie przez samo 2. I pilnuj podwójnego minusa przy −b, gdy b jest ujemne. Sama poprawna delta w zadaniu otwartym bywa warta punkt.",
      };
    },
    gen() {
      const kind = H.pick(["two", "two", "two", "one", "none"]);
      if (kind === "two") {
        const a = H.pick([1, 1, 2]);
        if (a === 1) {
          let r1;
          let r2;
          do {
            r1 = H.ri(-6, 6);
            r2 = H.ri(-6, 6);
          } while (r1 === r2);
          return { a: 1, b: -(r1 + r2), c: r1 * r2 };
        }
        const r1 = H.ri(-4, 4);
        const h = H.pick([-5, -3, -1, 1, 3, 5]);
        return { a: 2, b: -(h + 2 * r1), c: r1 * h };
      }
      if (kind === "one") {
        const r = H.ri(-5, 5);
        return { a: 1, b: -2 * r, c: r * r };
      }
      const b = H.ri(-4, 4);
      const c = Math.floor((b * b) / 4) + H.ri(1, 6);
      return { a: 1, b, c };
    },
    ask(p) {
      const a = p.a;
      const b = p.b;
      const c = p.c;
      const D = b * b - 4 * a * c;
      const D2 = b * b + 4 * a * c;
      const eq = poly([[a, 2], [b, 1], [c, 0]]) + " = 0";
      const wrong = [];
      let correct;
      if (D > 0) {
        const s = isqrt(D);
        const x1 = H.fr(-b - s, 2 * a);
        const x2 = H.fr(-b + s, 2 * a);
        correct = "Δ = " + D + ", x = " + H.frs(x1) + " oraz x = " + H.frs(x2);
        if (a !== 1) wrong.push({ html: "Δ = " + D + ", x = " + H.frs(H.fr(-b - s, 2)) + " oraz x = " + H.frs(H.fr(-b + s, 2)), why: "Dzielisz przez 2a = " + 2 * a + ", a nie przez 2." });
        wrong.push({ html: "Δ = " + D + ", x = " + H.frs(H.fr(b - s, 2 * a)) + " oraz x = " + H.frs(H.fr(b + s, 2 * a)), why: "We wzorze jest −b, czyli liczba przeciwna do b = " + n(b) + "." });
        wrong.push({ html: "Δ = " + n(D2) + (D2 < 0 ? ", brak rozwiązań" : ", dwa rozwiązania"), why: "Δ = b² " + M + " 4ac. Pilnuj znaku przy 4ac." });
        wrong.push({ html: "Δ = " + D + ", brak rozwiązań", why: "Δ &gt; 0 oznacza dwa rozwiązania." });
      } else if (D === 0) {
        const x = H.fr(-b, 2 * a);
        correct = "Δ = 0, jedno rozwiązanie: x = " + H.frs(x);
        wrong.push({ html: "Δ = 0, brak rozwiązań", why: "Δ = 0 to jedno rozwiązanie, a nie brak." });
        wrong.push({ html: "Δ = 0, jedno rozwiązanie: x = " + H.frs(H.fr(b, 2 * a)), why: "We wzorze jest −b, czyli liczba przeciwna do b." });
        wrong.push({ html: "Δ = " + n(D2) + ", dwa rozwiązania", why: "Δ = b² " + M + " 4ac. Odejmujesz 4ac." });
      } else {
        correct = "Δ = " + n(D) + ", brak rozwiązań";
        wrong.push({ html: "Δ = " + n(D2) + ", dwa rozwiązania", why: "Δ = b² " + M + " 4ac. Odejmujesz 4ac, nie dodajesz." });
        wrong.push({ html: "Δ = 0, jedno rozwiązanie", why: "Policz deltę jeszcze raz: " + H.par(b) + "² " + M + " 4 · " + a + " · " + H.par(c) + "." });
        wrong.push({ html: "Δ = " + n(-D) + ", dwa rozwiązania", why: "Pilnuj znaku: " + b * b + " " + M + " " + 4 * a * c + " = " + n(D) + "." });
      }
      return { prompt: "Rozwiąż " + eq + ".", correct, wrong };
    },
  };

  /* ---------- układ: dodawanie równań ---------- */
  T["sys-add"] = {
    explain(p) {
      const x = p.x;
      const y = p.y;
      const Sm = x + y;
      const D = x - y;
      let svg = S.open(360, 196, "Dodawanie równań stronami");
      const cx = [110, 160, 210, 262];
      svg += S.t(cx[0], 40, "x", "lg b");
      svg += S.t(cx[1], 40, "+ y", "lg b");
      svg += S.t(cx[2], 40, "=", "lg");
      svg += S.t(cx[3], 40, String(Sm), "lg b");
      svg += S.t(60, 82, "+", "lg b a");
      svg += S.t(cx[0], 82, "x", "lg b");
      svg += S.t(cx[1], 82, M + " y", "lg b");
      svg += S.t(cx[2], 82, "=", "lg");
      svg += S.t(cx[3], 82, String(D), "lg b");
      svg += S.l(cx[1] - 24, 46, cx[1] + 24, 22, "x");
      svg += S.l(cx[1] - 24, 88, cx[1] + 24, 64, "x");
      svg += S.l(80, 98, 300, 98, "ax");
      svg += S.t(cx[0], 132, "2x", "lg b a");
      svg += S.t(cx[2], 132, "=", "lg");
      svg += S.t(cx[3], 132, String(Sm + D), "lg b a");
      svg += S.t(180, 178, "x = " + (Sm + D) + " : 2 = " + x + ",   y = " + Sm + " " + M + " " + x + " = " + y, "s b r");
      svg += S.close();
      return {
        fig: svg,
        cap: "+y i −y się znoszą, zostaje samo x.",
        steps: [
          "W pierwszym równaniu jest +y, w drugim −y. Gdy dodasz równania stronami, y zniknie (przekreślone na rysunku).",
          "Dodajesz lewe strony i prawe strony: (x + y) + (x " + M + " y) = " + Sm + " + " + D + ", czyli 2x = " + (Sm + D) + ".",
          "Dzielisz przez 2: x = " + (Sm + D) + " : 2 = " + x + ".",
          "Wstawiasz x do pierwszego równania: " + x + " + y = " + Sm + ", więc y = " + Sm + " " + M + " " + x + " = " + y + ".",
          "Sprawdzenie w drugim równaniu: " + x + " " + M + " " + y + " = " + D + " ✓.",
        ],
        result: "x = " + x + ", y = " + y,
      };
    },
    gen() {
      const y = H.ri(1, 8);
      return { x: y + H.ri(1, 9), y };
    },
    ask(p) {
      const Sm = p.x + p.y;
      const D = p.x - p.y;
      return {
        prompt: "x + y = " + Sm + " oraz x " + M + " y = " + D + ". Rozwiązanie?",
        correct: "x = " + p.x + ", y = " + p.y,
        wrong: [
          { html: "x = " + p.y + ", y = " + p.x, why: "Sprawdź w drugim równaniu: x " + M + " y ma wyjść " + D + ", a wychodzi " + n(p.y - p.x) + "." },
          { html: "x = " + Sm + ", y = " + D, why: "To prawe strony równań, a nie rozwiązanie." },
          { html: "x = " + (Sm + D) + ", y = " + n(Sm - (Sm + D)), why: "Po dodaniu masz 2x = " + (Sm + D) + ". Trzeba jeszcze podzielić przez 2." },
        ],
      };
    },
  };

  /* ---------- układ: z treści ---------- */
  const ITEMS = {
    notes: { one: "notes", few: "notesy", many: "notesów", gen: "notesu", l: "n" },
    dlugopis: { one: "długopis", few: "długopisy", many: "długopisów", gen: "długopisu", l: "d" },
    zeszyt: { one: "zeszyt", few: "zeszyty", many: "zeszytów", gen: "zeszytu", l: "z" },
    pisak: { one: "pisak", few: "pisaki", many: "pisaków", gen: "pisaka", l: "p" },
  };
  const WORDS = ["", "jeden", "dwa", "trzy", "cztery", "pięć"];
  const form = (it, k) => H.pl(k, it.one, it.few, it.many);
  const term = (k, l) => (k === 1 ? l : k + l);
  function sysParts(p) {
    const A = ITEMS[p.A];
    const B = ITEMS[p.B];
    const more = p.more === "A" ? A : B;
    const less = p.more === "A" ? B : A;
    const eq1 = term(p.k1, A.l) + " + " + term(p.k2, B.l) + " = " + p.T;
    const eq2 = more.l + " = " + less.l + " + " + p.d;
    const text = H.cap(WORDS[p.k1]) + " " + form(A, p.k1) + " i " + WORDS[p.k2] + " " + form(B, p.k2) + " kosztują " + p.T + " zł. " + H.cap(more.one) + " jest o " + p.d + " zł droższy od " + less.gen + ".";
    return { A, B, more, less, eq1, eq2, text };
  }
  T["sys-build"] = {
    explain(p) {
      const z = sysParts(p);
      const W = 360;
      const tot = p.k1 + p.k2;
      const w = Math.min(40, Math.floor((W - 40 - (tot - 1) * 6) / tot));
      let x = (W - (tot * w + (tot - 1) * 6)) / 2;
      const x0 = x;
      let svg = S.open(W, 220, "Sztuki i ceny oraz różnica cen");
      for (let i = 0; i < tot; i++) {
        const l = i < p.k1 ? z.A.l : z.B.l;
        svg += S.tile(x, 20, w, w, l, i < p.k1 ? "box-hl" : "box", "b");
        x += w + 6;
      }
      svg += S.brace(x0, x - 6, 20 + w + 6, "razem " + p.T + " zł", "s b a");
      const by = 20 + w + 58;
      svg += S.t(14, by + 18, "cena " + z.less.l, "s b", "start");
      svg += S.rect(100, by, 150, 26, "bar", 4);
      svg += S.t(14, by + 58, "cena " + z.more.l, "s b", "start");
      svg += S.rect(100, by + 40, 150, 26, "bar", 4);
      svg += S.rect(250, by + 40, 70, 26, "bar-hl", 4);
      svg += S.t(285, by + 58, "+" + p.d + " zł", "xs b w");
      svg += S.close();
      let a;
      let b;
      if (p.more === "B") {
        a = (p.T - p.k2 * p.d) / (p.k1 + p.k2);
        b = a + p.d;
      } else {
        b = (p.T - p.k1 * p.d) / (p.k1 + p.k2);
        a = b + p.d;
      }
      const sol = a > 0 && b > 0 ? "Dla chętnych rozwiązanie: wstawiasz drugie równanie do pierwszego i wychodzi " + z.A.l + " = " + n(a) + " zł, " + z.B.l + " = " + n(b) + " zł. Sprawdzenie: " + term(p.k1, "") + (p.k1 === 1 ? "" : " · ") + n(a) + " + " + term(p.k2, "") + (p.k2 === 1 ? "" : " · ") + n(b) + " = " + p.T + " ✓." : "";
      const steps = [
        "Oznacz ceny literami: " + z.A.l + " to cena jednego " + z.A.gen + ", " + z.B.l + " to cena jednego " + z.B.gen + " (w złotych).",
        "Pierwsze zdanie mówi o sztukach i pieniądzach. Za " + p.k1 + " " + form(z.A, p.k1) + " płacisz " + term(p.k1, z.A.l) + " zł, za " + p.k2 + " " + form(z.B, p.k2) + " płacisz " + term(p.k2, z.B.l) + " zł. Razem: " + z.eq1 + " (górny rysunek).",
        "Drugie zdanie porównuje ceny jednej sztuki. " + H.cap(z.more.one) + " jest droższy o " + p.d + " zł, więc " + z.eq2 + ". Inaczej: " + z.more.l + " " + M + " " + z.less.l + " = " + p.d + ". Na rysunku dłuższy pasek jest dłuższy właśnie o " + p.d + " zł.",
        "Układ: " + z.eq1 + " oraz " + z.eq2 + ".",
        "Pułapki: nie dodajesz samych cen bez liczby sztuk (" + z.A.l + " + " + z.B.l + " = " + p.T + " jest źle), a " + p.d + " zł to różnica cen, nie liczba sztuk.",
      ];
      if (sol) steps.push(sol);
      return { fig: svg, cap: "Góra: sztuki razem kosztują " + p.T + " zł. Dół: różnica cen jednej sztuki.", steps, result: z.eq1 + " oraz " + z.eq2 };
    },
    gen() {
      const keys = H.shuffle(Object.keys(ITEMS)).slice(0, 2);
      let k1;
      let k2;
      do {
        k1 = H.ri(1, 4);
        k2 = H.ri(1, 4);
      } while (k1 === 1 && k2 === 1);
      const L = H.ri(1, 8);
      const d = H.ri(1, 6);
      const more = H.pick(["A", "B"]);
      const Tt = more === "B" ? k1 * L + k2 * (L + d) : k1 * (L + d) + k2 * L;
      return { A: keys[0], k1, B: keys[1], k2, T: Tt, d, more };
    },
    ask(p) {
      const z = sysParts(p);
      return {
        prompt: z.text + " Który układ?",
        correct: z.eq1 + " oraz " + z.eq2,
        wrong: [
          { html: z.A.l + " + " + z.B.l + " = " + p.T + " oraz " + z.eq2, why: "Przy cenie stoi liczba sztuk: " + term(p.k1, z.A.l) + " i " + term(p.k2, z.B.l) + "." },
          { html: term(p.k1, z.A.l) + " + " + term(p.k2, z.B.l) + " = " + p.d + " oraz " + z.more.l + " = " + z.less.l + " + " + p.T, why: "Zamienione liczby: " + p.T + " zł to cała kwota, a " + p.d + " zł to różnica cen." },
          { html: z.eq1 + " oraz " + z.less.l + " = " + z.more.l + " + " + p.d, why: "Droższy jest " + z.more.one + ", więc to do jego ceny dodajesz " + p.d + " zł." },
          { html: z.eq1 + " oraz " + z.A.l + " + " + z.B.l + " = " + p.d, why: "„Droższy o " + p.d + " zł” to różnica cen, a nie suma." },
        ],
      };
    },
  };

  /* ---------- złote i grosze ---------- */
  const zl = (v) => (Math.round(v * 100) / 100).toFixed(2).replace(".", ",") + " zł";
  function coinFig(gr) {
    let svg = S.open(360, 150, "1 zł to 100 groszy");
    svg += S.t(180, 22, "1 zł = 100 gr", "b");
    for (let i = 0; i < 10; i++) svg += S.rect(30 + i * 30, 36, 30, 36, i * 10 < gr ? "cell-hl" : "cell", 0);
    for (let i = 0; i <= 10; i += 5) svg += S.t(30 + i * 30, 90, i * 10 + " gr", "xs m");
    svg += S.t(180, 122, gr + " gr = " + zl(gr / 100), "b a");
    svg += S.t(180, 142, "w jednym równaniu: albo wszystko w zł, albo wszystko w gr", "xs m");
    svg += S.close();
    return svg;
  }
  T["units"] = {
    explain(p) {
      if (p.kind === "concept") {
        return {
          fig: coinFig(p.C),
          cap: "Jeden złoty dzieli się na 100 groszy.",
          steps: [
            "Złote i grosze to różne jednostki: 1 zł = 100 gr. Nie wolno ich dodawać, jakby były tym samym.",
            p.C + " gr to " + zl(p.C / 100) + " (" + p.C + " ze 100 części złotówki, rysunek).",
            "Wersja w złotych: herbata za " + p.H + " zł i cukierki po " + zl(p.C / 100) + ". Wtedy całość też w złotych: " + p.T + ".",
            "Wersja w groszach: " + p.H + " zł = " + p.H * 100 + " gr, cukierek " + p.C + " gr, całość " + p.T + " zł = " + p.T * 100 + " gr.",
            "Błąd to wpisanie " + p.C + " gr jako " + p.C + " zł albo dodanie " + p.H + " zł do " + p.C + " gr bez przeliczenia.",
          ],
          result: "wszystkie kwoty w jednej jednostce",
        };
      }
      if (p.kind === "gr2zl") {
        return {
          fig: coinFig(Math.min(p.N, 100)),
          cap: "100 gr to 1 zł.",
          steps: ["1 zł = 100 gr, więc liczbę groszy dzielisz przez 100.", p.N + " gr : 100 = " + zl(p.N / 100) + ".", "Przy dzieleniu przez 100 przecinek przesuwa się o dwa miejsca w lewo."],
          result: p.N + " gr = " + zl(p.N / 100),
        };
      }
      if (p.kind === "zl2gr") {
        return {
          fig: coinFig(Math.round((p.X % 1) * 100)),
          cap: "Każdy złoty to 100 groszy.",
          steps: ["1 zł = 100 gr, więc liczbę złotych mnożysz przez 100.", zl(p.X) + " · 100 = " + Math.round(p.X * 100) + " gr.", "Przy mnożeniu przez 100 przecinek przesuwa się o dwa miejsca w prawo."],
          result: zl(p.X) + " = " + Math.round(p.X * 100) + " gr",
        };
      }
      const tot = p.H + (p.K * p.C) / 100;
      return {
        fig: coinFig(p.C),
        cap: p.C + " gr to " + zl(p.C / 100) + ".",
        steps: [
          "Najpierw jedna jednostka. Cukierek kosztuje " + p.C + " gr = " + zl(p.C / 100) + ".",
          p.K + " " + H.pl(p.K, "cukierek", "cukierki", "cukierków") + " to " + p.K + " · " + zl(p.C / 100) + " = " + zl((p.K * p.C) / 100) + ".",
          "Do tego herbata " + zl(p.H) + ": " + zl(p.H) + " + " + zl((p.K * p.C) / 100) + " = " + zl(tot) + ".",
          "Błąd to dodanie " + p.K * p.C + " gr do " + p.H + " zł, jakby to były te same jednostki.",
        ],
        result: zl(tot),
      };
    },
    gen() {
      const kind = H.pick(["gr2zl", "zl2gr", "mix"]);
      if (kind === "gr2zl") return { kind, N: H.pick([5, 10, 20, 25, 50, 75, 120, 250, 305, 480]) };
      if (kind === "zl2gr") return { kind, X: H.pick([0.5, 1.2, 2.5, 3, 4.05, 0.75, 6.4]) };
      return { kind, H: H.ri(2, 9), K: H.ri(2, 6), C: H.pick([20, 25, 50, 80]) };
    },
    ask(p) {
      if (p.kind === "gr2zl") {
        return {
          prompt: "Ile to złotych: " + p.N + " gr?",
          correct: zl(p.N / 100),
          wrong: [
            { html: zl(p.N), why: "Grosze to nie złote. 100 gr to dopiero 1 zł." },
            { html: zl(p.N / 10), why: "Dzielisz przez 100, a nie przez 10." },
            { html: zl(p.N / 1000), why: "Dzielisz przez 100, a nie przez 1000." },
          ],
        };
      }
      if (p.kind === "zl2gr") {
        const g = Math.round(p.X * 100);
        return {
          prompt: "Ile groszy to " + zl(p.X) + "?",
          correct: g + " gr",
          wrong: [
            { html: Math.round(p.X * 10) + " gr", why: "Mnożysz przez 100, a nie przez 10." },
            { html: Math.round(p.X * 1000) + " gr", why: "Mnożysz przez 100, a nie przez 1000." },
            { html: n(p.X) + " gr", why: "Złote trzeba przeliczyć: 1 zł = 100 gr." },
          ],
        };
      }
      const tot = p.H + (p.K * p.C) / 100;
      return {
        prompt: "Herbata kosztuje " + p.H + " zł, a cukierek " + p.C + " gr. Kupujesz herbatę i " + p.K + " " + H.pl(p.K, "cukierek", "cukierki", "cukierków") + ". Ile płacisz razem?",
        correct: zl(tot),
        wrong: [
          { html: zl(p.H + p.K * p.C), why: "Grosze dodane jak złote. Najpierw przelicz: " + p.C + " gr = " + zl(p.C / 100) + "." },
          { html: zl(p.H + p.C / 100), why: "Cukierków jest " + p.K + ", więc ich cenę mnożysz przez " + p.K + "." },
          { html: zl(p.H + (p.K * p.C) / 10), why: "Grosze dzielisz przez 100, a nie przez 10." },
        ],
      };
    },
  };

  /* ---------- łańcuch wyrazów ciągu ---------- */
  function chainFig(vals, labels, target, title) {
    const W = 360;
    const k = vals.length;
    const gap = 26;
    const w = Math.min(70, Math.floor((W - 20 - (k - 1) * gap) / k));
    let x = (W - (k * w + (k - 1) * gap)) / 2;
    let svg = S.open(W, 130, title);
    for (let i = 0; i < k; i++) {
      const hl = i === target;
      svg += S.rect(x, 50, w, 44, hl ? "box-x" : "box", 8);
      svg += S.t(x + w / 2, 68, "a<sub>" + (i + 1) + "</sub>", "xs m");
      svg += S.t(x + w / 2, 88, n(vals[i]), hl ? "s b r" : "s b");
      if (i < k - 1) {
        svg += S.a(x + w + 3, 72, x + w + gap - 3, 72, "arr");
        svg += S.t(x + w + gap / 2, i % 2 ? 118 : 40, labels[i], "xs b a");
      }
      x += w + gap;
    }
    svg += S.close();
    return svg;
  }

  /* ---------- ciąg: następny z poprzedniego (stała zmiana) ---------- */
  T["rec"] = {
    explain(p) {
      const vals = [p.a1];
      for (let i = 1; i < p.k; i++) vals.push(vals[i - 1] + p.d);
      const lab = H.sg(p.d).trim().replace(" ", "");
      const steps = [
        "Przepis a" + sub("n+1") + " = a" + sub("n") + H.sg(p.d) + " mówi: każdy następny wyraz to poprzedni " + (p.d > 0 ? "plus " + p.d : "minus " + -p.d) + ".",
        "Startujesz od a" + sub(1) + " = " + n(p.a1) + " i liczysz po kolei (rysunek): " + vals.slice(1).map((v, i) => "a" + sub(i + 2) + " = " + n(vals[i]) + H.sg(p.d) + " = " + n(v)).join(", ") + ".",
        "a" + sub(p.k) + " to " + p.k + ". wyraz. Od pierwszego robisz " + (p.k - 1) + " " + H.pl(p.k - 1, "krok", "kroki", "kroków") + ".",
        "Nie zatrzymuj się o krok za wcześnie (a" + sub(p.k - 1) + " = " + n(vals[p.k - 2]) + ") ani za późno (a" + sub(p.k + 1) + " = " + n(vals[p.k - 1] + p.d) + ").",
      ];
      return {
        fig: chainFig(vals, Array(p.k - 1).fill(lab), p.k - 1, "Kolejne wyrazy ciągu"),
        cap: "Każda strzałka to jeden krok według przepisu.",
        steps,
        result: "a" + sub(p.k) + " = " + n(vals[p.k - 1]),
      };
    },
    gen() {
      return { a1: H.ri(-5, 10), d: nz(-6, 6), k: H.ri(3, 5) };
    },
    ask(p) {
      const ak = p.a1 + (p.k - 1) * p.d;
      return {
        prompt: "a" + sub(1) + " = " + n(p.a1) + ", a" + sub("n+1") + " = a" + sub("n") + H.sg(p.d) + ". Ile to a" + sub(p.k) + "?",
        correct: n(ak),
        wrong: [
          { html: n(ak - p.d), why: "O krok za mało. To a" + sub(p.k - 1) + "." },
          { html: n(ak + p.d), why: "O krok za dużo. Od a" + sub(1) + " do a" + sub(p.k) + " jest " + (p.k - 1) + " " + H.pl(p.k - 1, "krok", "kroki", "kroków") + "." },
          { html: n(p.a1 * p.d), why: "Przepis każe dodawać " + n(p.d) + ", a nie mnożyć." },
          { html: n(p.a1 + p.d), why: "To dopiero drugi wyraz." },
        ],
      };
    },
  };

  /* ---------- ciąg: przepis z n ---------- */
  function incStr(m, c) {
    return (m === 1 ? "n" : m + "n") + (c ? H.sg(c) : "");
  }
  T["rec-n"] = {
    explain(p) {
      const inc = (i) => p.m * i + p.c;
      const vals = [p.a1];
      for (let i = 1; i < p.k; i++) vals.push(vals[i - 1] + inc(i));
      const labs = [];
      for (let i = 1; i < p.k; i++) labs.push("+" + inc(i));
      const steps = ["W przepisie a" + sub("n+1") + " = a" + sub("n") + " + " + incStr(p.m, p.c) + " stoi n. To numer wyrazu, od którego liczysz następny. Dlatego przy każdym kroku dodajesz co innego."];
      for (let i = 1; i < p.k; i++) {
        steps.push("Z a" + sub(i) + " do a" + sub(i + 1) + ": n = " + i + ", dodajesz " + (p.m === 1 ? "" : p.m + " · ") + i + (p.c ? H.sg(p.c) : "") + " = " + inc(i) + ". Więc a" + sub(i + 1) + " = " + n(vals[i - 1]) + " + " + inc(i) + " = " + n(vals[i]) + ".");
      }
      steps.push("Częsty błąd: wstawianie za n ciągle 1 albo numeru szukanego wyrazu. Za n idzie numer wyrazu, z którego wychodzisz.");
      return {
        fig: chainFig(vals, labs, p.k - 1, "Kolejne wyrazy ciągu z przepisem zależnym od n"),
        cap: "Nad strzałkami jest to, co dodajesz w danym kroku.",
        steps,
        result: "a" + sub(p.k) + " = " + n(vals[p.k - 1]),
      };
    },
    gen() {
      return { a1: H.ri(1, 6), m: H.ri(1, 4), c: H.ri(0, 3), k: H.ri(3, 4) };
    },
    ask(p) {
      const inc = (i) => p.m * i + p.c;
      let v = p.a1;
      for (let i = 1; i < p.k; i++) v += inc(i);
      let ones = p.a1 + (p.k - 1) * inc(1);
      let shift = p.a1;
      for (let i = 1; i < p.k; i++) shift += inc(i + 1);
      return {
        prompt: "a" + sub(1) + " = " + p.a1 + ", a" + sub("n+1") + " = a" + sub("n") + " + " + incStr(p.m, p.c) + ". Ile to a" + sub(p.k) + "?",
        correct: n(v),
        wrong: [
          { html: n(ones), why: "Za n wstawiasz kolejno 1, 2, … , a nie ciągle 1." },
          { html: n(shift), why: "Za n idzie numer wyrazu, z którego wychodzisz, a nie następnego." },
          { html: n(v - inc(p.k - 1)), why: "O krok za mało. To a" + sub(p.k - 1) + "." },
          { html: n(v + inc(p.k)), why: "O krok za dużo." },
        ],
      };
    },
  };

  /* ---------- ciąg geometryczny: wyraz środkowy ---------- */
  T["geo"] = {
    explain(p) {
      const lo = p.lo;
      const q = p.q;
      const i = p.i;
      const mid = lo * q;
      const hi = lo * q * q;
      let svg = S.open(360, 150, "Dwa kroki mnożenia przez q");
      const xs = [20, 135, 250];
      const vals = [n(lo), "?", n(hi)];
      xs.forEach((x, j) => {
        svg += S.rect(x, 56, 90, 46, j === 1 ? "box-x" : "box", 8);
        svg += S.t(x + 45, 74, "a<sub>" + (i + j) + "</sub>", "xs m");
        svg += S.t(x + 45, 95, vals[j], j === 1 ? "b r" : "b");
        if (j < 2) {
          svg += S.a(x + 92, 79, x + 113, 79, "arr");
          svg += S.t(x + 102, 122, "×q", "xs b a");
        }
      });
      svg += S.p("M65,50 Q180,0 295,50", "hop", true);
      svg += S.t(180, 22, "×q² = ×" + q * q, "s b a");
      svg += S.close();
      const steps = [
        "W ciągu geometrycznym każdy wyraz to poprzedni razy ten sam iloraz q.",
        "Od a" + sub(i) + " do a" + sub(i + 2) + " są dwa kroki, więc dwa razy mnożysz przez q: a" + sub(i + 2) + " = a" + sub(i) + " · q² (rysunek).",
        n(hi) + " = " + H.par(lo) + " · q², więc q² = " + n(hi) + " : " + H.par(lo) + " = " + q * q + ".",
        "q² = " + q * q + ", a q ma być dodatnie, więc q = √" + q * q + " = " + q + ".",
        "Środkowy wyraz: a" + sub(i + 1) + " = a" + sub(i) + " · q = " + H.par(lo) + " · " + q + " = " + n(mid) + ".",
        "Sprawdzenie: " + H.par(mid) + " · " + q + " = " + n(hi) + " ✓." + (lo < 0 ? " Dodatni iloraz nie zmienia znaku, więc wszystkie trzy wyrazy są ujemne." : ""),
      ];
      return { fig: svg, cap: "Dwa razy ×q to raz ×q².", steps, result: "a" + sub(i + 1) + " = " + n(mid) };
    },
    gen() {
      let lo;
      let q;
      do {
        lo = nz(-6, 6);
        q = H.ri(2, 4);
      } while (Math.abs(lo * q * q) > 300);
      return { lo, q, i: H.ri(1, 4) };
    },
    ask(p) {
      const mid = p.lo * p.q;
      const hi = mid * p.q;
      const wrong = [
        { html: n(p.q), why: "To sam iloraz q, a nie wyraz ciągu." },
        { html: n(p.q * p.q), why: "To q². Środkowy wyraz to a" + sub(p.i) + " · q." },
        { html: n(-mid), why: "Dodatni iloraz nie zmienia znaku." },
      ];
      if ((p.lo + hi) % 2 === 0) wrong.push({ html: n((p.lo + hi) / 2), why: "Średnia jest dla ciągu arytmetycznego. W geometrycznym mnożysz." });
      return {
        prompt: "Ciąg geometryczny, q &gt; 0, a" + sub(p.i) + " = " + n(p.lo) + ", a" + sub(p.i + 2) + " = " + n(hi) + ". Podaj a" + sub(p.i + 1) + ".",
        correct: n(mid),
        wrong,
      };
    },
  };

  /* ---------- raty malejące o stałą kwotę ---------- */
  T["inst"] = {
    explain(p) {
      const N = p.n;
      const r = p.r;
      const ar = -r;
      const a1 = (2 * p.S) / N / 2 + ((N - 1) * ar) / 2;
      const an = a1 + (N - 1) * r;
      const W = 360;
      const bw = Math.max(10, Math.floor(320 / N) - 6);
      const step = 320 / N;
      let svg = S.open(W, 220, "Raty od największej do najmniejszej");
      for (let i = 0; i < N; i++) {
        const v = a1 + i * r;
        const h = 30 + (100 * v) / a1;
        const x = 20 + i * step;
        const end = i === 0 || i === N - 1;
        svg += S.rect(x, 150 - h, bw, h, end ? "bar-hl" : "bar", 3);
        if (end || N <= 8) svg += S.t(x + bw / 2, 150 - h - 6, String(v), end ? "xs b r" : "xs m");
      }
      const xa = 20 + bw / 2;
      const xb = 20 + (N - 1) * step + bw / 2;
      svg += S.p("M" + xa + ",158 Q" + (xa + xb) / 2 + ",206 " + xb + ",158", "hop2");
      svg += S.t((xa + xb) / 2, 200, "pierwsza + ostatnia = " + (a1 + an) + " zł", "s b r");
      svg += S.close();
      const half = N / 2;
      const X = (N - 1) * ar;
      const Y = (2 * p.S) / N;
      const steps = [
        "Raty maleją o stałą kwotę, więc tworzą ciąg arytmetyczny. Dane: n = " + N + " (liczba rat), r = " + n(r) + " (różnica ujemna, bo raty maleją), S" + sub("n") + " = " + p.S + " zł (cała kwota). Szukasz a" + sub(1) + ", czyli pierwszej raty.",
        "Wzór z karty: S" + sub("n") + " = (2a" + sub(1) + " + (n " + M + " 1) · r) / 2 · n.",
        "Wstawiasz liczby: " + p.S + " = (2a" + sub(1) + " + " + (N - 1) + " · " + H.par(r) + ") / 2 · " + N + ", czyli " + p.S + " = (2a" + sub(1) + " " + M + " " + X + ") · " + n(half) + ".",
        "Dzielisz obie strony przez " + n(half) + ": 2a" + sub(1) + " " + M + " " + X + " = " + n(Y) + ".",
        "Przenosisz " + X + " na drugą stronę: 2a" + sub(1) + " = " + n(Y) + " + " + X + " = " + n(Y + X) + ".",
        "Dzielisz przez 2: a" + sub(1) + " = " + n(a1) + " zł.",
        "Sprawdzenie (rysunek): ostatnia rata to a" + sub(N) + " = " + n(a1) + " " + M + " " + X + " = " + n(an) + " zł. Pierwsza i ostatnia razem dają " + n(a1 + an) + " zł, i tak samo każda para od końców. Suma: (" + n(a1) + " + " + n(an) + ") / 2 · " + N + " = " + p.S + " zł ✓.",
      ];
      return {
        fig: svg,
        cap: "Raty maleją równo, więc pary od końców mają tę samą sumę.",
        steps,
        result: "pierwsza rata to " + n(a1) + " zł",
        tip: p.S + " : " + N + " = " + n(p.S / N) + " zł to średnia rata, a nie pierwsza. Pierwsza jest większa, bo raty maleją. W kluczu do arkusza przykładowego 1 punkt był za zapisanie, że to ciąg arytmetyczny, razem z poprawnym równaniem.",
      };
    },
    gen() {
      const N = H.ri(4, 12);
      const r = H.pick([-5, -10, -20, -25, -50]);
      const an = 5 * H.ri(4, 60);
      const a1 = an + (N - 1) * -r;
      return { S: (N * (a1 + an)) / 2, n: N, r, what: H.pick(["Rower", "Telefon", "Laptop", "Pralka", "Kanapa", "Telewizor"]) };
    },
    ask(p) {
      const N = p.n;
      const ar = -p.r;
      const a1 = p.S / N + ((N - 1) * ar) / 2;
      const an = a1 - (N - 1) * ar;
      return {
        prompt: (p.what || "Sprzęt") + " kosztuje " + p.S + " zł. Spłata w " + N + " ratach, każda następna o " + ar + " zł niższa. Jaka jest pierwsza rata?",
        correct: n(a1) + " zł",
        wrong: [
          { html: n(p.S / N) + " zł", why: "To średnia rata. Pierwsza jest większa, bo raty maleją." },
          { html: n(an) + " zł", why: "To ostatnia rata. Pierwsza jest największa." },
          { html: n(p.S / N + (N * ar) / 2) + " zł", why: "We wzorze jest (n " + M + " 1) · r, a nie n · r." },
          { html: n(a1 + ar) + " zł", why: "Policz jeszcze raz według wzoru na sumę." },
        ],
      };
    },
  };
})();
