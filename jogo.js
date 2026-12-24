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
  gerais: "assuntos-gerais",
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
      .map(function (card, indice) {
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
            id: card.id || "antigo-" + indice,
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
            id: card.id || "meu-" + indice,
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
            porQueErrada: ["A", "B", "C", "D"]
              .filter((letra) => letra !== card.correctAnswer)
              .map((letra) => (card.optionNotes && card.optionNotes[letra]) || ""),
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

const questions = BANCO_PERGUNTAS.map(function (q) {
  return { ...q, source: "oficial", hasCustomDesign: possuiPersonalizacaoVisual(q) };
}).concat(perguntasPersonalizadas);

/* =========================================================
   BOTÕES DE NAVEGAÇÃO
========================================================= */

function voltarParaInicio() {
  // A partida fica salva a cada jogada; dá para continuar depois.
  window.location.href = "index.html";
}

document.getElementById("backHomeButton").addEventListener("click", voltarParaInicio);
document.getElementById("winnerHomeButton").addEventListener("click", voltarParaInicio);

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

const pieces = [
  "🚗", "🎩", "🐶", "🚀", "👑", "🐱",
  "🦁", "🐼", "🦊", "🐸", "🦄", "🐙",
  "🦖", "🐝", "🦉", "🤖", "👽", "👻",
  "⚽", "🎸", "🎮", "🍕", "🌻", "⚡",
];

const playerColors = [
  "#e74c3c",
  "#3498db",
  "#f1c40f",
  "#2ecc71",
  "#9b59b6",
  "#ecf0f1",
];

/* =========================================================
   MODALIDADES
========================================================= */

// "aleatorio" usa as 6 categorias no tabuleiro.
// Nas outras, as casas mostram o nível da pergunta (fácil, normal, difícil).

const MODOS = {
  aleatorio: { nome: "Aleatório Total", icone: "🎲", filtro: () => true },
  fundamental: { nome: "Ensino Fundamental", icone: "🎒", filtro: (q) => ehEscolar(q, "fundamental") },
  medio: { nome: "Ensino Médio", icone: "📚", filtro: (q) => ehEscolar(q, "medio") },
  concursos: { nome: "Concursos", icone: "🏆", filtro: (q) => q.theme === "concursos" },
  faculdade: { nome: "Faculdade", icone: "🎓", filtro: (q) => q.theme === "faculdade" },
  entretenimento: { nome: "Entretenimento", icone: "🎬", filtro: (q) => q.theme === "entretenimento" },
  gerais: { nome: "Assuntos Gerais", icone: "🌎", filtro: (q) => q.theme === "assuntos-gerais" },
  atualidades: { nome: "Atualidades", icone: "📰", filtro: (q) => q.theme === "atualidades" },
};

function ehEscolar(q, etapa) {
  const area = etapa === "medio" ? "Ensino Médio" : "Ensino Fundamental";

  return q.banco === etapa || (q.theme === "educacao" && q.knowledgeArea === area);
}

const NIVEIS = {
  1: { nome: "FÁCIL", icone: "🟢" },
  2: { nome: "NORMAL", icone: "🟡" },
  3: { nome: "DIFÍCIL", icone: "🔴" },
};

/* =========================================================
   CONFIGURAÇÃO DO TABULEIRO
========================================================= */

const TOTAL_CELLS = 40;
const LAST_CELL = TOTAL_CELLS - 1;

// O anel de 40 casas muda de formato conforme a tela, para as casas ficarem
// do maior tamanho possível. Em todos: (colunas + linhas) x 2 - 4 = 40.
const GRADES = {
  deitada: { cols: 14, rows: 8 },
  quadrada: { cols: 11, rows: 11 },
  emPe: { cols: 8, rows: 14 },
};

let grade = GRADES.quadrada;

// Casas com roleta. O número é o que aparece na casa (a largada é a posição 0,
// então a posição no código é igual ao número visto no tabuleiro).
const CASAS_ROLETA = [5, 15, 25, 35];

const TOTAL_LAPS = 3;
const MIN_POINTS_TO_WIN = 200;

// Aposta: antes de ver a pergunta. Acertou, ganha o valor; errou, perde.
const APOSTAS = [10, 20, 30];

// Efeitos da roleta em pontos
const ROLETA_PONTOS = { bonus10: 10, premio20: 20, perda10: -10 };
const RECOMPENSA_DIFICIL = 10; // somada aos pontos da pergunta difícil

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
let modoAtual = "aleatorio";
let dadoAtual = "virtual";
let casas = [];

let apostaAtual = 0;
let recompensaExtra = 0; // desafio difícil da roleta
let perguntaAberta = false; // evita pontuar a mesma resposta duas vezes

let usedQuestions = [];

// Pergunta errada volta para o monte depois de duas rodadas
const RODADAS_ATE_VOLTAR = 2;

let jogadas = 0; // quantas vezes o dado já passou de mão nesta partida
let perguntasErradas = {}; // id -> jogada a partir da qual a pergunta pode voltar
let revisao = {}; // id -> { acertada, erros: [{ nome, resposta }] }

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

function podeDisputarFinal(player) {
  return (
    player.position === 0 &&
    player.laps >= TOTAL_LAPS &&
    player.score >= MIN_POINTS_TO_WIN
  );
}

function nomeDaCasa(position) {
  return position === 0 ? "de largada" : String(position);
}

function descricaoDaCasa(position) {
  const casa = casas[position];

  if (!casa || position === 0) return "largada";
  if (casa.roleta) return "roleta";

  return casa.level
    ? "nível " + NIVEIS[casa.level].nome.toLowerCase()
    : themeNames[casa.theme].toLowerCase();
}

// Cantos do anel, contando a partir da largada (embaixo, à direita)
function cantos() {
  const bl = grade.cols - 1;
  const tl = bl + grade.rows - 1;

  return { bl, tl, tr: tl + grade.cols - 1 };
}

function getCellPosition(i) {
  const c = cantos();

  if (i <= c.bl) return [grade.rows, grade.cols - i];
  if (i <= c.tl) return [grade.rows - (i - c.bl), 1];
  if (i <= c.tr) return [1, 1 + (i - c.tl)];

  return [1 + (i - c.tr), grade.cols];
}

/* =========================================================
   JOGADORES E PLACAR
========================================================= */

// As peças ficam em uma camada sobre as casas: por isso podem ser grandes
// e deslizar de uma casa para a outra.
function drawPlayers() {
  const cells = document.querySelectorAll(".cell");
  const camada = document.getElementById("pecas");
  const atual = getCurrentPlayer();

  cells.forEach(function (cell, i) {
    cell.classList.toggle("casa-atual", Boolean(atual) && atual.position === i);
    cell.classList.toggle("ocupada", players.some((p) => p.position === i));
  });

  while (camada.children.length > players.length) camada.lastChild.remove();

  players.forEach(function (player, indice) {
    const cell = cells[player.position];

    if (!cell) return;

    let token = camada.children[indice];

    if (!token) {
      token = document.createElement("div");
      token.className = "token";
      camada.appendChild(token);
    }

    // Quem divide a casa fica lado a lado, em peças menores
    const juntos = players.filter((p) => p.position === player.position);
    const lugar = juntos.indexOf(player);
    const larg = cell.offsetWidth;
    const alt = cell.offsetHeight;
    const porLinha = juntos.length === 1 ? 1 : juntos.length <= 4 && larg < alt * 1.4 ? 2 : Math.min(3, juntos.length);
    const linhas = Math.ceil(juntos.length / porLinha);
    const tamanho = Math.min((larg * 0.94) / porLinha, (alt * 0.94) / linhas, 84) * (juntos.length === 1 ? 0.84 : 1);
    const x = cell.offsetLeft + (larg * ((lugar % porLinha) + 0.5)) / porLinha;
    const y = cell.offsetTop + (alt * (Math.floor(lugar / porLinha) + 0.5)) / linhas;

    token.textContent = player.piece;
    token.title = player.name;
    token.style.borderColor = player.color;
    token.style.setProperty("--peca", tamanho.toFixed(1) + "px");
    token.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
    token.classList.toggle("vez", player === atual);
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
    name.title = player.name;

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
    fillRanking(document.getElementById("placarMini"));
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
    nomeDaCasa(player.position) +
    ") • Voltas: " +
    Math.min(player.laps, TOTAL_LAPS) +
    "/" +
    TOTAL_LAPS;

  if (messageText) {
    messageText.textContent = message;
  }

  verificarEncaixe();
}

/* =========================================================
   SORTEIO DE PERGUNTAS
========================================================= */

// Sorteia sem repetir. Quando as perguntas daquele tipo acabam,
// elas voltam para o monte, e a partida nunca trava.
function sortearPergunta(criterio) {
  const doModo = questions.filter(MODOS[modoAtual].filtro);
  const doTipo = doModo.filter(criterio);
  const monte = doTipo.length > 0 ? doTipo : doModo;

  if (monte.length === 0) return null;

  let livres = monte.filter(function (q) {
    return !usedQuestions.includes(q.id) || perguntasErradas[q.id] <= jogadas;
  });

  if (livres.length === 0) {
    const ultima = usedQuestions[usedQuestions.length - 1];
    const ids = monte.map((q) => q.id);

    usedQuestions = usedQuestions.filter((id) => !ids.includes(id));
    ids.forEach((id) => delete perguntasErradas[id]);
    livres = monte.length > 1 ? monte.filter((q) => q.id !== ultima) : monte;
  }

  const chosen = livres[Math.floor(Math.random() * livres.length)];

  delete perguntasErradas[chosen.id];
  usedQuestions = usedQuestions.filter((id) => id !== chosen.id);
  usedQuestions.push(chosen.id);

  return chosen;
}

function sortearDaCasa(casa, nivel) {
  return sortearPergunta(function (q) {
    const temaCerto = !casa.theme || q.theme === casa.theme;
    const nivelCerto = nivel || casa.level;

    return temaCerto && (!nivelCerto || Number(q.level) === nivelCerto);
  });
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

  const frente = document.getElementById("cardFrente");

  frente.insertBefore(visual, frente.firstChild);

  document.getElementById("cardPlayer").textContent =
    "Vez de: " + player.piece + " " + player.name;

  document.getElementById("cardTheme").textContent = themeText;
  mostrarValorDaPergunta();

  document.getElementById("cardQuestion").textContent =
    currentQuestion.question;

  const options = shuffle([currentQuestion.answer].concat(currentQuestion.wrong));

  const letters = ["A", "B", "C", "D"];

  optionsBox.innerHTML = "";

  options.forEach(function (option, index) {
    const button = document.createElement("button");

    button.classList.add("option-button");
    button.dataset.option = option;
    button.type = "button";
    button.dataset.fala = "Alternativa " + letters[index] + ": " + option + ".";

    const letra = document.createElement("span");
    const texto = document.createElement("span");

    letra.className = "option-letter";
    letra.textContent = letters[index];
    texto.className = "option-text";
    texto.textContent = option;

    button.append(letra, texto);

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
    hintButton.textContent = "💡 Dica";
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

  // O cartão sempre começa pela frente
  viradaAtual++;
  questionBox.classList.remove("virando", "no-verso");
  document.getElementById("cardFrente").classList.remove("hidden");
  document.getElementById("cardAnswerBox").classList.add("hidden");
  document.getElementById("verVersoButton").classList.add("hidden");

  document.getElementById("questionCard").classList.remove("hidden");
  questionBox.scrollTop = 0;
  perguntaAberta = true;
}

function mostrarValorDaPergunta() {
  if (finalQuestion || !currentQuestion) return;

  let texto =
    (themeNames[currentQuestion.theme] || "ASSUNTOS GERAIS") +
    " • vale " +
    calculatePoints(currentQuestion) +
    " pts";

  if (recompensaExtra) texto += " + " + recompensaExtra + " do desafio";
  if (apostaAtual) texto += " • aposta: " + apostaAtual + " pts";

  document.getElementById("cardTheme").textContent = texto;
}

/* ---------- CARTÃO DE DUAS FACES ---------- */

const TEMPO_VIRADA = 260; // metade do giro, em milissegundos (igual ao CSS)

let viradaAtual = 0; // cancela uma virada antiga se o cartão já mudou

// O cartão gira até ficar de lado, troca a face e termina o giro
async function virarCartao(paraVerso) {
  const caixa = document.querySelector(".question-box");
  const minha = ++viradaAtual;

  A11y.pararLeitura();

  if (!A11y.movimentoReduzido()) {
    caixa.classList.add("virando");
    await wait(TEMPO_VIRADA);
    if (minha !== viradaAtual) return;
  }

  document.getElementById("cardFrente").classList.toggle("hidden", paraVerso);
  document.getElementById("cardAnswerBox").classList.toggle("hidden", !paraVerso);
  caixa.classList.toggle("no-verso", paraVerso);
  questionCard.scrollTop = 0;
  caixa.classList.remove("virando");

  document
    .getElementById(paraVerso ? "continueButton" : "verVersoButton")
    .focus({ preventScroll: true });
}

/* Imagem do verso. No erro, só o ícone da categoria, para não dar pista.
   No acerto, nesta ordem:
   1. "image" da pergunta: foto dos cartões personalizados ou um arquivo
      do projeto, como image: "assets/fotos/torre-eiffel.jpg";
   2. "figura" da pergunta (ilustração);
   3. ícone da categoria. */
function montarImagemDoVerso(pergunta, acertou) {
  const area = document.getElementById("versoImagem");
  const cor = /^#[0-9a-fA-F]{6}$/.test(pergunta.cardColor || "") ? pergunta.cardColor : "#173b65";
  const foto = acertou ? pergunta.image || "" : "";
  const fotoValida =
    /^data:image\/(png|jpeg|webp);base64,/i.test(foto) ||
    /^assets\/[\w\-/]+\.(jpe?g|png|webp)$/i.test(foto);

  function ilustrar() {
    const figura = document.createElement("span");

    figura.className = "verso-figura";
    figura.setAttribute("aria-hidden", "true");
    figura.textContent = (acertou && pergunta.figura) || themeIcons[pergunta.theme] || "🎓";
    area.replaceChildren(figura);
    area.classList.remove("com-foto");
  }

  area.style.setProperty("--cor-verso", cor);
  ilustrar();

  if (fotoValida) {
    const imagem = document.createElement("img");

    imagem.alt = "Imagem sobre: " + pergunta.answer;
    imagem.onload = function () {
      if (pergunta !== currentQuestion) return;
      area.replaceChildren(imagem);
      area.classList.add("com-foto");
    };
    imagem.onerror = () => console.warn("Foto não encontrada:", foto.slice(0, 80));
    imagem.src = foto;
  }
}

// Acerto e erro usam ícone, texto e tipo de borda, além da cor
function marcarAlternativa(button, classe, texto) {
  const selo = document.createElement("span");

  button.classList.add(classe);
  selo.className = "option-selo";
  selo.textContent = texto;
  button.appendChild(selo);
}

function answerQuestion(chosen, clickedButton) {
  if (!perguntaAberta || (clickedButton && clickedButton.disabled)) return;

  const correct = chosen === currentQuestion.answer;

  const buttons = document.querySelectorAll(".option-button");

  buttons.forEach(function (button) {
    button.disabled = true;

    // No erro, a certa não é revelada: a pergunta ainda vai voltar
    if (correct && button.dataset.option === currentQuestion.answer) {
      marcarAlternativa(button, "correct", "✔ Resposta certa");
    }
  });

  if (!correct && clickedButton) {
    marcarAlternativa(clickedButton, "wrong", "✖ Sua resposta");
  }

  document.getElementById("cardResult").textContent = correct
    ? "✔ ACERTOU!"
    : "✖ ERROU!";

  const indiceErro = currentQuestion.wrong.indexOf(chosen);
  const motivo = (currentQuestion.porQueErrada || [])[indiceErro];

  document.getElementById("cardEscolha").textContent = correct ? "" : "Você marcou:";
  document.getElementById("cardAnswer").textContent = chosen;

  document.getElementById("cardExplanation").textContent = correct
    ? currentQuestion.explanation || "Nenhuma explicação cadastrada."
    : motivo || "Não é essa a resposta.";

  document.getElementById("cardVolta").textContent = correct
    ? ""
    : "Esta pergunta volta para o monte. Se ninguém acertar, a resposta aparece na revisão, no fim da partida.";

  montarImagemDoVerso(currentQuestion, correct);
  registrarRevisao(currentQuestion, chosen, correct);

  document.getElementById("verVersoButton").classList.remove("hidden");

  lastAnswerCorrect = correct;

  registrarResposta(correct);

  // Assunto e fonte podem entregar a resposta, então só aparecem no acerto
  const origem = !correct ? [] : [
    currentQuestion.assunto && "Assunto: " + currentQuestion.assunto,
    (currentQuestion.fonte || currentQuestion.referenceSource) &&
      "Fonte: " + (currentQuestion.fonte || currentQuestion.referenceSource),
  ].filter(Boolean);

  document.getElementById("cardOrigem").textContent = origem.join(" • ");

  A11y.tocar(correct ? "acerto" : "erro");
  A11y.anunciar(
    correct
      ? "Você acertou! A resposta é " + currentQuestion.answer + "."
      : "Você errou. Não é " + chosen + ".",
  );

  // Um instante para ver a marcação de certo ou errado; depois o cartão vira.
  // Quem quiser rever a pergunta usa o botão "Ver a pergunta".
  const virada = viradaAtual;

  wait(900).then(function () {
    if (virada === viradaAtual && perguntaAberta) virarCartao(true);
  });
}

// opcoes.nivel força a dificuldade; opcoes.recompensa soma pontos extras
function openQuestion(casa, opcoes) {
  opcoes = opcoes || {};
  apostaAtual = 0;
  recompensaExtra = opcoes.recompensa || 0;

  currentQuestion = sortearDaCasa(casa, opcoes.nivel);

  if (!currentQuestion) {
    encerrarVez("Não há perguntas nesta modalidade.");
    return;
  }

  // Quem tem menos pontos que a menor aposta vai direto para a pergunta
  if (getCurrentPlayer().score >= APOSTAS[0]) {
    abrirAposta();
  } else {
    mostrarPergunta();
  }
}

function mostrarPergunta() {
  showQuestionCard(themeNames[currentQuestion.theme] || "ASSUNTOS GERAIS");
}

/* =========================================================
   APOSTA — feita antes de a pergunta aparecer
========================================================= */

function abrirAposta() {
  const player = getCurrentPlayer();
  const tela = document.getElementById("apostaCard");
  const botoes = document.getElementById("apostaBotoes");

  document.getElementById("apostaJogador").textContent =
    player.piece + " " + player.name + ", quer apostar?";

  document.getElementById("apostaInfo").textContent =
    "Vem aí: " +
    (themeNames[currentQuestion.theme] || "ASSUNTOS GERAIS").toLowerCase() +
    ", nível " +
    NIVEIS[currentQuestion.level].nome.toLowerCase() +
    ", valendo " +
    calculatePoints(currentQuestion) +
    " pontos. Você tem " +
    player.score +
    " pontos.";

  botoes.innerHTML = "";

  [0].concat(APOSTAS).forEach(function (valor) {
    const button = document.createElement("button");

    button.type = "button";
    button.disabled = valor > player.score;
    button.textContent = valor === 0 ? "Não apostar" : "Apostar " + valor;
    button.dataset.aposta = valor;

    button.addEventListener("click", function () {
      if (tela.classList.contains("hidden")) return; // clique duplo

      apostaAtual = valor;
      tela.classList.add("hidden");
      mostrarPergunta();
    });

    botoes.appendChild(button);
  });

  tela.classList.remove("hidden");
}

/* =========================================================
   ROLETA: O QUE CADA PRÊMIO FAZ
========================================================= */

async function usarRoleta(casa) {
  const categoria = casa.theme ? themeNames[casa.theme] : MODOS[modoAtual].nome;
  const resultado = await abrirRoleta(getCurrentPlayer(), categoria.toLowerCase());

  aplicarResultado(resultado, casa);
}

function aplicarResultado(resultado, casa) {
  const player = getCurrentPlayer();

  switch (resultado.id) {
    case "normal":
      openQuestion(casa);
      return;

    case "dificil":
      openQuestion(casa, { nivel: 3, recompensa: RECOMPENSA_DIFICIL });
      return;

    case "bonus10":
    case "premio20":
    case "perda10": {
      const antes = player.score;

      player.score = Math.max(0, antes + ROLETA_PONTOS[resultado.id]);

      const diferenca = player.score - antes;

      encerrarVez(
        diferenca > 0
          ? player.name + " ganhou " + diferenca + " pontos na roleta!"
          : diferenca < 0
            ? player.name + " perdeu " + -diferenca + " pontos na roleta."
            : player.name + " não tinha pontos para perder na roleta.",
      );
      return;
    }

    default:
      // Resultado cadastrado na roleta sem efeito programado: não trava a partida
      console.error("Resultado da roleta sem efeito:", resultado.id);
      encerrarVez(player.name + " passou pela roleta.");
  }
}

/* =========================================================
   PERGUNTA FINAL
========================================================= */

function openThemeChoice() {
  const player = getCurrentPlayer();

  // Só no Aleatório Total existe categoria para escolher
  if (modoAtual !== "aleatorio") {
    startFinalQuestion(null);
    return;
  }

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

  apostaAtual = 0;
  recompensaExtra = 0;

  currentQuestion = sortearPergunta((q) => !theme || q.theme === theme);

  if (!currentQuestion) {
    finalQuestion = false;
    encerrarVez("Não há perguntas para a pergunta final.");
    return;
  }

  const finalTheme = themeNames[currentQuestion.theme] || "ASSUNTOS GERAIS";

  showQuestionCard("PERGUNTA FINAL • " + finalTheme);
}

function endGame(winner) {
  gameOver = true;

  setTurnBusy(false);
  drawPlayers();

  apagarPartidaSalva();
  registrarFimDePartida(winner);
  guardarRevisao();
  A11y.tocar("vitoria");
  A11y.anunciar("Fim de jogo! " + winner.name + " venceu!");

  document.getElementById("winnerName").textContent =
    winner.piece + " " + winner.name + " venceu!";

  fillRanking(document.getElementById("winnerRanking"));

  document.getElementById("winnerCard").classList.remove("hidden");
}

/* =========================================================
   ENCERRAMENTO DA PERGUNTA E DA VEZ
========================================================= */

function closeQuestion(correct) {
  if (!perguntaAberta) return;

  perguntaAberta = false;
  viradaAtual++;

  const player = getCurrentPlayer();
  const aposta = Math.min(apostaAtual, player.score);

  let message = "";

  document.getElementById("questionCard").classList.add("hidden");

  if (finalQuestion) {
    finalQuestion = false;

    if (correct) {
      endGame(player);
      return;
    }

    message = player.name + " errou a pergunta final. Dê mais uma volta para tentar de novo.";
  } else if (correct) {
    const points = calculatePoints(currentQuestion) + recompensaExtra + aposta;

    player.score += points;

    message = player.name + " acertou e ganhou " + points + " pontos!";
    if (aposta) message += " (" + aposta + " da aposta)";
  } else {
    player.score -= aposta;
    player.position = player.previousPosition;
    player.laps = player.previousLaps;

    message = player.name + " errou e voltou para a casa " + nomeDaCasa(player.position) + ".";
    if (aposta) message += " Perdeu os " + aposta + " pontos da aposta.";
  }

  if (player.laps >= TOTAL_LAPS && player.score < MIN_POINTS_TO_WIN) {
    message +=
      " Faltam " + (MIN_POINTS_TO_WIN - player.score) + " pontos para disputar a final.";
  }

  encerrarVez(message);
}

// Passa a vez, salva a partida e libera o dado
function encerrarVez(message) {
  jogadas++;
  apostaAtual = 0;
  recompensaExtra = 0;
  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;

  drawPlayers();
  updateTurnText(message);
  setTurnBusy(false);
  salvarPartida();

  A11y.anunciar(message + " Agora é a vez de " + getCurrentPlayer().name + ".");
  focarNoDado();
}

// Depois de cada janela, o teclado volta para o botão do dado
function focarNoDado() {
  setTimeout(function () {
    const botao = document.getElementById(dadoAtual === "manual" ? "manualInput" : "rollButton");
    const ativo = document.activeElement;

    const perdido = !ativo || ativo === document.body || ativo.getClientRects().length === 0;

    if (!turnBusy && perdido) {
      botao.focus({ preventScroll: true });
    }
  }, 0);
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
   MOVIMENTAÇÃO DOS JOGADORES
========================================================= */

/* ---------- CÂMERA ----------
   Enquanto a peça anda, o tabuleiro se aproxima e inclina, seguindo-a.
   Parada, a câmera volta e mostra o tabuleiro inteiro. */

const CHAVE_CAMERA = "desafio-do-saber:camera:v1";
let cameraLigada = lerSalvo(CHAVE_CAMERA) !== false;

function cameraAtiva() {
  return (
    cameraLigada &&
    !A11y.movimentoReduzido() &&
    !document.body.classList.contains("empilhado")
  );
}

function mirarCamera(player) {
  const cell = document.querySelectorAll(".cell")[player.position];

  if (!cell) return;

  board.style.transformOrigin =
    cell.offsetLeft + cell.offsetWidth / 2 + "px " + (cell.offsetTop + cell.offsetHeight / 2) + "px";
}

async function aproximarCamera(player) {
  if (!cameraAtiva()) return;

  mirarCamera(player);
  board.classList.add("camera");
  await wait(420);
}

async function afastarCamera() {
  if (!board.classList.contains("camera")) return;

  board.classList.remove("camera");
  await wait(420);
}

async function andar(player, steps) {
  for (let s = 0; s < steps; s++) {
    if (player.position === LAST_CELL) {
      player.position = 0;
      player.laps++;
    } else {
      player.position++;
    }

    drawPlayers();
    if (board.classList.contains("camera")) mirarCamera(player);

    await wait(260);

    // Quem já pode disputar a final para na largada
    if (podeDisputarFinal(player)) break;
  }
}

async function playTurn(steps) {
  const player = getCurrentPlayer();

  player.previousPosition = player.position;
  player.previousLaps = player.laps;

  await aproximarCamera(player);
  await andar(player, steps);
  await wait(300);
  await afastarCamera();

  const casa = casas[player.position];

  if (podeDisputarFinal(player)) {
    openThemeChoice();
  } else if (casa.roleta) {
    await usarRoleta(casa);
  } else {
    openQuestion(casa);
  }
}

async function takeTurn(value) {
  if (turnBusy || gameOver || !gameStarted || players.length === 0) {
    return;
  }

  setTurnBusy(true);

  showDice(value);
  A11y.tocar("dado");
  A11y.anunciar("Saiu " + value + ".");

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

    pieceSelect.add(new Option("✏️ Outro", "outro"));
    pieceSelect.value = pieces[i];

    // "Outro": qualquer emoji do teclado do aparelho
    const outro = document.createElement("input");

    outro.type = "text";
    outro.className = "emoji-input hidden";
    outro.placeholder = "Emoji";
    outro.autocomplete = "off";
    outro.setAttribute("aria-label", "Emoji do jogador " + (i + 1) + ", pelo teclado do aparelho");

    pieceSelect.addEventListener("change", function () {
      outro.classList.toggle("hidden", pieceSelect.value !== "outro");
      if (pieceSelect.value === "outro") outro.focus();
    });

    const input = document.createElement("input");

    input.type = "text";
    input.classList.add("name-input");
    input.name = "player" + (i + 1) + "Name";

    input.setAttribute("aria-label", "Nome do jogador " + (i + 1));

    input.placeholder = "Jogador " + (i + 1);
    input.maxLength = 12;

    row.appendChild(pieceSelect);
    row.appendChild(outro);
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

// Define o que há em cada casa, conforme a modalidade
function definirCasas() {
  casas = [];

  for (let i = 0; i < TOTAL_CELLS; i++) {
    const casa = { roleta: CASAS_ROLETA.includes(i) };

    if (modoAtual === "aleatorio") casa.theme = themes[i % themes.length];
    else if (i > 0 && !casa.roleta) casa.level = (i % 3) + 1;

    casas.push(casa);
  }
}

function montarTabuleiro() {
  definirCasas();

  board.querySelectorAll(".cell").forEach((cell) => cell.remove());

  for (let i = 0; i < TOTAL_CELLS; i++) {
    const cell = document.createElement("div");

    cell.classList.add("cell");
    cell.setAttribute("aria-hidden", "true"); // a casa atual é lida em "Vez de"

    const number = document.createElement("span");

    number.classList.add("cell-number");
    number.textContent = i === 0 ? "" : i;

    cell.appendChild(number);

    const icon = document.createElement("span");

    icon.classList.add("cell-icon");

    if (i === 0) {
      cell.classList.add("start-cell", "final-cell");

      icon.textContent = "🏁🏆";
    } else {
      const casa = casas[i];

      icon.classList.add("theme-icon");

      if (casa.roleta) {
        cell.classList.add("roleta-cell");
        cell.title = "Casa " + i + ": roleta";
        icon.textContent = "🎡";
      } else if (casa.level) {
        cell.classList.add("nivel-" + casa.level);
        cell.title = "Pergunta de nível " + NIVEIS[casa.level].nome.toLowerCase();
        icon.textContent = MODOS[modoAtual].icone;

        // Estrelas: o nível não depende só da cor
        const estrelas = document.createElement("span");

        estrelas.className = "cell-nivel";
        estrelas.textContent = "★".repeat(casa.level);
        cell.appendChild(estrelas);
      } else {
        cell.classList.add("theme-" + casa.theme);
        cell.title = themeNames[casa.theme];
        icon.textContent = themeIcons[casa.theme];
      }
    }

    cell.appendChild(icon);

    // O nome só aparece quando a casa é grande (ver .casas-grandes no CSS)
    const nome = document.createElement("span");

    nome.className = "cell-nome";
    nome.textContent = nomeCurto(i);
    cell.appendChild(nome);

    board.appendChild(cell);
  }

  montarLegenda();
  organizarTela();
}

function nomeCurto(i) {
  const casa = casas[i];
  const temas = {
    educacao: "Educação",
    concursos: "Concursos",
    faculdade: "Faculdade",
    entretenimento: "Diversão",
    "assuntos-gerais": "Gerais",
    atualidades: "Atualidades",
  };

  if (i === 0) return "Largada";
  if (casa.roleta) return "Roleta";
  if (casa.level) return { 1: "Fácil", 2: "Normal", 3: "Difícil" }[casa.level];

  return temas[casa.theme];
}

// Encaixa as 40 casas no formato de anel escolhido para a tela
function posicionarCasas() {
  const c = cantos();

  board.style.setProperty("--cols", grade.cols);
  board.style.setProperty("--rows", grade.rows);
  document.getElementById("centro").style.gridArea = `2 / 2 / ${grade.rows} / ${grade.cols}`;

  board.querySelectorAll(".cell").forEach(function (cell, i) {
    const [linha, coluna] = getCellPosition(i);
    const lado = i > c.tr ? "r" : i > c.tl ? "t" : i > c.bl ? "l" : "b";

    cell.style.gridRow = linha;
    cell.style.gridColumn = coluna;

    ["b", "l", "t", "r"].forEach((l) => cell.classList.toggle("side-" + l, l === lado));
    cell.classList.toggle("corner-br", i === 0);
    cell.classList.toggle("corner-bl", i === c.bl);
    cell.classList.toggle("corner-tl", i === c.tl);
    cell.classList.toggle("corner-tr", i === c.tr);
  });
}

function montarLegenda() {
  const legend = document.getElementById("legend");
  const itens =
    modoAtual === "aleatorio"
      ? themes.map((t) => ["theme-" + t, themeIcons[t], themeNames[t]])
      : [1, 2, 3].map((n) => [
          "nivel-" + n,
          MODOS[modoAtual].icone,
          "★".repeat(n) + " NÍVEL " + NIVEIS[n].nome,
        ]);

  itens.push(["roleta-cell", "🎡", "ROLETA"]);

  legend.innerHTML = "";

  itens.forEach(function (dados) {
    const item = document.createElement("div");
    const color = document.createElement("span");
    const name = document.createElement("span");

    item.classList.add("legend-item");
    color.classList.add("legend-color", dados[0]);
    color.textContent = dados[1];
    name.textContent = dados[2];

    item.append(color, name);
    legend.appendChild(item);
  });

  document.getElementById("modoTexto").textContent =
    MODOS[modoAtual].icone + " " + MODOS[modoAtual].nome;

  document.getElementById("finalRuleNote").textContent =
    "Complete " +
    TOTAL_LAPS +
    " voltas e alcance " +
    MIN_POINTS_TO_WIN +
    " pontos para disputar a pergunta final na largada. Quem acertar a pergunta final vence.";
}

/* =========================================================
   ESCOLHA DA CATEGORIA DA PERGUNTA FINAL
========================================================= */

const themeChoiceButtons = document.getElementById("themeChoiceButtons");

if (themeChoiceButtons) {
  themes.forEach(function (theme) {
    const button = document.createElement("button");

    button.classList.add("theme-" + theme);

    button.textContent = themeIcons[theme] + " " + themeNames[theme];

    button.addEventListener("click", function () {
      startFinalQuestion(theme);
    });

    themeChoiceButtons.appendChild(button);
  });
}

/* =========================================================
   PARTIDA SALVA E HISTÓRICO (localStorage)
========================================================= */

const CHAVE_PARTIDA = "desafio-do-saber:partida:v1";
const CHAVE_HISTORICO = "desafio-do-saber:historico:v1";

function lerSalvo(chave) {
  try {
    return JSON.parse(localStorage.getItem(chave));
  } catch (erro) {
    return null;
  }
}

function gravarSalvo(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch (erro) {
    console.warn("Não foi possível salvar no navegador:", erro);
  }
}

function salvarPartida() {
  gravarSalvo(CHAVE_PARTIDA, {
    players,
    currentPlayerIndex,
    usedQuestions,
    jogadas,
    perguntasErradas,
    revisao,
    modoAtual,
    dadoAtual,
  });
}

function apagarPartidaSalva() {
  try {
    localStorage.removeItem(CHAVE_PARTIDA);
  } catch (erro) {
    /* navegador sem armazenamento: não há o que apagar */
  }
}

function partidaSalvaValida() {
  const p = lerSalvo(CHAVE_PARTIDA);

  return p &&
    Array.isArray(p.players) &&
    p.players.length >= 2 &&
    p.players[p.currentPlayerIndex] &&
    p.players.every((j) => j.position >= 0 && j.position <= LAST_CELL) &&
    Array.isArray(p.usedQuestions) &&
    MODOS[p.modoAtual]
    ? p
    : null;
}

function lerHistorico() {
  const h = lerSalvo(CHAVE_HISTORICO) || {};

  return {
    partidas: h.partidas || 0,
    respondidas: h.respondidas || 0,
    acertos: h.acertos || 0,
    jogadores: Array.isArray(h.jogadores) ? h.jogadores : [],
  };
}

function registrarResposta(correct) {
  const h = lerHistorico();

  h.respondidas++;
  if (correct) h.acertos++;

  gravarSalvo(CHAVE_HISTORICO, h);
}

function registrarFimDePartida(winner) {
  const h = lerHistorico();

  h.partidas++;

  players.forEach(function (player) {
    const chave = player.name.toLowerCase();
    let registro = h.jogadores.find((j) => j.nome.toLowerCase() === chave);

    if (!registro) {
      registro = { nome: player.name, vitorias: 0, partidas: 0, pontos: 0 };
      h.jogadores.push(registro);
    }

    registro.partidas++;
    registro.pontos += player.score;
    if (player === winner) registro.vitorias++;
  });

  gravarSalvo(CHAVE_HISTORICO, h);
}

/* =========================================================
   REVISÃO DOS ASSUNTOS
   Perguntas que alguém errou e ninguém acertou depois.
========================================================= */

const CHAVE_REVISAO = "desafio-do-saber:revisao:v1";

function registrarRevisao(pergunta, resposta, acertou) {
  const item = revisao[pergunta.id];

  if (acertou) {
    if (item) item.acertada = true;
    return;
  }

  perguntasErradas[pergunta.id] = jogadas + players.length * RODADAS_ATE_VOLTAR;

  const registro = item || { acertada: false, erros: [] };

  registro.erros.push({ nome: getCurrentPlayer().name, resposta });
  revisao[pergunta.id] = registro;
}

// Fica salva no aparelho até o fim da próxima partida
function guardarRevisao() {
  gravarSalvo(CHAVE_REVISAO, revisao);
  atualizarBotoesDaRevisao();
}

function itensDaRevisao() {
  const salva = lerSalvo(CHAVE_REVISAO) || {};

  return questions.filter(function (q) {
    const item = salva[q.id];

    return item && !item.acertada && Array.isArray(item.erros);
  }).map((q) => ({ pergunta: q, erros: salva[q.id].erros }));
}

function atualizarBotoesDaRevisao() {
  const total = itensDaRevisao().length;

  document.getElementById("revisaoButton").textContent = "📚 Revisar os assuntos (" + total + ")";
  document.getElementById("revisaoButton").classList.toggle("hidden", total === 0);
  document.getElementById("semRevisao").classList.toggle("hidden", total > 0);
  document.getElementById("ultimaRevisaoButton").classList.toggle("hidden", total === 0 || gameStarted);
}

function criarTexto(tag, classe, texto) {
  const elemento = document.createElement(tag);

  elemento.className = classe;
  elemento.textContent = texto;

  return elemento;
}

function criarItemDaRevisao(item) {
  const q = item.pergunta;
  const caixa = document.createElement("li");
  const area = q.area || q.knowledgeArea || "";
  const assunto = q.assunto || q.specificSubject || "";
  const resposta = document.createElement("div");
  const botao = criarTexto("button", "rev-botao", "Ver a resposta");

  caixa.className = "rev-item";
  caixa.appendChild(criarTexto("p", "rev-pergunta rev-fala", q.question));

  // A mesma alternativa pode ter sido marcada mais de uma vez
  const marcadas = Array.from(new Set(item.erros.map((e) => e.resposta)));

  marcadas.forEach(function (marcada) {
    const nomes = item.erros.filter((e) => e.resposta === marcada).map((e) => e.nome);
    const quem = Array.from(new Set(nomes)).join(", ");
    const motivo = (q.porQueErrada || [])[q.wrong.indexOf(marcada)] || "";

    caixa.appendChild(
      criarTexto("p", "rev-erro rev-fala", "✖ " + quem + " marcou " + marcada + ". " + motivo),
    );
  });

  resposta.className = "rev-resposta";
  resposta.hidden = true;
  resposta.appendChild(criarTexto("p", "rev-certa rev-fala", "✔ " + q.answer));
  resposta.appendChild(criarTexto("p", "rev-fala", q.explanation || ""));
  resposta.appendChild(
    criarTexto("p", "rev-origem", [area, assunto, q.fonte].filter(Boolean).join(" • ")),
  );

  botao.type = "button";
  botao.setAttribute("aria-expanded", "false");
  botao.addEventListener("click", function () {
    resposta.hidden = !resposta.hidden;
    botao.setAttribute("aria-expanded", String(!resposta.hidden));
    botao.textContent = resposta.hidden ? "Ver a resposta" : "Esconder a resposta";
  });

  caixa.append(botao, resposta);

  return caixa;
}

function abrirRevisao() {
  const lista = document.getElementById("revisaoLista");
  const itens = itensDaRevisao();
  const grupos = {};

  // Agrupa por área para estudar um assunto de cada vez
  itens.forEach(function (item) {
    const q = item.pergunta;
    const nome = q.area || q.knowledgeArea || themeNames[q.theme] || "Outros";

    (grupos[nome] = grupos[nome] || []).push(item);
  });

  lista.innerHTML = "";

  Object.keys(grupos)
    .sort((a, b) => a.localeCompare(b, "pt-BR"))
    .forEach(function (nome) {
      const ul = document.createElement("ul");

      lista.appendChild(criarTexto("h3", "rev-area", nome + " (" + grupos[nome].length + ")"));
      grupos[nome].forEach((item) => ul.appendChild(criarItemDaRevisao(item)));
      lista.appendChild(ul);
    });

  document.getElementById("revisaoCard").classList.remove("hidden");
}

document.getElementById("revisaoButton").addEventListener("click", abrirRevisao);
document.getElementById("ultimaRevisaoButton").addEventListener("click", abrirRevisao);
document.getElementById("fecharRevisaoButton").addEventListener("click", function () {
  document.getElementById("revisaoCard").classList.add("hidden");
});

/* =========================================================
   CONFIGURAR, INICIAR, CONTINUAR E REINICIAR
========================================================= */

const modeSelect = document.getElementById("modeSelect");
const diceSelect = document.getElementById("diceSelect");
const playerCount = document.getElementById("playerCount");
const resumeButton = document.getElementById("resumeButton");
const setupError = document.getElementById("setupError");

Object.keys(MODOS).forEach(function (id) {
  modeSelect.add(new Option(MODOS[id].icone + " " + MODOS[id].nome, id));
});

// Mostra os botões certos, com a partida parada ou em andamento
function atualizarCentro() {
  const salva = !gameStarted && partidaSalvaValida();

  openSetupButton.classList.toggle("hidden", gameStarted);
  resumeButton.classList.toggle("hidden", !salva);
  document.getElementById("restartButton").classList.toggle("hidden", !gameStarted);
  document.getElementById("diceZone").classList.toggle("hidden", !gameStarted);
  document.getElementById("virtualDice").classList.toggle("hidden", dadoAtual !== "virtual");
  document.getElementById("manualDice").classList.toggle("hidden", dadoAtual !== "manual");
  centro.classList.toggle("jogando", gameStarted);

  atualizarBotoesDaRevisao();
  setTurnBusy(false);
  organizarTela();
}

function abrirConfiguracao() {
  setupError.textContent = "";
  setupCard.classList.remove("hidden");
}

function comecarPartida() {
  gameStarted = true;
  gameOver = false;
  perguntaAberta = false;
  finalQuestion = false;
  lastAnswerCorrect = false;
  currentQuestion = null;

  setupCard.classList.add("hidden");
  winnerCard.classList.add("hidden");

  montarTabuleiro();
  atualizarCentro();
}

// Devolve o primeiro emoji do texto, ou "" se não houver nenhum
function primeiroEmoji(texto) {
  const letras = window.Intl && Intl.Segmenter
    ? Array.from(new Intl.Segmenter("pt-BR").segment(texto.trim()), (parte) => parte.segment)
    : Array.from(texto.trim());

  return letras.find((l) => /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(l)) || "";
}

function pecaDaLinha(row) {
  const escolhida = row.querySelector("select").value;

  return escolhida === "outro"
    ? primeiroEmoji(row.querySelector(".emoji-input").value)
    : escolhida;
}

function iniciarPartida() {
  const rows = Array.from(document.querySelectorAll("#nameInputs .player-row"));

  const novos = rows.map(function (row, index) {
    return {
      name: row.querySelector(".name-input").value.trim() || "Jogador " + (index + 1),
      piece: pecaDaLinha(row),
      color: playerColors[index],
      position: 0,
      previousPosition: 0,
      laps: 0,
      previousLaps: 0,
      score: 0,
    };
  });

  const repete = (lista) => new Set(lista).size < lista.length;

  if (novos.some((p) => !p.piece)) {
    setupError.textContent = "Digite um emoji para quem escolheu a opção Outro.";
    return;
  }

  if (repete(novos.map((p) => p.piece))) {
    setupError.textContent = "Cada jogador precisa escolher uma peça diferente.";
    return;
  }

  if (repete(novos.map((p) => p.name.toLowerCase()))) {
    setupError.textContent = "Dois jogadores estão com o mesmo nome.";
    return;
  }

  players = novos;
  currentPlayerIndex = 0;
  usedQuestions = [];
  jogadas = 0;
  perguntasErradas = {};
  revisao = {};
  modoAtual = modeSelect.value;
  dadoAtual = diceSelect.value;

  comecarPartida();
  updateTurnText("Partida iniciada! Boa sorte!");
  salvarPartida();
  focarNoDado();
}

function continuarPartida() {
  const salva = partidaSalvaValida();

  if (!salva) return;

  players = salva.players;
  currentPlayerIndex = salva.currentPlayerIndex;
  usedQuestions = salva.usedQuestions;
  jogadas = salva.jogadas || 0;
  perguntasErradas = salva.perguntasErradas || {};
  revisao = salva.revisao || {};
  modoAtual = salva.modoAtual;
  dadoAtual = salva.dadoAtual === "manual" ? "manual" : "virtual";

  comecarPartida();
  updateTurnText("Partida retomada de onde parou!");
  focarNoDado();
}

function iniciarNovaPartida() {
  winnerCard.classList.add("hidden");
  abrirConfiguracao();
}

openSetupButton.addEventListener("click", abrirConfiguracao);
resumeButton.addEventListener("click", continuarPartida);
startGameButton.addEventListener("click", iniciarPartida);
newGameButton.addEventListener("click", iniciarNovaPartida);
playerCount.addEventListener("change", buildNameInputs);

document.getElementById("cancelSetupButton").addEventListener("click", function () {
  setupCard.classList.add("hidden");
  if (gameOver) winnerCard.classList.remove("hidden");
});

document.getElementById("restartButton").addEventListener("click", function () {
  if (turnBusy) return;

  closeMenu();
  abrirConfiguracao();
});

/* =========================================================
   DADO, CARTA E TECLADO
========================================================= */

document.getElementById("rollButton").addEventListener("click", function () {
  takeTurn(Math.floor(Math.random() * 6) + 1);
});

document.getElementById("manualForm").addEventListener("submit", function (evento) {
  evento.preventDefault();

  const manualInput = document.getElementById("manualInput");
  const value = Number(manualInput.value);

  if (Number.isInteger(value) && value >= 1 && value <= 6) {
    manualInput.value = "";
    takeTurn(value);
  } else {
    document.getElementById("messageText").textContent = "Digite um número de 1 a 6.";
    A11y.anunciar("Digite um número de 1 a 6.");
  }
});

document.getElementById("verFrenteButton").addEventListener("click", () => virarCartao(false));
document.getElementById("verVersoButton").addEventListener("click", () => virarCartao(true));

document.getElementById("continueButton").addEventListener("click", function () {
  closeQuestion(lastAnswerCorrect);
});

// Responder pelo teclado: A, B, C, D ou 1, 2, 3, 4
document.addEventListener("keydown", function (evento) {
  if (questionCard.classList.contains("hidden")) return;
  if (evento.ctrlKey || evento.altKey || evento.metaKey || evento.repeat) return;

  const opcoes = Array.from(document.querySelectorAll(".option-button"));

  // Setas andam entre as alternativas
  if (evento.key === "ArrowDown" || evento.key === "ArrowUp") {
    if (opcoes.length === 0 || opcoes[0].disabled) return; // já respondeu: rola a tela

    const passo = evento.key === "ArrowDown" ? 1 : -1;
    const atual = opcoes.indexOf(document.activeElement);
    const proxima = atual < 0 ? (passo > 0 ? 0 : opcoes.length - 1) : atual + passo;

    evento.preventDefault();
    opcoes[(proxima + opcoes.length) % opcoes.length].focus();
    return;
  }

  const tecla = evento.key.toLowerCase();
  const indice = tecla.length === 1 ? Math.max("abcd".indexOf(tecla), "1234".indexOf(tecla)) : -1;
  const botao = opcoes[indice];

  if (botao && !botao.disabled) botao.click();
});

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
  closeMenuButton.focus();
}

function closeMenu() {
  if (!sidebar || !sidebarBackdrop) return;

  sidebar.classList.remove("open");

  sidebarBackdrop.classList.remove("show");
  menuButton.focus();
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
   ORGANIZAÇÃO DA TELA
   O tabuleiro ocupa a tela inteira, deitada ou em pé, e os controles ficam
   no centro dele. Se o centro não comportar o conteúdo (letra ampliada,
   zoom alto), a tela passa para o modo empilhado: tabuleiro e, embaixo,
   os controles, com rolagem.
========================================================= */

const controles = document.getElementById("controles");
const centro = document.getElementById("centro");

function organizarTela() {
  const largura = window.innerWidth;
  const altura = window.innerHeight;
  const proporcao = largura / altura;

  document.body.classList.remove("empilhado");
  if (controles.parentElement !== centro) centro.appendChild(controles);

  grade =
    proporcao >= 1.2 ? GRADES.deitada : proporcao <= 0.84 ? GRADES.emPe : GRADES.quadrada;

  document.body.classList.toggle("deitado", grade === GRADES.deitada);
  document.body.classList.toggle("em-pe", grade === GRADES.emPe);

  posicionarCasas();
  medirCasas();
  verificarEncaixe();
  drawPlayers();
}

function medirCasas() {
  const casa = board.querySelector(".cell");

  if (!casa) return;

  board.style.setProperty("--cel", Math.min(casa.offsetWidth, casa.offsetHeight) + "px");
  board.style.setProperty("--cel-l", casa.offsetWidth + "px");
  board.classList.toggle("casas-grandes", casa.offsetWidth >= 74 && casa.offsetHeight >= 58);
}

// Só passa para o modo empilhado; quem volta é organizarTela(), ao girar a tela
function verificarEncaixe() {
  if (document.body.classList.contains("empilhado")) return;

  const casa = board.querySelector(".cell");
  const naoCabe =
    centro.scrollHeight > centro.clientHeight + 2 ||
    centro.scrollWidth > centro.clientWidth + 2 ||
    controles.scrollWidth > controles.clientWidth + 2 ||
    (casa && Math.min(casa.offsetWidth, casa.offsetHeight) < 26);

  if (!naoCabe) return;

  document.body.classList.add("empilhado");
  document.getElementById("painel").appendChild(controles);
  grade = GRADES.quadrada;
  posicionarCasas();
  medirCasas();
  drawPlayers();
}

let esperaDaTela = 0;

function telaMudou() {
  cancelAnimationFrame(esperaDaTela);
  esperaDaTela = requestAnimationFrame(organizarTela);
}

window.addEventListener("resize", telaMudou);
document.addEventListener("a11y-mudou", telaMudou);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(telaMudou);

/* ---------- BOTÕES DE CÂMERA E TELA CHEIA ---------- */

const cameraButton = document.getElementById("cameraButton");
const telaCheiaButton = document.getElementById("telaCheiaButton");

function mostrarEstadoDaCamera() {
  cameraButton.setAttribute("aria-pressed", String(cameraLigada));
}

cameraButton.addEventListener("click", function () {
  cameraLigada = !cameraLigada;
  gravarSalvo(CHAVE_CAMERA, cameraLigada);
  mostrarEstadoDaCamera();
  A11y.anunciar(cameraLigada ? "Câmera acompanha a peça" : "Câmera parada, vista de cima");
});

mostrarEstadoDaCamera();

// No celular Android, a tela cheia também deita o jogo. O iPhone não oferece
// isso aos sites: lá o botão não aparece, e basta girar o aparelho.
const telaDeToque = window.matchMedia("(pointer: coarse)").matches;

if (document.fullscreenEnabled) {
  const nomeDoBotao = telaDeToque ? "Tela cheia e deitada" : "Tela cheia";

  telaCheiaButton.classList.remove("hidden");
  telaCheiaButton.title = nomeDoBotao;
  telaCheiaButton.setAttribute("aria-label", nomeDoBotao);

  telaCheiaButton.addEventListener("click", async function () {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }

      await document.documentElement.requestFullscreen({ navigationUI: "hide" });
      if (telaDeToque && screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock("landscape");
      }
    } catch (erro) {
      console.info("O navegador não permitiu deitar a tela:", erro.message);
    }
  });

  document.addEventListener("fullscreenchange", function () {
    const cheia = Boolean(document.fullscreenElement);
    const nome = cheia ? "Sair da tela cheia" : nomeDoBotao;

    telaCheiaButton.title = nome;
    telaCheiaButton.setAttribute("aria-label", nome);
  });
}

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape" && sidebar.classList.contains("open")) closeMenu();
});

/* =========================================================
   ESTADO INICIAL
========================================================= */

// jogo.html?modo=concursos já abre com a modalidade escolhida
const modoDaUrl = new URLSearchParams(window.location.search).get("modo");

if (Object.prototype.hasOwnProperty.call(MODOS, modoDaUrl)) modoAtual = modoDaUrl;

modeSelect.value = modoAtual;

buildNameInputs();
buildDice();
montarTabuleiro();
atualizarCentro();
