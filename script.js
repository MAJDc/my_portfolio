const correctAnswers = [0, 1, 1, 1, 2, 2, 0, 1, 1, 0];

document.addEventListener("DOMContentLoaded", () => {
  setupQuizHandlers();
});

function setupQuizHandlers() {
  const submitBtn = document.getElementById("submit-quiz");
  const resetBtn = document.getElementById("reset-quiz");

  submitBtn.addEventListener("click", checkAnswers);
  resetBtn.addEventListener("click", resetQuiz);
}

function checkAnswers() {
  let score = 0;
  const questionBlocks = document.querySelectorAll(".question-block");

  questionBlocks.forEach((block, i) => {
    const selected = block.querySelector('input[type="radio"]:checked');
    const labels = block.querySelectorAll("label");

    // Reset styles
    labels.forEach((label) => (label.className = "quiz-option"));

    if (selected) {
      const answer = parseInt(selected.value);
      if (answer === correctAnswers[i]) {
        score++;
        labels[answer].classList.add("correct");
      } else {
        labels[answer].classList.add("wrong");
        labels[correctAnswers[i]].classList.add("correct");
      }
    } else {
      labels[correctAnswers[i]].classList.add("correct");
    }
  });

  showResult(score);
}

function showResult(score) {
  const resultDiv = document.getElementById("quiz-result");
  const scoreSpan = document.getElementById("score");
  const feedbackP = document.getElementById("feedback-message");
  const submitBtn = document.getElementById("submit-quiz");
  const resetBtn = document.getElementById("reset-quiz");

  scoreSpan.textContent = score;

  if (score === 10) {
    feedbackP.textContent = "Excellent ! Vous êtes un expert !";
    feedbackP.className = "feedback-excellent";
  } else if (score >= 7) {
    feedbackP.textContent = "Très bien ! Encore un petit effort.";
    feedbackP.className = "feedback-good";
  } else {
    feedbackP.textContent = "Continuez à apprendre, vous allez y arriver !";
    feedbackP.className = "feedback-poor";
  }

  resultDiv.style.display = "block";
  submitBtn.style.display = "none";
  resetBtn.style.display = "inline-block";

  resultDiv.scrollIntoView({ behavior: "smooth" });
}

function resetQuiz() {
  // Clear selections
  document
    .querySelectorAll('input[type="radio"]')
    .forEach((input) => (input.checked = false));

  // Reset styles
  document.querySelectorAll(".quiz-option").forEach((label) => {
    label.className = "quiz-option";
  });

  document.getElementById("quiz-result").style.display = "none";
  document.getElementById("submit-quiz").style.display = "inline-block";
  document.getElementById("reset-quiz").style.display = "none";

  window.scrollTo({ top: 0, behavior: "smooth" });
}
