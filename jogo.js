"use strict";

/* =========================================================
   CARTÕES PERSONALIZADOS E BANCO DE PERGUNTAS
========================================================= */

const CHAVE_CARTOES = "desafio-do-saber:cartoes:v1";
const CHAVE_CARTOES_ANTIGA = "desafioDoSaber_cartoesPersonalizados";

const DIFICULDADE_NIVEL = {
  facil: 1,
  normal: 2,
  dificil: 3,
};

const CATEGORIAS_ANTIGAS = {
  artes: "assuntos-gerais",
  ciencia: "assuntos-gerais",
  entretenimento: "entretenimento",
  esportes: "assuntos-gerais",
  geohist: "assuntos-gerais",
  concursos: "concursos",
};

function possuiPersonalizacaoVisual(card) {
  return Boolean(
    card &&
    ((typeof card.cardTitle === "string" && card.cardTitle.trim()) ||
      (typeof card.collection === "string" && card.collection.trim()) ||
      (typeof card.hint === "string" && card.hint.trim()) ||
      (typeof card.image === "string" && card.image.trim()) ||
      (typeof card.knowledgeArea === "string" && card.knowledgeArea.trim()) ||
      (typeof card.specificSubject === "string" &&
        card.specificSubject.trim())),
  );
}

const perguntasOficiais =
  typeof questions !== "undefined"
    ? questions.map(function (q) {
        const theme =
          CATEGORIAS_ANTIGAS[q.theme] || q.theme || "assuntos-gerais";

        return {
          ...q,
          theme,
          originalTheme: q.theme,
          category: theme,
          source: "oficial",
          hasCustomDesign: possuiPersonalizacaoVisual(q),
        };
      })
    : [];

function carregarPerguntasPersonalizadas() {
  try {
    const dados = localStorage.getItem(CHAVE_CARTOES);
    const dadosAntigos = localStorage.getItem(CHAVE_CARTOES_ANTIGA);

    const cartoesNovos = dados ? JSON.parse(dados) : [];
    const cartoesAntigos = dadosAntigos ? JSON.parse(dadosAntigos) : [];

    const cartoes = [
      ...(Array.isArray(cartoesNovos) ? cartoesNovos : []),
      ...(Array.isArray(cartoesAntigos) ? cartoesAntigos : []),
    ];

    return cartoes
      .map(function (card) {
        if (!card || typeof card !== "object") return null;

        // FORMATO ANTIGO
        if (
          card.theme &&
          card.question &&
          card.answer &&
          Array.isArray(card.wrong) &&
          card.wrong.length === 3
        ) {
          const theme = CATEGORIAS_ANTIGAS[card.theme] || card.theme;

          return {
            ...card,
            theme,
            category: theme,
            level: Number(card.level) || 1,
            question: card.question,
            answer: card.answer,
            wrong: card.wrong,
            explanation: card.explanation || "",
            cardTitle: card.cardTitle || "",
            collection: card.collection || "",
            cardColor: card.cardColor || "",
            hint: card.hint || "",
            image: card.image || "",
            knowledgeArea: card.knowledgeArea || "",
            specificSubject: card.specificSubject || "",
            hasCustomDesign: possuiPersonalizacaoVisual(card),
            source: "personalizado",
          };
        }

        // FORMATO NOVO
        if (
          card.category &&
          card.question &&
          card.options &&
          ["A", "B", "C", "D"].every(function (letra) {
            return (
              typeof card.options[letra] === "string" &&
              card.options[letra].trim() !== ""
            );
          }) &&
          ["A", "B", "C", "D"].includes(card.correctAnswer)
        ) {
          const resposta = card.options[card.correctAnswer];

          const erradas = ["A", "B", "C", "D"]
            .filter(function (letra) {
              return letra !== card.correctAnswer;
            })
            .map(function (letra) {
              return card.options[letra];
            });

          const theme = CATEGORIAS_ANTIGAS[card.category] || card.category;

          return {
            ...card,
            id: card.id,
            theme,
            category: theme,
            level:
              DIFICULDADE_NIVEL[String(card.difficulty || "").toLowerCase()] ||
              2,
            question: card.question,
            answer: resposta,
            wrong: erradas,
            explanation: card.explanation || "",
            knowledgeArea: card.knowledgeArea || "",
            specificSubject: card.specificSubject || "",
            schoolYear: card.schoolYear || "",
            cardTitle: card.cardTitle || "",
            collection: card.collection || "",
            cardColor: card.cardColor || "",
            hint: card.hint || "",
            image: card.image || "",
            favorite: Boolean(card.favorite),
            hasCustomDesign: possuiPersonalizacaoVisual(card),
            source: "personalizado",
          };
        }

        return null;
      })
      .filter(Boolean);
  } catch (error) {
    console.error("Erro ao carregar cartões personalizados:", error);
    return [];
  }
}

const perguntasPersonalizadas = carregarPerguntasPersonalizadas();

if (typeof questions !== "undefined") {
  questions.length = 0;
  questions.push(...perguntasOficiais, ...perguntasPersonalizadas);
} else {
  console.error("O arquivo questions.js não foi carregado.");
}

console.log("Perguntas oficiais:", perguntasOficiais.length);
console.log("Cartões personalizados:", perguntasPersonalizadas.length);
console.log(
  "Total de perguntas:",
  perguntasOficiais.length + perguntasPersonalizadas.length,
);

/* =========================================================
   BOTÕES DE NAVEGAÇÃO
========================================================= */

function voltarParaInicio() {
  window.location.href = "index.html";
}

const voltarButton = document.getElementById("voltarButton");
const backHomeButton = document.getElementById("backHomeButton");
const winnerHomeButton = document.getElementById("winnerHomeButton");

if (voltarButton) {
  voltarButton.addEventListener("click", voltarParaInicio);
}

if (backHomeButton) {
  backHomeButton.addEventListener("click", voltarParaInicio);
}

if (winnerHomeButton) {
  winnerHomeButton.addEventListener("click", voltarParaInicio);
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

/* =========================================================
   CONFIGURAÇÕES DO JOGO
========================================================= */

const themes = [
  "educacao",
  "concursos",
  "faculdade",
  "entretenimento",
  "assuntos-gerais",
  "atualidades",
];

const themeNames = {
  educacao: "EDUCAÇÃO",
  concursos: "CONCURSOS",
  faculdade: "FACULDADE",
  entretenimento: "ENTRETENIMENTO",
  "assuntos-gerais": "ASSUNTOS GERAIS",
  atualidades: "ATUALIDADES",
};

const themeIcons = {
  educacao: "🎓",
  concursos: "📚",
  faculdade: "🏫",
  entretenimento: "🎬",
  "assuntos-gerais": "🌍",
  atualidades: "📰",
};

const themeWeights = {
  educacao: 1.5,
  concursos: 2,
  faculdade: 2,
  entretenimento: 1,
  "assuntos-gerais": 1.5,
  atualidades: 1.5,
};

const levelPoints = {
  1: 10,
  2: 20,
  3: 30,
};

const pieces = ["🚗", "🎩", "🐶", "🚀", "👑", "🐱"];

const playerColors = [
  "#e74c3c",
  "#3498db",
  "#f1c40f",
  "#2ecc71",
  "#9b59b6",
  "#ecf0f1",
];

/* =========================================================
   CONFIGURAÇÃO DO TABULEIRO
========================================================= */

const TOTAL_CELLS = 40;
const COLS = 11;
const ROWS = 11;
const LAST_CELL = TOTAL_CELLS - 1;

const CORNER_BL = 10;
const CORNER_TL = 20;
const CORNER_TR = 30;

const TOTAL_LAPS = 3;
const MIN_POINTS_TO_WIN = 200;

const pipPositions = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

const diceRotations = {
  1: [0, 0],
  2: [-90, 0],
  3: [0, -90],
  4: [0, 90],
  5: [90, 0],
  6: [0, 180],
};

/* =========================================================
   ELEMENTOS DO HTML
========================================================= */

const board = document.getElementById("board");
const setupCard = document.getElementById("setupCard");
const winnerCard = document.getElementById("winnerCard");
const questionCard = document.getElementById("questionCard");
const themeChoiceCard = document.getElementById("themeChoiceCard");

const openSetupButton = document.getElementById("openSetupButton");
const startGameButton = document.getElementById("startGameButton");
const newGameButton = document.getElementById("newGameButton");

/* =========================================================
   ESTADO DO JOGO
========================================================= */

let players = [];
let currentPlayerIndex = 0;
let currentQuestion = null;
let lastAnswerCorrect = false;

let turnBusy = false;
let finalQuestion = false;
let gameOver = false;
let gameStarted = false;

let diceSpins = 0;

const usedQuestions = [];

/* =========================================================
   FUNÇÕES GERAIS
========================================================= */

function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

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
  const level = levelPoints[question.level] || 10;
  const weight = themeWeights[question.theme] || 1;

  return Math.round(level * weight);
}

function setTurnBusy(value) {
  turnBusy = value;

  const rollButton = document.getElementById("rollButton");
  const manualButton = document.getElementById("manualButton");

  const disabled = value || !gameStarted || gameOver;

  if (rollButton) rollButton.disabled = disabled;
  if (manualButton) manualButton.disabled = disabled;
}

function getCellPosition(i) {
  if (i <= CORNER_BL) return [ROWS, COLS - i];

  if (i <= CORNER_TL) {
    return [ROWS - (i - CORNER_BL), 1];
  }

  if (i <= CORNER_TR) {
    return [1, 1 + (i - CORNER_TL)];
  }

  return [1 + (i - CORNER_TR), COLS];
}

/* =========================================================
   JOGADORES E PLACAR
========================================================= */

function drawPlayers() {
  document.querySelectorAll(".token").forEach(function (token) {
    token.remove();
  });

  const cells = document.querySelectorAll(".cell");

  players.forEach(function (player) {
    const cell = cells[player.position];

    if (!cell) return;

    const area = cell.querySelector(".token-area");

    if (!area) return;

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
  if (!container) return;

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

  if (!turnText || players.length === 0) return;

  const player = getCurrentPlayer();

  turnText.textContent =
    "Vez de: " +
    player.piece +
    " " +
    player.name +
    " (casa " +
    (player.position === 0 ? "40 / 0" : player.position) +
    ") • Voltas: " +
    player.laps +
    "/" +
    TOTAL_LAPS;

  if (messageText) {
    messageText.textContent = message;
  }
}

/* =========================================================
   SORTEIO DE PERGUNTAS
========================================================= */

function pickFromTheme(theme) {
  const themeQuestions = questions.filter(function (q) {
    return q.theme === theme;
  });

  const availableTheme = themeQuestions.filter(function (q) {
    return !usedQuestions.includes(q);
  });

  const availableAll = questions.filter(function (q) {
    return !usedQuestions.includes(q);
  });

  const questionPool =
    availableTheme.length > 0 ? availableTheme : availableAll;

  if (questionPool.length === 0) {
    console.warn("Todas as perguntas já foram utilizadas nesta partida.");

    alert(
      "As perguntas disponíveis acabaram! Cadastre novas perguntas para continuar.",
    );

    return null;
  }

  const chosen = questionPool[Math.floor(Math.random() * questionPool.length)];

  usedQuestions.push(chosen);

  return chosen;
}

/* =========================================================
   CARTÃO DA PERGUNTA
========================================================= */

function showQuestionCard(themeText) {
  const player = getCurrentPlayer();

  const optionsBox = document.getElementById("cardOptions");
  const questionBox = document.querySelector(".question-box");

  if (!optionsBox || !questionBox || !currentQuestion) return;

  // Remove o visual do cartão anterior.
  const oldVisual = document.getElementById("customCardVisual");

  if (oldVisual) {
    oldVisual.remove();
  }

  // Remove a lâmpada e a dica anterior.
  const oldHintControl = document.getElementById("hintControl");

  if (oldHintControl) {
    oldHintControl.remove();
  }

  // Limpa os estilos do cartão anterior.
  questionBox.classList.remove("custom-question-box", "standard-question-box");

  questionBox.style.removeProperty("--custom-card-color");
  questionBox.style.removeProperty("--custom-card-color");

  const isCustom = Boolean(
    currentQuestion.hasCustomDesign ||
    possuiPersonalizacaoVisual(currentQuestion),
  );

  questionBox.classList.add(
    isCustom ? "custom-question-box" : "standard-question-box",
  );

  const visual = document.createElement("div");

  visual.id = "customCardVisual";

  visual.className = isCustom ? "custom-card-visual" : "standard-card-visual";

  const accent = document.createElement("div");

  accent.className = isCustom ? "custom-card-accent" : "standard-card-accent";

  visual.appendChild(accent);

  const category = document.createElement("span");

  category.className = isCustom
    ? "custom-card-category"
    : "standard-card-category";

  category.textContent =
    (themeIcons[currentQuestion.theme] || "🌍") + " " + themeText;

  visual.appendChild(category);

  if (isCustom) {
    if (currentQuestion.collection) {
      const collection = document.createElement("span");

      collection.className = "custom-card-collection";
      collection.textContent = "📚 " + currentQuestion.collection;

      visual.appendChild(collection);
    }

    if (currentQuestion.cardTitle) {
      const title = document.createElement("h2");

      title.className = "custom-card-title";
      title.textContent = currentQuestion.cardTitle;

      visual.appendChild(title);
    }

    if (
      typeof currentQuestion.image === "string" &&
      /^data:image\/(png|jpeg|webp);base64,/i.test(currentQuestion.image)
    ) {
      const image = document.createElement("img");

      image.className = "custom-card-image";
      image.src = currentQuestion.image;
      image.alt = currentQuestion.cardTitle || "Imagem do cartão";

      visual.appendChild(image);
    }

    if (currentQuestion.knowledgeArea) {
      const area = document.createElement("span");

      area.className = "custom-card-area";
      area.textContent = currentQuestion.knowledgeArea;

      visual.appendChild(area);
    }

    if (currentQuestion.specificSubject) {
      const subject = document.createElement("span");

      subject.className = "custom-card-subject";
      subject.textContent = currentQuestion.specificSubject;

      visual.appendChild(subject);
    }

    const color = /^#[0-9a-fA-F]{6}$/.test(currentQuestion.cardColor || "")
      ? currentQuestion.cardColor
      : "#173b65";

    questionBox.style.setProperty("--custom-card-color", color);
  } else {
    const title = document.createElement("h2");

    title.className = "standard-card-title";
    title.textContent = "DESAFIO DO SABER";

    visual.appendChild(title);

    const subtitle = document.createElement("p");

    subtitle.className = "standard-card-subtitle";
    subtitle.textContent = "Teste seus conhecimentos!";

    visual.appendChild(subtitle);
  }

  const difficultyNames = {
    1: "FÁCIL",
    2: "NORMAL",
    3: "DIFÍCIL",
  };

  const difficulty = document.createElement("span");

  difficulty.className = isCustom
    ? "custom-card-difficulty"
    : "standard-card-difficulty";

  difficulty.textContent =
    "NÍVEL " + (difficultyNames[currentQuestion.level] || "NORMAL");

  visual.appendChild(difficulty);

  questionBox.insertBefore(visual, questionBox.firstChild);

  document.getElementById("cardPlayer").textContent =
    "Vez de: " + player.piece + " " + player.name;

  document.getElementById("cardTheme").textContent = themeText;

  document.getElementById("cardQuestion").textContent =
    currentQuestion.question;

  const options = shuffle(
    [currentQuestion.answer].concat(currentQuestion.wrong),
  );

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

  /* DICA OCULTA COM BOTÃO DE LÂMPADA */
  if (currentQuestion.hint) {
    const hintControl = document.createElement("div");

    hintControl.id = "hintControl";
    hintControl.className = "hint-control";

    const hintButton = document.createElement("button");

    hintButton.type = "button";
    hintButton.className = "hint-toggle";
    hintButton.textContent = "💡";
    hintButton.title = "Mostrar dica";
    hintButton.setAttribute("aria-label", "Mostrar dica");
    hintButton.setAttribute("aria-expanded", "false");

    const hint = document.createElement("div");

    hint.id = "customCardHint";
    hint.className = "custom-card-hint hidden";

    const hintTitle = document.createElement("strong");

    hintTitle.textContent = "Dica";

    const hintText = document.createElement("p");

    hintText.textContent = currentQuestion.hint;

    hint.appendChild(hintTitle);
    hint.appendChild(hintText);

    hintButton.addEventListener("click", function () {
      const isHidden = hint.classList.toggle("hidden");

      hintButton.setAttribute("aria-expanded", String(!isHidden));
      hintButton.title = isHidden ? "Mostrar dica" : "Ocultar dica";
      hintButton.setAttribute(
        "aria-label",
        isHidden ? "Mostrar dica" : "Ocultar dica",
      );
    });

    hintControl.appendChild(hintButton);
    hintControl.appendChild(hint);

    optionsBox.parentNode.insertBefore(hintControl, optionsBox);
  }

  document.getElementById("cardAnswerBox").classList.add("hidden");

  document.getElementById("continueButton").classList.add("hidden");

  document.getElementById("questionCard").classList.remove("hidden");
}

function answerQuestion(chosen, clickedButton) {
  const correct = chosen === currentQuestion.answer;

  const buttons = document.querySelectorAll(".option-button");

  buttons.forEach(function (button) {
    button.disabled = true;

    if (button.dataset.option === currentQuestion.answer) {
      button.classList.add("correct");
    }
  });

  if (!correct && clickedButton) {
    clickedButton.classList.add("wrong");
  }

  document.getElementById("cardResult").textContent = correct
    ? "✅ ACERTOU!"
    : "❌ ERROU!";

  document.getElementById("cardAnswer").textContent =
    "Resposta: " + currentQuestion.answer;

  document.getElementById("cardExplanation").textContent =
    currentQuestion.explanation || "Nenhuma explicação cadastrada.";

  document.getElementById("cardAnswerBox").classList.remove("hidden");

  document.getElementById("continueButton").classList.remove("hidden");

  lastAnswerCorrect = correct;
}

function openQuestion() {
  const position = getCurrentPlayer().position;
  const theme = themes[position % themes.length];

  currentQuestion = pickFromTheme(theme);

  if (!currentQuestion) {
    alert(
      "Não existem perguntas disponíveis. Cadastre novas perguntas para continuar.",
    );

    setTurnBusy(false);
    return;
  }

  const themeText = themeNames[currentQuestion.theme] || "ASSUNTOS GERAIS";

  showQuestionCard(
    themeText + " • vale " + calculatePoints(currentQuestion) + " pts",
  );
}

/* =========================================================
   PERGUNTA FINAL
========================================================= */

function openThemeChoice() {
  const player = getCurrentPlayer();

  document.getElementById("themeChoicePlayer").textContent =
    player.piece +
    " " +
    player.name +
    " completou " +
    TOTAL_LAPS +
    " voltas e chegou à largada!";

  document.getElementById("themeChoiceCard").classList.remove("hidden");
}

function startFinalQuestion(theme) {
  document.getElementById("themeChoiceCard").classList.add("hidden");

  finalQuestion = true;

  currentQuestion = pickFromTheme(theme);

  if (!currentQuestion) {
    finalQuestion = false;

    alert("Não existem perguntas disponíveis para a pergunta final.");

    setTurnBusy(false);
    return;
  }

  const finalTheme = themeNames[currentQuestion.theme] || "ASSUNTOS GERAIS";

  showQuestionCard("PERGUNTA FINAL • " + finalTheme);
}

function endGame(winner) {
  gameOver = true;

  setTurnBusy(false);

  document.getElementById("winnerName").textContent =
    winner.piece + " " + winner.name + " venceu!";

  fillRanking(document.getElementById("winnerRanking"));

  document.getElementById("winnerCard").classList.remove("hidden");
}

/* =========================================================
   ENCERRAMENTO DA PERGUNTA
========================================================= */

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

    message =
      player.name +
      " errou a pergunta final e poderá tentar novamente em outra rodada.";
  } else if (correct) {
    const points = calculatePoints(currentQuestion);

    player.score += points;

    message = player.name + " acertou e ganhou " + points + " pontos!";
  } else {
    player.position = player.previousPosition;
    player.laps = player.previousLaps;

    message =
      player.name +
      " errou e voltou para a casa " +
      (player.position === 0 ? "40 / 0" : player.position) +
      ".";
  }

  if (player.laps < TOTAL_LAPS) {
    message += " Voltas: " + player.laps + "/" + TOTAL_LAPS + ".";
  } else if (player.score < MIN_POINTS_TO_WIN) {
    message +=
      " Você já completou 3 voltas, mas precisa de mais " +
      (MIN_POINTS_TO_WIN - player.score) +
      " pontos para disputar a pergunta final.";
  }

  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;

  drawPlayers();

  updateTurnText(message);

  setTurnBusy(false);
}

/* =========================================================
   DADO
========================================================= */

function showDice(value) {
  const cube = document.getElementById("cube");

  if (!cube) return;

  diceSpins++;

  const x = diceRotations[value][0] + 720 * diceSpins;
  const y = diceRotations[value][1] + 720 * diceSpins;

  cube.style.transform = "rotateX(" + x + "deg) rotateY(" + y + "deg)";
}

/* =========================================================
   MOVIMENTAÇÃO DOS JOGADORES — 3 VOLTAS
========================================================= */

async function playTurn(steps) {
  const player = getCurrentPlayer();

  player.previousPosition = player.position;
  player.previousLaps = player.laps;

  for (let s = 0; s < steps; s++) {
    if (player.position === LAST_CELL) {
      player.position = 0;
      player.laps++;
    } else {
      player.position++;
    }

    drawPlayers();

    await wait(200);

    if (
      player.laps >= TOTAL_LAPS &&
      player.score >= MIN_POINTS_TO_WIN &&
      player.position === 0
    ) {
      break;
    }
  }

  await wait(300);

  const canPlayFinal =
    player.laps >= TOTAL_LAPS &&
    player.score >= MIN_POINTS_TO_WIN &&
    player.position === 0;

  if (canPlayFinal) {
    openThemeChoice();
  } else {
    openQuestion();
  }
}

async function takeTurn(value) {
  if (turnBusy || gameOver || !gameStarted || players.length === 0) {
    return;
  }

  setTurnBusy(true);

  showDice(value);

  await wait(1100);

  await playTurn(value);
}

/* =========================================================
   CADASTRO DOS JOGADORES
========================================================= */

function buildNameInputs() {
  const playerCount = document.getElementById("playerCount");
  const nameInputs = document.getElementById("nameInputs");

  if (!playerCount || !nameInputs) return;

  const count = parseInt(playerCount.value, 10);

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

/* =========================================================
   CONSTRUÇÃO DO DADO
========================================================= */

function buildDice() {
  const cube = document.getElementById("cube");

  if (!cube) return;

  cube.innerHTML = "";

  for (let value = 1; value <= 6; value++) {
    const face = document.createElement("div");

    face.classList.add("face", "face-" + value);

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

/* =========================================================
   CONSTRUÇÃO DO TABULEIRO — 40 ESPAÇOS
========================================================= */

if (board) {
  board.style.setProperty("--cols", COLS);
  board.style.setProperty("--rows", ROWS);

  const center = document.querySelector(".board-center");

  if (center) {
    center.style.gridArea = "2 / 2 / " + ROWS + " / " + COLS;
  }

  for (let i = 0; i < TOTAL_CELLS; i++) {
    const cell = document.createElement("div");

    cell.classList.add("cell");

    const position = getCellPosition(i);

    cell.style.gridRow = position[0];
    cell.style.gridColumn = position[1];

    let side = "b";

    if (i > CORNER_BL) side = "l";
    if (i > CORNER_TL) side = "t";
    if (i > CORNER_TR) side = "r";

    cell.classList.add("side-" + side);

    if (i === 0) cell.classList.add("corner-br");
    if (i === CORNER_BL) cell.classList.add("corner-bl");
    if (i === CORNER_TL) cell.classList.add("corner-tl");
    if (i === CORNER_TR) cell.classList.add("corner-tr");

    const number = document.createElement("span");

    number.classList.add("cell-number");
    number.textContent = i === 0 ? "40 / 0" : i;

    cell.appendChild(number);

    const icon = document.createElement("span");

    icon.classList.add("cell-icon");

    if (i === 0) {
      cell.classList.add("start-cell", "final-cell");

      icon.textContent = "🏁🏆";
    } else {
      const theme = themes[i % themes.length];

      cell.classList.add("theme-" + theme);

      icon.classList.add("theme-icon");

      icon.textContent = themeIcons[theme];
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

/* =========================================================
   ÍCONES DO MONTE DE CARTAS
========================================================= */

const deckIcons = document.getElementById("deckIcons");

if (deckIcons) {
  deckIcons.textContent = themes
    .map(function (theme) {
      return themeIcons[theme];
    })
    .join(" ");
}

/* =========================================================
   LEGENDA DAS CATEGORIAS
========================================================= */

const legend = document.getElementById("legend");

if (legend) {
  legend.innerHTML = "";

  themes.forEach(function (theme) {
    const item = document.createElement("div");

    item.classList.add("legend-item");

    const color = document.createElement("span");

    color.classList.add("legend-color", "theme-" + theme);
    color.textContent = themeIcons[theme];

    const name = document.createElement("span");

    name.textContent = themeNames[theme];

    item.appendChild(color);
    item.appendChild(name);

    legend.appendChild(item);
  });
}

/* =========================================================
   REGRA DA PERGUNTA FINAL
========================================================= */

const finalRuleNote = document.getElementById("finalRuleNote");

if (finalRuleNote) {
  finalRuleNote.textContent =
    "Complete pelo menos " +
    TOTAL_LAPS +
    " voltas e alcance " +
    MIN_POINTS_TO_WIN +
    " pontos para disputar a pergunta final na largada.";
}

/* =========================================================
   ESCOLHA DA CATEGORIA DA PERGUNTA FINAL
========================================================= */

const themeChoiceButtons = document.getElementById("themeChoiceButtons");

if (themeChoiceButtons) {
  themeChoiceButtons.innerHTML = "";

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

/* =========================================================
   ABRIR CONFIGURAÇÃO DOS JOGADORES
========================================================= */

function abrirConfiguracao() {
  if (!setupCard || gameStarted) return;

  buildNameInputs();

  setupCard.classList.remove("hidden");

  if (openSetupButton) {
    openSetupButton.classList.add("hidden");
  }
}

if (openSetupButton) {
  openSetupButton.addEventListener("click", abrirConfiguracao);
}

/* =========================================================
   INICIAR PARTIDA
========================================================= */

if (setupCard) {
  const playerCount = document.getElementById("playerCount");
  const nameInputs = document.getElementById("nameInputs");

  buildNameInputs();

  if (playerCount) {
    playerCount.addEventListener("change", buildNameInputs);
  }

  if (startGameButton && nameInputs) {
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

      // REINICIA O ESTADO DA PARTIDA
      players = [];

      currentPlayerIndex = 0;
      currentQuestion = null;
      lastAnswerCorrect = false;

      finalQuestion = false;
      gameOver = false;

      usedQuestions.length = 0;

      // CADASTRA OS JOGADORES
      rows.forEach(function (row, index) {
        const piece = row.querySelector("select").value;

        const name =
          row.querySelector("input").value.trim() || "Jogador " + (index + 1);

        players.push({
          name,
          piece,
          color: playerColors[index],

          position: 0,
          previousPosition: 0,

          laps: 0,
          previousLaps: 0,

          score: 0,
        });
      });

      // LIBERA A PARTIDA
      gameStarted = true;

      setupCard.classList.add("hidden");

      if (openSetupButton) {
        openSetupButton.classList.add("hidden");
      }

      if (winnerCard) {
        winnerCard.classList.add("hidden");
      }

      if (themeChoiceCard) {
        themeChoiceCard.classList.add("hidden");
      }

      if (questionCard) {
        questionCard.classList.add("hidden");
      }

      drawPlayers();

      updateTurnText("Partida iniciada! Boa sorte!");

      setTurnBusy(false);
    });
  }
}

/* =========================================================
   NOVA PARTIDA
========================================================= */

function iniciarNovaPartida() {
  // Bloqueia o jogo atual.
  gameStarted = false;

  gameOver = false;
  turnBusy = false;

  finalQuestion = false;
  lastAnswerCorrect = false;

  currentQuestion = null;
  currentPlayerIndex = 0;

  // Limpa jogadores e perguntas utilizadas.
  players = [];

  usedQuestions.length = 0;

  // Fecha outras telas.
  if (winnerCard) {
    winnerCard.classList.add("hidden");
  }

  if (questionCard) {
    questionCard.classList.add("hidden");
  }

  if (themeChoiceCard) {
    themeChoiceCard.classList.add("hidden");
  }

  // Atualiza o tabuleiro vazio.
  drawPlayers();

  const turnText = document.getElementById("turnText");
  const messageText = document.getElementById("messageText");

  if (turnText) {
    turnText.textContent = "Aguardando jogadores...";
  }

  if (messageText) {
    messageText.textContent = "Prepare-se para uma nova partida!";
  }

  // Abre novamente a configuração.
  if (setupCard) {
    buildNameInputs();

    setupCard.classList.remove("hidden");
  }

  if (openSetupButton) {
    openSetupButton.classList.add("hidden");
  }

  // Mantém o dado bloqueado até começar.
  setTurnBusy(false);
}

if (newGameButton) {
  newGameButton.addEventListener("click", iniciarNovaPartida);
}

/* =========================================================
   DADO, CARTA E CONTROLES
========================================================= */

const diceZone = document.getElementById("diceZone");

if (diceZone) {
  const modeInputs = document.querySelectorAll('input[name="diceMode"]');

  const virtualDice = document.getElementById("virtualDice");
  const manualDice = document.getElementById("manualDice");

  const rollButton = document.getElementById("rollButton");

  const manualInput = document.getElementById("manualInput");
  const manualButton = document.getElementById("manualButton");

  const continueButton = document.getElementById("continueButton");

  modeInputs.forEach(function (input) {
    input.addEventListener("change", function () {
      if (!virtualDice || !manualDice) return;

      if (input.value === "virtual") {
        virtualDice.classList.remove("hidden");
        manualDice.classList.add("hidden");
      } else {
        virtualDice.classList.add("hidden");
        manualDice.classList.remove("hidden");
      }
    });
  });

  if (rollButton) {
    rollButton.addEventListener("click", function () {
      const result = Math.floor(Math.random() * 6) + 1;

      takeTurn(result);
    });
  }

  if (manualButton && manualInput) {
    manualButton.addEventListener("click", function () {
      const value = parseInt(manualInput.value, 10);

      if (value >= 1 && value <= 6) {
        manualInput.value = "";

        takeTurn(value);
      } else {
        alert("Digite um número de 1 a 6.");
      }
    });
  }

  if (continueButton) {
    continueButton.addEventListener("click", function () {
      closeQuestion(lastAnswerCorrect);
    });
  }
}

/* =========================================================
   MENU RETRÁTIL
========================================================= */

const menuButton = document.getElementById("menuButton");

const closeMenuButton = document.getElementById("closeMenuButton");

const sidebar = document.getElementById("sidebar");

const sidebarBackdrop = document.getElementById("sidebarBackdrop");

function openMenu() {
  if (!sidebar || !sidebarBackdrop) return;

  sidebar.classList.add("open");

  sidebarBackdrop.classList.add("show");
}

function closeMenu() {
  if (!sidebar || !sidebarBackdrop) return;

  sidebar.classList.remove("open");

  sidebarBackdrop.classList.remove("show");
}

if (sidebar) {
  if (menuButton) {
    menuButton.addEventListener("click", openMenu);
  }

  if (closeMenuButton) {
    closeMenuButton.addEventListener("click", closeMenu);
  }

  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", closeMenu);
  }
}

/* =========================================================
   ESTADO INICIAL
========================================================= */

// O tabuleiro aparece primeiro.
// A configuração só abre quando o usuário solicitar.

if (setupCard) {
  setupCard.classList.add("hidden");
}

if (winnerCard) {
  winnerCard.classList.add("hidden");
}

if (questionCard) {
  questionCard.classList.add("hidden");
}

if (themeChoiceCard) {
  themeChoiceCard.classList.add("hidden");
}

if (openSetupButton) {
  openSetupButton.classList.remove("hidden");
}

// Dado bloqueado até a configuração dos jogadores.
setTurnBusy(false);

console.log("Desafio do Saber iniciado com sucesso.");
