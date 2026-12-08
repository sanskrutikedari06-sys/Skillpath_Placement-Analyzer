(() => {
  const resultRaw = localStorage.getItem("techassess_last_result");
  if (!resultRaw) { window.location.replace("index.html"); return; }
  const result = JSON.parse(resultRaw), questions = window.QUESTION_BANK;
  const $ = id => document.getElementById(id);
  const correct = result.correct, incorrect = result.total - correct;
  const accuracy = Math.round(correct / result.total * 100);
  $("studentGreeting").textContent = `Well done, ${result.name}. Here is your assessment summary.`;
  $("scoreValue").textContent = result.score;
  $("scoreRing").style.background = `conic-gradient(var(--lav) ${result.score*3.6}deg, #394064 0deg)`;
  $("resultStatus").textContent = result.score >= 60 ? "Good work! Keep building on it." : "Keep practising. Progress comes with consistency.";
  $("resultMessage").textContent = result.autoSubmitted ? "Your test was submitted automatically when the timer reached zero." : "Review the explanations below to strengthen your skills.";
  $("correctPill").textContent = `${correct} Correct`;
  $("incorrectPill").textContent = `${incorrect} Incorrect`;
  $("accuracyPill").textContent = `${accuracy}% Accuracy`;
  $("totalValue").textContent = result.total;
  $("correctValue").textContent = correct;
  $("incorrectValue").textContent = incorrect;
  const mins = Math.floor(result.elapsed/60), secs = result.elapsed%60;
  $("timeValue").textContent = `${mins}m ${secs}s`;

  const subjects = ["Python","SQL","DSA","Aptitude"];
  $("subjectBreakdown").innerHTML = "";
  subjects.forEach(subject => {
    const indexes = questions.map((q,i) => q.subject === subject ? i : -1).filter(i => i >= 0);
    const right = indexes.filter(i => result.answers[i] === questions[i].answer).length;
    const percent = Math.round(right/indexes.length*100);
    const card = document.createElement("article");
    card.className = "subject-result";
    card.innerHTML = `<div class="subject-result-top"><span>${subject}</span><span>${right}/${indexes.length} correct</span></div><div class="mini-track"><div class="mini-fill" style="width:${percent}%"></div></div><div class="subject-subtext">${percent}% subject accuracy</div>`;
    $("subjectBreakdown").appendChild(card);
  });

  $("answerReview").innerHTML = "";
  questions.forEach((q,i) => {
    const isCorrect = result.answers[i] === q.answer;
    const chosen = result.answers[i] === null ? "Not answered" : `${String.fromCharCode(65+result.answers[i])}. ${q.options[result.answers[i]]}`;
    const correctText = `${String.fromCharCode(65+q.answer)}. ${q.options[q.answer]}`;
    const item = document.createElement("article");
    item.className = `review-item ${isCorrect ? "correct" : "incorrect"}`;
    item.innerHTML = `<div class="review-top"><span>${q.subject.toUpperCase()} · QUESTION ${String(i+1).padStart(2,"0")}</span><span class="review-status ${isCorrect ? "correct" : "incorrect"}">${isCorrect ? "✓ CORRECT" : "✕ INCORRECT"}</span></div><h3>${q.q}</h3><div class="review-answer"><div>Your answer: <b></b></div><div>Correct answer: <b></b></div></div><div class="explanation"><b>Explanation:</b> ${q.explanation}</div>`;
    const bolds = item.querySelectorAll(".review-answer b");
    bolds[0].textContent = chosen; bolds[1].textContent = correctText;
    $("answerReview").appendChild(item);
  });

  $("downloadBtn").addEventListener("click", () => {
    const lines = [["Student",result.name],["Score",`${result.score}/100`],["Correct",correct],["Incorrect or skipped",incorrect],["Accuracy",`${accuracy}%`],["Time taken",`${mins}m ${secs}s`],[],["Question","Subject","Your answer","Correct answer","Result","Explanation"]];
    questions.forEach((q,i) => lines.push([q.q,q.subject,result.answers[i] === null ? "Not answered" : q.options[result.answers[i]],q.options[q.answer],result.answers[i] === q.answer ? "Correct" : "Incorrect",q.explanation]));
    const csv = lines.map(row => row.map(v => `"${String(v ?? "").replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv],{type:"text/csv;charset=utf-8;"});
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href=url; a.download="TechAssess-Result.csv"; a.click(); URL.revokeObjectURL(url);
  });
})();