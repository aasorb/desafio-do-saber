/* ===== CARTÕES PERSONALIZADOS ===== */
// Os cartões criados na página meus-cartoes.html ficam salvos neste navegador.
// Eles são adicionados às perguntas oficiais antes de começar a partida.
if (typeof questions !== "undefined") {
  try {
    const customCards = JSON.parse(localStorage.getItem("desafioDoSaber_cartoesPersonalizados") || "[]");
    customCards.forEach(function (card) {
      if (card && card.theme && card.question && card.answer && Array.isArray(card.wrong) && card.wrong.length === 3) {
        questions.push({
          theme: card.theme,
          level: Number(card.level) || 1,
          question: card.question,
          answer: card.answer,
          wrong: card.wrong,
          explanation: card.explanation || ""
        });
      }
    });
  } catch (error) {
    console.warn("Não foi possível carregar os cartões personalizados.", error);
  }
}

/* ===== BOTÕES DE NAVEGAÇÃO ===== */

const voltarButton = document.getElementById("voltarButton");

if (voltarButton) {
  voltarButton.addEventListener("click", function () {
    window.location.href = "index.html";
  });
}

const customCardsButton = document.getElementById("customCardsButton");
if (customCardsButton) {
  customCardsButton.addEventListener("click", function () {
    window.location.href = "meus-cartoes.html";
  });
}

const playButton = document.getElementById("playButton");

if (playButton) {
  playButton.addEventListener("click", function () {
    window.location.href = "jogo.html";
  });
}

/* ===== CONFIGURAÇÕES DO JOGO ===== */

const themes = ["artes", "ciencia", "entretenimento", "esportes", "geohist", "concursos"];

const themeNames = {
  artes: "ARTES",
  ciencia: "CIÊNCIAS E TECNOLOGIA",
  entretenimento: "ENTRETENIMENTO",
  esportes: "ESPORTES",
  geohist: "GEOGRAFIA E HISTÓRIA",
  concursos: "CONCURSOS"
};

// Ícone de cada tema (aparece nas casas e na legenda)
const themeIcons = {
  artes: "🎨",
  ciencia: "🔬",
  entretenimento: "🎬",
  esportes: "⚽",
  geohist: "🌍",
  concursos: "📚"
};

// Peso de cada matéria (multiplica os pontos)
const themeWeights = {
  artes: 1.5,
  ciencia: 1.5,
  entretenimento: 1,
  esportes: 1,
  geohist: 1.5,
  concursos: 2
};

// Pontos base de cada nível de pergunta
const levelPoints = {
  1: 10,
  2: 20,
  3: 30
};

// Peças que os jogadores podem escolher
const pieces = ["🚗", "🎩", "🐶", "🚀", "👑", "🐱"];

// Cor da borda de cada jogador
const playerColors = ["#e74c3c", "#3498db", "#f1c40f", "#2ecc71", "#9b59b6", "#ecf0f1"];

// Tamanho do tabuleiro: no celular é um retângulo em pé, no computador é um quadrado
const isPhone = window.matchMedia("(max-width: 800px)").matches;
const COLS = isPhone ? 10 : 14;
const ROWS = isPhone ? 15 : 14;

// Última casa (celular: 0 a 45, computador: 0 a 51)
const LAST_CELL = 2 * (COLS + ROWS) - 5;

// Casas dos cantos do anel
const CORNER_BL = COLS - 1; // canto inferior esquerdo
const CORNER_TL = COLS + ROWS - 2; // canto superior esquerdo
const CORNER_TR = 2 * COLS + ROWS - 3; // canto superior direito

// Pontos mínimos para disputar a pergunta final
const MIN_POINTS_TO_WIN = 200;

// Onde ficam as bolinhas de cada número do dado (grade 3x3, posições de 0 a 8)
const pipPositions = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

// Quanto o cubo gira para mostrar cada número: [eixo X, eixo Y] em graus
const diceRotations = {
  1: [0, 0],
  2: [-90, 0],
  3: [0, -90],
  4: [0, 90],
  5: [90, 0],
  6: [0, 180]
};

/* ===== ESTADO DO JOGO ===== */

const board = document.getElementById("board");

let players = [];
let currentPlayerIndex = 0;
let currentQuestion = null;
let lastAnswerCorrect = false;
let turnBusy = false;
let finalQuestion = false;
let gameOver = false;
let diceSpins = 0;

// Perguntas que já saíram (para não repetir até acabar as do tema)
const usedQuestions = [];

/* ===== FUNÇÕES ===== */

// Espera um tempo (em milissegundos). Usada com "await".
function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

// Embaralha uma lista (sem mexer na original)
function shuffle(list) {
  const copy = list.slice();

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }

  return copy;
}

function getCurrentPlayer() {
  return players[currentPlayerIndex];
}

function calculatePoints(question) {
  return Math.round(levelPoints[question.level] * themeWeights[question.theme]);
}

// Trava ou libera os botões do dado
function setTurnBusy(value) {
  turnBusy = value;

  const rollButton = document.getElementById("rollButton");
  const manualButton = document.getElementById("manualButton");

  if (rollButton) {
    rollButton.disabled = value;
  }

  if (manualButton) {
    manualButton.disabled = value;
  }
}

// Linha e coluna de cada casa no anel
function getCellPosition(i) {
  if (i <= CORNER_BL) {
    return [ROWS, COLS - i]; // embaixo, indo para a esquerda
  }

  if (i <= CORNER_TL) {
    return [ROWS - (i - CORNER_BL), 1]; // lado esquerdo, subindo
  }

  if (i <= CORNER_TR) {
    return [1, 1 + (i - CORNER_TL)]; // em cima, indo para a direita
  }

  return [1 + (i - CORNER_TR), COLS]; // lado direito, descendo
}

function drawPlayers() {
  const oldTokens = document.querySelectorAll(".token");

  oldTokens.forEach(function (token) {
    token.remove();
  });

  const cells = document.querySelectorAll(".cell");

  players.forEach(function (player) {
    const area = cells[player.position].querySelector(".token-area");

    const token = document.createElement("div");
    token.classList.add("token");
    token.textContent = player.piece;
    token.style.borderColor = player.color;
    token.title = player.name;

    area.appendChild(token);
  });

  updateScoreboard();
}

function fillRanking(container) {
  container.innerHTML = "";

  const ranking = players.slice().sort(function (a, b) {
    return b.score - a.score;
  });

  ranking.forEach(function (player, index) {
    const row = document.createElement("div");
    row.classList.add("score-row");

    if (player === getCurrentPlayer()) {
      row.classList.add("current");
    }

    const piece = document.createElement("span");
    piece.classList.add("score-piece");
    piece.textContent = player.piece;
    piece.style.borderColor = player.color;

    const name = document.createElement("span");
    name.classList.add("score-name");
    name.textContent = index + 1 + "º " + player.name;

    const points = document.createElement("span");
    points.classList.add("score-points");
    points.textContent = player.score + " pts";

    row.appendChild(piece);
    row.appendChild(name);
    row.appendChild(points);
    container.appendChild(row);
  });
}

function updateScoreboard() {
  const scoreboard = document.getElementById("scoreboard");

  if (scoreboard) {
    fillRanking(scoreboard);
  }
}

function updateTurnText(message) {
  const turnText = document.getElementById("turnText");
  const messageText = document.getElementById("messageText");

  if (!turnText || players.length === 0) {
    return;
  }

  const player = getCurrentPlayer();
  turnText.textContent =
    "Vez de: " + player.piece + " " + player.name + " (casa " + player.position + ")";
  messageText.textContent = message;
}

// Sorteia uma pergunta do tema, evitando as que já saíram
function pickFromTheme(theme) {
  const themeQuestions = questions.filter(function (q) {
    return q.theme === theme;
  });

  let available = themeQuestions.filter(function (q) {
    return !usedQuestions.includes(q);
  });

  // Se todas já saíram, libera de novo as perguntas desse tema
  if (available.length === 0) {
    themeQuestions.forEach(function (q) {
      const index = usedQuestions.indexOf(q);

      if (index !== -1) {
        usedQuestions.splice(index, 1);
      }
    });

    available = themeQuestions;
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  usedQuestions.push(chosen);

  return chosen;
}

function pickQuestion(position) {
  return pickFromTheme(themes[position % themes.length]);
}

// Mostra a carta com a pergunta e as alternativas
function showQuestionCard(themeText) {
  const player = getCurrentPlayer();
  const optionsBox = document.getElementById("cardOptions");

  document.getElementById("cardPlayer").textContent =
    "Vez de: " + player.piece + " " + player.name;
  document.getElementById("cardTheme").textContent = themeText;
  document.getElementById("cardQuestion").textContent = currentQuestion.question;

  // Alternativas embaralhadas: a certa + as erradas
  const options = shuffle([currentQuestion.answer].concat(currentQuestion.wrong));
  const letters = ["A", "B", "C", "D"];

  optionsBox.innerHTML = "";

  options.forEach(function (option, index) {
    const button = document.createElement("button");
    button.classList.add("option-button");
    button.dataset.option = option;
    button.textContent = letters[index] + ") " + option;

    button.addEventListener("click", function () {
      answerQuestion(option, button);
    });

    optionsBox.appendChild(button);
  });

  document.getElementById("cardAnswerBox").classList.add("hidden");
  document.getElementById("continueButton").classList.add("hidden");
  document.getElementById("questionCard").classList.remove("hidden");
}

// O jogador escolheu uma alternativa
function answerQuestion(chosen, clickedButton) {
  const correct = chosen === currentQuestion.answer;
  const buttons = document.querySelectorAll(".option-button");

  buttons.forEach(function (button) {
    button.disabled = true;

    if (button.dataset.option === currentQuestion.answer) {
      button.classList.add("correct");
    }
  });

  if (!correct) {
    clickedButton.classList.add("wrong");
  }

  document.getElementById("cardResult").textContent = correct ? "✅ ACERTOU!" : "❌ ERROU!";
  document.getElementById("cardAnswer").textContent = "Resposta: " + currentQuestion.answer;
  document.getElementById("cardExplanation").textContent = currentQuestion.explanation;

  document.getElementById("cardAnswerBox").classList.remove("hidden");
  document.getElementById("continueButton").classList.remove("hidden");

  lastAnswerCorrect = correct;
}

function openQuestion() {
  currentQuestion = pickQuestion(getCurrentPlayer().position);

  showQuestionCard(
    themeNames[currentQuestion.theme] + " • vale " + calculatePoints(currentQuestion) + " pts"
  );
}

function openThemeChoice() {
  const player = getCurrentPlayer();

  document.getElementById("themeChoicePlayer").textContent =
    player.piece + " " + player.name + " chegou à casa final!";

  document.getElementById("themeChoiceCard").classList.remove("hidden");
}

function startFinalQuestion(theme) {
  document.getElementById("themeChoiceCard").classList.add("hidden");

  finalQuestion = true;
  currentQuestion = pickFromTheme(theme);

  showQuestionCard("PERGUNTA FINAL • " + themeNames[theme]);
}

function endGame(winner) {
  gameOver = true;

  document.getElementById("winnerName").textContent = winner.piece + " " + winner.name + " venceu!";
  fillRanking(document.getElementById("winnerRanking"));
  document.getElementById("winnerCard").classList.remove("hidden");
}

function closeQuestion(correct) {
  const player = getCurrentPlayer();
  let message = "";

  document.getElementById("questionCard").classList.add("hidden");

  if (finalQuestion) {
    finalQuestion = false;

    if (correct) {
      endGame(player);
      return;
    }

    message = player.name + " errou a pergunta final e tenta de novo na próxima rodada.";
  } else if (correct) {
    const points = calculatePoints(currentQuestion);
    player.score = player.score + points;
    message = player.name + " acertou e ganhou " + points + " pontos!";
  } else {
    player.position = player.previousPosition;
    message = player.name + " errou e voltou para a casa " + player.position + ".";
  }

  if (player.position === LAST_CELL && player.score < MIN_POINTS_TO_WIN) {
    message =
      message + " Faltam " + (MIN_POINTS_TO_WIN - player.score) + " pontos para a pergunta final.";
  }

  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;

  drawPlayers();
  updateTurnText(message);
  setTurnBusy(false);
}

// Gira o cubo para mostrar o número sorteado
function showDice(value) {
  const cube = document.getElementById("cube");

  diceSpins = diceSpins + 1;

  const x = diceRotations[value][0] + 720 * diceSpins;
  const y = diceRotations[value][1] + 720 * diceSpins;

  cube.style.transform = "rotateX(" + x + "deg) rotateY(" + y + "deg)";
}

// Anda casa por casa e depois abre a pergunta
async function playTurn(steps) {
  const player = getCurrentPlayer();

  player.previousPosition = player.position;

  for (let s = 0; s < steps && player.position < LAST_CELL; s++) {
    player.position = player.position + 1;
    drawPlayers();
    await wait(200);
  }

  await wait(300);

  const canPlayFinal = player.position === LAST_CELL && player.score >= MIN_POINTS_TO_WIN;

  if (canPlayFinal) {
    openThemeChoice();
  } else {
    openQuestion();
  }
}

// Uma jogada completa: gira o dado, espera, anda e pergunta
async function takeTurn(value) {
  if (turnBusy || gameOver || players.length === 0) {
    return;
  }

  setTurnBusy(true);
  showDice(value);

  await wait(1100);
  await playTurn(value);
}

function buildNameInputs() {
  const playerCount = document.getElementById("playerCount");
  const nameInputs = document.getElementById("nameInputs");
  const count = parseInt(playerCount.value);

  nameInputs.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const row = document.createElement("div");
    row.classList.add("player-row");

    const pieceSelect = document.createElement("select");
    pieceSelect.classList.add("piece-select");
    pieceSelect.name = "player" + (i + 1) + "Piece";
    pieceSelect.setAttribute("aria-label", "Peça do jogador " + (i + 1));

    pieces.forEach(function (piece) {
      const option = document.createElement("option");
      option.value = piece;
      option.textContent = piece;
      pieceSelect.appendChild(option);
    });

    pieceSelect.value = pieces[i];

    const input = document.createElement("input");
    input.type = "text";
    input.classList.add("name-input");
    input.name = "player" + (i + 1) + "Name";
    input.setAttribute("aria-label", "Nome do jogador " + (i + 1));
    input.placeholder = "Jogador " + (i + 1);
    input.maxLength = 12;

    row.appendChild(pieceSelect);
    row.appendChild(input);
    nameInputs.appendChild(row);
  }
}

// Cria as 6 faces do cubo, cada uma com suas bolinhas
function buildDice() {
  const cube = document.getElementById("cube");

  if (!cube) {
    return;
  }

  for (let value = 1; value <= 6; value++) {
    const face = document.createElement("div");
    face.classList.add("face");
    face.classList.add("face-" + value);

    for (let k = 0; k < 9; k++) {
      const pip = document.createElement("i");

      if (pipPositions[value].includes(k)) {
        pip.classList.add("pip");
      }

      face.appendChild(pip);
    }

    cube.appendChild(face);
  }
}

/* ===== TABULEIRO ===== */

if (board) {
  // Diz ao CSS quantas colunas e linhas a grade tem
  board.style.setProperty("--cols", COLS);
  board.style.setProperty("--rows", ROWS);

  // O painel central ocupa tudo que está dentro do anel
  const center = document.querySelector(".board-center");
  center.style.gridArea = "2 / 2 / " + ROWS + " / " + COLS;

  for (let i = 0; i <= LAST_CELL; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");

    // Posição na grade
    const position = getCellPosition(i);
    cell.style.gridRow = position[0];
    cell.style.gridColumn = position[1];

    // Lado do tabuleiro (decide de que lado fica a faixa colorida)
    let side = "b";

    if (i > CORNER_BL) {
      side = "l";
    }

    if (i > CORNER_TL) {
      side = "t";
    }

    if (i > CORNER_TR) {
      side = "r";
    }

    cell.classList.add("side-" + side);

    // Cantos arredondados
    if (i === 0) {
      cell.classList.add("corner-br");
    }

    if (i === CORNER_BL) {
      cell.classList.add("corner-bl");
    }

    if (i === CORNER_TL) {
      cell.classList.add("corner-tl");
    }

    if (i === CORNER_TR) {
      cell.classList.add("corner-tr");
    }

    // Número e ícone da casa
    const number = document.createElement("span");
    number.classList.add("cell-number");
    number.textContent = i;

    const icon = document.createElement("span");
    icon.classList.add("cell-icon");

    if (i === 0) {
      cell.classList.add("start-cell");
      icon.textContent = "🏁";
    } else {
      const theme = themes[i % themes.length];

      cell.classList.add("theme-" + theme);
      icon.classList.add("theme-icon");
      icon.textContent = themeIcons[theme];

      if (i === LAST_CELL) {
        cell.classList.add("final-cell");
        icon.classList.remove("theme-icon");
        icon.textContent = "🏆";
      }
    }

    if (i !== 0) {
      cell.appendChild(number);
    }

    cell.appendChild(icon);

    const area = document.createElement("div");
    area.classList.add("token-area");
    cell.appendChild(area);

    board.appendChild(cell);
  }

  buildDice();
  drawPlayers();
}

/* ===== ÍCONES DO MONTE DE CARTAS (centro do tabuleiro) ===== */

const deckIcons = document.getElementById("deckIcons");

if (deckIcons) {
  deckIcons.textContent = themes
    .map(function (theme) {
      return themeIcons[theme];
    })
    .join(" ");
}

/* ===== LEGENDA DOS TEMAS ===== */

const legend = document.getElementById("legend");

if (legend) {
  themes.forEach(function (theme) {
    const item = document.createElement("div");
    item.classList.add("legend-item");

    const color = document.createElement("span");
    color.classList.add("legend-color");
    color.classList.add("theme-" + theme);
    color.textContent = themeIcons[theme];

    const name = document.createElement("span");
    name.textContent = themeNames[theme];

    item.appendChild(color);
    item.appendChild(name);
    legend.appendChild(item);
  });
}

/* ===== REGRA DA PERGUNTA FINAL (texto no placar) ===== */

const finalRuleNote = document.getElementById("finalRuleNote");

if (finalRuleNote) {
  finalRuleNote.textContent =
    "Para a pergunta final: chegue à casa 🏆 com pelo menos " + MIN_POINTS_TO_WIN + " pontos.";
}

/* ===== ESCOLHA DO TEMA DA PERGUNTA FINAL ===== */

const themeChoiceButtons = document.getElementById("themeChoiceButtons");

if (themeChoiceButtons) {
  themes.forEach(function (theme) {
    const button = document.createElement("button");
    button.classList.add("theme-" + theme);
    button.textContent = themeNames[theme];

    button.addEventListener("click", function () {
      startFinalQuestion(theme);
    });

    themeChoiceButtons.appendChild(button);
  });
}

/* ===== TELA DE NOVA PARTIDA ===== */

const setupCard = document.getElementById("setupCard");

if (setupCard) {
  const playerCount = document.getElementById("playerCount");
  const nameInputs = document.getElementById("nameInputs");
  const startGameButton = document.getElementById("startGameButton");

  buildNameInputs();
  playerCount.addEventListener("change", buildNameInputs);

  startGameButton.addEventListener("click", function () {
    const rows = nameInputs.querySelectorAll(".player-row");
    const chosenPieces = [];
    let repeated = false;

    rows.forEach(function (row) {
      const piece = row.querySelector("select").value;

      if (chosenPieces.includes(piece)) {
        repeated = true;
      }

      chosenPieces.push(piece);
    });

    if (repeated) {
      alert("Cada jogador precisa escolher uma peça diferente.");
      return;
    }

    players = [];

    rows.forEach(function (row, index) {
      const piece = row.querySelector("select").value;
      const name = row.querySelector("input").value.trim() || "Jogador " + (index + 1);

      players.push({
        name: name,
        piece: piece,
        color: playerColors[index],
        position: 0,
        previousPosition: 0,
        score: 0
      });
    });

    currentPlayerIndex = 0;
    setupCard.classList.add("hidden");

    drawPlayers();
    updateTurnText("");
    setTurnBusy(false);
  });
}

/* ===== DADO, CARTA DE PERGUNTA E FIM DE JOGO ===== */

const diceZone = document.getElementById("diceZone");

if (diceZone) {
  const modeInputs = document.querySelectorAll('input[name="diceMode"]');
  const virtualDice = document.getElementById("virtualDice");
  const manualDice = document.getElementById("manualDice");
  const rollButton = document.getElementById("rollButton");
  const manualInput = document.getElementById("manualInput");
  const manualButton = document.getElementById("manualButton");

  const continueButton = document.getElementById("continueButton");
  const newGameButton = document.getElementById("newGameButton");

  modeInputs.forEach(function (input) {
    input.addEventListener("change", function () {
      if (input.value === "virtual") {
        virtualDice.classList.remove("hidden");
        manualDice.classList.add("hidden");
      } else {
        virtualDice.classList.add("hidden");
        manualDice.classList.remove("hidden");
      }
    });
  });

  rollButton.addEventListener("click", function () {
    const result = Math.floor(Math.random() * 6) + 1;
    takeTurn(result);
  });

  manualButton.addEventListener("click", function () {
    const value = parseInt(manualInput.value);

    if (value >= 1 && value <= 6) {
      manualInput.value = "";
      takeTurn(value);
    } else {
      alert("Digite um número de 1 a 6");
    }
  });

  continueButton.addEventListener("click", function () {
    closeQuestion(lastAnswerCorrect);
  });

  newGameButton.addEventListener("click", function () {
    window.location.reload();
  });
}

/* ===== MENU RETRÁTIL ===== */

const menuButton = document.getElementById("menuButton");
const closeMenuButton = document.getElementById("closeMenuButton");
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");

function openMenu() {
  sidebar.classList.add("open");
  sidebarBackdrop.classList.add("show");
}

function closeMenu() {
  sidebar.classList.remove("open");
  sidebarBackdrop.classList.remove("show");
}

if (sidebar) {
  menuButton.addEventListener("click", openMenu);
  closeMenuButton.addEventListener("click", closeMenu);
  sidebarBackdrop.addEventListener("click", closeMenu);
}