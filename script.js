"use strict";

// ==========================================
// DESAFIO DO SABER - TELA INICIAL
// Os cartões de modalidade são links comuns: jogo.html?modo=...
// Aqui só preenchemos o perfil e o ranking, com o histórico
// que o jogo.js salva neste navegador.
// ==========================================

const CHAVE_HISTORICO = "desafio-do-saber:historico:v1";
const RANKING_CURTO = 3;

function lerHistorico() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_HISTORICO)) || {};
  } catch (erro) {
    return {};
  }
}

const historico = lerHistorico();

function preencherPerfil() {
  const partidas = historico.partidas || 0;
  const respondidas = historico.respondidas || 0;
  const acertos = historico.acertos || 0;

  document.getElementById("statPartidas").textContent = partidas;
  document.getElementById("statAcertos").textContent = acertos;

  if (respondidas > 0) {
    document.getElementById("statTaxa").textContent =
      Math.round((acertos / respondidas) * 100) + "%";
    document.getElementById("perfilTexto").textContent =
      respondidas + (respondidas === 1 ? " pergunta respondida" : " perguntas respondidas");
  }
}

function preencherRanking(completo) {
  const lista = document.getElementById("rankingLista");
  const botao = document.getElementById("rankingMais");
  const jogadores = (Array.isArray(historico.jogadores) ? historico.jogadores : [])
    .slice()
    .sort((a, b) => b.vitorias - a.vitorias || b.pontos - a.pontos);

  const medalhas = ["🥇", "🥈", "🥉"];

  lista.innerHTML = "";

  if (jogadores.length === 0) {
    const vazio = document.createElement("div");

    vazio.className = "ranking-item";
    vazio.textContent = "Termine uma partida para o ranking começar.";
    lista.appendChild(vazio);
    return;
  }

  jogadores.slice(0, completo ? jogadores.length : RANKING_CURTO).forEach(function (j, i) {
    const item = document.createElement("div");
    const posicao = document.createElement("span");
    const nome = document.createElement("strong");
    const dados = document.createElement("span");

    item.className = "ranking-item";
    posicao.textContent = medalhas[i] || i + 1 + "º";
    nome.className = "ranking-nome";
    nome.textContent = j.nome;
    dados.className = "ranking-dados";
    dados.textContent =
      j.vitorias + (j.vitorias === 1 ? " vitória" : " vitórias") + " • " + j.pontos + " pts";

    item.append(posicao, nome, dados);
    lista.appendChild(item);
  });

  botao.hidden = completo || jogadores.length <= RANKING_CURTO;
}

document.getElementById("rankingMais").addEventListener("click", function () {
  preencherRanking(true);
});

preencherPerfil();
preencherRanking(false);
