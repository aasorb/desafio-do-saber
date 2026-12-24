"use strict";

/* =========================================================
   ACESSIBILIDADE E APARÊNCIA (usado nas três páginas)
   1. Preferências salvas no navegador
   2. Efeitos sonoros (gerados na hora, sem arquivos)
   3. Leitura em voz alta (SpeechSynthesis)
   4. Janelas: foco, Esc e bloqueio do fundo
   5. Painel de configurações
   É carregado no <head> para aplicar as preferências antes
   de a página aparecer.
========================================================= */

const A11y = (function () {
  const CHAVE = "desafio-do-saber:acessibilidade:v1";
  const raiz = document.documentElement;
  const temVoz = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  const PADRAO = {
    leitura: true, // mostra os botões "Ouvir"
    velocidade: 1,
    voz: "",
    fonte: 100, // porcentagem
    tipo: "padrao", // padrao | legivel | dislexia
    contraste: false,
    espacamento: false,
    botoes: false,
    movimento: false, // true = reduzir animações
    volume: 40,
  };

  /* ---------- 1. PREFERÊNCIAS ---------- */

  function carregar() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE));
      const limpo = { ...PADRAO };

      Object.keys(PADRAO).forEach(function (nome) {
        if (salvo && typeof salvo[nome] === typeof PADRAO[nome]) limpo[nome] = salvo[nome];
      });

      return limpo;
    } catch (erro) {
      return { ...PADRAO };
    }
  }

  let pref = carregar();

  function aplicar() {
    raiz.style.setProperty("--fonte", pref.fonte / 100);
    raiz.classList.toggle("contraste", pref.contraste);
    raiz.classList.toggle("espacado", pref.espacamento);
    raiz.classList.toggle("botoes-grandes", pref.botoes);
    raiz.classList.toggle("menos-movimento", pref.movimento);
    raiz.classList.toggle("fonte-legivel", pref.tipo === "legivel");
    raiz.classList.toggle("fonte-dislexia", pref.tipo === "dislexia");
    raiz.classList.toggle("sem-leitura", !pref.leitura || !temVoz);

    document.dispatchEvent(new CustomEvent("a11y-mudou"));
  }

  function mudar(nome, valor) {
    pref[nome] = valor;

    try {
      localStorage.setItem(CHAVE, JSON.stringify(pref));
    } catch (erro) {
      /* sem armazenamento: vale só até fechar a página */
    }

    aplicar();
  }

  function movimentoReduzido() {
    return pref.movimento || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  aplicar();

  /* ---------- 2. EFEITOS SONOROS ---------- */

  let audio = null;

  const SONS = {
    // [frequência em Hz, início e duração em segundos]
    dado: [[180, 0, 0.05], [240, 0.09, 0.05], [200, 0.19, 0.05], [280, 0.3, 0.06]],
    acerto: [[523, 0, 0.12], [659, 0.12, 0.12], [784, 0.24, 0.22]],
    erro: [[300, 0, 0.16], [220, 0.17, 0.26]],
    premio: [[659, 0, 0.1], [880, 0.1, 0.24]],
    vitoria: [[523, 0, 0.14], [659, 0.15, 0.14], [784, 0.3, 0.14], [1047, 0.45, 0.45]],
  };

  function tocar(nome, tempo) {
    const Contexto = window.AudioContext || window.webkitAudioContext;

    if (!Contexto || pref.volume <= 0) return;

    try {
      audio = audio || new Contexto();
      if (audio.state === "suspended") audio.resume();

      let notas = SONS[nome] || [];

      if (nome === "giro") {
        // Cliques que vão ficando espaçados, como a roleta perdendo força
        notas = [];
        for (let i = 0; i < 28; i++) {
          notas.push([900, (Math.pow(i / 28, 2.4) * tempo) / 1000, 0.02]);
        }
        if (!tempo) return;
      }

      notas.forEach(function (nota) {
        const oscilador = audio.createOscillator();
        const ganho = audio.createGain();
        const inicio = audio.currentTime + nota[1];

        oscilador.type = "triangle";
        oscilador.frequency.value = nota[0];
        ganho.gain.setValueAtTime((pref.volume / 100) * 0.3, inicio);
        ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + nota[2]);
        oscilador.connect(ganho).connect(audio.destination);
        oscilador.start(inicio);
        oscilador.stop(inicio + nota[2]);
      });
    } catch (erro) {
      console.warn("Som indisponível:", erro);
    }
  }

  /* ---------- 3. LEITURA EM VOZ ALTA ----------
     Lê um elemento por vez e o destaca na tela.
     Pausar guarda o trecho e Continuar recomeça nele: o pause()
     do navegador não é confiável no Android. */

  let fila = [];
  let indice = 0;
  let estado = "parado"; // parado | lendo | pausado
  let barraAtiva = null;
  let sessao = 0; // descarta avisos de leituras antigas

  function textoParaFala(elemento) {
    return (elemento.dataset.fala || elemento.textContent)
      .replace(/[\p{Extended_Pictographic}\u200d\ufe0f]/gu, " ")
      .replace(/\bpts\b/g, "pontos")
      .replace(/•/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function vozes() {
    if (!temVoz) return [];

    const portugues = (v) => (/^pt[-_]BR/i.test(v.lang) ? 0 : /^pt/i.test(v.lang) ? 1 : 2);

    return speechSynthesis.getVoices().slice().sort((a, b) => portugues(a) - portugues(b));
  }

  function atualizarBarras() {
    document.querySelectorAll(".leitura").forEach(function (barra) {
      const ativa = barra === barraAtiva && estado !== "parado";
      const [ouvir, pausar, parar] = barra.querySelectorAll("button");

      if (!ouvir) return;

      ouvir.hidden = ativa;
      pausar.hidden = parar.hidden = !ativa;
      pausar.textContent = estado === "pausado" ? "▶️ Continuar" : "⏸️ Pausar";
    });
  }

  function limparDestaque() {
    document.querySelectorAll(".lendo").forEach((e) => e.classList.remove("lendo"));
  }

  function falarAtual() {
    limparDestaque();

    if (indice >= fila.length) {
      parar();
      return;
    }

    const minha = ++sessao;
    const elemento = fila[indice];
    const texto = textoParaFala(elemento);
    const fala = new SpeechSynthesisUtterance(texto);
    const voz = vozes().find((v) => v.voiceURI === pref.voz) || vozes()[0];

    fala.lang = "pt-BR";
    if (voz && (pref.voz || /^pt/i.test(voz.lang))) {
      fala.voice = voz;
      fala.lang = voz.lang;
    }
    fala.rate = pref.velocidade;

    const seguir = function () {
      if (minha !== sessao || estado !== "lendo") return;
      indice++;
      falarAtual();
    };

    fala.onend = seguir;
    fala.onerror = function (evento) {
      if (minha !== sessao) return;
      if (evento.error === "interrupted" || evento.error === "canceled") return;
      parar();
      anunciar("Não foi possível ler em voz alta neste navegador.");
    };

    elemento.classList.add("lendo");
    elemento.scrollIntoView({ block: "nearest" });
    speechSynthesis.speak(fala);
  }

  function ler(barra) {
    parar();

    fila = Array.from(document.querySelectorAll(barra.dataset.ler)).filter(
      (e) => e.getClientRects().length > 0 && textoParaFala(e),
    );
    if (fila.length === 0) return;

    indice = 0;
    estado = "lendo";
    barraAtiva = barra;
    falarAtual();
    atualizarBarras();
  }

  function pausarOuContinuar() {
    if (estado === "lendo") {
      estado = "pausado";
      sessao++;
      speechSynthesis.cancel();
    } else if (estado === "pausado") {
      estado = "lendo";
      falarAtual();
    }

    atualizarBarras();
  }

  function parar() {
    if (!temVoz) return;

    estado = "parado";
    sessao++;
    speechSynthesis.cancel();
    limparDestaque();
    atualizarBarras();
  }

  // <div class="leitura" data-ler="#titulo, #texto"></div> vira uma barra
  function montarBarras() {
    document.querySelectorAll(".leitura[data-ler]").forEach(function (barra) {
      if (barra.childElementCount > 0) return;

      const criar = function (texto, acao) {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.textContent = texto;
        botao.addEventListener("click", function () {
          acao();

          // O botão usado pode ter sumido: leva o foco ao que ficou
          const visivel = barra.querySelector("button:not([hidden])");
          if (botao.hidden && visivel) visivel.focus({ preventScroll: true });
        });
        barra.appendChild(botao);
      };

      barra.setAttribute("role", "group");
      barra.setAttribute("aria-label", "Leitura em voz alta");
      criar("🔊 Ouvir", () => ler(barra));
      criar("⏸️ Pausar", pausarOuContinuar);
      criar("⏹️ Parar", parar);
    });

    atualizarBarras();
  }

  /* ---------- 4. JANELAS, FOCO E AVISOS ---------- */

  // Avisos para leitores de tela (NVDA, VoiceOver, TalkBack)
  function anunciar(texto) {
    const area = document.getElementById("anuncio");

    if (!area) return;

    area.textContent = "";
    setTimeout(() => (area.textContent = texto), 120);
  }

  const abertas = []; // a última é a que está na frente

  function atualizarFundo() {
    const topo = abertas.length ? abertas[abertas.length - 1].tela : null;

    Array.from(document.body.children).forEach(function (filho) {
      if (filho.id === "anuncio" || filho.tagName === "SCRIPT") return;
      filho.inert = Boolean(topo) && filho !== topo;
    });
  }

  function vigiarJanela(tela) {
    const verificar = function () {
      const aberta = !tela.classList.contains("hidden");
      const posicao = abertas.findIndex((j) => j.tela === tela);

      if (aberta && posicao < 0) {
        parar();
        abertas.push({ tela, volta: document.activeElement });
        atualizarFundo();

        const foco = tela.querySelector("[data-foco]") || tela;
        foco.focus({ preventScroll: true });
        tela.scrollTop = 0;
      } else if (!aberta && posicao >= 0) {
        parar();

        const volta = abertas.splice(posicao, 1)[0].volta;

        atualizarFundo();

        if (volta && volta.isConnected && !volta.disabled && volta.getClientRects().length) {
          volta.focus({ preventScroll: true });
        }
      }
    };

    new MutationObserver(verificar).observe(tela, { attributes: true, attributeFilter: ["class"] });
    verificar();
  }

  // Esc fecha janelas opcionais (as que têm um botão data-fechar).
  // Pergunta, aposta e roleta precisam ser concluídas.
  document.addEventListener("keydown", function (evento) {
    if (evento.key !== "Escape" || abertas.length === 0) return;

    const fechar = abertas[abertas.length - 1].tela.querySelector("[data-fechar]");

    if (fechar) {
      evento.preventDefault();
      fechar.click();
    }
  });

  /* ---------- 5. PAINEL ---------- */

  const PAINEL = `
    <div class="a11y-caixa">
      <h2 id="a11yTitulo" tabindex="-1" data-foco>♿ Acessibilidade e aparência</h2>
      <p>As mudanças valem na hora e ficam salvas neste aparelho.</p>

      <fieldset>
        <legend>Texto</legend>
        <div class="a11y-linha">
          <span id="a11yFonteNome">Tamanho da letra: <output id="a11yFonte"></output></span>
          <span class="a11y-par">
            <button type="button" id="a11yMenor" aria-label="Diminuir a letra">A−</button>
            <button type="button" id="a11yMaior" aria-label="Aumentar a letra">A+</button>
          </span>
        </div>
        <label class="a11y-linha" for="a11yTipo">Tipo de letra
          <select id="a11yTipo">
            <option value="padrao">Padrão do jogo</option>
            <option value="legivel">Mais legível (Atkinson)</option>
            <option value="dislexia">OpenDyslexic</option>
          </select>
        </label>
        <p class="a11y-nota">Algumas pessoas com dislexia preferem a OpenDyslexic. É questão de conforto: ela não trata a condição.</p>
        <label class="a11y-linha">Espaçamento maior entre letras e linhas
          <input type="checkbox" data-pref="espacamento" />
        </label>
      </fieldset>

      <fieldset>
        <legend>Visual</legend>
        <label class="a11y-linha">Alto contraste <input type="checkbox" data-pref="contraste" /></label>
        <label class="a11y-linha">Botões maiores <input type="checkbox" data-pref="botoes" /></label>
        <label class="a11y-linha">Reduzir animações <input type="checkbox" data-pref="movimento" /></label>
      </fieldset>

      <fieldset>
        <legend>Som e voz</legend>
        <label class="a11y-linha" for="a11yVolume">Volume dos efeitos: <output id="a11yVolumeValor"></output>
          <input type="range" id="a11yVolume" min="0" max="100" step="10" />
        </label>
        <p id="a11ySemVoz" class="a11y-nota" hidden>Este navegador não oferece leitura em voz alta.</p>
        <label class="a11y-linha">Mostrar os botões de leitura em voz alta
          <input type="checkbox" data-pref="leitura" />
        </label>
        <label class="a11y-linha" for="a11yVelocidade">Velocidade da voz: <output id="a11yVelocidadeValor"></output>
          <input type="range" id="a11yVelocidade" min="0.5" max="2" step="0.1" />
        </label>
        <label class="a11y-linha" for="a11yVoz">Voz <select id="a11yVoz"></select></label>
        <p id="a11yExemplo">Olá! É assim que as perguntas serão lidas.</p>
        <div class="leitura" data-ler="#a11yExemplo"></div>
      </fieldset>

      <div class="a11y-fim">
        <button type="button" id="a11yPadrao" class="a11y-secundario">Restaurar padrão</button>
        <button type="button" id="a11yFechar" data-fechar>Pronto</button>
      </div>
    </div>`;

  function montarPainel() {
    const painel = document.createElement("div");
    const $ = (id) => painel.querySelector("#" + id);

    painel.id = "a11yPainel";
    painel.className = "hidden";
    painel.tabIndex = -1;
    painel.setAttribute("role", "dialog");
    painel.setAttribute("aria-modal", "true");
    painel.setAttribute("aria-labelledby", "a11yTitulo");
    painel.innerHTML = PAINEL;
    document.body.appendChild(painel);

    function mostrarVozes() {
      const select = $("a11yVoz");

      select.innerHTML = "";
      select.add(new Option("Automática (português)", ""));
      vozes().forEach((v) => select.add(new Option(v.name + " (" + v.lang + ")", v.voiceURI)));
      select.value = pref.voz;
      if (select.selectedIndex < 0) select.selectedIndex = 0;
    }

    function mostrarValores() {
      painel.querySelectorAll("[data-pref]").forEach((c) => (c.checked = pref[c.dataset.pref]));
      $("a11yFonte").textContent = pref.fonte + "%";
      $("a11yMenor").disabled = pref.fonte <= 80;
      $("a11yMaior").disabled = pref.fonte >= 200;
      $("a11yTipo").value = pref.tipo;
      $("a11yVolume").value = pref.volume;
      $("a11yVolumeValor").textContent = pref.volume + "%";
      $("a11yVelocidade").value = pref.velocidade;
      $("a11yVelocidadeValor").textContent = String(pref.velocidade).replace(".", ",") + "×";
      $("a11ySemVoz").hidden = temVoz;
      mostrarVozes();
    }

    painel.querySelectorAll("[data-pref]").forEach(function (caixa) {
      caixa.addEventListener("change", () => mudar(caixa.dataset.pref, caixa.checked));
    });

    function mudarFonte(passo) {
      mudar("fonte", Math.min(200, Math.max(80, pref.fonte + passo)));
      mostrarValores();
      anunciar("Letra em " + pref.fonte + "%");
    }

    $("a11yMenor").addEventListener("click", () => mudarFonte(-10));
    $("a11yMaior").addEventListener("click", () => mudarFonte(10));
    $("a11yTipo").addEventListener("change", (e) => mudar("tipo", e.target.value));
    $("a11yVoz").addEventListener("change", (e) => mudar("voz", e.target.value));
    $("a11yVolume").addEventListener("change", function (e) {
      mudar("volume", Number(e.target.value));
      mostrarValores();
      tocar("premio");
    });
    $("a11yVelocidade").addEventListener("change", function (e) {
      mudar("velocidade", Number(e.target.value));
      mostrarValores();
    });
    $("a11yPadrao").addEventListener("click", function () {
      Object.keys(PADRAO).forEach((nome) => (pref[nome] = PADRAO[nome]));
      mudar("fonte", PADRAO.fonte);
      mostrarValores();
      anunciar("Configurações padrão restauradas");
    });
    $("a11yFechar").addEventListener("click", () => painel.classList.add("hidden"));

    if (temVoz) speechSynthesis.addEventListener("voiceschanged", mostrarVozes);

    // Qualquer botão com data-a11y-abrir, em qualquer página, abre o painel
    document.addEventListener("click", function (evento) {
      if (!evento.target.closest("[data-a11y-abrir]")) return;
      mostrarValores();
      painel.classList.remove("hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const area = document.createElement("div");

    area.id = "anuncio";
    area.className = "so-leitor";
    area.setAttribute("role", "status");
    document.body.appendChild(area);

    montarPainel();
    montarBarras();
    document.querySelectorAll('body > [role="dialog"]').forEach(vigiarJanela);
  });

  window.addEventListener("pagehide", parar);

  return {
    tocar,
    anunciar,
    pararLeitura: parar,
    movimentoReduzido,
    preferencias: () => ({ ...pref }),
  };
})();
