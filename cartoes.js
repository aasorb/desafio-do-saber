"use strict";

/* =========================================
   DESAFIO DO SABER - CARTÕES PERSONALIZADOS
   Os cartões ficam salvos no navegador (localStorage).
   Mais tarde, a gravação pode ser trocada por um banco de dados
   mexendo só nas funções carregarCartoes() e salvarCartoes().
========================================= */

/* ---------- 1. CONFIGURAÇÕES E DADOS ---------- */

const CHAVE_STORAGE = "desafio-do-saber:cartoes:v1";
const LIMITE_IMAGEM = 500 * 1024; // 500 KB
const TIPOS_IMAGEM = ["image/png", "image/jpeg", "image/webp"];

// Para criar uma nova categoria ou área, basta acrescentar aqui.
const CATEGORIAS = {
  "educacao": {
    nome: "Educação",
    areas: ["Ensino Fundamental", "Ensino Médio"]
  },
  "concursos": {
    nome: "Concursos",
    areas: ["Professor", "Informática", "Administração", "Saúde", "Jurídica", "Outras áreas"]
  },
  "faculdade": {
    nome: "Faculdade",
    areas: ["Saúde", "Exatas", "Humanas", "Direito", "Educação", "Administração e Negócios", "Tecnologia", "Outras áreas"]
  },
  "entretenimento": {
    nome: "Entretenimento",
    areas: ["Filmes", "Séries", "Novelas", "Música", "Celebridades", "Televisão", "Jogos e videogames"]
  },
  "assuntos-gerais": {
    nome: "Assuntos Gerais",
    areas: ["Curiosidades", "Cultura geral", "Geografia", "História", "Esportes", "Animais e natureza", "Conhecimentos gerais do mundo"]
  },
  "atualidades": {
    nome: "Atualidades",
    areas: ["Política", "Economia", "Tecnologia", "Acontecimentos nacionais", "Acontecimentos internacionais", "Notícias e fatos recentes"]
  }
};

const DIFICULDADES = { facil: "Fácil", normal: "Normal", dificil: "Difícil" };
const LETRAS = ["A", "B", "C", "D"];

/* ---------- 2. ELEMENTOS DA PÁGINA ---------- */

const $ = (id) => document.getElementById(id);

const form = $("cardForm");
const campo = {
  editId: $("editId"),
  category: $("category"),
  knowledgeArea: $("knowledgeArea"),
  specificSubject: $("specificSubject"),
  difficulty: $("difficulty"),
  schoolYear: $("schoolYear"),
  contentOrigin: $("contentOrigin"),
  question: $("question"),
  optionA: $("optionA"),
  optionB: $("optionB"),
  optionC: $("optionC"),
  optionD: $("optionD"),
  correctAnswer: $("correctAnswer"),
  noteA: $("noteA"),
  noteB: $("noteB"),
  noteC: $("noteC"),
  noteD: $("noteD"),
  explanation: $("explanation"),
  referenceSource: $("referenceSource"),
  referenceDate: $("referenceDate"),
  cardTitle: $("cardTitle"),
  collection: $("collection"),
  cardColor: $("cardColor"),
  hint: $("hint"),
  cardImage: $("cardImage"),
  favorite: $("favorite")
};

const schoolYearField = $("schoolYearField");
const referenceDateField = $("referenceDateField");
const saveButton = $("saveButton");
const cancelEdit = $("cancelEdit");
const formTitle = $("formTitle");
const formNotice = $("formNotice");
const cardCounter = $("cardCounter");
const cardsList = $("cardsList");
const emptyState = $("emptyState");
const searchCards = $("searchCards");
const filterCategory = $("filterCategory");

let cartoes = [];            // todos os cartões salvos
let imagemDoCartaoEditado = ""; // imagem que já existia ao editar

/* ---------- 3. SALVAR E CARREGAR ---------- */

function carregarCartoes() {
  try {
    const texto = localStorage.getItem(CHAVE_STORAGE);
    const lista = texto ? JSON.parse(texto) : [];
    return Array.isArray(lista) ? lista : [];
  } catch (erro) {
    console.error("Não foi possível ler os cartões salvos:", erro);
    return [];
  }
}

function salvarCartoes() {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(cartoes));
    return true;
  } catch (erro) {
    console.error("Não foi possível salvar os cartões:", erro);
    return false;
  }
}

/* ---------- 4. FUNÇÕES AUXILIARES ---------- */

function criarElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function normalizar(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function gerarId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function avisar(mensagem, tipo) {
  formNotice.textContent = mensagem;
  formNotice.classList.toggle("is-success", tipo === "sucesso");
  formNotice.classList.toggle("is-error", tipo === "erro");
}

function lerArquivoComoTexto(arquivo) {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onload = () => resolve(leitor.result);
    leitor.onerror = () => reject(leitor.error);
    leitor.readAsDataURL(arquivo);
  });
}

// Luminância relativa de uma cor #rrggbb (fórmula do WCAG)
function luminancia(hex) {
  const partes = hex.replace("#", "").match(/.{2}/g).map((p) => {
    const valor = parseInt(p, 16) / 255;
    return valor <= 0.03928 ? valor / 12.92 : Math.pow((valor + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * partes[0] + 0.7152 * partes[1] + 0.0722 * partes[2];
}

// Escolhe texto branco ou escuro, o que tiver mais contraste com a cor do cartão
function corDoTexto(corFundo) {
  const l = luminancia(corFundo);
  const contrasteBranco = 1.05 / (l + 0.05);
  const contrasteEscuro = (l + 0.05) / (luminancia("#10203a") + 0.05);
  return contrasteBranco >= contrasteEscuro ? "#ffffff" : "#10203a";
}

function nomeDoCartao(cartao) {
  if (cartao.cardTitle) return cartao.cardTitle;
  const pergunta = cartao.question;
  return pergunta.length > 60 ? pergunta.slice(0, 57) + "..." : pergunta;
}

/* ---------- 5. CAMPOS QUE DEPENDEM DE OUTROS ---------- */

function preencherAreas(categoria, areaSelecionada) {
  const select = campo.knowledgeArea;
  select.innerHTML = "";

  const dados = CATEGORIAS[categoria];
  if (!dados) {
    select.disabled = true;
    select.add(new Option("Escolha primeiro a categoria", ""));
    return;
  }

  select.disabled = false;
  select.add(new Option("Selecione a área", ""));
  dados.areas.forEach((area) => select.add(new Option(area, area)));
  select.value = areaSelecionada || "";
}

function preencherAnos(area, anoSelecionado) {
  const select = campo.schoolYear;
  select.innerHTML = "";

  let quantidade = 0;
  let prefixo = "";
  if (area === "Ensino Fundamental") { quantidade = 9; prefixo = "fundamental-"; }
  if (area === "Ensino Médio") { quantidade = 3; prefixo = "medio-"; }

  if (!quantidade) {
    select.add(new Option("Escolha primeiro a área", ""));
    return;
  }

  select.add(new Option("Selecione o ano", ""));
  for (let ano = 1; ano <= quantidade; ano++) {
    select.add(new Option(ano + "º ano", prefixo + ano));
  }
  select.value = anoSelecionado || "";
}

function atualizarCamposCondicionais(anoSelecionado) {
  const categoria = campo.category.value;

  // Ano escolar: só em Educação
  const ehEducacao = categoria === "educacao";
  schoolYearField.hidden = !ehEducacao;
  campo.schoolYear.required = ehEducacao;
  if (ehEducacao) {
    preencherAnos(campo.knowledgeArea.value, anoSelecionado);
  } else {
    campo.schoolYear.value = "";
  }

  // Data de referência: só em Atualidades
  const ehAtualidades = categoria === "atualidades";
  referenceDateField.hidden = !ehAtualidades;
  campo.referenceDate.required = ehAtualidades;
  if (!ehAtualidades) campo.referenceDate.value = "";
}

/* ---------- 6. PRÉ-VISUALIZAÇÃO ---------- */

function atualizarPrevia() {
  const dadosCategoria = CATEGORIAS[campo.category.value];
  const nomeCategoria = dadosCategoria ? dadosCategoria.nome : "Categoria";
  const area = campo.knowledgeArea.value;

  $("previewCategory").textContent = area ? nomeCategoria + " · " + area : nomeCategoria;
  $("previewDifficulty").textContent = DIFICULDADES[campo.difficulty.value] || "Normal";
  $("previewQuestion").textContent =
    campo.question.value.trim() || "Sua pergunta aparecerá aqui.";

  const assunto = campo.specificSubject.value.trim();
  $("previewSubject").textContent = assunto
    ? "Assunto: " + assunto
    : "Área e assunto específico serão exibidos na identificação do cartão.";

  LETRAS.forEach((letra) => {
    const texto = campo["option" + letra].value.trim() || "Alternativa " + letra;
    const caixa = $("preview" + letra);
    caixa.textContent = letra + " · " + texto;
    caixa.classList.toggle("is-correct", campo.correctAnswer.value === letra);
  });

  const previa = $("cardPreview");
  const cor = campo.cardColor.value;
  previa.style.setProperty("--preview-bg", cor);
  previa.style.setProperty("--preview-text", corDoTexto(cor));
}

/* ---------- 7. LER E VALIDAR O FORMULÁRIO ---------- */

function lerFormulario() {
  const texto = (c) => c.value.trim();
  return {
    category: campo.category.value,
    knowledgeArea: campo.knowledgeArea.value,
    specificSubject: texto(campo.specificSubject),
    difficulty: campo.difficulty.value,
    schoolYear: campo.schoolYear.value,
    contentOrigin: texto(campo.contentOrigin),
    question: texto(campo.question),
    options: {
      A: texto(campo.optionA),
      B: texto(campo.optionB),
      C: texto(campo.optionC),
      D: texto(campo.optionD)
    },
    correctAnswer: campo.correctAnswer.value,
    // Explicação mostrada a quem marcar cada alternativa errada
    optionNotes: {
      A: texto(campo.noteA),
      B: texto(campo.noteB),
      C: texto(campo.noteC),
      D: texto(campo.noteD)
    },
    explanation: texto(campo.explanation),
    referenceSource: texto(campo.referenceSource),
    referenceDate: campo.referenceDate.value,
    cardTitle: texto(campo.cardTitle),
    collection: texto(campo.collection),
    cardColor: campo.cardColor.value,
    hint: texto(campo.hint),
    favorite: campo.favorite.checked
  };
}

// Devolve { mensagem, elemento } se houver problema, ou null se estiver tudo certo
function validar(dados, arquivo) {
  const respostas = Object.values(dados.options).map(normalizar);
  if (new Set(respostas).size < 4) {
    return { mensagem: "As quatro alternativas precisam ser diferentes entre si.", elemento: campo.optionA };
  }
  if (arquivo) {
    if (!TIPOS_IMAGEM.includes(arquivo.type)) {
      return { mensagem: "A imagem precisa ser PNG, JPG ou WebP.", elemento: campo.cardImage };
    }
    if (arquivo.size > LIMITE_IMAGEM) {
      return { mensagem: "A imagem passa de 500 KB. Escolha uma menor.", elemento: campo.cardImage };
    }
  }
  return null;
}

/* ---------- 8. SALVAR, EDITAR, EXCLUIR ---------- */

async function aoEnviar(evento) {
  evento.preventDefault();

  const dados = lerFormulario();
  const arquivo = campo.cardImage.files[0] || null;

  const problema = validar(dados, arquivo);
  if (problema) {
    avisar(problema.mensagem, "erro");
    problema.elemento.focus();
    return;
  }

  let imagem = imagemDoCartaoEditado;
  if (arquivo) {
    try {
      imagem = await lerArquivoComoTexto(arquivo);
    } catch (erro) {
      avisar("Não foi possível ler a imagem. Tente outro arquivo.", "erro");
      return;
    }
  }

  const idEditado = campo.editId.value;
  const copiaAnterior = cartoes.slice();
  const agora = new Date().toISOString();

  if (idEditado) {
    cartoes = cartoes.map((c) =>
      c.id === idEditado ? Object.assign({}, c, dados, { image: imagem, updatedAt: agora }) : c
    );
  } else {
    cartoes.push(Object.assign({ id: gerarId(), createdAt: agora, updatedAt: agora }, dados, { image: imagem }));
  }

  if (!salvarCartoes()) {
    cartoes = copiaAnterior; // desfaz, para não mostrar um cartão que não foi salvo
    avisar("Não foi possível salvar: o espaço do navegador está cheio. Tente uma imagem menor ou exclua cartões antigos.", "erro");
    return;
  }

  const mensagem = idEditado ? "Cartão atualizado com sucesso." : "Cartão salvo com sucesso.";
  limparFormulario();
  avisar(mensagem, "sucesso");
  renderizarLista();
}

function iniciarEdicao(id) {
  const cartao = cartoes.find((c) => c.id === id);
  if (!cartao) return;

  campo.category.value = cartao.category;
  preencherAreas(cartao.category, cartao.knowledgeArea);
  atualizarCamposCondicionais(cartao.schoolYear);

  campo.specificSubject.value = cartao.specificSubject;
  campo.difficulty.value = cartao.difficulty;
  campo.contentOrigin.value = cartao.contentOrigin || "";
  campo.question.value = cartao.question;
  LETRAS.forEach((letra) => { campo["option" + letra].value = cartao.options[letra]; });
  LETRAS.forEach((letra) => { campo["note" + letra].value = (cartao.optionNotes && cartao.optionNotes[letra]) || ""; });
  campo.correctAnswer.value = cartao.correctAnswer;
  campo.explanation.value = cartao.explanation;
  campo.referenceSource.value = cartao.referenceSource || "";
  campo.referenceDate.value = cartao.referenceDate || "";
  campo.cardTitle.value = cartao.cardTitle || "";
  campo.collection.value = cartao.collection || "";
  campo.cardColor.value = cartao.cardColor || "#173b65";
  campo.hint.value = cartao.hint || "";
  campo.favorite.checked = Boolean(cartao.favorite);
  campo.cardImage.value = "";

  campo.editId.value = cartao.id;
  imagemDoCartaoEditado = cartao.image || "";

  formTitle.textContent = "Editar cartão";
  saveButton.textContent = "SALVAR ALTERAÇÕES";
  cancelEdit.classList.remove("is-hidden");

  atualizarPrevia();
  avisar(
    cartao.image
      ? "Editando. Este cartão já tem imagem; escolha outra só se quiser trocá-la."
      : "Editando o cartão selecionado.",
    ""
  );
  formTitle.scrollIntoView({ behavior: "smooth", block: "start" });
  campo.question.focus({ preventScroll: true });
}

function excluirCartao(id) {
  const cartao = cartoes.find((c) => c.id === id);
  if (!cartao) return;

  if (!window.confirm('Excluir o cartão "' + nomeDoCartao(cartao) + '"? Essa ação não pode ser desfeita.')) {
    return;
  }

  const copiaAnterior = cartoes.slice();
  cartoes = cartoes.filter((c) => c.id !== id);
  if (!salvarCartoes()) {
    cartoes = copiaAnterior;
    avisar("Não foi possível excluir o cartão. Tente novamente.", "erro");
    return;
  }

  if (campo.editId.value === id) limparFormulario();
  avisar("Cartão excluído.", "sucesso");
  renderizarLista();
}

function alternarFavorito(id) {
  const cartao = cartoes.find((c) => c.id === id);
  if (!cartao) return;

  cartao.favorite = !cartao.favorite;
  if (!salvarCartoes()) {
    cartao.favorite = !cartao.favorite;
    avisar("Não foi possível atualizar o favorito.", "erro");
    return;
  }
  renderizarLista();
}

/* ---------- 9. LISTA "MEUS CARTÕES" ---------- */

function criarBotao(texto, acao, id, classeExtra) {
  const botao = criarElemento("button", "btn btn-secondary btn-small " + (classeExtra || ""), texto);
  botao.type = "button";
  botao.dataset.acao = acao;
  botao.dataset.id = id;
  return botao;
}

function criarItemDaLista(cartao) {
  const item = criarElemento("article", "library-card");
  item.style.setProperty("--card-color", cartao.cardColor || "#173b65");

  const dadosCategoria = CATEGORIAS[cartao.category];
  const nomeCategoria = dadosCategoria ? dadosCategoria.nome : cartao.category;
  const estrela = cartao.favorite ? "⭐ " : "";

  item.appendChild(criarElemento("strong", "", estrela + nomeDoCartao(cartao)));
  item.appendChild(criarElemento(
    "p", "",
    nomeCategoria + " · " + cartao.knowledgeArea + " · " + (DIFICULDADES[cartao.difficulty] || "")
  ));
  item.appendChild(criarElemento("p", "", "Assunto: " + cartao.specificSubject));
  if (cartao.collection) item.appendChild(criarElemento("p", "", "Coleção: " + cartao.collection));
  if (cartao.image) item.appendChild(criarElemento("p", "", "🖼️ Tem imagem"));

  const acoes = criarElemento("div", "library-actions");
  const favorito = criarBotao(cartao.favorite ? "Favorito" : "Favoritar", "favoritar", cartao.id);
  favorito.setAttribute("aria-pressed", String(Boolean(cartao.favorite)));
  acoes.appendChild(favorito);
  acoes.appendChild(criarBotao("Editar", "editar", cartao.id));
  acoes.appendChild(criarBotao("Excluir", "excluir", cartao.id, "btn-danger"));
  item.appendChild(acoes);

  return item;
}

function renderizarLista() {
  cardCounter.textContent = cartoes.length;

  const busca = normalizar(searchCards.value);
  const categoria = filterCategory.value;

  const filtrados = cartoes
    .filter((c) => !categoria || c.category === categoria)
    .filter((c) => {
      if (!busca) return true;
      const texto = normalizar([c.cardTitle, c.question, c.specificSubject, c.collection, c.knowledgeArea].join(" "));
      return texto.includes(busca);
    })
    .sort((a, b) => Number(b.favorite) - Number(a.favorite) || b.createdAt.localeCompare(a.createdAt));

  cardsList.innerHTML = "";
  filtrados.forEach((c) => cardsList.appendChild(criarItemDaLista(c)));

  emptyState.hidden = filtrados.length > 0;
  if (!filtrados.length) {
    emptyState.textContent = cartoes.length
      ? "Nenhum cartão encontrado com esses filtros."
      : "Nenhum cartão cadastrado ainda. Preencha o formulário e clique em Salvar cartão.";
  }
}

/* ---------- 10. LIMPAR E CANCELAR ---------- */

let reiniciandoPorCodigo = false; // evita que o evento "reset" rode duas vezes

// Volta a tela ao estado de "criar novo cartão"
function restaurarInterface() {
  campo.editId.value = "";
  imagemDoCartaoEditado = "";
  formTitle.textContent = "Criar novo cartão";
  saveButton.textContent = "SALVAR CARTÃO";
  cancelEdit.classList.add("is-hidden");
  preencherAreas("", "");
  atualizarCamposCondicionais("");
  atualizarPrevia();
}

function limparFormulario() {
  reiniciandoPorCodigo = true;
  form.reset();
  reiniciandoPorCodigo = false;
  restaurarInterface();
  avisar("", "");
}

/* ---------- 11. LIGAR TUDO ---------- */

campo.category.addEventListener("change", () => {
  preencherAreas(campo.category.value, "");
  atualizarCamposCondicionais("");
});

campo.knowledgeArea.addEventListener("change", () => atualizarCamposCondicionais(""));

form.addEventListener("input", atualizarPrevia);
form.addEventListener("change", atualizarPrevia);
form.addEventListener("submit", aoEnviar);
// Botão "Limpar formulário": espera o navegador limpar os campos e depois ajusta a tela
form.addEventListener("reset", () => {
  if (reiniciandoPorCodigo) return;
  setTimeout(() => {
    restaurarInterface();
    avisar("", "");
  }, 0);
});
cancelEdit.addEventListener("click", () => {
  limparFormulario();
  avisar("Edição cancelada.", "");
});

searchCards.addEventListener("input", renderizarLista);
filterCategory.addEventListener("change", renderizarLista);

// Um único "ouvinte" na lista cuida dos botões de todos os cartões
cardsList.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const { acao, id } = botao.dataset;
  if (acao === "editar") iniciarEdicao(id);
  if (acao === "excluir") excluirCartao(id);
  if (acao === "favoritar") alternarFavorito(id);
});

// Início
cartoes = carregarCartoes();
preencherAreas("", "");
atualizarCamposCondicionais("");
atualizarPrevia();
renderizarLista();