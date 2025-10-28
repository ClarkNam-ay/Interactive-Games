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
  "Graph Basics",
  "Graph Types",
  "Graph Properties",
  "Graph Terminology",
  "Graph Representations",
  "Tree Basics",
  "Binary Tree Types",
  "Tree Traversals",
];

const questions = {
  "Graph Basics": {
    200: {
      q: "What does 'V' represent in the graph formula G = (V, E)?",
      a: "Set of vertices",
    },
    400: {
      q: "What is a non-linear data structure consisting of nodes and edges?",
      a: "Graph",
    },
    600: {
      q: "What term describes a point or object in a graph?",
      a: "Vertex or Node",
    },
    800: { q: "What is the pair (v, w) in a graph called?", a: "Edge" },
    1000: {
      q: "What is the formula used to represent a graph?",
      a: "G = (V, E)",
    },
  },
  "Graph Types": {
    200: { q: "What type of graph has no edges?", a: "Null Graph" },
    400: {
      q: "What is a graph with at least one loop or multiple edges called?",
      a: "Multigraph",
    },
    600: {
      q: "What type of graph has an edge between every pair of vertices?",
      a: "Complete Graph",
    },
    800: {
      q: "What is a graph consisting of a single cycle called?",
      a: "Cycle Graph",
    },
    1000: {
      q: "What is a graph where all vertices have the same degree?",
      a: "Regular Graph",
    },
  },
  "Graph Properties": {
    200: {
      q: "What is a graph called if all vertices are connected by some path?",
      a: "Connected Graph",
    },
    400: {
      q: "What type of graph has edges with values like distance or time?",
      a: "Weighted Graph",
    },
    600: {
      q: "What is a graph with directed edges called?",
      a: "Directed Graph or Digraph",
    },
    800: {
      q: "What is an edge that starts and ends on the same vertex called?",
      a: "Loop",
    },
    1000: {
      q: "What is a path that begins and ends at the same node called?",
      a: "Cycle",
    },
  },
  "Graph Terminology": {
    200: {
      q: "What is the number of edges touching a vertex called?",
      a: "Degree",
    },
    400: {
      q: "What term describes two vertices connected directly by an edge?",
      a: "Adjacent or Neighbors",
    },
    600: {
      q: "What is a sequence of edges from one vertex to another called?",
      a: "Path",
    },
    800: { q: "What is a graph with no cycles called?", a: "Acyclic Graph" },
    1000: {
      q: "What is a digraph where every pair of vertices has a path in both directions?",
      a: "Strongly Connected",
    },
  },
  "Graph Representations": {
    200: {
      q: "What is a common matrix used to represent a graph?",
      a: "Adjacency Matrix",
    },
    400: {
      q: "What graph representation uses a list of neighbors for each vertex?",
      a: "Adjacency List",
    },
    600: {
      q: "Which representation is more space-efficient for sparse graphs?",
      a: "Adjacency List",
    },
    800: {
      q: "In an adjacency matrix, what does a 1 represent?",
      a: "An edge between two vertices",
    },
    1000: {
      q: "Which representation allows faster edge lookup?",
      a: "Adjacency Matrix",
    },
  },
  "Tree Basics": {
    200: {
      q: "What is a hierarchical structure with parent-child relationships?",
      a: "Tree",
    },
    400: { q: "What is the top node of a tree called?", a: "Root" },
    600: { q: "What are nodes with no children called?", a: "Leaf nodes" },
    800: {
      q: "What is the process of visiting every node in a tree called?",
      a: "Traversal",
    },
    1000: {
      q: "What is a tree where each node has at most two children?",
      a: "Binary Tree",
    },
  },
  "Binary Tree Types": {
    200: {
      q: "What BST maintains height balance with at most one difference?",
      a: "AVL Tree",
    },
    400: {
      q: "What tree has left children less than and right children greater than the parent?",
      a: "Binary Search Tree (BST)",
    },
    600: {
      q: "What is a binary tree where all levels are fully filled except possibly the last?",
      a: "Complete Binary Tree",
    },
    800: {
      q: "What is a binary tree where each node has either 0 or 2 children?",
      a: "Full Binary Tree",
    },
    1000: {
      q: "What is a binary tree where all leaf nodes are at the same level?",
      a: "Perfect Binary Tree",
    },
  },
  "Tree Traversals": {
    200: {
      q: "What traversal visits nodes level by level?",
      a: "Breadth-First Search (BFS)",
    },
    400: {
      q: "What DFS traversal visits root, then left, then right?",
      a: "Preorder",
    },
    600: {
      q: "What DFS traversal visits left, root, then right?",
      a: "Inorder",
    },
    800: {
      q: "What DFS traversal visits left, right, then root?",
      a: "Postorder",
    },
    1000: {
      q: "What are the two main categories of tree traversal methods?",
      a: "BFS and DFS",
    },
  },
};

let currentPlayer = 1;
let scores = { player1: 0, player2: 0 };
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
      tile.textContent = `$${value}`;
      tile.onclick = () => openQuestion(category, value);
      tile.dataset.id = `${category}-${value}`;
      board.appendChild(tile);
    });
  });
}

function openQuestion(category, value) {
  const questionId = `${category}-${value}`;
  if (answeredQuestions.has(questionId)) return;

  currentValue = value;
  const question = questions[category][value];

  document.getElementById("questionText").textContent = question.q;
  document.getElementById("answerReveal").textContent = question.a;
  document.getElementById("answerReveal").classList.remove("show");
  document.getElementById("modal").classList.add("active");
}

function showAnswer() {
  document.getElementById("answerReveal").classList.add("show");
}

function scoreAnswer(isCorrect) {
  const questionId = document.querySelector(
    ".modal.active #questionText"
  ).textContent;
  const tiles = document.querySelectorAll("#board .tile");

  tiles.forEach((tile) => {
    if (tile.textContent === `$${currentValue}`) {
      const category =
        categories[Array.from(tiles).indexOf(tile) % categories.length];
      if (questions[category] && questions[category][currentValue]) {
        const tileId = `${category}-${currentValue}`;
        if (questions[category][currentValue].q === questionId) {
          tile.classList.add("answered");
          answeredQuestions.add(tileId);
        }
      }
    }
  });

  if (isCorrect) {
    scores[`player${currentPlayer}`] += currentValue;
  } else {
    scores[`player${currentPlayer}`] -= currentValue;
  }

  updateScores();
  closeModal();
  currentPlayer = currentPlayer === 1 ? 2 : 1;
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
  updateScores();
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
    updateScores2();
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
