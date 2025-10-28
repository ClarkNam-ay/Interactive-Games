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
  }
}

// Jeopardy Game 1 Logic
const categories = [
  "Network Patch Cords",
  "Cable Specifications",
  "Network Security Fundamentals",
  "Security Technologies",
  "Storage Types",
  "Storage Operations",
  "Network Security Concepts",
  "Storage Solutions",
];

const questions = {
  "Network Patch Cords": {
    200: {
      q: "What type of cable has RJ45 connectors at both ends for connecting computers and network devices?",
      a: "Network patch cord",
    },
    400: {
      q: "Which category of Ethernet cable supports up to 1 Gbps and is common in home networks?",
      a: "Category 5e (Cat5e)",
    },
    600: {
      q: "What type of patch cord has a shielding layer for better signal integrity and reduced EMI?",
      a: "Shielded patch cord",
    },
    800: {
      q: "What is the wiring standard commonly used today for straight-through cables?",
      a: "T568B",
    },
    1000: {
      q: "What type of patch cord is used to connect similar devices like PC-to-PC or switch-to-switch?",
      a: "Crossover patch cord",
    },
  },
  "Cable Specifications": {
    200: {
      q: "What type of patch cord uses solid wire for each conductor, offering lower signal loss?",
      a: "Solid patch cable",
    },
    400: {
      q: "What type of patch cord uses multiple metal strands per conductor for flexibility?",
      a: "Stranded patch cord",
    },
    600: {
      q: "What category supports up to 10 Gbps over short distances with reduced interference?",
      a: "Category 6 (Cat6)",
    },
    800: {
      q: "What type of patch cord has no metal shielding layer and is suitable for general environments?",
      a: "Unshielded patch cord",
    },
    1000: {
      q: "What is the key advantage of Ethernet patch cords that allows for easy setup?",
      a: "Easy to install and connect",
    },
  },
  "Network Security Fundamentals": {
    200: {
      q: "What is the practice of protecting computer networks from unauthorized access or attacks?",
      a: "Network security",
    },
    400: {
      q: "What type of network security controls user behavior and permissions?",
      a: "Administrative network security",
    },
    600: {
      q: "What basic level of network security uses devices like biometric systems?",
      a: "Physical network security",
    },
    800: {
      q: "What type of security focuses on protecting stored or transmitted data?",
      a: "Technical network security",
    },
    1000: {
      q: "What device or software monitors traffic and enforces security rules?",
      a: "Firewall",
    },
  },
  "Security Technologies": {
    200: {
      q: "What security technique isolates suspicious files to detect malicious activity?",
      a: "Sandboxing",
    },
    400: {
      q: "What software prevents and removes viruses, trojans, and worms?",
      a: "Antivirus/Anti-malware software",
    },
    600: {
      q: "What security type divides traffic into categories for better control?",
      a: "Network segmentation",
    },
    800: {
      q: "What process verifies which devices can connect securely to a network?",
      a: "Network Access Control (NAC)",
    },
    1000: {
      q: "What encryption-based system protects connections over public networks?",
      a: "VPN Security",
    },
  },
  "Storage Types": {
    200: {
      q: "What storage is physically attached to one server, offering fast but non-shareable data access?",
      a: "DAS (Direct Attached Storage)",
    },
    400: {
      q: "What centralized storage device connects over a network for file sharing?",
      a: "NAS (Network Attached Storage)",
    },
    600: {
      q: "What dedicated high-speed storage network is for mission-critical applications?",
      a: "SAN (Storage Area Network)",
    },
    800: {
      q: "What type of storage that include AWS S3, Google Cloud, and Azure Blob?",
      a: "Cloud storage",
    },
    1000: {
      q: "What tool is commonly used for redundancy and performance in backup systems?",
      a: "RAID",
    },
  },
  "Storage Operations": {
    200: {
      q: "What backup strategy involves multiple data copies across systems for availability?",
      a: "Data replication",
    },
    400: {
      q: "What process eliminates redundant data copies to save space?",
      a: "Deduplication",
    },
    600: {
      q: "What tool is used for recovering data and operations after a system failure?",
      a: "Disaster Recovery (DR)",
    },
    800: {
      q: "What type of replication copies data instantly?",
      a: "Synchronous replication",
    },
    1000: {
      q: "What three words summarize enterprise storage goals: Safe, Accessible, and ____?",
      a: "Fast",
    },
  },
  "Network Security Concepts": {
    200: {
      q: "What are the three levels of network security?",
      a: "Physical, Technical, Administrative",
    },
    400: {
      q: "What security method creates isolated environments for testing suspicious files?",
      a: "Sandboxing",
    },
    600: {
      q: "What system controls which devices can access a network?",
      a: "Network Access Control (NAC)",
    },
    800: {
      q: "What divides a network into segments for better security control?",
      a: "Network segmentation",
    },
    1000: {
      q: "What provides encrypted connections over public networks?",
      a: "VPN (Virtual Private Network)",
    },
  },
  "Storage Solutions": {
    200: {
      q: "What are the three major types of storage?",
      a: "DAS, NAS, SAN",
    },
    400: {
      q: "What are the three pillars that keep enterprise data safe and efficient?",
      a: "Safe, Accessible, Fast",
    },
    600: {
      q: "What are the two types of data replication?",
      a: "Synchronous and Asynchronous",
    },
    800: {
      q: "What technology eliminates duplicate data to save storage space?",
      a: "Deduplication",
    },
    1000: {
      q: "What provides immediate data copying between systems?",
      a: "Synchronous replication",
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

    document.getElementById('questionText').textContent = question.q;
    document.getElementById('answerReveal').textContent = question.a;
    document.getElementById('answerReveal').classList.remove('show');
    document.getElementById('modal').classList.add('active');
}

function showAnswer() {
  document.getElementById("answerReveal").classList.add("show");
}

function scoreAnswer(isCorrect) {
    if (currentTile) {
        currentTile.classList.add('answered'); // only the clicked tile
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
