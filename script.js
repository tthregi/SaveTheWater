// Apró interakciók a VízŐr weboldalhoz

// Óvodások: válaszd ki, mi való a folyóba!
document.querySelectorAll("[data-choice-game] .answer-button").forEach(button => {
  button.addEventListener("click", () => {
    const group = button.closest("[data-choice-game]");
    group.querySelectorAll(".answer-button").forEach(item => item.classList.remove("correct", "wrong"));
    const feedback = group.querySelector(".game-feedback");
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
      feedback.textContent = "Ügyes vagy! A folyóba nem való szemét. Vigyázzunk együtt a vizekre! 💧";
    } else {
      button.classList.add("wrong");
      feedback.textContent = "Próbáld újra! A folyóban a halaknak és más élőlényeknek tiszta vízre van szükségük.";
    }
  });
});

// Kisiskolások és középiskolások háromkérdéses kvíze.
const quizData = {
  primary: [
    {q:"Mi történik a vízzel a körforgás során?", a:["Mindig eltűnik a Földről.","Párolog, felhővé alakul, majd csapadékként lehullik.","Csak a folyókban mozog."], correct:1, explain:"Így van! A víz körforgása során a víz párolog, felhőket alkot, majd csapadékként visszakerül a felszínre."},
    {q:"Melyik segít a víztakarékosságban?", a:["Nyitva hagyjuk a csapot fogmosáskor.","Javítatlanul hagyjuk a csöpögő csapot.","Elzárjuk a csapot, amikor nincs rá szükség."], correct:2, explain:"Helyes! A csap elzárásával csökkenthetjük a felesleges vízhasználatot."},
    {q:"Miért fontosak a tavak és folyók?", a:["Sok élőlénynek adnak otthont.","Csak közlekedésre használhatók.","Nincs szerepük a természetben."], correct:0, explain:"Pontosan! A vizes élőhelyek sok növény és állat számára biztosítanak élőhelyet."}
  ],
  teen: [
    {q:"Miért fontos a vízgyűjtő területek közötti együttműködés?", a:["Mert a folyók mindig egy ország határain belül maradnak.","Mert a folyók és felszín alatti vizek rendszerei országhatárokon is átnyúlhatnak.","Mert így nincs szükség vízminőség-vizsgálatra."], correct:1, explain:"Helyes! A vízrendszerek határokon átnyúlhatnak, ezért a közös tervezés és adatcsere fontos."},
    {q:"Melyik lehet a vízszennyezés egyik forrása?", a:["A megfelelően tisztított ivóvíz.","A szabályosan működő esővízgyűjtő.","A kezeletlen szennyvíz vagy a vizekbe jutó vegyszer."], correct:2, explain:"Így van. A kezeletlen szennyvíz és egyes vegyi anyagok ronthatják a vízminőséget."},
    {q:"Melyik intézkedés segítheti a vízvisszatartást?", a:["Vizes élőhelyek helyreállítása.","Minden víz gyors elvezetése a területről.","A természetes árterek teljes megszüntetése."], correct:0, explain:"Helyes! A vizes élőhelyek és árterek helyreállítása segítheti a víz természetes megtartását."}
  ]
};

const quiz = document.querySelector("[data-quiz]");
if (quiz) {
  const questions = quizData[quiz.dataset.quiz];
  let current = 0;
  let score = 0;
  let answered = false;
  const questionEl = document.getElementById("quiz-question");
  const answersEl = document.getElementById("quiz-answers");
  const feedbackEl = document.getElementById("quiz-feedback");
  const progressEl = document.getElementById("quiz-progress");
  const scoreEl = document.getElementById("quiz-score");
  const nextButton = document.getElementById("quiz-next");

  function renderQuestion() {
    answered = false;
    const item = questions[current];
    progressEl.textContent = `${current + 1} / ${questions.length}. kérdés`;
    scoreEl.textContent = `Pontszám: ${score}`;
    questionEl.textContent = item.q;
    feedbackEl.textContent = "Válaszd ki a helyesnek gondolt választ!";
    answersEl.innerHTML = "";
    item.a.forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "answer-button";
      button.textContent = answer;
      button.addEventListener("click", () => chooseAnswer(index, button));
      answersEl.appendChild(button);
    });
    nextButton.classList.add("hidden");
    nextButton.textContent = current === questions.length - 1 ? "Eredmény megtekintése" : "Következő kérdés →";
  }

  function chooseAnswer(index, button) {
    if (answered) return;
    answered = true;
    const item = questions[current];
    const buttons = [...answersEl.querySelectorAll("button")];
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === item.correct) b.classList.add("correct");
    });
    if (index === item.correct) {
      score++;
      feedbackEl.textContent = "Nagyszerű, helyes válasz! " + item.explain;
    } else {
      button.classList.add("wrong");
      feedbackEl.textContent = "Most nem talált! " + item.explain;
    }
    scoreEl.textContent = `Pontszám: ${score}`;
    nextButton.classList.remove("hidden");
  }

  nextButton.addEventListener("click", () => {
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      questionEl.textContent = `A kvíz véget ért! ${questions.length} kérdésből ${score} helyes válaszod lett.`;
      answersEl.innerHTML = "";
      feedbackEl.textContent = score === questions.length ? "Tökéletes eredmény! Igazi VízŐr vagy! 💧" : "Köszönjük, hogy kitöltötted! Olvasd át az oldalt, és próbáld meg újra!";
      nextButton.textContent = "Újrakezdés ↻";
      nextButton.onclick = () => { current = 0; score = 0; nextButton.onclick = null; renderQuestion(); };
    }
  });
  renderQuestion();
}

// Képgaléria nagyító (lightbox)
(function () {
  const box = document.getElementById("lightbox");
  if (!box) return;
  const items = [...document.querySelectorAll(".gallery-item button")];
  const img = document.getElementById("lb-img");
  const cap = document.getElementById("lb-cap");
  let idx = 0;
  function show(i) {
    idx = (i + items.length) % items.length;
    img.src = items[idx].dataset.full;
    img.alt = items[idx].dataset.caption;
    cap.textContent = items[idx].dataset.caption;
    box.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function close() { box.classList.add("hidden"); document.body.style.overflow = ""; img.src = ""; }
  items.forEach((b, i) => b.addEventListener("click", () => show(i)));
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", () => show(idx - 1));
  box.querySelector(".lb-next").addEventListener("click", () => show(idx + 1));
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => {
    if (box.classList.contains("hidden")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
})();

// Kihívás: számolós feladatok ellenőrzése
(function () {
  const qas = [...document.querySelectorAll(".qa[data-answer]")];
  if (!qas.length) return;
  const fill = document.getElementById("score-fill");
  const label = document.getElementById("score-label");
  const done = new Set();
  const parse = v => parseFloat(String(v).replace(/\s/g, "").replace(",", "."));
  function update() {
    label.textContent = `${done.size} / ${qas.length} kész`;
    fill.style.width = (done.size / qas.length * 100) + "%";
    const fin = document.getElementById("finish-msg");
    if (done.size === qas.length && fin) {
      fin.textContent = "Mind a " + qas.length + " kérdést megoldottad – igazi VízŐr vagy! 💧🏆";
    }
  }
  qas.forEach((qa, n) => {
    const input = qa.querySelector("input");
    const fb = qa.querySelector(".qa-fb");
    const sol = qa.querySelector(".solution");
    const target = parseFloat(qa.dataset.answer);
    const tol = parseFloat(qa.dataset.tol || "0");
    function check() {
      const v = parse(input.value);
      if (isNaN(v)) { fb.className = "qa-fb"; fb.textContent = "Írj be egy számot!"; return; }
      if (Math.abs(v - target) <= tol) {
        input.classList.remove("bad"); input.classList.add("ok");
        fb.className = "qa-fb ok"; fb.textContent = "Helyes! ✔";
        done.add(n); update();
      } else {
        input.classList.remove("ok"); input.classList.add("bad");
        fb.className = "qa-fb bad"; fb.textContent = "Még nem jó, próbáld újra! Kérhetsz megoldást is.";
      }
    }
    qa.querySelector(".btn-check").addEventListener("click", check);
    input.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    qa.querySelector(".btn-solve").addEventListener("click", () => sol.classList.toggle("hidden"));
  });
  update();
})();

// Óraterv kép nagyítása (Testnevelés oldal)
(function () {
  const z = document.getElementById("zoomwrap");
  if (!z) return;
  function t() { z.classList.toggle("zoomed"); document.body.style.overflow = z.classList.contains("zoomed") ? "hidden" : ""; }
  z.addEventListener("click", t);
  z.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); t(); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && z.classList.contains("zoomed")) t(); });
})();
