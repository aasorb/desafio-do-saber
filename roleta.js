"use strict";

/* =========================================================
   ROLETA (só nas casas de CASAS_ROLETA, no jogo.js)

   Este arquivo sorteia e desenha. O efeito de cada resultado
   está em aplicarResultado(), no jogo.js.

   PARA CRIAR UM RESULTADO NOVO:
   1. acrescente uma linha em RESULTADOS_ROLETA;
   2. acrescente o "case" com o mesmo id em aplicarResultado().

   "peso" é a chance: com todos em 1, cada um tem 1 em 5 (20%).
   O tamanho da fatia acompanha o peso, então o desenho
   nunca promete uma chance diferente da real.
========================================================= */

const RESULTADOS_ROLETA = [
  { id: "normal", icone: "❓", curto: "Pergunta", nome: "Pergunta normal", texto: "Responda a uma pergunta da categoria da casa.", cor: "#168cff", peso: 1 },
  { id: "bonus10", icone: "⭐", curto: "+10", nome: "Bônus de 10 pontos", texto: "Você ganhou 10 pontos!", cor: "#ffc928", peso: 1 },
  { id: "dificil", icone: "🔥", curto: "Difícil", nome: "Desafio difícil", texto: "Pergunta difícil: se acertar, ganha os pontos dela e mais 10 de recompensa.", cor: "#ff9f5a", peso: 1 },
  { id: "premio20", icone: "🏆", curto: "+20", nome: "Prêmio de 20 pontos", texto: "Você ganhou 20 pontos!", cor: "#f4f7ff", peso: 1 },
  { id: "perda10", icone: "💸", curto: "−10", nome: "Perda de 10 pontos", texto: "Que azar! Você perdeu 10 pontos.", cor: "#b9a5ff", peso: 1 },
];

const ROLETA_REPETICOES = 2; // cada resultado aparece em 2 fatias (só visual)
const ROLETA_TEMPO = 4000; // duração do giro, em milissegundos

let roletaEmUso = false; // impede duas roletas ao mesmo tempo

function sortearResultado() {
  const total = RESULTADOS_ROLETA.reduce((soma, r) => soma + r.peso, 0);
  let ponto = Math.random() * total;

  for (const resultado of RESULTADOS_ROLETA) {
    ponto -= resultado.peso;
    if (ponto < 0) return resultado;
  }

  return RESULTADOS_ROLETA[RESULTADOS_ROLETA.length - 1];
}

// Lista de fatias com ângulo inicial e final, em graus (0 = topo)
function montarFatias() {
  const total =
    RESULTADOS_ROLETA.reduce((soma, r) => soma + r.peso, 0) * ROLETA_REPETICOES;
  const fatias = [];
  let inicio = 0;

  for (let volta = 0; volta < ROLETA_REPETICOES; volta++) {
    RESULTADOS_ROLETA.forEach(function (resultado) {
      const tamanho = (resultado.peso / total) * 360;

      fatias.push({ resultado, inicio, fim: inicio + tamanho });
      inicio += tamanho;
    });
  }

  return fatias;
}

function criarSvg(tag, atributos, texto) {
  const elemento = document.createElementNS("http://www.w3.org/2000/svg", tag);

  Object.keys(atributos).forEach(function (nome) {
    elemento.setAttribute(nome, atributos[nome]);
  });

  if (texto !== undefined) elemento.textContent = texto;

  return elemento;
}

function desenharRoleta(fatias) {
  const disco = document.getElementById("roletaDisco");
  const raio = 178;

  const ponto = function (graus) {
    const rad = ((graus - 90) * Math.PI) / 180;
    return (raio * Math.cos(rad)).toFixed(2) + " " + (raio * Math.sin(rad)).toFixed(2);
  };

  disco.innerHTML = "";

  fatias.forEach(function (fatia, i) {
    const r = fatia.resultado;
    const grande = fatia.fim - fatia.inicio > 180 ? 1 : 0;
    const grupo = criarSvg("g", { id: "fatia-" + i + "-" + r.id });
    const rotulo = criarSvg("g", {
      transform: `rotate(${(fatia.inicio + fatia.fim) / 2})`,
      "text-anchor": "middle",
    });

    grupo.appendChild(
      criarSvg("path", {
        d: `M0 0 L${ponto(fatia.inicio)} A${raio} ${raio} 0 ${grande} 1 ${ponto(fatia.fim)} Z`,
        fill: r.cor,
        stroke: "#101a30",
        "stroke-width": 3,
      }),
    );
    rotulo.appendChild(criarSvg("text", { y: -138, "font-size": 27 }, r.icone));
    rotulo.appendChild(
      criarSvg(
        "text",
        // texto comprido usa letra menor para caber na fatia
        { y: -112, "font-size": r.curto.length > 7 ? 14 : 19, "font-weight": 900, fill: "#101a30" },
        r.curto,
      ),
    );
    grupo.appendChild(rotulo);
    disco.appendChild(grupo);
  });

  // Luzes do aro
  const luzes = document.getElementById("roletaLuzes");

  luzes.innerHTML = "";

  for (let i = 0; i < 20; i++) {
    const rad = (i * 18 * Math.PI) / 180;

    luzes.appendChild(
      criarSvg("circle", {
        cx: (188 * Math.sin(rad)).toFixed(2),
        cy: (-188 * Math.cos(rad)).toFixed(2),
        r: 4,
        fill: i % 2 ? "#ffffff" : "#168cff",
      }),
    );
  }
}

/* Abre a roleta e devolve (Promise) o resultado quando o jogador
   clica em "Continuar". Cada parada permite um único giro. */
function abrirRoleta(jogador, nomeCategoria) {
  if (roletaEmUso) return Promise.reject(new Error("Já existe uma roleta aberta."));

  roletaEmUso = true;

  const tela = document.getElementById("roletaCard");
  const disco = document.getElementById("roletaDisco");
  const botao = document.getElementById("roletaBotao");
  const quadro = document.getElementById("roletaResultado");
  const fatias = montarFatias();

  desenharRoleta(fatias);

  disco.style.transition = "none";
  disco.style.transform = "rotate(0deg)";

  document.getElementById("roletaJogador").textContent =
    jogador.piece + " " + jogador.name + " parou na roleta!";

  quadro.textContent = "Categoria da casa: " + nomeCategoria + ". Gire para descobrir o resultado.";
  quadro.classList.remove("pronto");
  botao.textContent = "🎡 Girar a roleta";
  botao.disabled = false;

  tela.classList.remove("hidden");

  return new Promise(function (resolver) {
    botao.onclick = async function () {
      botao.onclick = null; // um giro por parada
      botao.disabled = true;
      quadro.textContent = "Girando...";

      // 1º a lógica sorteia; 2º o disco gira até uma fatia desse resultado
      const resultado = sortearResultado();
      const opcoes = fatias.filter((f) => f.resultado === resultado);
      const alvo = opcoes[Math.floor(Math.random() * opcoes.length)];
      const folga = (alvo.fim - alvo.inicio) * 0.35;
      const meio = (alvo.inicio + alvo.fim) / 2;
      const angulo = 360 * 5 - meio + (Math.random() * 2 - 1) * folga;
      const tempo = A11y.movimentoReduzido() ? 0 : ROLETA_TEMPO;

      void disco.getBoundingClientRect(); // garante que o giro comece do zero

      disco.style.transition = `transform ${tempo}ms cubic-bezier(0.12, 0.72, 0.1, 1)`;
      disco.style.transform = `rotate(${angulo}deg)`;

      A11y.tocar("giro", tempo);

      await wait(tempo + 150);

      quadro.innerHTML = "";

      const titulo = document.createElement("strong");
      const detalhe = document.createElement("span");

      titulo.textContent = resultado.icone + " " + resultado.nome;
      detalhe.textContent = resultado.texto;
      quadro.append(titulo, detalhe);
      quadro.classList.add("pronto");

      A11y.tocar(resultado.id === "perda10" ? "erro" : "premio");

      botao.textContent = "Continuar";
      botao.disabled = false;
      botao.focus({ preventScroll: true });

      botao.onclick = function () {
        botao.onclick = null; // o efeito é aplicado uma única vez
        tela.classList.add("hidden");
        roletaEmUso = false;
        resolver(resultado);
      };
    };
  });
}
