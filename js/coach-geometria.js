/* Wyjaśnienia i podobne przykłady: prawdopodobieństwo, Tales, typ trójkąta, bryły, kąty w ostrosłupie */
(function () {
  "use strict";
  const C = window.COACH;
  const T = C.types;
  const H = C.h;
  const S = C.svg;
  const n = H.num;
  const M = H.MINUS;
  const sup = H.sup;

  /* ---------- prawdopodobieństwo: dwa losowania ze zwracaniem ---------- */
  function setStr(k) {
    const a = [];
    for (let i = 1; i <= k; i++) a.push(i);
    return "{" + a.join(", ") + "}";
  }
  function probPred(p) {
    if (p.ask === "sum") return (i, j) => i + j === p.s;
    if (p.ask === "equal") return (i, j) => i === j;
    if (p.ask === "div") return (i, j) => p.d % (i + j) === 0;
    if (p.ask === "prod") return (i, j) => i * j === p.s;
    return () => true;
  }
  function probCount(p) {
    const f = probPred(p);
    const list = [];
    for (let i = 1; i <= p.n; i++) for (let j = 1; j <= p.n; j++) if (f(i, j)) list.push([i, j]);
    return list;
  }
  function condText(p) {
    if (p.ask === "sum") return "Suma ma być równa " + p.s + ".";
    if (p.ask === "equal") return "Obie liczby mają być równe.";
    if (p.ask === "div") return "Suma ma być dzielnikiem liczby " + p.d + ".";
    if (p.ask === "prod") return "Iloczyn ma być równy " + p.s + ".";
    return "";
  }
  T["prob"] = {
    explain(p) {
      const k = p.n;
      const all = k * k;
      const fav = probCount(p);
      const f = probPred(p);
      const W = 360;
      const hw = 34;
      const cw = Math.floor((W - 16 - hw) / k);
      const ch = 34;
      const x0 = 8;
      const y0 = 30;
      let svg = S.open(W, y0 + 30 + k * ch + 36, "Tabelka wszystkich par");
      svg += S.t(x0 + hw + (k * cw) / 2, 18, "druga liczba →", "xs m");
      svg += S.t(x0 + 4, 18, "pierwsza ↓", "xs m", "start");
      for (let j = 1; j <= k; j++) svg += S.tile(x0 + hw + (j - 1) * cw, y0, cw, 26, String(j), "head", "s b");
      for (let i = 1; i <= k; i++) {
        const y = y0 + 26 + (i - 1) * ch;
        svg += S.tile(x0, y, hw, ch, String(i), "head", "s b");
        for (let j = 1; j <= k; j++) {
          const ok = p.ask !== "omega" && f(i, j);
          const txt = p.ask === "sum" || p.ask === "div" ? String(i + j) : p.ask === "prod" ? String(i * j) : "(" + i + ", " + j + ")";
          svg += S.tile(x0 + hw + (j - 1) * cw, y, cw, ch, txt, ok ? "cell-hl" : "cell", ok ? "xs b r" : "xs m");
        }
      }
      const bottom = y0 + 26 + k * ch + 24;
      svg += S.t(W / 2, bottom, p.ask === "omega" ? k + " · " + k + " = " + all + " par" : "|A| = " + fav.length + ",  |Ω| = " + all, "s b a");
      svg += S.close();
      const P = H.fr(fav.length, all);
      const pairs = fav.map((q) => "(" + q[0] + ", " + q[1] + ")").join(", ");
      const steps = [
        "Losowanie ze zwracaniem: wylosowana liczba wraca do puli, więc w drugim losowaniu znowu masz " + k + " możliwości. Wynik to para (pierwsza, druga). Kolejność się liczy: (1, 2) i (2, 1) to dwie różne pary.",
        "Wszystkich par jest " + k + " · " + k + " = " + all + ". To |Ω|, cała tabelka na rysunku.",
      ];
      if (p.ask === "sum") steps.push("Zdarzenie A: suma równa " + p.s + ". W każdym polu tabelki jest suma liczb z wiersza i kolumny. Pasują pola z liczbą " + p.s + " (zaznaczone): " + pairs + ".");
      if (p.ask === "equal") steps.push("Zdarzenie A: obie liczby równe. To pola na przekątnej tabelki: " + pairs + ".");
      if (p.ask === "prod") steps.push("Zdarzenie A: iloczyn równy " + p.s + ". W polach są iloczyny. Pasują (zaznaczone): " + pairs + ".");
      if (p.ask === "div") {
        const divs = [];
        for (let v = 1; v <= p.d; v++) if (p.d % v === 0) divs.push(v);
        const ok = divs.filter((v) => v >= 2 && v <= 2 * k);
        steps.push("Zdarzenie A: suma jest dzielnikiem " + p.d + ". Najpierw wypisz dzielniki " + p.d + ": " + divs.join(", ") + ". Sumy w tabelce są od 2 do " + 2 * k + ", więc pasują sumy: " + ok.join(", ") + ".");
        steps.push("Zaznaczone pola: " + pairs + ".");
      }
      if (p.ask !== "omega") {
        steps.push("Liczysz zaznaczone pola: |A| = " + fav.length + ".");
        steps.push("P(A) = |A| / |Ω| = " + fav.length + "/" + all + (P.d !== all ? " = " + H.frs(P) : "") + ".");
      }
      return {
        fig: svg,
        cap: p.ask === "omega" ? "Każde pole to jedna para." : "Zaznaczone pola to wyniki sprzyjające.",
        steps,
        result: p.ask === "omega" ? "|Ω| = " + all : "|A| = " + fav.length + ", P(A) = " + H.frs(P),
        tip: "Liczysz obie kolejności, np. (1, 4) i (4, 1). W zadaniu otwartym samo poprawne |Ω| = " + all + " bywa warte punkt.",
      };
    },
    gen() {
      for (;;) {
        const k = H.ri(3, 6);
        const ask = H.pick(["omega", "sum", "sum", "equal", "div", "prod"]);
        const p = { n: k, ask };
        if (ask === "sum") p.s = H.ri(3, 2 * k - 1);
        if (ask === "div") p.d = H.pick([6, 8, 10, 12, 24]);
        if (ask === "prod") {
          const i = H.ri(1, k);
          const j = H.ri(1, k);
          p.s = i * j;
        }
        if (ask === "omega" || probCount(p).length >= 2) return p;
      }
    },
    ask(p) {
      const k = p.n;
      const all = k * k;
      const head = "Ze zbioru " + setStr(k) + " losujesz dwa razy po jednej liczbie ze zwracaniem.";
      if (p.ask === "omega") {
        return {
          prompt: head + " Ile jest wszystkich par?",
          correct: String(all),
          wrong: [
            { html: String(2 * k), why: "Liczby możliwości mnożysz: " + k + " · " + k + ", a nie dodajesz." },
            { html: String(k * (k - 1)), why: "To byłoby bez zwracania. Tu liczba wraca, więc pary (1, 1), (2, 2) też się liczą." },
            { html: String((k * (k + 1)) / 2), why: "Kolejność się liczy: (1, 2) i (2, 1) to dwie różne pary." },
            { html: String(k), why: "To liczba możliwości w jednym losowaniu." },
          ],
        };
      }
      const fav = probCount(p);
      const c = fav.length;
      const u = fav.filter((q) => q[0] <= q[1]).length;
      const ch = (cnt, fr) => cnt + " " + H.pl(cnt, "para", "pary", "par") + ", P = " + H.frs(fr);
      return {
        prompt: head + " " + condText(p) + " Ile jest takich par i jakie jest prawdopodobieństwo?",
        correct: ch(c, H.fr(c, all)),
        wrong: [
          { html: ch(u, H.fr(u, all)), why: "Kolejność się liczy: (1, 2) i (2, 1) to dwie różne pary." },
          { html: ch(c, H.fr(c, k * (k - 1))), why: "Ze zwracaniem wszystkich par jest " + k + " · " + k + " = " + all + "." },
          { html: ch(c + 1, H.fr(c + 1, all)), why: "Policz zaznaczone pola jeszcze raz." },
          { html: ch(c, H.fr(c, 2 * k)), why: "W mianowniku stoi liczba wszystkich par, " + all + "." },
        ],
      };
    },
  };

  /* ---------- Tales ---------- */
  const A = [180, 26];
  const Cc = [30, 250];
  const E = [330, 250];
  const mid = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const B = mid(A, Cc, 0.5);
  const D = mid(A, E, 0.5);
  function off(P, Q, dist) {
    const dx = Q[0] - P[0];
    const dy = Q[1] - P[1];
    const L = Math.hypot(dx, dy);
    const nx = -dy / L;
    const ny = dx / L;
    return [nx * dist, ny * dist];
  }
  function segLabel(P, Q, dist, txt, cls) {
    const o = off(P, Q, dist);
    const m = mid(P, Q, 0.5);
    return S.tag(m[0] + o[0], m[1] + o[1] + 5, txt, cls || "s b");
  }
  function bracket(P, Q, dist, txt, cls) {
    const o = off(P, Q, dist);
    const p1 = [P[0] + o[0], P[1] + o[1]];
    const q1 = [Q[0] + o[0], Q[1] + o[1]];
    const o2 = off(P, Q, dist + Math.sign(dist) * 16);
    const m = mid(P, Q, 0.5);
    return S.l(p1[0], p1[1], q1[0], q1[1], "brk") + S.l(P[0] + o[0] * 0.6, P[1] + o[1] * 0.6, p1[0], p1[1], "brk") + S.l(Q[0] + o[0] * 0.6, Q[1] + o[1] * 0.6, q1[0], q1[1], "brk") + S.t(m[0] + o2[0], m[1] + o2[1] + 5, txt, cls || "s b");
  }
  function talesFig(p, unknown) {
    let svg = S.open(360, 290, "Twierdzenie Talesa");
    if (p.v === "x") {
      const a = [140, 50];
      const c = [270, 50];
      const s = [212, 140];
      const b = [302, 266];
      const d = [104, 266];
      svg += S.l(30, 50, 340, 50, "edge2") + S.l(20, 266, 340, 266, "edge2");
      svg += S.l(a[0], a[1], b[0], b[1], "edge2") + S.l(c[0], c[1], d[0], d[1], "edge2");
      svg += S.l(a[0], a[1], c[0], c[1], unknown === "ac" ? "ln2" : "ln");
      svg += S.l(d[0], d[1], b[0], b[1], "ln");
      [a, c, s, b, d].forEach((q) => (svg += S.c(q[0], q[1], 4.5, "pt")));
      svg += S.t(a[0] - 10, a[1] - 10, "A", "b") + S.t(c[0] + 10, c[1] - 10, "C", "b") + S.t(s[0] + 16, s[1] + 4, "S", "b") + S.t(b[0] + 10, b[1] + 20, "B", "b") + S.t(d[0] - 10, d[1] + 20, "D", "b");
      svg += S.t((a[0] + c[0]) / 2, 40, "|AC| = " + (unknown === "ac" ? "?" : n(p.ac)), unknown === "ac" ? "s b r" : "s b");
      svg += S.t((d[0] + b[0]) / 2, 286, "|BD| = " + n(p.bd), "s b");
      svg += segLabel(a, s, -26, "|SA| = " + n(p.sa), "s b a");
      svg += segLabel(s, b, -30, "|SB| = " + n(p.sb), "s b a");
      svg += S.t(346, 20, "AC || BD", "xs m", "end");
      svg += S.close();
      return svg;
    }
    svg += S.l(A[0], A[1], Cc[0], Cc[1], "edge2") + S.l(A[0], A[1], E[0], E[1], "edge2");
    svg += S.l(B[0], B[1], D[0], D[1], unknown === "bd" ? "ln2" : "ln");
    svg += S.l(Cc[0], Cc[1], E[0], E[1], "ln");
    [A, B, Cc, D, E].forEach((q) => (svg += S.c(q[0], q[1], 4.5, "pt")));
    svg += S.t(A[0], A[1] - 8, "A", "b") + S.t(B[0] - 14, B[1] + 4, "B", "b") + S.t(Cc[0] - 12, Cc[1] + 6, "C", "b") + S.t(D[0] + 14, D[1] + 4, "D", "b") + S.t(E[0] + 12, E[1] + 6, "E", "b");
    svg += S.t(180, 200, "BD || CE", "xs m");
    if (p.v === "arm") {
      svg += segLabel(A, B, 16, "|AB| = " + n(p.ab), "s b a");
      svg += bracket(A, Cc, 40, "|AC| = " + n(p.ac), "s b");
      svg += segLabel(A, D, -16, "|AD| = " + n(p.ad), "s b a");
      svg += bracket(A, E, -40, "|AE| = " + (unknown === "ae" ? "?" : n(p.ae)), unknown === "ae" ? "s b r" : "s b");
    } else {
      svg += segLabel(A, B, 16, "|AB| = " + n(p.ab), "s b a");
      svg += bracket(A, Cc, 40, "|AC| = " + n(p.ac), "s b");
      svg += S.t((B[0] + D[0]) / 2, B[1] - 8, "|BD| = " + (unknown === "bd" ? "?" : n(p.bd)), unknown === "bd" ? "s b r" : "s b");
      svg += S.t((Cc[0] + E[0]) / 2, 274, "|CE| = " + n(p.ce), "s b");
    }
    svg += S.close();
    return svg;
  }
  function talesSolve(p) {
    if (p.v === "arm") return Object.assign({}, p, { ae: (p.ad * p.ac) / p.ab });
    if (p.v === "par") return Object.assign({}, p, { bd: (p.ce * p.ab) / p.ac });
    return Object.assign({}, p, { ac: (p.bd * p.sa) / p.sb });
  }
  const nice = (v) => v > 0 && Math.abs(v * 2 - Math.round(v * 2)) < 1e-9;
  const keepNice = (list, ans) => {
    const out = list.filter((w) => nice(Number(String(w.html).replace(",", "."))));
    [ans + 1, ans + 2, ans - 1, ans * 2].forEach((v) => {
      if (nice(v) && v !== ans) out.push({ html: n(v), why: "Ustaw proporcję jeszcze raz i pomnóż na krzyż." });
    });
    return out;
  };
  T["tales"] = {
    explain(p0) {
      const p = talesSolve(p0);
      const steps = [];
      let result;
      if (p.v === "arm") {
        steps.push("Twierdzenie Talesa: gdy dwie proste równoległe (tu BD || CE) przecinają ramiona kąta o wierzchołku A, odcinki na jednym ramieniu są w tej samej proporcji co odcinki na drugim. Na karcie wzorów jest to samo twierdzenie, zapisane innymi literami.");
        steps.push("Bierzesz odcinki liczone od wierzchołka A: |AB| / |AC| = |AD| / |AE|. Kawałek do B idzie w parze z kawałkiem do D, a całość AC z całością AE.");
        steps.push("Wstawiasz liczby z rysunku: " + n(p.ab) + "/" + n(p.ac) + " = " + n(p.ad) + "/x, gdzie x = |AE|.");
        steps.push("Mnożysz na krzyż: " + n(p.ab) + " · x = " + n(p.ac) + " · " + n(p.ad) + " = " + n(p.ac * p.ad) + ".");
        steps.push("Dzielisz przez " + n(p.ab) + ": x = " + n(p.ac * p.ad) + " : " + n(p.ab) + " = " + n(p.ae) + ".");
        steps.push("Sprawdzenie: " + n(p.ab) + "/" + n(p.ac) + " = " + H.frs(H.fr(p.ab, p.ac)) + " i " + n(p.ad) + "/" + n(p.ae) + " = " + H.frs(H.fr(p.ad, p.ae)) + ". Ten sam stosunek ✓.");
        result = "|AE| = " + n(p.ae);
      } else if (p.v === "par") {
        steps.push("Proste BD i CE są równoległe, więc trójkąt ABD jest pomniejszeniem trójkąta ACE. Wszystkie odpowiadające sobie odcinki są w tej samej proporcji.");
        steps.push("Odcinki równoległe porównujesz z odcinkami liczonymi od wierzchołka A: |BD| / |CE| = |AB| / |AC|.");
        steps.push("Wstawiasz liczby: x / " + n(p.ce) + " = " + n(p.ab) + "/" + n(p.ac) + ", gdzie x = |BD|.");
        steps.push("Mnożysz obie strony przez " + n(p.ce) + ": x = " + n(p.ce) + " · " + n(p.ab) + " / " + n(p.ac) + " = " + n(p.ce * p.ab) + " / " + n(p.ac) + " = " + n(p.bd) + ".");
        steps.push("Sprawdzenie: " + n(p.bd) + "/" + n(p.ce) + " = " + H.frs(H.fr(p.bd * 1000, p.ce * 1000)) + " i " + n(p.ab) + "/" + n(p.ac) + " = " + H.frs(H.fr(p.ab, p.ac)) + " ✓.");
        steps.push("Pułapka: nie bierzesz kawałka |BC| = " + n(p.ac - p.ab) + ". Przy odcinkach równoległych liczy się cała długość od A.");
        result = "|BD| = " + n(p.bd);
      } else {
        steps.push("Proste AB i CD przecinają się w punkcie S, który leży między równoległymi AC i BD (jak litera X). Powstają dwa trójkąty: SAC u góry i SBD na dole. Są podobne, jeden jest odwróconym powiększeniem drugiego.");
        steps.push("Odpowiadające sobie odcinki: SA na górze i SB na dole (na jednej prostej) oraz AC i BD (równoległe). Proporcja: |AC| / |BD| = |SA| / |SB|.");
        steps.push("Wstawiasz liczby: x / " + n(p.bd) + " = " + n(p.sa) + "/" + n(p.sb) + ", gdzie x = |AC|.");
        steps.push("x = " + n(p.bd) + " · " + n(p.sa) + " / " + n(p.sb) + " = " + n(p.bd * p.sa) + " / " + n(p.sb) + " = " + n(p.ac) + ".");
        steps.push("Sprawdzenie: górny trójkąt jest mniejszy, bo |SA| = " + n(p.sa) + " &lt; |SB| = " + n(p.sb) + ", więc i |AC| = " + n(p.ac) + " ma być mniejsze od |BD| = " + n(p.bd) + " ✓.");
        result = "|AC| = " + n(p.ac);
      }
      return { fig: talesFig(p, null), cap: "Odcinki z treści podpisane na rysunku.", steps, result };
    },
    gen() {
      const v = H.pick(["arm", "par", "x"]);
      if (v === "x") {
        let sa;
        let sb;
        do {
          sa = H.ri(2, 7);
          sb = H.ri(3, 10);
        } while (sa >= sb);
        const unit = sb / H.gcd(sa, sb);
        return { v, sa, sb, bd: unit * H.ri(1, Math.max(1, Math.floor(16 / unit))) };
      }
      const ab = H.ri(2, 5);
      const ac = ab + H.ri(1, 6);
      if (v === "arm") {
        const unit = ab / H.gcd(ab, ac);
        let ad = unit * H.ri(1, Math.max(1, Math.floor(10 / unit)));
        if (ad < 2) ad = unit * 2;
        return { v, ab, ac, ad };
      }
      const unit = ac / H.gcd(ab, ac);
      return { v, ab, ac, ce: unit * H.ri(1, Math.max(1, Math.floor(18 / unit))) };
    },
    ask(p0) {
      const p = talesSolve(p0);
      if (p.v === "arm") {
        return {
          prompt: "Z punktu A wychodzą dwie proste, BD || CE (rysunek). |AB| = " + n(p.ab) + ", |AC| = " + n(p.ac) + ", |AD| = " + n(p.ad) + ". Ile wynosi |AE|?",
          fig: talesFig(p, "ae"),
          correct: n(p.ae),
          wrong: keepNice([
            { html: n((p.ad * p.ab) / p.ac), why: "Odwrócona proporcja. Większa całość AC idzie w parze z większą całością AE." },
            { html: n(p.ad + p.ac - p.ab), why: "Proporcja to mnożenie i dzielenie, a nie dodawanie różnicy." },
            { html: n((p.ad * (p.ac - p.ab)) / p.ab), why: "To kawałek |DE|. Pytają o całość |AE|." },
            { html: n(p.ae + 1), why: "Pomnóż na krzyż jeszcze raz." },
          ], p.ae),
        };
      }
      if (p.v === "par") {
        const wrong = [
          { html: n((p.ce * p.ac) / p.ab), why: "Odwrócona proporcja. Mniejszy odcinek BD idzie w parze z mniejszym AB." },
          { html: n(p.ce - (p.ac - p.ab)), why: "Proporcja to mnożenie i dzielenie, a nie odejmowanie." },
        ];
        if (p.ac - p.ab !== p.ab) wrong.push({ html: n((p.ce * p.ab) / (p.ac - p.ab)), why: "Wziąłeś kawałek |BC|. Przy odcinkach równoległych bierzesz całość |AC|." });
        wrong.push({ html: n(p.bd + 1), why: "Policz proporcję jeszcze raz." });
        return {
          prompt: "Z punktu A wychodzą dwie proste, BD || CE (rysunek). |AB| = " + n(p.ab) + ", |AC| = " + n(p.ac) + ", |CE| = " + n(p.ce) + ". Ile wynosi |BD|?",
          fig: talesFig(p, "bd"),
          correct: n(p.bd),
          wrong: keepNice(wrong, p.bd),
        };
      }
      return {
        prompt: "AC || BD, proste AB i CD przecinają się w punkcie S (rysunek). |SA| = " + n(p.sa) + ", |SB| = " + n(p.sb) + ", |BD| = " + n(p.bd) + ". Ile wynosi |AC|?",
        fig: talesFig(p, "ac"),
        correct: n(p.ac),
        wrong: keepNice([
          { html: n((p.bd * p.sb) / p.sa), why: "Odwrócona proporcja. Krótszy odcinek SA idzie w parze z krótszym AC." },
          { html: n(p.bd - Math.abs(p.sb - p.sa)), why: "Proporcja to mnożenie i dzielenie, a nie odejmowanie." },
          { html: n((p.bd * p.sa) / (p.sa + p.sb)), why: "Porównujesz |SA| z |SB|, a nie z całą długością AB." },
          { html: n(p.ac + 1), why: "Policz proporcję jeszcze raz." },
        ], p.ac),
      };
    },
  };

  /* ---------- typ trójkąta po bokach ---------- */
  function triClass(a, b, c) {
    const s = [a, b, c].sort((x, y) => x - y);
    if (s[0] + s[1] <= s[2]) return { s, k: "none" };
    const L = s[0] * s[0] + s[1] * s[1];
    const R = s[2] * s[2];
    return { s, L, R, k: L === R ? "right" : L < R ? "obtuse" : "acute" };
  }
  const TRI_LABEL = { acute: "ostrokątny", right: "prostokątny", obtuse: "rozwartokątny", none: "to nie jest trójkąt" };
  T["tri"] = {
    explain(p) {
      const t = triClass(p.a, p.b, p.c);
      const s = t.s;
      const W = 360;
      let svg = S.open(W, 300, "Trójkąt o bokach " + s.join(", "));
      if (t.k === "none") {
        const u = 300 / s[2];
        svg += S.l(30, 120, 30 + s[2] * u, 120, "ln");
        svg += S.t(30 + (s[2] * u) / 2, 142, "najdłuższy bok " + s[2], "s b");
        svg += S.l(30, 100, 30 + s[0] * u, 100, "ln2");
        svg += S.l(30 + s[2] * u - s[1] * u, 80, 30 + s[2] * u, 80, "ln2");
        svg += S.t(30 + (s[0] * u) / 2, 92, String(s[0]), "s b r");
        svg += S.t(30 + s[2] * u - (s[1] * u) / 2, 72, String(s[1]), "s b r");
        svg += S.t(W / 2, 190, s[0] + " + " + s[1] + " = " + (s[0] + s[1]) + (s[0] + s[1] === s[2] ? " = " : " &lt; ") + s[2], "b r");
        svg += S.t(W / 2, 216, "krótsze boki się nie zejdą", "s m");
      } else {
        const x = (s[1] * s[1] - s[0] * s[0] + s[2] * s[2]) / (2 * s[2]);
        const y = Math.sqrt(Math.max(0, s[1] * s[1] - x * x));
        const u = Math.min(300 / s[2], 140 / Math.max(y, 1));
        const ox = (W - s[2] * u) / 2;
        const U = [ox, 170];
        const V = [ox + s[2] * u, 170];
        const Wp = [ox + x * u, 170 - y * u];
        svg += S.polygon([U, V, Wp], "tri");
        svg += S.angle(Wp, U, V, 22, t.k === "obtuse" ? "angle-r" : "angle");
        svg += S.t((U[0] + V[0]) / 2, 192, String(s[2]) + " (najdłuższy)", "s b");
        svg += S.t((U[0] + Wp[0]) / 2 - 12, (U[1] + Wp[1]) / 2, String(s[1]), "s b", "end");
        svg += S.t((V[0] + Wp[0]) / 2 + 12, (V[1] + Wp[1]) / 2, String(s[0]), "s b", "start");
        const k = t.k === "right" ? "90°" : t.k === "obtuse" ? "&gt; 90°" : "&lt; 90°";
        svg += S.t(Wp[0], Wp[1] - 12, k, t.k === "obtuse" ? "s b r" : "s b a");
        const mx = Math.max(t.L, t.R);
        const bu = 220 / mx;
        svg += S.t(14, 228, "a² + b²", "xs b", "start");
        svg += S.rect(84, 214, s[0] * s[0] * bu, 20, "bar", 2);
        svg += S.rect(84 + s[0] * s[0] * bu, 214, s[1] * s[1] * bu, 20, "bar-hl", 2);
        svg += S.t(84 + t.L * bu + 6, 229, String(t.L), "xs b", "start");
        svg += S.t(14, 266, "c²", "xs b", "start");
        svg += S.rect(84, 252, t.R * bu, 20, t.k === "obtuse" ? "bar-r" : "bar", 2);
        svg += S.t(84 + t.R * bu + 6, 267, String(t.R), "xs b", "start");
        svg += S.t(W / 2, 294, t.L + (t.k === "right" ? " = " : t.k === "obtuse" ? " &lt; " : " &gt; ") + t.R, "s b " + (t.k === "obtuse" ? "r" : "a"));
      }
      svg += S.close();
      const steps = [];
      if (t.k === "none") {
        steps.push("Najpierw sprawdzasz, czy taki trójkąt w ogóle istnieje. Suma dwóch krótszych boków musi być większa od najdłuższego.");
        steps.push(s[0] + " + " + s[1] + " = " + (s[0] + s[1]) + ", a najdłuższy bok to " + s[2] + ". " + (s[0] + s[1]) + (s[0] + s[1] === s[2] ? " = " : " &lt; ") + s[2] + ", więc krótsze boki się nie zejdą (rysunek).");
        steps.push("To nie jest trójkąt. Kwadratów nie ma sensu liczyć.");
      } else {
        steps.push("Najpierw sprawdzasz, czy trójkąt istnieje: " + s[0] + " + " + s[1] + " = " + (s[0] + s[1]) + " &gt; " + s[2] + " ✓.");
        steps.push("Największy kąt leży naprzeciw najdłuższego boku, " + s[2] + ". To on decyduje, jaki jest trójkąt.");
        steps.push("Liczysz kwadraty: dwóch krótszych " + s[0] + "² + " + s[1] + "² = " + s[0] * s[0] + " + " + s[1] * s[1] + " = " + t.L + ", najdłuższego " + s[2] + "² = " + t.R + ".");
        if (t.k === "right") steps.push(t.L + " = " + t.R + ". Kwadraty się zgadzają, więc kąt naprzeciw boku " + s[2] + " jest prosty. To twierdzenie odwrotne do twierdzenia Pitagorasa, jest na karcie.");
        if (t.k === "obtuse") steps.push(t.L + " &lt; " + t.R + ". Najdłuższy bok jest „za długi” na kąt prosty, więc kąt naprzeciw niego jest rozwarty (większy od 90°). Paski na rysunku: dolny jest dłuższy.");
        if (t.k === "acute") steps.push(t.L + " &gt; " + t.R + ". Największy kąt jest ostry (mniejszy od 90°), więc pozostałe, mniejsze kąty też są ostre.");
        steps.push("Wniosek: trójkąt jest " + TRI_LABEL[t.k] + ". W zadaniu „wykaż” zapisujesz porównanie kwadratów i to zdanie z wnioskiem.");
      }
      return { fig: svg, cap: t.k === "none" ? "Dwa krótsze boki są razem za krótkie." : "Zaznaczony kąt leży naprzeciw najdłuższego boku.", steps, result: TRI_LABEL[t.k] };
    },
    gen() {
      const want = H.pick(["acute", "right", "obtuse", "acute", "obtuse", "none"]);
      if (want === "right") {
        const base = H.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
        const m = base[0] === 3 ? H.ri(1, 3) : 1;
        return H.shuffle([base[0] * m, base[1] * m, base[2] * m]).reduce((o, v, i) => ((o["abc"[i]] = v), o), {});
      }
      for (;;) {
        const a = H.ri(2, 14);
        const b = H.ri(2, 14);
        const c = H.ri(2, 15);
        if (triClass(a, b, c).k === want) return { a, b, c };
      }
    },
    ask(p) {
      const t = triClass(p.a, p.b, p.c);
      const s = t.s;
      const whyFor = (k) => {
        if (t.k === "none") return "Najpierw sprawdź, czy trójkąt istnieje: " + s[0] + " + " + s[1] + " = " + (s[0] + s[1]) + " nie jest większe od " + s[2] + ".";
        if (k === "none") return "Trójkąt istnieje: " + s[0] + " + " + s[1] + " = " + (s[0] + s[1]) + " &gt; " + s[2] + ".";
        return "Porównaj kwadraty: " + s[0] + "² + " + s[1] + "² = " + t.L + ", a " + s[2] + "² = " + t.R + ".";
      };
      return {
        prompt: "Boki " + p.a + ", " + p.b + " i " + p.c + ". Jaki to trójkąt?",
        correct: TRI_LABEL[t.k],
        wrong: Object.keys(TRI_LABEL)
          .filter((k) => k !== t.k)
          .map((k) => ({ html: TRI_LABEL[k], why: whyFor(k) })),
      };
    },
  };

  /* ---------- bryły podobne ---------- */
  const SOLIDS = {
    stozek: { gen: "stożka", adj: "Drugi, podobny stożek", his: "jego" },
    ostroslup: { gen: "ostrosłupa", adj: "Drugi, podobny ostrosłup", his: "jego" },
    walec: { gen: "walca", adj: "Drugi, podobny walec", his: "jego" },
    kula: { gen: "kuli", adj: "Druga, podobna kula", his: "jej" },
    graniastoslup: { gen: "graniastosłupa", adj: "Drugi, podobny graniastosłup", his: "jego" },
    bryla: { gen: "bryły", adj: "Druga, podobna bryła", his: "jej" },
  };
  function cube(x, y, s, div, cls) {
    const dx = s * 0.42;
    const dy = -s * 0.32;
    let svg = "";
    svg += S.polygon([[x, y], [x + s, y], [x + s + dx, y + dy], [x + dx, y + dy]], cls + "-top");
    svg += S.polygon([[x + s, y], [x + s + dx, y + dy], [x + s + dx, y + s + dy], [x + s, y + s]], cls + "-side");
    svg += S.polygon([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], cls + "-front");
    for (let i = 1; i < div; i++) {
      const t = (s * i) / div;
      svg += S.l(x + t, y, x + t, y + s, "cube-ln");
      svg += S.l(x, y + t, x + s, y + t, "cube-ln");
      svg += S.l(x + t, y, x + t + dx, y + dy, "cube-ln");
      svg += S.l(x + (dx * i) / div, y + (dy * i) / div, x + s + (dx * i) / div, y + (dy * i) / div, "cube-ln");
      svg += S.l(x + s + (dx * i) / div, y + (dy * i) / div, x + s + (dx * i) / div, y + s + (dy * i) / div, "cube-ln");
      svg += S.l(x + s, y + t, x + s + dx, y + t + dy, "cube-ln");
    }
    return svg;
  }
  function volStr(v, pi) {
    return n(v) + (pi ? "π" : "");
  }
  T["vol"] = {
    explain(p) {
      const k = H.fr(p.kn, p.kd);
      const kv = H.frv(k);
      const k3 = H.fr(p.kn ** 3, p.kd ** 3);
      const V2 = (p.V * p.kn ** 3) / p.kd ** 3;
      const big = Math.max(p.kn, p.kd);
      let svg = S.open(360, 220, "Bryły podobne: objętość rośnie k³ razy");
      const s0 = big === 2 ? 36 : 28;
      const yb = 186;
      if (kv > 1) {
        svg += cube(34, yb - s0, s0, 1, "cb");
        svg += S.t(34 + s0 / 2, yb + 16, "1", "s b");
        svg += S.a(110, 130, 150, 130, "arr");
        svg += S.t(130, 118, "× " + big, "s b a");
        svg += cube(170, yb - s0 * big, s0 * big, big, "cb");
      } else {
        svg += cube(34, yb - s0 * big, s0 * big, big, "cb");
        svg += S.a(34 + s0 * big + 50, 130, 34 + s0 * big + 90, 130, "arr");
        svg += S.t(34 + s0 * big + 70, 118, ": " + big, "s b a");
        svg += cube(34 + s0 * big + 110, yb - s0, s0, 1, "cbh");
      }
      svg += S.t(180, 212, "krawędź × " + H.frs(k) + "  →  objętość × " + H.frs(k3), "s b r");
      svg += S.close();
      const more = kv > 1;
      return {
        fig: svg,
        cap: more ? "Sześcian o " + big + " razy dłuższej krawędzi mieści " + big + "³ = " + big ** 3 + " małych sześcianów." : "Duży sześcian dzieli się na " + big + "³ = " + big ** 3 + " małych. Mniejsza bryła to jeden z nich.",
        steps: [
          "Bryły podobne w skali k = " + H.frs(k) + ": każda długość drugiej bryły (wysokość, promień, krawędź) jest " + (more ? big + " razy większa" : big + " razy mniejsza") + " niż w pierwszej.",
          "Objętość liczy się z trzech wymiarów naraz (długość · szerokość · wysokość). Każdy wymiar zmienia się " + big + " razy, więc objętość zmienia się k · k · k = k³ razy.",
          "Na rysunku: " + (more ? "sześcian o krawędzi " + big + " razy dłuższej mieści " + big + "³ = " + big ** 3 + " małych sześcianów." : "duży sześcian dzieli się na " + big + "³ = " + big ** 3 + " małych, a mniejsza bryła to tylko jeden z nich."),
          "k³ = (" + H.frs(k) + ")³ = " + H.frs(k3) + ".",
          "Nowa objętość: " + volStr(p.V, p.pi) + " · " + H.frs(k3) + " = " + volStr(V2, p.pi) + ".",
          "Pamiętaj: długość × k, pole × k², objętość × k³. Tego zdania nie ma osobno na karcie wzorów.",
        ],
        result: volStr(V2, p.pi),
      };
    },
    gen() {
      const opt = H.pick([[2, 1], [3, 1], [1, 2], [1, 3]]);
      const V = opt[0] > 1 ? H.ri(1, 20) : opt[1] ** 3 * H.ri(1, 6);
      return { V, kn: opt[0], kd: opt[1], solid: H.pick(Object.keys(SOLIDS)), pi: Math.random() < 0.3 };
    },
    ask(p) {
      const s = SOLIDS[p.solid] || SOLIDS.bryla;
      const kv = p.kn / p.kd;
      const V2 = p.V * kv ** 3;
      return {
        prompt: "Objętość " + s.gen + " jest równa " + volStr(p.V, p.pi) + ". " + s.adj + " jest w skali " + H.frs(H.fr(p.kn, p.kd)) + ". Jaka jest " + s.his + " objętość?",
        correct: volStr(V2, p.pi),
        wrong: [
          { html: volStr(p.V * kv, p.pi), why: "Mnożenie przez samą skalę działa dla długości. Objętość zmienia się k³ razy." },
          { html: volStr(p.V * kv * kv, p.pi), why: "Przez k² zmienia się pole powierzchni. Objętość zmienia się k³ razy." },
          { html: volStr(p.V + (kv > 1 ? p.kn : -p.V / 2), p.pi), why: "Skala to mnożenie, a nie dodawanie." },
          { html: volStr(V2 * (kv > 1 ? 2 : 0.5), p.pi), why: "Policz k³ jeszcze raz: (" + H.frs(H.fr(p.kn, p.kd)) + ")³ = " + H.frs(H.fr(p.kn ** 3, p.kd ** 3)) + "." },
        ],
      };
    },
  };

  /* ---------- kąty w ostrosłupie prawidłowym czworokątnym ---------- */
  const PA = [70, 236];
  const PB = [250, 236];
  const PC = [310, 176];
  const PD = [130, 176];
  const PO = [190, 206];
  const PS = [190, 40];
  const PM = [160, 236];
  const PYR = {
    edge: "kąt nachylenia krawędzi bocznej do podstawy",
    face: "kąt nachylenia ściany bocznej do podstawy",
    apex: "kąt przy wierzchołku S, w ścianie bocznej",
    faceEdge: "kąt w ścianie bocznej przy rogu podstawy",
  };
  function pyrFig(w) {
    let svg = S.open(360, 262, "Ostrosłup prawidłowy czworokątny z zaznaczonym kątem");
    svg += S.polygon([PA, PB, PC, PD], "base");
    svg += S.l(PA[0], PA[1], PB[0], PB[1], "edge2") + S.l(PB[0], PB[1], PC[0], PC[1], "edge2");
    svg += S.l(PC[0], PC[1], PD[0], PD[1], "hid") + S.l(PD[0], PD[1], PA[0], PA[1], "hid");
    svg += S.l(PS[0], PS[1], PA[0], PA[1], "edge2") + S.l(PS[0], PS[1], PB[0], PB[1], "edge2") + S.l(PS[0], PS[1], PC[0], PC[1], "edge2") + S.l(PS[0], PS[1], PD[0], PD[1], "hid");
    svg += S.l(PS[0], PS[1], PO[0], PO[1], "hid");
    svg += S.l(PA[0], PA[1], PC[0], PC[1], "hid2");
    svg += S.l(PM[0], PM[1], PO[0], PO[1], "hid2");
    svg += S.l(PS[0], PS[1], PM[0], PM[1], "edge3");
    if (w === "edge") {
      svg += S.angle(PA, PS, PO, 30, "angle-r");
      svg += S.l(PS[0], PS[1], PA[0], PA[1], "ln2") + S.l(PA[0], PA[1], PO[0], PO[1], "ln2");
    }
    if (w === "face") {
      svg += S.angle(PM, PS, PO, 26, "angle-r");
      svg += S.l(PS[0], PS[1], PM[0], PM[1], "ln2") + S.l(PM[0], PM[1], PO[0], PO[1], "ln2");
    }
    if (w === "apex") {
      svg += S.angle(PS, PA, PB, 34, "angle-r");
      svg += S.l(PS[0], PS[1], PA[0], PA[1], "ln2") + S.l(PS[0], PS[1], PB[0], PB[1], "ln2");
    }
    if (w === "faceEdge") {
      svg += S.angle(PA, PS, PB, 30, "angle-r");
      svg += S.l(PS[0], PS[1], PA[0], PA[1], "ln2") + S.l(PA[0], PA[1], PB[0], PB[1], "ln2");
    }
    [PA, PB, PC, PD, PS, PO, PM].forEach((q) => (svg += S.c(q[0], q[1], 3.5, "pt")));
    svg += S.t(PA[0] - 12, PA[1] + 6, "A", "b") + S.t(PB[0] + 12, PB[1] + 6, "B", "b") + S.t(PC[0] + 12, PC[1] + 4, "C", "b") + S.t(PD[0] - 12, PD[1] - 4, "D", "b");
    svg += S.t(PS[0], PS[1] - 10, "S", "b") + S.t(PO[0] + 12, PO[1] + 4, "O", "s b") + S.t(PM[0], PM[1] + 20, "M", "s b");
    svg += S.close();
    return svg;
  }
  T["pyr"] = {
    explain(p) {
      const w = p.w;
      const steps = [
        "Ostrosłup prawidłowy czworokątny: podstawa ABCD to kwadrat, a wierzchołek S jest dokładnie nad środkiem podstawy O. Odcinek SO to wysokość (pionowo w dół). M to środek krawędzi AB.",
        "Zasada dla każdego kąta nachylenia do podstawy: jedno ramię leży na podstawie i biegnie do środka O (to „cień” drugiego ramienia), a drugie ramię idzie w górę do S. Powstaje trójkąt prostokątny z kątem prostym przy O.",
      ];
      if (w === "edge") {
        steps.push("Tu zaznaczono kąt przy A między krawędzią boczną SA a odcinkiem AO. AO leży na podstawie i prowadzi do środka O. Trójkąt SAO ma kąt prosty przy O.");
        steps.push("To jest kąt nachylenia krawędzi bocznej do podstawy.");
      }
      if (w === "face") {
        steps.push("Tu zaznaczono kąt przy M między SM (wysokość ściany bocznej SAB) a odcinkiem MO na podstawie. Oba ramiona są prostopadłe do krawędzi AB. Trójkąt SMO ma kąt prosty przy O.");
        steps.push("To jest kąt nachylenia ściany bocznej do podstawy. Wierzchołek kąta jest w środku krawędzi podstawy, a nie w rogu.");
      }
      if (w === "apex") {
        steps.push("Tu zaznaczono kąt przy S między krawędziami SA i SB. Oba ramiona leżą w ścianie bocznej SAB, żadne nie leży na podstawie.");
        steps.push("To nie jest kąt nachylenia do podstawy. To kąt w ścianie bocznej, przy wierzchołku ostrosłupa. Najczęstszy zły wybór na rysunkach.");
      }
      if (w === "faceEdge") {
        steps.push("Tu zaznaczono kąt przy A między krawędzią boczną SA a krawędzią podstawy AB. Leży przy rogu podstawy, ale ramię AB idzie po brzegu podstawy, a nie do jej środka O.");
        steps.push("Oba ramiona leżą w ścianie bocznej SAB, więc to kąt w ścianie, a nie kąt nachylenia. Kąt nachylenia krawędzi SA miałby drugie ramię AO.");
      }
      steps.push("Krótko: krawędź z podstawą to kąt przy rogu, z ramieniem do O. Ściana z podstawą to kąt przy środku krawędzi M, z ramieniem MO.");
      return { fig: pyrFig(w), cap: "Zaznaczony kąt i jego ramiona są czerwone. Linie przerywane są niewidoczne z przodu.", steps, result: PYR[w] };
    },
    gen() {
      return { w: H.pick(Object.keys(PYR)) };
    },
    ask(p) {
      const why = {
        edge: "Kąt nachylenia krawędzi ma wierzchołek w rogu podstawy i ramię do środka O.",
        face: "Kąt nachylenia ściany ma wierzchołek w środku krawędzi podstawy (M) i ramię MO.",
        apex: "Kąt przy wierzchołku S ma oba ramiona w ścianie bocznej i wierzchołek u góry.",
        faceEdge: "Kąt w ścianie przy rogu ma ramię wzdłuż krawędzi podstawy, np. AB.",
      };
      return {
        prompt: "<p>Na rysunku jest ostrosłup prawidłowy czworokątny. Który kąt zaznaczono na czerwono?</p>",
        fig: pyrFig(p.w),
        correct: PYR[p.w],
        wrong: Object.keys(PYR)
          .filter((k) => k !== p.w)
          .map((k) => ({ html: PYR[k], why: "Zaznaczony kąt to nie ten. " + why[p.w] })),
      };
    },
  };
})();
