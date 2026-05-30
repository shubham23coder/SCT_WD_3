let selectedCategory = "science";

let questions = [];
let currentQuestion = 0;
let score = 0;
let skipped = 0;

document.addEventListener("DOMContentLoaded", () => {

  buildCategoryGrid();

  document
    .getElementById("btn-start")
    .addEventListener("click", startQuiz);

  document
    .getElementById("btn-next")
    .addEventListener("click", nextQuestion);

  document
    .getElementById("btn-skip")
    .addEventListener("click", skipQuestion);

  document
    .getElementById("btn-replay")
    .addEventListener("click", startQuiz);

  document
    .getElementById("btn-home")
    .addEventListener("click", () => {
      showScreen("screen-welcome");
    });

});

function buildCategoryGrid() {

  const grid = document.getElementById("cat-grid");

  grid.innerHTML = "";

  allCategories.forEach(cat => {

    const card = document.createElement("div");

    card.className = "cat-card";

    if (cat.id === selectedCategory) {
      card.classList.add("selected");
    }

    card.innerHTML = `
      <div class="cat-icon">${cat.icon}</div>
      <div class="cat-name">${cat.name}</div>
    `;

    card.addEventListener("click", () => {

      document
        .querySelectorAll(".cat-card")
        .forEach(c => c.classList.remove("selected"));

      card.classList.add("selected");

      selectedCategory = cat.id;

    });

    grid.appendChild(card);

  });

}

function startQuiz() {

  questions = [...questionBank[selectedCategory]];

  currentQuestion = 0;
  score = 0;
  skipped = 0;

  document.getElementById("live-score").textContent = score;

  showScreen("screen-quiz");

  loadQuestion();

}

function loadQuestion() {

  const q = questions[currentQuestion];

  document.getElementById("question-text").textContent = q.q;

  document.getElementById("q-counter").textContent =
    `${currentQuestion + 1} / ${questions.length}`;

  document.getElementById("progress-bar").style.width =
    ((currentQuestion + 1) / questions.length) * 100 + "%";

  const grid = document.getElementById("options-grid");

  grid.innerHTML = "";

  document.getElementById("btn-next").disabled = true;

  q.opts.forEach((option, index) => {

    const btn = document.createElement("button");

    btn.className = "option-btn";

    btn.innerHTML = `
      <span class="opt-letter">
        ${String.fromCharCode(65 + index)}
      </span>
      ${option}
    `;

    btn.addEventListener("click", () => selectAnswer(index));

    grid.appendChild(btn);

  });

}

function selectAnswer(index) {

  const q = questions[currentQuestion];

  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(btn => btn.disabled = true);

  document.getElementById("btn-next").disabled = false;

  if (index === q.ans[0]) {

    buttons[index].classList.add("correct");

    score++;

    document.getElementById("live-score").textContent = score;

  } else {

    buttons[index].classList.add("wrong");

    buttons[q.ans[0]].classList.add("correct");

  }

}

function nextQuestion() {

  currentQuestion++;

  if (currentQuestion >= questions.length) {

    showResults();

  } else {

    loadQuestion();

  }

}

function skipQuestion() {

  skipped++;

  currentQuestion++;

  if (currentQuestion >= questions.length) {

    showResults();

  } else {

    loadQuestion();

  }

}

function showResults() {

  showScreen("screen-results");

  const total = questions.length;

  const percentage = Math.round((score / total) * 100);

  document.getElementById("final-pct").textContent =
    percentage + "%";

  document.getElementById("result-sub").textContent =
    `You scored ${score} out of ${total}`;

  document.getElementById("stat-correct").textContent = score;

  document.getElementById("stat-wrong").textContent =
    total - score - skipped;

  document.getElementById("stat-skipped").textContent =
    skipped;

  const review = document.getElementById("review-container");

  review.innerHTML = "";

  questions.forEach((q, i) => {

    const item = document.createElement("div");

    item.className = "review-item";

    item.innerHTML = `
      <div class="ri-q">
        ${i + 1}. ${q.q}
      </div>
    `;

    review.appendChild(item);

  });

}

function showScreen(id) {

  document
    .querySelectorAll(".screen")
    .forEach(screen => {
      screen.classList.remove("active");
    });

  document
    .getElementById(id)
    .classList.add("active");

}