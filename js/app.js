(() => {
  const $ = id => document.getElementById(id);
  const setupPanel = $("setupPanel"), quizPanel = $("quizPanel");
  if (!setupPanel || !quizPanel) return;

  let current = 0;
  let answers = Array(window.QUESTION_BANK.length).fill(null);
  let remaining = 20 * 60;
  let startedAt = null;
  let timerHandle = null;
  const questions = window.QUESTION_BANK;
  const letters = ["A","B","C","D"];

  $("beginBtn").addEventListener("click", () => {
    const name = $("studentName").value.trim();
    if (!name) { $("setupError").textContent = "Please enter your name before starting."; $("studentName").focus(); return; }
    sessionStorage.setItem("techassess_student", name);
    startedAt = Date.now();
    setupPanel.classList.add("hidden");
    quizPanel.classList.remove("hidden");
    render();
    timerHandle = setInterval(tick, 1000);
  });

  function tick() {
    remaining--;
    const mins = Math.floor(remaining / 60), secs = remaining % 60;
    $("timer").textContent = `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
    if (remaining <= 60) $("timer").parentElement.classList.add("warning");
    if (remaining <= 0) submit(true);
  }

  function render() {
    const q = questions[current];
    $("subjectTag").textContent = q.subject.toUpperCase();
    $("questionNumber").textContent = `QUESTION ${String(current+1).padStart(2,"0")}`;
    $("questionText").textContent = q.q;
    $("progressText").textContent = `Question ${current+1} of ${questions.length}`;
    $("answeredText").textContent = `${answers.filter(a => a !== null).length} answered`;
    $("sideAnswered").textContent = `${answers.filter(a => a !== null).length} / ${questions.length}`;
    $("progressBar").style.width = `${((current+1)/questions.length)*100}%`;
    $("optionsList").innerHTML = "";
    q.options.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = `option ${answers[current] === index ? "selected" : ""}`;
      label.innerHTML = `<input type="radio" name="answer" value="${index}" ${answers[current] === index ? "checked" : ""}><span class="option-letter">${letters[index]}</span><span></span>`;
      label.querySelector("span:last-child").textContent = option;
      label.addEventListener("click", () => { answers[current] = index; render(); });
      $("optionsList").appendChild(label);
    });
    $("prevBtn").disabled = current === 0;
    $("nextBtn").textContent = current === questions.length-1 ? "Review answers →" : "Next question →";
    renderNav();
  }

  function renderNav() {
    $("questionNav").innerHTML = "";
    questions.forEach((q, i) => {
      const btn = document.createElement("button");
      btn.className = `nav-number ${i === current ? "current" : ""} ${answers[i] !== null ? "answered" : ""}`;
      btn.textContent = i + 1;
      btn.setAttribute("aria-label", `Go to question ${i+1}`);
      btn.addEventListener("click", () => { current = i; render(); });
      $("questionNav").appendChild(btn);
    });
  }

  $("prevBtn").addEventListener("click", () => { if (current > 0) { current--; render(); } });
  $("nextBtn").addEventListener("click", () => {
    if (current < questions.length - 1) { current++; render(); }
    else { const firstBlank = answers.findIndex(a => a === null); if (firstBlank >= 0) { current = firstBlank; render(); } else openConfirm(); }
  });
  $("submitBtn").addEventListener("click", openConfirm);
  function openConfirm() {
    const unanswered = answers.filter(a => a === null).length;
    $("confirmMessage").textContent = unanswered ? `You have ${unanswered} unanswered question(s). They will be marked incorrect. Submit now?` : "You have answered all questions. You cannot change your answers after submitting.";
    $("confirmModal").classList.remove("hidden");
  }
  $("cancelSubmit").addEventListener("click", () => $("confirmModal").classList.add("hidden"));
  $("confirmSubmit").addEventListener("click", () => submit(false));

  function submit(autoSubmitted) {
    if (timerHandle) clearInterval(timerHandle);
    $("confirmModal").classList.add("hidden");
    const elapsed = Math.min(20*60, Math.floor((Date.now() - startedAt) / 1000));
    const correct = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
    const result = {
      name: sessionStorage.getItem("techassess_student") || "Student",
      answers, correct, total: questions.length, score: correct * 5,
      elapsed, autoSubmitted, completedAt: new Date().toISOString()
    };
    localStorage.setItem("techassess_last_result", JSON.stringify(result));
    const history = JSON.parse(localStorage.getItem("techassess_history") || "[]");
    history.unshift(result); localStorage.setItem("techassess_history", JSON.stringify(history.slice(0,20)));
    window.location.href = "result.html";
  }
})();