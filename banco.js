"use strict";

/* =========================================================
   BANCO DE PERGUNTAS
   Cada arquivo questions_*.js chama registrarPerguntas().
   Para criar um banco novo: copie o formato de um deles,
   troque o nome e inclua o <script> em jogo.html.
========================================================= */

const BANCO_PERGUNTAS = [];

// Nome do tema dentro dos arquivos -> categoria usada no tabuleiro
const CATEGORIA_DO_TEMA = {
  artes: "assuntos-gerais",
  ciencia: "assuntos-gerais",
  esportes: "assuntos-gerais",
  geohist: "assuntos-gerais",
  gerais: "assuntos-gerais",
  ensinofundamental: "educacao",
  ensinomedio: "educacao",
};

function registrarPerguntas(banco, lista) {
  lista.forEach(function (pergunta, indice) {
    BANCO_PERGUNTAS.push({
      ...pergunta,
      id: banco + "-" + (indice + 1),
      banco,
      theme: CATEGORIA_DO_TEMA[pergunta.theme] || pergunta.theme,
    });
  });
}
