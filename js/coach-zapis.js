/* Zapis na kartce: gotowe rozwiązanie linijka po linijce, na liczbach z zadania.
   Wzorem są przykładowe pełne rozwiązania z informatora CKE (zadania 6, 15, 19 i 24). */
(function () {
  "use strict";
  const C = window.COACH;
  const T = C.types;
  const H = C.h;
  const M = H.MINUS;
  const n = H.num;
  const par = H.par;
  const lin = H.lin;
  const poly = H.poly;
  const sup = H.sup;
  const pw = H.pw;
  const sub = (s) => "<sub>" + s + "</sub>";
  const fr = (a, b) => '<span class="frac"><span>' + a + "</span><span>" + b + "</span></span>";
  /* ułamek zwykły napisany piętrowo, z minusem przed kreską */
  const q = (f) => (f.d === 1 ? n(f.n) : (f.n < 0 ? M : "") + fr(Math.abs(f.n), f.d));
  const op = (s) => '<span class="side"> | ' + s + "</span>";
  const pt = (t, p) => ({ t: t, p: p });
  const lg = (b, x) => "log" + sub(b) + " " + x;
  const point = (x, y) => "(" + n(x) + ", " + n(y) + ")";
  const LUB = " lub ";
  const W = (C.paperTypes = {});

  /* ---------- liczby ---------- */
  W["abs-val"] = (p) => ({ lines: ["|" + n(p.v) + "| = " + (p.v < 0 ? M + "(" + n(p.v) + ") = " : "") + Math.abs(p.v)] });
  W["abs-cmp"] = (p) => {
    const a = Math.abs(p.a);
    const b = Math.abs(p.b);
    const x = a > b ? p.a : p.b;
    return {
      lines: ["|" + n(p.a) + "| = " + a, "|" + n(p.b) + "| = " + b, Math.max(a, b) + " &gt; " + Math.min(a, b), Math.max(a, b) + " " + M + " " + Math.min(a, b) + " = " + Math.abs(a - b)],
      ans: "Większa jest |" + n(x) + "|, o " + Math.abs(a - b) + ".",
    };
  };
  W["abs-eq"] = (p) => {
    const e = lin(1, p.a);
    return {
      lines: ["|" + e + "| = " + p.b, e + " = " + p.b + LUB + e + " = " + M + p.b, "x = " + p.b + H.sg(-p.a) + LUB + "x = " + M + p.b + H.sg(-p.a), "x = " + n(p.b - p.a) + LUB + "x = " + n(-p.b - p.a)],
    };
  };
  W["pow-eval"] = (p) => ({ lines: [pw(p.b, p.e) + " = " + Array(p.e).fill(p.b).join(" · ") + " = " + p.b ** p.e] });
  W["pow-ops"] = (p) => {
    const down = p.down || [];
    const num = p.up.map((e) => pw(p.b, e)).join(" · ");
    const E = p.up.reduce((a, b) => a + b, 0) - down.reduce((a, b) => a + b, 0);
    return { lines: [(down.length ? fr(num, down.map((e) => pw(p.b, e)).join(" · ")) : num) + " = " + p.b + sup(p.up.join(" + ") + down.map((e) => " " + M + " " + e).join("")) + " = " + pw(p.b, E)] };
  };
  W["pow-pow"] = (p) => ({ lines: ["(" + pw(p.b, p.m) + ")" + sup(p.k) + " = " + p.b + sup(p.m + " · " + p.k) + " = " + pw(p.b, p.m * p.k)] });
  W["sqrt"] = (p) => {
    const K = p.k * p.k;
    return { lines: ["√" + K * p.r + " = √(" + K + " · " + p.r + ") = √" + K + " · √" + p.r + " = " + p.k + "√" + p.r] };
  };
  W["root-pow"] = (p) => ({ lines: [p.m === 1 ? "√" + p.a + " = " + p.a + sup("1/2") : "√(" + pw(p.a, p.m) + ") = (" + pw(p.a, p.m) + ")" + sup("1/2") + " = " + p.a + sup(p.m + "/2")] });
  W["rebase"] = (p) => ({ lines: [pw(p.b ** p.k, p.e) + " = (" + pw(p.b, p.k) + ")" + sup(p.e) + " = " + p.b + sup(p.k + " · " + p.e) + " = " + pw(p.b, p.k * p.e)] });
  W["mix"] = (p) => {
    const B = p.b ** p.k;
    const E = p.k * p.e + (p.r1 - p.r2) / 2;
    return {
      lines: [
        fr(pw(B, p.e) + " · √" + p.b ** p.r1, "√" + p.b ** p.r2) + " = " + fr("(" + pw(p.b, p.k) + ")" + sup(p.e) + " · " + p.b + sup(p.r1 + "/2"), p.b + sup(p.r2 + "/2")),
        "= " + p.b + sup(p.k * p.e + " + " + p.r1 + "/2 " + M + " " + p.r2 + "/2") + " = " + pw(p.b, E),
      ],
    };
  };
  W["log-def"] = (p) => {
    const N = p.b ** p.e;
    return { lines: [lg(p.b, N) + " = x", p.b + sup("x") + " = " + N, p.b + sup("x") + " = " + pw(p.b, p.e), "x = " + p.e] };
  };
  W["log-rw"] = (p) => ({ lines: [lg(p.b, p.b ** p.e) + " = " + p.e, pw(p.b, p.e) + " = " + p.b ** p.e] });
  W["log-sum"] = (p) => {
    const P = p.x * p.y;
    let e = 0;
    let v = 1;
    while (v < P) {
      v *= p.b;
      e += 1;
    }
    const lines = [lg(p.b, p.x) + " + " + lg(p.b, p.y) + " = " + lg(p.b, "(" + p.x + " · " + p.y + ")") + " = " + lg(p.b, P)];
    if (v === P) lines.push(lg(p.b, P) + " = " + e + ", bo " + pw(p.b, e) + " = " + P);
    return { lines };
  };
  W["log-ksum"] = (p) => {
    const X = p.x ** p.k;
    return { lines: [p.k + " · " + lg(p.b, p.x) + " + " + lg(p.b, p.y) + " = " + lg(p.b, pw(p.x, p.k)) + " + " + lg(p.b, p.y), "= " + lg(p.b, X) + " + " + lg(p.b, p.y) + " = " + lg(p.b, "(" + X + " · " + p.y + ")") + " = " + lg(p.b, X * p.y)] };
  };

  /* ---------- funkcje ---------- */
  const val = (p, f) => f + "(" + n(p.x) + ") = " + n(p.a) + " · " + par(p.x) + (p.b ? H.sg(p.b) + " = " + n(p.a * p.x) + H.sg(p.b) : "") + " = " + n(p.a * p.x + p.b);
  W["lin-eval"] = (p) => ({ lines: [(p.f || "f") + "(x) = " + lin(p.a, p.b), val(p, p.f || "f")] });
  W["lin-pt"] = (p) => {
    const v = p.a * p.x + p.b;
    return { lines: [(p.f || "f") + "(x) = " + lin(p.a, p.b), val(p, p.f || "f"), n(v) + (v === p.y ? " = " : " ≠ ") + n(p.y)], ans: "Punkt " + point(p.x, p.y) + (v === p.y ? " leży" : " nie leży") + " na wykresie." };
  };
  W["lin-zero"] = (p) => {
    const lines = [lin(p.a, p.b) + " = 0"];
    if (p.a !== 1) lines.push(lin(p.a, 0) + " = " + n(-p.b) + op(": " + par(p.a)));
    lines.push("x = " + q(H.fr(-p.b, p.a)));
    return { lines };
  };
  W["graph"] = (p) => {
    if (p.ask === "neg") return { kind: "gap", lines: ["f(x) &lt; 0 dla x ∈ " + T["graph"].explain(p).result] };
    const lo = p.lo != null ? p.lo : p.xs[0];
    const hi = p.hi != null ? p.hi : p.xs[p.xs.length - 1];
    let best = -Infinity;
    p.xs.forEach((x, i) => {
      if (x >= lo && x <= hi) best = Math.max(best, p.ys[i]);
    });
    return { kind: "gap", lines: ["największa wartość: " + n(best)] };
  };
  W["lin-par"] = (p) => {
    const m1 = (Math.abs(p.s) === 1 ? "" : Math.abs(p.s)) + "m";
    const cs = p.s < 0 ? n(p.p) + " " + M + " " + m1 : m1 + H.sg(p.p);
    const b = q(H.fr(-p.p, p.s));
    const lines = ["Funkcja maleje, gdy liczba przy x jest ujemna:", cs + " &lt; 0"];
    if (p.s !== 1) lines.push((p.s < 0 ? M : "") + m1 + " &lt; " + n(-p.p) + op(": " + par(p.s)));
    lines.push("m " + (p.s < 0 ? "&gt;" : "&lt;") + " " + b);
    return { lines, tip: p.s < 0 ? "Przy dzieleniu przez liczbę ujemną odwróć znak nierówności od razu w następnej linijce." : "" };
  };
  W["exp-solve"] = (p) => ({
    lines: ["n – szukana liczba " + (p.u === "godz" ? "godzin" : "lat"), p.s + " · " + p.q + sup("n") + " = " + p.s * p.q ** p.n + op(": " + p.s), p.q + sup("n") + " = " + p.q ** p.n, p.q + sup("n") + " = " + pw(p.q, p.n), "n = " + p.n],
    ans: "Po " + p.n + (p.u === "godz" ? " godzinach." : " latach."),
  });
  W["exp-eval"] = (p) => {
    const w = p.c - p.t / p.d;
    return { lines: ["T(" + p.t + ") = " + p.b + sup(p.c + " " + M + " " + p.t + "/" + p.d) + " + " + p.add + " = " + pw(p.b, w) + " + " + p.add + " = " + p.b ** w + " + " + p.add + " = " + (p.b ** w + p.add)] };
  };
  W["refl-pt"] = (p) => ({ lines: ["P = " + point(p.x, p.y), "P' = " + point(-p.x, -p.y)] });
  W["refl-circ"] = (p) => ({ lines: ["P = " + point(p.px, p.py) + ", więc P' = " + point(-p.px, -p.py), "S = " + point(p.cx, p.cy) + ", więc S' = " + point(-p.cx, -p.cy), "r' = r = " + p.r] });
  const sq = (v, l) => (v === 0 ? l + sup(2) : "(" + l + (v > 0 ? " " + M + " " + v : " + " + -v) + ")" + sup(2));
  const circ = (a, b, r) => sq(a, "x") + " + " + sq(b, "y") + " = " + r * r;
  W["circ-read"] = (p) => ({ lines: [circ(p.a, p.b, p.r), "(x " + M + " " + par(p.a) + ")" + sup(2) + " + (y " + M + " " + par(p.b) + ")" + sup(2) + " = " + p.r + sup(2), "S = " + point(p.a, p.b) + ", r = " + p.r] });
  W["circ-refl"] = (p) => ({ lines: [circ(p.a, p.b, p.r), "S = " + point(p.a, p.b) + ", r = " + p.r, "S' = " + point(-p.a, -p.b) + ", r' = " + p.r, circ(-p.a, -p.b, p.r)] });

  /* ---------- algebra ---------- */
  W["sm"] = (p) => {
    if (p.kind === "root") return { lines: ["(" + p.a + " + √" + p.r + ")" + sup(2) + " = " + pw(p.a, 2) + " + 2 · " + p.a + " · √" + p.r + " + (√" + p.r + ")" + sup(2), "= " + p.a * p.a + " + " + 2 * p.a + "√" + p.r + " + " + p.r + " = " + (p.a * p.a + p.r) + " + " + 2 * p.a + "√" + p.r] };
    const A = p.p === 1 ? "x" : p.p + "x";
    const A2 = p.p === 1 ? "x" + sup(2) : "(" + A + ")" + sup(2);
    const c = p.p * p.p;
    const m = 2 * p.p * p.q;
    if (p.kind === "dsq") return { lines: ["(" + lin(p.p, -p.q) + ")(" + lin(p.p, p.q) + ") = " + A2 + " " + M + " " + pw(p.q, 2) + " = " + poly([[c, 2], [-p.q * p.q, 0]])] };
    const s = p.kind === "sum" ? 1 : -1;
    return { lines: ["(" + lin(p.p, s * p.q) + ")" + sup(2) + " = " + A2 + (s > 0 ? " + " : " " + M + " ") + "2 · " + A + " · " + p.q + " + " + pw(p.q, 2), "= " + poly([[c, 2], [s * m, 1], [p.q * p.q, 0]])] };
  };
  const a2 = "a" + sup(2);
  const b2 = "b" + sup(2);
  const MUL = {
    sum: ["(a + b)" + sup(2) + " = (a + b)(a + b)", "= " + a2 + " + ab + ab + " + b2 + " = " + a2 + " + 2ab + " + b2],
    diff: ["(a " + M + " b)" + sup(2) + " = (a " + M + " b)(a " + M + " b)", "= " + a2 + " " + M + " ab " + M + " ab + " + b2 + " = " + a2 + " " + M + " 2ab + " + b2],
    dsq: ["(a " + M + " b)(a + b) = " + a2 + " + ab " + M + " ab " + M + " " + b2 + " = " + a2 + " " + M + " " + b2],
  };
  const TF = [
    ["sum", false],
    ["diff", false],
    ["dsq", true],
    ["sum", true],
    ["diff", true],
    ["diff", false],
    ["sum", false],
  ];
  W["sm-tf"] = (p) => ({ lines: MUL[TF[p.i][0]], ans: TF[p.i][1] ? "Wyszło to samo co w zadaniu, więc zdanie jest prawdziwe." : "Wyszło co innego niż w zadaniu, więc zdanie jest fałszywe." });
  W["pz"] = (p) => {
    const f = (x) => (x[0] === 1 && x[1] === 0 ? "x" : "(" + lin(x[0], -x[1]) + ")");
    const lines = [p.fs.map(f).join("") + " = 0", p.fs.map((x) => lin(x[0], -x[1]) + " = 0").join(LUB)];
    if (p.fs.some((x) => x[0] > 1)) lines.push(p.fs.map((x) => lin(x[0], 0) + " = " + n(x[1])).join(LUB));
    lines.push(p.fs.map((x) => "x = " + q(H.fr(x[1], x[0]))).join(LUB));
    return { lines };
  };
  W["quad"] = (p) => {
    const D = p.b * p.b - 4 * p.a * p.c;
    const ac = 4 * p.a * p.c;
    const lines = [
      poly([[p.a, 2], [p.b, 1], [p.c, 0]]) + " = 0",
      "a = " + n(p.a) + ", b = " + n(p.b) + ", c = " + n(p.c),
      "Δ = b" + sup(2) + " " + M + " 4ac",
      pt("Δ = " + par(p.b) + sup(2) + " " + M + " 4 · " + par(p.a) + " · " + par(p.c) + " = " + p.b * p.b + H.sg(-ac) + " = " + n(D), D > 0 ? "1 pkt" : ""),
    ];
    let ans;
    if (D < 0) {
      lines.push("Δ &lt; 0");
      ans = "Równanie nie ma rozwiązań.";
    } else if (D === 0) {
      const r = H.fr(-p.b, 2 * p.a);
      lines.push("Δ = 0, więc jest jedno rozwiązanie:");
      lines.push("x = " + fr(M + "b", "2a") + " = " + fr(n(-p.b), "2 · " + p.a) + " = " + q(r));
      ans = "Równanie ma jedno rozwiązanie: x = " + q(r) + ".";
    } else {
      const s = Math.sqrt(D);
      const root = (i, sg) => {
        const t = -p.b + sg * s;
        const f = H.fr(t, 2 * p.a);
        return "x" + sub(i) + " = " + fr(M + "b " + (sg < 0 ? M : "+") + " √Δ", "2a") + " = " + fr(n(-p.b) + " " + (sg < 0 ? M : "+") + " " + s, "2 · " + p.a) + " = " + fr(n(t), 2 * p.a) + " = " + q(f);
      };
      lines.push("√Δ = √" + D + " = " + s);
      lines.push("Δ &gt; 0, więc są dwa rozwiązania:");
      lines.push(root(1, -1));
      lines.push(pt(root(2, 1), "2 pkt"));
      ans = "Równanie ma dwa rozwiązania: x" + sub(1) + " = " + q(H.fr(-p.b - s, 2 * p.a)) + " i x" + sub(2) + " = " + q(H.fr(-p.b + s, 2 * p.a)) + ".";
    }
    return { kind: "open", lines, ans };
  };
  W["sys-add"] = (p) => {
    const s = p.x + p.y;
    const d = p.x - p.y;
    return { lines: ["x + y = " + s, "x " + M + " y = " + d, "Dodaję równania stronami:", "2x = " + (s + d) + op(": 2"), "x = " + p.x, p.x + " + y = " + s, "y = " + s + " " + M + " " + p.x + " = " + p.y], ans: "x = " + p.x + ", y = " + p.y };
  };
  const IT = { notes: ["n", "notesu"], dlugopis: ["d", "długopisu"], zeszyt: ["z", "zeszytu"], pisak: ["p", "pisaka"] };
  W["sys-build"] = (p) => {
    const A = IT[p.A];
    const B = IT[p.B];
    const k = (c, l) => (c === 1 ? l : c + l);
    const mA = p.more === "A";
    const hi = mA ? A : B;
    const lo = mA ? B : A;
    const kh = mA ? p.k1 : p.k2;
    const kl = mA ? p.k2 : p.k1;
    const K = p.k1 + p.k2;
    const v = (p.T - kh * p.d) / K;
    const inner = (kh === 1 ? "" : kh) + "(" + lo[0] + " + " + p.d + ")";
    return {
      lines: [
        A[0] + " – cena " + A[1] + " w zł",
        B[0] + " – cena " + B[1] + " w zł",
        k(p.k1, A[0]) + " + " + k(p.k2, B[0]) + " = " + p.T,
        hi[0] + " = " + lo[0] + " + " + p.d,
        "Jeśli trzeba też policzyć ceny, wstawiam drugie równanie do pierwszego:",
        inner + " + " + k(kl, lo[0]) + " = " + p.T,
        K + lo[0] + " + " + kh * p.d + " = " + p.T,
        K + lo[0] + " = " + n(p.T - kh * p.d) + op(": " + K),
        lo[0] + " = " + n(v),
        hi[0] + " = " + n(v) + " + " + p.d + " = " + n(v + p.d),
      ],
      tip: "Gdy zadanie pyta tylko, który układ pasuje, kończysz na czwartej linijce.",
    };
  };
  const zl = (v) => (Math.round(v * 100) / 100).toFixed(2).replace(".", ",") + " zł";
  W["units"] = (p) => {
    if (p.kind === "gr2zl") return { lines: ["1 zł = 100 gr", p.N + " gr = " + zl(p.N / 100)] };
    if (p.kind === "zl2gr") return { lines: ["1 zł = 100 gr", zl(p.X) + " = " + Math.round(p.X * 100) + " gr"] };
    if (p.kind === "mix") return { lines: [p.C + " gr = " + zl(p.C / 100), p.K + " · " + zl(p.C / 100) + " = " + zl((p.K * p.C) / 100), zl((p.K * p.C) / 100) + " + " + zl(p.H) + " = " + zl((p.K * p.C) / 100 + p.H)], ans: "Razem " + zl((p.K * p.C) / 100 + p.H) + "." };
    return { lines: ["h – liczba herbat, c – liczba cukierków", p.C + " gr = " + zl(p.C / 100), p.H + "h + " + n(p.C / 100) + "c = " + p.T], tip: "Wszystkie trzy liczby są w złotych. W groszach byłoby " + p.H * 100 + "h + " + p.C + "c = " + p.T * 100 + "." };
  };
  W["rec"] = (p) => {
    const lines = ["a" + sub(1) + " = " + n(p.a1)];
    for (let i = 2; i <= p.k; i++) lines.push("a" + sub(i) + " = a" + sub(i - 1) + H.sg(p.d) + " = " + n(p.a1 + (i - 2) * p.d) + H.sg(p.d) + " = " + n(p.a1 + (i - 1) * p.d));
    return { lines };
  };
  W["rec-n"] = (p) => {
    const lines = ["a" + sub(1) + " = " + n(p.a1)];
    let v = p.a1;
    for (let i = 1; i < p.k; i++) {
      const d = (p.m === 1 ? "" : p.m + " · ") + i + (p.c ? " + " + p.c : "");
      const w = v + p.m * i + p.c;
      lines.push("a" + sub(i + 1) + " = a" + sub(i) + " + " + d + " = " + n(v) + " + " + (p.m * i + p.c) + " = " + n(w));
      v = w;
    }
    return { lines };
  };
  W["geo"] = (p) => {
    const hi = p.lo * p.q * p.q;
    const x = Math.abs(p.lo * p.q);
    const a = (i) => "a" + sub(p.i + i);
    return {
      lines: ["(" + a(1) + ")" + sup(2) + " = " + a(0) + " · " + a(2), "(" + a(1) + ")" + sup(2) + " = " + par(p.lo) + " · " + par(hi) + " = " + x * x, a(1) + " = " + x + LUB + a(1) + " = " + M + x, "q &gt; 0, więc " + a(1) + " ma ten sam znak co " + a(0) + ":", a(1) + " = " + n(p.lo * p.q)],
    };
  };
  W["inst"] = (p) => {
    const X = (p.n - 1) * -p.r;
    const a = "2a" + sub(1);
    const A1 = p.S / p.n + X / 2;
    return {
      kind: "open",
      lines: [
        "Kolejne raty tworzą ciąg arytmetyczny.",
        "n = " + p.n + ", r = " + n(p.r) + ", S" + sub(p.n) + " = " + p.S,
        pt(fr(a + " + " + (p.n - 1) + " · " + par(p.r), "2") + " · " + p.n + " = " + p.S, "1 pkt"),
        fr(a + " " + M + " " + X, "2") + " · " + p.n + " = " + p.S,
        "(a" + sub(1) + " " + M + " " + n(X / 2) + ") · " + p.n + " = " + p.S + op(": " + p.n),
        "a" + sub(1) + " " + M + " " + n(X / 2) + " = " + n(p.S / p.n),
        "a" + sub(1) + " = " + n(p.S / p.n) + " + " + n(X / 2) + " = " + n(A1),
      ],
      ans: pt("Pierwsza rata jest równa " + n(A1) + " zł.", "2 pkt"),
    };
  };

  /* ---------- prawdopodobieństwo i geometria ---------- */
  W["prob"] = (p) => {
    const all = p.n * p.n;
    const set = Array.from({ length: p.n }, (_, i) => i + 1).join(", ");
    const lines = ["Ω – zbiór par (x, y), gdzie x, y ∈ {" + set + "}", pt("|Ω| = " + p.n + " · " + p.n + " = " + all, "1 pkt")];
    if (p.ask === "omega") return { kind: "open", lines };
    const ev = { sum: "suma liczb jest równa " + p.s, equal: "obie liczby są równe", div: "suma liczb jest dzielnikiem " + p.d, prod: "iloczyn liczb jest równy " + p.s }[p.ask];
    const list = [];
    for (let i = 1; i <= p.n; i++) for (let j = 1; j <= p.n; j++) if (p.ask === "sum" ? i + j === p.s : p.ask === "equal" ? i === j : p.ask === "div" ? p.d % (i + j) === 0 : i * j === p.s) list.push("(" + i + ", " + j + ")");
    const f = H.fr(list.length, all);
    lines.push("A – " + ev);
    lines.push("A = {" + list.join(", ") + "}");
    lines.push(pt("|A| = " + list.length, "2 pkt"));
    lines.push(pt("P(A) = " + fr("|A|", "|Ω|") + " = " + fr(list.length, all) + (f.d !== all ? " = " + q(f) : ""), "3 pkt"));
    return { kind: "open", lines };
  };
  W["tales"] = (p) => {
    const eq = (a, b, c, d) => fr(a, b) + " = " + fr(c, d);
    const seg = (s) => "|" + s + "|";
    if (p.v === "arm") {
      const P = p.ac * p.ad;
      return { lines: ["x = |AE|", "BD || CE, więc z twierdzenia Talesa:", eq(seg("AB"), seg("AC"), seg("AD"), seg("AE")), eq(p.ab, p.ac, p.ad, "x"), p.ab + "x = " + p.ac + " · " + p.ad, p.ab + "x = " + P + op(": " + p.ab), "x = " + n(P / p.ab)], ans: "|AE| = " + n(P / p.ab) };
    }
    const b = p.v === "par" ? { x: "BD", t: "ABD i ACE", big: "CE", u: "AB", w: "AC", B: p.ce, U: p.ab, Wd: p.ac } : { x: "AC", t: "SAC i SBD", big: "BD", u: "SA", w: "SB", B: p.bd, U: p.sa, Wd: p.sb };
    const P = b.B * b.U;
    return { lines: ["x = " + seg(b.x), "Trójkąty " + b.t + " są podobne (kąt–kąt–kąt), więc:", eq(seg(b.x), seg(b.big), seg(b.u), seg(b.w)), eq("x", b.B, b.U, b.Wd), b.Wd + "x = " + b.B + " · " + b.U, b.Wd + "x = " + P + op(": " + b.Wd), "x = " + n(P / b.Wd)], ans: seg(b.x) + " = " + n(P / b.Wd) };
  };
  W["tri"] = (p) => {
    const s = [p.a, p.b, p.c].sort((x, y) => x - y);
    if (s[0] + s[1] <= s[2]) return { kind: "open", lines: [s[0] + " + " + s[1] + " = " + (s[0] + s[1]), s[0] + s[1] + (s[0] + s[1] === s[2] ? " = " : " &lt; ") + s[2]], ans: "Dwa krótsze boki razem nie są dłuższe od najdłuższego, więc taki trójkąt nie istnieje." };
    const L = s[0] * s[0] + s[1] * s[1];
    const R = s[2] * s[2];
    const r = L === R ? " = " : L < R ? " &lt; " : " &gt; ";
    const name = L === R ? "prostokątny" : L < R ? "rozwartokątny" : "ostrokątny";
    const ob = L < R;
    return {
      kind: "open",
      lines: ["Najdłuższy bok ma długość " + s[2] + ", więc największy kąt leży naprzeciw tego boku.", pw(s[0], 2) + " + " + pw(s[1], 2) + " = " + s[0] * s[0] + " + " + s[1] * s[1] + " = " + L, pt(pw(s[2], 2) + " = " + R, ob ? "1 pkt" : ""), L + r + R],
      ans: pt("Ponieważ " + pw(s[0], 2) + " + " + pw(s[1], 2) + r + pw(s[2], 2) + ", to trójkąt jest " + name + ".", ob ? "2 pkt" : ""),
      tip: "W zadaniu „wykaż, że” na końcu dopisz: co należało wykazać.",
    };
  };
  W["vol"] = (p) => {
    const f = H.fr(p.kn, p.kd);
    const f3 = H.fr(p.kn ** 3, p.kd ** 3);
    const pi = p.pi ? "π" : "";
    const V = (p.V * p.kn ** 3) / p.kd ** 3;
    const k = f.d === 1 ? pw(f.n, 3) : "(" + q(f) + ")" + sup(3);
    return { lines: ["k = " + q(f) + ", V" + sub(1) + " = " + p.V + pi, "V" + sub(2) + " = k" + sup(3) + " · V" + sub(1) + " = " + k + " · " + p.V + pi, "= " + q(f3) + " · " + p.V + pi + " = " + n(V) + pi] };
  };
  W["pyr"] = (p) => ({
    kind: "gap",
    lines: [{ edge: "∢SAO – kąt nachylenia krawędzi bocznej do podstawy", face: "∢SMO – kąt nachylenia ściany bocznej do podstawy", apex: "∢ASB – kąt w ścianie bocznej, nie jest nachyleniem do podstawy", faceEdge: "∢SAB – kąt w ścianie bocznej, nie jest nachyleniem do podstawy" }[p.w]],
  });

  /* ---------- wyświetlanie ---------- */
  const INTRO = {
    open: "Piszesz w arkuszu pod zadaniem, jedna myśl w jednej linijce. Na marginesie jest, ile punktów dawał zapis do tego miejsca według klucza do arkusza przykładowego CKE.",
    gap: "Takie zadanie nie wymaga obliczeń. W arkuszu przykładowym wpisywało się samą odpowiedź w wykropkowane miejsce.",
    closed: "Ten zapis zwykle robisz w brudnopisie i zaznaczasz odpowiedź. Jeśli w poleceniu jest „Zapisz obliczenia”, przepisz go do arkusza.",
  };
  const line = (l, cls) => {
    const o = typeof l === "string" ? { t: l, p: "" } : l;
    return '<div class="pl' + (cls || "") + '"><span class="pl-t">' + o.t + "</span>" + (o.p ? '<span class="pl-p">' + o.p + "</span>" : "") + "</div>";
  };
  C.paper = (skill) => {
    const f = skill && W[skill.type];
    if (!f) return null;
    try {
      return f(skill.p);
    } catch (err) {
      if (window.console) console.error("COACH paper", skill, err);
      return null;
    }
  };
  const sheet = (w) => '<div class="paper">' + w.lines.map((l) => line(l)).join("") + (w.ans ? line(typeof w.ans === "string" ? "Odp. " + w.ans : { t: "Odp. " + w.ans.t, p: w.ans.p }, " pl-ans") : "") + "</div>";
  C.renderPaper = (skill) => {
    const w = C.paper(skill);
    if (!w) return "";
    const pts = w.lines.concat(w.ans || []).some((l) => l.p);
    const intro = w.kind === "open" && !pts ? "Piszesz w arkuszu pod zadaniem, jedna myśl w jednej linijce." : INTRO[w.kind || "closed"];
    return '<section class="aid"><h4>Na kartce</h4><p class="paper-intro">' + intro + "</p>" + sheet(w) + (w.tip ? "<p>" + w.tip + "</p>" : "") + "</section>";
  };
  const aids = C.renderAids;
  C.renderAids = (skill) => aids(skill).replace('<div class="aids">', '<div class="aids">' + C.renderPaper(skill));

  /* ---------- rozdział w poradniku ---------- */
  C.paperGuideHtml = () =>
    '<section class="block"><h2>Jak rozpisać zadanie na kartce</h2>' +
    "<h3>Gdzie pisać</h3><p>Zadanie zamknięte liczysz w brudnopisie i zaznaczasz odpowiedź. Brudnopis nie jest oceniany. Zadanie otwarte rozwiązujesz w arkuszu, w miejscu pod treścią. Piszesz czarnym długopisem. Korektora nie wolno używać, pomyłkę wyraźnie przekreśl.</p>" +
    '<h3>Kolejność</h3><ol class="coach-steps"><li>Wypisz dane z literami, np. a = 2, b = 5, c = ' + M + "3.</li><li>Przepisz wzór z karty.</li><li>Zapisz go jeszcze raz z liczbami. Liczbę ujemną bierz w nawias.</li><li>Przekształcaj po jednym kroku w linijce.</li><li>Napisz odpowiedź całym zdaniem, z jednostką, jeśli jest w treści.</li></ol>" +
    "<h3>Przykład: równanie 2x² + 5x " + M + " 3 = 0</h3>" + sheet(W["quad"]({ a: 2, b: 5, c: -3 })) +
    "<h3>Znak równości</h3><p>Między dwiema stronami znaku = musi stać to samo. Równanie przekształcaj w nowej linijce, a nie dalej w tej samej.</p>" +
    '<div class="paper-pair"><div><p><strong>Źle</strong></p><div class="paper paper-bad">' + line("2x = 8 : 2 = 4") + "</div></div><div><p><strong>Dobrze</strong></p>" + sheet({ lines: ["2x = 8" + op(": 2"), "x = 4"] }) + "</div></div>" +
    "<p>Kreska z działaniem po prawej (| : 2) mówi, co robisz z obiema stronami równania.</p>" +
    "<h3>Gdy nie umiesz dokończyć</h3><p>Zapisz tyle, ile wiesz. W arkuszu przykładowym 1 punkt dawało już samo:</p>" +
    '<ul class="cases"><li>poprawnie policzona delta;</li><li>|Ω| albo |A| w prawdopodobieństwie;</li><li>zapisanie, że raty tworzą ciąg arytmetyczny, razem z poprawnym równaniem.</li></ul>' +
    "<p>Inny sposób niż w kluczu też dostaje pełną liczbę punktów, jeśli jest poprawny.</p></section>";
})();
