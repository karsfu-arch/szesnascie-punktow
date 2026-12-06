/* Pomocnik po złej odpowiedzi: wyjaśnienia krok po kroku z rysunkiem i podobne przykłady.
   Każdy typ zadania ma:
     explain(p) -> { fig, cap, steps: [html], result, tip }
     gen()      -> p (losowe parametry)
     ask(p)     -> { prompt, fig?, correct: html, wrong: [{ html, why }] }            */
(function () {
  "use strict";
  const C = (window.COACH = window.COACH || {});
  const T = (C.types = C.types || {});
  const MINUS = "−";
  const H = (C.h = {});

  H.MINUS = MINUS;
  H.ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  H.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  H.shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  };
  H.gcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  };
  H.esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* liczby: minus jako znak typograficzny, przecinek dziesiętny */
  H.num = (x) => {
    if (typeof x !== "number") return String(x);
    const neg = x < -1e-12;
    const v = Math.abs(x);
    const s = Number.isInteger(v) ? String(v) : String(Math.round(v * 1000) / 1000).replace(".", ",");
    return (neg ? MINUS : "") + s;
  };
  H.par = (x) => (x < 0 ? "(" + H.num(x) + ")" : H.num(x));
  H.sg = (x) => (x < 0 ? " " + MINUS + " " + H.num(-x) : " + " + H.num(x));

  /* ułamki */
  H.fr = (n, d) => {
    if (d < 0) {
      n = -n;
      d = -d;
    }
    const g = H.gcd(n, d);
    return { n: n / g, d: d / g };
  };
  H.frs = (f) => (f.d === 1 ? H.num(f.n) : (f.n < 0 ? MINUS : "") + Math.abs(f.n) + "/" + f.d);
  H.frv = (f) => f.n / f.d;
  H.frEq = (a, b) => a.n * b.d === b.n * a.d;

  /* wielomiany: terms = [[współczynnik, potęga], ...] */
  H.poly = (terms, v) => {
    v = v || "x";
    let out = "";
    terms.forEach(function (t) {
      const c = t[0];
      const p = t[1];
      if (c === 0) return;
      const abs = Math.abs(c);
      const coef = p === 0 ? H.num(abs) : abs === 1 ? "" : H.num(abs);
      const body = coef + (p === 0 ? "" : v + (p > 1 ? "<sup>" + p + "</sup>" : ""));
      if (!out) out = (c < 0 ? MINUS : "") + body;
      else out += (c < 0 ? " " + MINUS + " " : " + ") + body;
    });
    return out || "0";
  };
  H.lin = (a, b, v) => H.poly([[a, 1], [b, 0]], v);
  H.sup = (e) => "<sup>" + e + "</sup>";
  H.pw = (b, e) => (b < 0 ? "(" + H.num(b) + ")" : H.num(b)) + "<sup>" + e + "</sup>";
  H.pl = (n, one, few, many) => {
    const a = Math.abs(n);
    if (a === 1) return one;
    const l = a % 10;
    const t = a % 100;
    if (l >= 2 && l <= 4 && (t < 12 || t > 14)) return few;
    return many;
  };
  H.cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* zestaw odpowiedzi: poprawna + do 3 różnych błędnych, wymieszane */
  H.norm = (s) => String(s).replace(/\s+/g, " ").trim();
  H.mk = (correct, wrong) => {
    const seen = new Set([H.norm(correct)]);
    const list = [{ html: correct, correct: true, why: "" }];
    (wrong || []).forEach(function (w) {
      if (!w || w.html == null || list.length >= 4) return;
      const k = H.norm(w.html);
      if (seen.has(k)) return;
      seen.add(k);
      list.push({ html: w.html, correct: false, why: w.why || "" });
    });
    H.shuffle(list);
    list.forEach((c, i) => (c.id = "p" + i));
    return list;
  };

  /* ---------- rysunki SVG ---------- */
  const S = (C.svg = {});
  let svgN = 0;
  const r1 = (v) => Math.round(v * 10) / 10;
  S.r = r1;

  S.open = (w, h, label) => {
    svgN += 1;
    S.ah = "cah" + svgN;
    return (
      '<svg class="figure coach-fig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + H.esc(label || "Rysunek") + '">' +
      '<defs><marker id="' + S.ah + '" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="ah"/></marker>' +
      '<marker id="' + S.ah + 'w" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="ahw"/></marker></defs>'
    );
  };
  S.close = () => "</svg>";

  /* tekst z obsługą <sup> i <sub> z opisu html */
  S.parts = (str) => {
    const out = [];
    const re = /<(sup|sub)>(.*?)<\/\1>/g;
    let last = 0;
    let m;
    str = String(str);
    while ((m = re.exec(str))) {
      if (m.index > last) out.push({ t: str.slice(last, m.index) });
      out.push({ t: m[2], k: m[1] });
      last = re.lastIndex;
    }
    if (last < str.length) out.push({ t: str.slice(last) });
    return out;
  };
  S.t = (x, y, str, cls, anchor) => {
    const parts = S.parts(str);
    let inner = "";
    let shift = 0;
    parts.forEach(function (pt) {
      if (pt.k === "sup" || pt.k === "sub") {
        const want = pt.k === "sup" ? -7 : 4;
        inner += '<tspan dy="' + (want - shift) + '" font-size="0.72em">' + pt.t + "</tspan>";
        shift = want;
      } else {
        inner += shift ? '<tspan dy="' + -shift + '">' + pt.t + "</tspan>" : "<tspan>" + pt.t + "</tspan>";
        shift = 0;
      }
    });
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || "middle") + '"' + (cls ? ' class="' + cls + '"' : "") + ">" + inner + "</text>";
  };
  S.l = (x1, y1, x2, y2, cls) =>
    '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" class="' + (cls || "ax") + '"/>';
  S.a = (x1, y1, x2, y2, cls, white) =>
    '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" class="' + (cls || "arr") + '" marker-end="url(#' + S.ah + (white ? "w" : "") + ')"/>';
  S.rect = (x, y, w, h, cls, rx) =>
    '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx == null ? 6 : rx) + '" class="' + (cls || "box") + '"/>';
  S.c = (x, y, rr, cls) => '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + rr + '" class="' + (cls || "pt") + '"/>';
  S.p = (d, cls, arrow) => '<path d="' + d + '" class="' + (cls || "ln") + '"' + (arrow ? ' marker-end="url(#' + S.ah + ')"' : "") + "/>";
  S.poly = (pts, cls) => '<polyline points="' + pts.map((q) => r1(q[0]) + "," + r1(q[1])).join(" ") + '" class="' + (cls || "ln") + '"/>';
  S.polygon = (pts, cls) => '<polygon points="' + pts.map((q) => r1(q[0]) + "," + r1(q[1])).join(" ") + '" class="' + (cls || "fill-soft") + '"/>';
  /* przybliżona szerokość napisu w pikselach rysunku */
  S.textW = (str, cls) => {
    const plain = String(str).replace(/<sup>.*?<\/sup>|<sub>.*?<\/sub>/g, "x").replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "x");
    const per = /\bxs\b/.test(cls || "") ? 6.6 : /\bs\b/.test(cls || "") ? 7.7 : /\blg\b/.test(cls || "") ? 13 : 8.8;
    return plain.length * per * (/\bb\b/.test(cls || "") ? 1.05 : 1);
  };
  /* środek napisu przesunięty tak, żeby mieścił się w szerokości W */
  S.fit = (x, str, W, cls) => {
    const half = S.textW(str, cls) / 2 + 6;
    return Math.max(half, Math.min(W - half, x));
  };
  /* napis na białej plakietce (czytelny także na liniach i podziałce) */
  S.tag = (x, y, str, cls, W) => {
    const cx = W ? S.fit(x, str, W, cls) : x;
    const w = S.textW(str, cls) + 10;
    const h = /\bxs\b/.test(cls || "") ? 16 : 19;
    return S.rect(cx - w / 2, y - h + 5, w, h, "tagbg", 5) + S.t(cx, y, str, cls);
  };
  /* prostokąt z tekstem na środku */
  S.tile = (x, y, w, h, str, cls, tcls) => S.rect(x, y, w, h, cls || "box") + S.t(x + w / 2, y + h / 2 + 5, str, tcls || "s b");
  /* klamra pod odcinkiem od x1 do x2 */
  S.brace = (x1, x2, y, label, cls) =>
    S.p("M" + r1(x1) + "," + r1(y) + " v6 H" + r1(x2) + " v-6", "brace") + (label ? S.t((x1 + x2) / 2, y + 22, label, cls || "s m") : "");
  /* łuk nad odcinkiem (skok na osi) */
  S.hop = (x1, x2, y, h, cls, arrow) => {
    const mx = (x1 + x2) / 2;
    return S.p("M" + r1(x1) + "," + r1(y) + " Q" + r1(mx) + "," + r1(y - h * 2) + " " + r1(x2) + "," + r1(y), cls || "hop", arrow !== false);
  };
  /* łuk kąta przy wierzchołku V między kierunkami do P i Q */
  S.angle = (V, P, Q, rad, cls) => {
    const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]);
    const a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0]);
    let d = a2 - a1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const sx = V[0] + rad * Math.cos(a1);
    const sy = V[1] + rad * Math.sin(a1);
    const ex = V[0] + rad * Math.cos(a1 + d);
    const ey = V[1] + rad * Math.sin(a1 + d);
    const sweep = d > 0 ? 1 : 0;
    return (
      '<path d="M' + r1(V[0]) + "," + r1(V[1]) + " L" + r1(sx) + "," + r1(sy) + " A" + rad + "," + rad + " 0 0 " + sweep + " " + r1(ex) + "," + r1(ey) + ' Z" class="' + (cls || "angle") + '"/>'
    );
  };

  /* oś liczbowa */
  S.axis = (o) => {
    const W = o.W || 360;
    const pad = o.pad == null ? 26 : o.pad;
    const y = o.y;
    const min = o.min;
    const max = o.max;
    const u = (W - 2 * pad) / (max - min);
    const X = (v) => pad + (v - min) * u;
    const span = max - min;
    const every = span <= 14 ? 1 : span <= 28 ? 2 : 5;
    let svg = S.l(pad - 12, y, W - pad + 12, y, "ax");
    svg += S.a(W - pad + 4, y, W - pad + 14, y, "ax");
    for (let v = Math.ceil(min); v <= max; v++) {
      const big = v % every === 0;
      svg += S.l(X(v), y - (big ? 6 : 3), X(v), y + (big ? 6 : 3), v === 0 ? "ax0" : "tk");
      if (big && o.labels !== false) svg += S.t(X(v), y + 22, H.num(v), v === 0 ? "s b" : "s m");
    }
    return { X, u, svg };
  };

  /* układ współrzędnych z kratką */
  S.plane = (o) => {
    const W = o.W || 340;
    const Hh = o.H || 280;
    const pad = o.pad == null ? 22 : o.pad;
    let ux = (W - 2 * pad) / (o.xmax - o.xmin);
    let uy = (Hh - 2 * pad) / (o.ymax - o.ymin);
    if (o.equal !== false) ux = uy = Math.min(ux, uy);
    const offx = (W - ux * (o.xmax - o.xmin)) / 2;
    const offy = (Hh - uy * (o.ymax - o.ymin)) / 2;
    const X = (x) => offx + (x - o.xmin) * ux;
    const Y = (y) => Hh - offy - (y - o.ymin) * uy;
    const ystep = o.ystep || (o.ymax - o.ymin > 16 ? (o.ymax - o.ymin > 40 ? 10 : 5) : 1);
    const xstep = o.xstep || (o.xmax - o.xmin > 16 ? 5 : 1);
    let svg = "";
    for (let x = Math.ceil(o.xmin / xstep) * xstep; x <= o.xmax; x += xstep) svg += S.l(X(x), Y(o.ymin), X(x), Y(o.ymax), "grid");
    for (let y = Math.ceil(o.ymin / ystep) * ystep; y <= o.ymax; y += ystep) svg += S.l(X(o.xmin), Y(y), X(o.xmax), Y(y), "grid");
    const ax0 = o.ymin <= 0 && o.ymax >= 0 ? Y(0) : Y(o.ymin);
    const ay0 = o.xmin <= 0 && o.xmax >= 0 ? X(0) : X(o.xmin);
    svg += S.l(X(o.xmin) - 6, ax0, X(o.xmax) + 2, ax0, "ax");
    svg += S.a(X(o.xmax) - 2, ax0, X(o.xmax) + 10, ax0, "ax");
    svg += S.l(ay0, Y(o.ymin) + 6, ay0, Y(o.ymax) - 2, "ax");
    svg += S.a(ay0, Y(o.ymax) + 2, ay0, Y(o.ymax) - 10, "ax");
    svg += S.t(X(o.xmax) + 6, ax0 - 8, "x", "s m");
    svg += S.t(ay0 + 10, Y(o.ymax) - 2, "y", "s m", "start");
    if (o.labels !== false) {
      const xl = ux * xstep < 24 ? 2 * xstep : xstep;
      for (let x = Math.ceil(o.xmin / xl) * xl; x <= o.xmax; x += xl) {
        if (x === 0) continue;
        svg += S.t(X(x), ax0 + 16, H.num(x), "xs m");
      }
      const yl = uy * ystep < 15 ? 2 * ystep : ystep;
      for (let y = Math.ceil(o.ymin / yl) * yl; y <= o.ymax; y += yl) {
        if (y === 0) continue;
        if (y === -yl && uy * yl < 30 && o.xmin <= -xstep) continue;
        svg += S.t(ay0 - 6, Y(y) + 4, H.num(y), "xs m", "end");
      }
    }
    return { X, Y, ux, uy, svg };
  };

  /* ---------- API dla aplikacji ---------- */
  C.has = (type) => !!(type && T[type]);

  C.explain = (skill) => {
    const t = skill && T[skill.type];
    if (!t) return null;
    try {
      return t.explain(skill.p);
    } catch (err) {
      if (window.console) console.error("COACH explain", skill, err);
      return null;
    }
  };

  C.render = (skill) => {
    const ex = C.explain(skill);
    if (!ex) return "";
    const fig = ex.fig
      ? '<figure class="coach-figure">' + ex.fig + (ex.cap ? "<figcaption>" + ex.cap + "</figcaption>" : "") + "</figure>"
      : "";
    const steps = '<ol class="coach-steps">' + ex.steps.map((s) => "<li>" + s + "</li>").join("") + "</ol>";
    const result = ex.result ? '<p class="coach-result"><strong>Wynik:</strong> ' + ex.result + "</p>" : "";
    const tip = ex.tip ? '<p class="coach-tip"><strong>Zapamiętaj.</strong> ' + ex.tip + "</p>" : "";
    return '<div class="coach-body">' + fig + steps + result + tip + "</div>";
  };

  C.practice = (type) => {
    const t = T[type];
    if (!t || !t.gen || !t.ask) return null;
    for (let tries = 0; tries < 20; tries++) {
      try {
        const p = t.gen();
        const q = t.ask(p);
        const choices = H.mk(q.correct, q.wrong);
        if (choices.length < 2) continue;
        return { skill: { type: type, p: p }, prompt: q.prompt, fig: q.fig || "", choices: choices };
      } catch (err) {
        if (window.console) console.error("COACH practice", type, err);
      }
    }
    return null;
  };
})();
