// Navigation Functions
function showSection(sectionId) {
  document.querySelectorAll(".section").forEach((section) => {
    section.classList.remove("active");
  });
  document.getElementById(sectionId).classList.add("active");
}

function showMainMenu() {
  showSection("mainMenu");
}

function showAbout() {
  showSection("aboutSection");
}

function startGame(gameName) {
  if (gameName === "jeopardy") {
    showSection("jeopardyGame");
    initBoard();
  } else if (gameName === "jeopardy2") {
    showSection("jeopardy2Game");
    initBoard2();
  } else if (gameName === "shuffle") {
    showSection("shuffleGame");

    // initialize UI safely
    renderShufflePills();

    // reset display defaults (important)
    document.getElementById("nameRoulette").textContent = "Press Start";
    document.getElementById("questionRoulette").textContent = "Waiting...";
  }
}

// Jeopardy Game 1 Logic
const categories = [
  "DIKW Mixed Set 1",
  "DIKW Mixed Set 2",
  "DIKW Mixed Set 3",
  "DIKW Mixed Set 4",
  "DIKW Mixed Set 5",
  "DIKW Mixed Set 6",
  "DIKW Mixed Set 7",
  "DIKW Mixed Set 8",
];

const questions = {
  "DIKW Mixed Set 1": {
    200: {
      q: "I will schedule a review session before the final exam.",
      a: "Wisdom",
    },
    400: { q: "42, 56, 61, 70", a: "Data" },
    600: {
      q: "These numbers represent student quiz scores.",
      a: "Information",
    },
    800: {
      q: "Students improve when practice quizzes are given.",
      a: "Knowledge",
    },
    1000: {
      q: "Most students passed, showing the lesson was understood.",
      a: "Knowledge",
    },
  },

  "DIKW Mixed Set 2": {
    200: {
      q: "The school should upgrade bandwidth for smoother learning.",
      a: "Wisdom",
    },
    400: {
      q: "The campus Wi-Fi is currently running at 5 Mbps.",
      a: "Information",
    },
    600: { q: "Internet speed: 5 Mbps", a: "Data" },
    800: {
      q: "Slow internet affects online class participation.",
      a: "Knowledge",
    },
    1000: {
      q: "Network congestion often happens during peak hours.",
      a: "Knowledge",
    },
  },

  "DIKW Mixed Set 3": {
    200: {
      q: "Hot temperatures increase the risk of heat exhaustion.",
      a: "Knowledge",
    },
    400: {
      q: "Heat waves usually happen during dry season months.",
      a: "Knowledge",
    },
    600: { q: "Temperature: 38°C", a: "Data" },
    800: {
      q: "People should stay hydrated and avoid outdoor work at noon.",
      a: "Wisdom",
    },
    1000: {
      q: "Today is extremely hot compared to yesterday.",
      a: "Information",
    },
  },

  "DIKW Mixed Set 4": {
    200: {
      q: "Twelve students were absent during Friday’s class.",
      a: "Information",
    },
    400: {
      q: "I should contact students to check if support is needed.",
      a: "Wisdom",
    },
    600: { q: "12 students absent", a: "Data" },
    800: { q: "Absenteeism is higher during rainy weather.", a: "Knowledge" },
    1000: {
      q: "Attendance trends can indicate student engagement.",
      a: "Knowledge",
    },
  },

  "DIKW Mixed Set 5": {
    200: {
      q: "Customer demand increases when promotions are offered.",
      a: "Knowledge",
    },
    400: { q: "Sales: ₱120,000", a: "Data" },
    600: { q: "The business earned ₱120,000 this month.", a: "Information" },
    800: { q: "Sales rose because of the new product launch.", a: "Knowledge" },
    1000: {
      q: "The company should continue marketing the new product.",
      a: "Wisdom",
    },
  },

  "DIKW Mixed Set 6": {
    200: {
      q: "Deleting unnecessary files will improve computer speed.",
      a: "Wisdom",
    },
    400: {
      q: "Full storage can slow down overall system performance.",
      a: "Knowledge",
    },
    600: {
      q: "Large unused files often cause storage overload.",
      a: "Knowledge",
    },
    800: { q: "The computer storage is almost full at 92%.", a: "Information" },
    1000: { q: "Disk usage: 92%", a: "Data" },
  },

  "DIKW Mixed Set 7": {
    200: { q: "High blood sugar may indicate diabetes risk.", a: "Knowledge" },
    400: { q: "Blood sugar level: 210 mg/dL", a: "Data" },
    600: {
      q: "The patient should consult a doctor and adjust diet immediately.",
      a: "Wisdom",
    },
    800: {
      q: "The patient’s blood sugar is higher than normal.",
      a: "Information",
    },
    1000: {
      q: "Diet and lifestyle strongly affect sugar levels.",
      a: "Knowledge",
    },
  },

  "DIKW Mixed Set 8": {
    200: {
      q: "Flood risks increase when drainage systems are blocked.",
      a: "Knowledge",
    },
    400: { q: "Rainfall: 150 mm", a: "Data" },
    600: {
      q: "Excessive rain can lead to flooding in low areas.",
      a: "Knowledge",
    },
    800: {
      q: "Residents should prepare emergency kits and stay alert.",
      a: "Wisdom",
    },
    1000: {
      q: "Heavy rainfall was recorded in the province today.",
      a: "Information",
    },
  },
};

// let currentPlayer = 1;
// let scores = { player1: 0, player2: 0 };
let currentValue = 0;
let answeredQuestions = new Set();

function initBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";

  categories.forEach((category) => {
    const catDiv = document.createElement("div");
    catDiv.className = "category";
    catDiv.textContent = category;
    board.appendChild(catDiv);
  });

  const values = [200, 400, 600, 800, 1000];
  values.forEach((value) => {
    categories.forEach((category) => {
      const tile = document.createElement("div");
      tile.className = "tile";
      tile.textContent = `${value}`;
      tile.onclick = () => openQuestion(category, value);
      tile.dataset.id = `${category}-${value}`;
      board.appendChild(tile);
    });
  });
}

let currentTile = null; // 🔹 Add this global variable to track which tile was clicked

function openQuestion(category, value) {
  const questionId = `${category}-${value}`;
  if (answeredQuestions.has(questionId)) return;

  currentValue = value;
  const question = questions[category][value];
  currentTile = document.querySelector(`[data-id="${category}-${value}"]`); // save the tile

  document.getElementById("questionText").textContent = question.q;
  document.getElementById("answerReveal").textContent = question.a;
  document.getElementById("answerReveal").classList.remove("show");
  document.getElementById("modal").classList.add("active");
}

function showAnswer() {
  document.getElementById("answerReveal").classList.add("show");
}

function scoreAnswer(isCorrect) {
  if (currentTile) {
    currentTile.classList.add("answered"); // only the clicked tile
    answeredQuestions.add(currentTile.dataset.id);
  }

  closeModal();
  currentTile = null; // reset
}

function updateScores() {
  document.getElementById("player1Score").textContent = `$${scores.player1}`;
  document.getElementById("player2Score").textContent = `$${scores.player2}`;
}

function closeModal() {
  document.getElementById("modal").classList.remove("active");
}

function resetGame() {
  scores = { player1: 0, player2: 0 };
  currentPlayer = 1;
  answeredQuestions.clear();
  // updateScores();
  initBoard();
}

// Jeopardy 2.0 Logic
let currentPlayer2 = 1;
let scores2 = { player1: 0, player2: 0 };
let answeredQuestions2 = new Set();
let currentCategory2 = "";
let currentQuestion2 = null;
let mysteryScores = [];

function initBoard2() {
  const board = document.getElementById("board2");
  board.innerHTML = "";

  categories.forEach((category) => {
    const catDiv = document.createElement("div");
    catDiv.className = "category";
    catDiv.textContent = category;
    board.appendChild(catDiv);
  });

  const values = [200, 400, 600, 800, 1000];
  values.forEach((value) => {
    categories.forEach((category) => {
      const tile = document.createElement("div");
      tile.className = "tile";
      tile.textContent = "❓";
      tile.onclick = () => openQuestion2(category, value);
      tile.dataset.id = `${category}-${value}`;
      board.appendChild(tile);
    });
  });
}

function openQuestion2(category, value) {
  const questionId = `${category}-${value}`;
  if (answeredQuestions2.has(questionId)) return;

  currentCategory2 = category;
  currentQuestion2 = { category, value, id: questionId };
  const question = questions[category][value];

  document.getElementById("questionText2").textContent = question.q;
  document.getElementById("answerReveal2").textContent = question.a;
  document.getElementById("answerReveal2").classList.remove("show");
  document.getElementById("modal2").classList.add("active");
}

function showAnswer2() {
  document.getElementById("answerReveal2").classList.add("show");
}

function scoreAnswer2(isCorrect) {
  const tiles = document.querySelectorAll("#board2 .tile");

  tiles.forEach((tile) => {
    if (tile.dataset.id === currentQuestion2.id) {
      tile.classList.add("answered");
      answeredQuestions2.add(currentQuestion2.id);
    }
  });

  document.getElementById("modal2").classList.remove("active");

  if (isCorrect) {
    generateMysteryScores(currentQuestion2.value);
    showMysteryBoxes();
  } else {
    // Wrong answer: subtract base value
    scores2[`player${currentPlayer2}`] -= currentQuestion2.value;
    // updateScores2();
    currentPlayer2 = currentPlayer2 === 1 ? 2 : 1;
  }
}

// ===== Mystery Grid Logic (25 boxes) =====
// ===== Mystery Boxes (3-Box Version) =====
let mysteryScores3 = [];

function generateMysteryBoxes() {
  const container = document.getElementById("mysteryBoxContainer");
  const boxes = container.querySelectorAll(".mystery-box");
  mysteryScores3 = [];

  // Decide how many negative boxes (1 or 2)
  const numNegatives = Math.random() < 0.5 ? 1 : 2;
  const negativeIndexes = [];

  // Randomly assign which boxes will be negative
  while (negativeIndexes.length < numNegatives) {
    const rand = Math.floor(Math.random() * 3);
    if (!negativeIndexes.includes(rand)) {
      negativeIndexes.push(rand);
    }
  }

  // Generate random scores (fixed range, not based on question value)
  for (let i = 0; i < 3; i++) {
    const isNegative = negativeIndexes.includes(i);

    // Generate random values in hundreds, between 100–1000
    let randomValue = (Math.floor(Math.random() * 10) + 1) * 100;

    // Assign negative or positive
    if (isNegative) randomValue *= -1;

    mysteryScores3.push(randomValue);

    // Reset visuals for all boxes
    const front = boxes[i].querySelector(".box-front");
    const back = boxes[i].querySelector(".box-back");
    front.textContent = "?";
    back.textContent = "";
    boxes[i].classList.remove("revealed", "positive", "negative");
    boxes[i].onclick = () => revealMysteryBox(i);
  }

  container.style.display = "block";
}

function revealMysteryBox(index) {
  const boxes = document.querySelectorAll(".mystery-box");
  const score = mysteryScores3[index];
  const formatted = score >= 0 ? `+${score}` : `${score}`;

  boxes.forEach((box, i) => {
    const back = box.querySelector(".box-back");
    back.textContent =
      i === index
        ? formatted
        : mysteryScores3[i] >= 0
          ? `+${mysteryScores3[i]}`
          : `${mysteryScores3[i]}`;
    box.classList.add("revealed");
    box.classList.add(mysteryScores3[i] >= 0 ? "positive" : "negative");
    box.onclick = null;
  });

  // Apply score after short delay
  setTimeout(() => {
    scores2[`player${currentPlayer2}`] += score;
    updateScores2();
    document.getElementById("mysteryBoxContainer").style.display = "none";
    currentPlayer2 = currentPlayer2 === 1 ? 2 : 1;
  }, 2000);
}

function scoreAnswer2(isCorrect) {
  const tiles = document.querySelectorAll("#board2 .tile");

  tiles.forEach((tile) => {
    if (tile.dataset.id === currentQuestion2.id) {
      tile.classList.add("answered");
      answeredQuestions2.add(currentQuestion2.id);
    }
  });

  document.getElementById("modal2").classList.remove("active");

  if (isCorrect) {
    generateMysteryBoxes();
  } else {
    scores2[`player${currentPlayer2}`] -= currentQuestion2.value;
    updateScores2();
    currentPlayer2 = currentPlayer2 === 1 ? 2 : 1;
  }
}

// ===== Lucky Shuffle Data =====
const names = [
  "JESSIE  A.",
  "SYVEL  A.",
  "VAN KIM  M.",
  "REYMAR JAY  V.",
  "DENVER  Y.",
  "JAMAICA  S.",
  "ANGEL SHI  M.",
  "JOE NILO  C.",
  "JOSE NINO  A.",
  "JUMAFE  A.",
  "AAMIR  M.",
  "MAIVE NICOLE  E.",
  "KIMBERLY  F.",
  "PRECIOUS  A.",
  "IRIJA MARIE  P.",
  "MA. TRESA  N.",
  "CRIZA JANE  C.",
  "BRITNEY SHINE  V.",
  "AIREN MAE  E.",
  "GICHELLE  O.",
  "JESUM  A.",
  "RHEA MAE  B.",
  "RIZA MAE  M.",
  "NICOLE  T.",
  "KELVIN MARIOUS  C.",
  "GYLNDON  A.",
];
let remainingNames = [...names];
let shuffleSpinning = false;

const shuffleQuestions = [
  "What does CRUD stand for?",
  "Give one example of a Create operation.",
  "Give one example of a Read operation.",
  "Give one example of an Update operation.",
  "Give one example of a Delete operation.",
  "Which CRUD operation is used when adding new data?",
  "Which operation is used to display or view data?",
  "Which operation is used to modify existing data?",
  "Which operation is used to remove data?",
  "Can a system function properly without one of the CRUD operations? Why or why not?",
  "Why is CRUD important in Information Management?",
  "How does CRUD help in organizing data?",
  "What problems can occur if data is not updated properly?",
  "Why is deleting unnecessary data important?",
  "How does CRUD help maintain data accuracy?",
  "What type of system are you developing?",
  "What data are you managing in your system?",
  "How do you implement the Create function in your project?",
  "How do you display or retrieve data (Read) in your system?",
  "How do you update records in your system?",
  "How do you delete records in your system?",
  "Which CRUD operation was the hardest for you to implement? Why?",
  "What common errors did you encounter while working on CRUD?",
  "If your system had incorrect data, which CRUD operation would you check first? Why?",
  "If you could improve one part of your system today, what would it be and why?",
];

let remainingQuestions = [...shuffleQuestions];

function renderShufflePills() {
  const row = document.getElementById("pillRow");
  row.innerHTML = names
    .map((n) => {
      const used = !remainingNames.includes(n);
      return `<span class="ls-pill ${used ? "used" : ""}">${n}</span>`;
    })
    .join("");

  const used = names.length - remainingNames.length;
  const progress = document.getElementById("shuffleProgress");
  progress.textContent =
    used === 0 ? "" : `${used} of ${names.length} names used`;
}

function spinRoulette(elementId, items, duration = 2000) {
  return new Promise((resolve) => {
    const el = document.getElementById(elementId);

    if (!el) {
      console.error("Element not found:", elementId);
      resolve(items[0]);
      return;
    }

    const card = el.closest(".ls-roulette-card");
    if (card) card.classList.add("spinning");

    let startTime = Date.now();
    let delay = 50; // start fast

    function spin() {
      const elapsed = Date.now() - startTime;

      // Change text
      el.textContent = items[Math.floor(Math.random() * items.length)];

      // Increase delay gradually (slowdown effect)
      delay += 10;

      if (elapsed < duration) {
        setTimeout(spin, delay);
      } else {
        // Final stop
        const final = items[Math.floor(Math.random() * items.length)];
        el.textContent = final;

        if (card) card.classList.remove("spinning");

        resolve(final);
      }
    }

    spin();
  });
}

async function startShuffle() {
  if (shuffleSpinning) return;

  if (remainingNames.length === 0) {
    remainingNames = [...names];
    renderShufflePills();
  }

  shuffleSpinning = true;
  document.getElementById("shuffleStartBtn").disabled = true;

  const name = await spinRoulette("nameRoulette", remainingNames, 2000);
  remainingNames = remainingNames.filter((n) => n !== name);
  renderShufflePills();

  // Spin visually using ALL questions (illusion 👀)
  await spinRoulette("questionRoulette", shuffleQuestions, 2500);

  // But ACTUAL selection is from remainingQuestions (no repeat 🔒)
  if (remainingQuestions.length === 0) {
    remainingQuestions = [...shuffleQuestions]; // reset when empty
  }

  const question =
    remainingQuestions[Math.floor(Math.random() * remainingQuestions.length)];

  // Remove selected question (like names)
  remainingQuestions = remainingQuestions.filter((q) => q !== question);

  // Force display the REAL selected one (override illusion)
  document.getElementById("questionRoulette").textContent = question;

  document.getElementById("selectedName").textContent = name;
  document.getElementById("selectedQuestion").textContent = question;

  const modal = document.getElementById("shuffleModal");
  if (modal) modal.classList.add("active");

  shuffleSpinning = false;
  document.getElementById("shuffleStartBtn").disabled = false;
}

function resetNames() {
  remainingNames = [...names];
  remainingQuestions = [...shuffleQuestions];

  document.getElementById("nameRoulette").textContent = "Press start";
  document.getElementById("questionRoulette").textContent = "Waiting...";
  document.getElementById("shuffleProgress").textContent = "";

  renderShufflePills();
}

// Call once on load to initialize pills
renderShufflePills();

window.addEventListener("click", function (e) {
  const modals = document.querySelectorAll(".modal.active");

  modals.forEach((modal) => {
    const content = modal.querySelector(".modal-content");

    // If click is outside modal-content → close
    if (!content.contains(e.target)) {
      modal.classList.remove("active");
    }
  });
});
