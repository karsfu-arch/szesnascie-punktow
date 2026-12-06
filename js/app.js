(function () {
  const KEY = "ekstern-bs2-matematyka-v1";
  const app = document.querySelector("#app");
  const progressLabel = document.querySelector("#progress-label");
  const progressBar = document.querySelector("#progress-bar");
  const lessons = Array.isArray(window.LESSONS) ? window.LESSONS.slice() : [];
  const courseOrder = Array.isArray(window.COURSE_ORDER) ? window.COURSE_ORDER : [];
  lessons.sort((a, b) => {
    const ia = courseOrder.indexOf(a.id);
    const ib = courseOrder.indexOf(b.id);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  const run = {};
  const player = new Audio();
  let speakingButton = null;
  let speakingKind = null;
  let advanceTimer = null;
  const ROUTE = /^#\/lekcja\/(\d+)(\/od-zera)?$/;

  function loadDone() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "{}");
      const done = Array.isArray(data.done) ? data.done.map(Number).filter((n) => n >= 1 && n <= 9) : [];
      return Array.from(new Set(done));
    } catch (err) {
      return [];
    }
  }

  function saveDone(done) {
    localStorage.setItem(KEY, JSON.stringify({ done: done }));
  }

  let done = loadDone();

  function audioSrc(lesson, kind) {
    const n = String(lesson.id).padStart(2, "0");
    return "audio/" + n + (kind === "why" ? "-po-co.mp3" : "-od-zera.mp3");
  }

  function voiceNote(button, text) {
    const holder = button.closest(".step-card, .block");
    const note = (holder && holder.querySelector("[data-voice-note]")) || app.querySelector("[data-voice-note]");
    if (!note) return;
    note.hidden = false;
    note.textContent = text;
  }

  function resetSpeakButton(button) {
    if (!button) return;
    button.textContent = "Posłuchaj";
    button.setAttribute("aria-pressed", "false");
  }

  function stopAudio() {
    player.onended = null;
    player.onerror = null;
    player.pause();
    player.removeAttribute("src");
    player.load();
    resetSpeakButton(speakingButton);
    speakingButton = null;
    speakingKind = null;
  }

  function speak(lesson, kind, button) {
    if (speakingButton === button) {
      stopAudio();
      return;
    }
    stopAudio();
    const note = button.closest(".step-card") && button.closest(".step-card").querySelector("[data-voice-note]");
    if (note) note.hidden = true;
    speakingButton = button;
    speakingKind = kind;
    button.textContent = "Stop";
    button.setAttribute("aria-pressed", "true");
    player.src = audioSrc(lesson, kind);
    player.onended = () => {
      if (speakingButton === button) stopAudio();
    };
    player.onerror = () => {
      if (speakingButton === button) stopAudio();
      voiceNote(button, "Brak nagrania.");
    };
    const started = player.play();
    if (started && typeof started.catch === "function") {
      started.catch(() => {
        if (speakingButton === button) stopAudio();
        voiceNote(button, "Brak nagrania.");
      });
    }
  }

  function updateChrome() {
    const count = done.length;
    progressLabel.textContent = count === 9 ? "9 z 9 lekcji" : count + " z 9 lekcji";
    progressBar.style.width = (count / 9) * 100 + "%";
  }

  function nextId() {
    const found = lessons.find((lesson) => done.indexOf(lesson.id) === -1);
    return found ? found.id : null;
  }

  function lessonById(id) {
    return lessons.find((lesson) => lesson.id === id) || null;
  }

  function runState(id) {
    if (!run[id]) run[id] = { i: 0, pick: {}, shown: {}, draft: {}, boxHint: {}, practice: {} };
    const state = run[id];
    state.shown = state.shown || {};
    state.draft = state.draft || {};
    state.boxHint = state.boxHint || {};
    state.practice = state.practice || {};
    return state;
  }

  /* ---------- pomocnik: wyjaśnienie i podobne przykłady ---------- */
  const coach = window.COACH || null;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hasCoach(item) {
    return !!(coach && item && item.skill && coach.has(item.skill.type));
  }

  function smoothTo(el, block) {
    if (!el || !el.scrollIntoView) return;
    try {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: block || "start" });
    } catch (err) {
      el.scrollIntoView();
    }
  }

  function ensurePractice(item, state) {
    if (!hasCoach(item) || state.practice[item.id]) return;
    const prob = coach.practice(item.skill.type);
    if (prob) state.practice[item.id] = { prob: prob, picked: null, count: 1, good: 0, done: 0 };
  }

  function coachHtml(item, pickedHtml) {
    const fix = item.fix ? `<p class="fix no" role="status">${escapeHtml(item.fix)}</p>` : "";
    if (!hasCoach(item)) return fix;
    return `${fix}
      <section class="coach-panel" data-coach-panel aria-label="Wyjaśnienie krok po kroku">
        <h3 class="coach-title">Wyjaśnienie krok po kroku</h3>
        ${pickedHtml ? `<p class="coach-picked">Twoja odpowiedź: <span>${pickedHtml}</span>. Zobacz, jak dojść do wyniku.</p>` : ""}
        ${coach.render(item.skill)}
        <p class="coach-next">Wróć wyżej i wybierz poprawną odpowiedź. Niżej przećwiczysz ten sam typ zadania na nowych liczbach.</p>
      </section>`;
  }

  function practiceHtml(item, state) {
    if (!hasCoach(item)) return "";
    const pr = state.practice[item.id];
    if (!pr || !pr.prob) return "";
    const prob = pr.prob;
    const picked = pr.picked ? prob.choices.find((c) => c.id === pr.picked) : null;
    const buttons = prob.choices
      .map((c) => {
        const cls = ["choice"];
        if (picked && c.correct) cls.push("is-correct");
        if (picked && !c.correct && c.id === picked.id) cls.push("is-wrong");
        return `<button type="button" class="${cls.join(" ")}" data-pchoice="${c.id}"${picked ? " disabled" : ""}>${c.html}</button>`;
      })
      .join("");
    let fb = "";
    if (picked && picked.correct) {
      fb = `<p class="fix ok" role="status">Dobrze! Ten typ już Ci wychodzi.</p>
        <details class="coach-more"><summary>Pokaż całe rozwiązanie</summary>${coach.render(prob.skill)}</details>`;
    } else if (picked) {
      fb = `<p class="fix no" role="status">${picked.why || "To nie ta odpowiedź."}</p>
        <section class="coach-panel coach-panel--practice" data-ppanel aria-label="Rozwiązanie podobnego przykładu">
          <h3 class="coach-title">Rozwiązanie tego przykładu</h3>
          ${coach.render(prob.skill)}
        </section>`;
    }
    const actions = picked
      ? `<div class="practice-actions">
          <button type="button" class="btn" data-pnext>Kolejny podobny</button>
          <button type="button" class="btn btn-ghost" data-pback>Wróć do zadania</button>
        </div>`
      : "";
    const prompt = /^\s*</.test(prob.prompt) ? prob.prompt : `<p>${prob.prompt}</p>`;
    return `<section class="practice" data-practice aria-label="Podobny przykład">
      <div class="practice-head">
        <h3>Podobny przykład ${pr.count}</h3>
        ${pr.done ? `<span class="practice-score">dobrze: ${pr.good} z ${pr.done}</span>` : ""}
      </div>
      ${prob.fig ? `<figure class="practice-fig">${prob.fig}</figure>` : ""}
      <div class="q-prompt">${prompt}</div>
      <div class="choices">${buttons}</div>
      ${fb}
      ${actions}
    </section>`;
  }

  function canon(value) {
    return String(value || "").trim().replace(/\s+/g, "").replace(/−/g, "-").replace(/,/g, ".");
  }

  function blankOk(blank, raw) {
    const got = canon(raw);
    return (blank.accept || []).some((item) => canon(item) === got);
  }

  function blankWhy(blank, raw) {
    const got = String(raw || "").trim() || "nic";
    return String(blank.why || "").replaceAll("{got}", got);
  }

  function pathOf(lesson) {
    return (lesson.steps || []).slice();
  }

  function laterLesson(lesson) {
    const index = lessons.findIndex((item) => item.id === lesson.id);
    return index >= 0 ? lessons[index + 1] || null : null;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function homeHtml() {
    const first = lessons[0];
    const rows = lessons
      .map((lesson) => {
        const finished = done.indexOf(lesson.id) !== -1;
        return `<a class="course-link${finished ? " is-done" : ""}" href="#/lekcja/${lesson.id}/od-zera">${escapeHtml(lesson.title)}</a>`;
      })
      .join("");
    const start = first
      ? `<a class="btn" href="#/lekcja/${first.id}/od-zera">${escapeHtml(first.title)}</a>`
      : "";
    return `<div class="wrap">
      <section class="hero" id="cel">
        <p class="course-name">Szesnaście punktów</p>
        <h1 class="hero-score"><span class="num">16</span><span class="of">/ 40</span></h1>
        <p class="pass-line">Zaliczenie od 12.</p>
        <div class="actions">${start}</div>
      </section>
      <nav class="course-list" aria-label="Kolejność lekcji">${rows}</nav>
      ${coach && coach.guideHtml ? `<p class="guide-link"><a href="#/poradnik">Poradnik: kartka, karta wzorów i kalkulator</a></p>` : ""}
    </div>`;
  }

  function choiceButtons(item, state) {
    const selected = state.pick[item.id] || "";
    return (item.choices || [])
      .map((choice) => {
        const classes = ["choice"];
        if (selected === choice.id && choice.correct) classes.push("is-correct");
        if (selected === choice.id && !choice.correct) classes.push("is-wrong");
        return `<button type="button" class="${classes.join(" ")}" data-choice="${choice.id}">${choice.html}</button>`;
      })
      .join("");
  }

  function afterHtml(item, practiceButton) {
    return `<div class="after">
      <p class="how">${escapeHtml(item.how || "")}</p>
      <p class="demo">${escapeHtml(item.demo || "")}</p>
      <div class="after-actions">
        <button type="button" class="btn" data-next>Dalej</button>
        ${practiceButton ? `<button type="button" class="btn btn-ghost" data-popen>Podobny przykład</button>` : ""}
      </div>
      ${hasCoach(item) && coach.renderAids ? `<details class="aids-more"><summary>Jak to rozpisać na kartce, z kartą wzorów i kalkulatorem</summary>${coach.renderAids(item.skill)}</details>` : ""}
    </div>`;
  }

  function writeHtml(item, state) {
    const draft = state.draft[item.id] || {};
    const hints = state.boxHint[item.id] || {};
    const shown = !!state.shown[item.id];
    const fields = (item.blanks || []).map((blank) => {
      const value = draft[blank.id] || "";
      const hint = hints[blank.id] || "";
      return `<label class="blank">
        <span>${escapeHtml(blank.label || "")}</span>
        <input name="${escapeHtml(blank.id)}" inputmode="text" autocomplete="off" value="${escapeHtml(value)}"${shown ? " disabled" : ""}${hint ? ' class="is-wrong"' : ""}>
        ${hint ? `<p class="fix no">${escapeHtml(hint)}</p>` : ""}
      </label>`;
    }).join("");
    const task = String(item.prompt || "").indexOf("<") === -1 ? `<p>${escapeHtml(item.prompt || "")}</p>` : item.prompt;
    return `<article class="step-card" data-step="${item.id}">
      <p class="say">${escapeHtml(item.say || "")}</p>
      <div class="q-prompt">${task}</div>
      <form class="blanks" data-write>
        ${fields}
        ${shown ? "" : `<button type="submit" class="btn">Sprawdź</button>`}
      </form>
      ${shown ? afterHtml(item, hasCoach(item) && !state.practice[item.id]) : Object.keys(hints).length ? coachHtml(item, "") : ""}
      ${practiceHtml(item, state)}
    </article>`;
  }

  function stepHtml(lesson, item) {
    const state = runState(lesson.id);
    if (item.kind === "write") return writeHtml(item, state);
    const selected = (item.choices || []).find((choice) => choice.id === state.pick[item.id]) || null;
    let feedback = "";
    if (selected && selected.correct) feedback = afterHtml(item, hasCoach(item) && !state.practice[item.id]) + practiceHtml(item, state);
    else if (selected) feedback = coachHtml(item, selected.html) + practiceHtml(item, state);
    const task = String(item.prompt || "").indexOf("<") === -1 ? `<p>${escapeHtml(item.prompt || "")}</p>` : item.prompt;
    return `<article class="step-card" data-step="${item.id}">
      <p class="say">${escapeHtml(item.say || "")}</p>
      ${item.figure || ""}
      <div class="q-prompt">${task}</div>
      <div class="choices">${choiceButtons(item, state)}</div>
      ${feedback}
    </article>`;
  }

  function doneHtml(lesson) {
    const next = laterLesson(lesson);
    const nextLink = next
      ? `<a class="btn" href="#/lekcja/${next.id}/od-zera">${escapeHtml(next.title)}</a>`
      : `<a class="btn" href="#/">Kurs</a>`;
    return `<article class="step-card"><p class="say">Koniec lekcji.</p><div class="actions">${nextLink}</div></article>`;
  }

  function lessonHtml(lesson) {
    const path = pathOf(lesson);
    const state = runState(lesson.id);
    const body = !path.length
      ? `<p class="empty">Ta lekcja nie ma kart.</p>`
      : state.i >= path.length
        ? doneHtml(lesson)
        : stepHtml(lesson, path[state.i]);
    const place = path.length ? Math.min(state.i + 1, path.length) + " z " + path.length : "";
    return `<div class="wrap course-run">
      <div class="run-bar">
        <a class="back-link" href="#/lekcja/${lesson.id}/od-zera">← Od zera</a>
        <p class="run-place">${escapeHtml(lesson.title)}${place ? " · " + place : ""}</p>
        <button type="button" class="speak" data-audio="why">Posłuchaj</button>
      </div>
      <p class="voice-note" data-voice-note hidden></p>
      ${body}
    </div>`;
  }

  function theoryHtml(lesson) {
    const examples = lesson.examplesHtml
      ? `<section class="block theory-examples">
          <h2>Przykłady krok po kroku</h2>
          ${lesson.examplesHtml}
        </section>`
      : "";
    return `<div class="wrap course-run theory">
      <div class="run-bar">
        <a class="home-link" href="#/">Szesnaście punktów</a>
        <p class="run-place">Lekcja ${lesson.id} · ${escapeHtml(lesson.title)}</p>
        <a class="skip-link" href="#/lekcja/${lesson.id}">Ćwiczenia →</a>
      </div>
      <section class="block theory-main">
        <div class="block-head">
          <h1>Od zera</h1>
          <button type="button" class="speak voice" data-audio="explain">Posłuchaj</button>
        </div>
        <p class="voice-note" data-voice-note hidden></p>
        <div class="prose">${lesson.explainHtml || ""}</div>
      </section>
      ${examples}
      <div class="actions theory-go">
        <a class="btn" href="#/lekcja/${lesson.id}">Przejdź do ćwiczeń</a>
      </div>
    </div>`;
  }

  function render(scroll, keepAudio) {
    const stillPlaying = !!(keepAudio && player.currentSrc && !player.paused);
    if (!stillPlaying) stopAudio();
    clearTimeout(advanceTimer);
    const match = (location.hash || "#/").match(ROUTE);
    const lesson = match ? lessonById(Number(match[1])) : null;
    if (match && !lesson) {
      app.innerHTML = `<div class="wrap"><h1>Nie ma takiej lekcji</h1><p><a href="#/">Wróć do spisu</a></p></div>`;
      document.title = "Brak lekcji · Szesnaście punktów";
    } else if (location.hash === "#/poradnik" && coach && coach.guideHtml) {
      app.innerHTML = coach.guideHtml();
      document.title = "Kartka, karta wzorów i kalkulator · Szesnaście punktów";
    } else if (lesson && match[2]) {
      app.innerHTML = theoryHtml(lesson);
      document.title = "Lekcja " + lesson.id + ". " + lesson.title + " od zera · Szesnaście punktów";
    } else if (lesson) {
      app.innerHTML = lessonHtml(lesson);
      document.title = "Lekcja " + lesson.id + ". " + lesson.title + " · Szesnaście punktów";
    } else {
      app.innerHTML = homeHtml();
      document.title = "Szesnaście punktów · matematyka na egzamin eksternistyczny";
    }
    if (stillPlaying) {
      const button = app.querySelector('[data-audio="' + speakingKind + '"]');
      if (!button) stopAudio();
      if (button) {
        speakingButton = button;
        button.textContent = "Stop";
        button.setAttribute("aria-pressed", "true");
        player.onended = () => {
          if (speakingButton === button) stopAudio();
        };
      }
    }
    updateChrome();
    if (!lesson) {
      const anchorId = (location.hash || "").replace(/^#/, "");
      const target = anchorId && anchorId !== "/" && document.getElementById(anchorId);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    if (scroll) {
      window.scrollTo(0, 0);
      app.focus({ preventScroll: true });
    }
  }

  function currentLesson() {
    const match = (location.hash || "").match(ROUTE);
    return match ? lessonById(Number(match[1])) : null;
  }

  function rerenderKeepingPlace() {
    const y = window.scrollY;
    render(false, true);
    window.scrollTo(0, y);
  }

  function markDone(id) {
    if (done.indexOf(id) === -1) {
      done = done.concat(id);
      saveDone(done);
    }
    updateChrome();
  }

  app.addEventListener("click", (event) => {
    const speakButton = event.target.closest("[data-audio]");
    if (speakButton) {
      const lesson = currentLesson();
      if (lesson) speak(lesson, speakButton.getAttribute("data-audio"), speakButton);
      return;
    }

    const practiceTarget = event.target.closest("[data-pchoice], [data-pnext], [data-popen], [data-pback]");
    if (practiceTarget) {
      const lesson = currentLesson();
      if (!lesson) return;
      const state = runState(lesson.id);
      const item = pathOf(lesson)[state.i];
      if (!item || !hasCoach(item)) return;
      if (practiceTarget.hasAttribute("data-pback")) {
        smoothTo(app.querySelector(".step-card"), "start");
        return;
      }
      if (practiceTarget.hasAttribute("data-popen")) {
        ensurePractice(item, state);
        rerenderKeepingPlace();
        smoothTo(app.querySelector("[data-practice]"), "start");
        return;
      }
      const pr = state.practice[item.id];
      if (!pr) return;
      if (practiceTarget.hasAttribute("data-pnext")) {
        const prob = coach.practice(item.skill.type);
        if (!prob) return;
        pr.prob = prob;
        pr.picked = null;
        pr.count += 1;
        rerenderKeepingPlace();
        smoothTo(app.querySelector("[data-practice]"), "start");
        return;
      }
      if (pr.picked) return;
      const pc = pr.prob.choices.find((c) => c.id === practiceTarget.getAttribute("data-pchoice"));
      if (!pc) return;
      pr.picked = pc.id;
      pr.done += 1;
      if (pc.correct) pr.good += 1;
      rerenderKeepingPlace();
      if (pc.correct) smoothTo(app.querySelector("[data-practice] .fix"), "center");
      else smoothTo(app.querySelector("[data-ppanel]"), "start");
      return;
    }

    const choiceButton = event.target.closest("[data-choice]");
    if (choiceButton) {
      const lesson = currentLesson();
      if (!lesson) return;
      const path = pathOf(lesson);
      const state = runState(lesson.id);
      const item = path[state.i];
      if (!item || state.locked) return;
      const picked = (item.choices || []).find((choice) => choice.id === choiceButton.getAttribute("data-choice"));
      if (!picked) return;
      state.pick[item.id] = picked.id;
      if (picked.correct) {
        state.shown[item.id] = true;
        state.locked = true;
        rerenderKeepingPlace();
        const after = document.querySelector(".after");
        if (after && after.scrollIntoView) after.scrollIntoView({ block: "nearest" });
        return;
      }
      ensurePractice(item, state);
      rerenderKeepingPlace();
      const panel = document.querySelector("[data-coach-panel]");
      if (panel) smoothTo(panel, "start");
      else smoothTo(document.querySelector(".fix"), "nearest");
      return;
    }

    const nextButton = event.target.closest("[data-next]");
    if (nextButton) {
      const lesson = currentLesson();
      if (!lesson) return;
      const path = pathOf(lesson);
      const state = runState(lesson.id);
      const item = path[state.i];
      if (!item || !state.shown[item.id]) return;
      state.locked = false;
      state.i += 1;
      if (state.i >= path.length) markDone(lesson.id);
      render(true, true);
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const action = actionButton.getAttribute("data-action");
    if (action === "clear-progress") {
      const ok = window.confirm("Wyczyścić zapis ukończonych lekcji na tym urządzeniu?");
      if (!ok) return;
      done = [];
      saveDone(done);
      render(false);
      return;
    }
  });

  app.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-write]");
    if (!form) return;
    event.preventDefault();
    const lesson = currentLesson();
    if (!lesson) return;
    const path = pathOf(lesson);
    const state = runState(lesson.id);
    const item = path[state.i];
    if (!item || item.kind !== "write" || state.shown[item.id]) return;
    const draft = {};
    const hints = {};
    (item.blanks || []).forEach((blank) => {
      const field = form.elements[blank.id];
      const raw = field ? field.value : "";
      draft[blank.id] = raw;
      if (!blankOk(blank, raw)) hints[blank.id] = blankWhy(blank, raw);
    });
    state.draft[item.id] = draft;
    state.boxHint[item.id] = hints;
    if (!Object.keys(hints).length) {
      state.shown[item.id] = true;
      state.locked = true;
    } else {
      ensurePractice(item, state);
    }
    rerenderKeepingPlace();
    const panel = Object.keys(hints).length ? document.querySelector("[data-coach-panel]") : null;
    if (panel) {
      smoothTo(panel, "start");
      return;
    }
    const focus = document.querySelector(".blank input.is-wrong") || document.querySelector(".after");
    if (focus && focus.scrollIntoView) focus.scrollIntoView({ block: "nearest" });
    if (focus && focus.focus) focus.focus();
  });

  window.addEventListener("hashchange", () => {
    lessons.forEach((lesson) => {
      if (run[lesson.id]) run[lesson.id].locked = false;
    });
    render(true);
  });

  document.querySelector(".skip").addEventListener("click", (event) => {
    event.preventDefault();
    app.focus();
  });

  render(false);
})();
