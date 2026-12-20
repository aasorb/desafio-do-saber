const STORAGE_KEY = "desafioDoSaber_cartoesPersonalizados";
const form = document.getElementById("cardForm");
const list = document.getElementById("cardsList");
const emptyState = document.getElementById("emptyState");
const notice = document.getElementById("formNotice");

function getCards() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}
function saveCards(cards) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}
function clean(value) {
  return value.trim();
}
function resetForm() {
  form.reset();
  document.getElementById("editId").value = "";
  document.getElementById("formTitle").textContent = "Criar novo cartão";
  document.getElementById("saveButton").textContent = "SALVAR CARTÃO";
  document.getElementById("cancelEdit").classList.add("hidden");
}
function renderCards() {
  const cards = getCards();

  list.innerHTML = "";

  document.getElementById("counter").textContent =
    `${cards.length} ${cards.length === 1 ? "cartão criado" : "cartões criados"}`;

  emptyState.classList.toggle("hidden", cards.length > 0);

  cards.forEach((card) => {
    const article = document.createElement("article");

    article.className = "saved-card";

    const theme =
      document.querySelector(`#theme option[value="${card.theme}"]`)
        ?.textContent || card.theme;

    const level = ["Fácil", "Médio", "Difícil"][card.level - 1];

    const inner = document.createElement("div");
    inner.className = "card-inner";

    

    // FRENTE DO CARTÃO

    const front = document.createElement("div");
    front.className = "card-face card-front";

    const badge = document.createElement("span");
    badge.className = "card-badge";
    badge.textContent = "✦ CARTÃO PERSONALIZADO";

    const category = document.createElement("p");
    category.className = "card-category";
    category.textContent = theme;

    const difficulty = document.createElement("p");
    difficulty.className = "card-level";
    difficulty.textContent = "★ " + level;

    const question = document.createElement("h3");
    question.className = "card-question";
    question.textContent = card.question;

    const flipFront = document.createElement("button");
    flipFront.className = "flip-button";
    flipFront.textContent = "REVELAR RESPOSTA ↗";

    flipFront.addEventListener("click", () => {
      article.classList.add("flipped");
    });

    front.append(badge, category, difficulty, question, flipFront);

    // VERSO DO CARTÃO

    const back = document.createElement("div");
    back.className = "card-face card-back";

    const backBadge = document.createElement("span");
    backBadge.className = "card-badge";
    backBadge.textContent = "✓ RESPOSTA";

    const answer = document.createElement("h3");
    answer.className = "card-answer";
    answer.textContent = card.answer;

    const explanation = document.createElement("p");
    explanation.className = "card-explanation";

    explanation.textContent =
      card.explanation || "Nenhuma explicação cadastrada.";

    const flipBack = document.createElement("button");
    flipBack.className = "flip-button";
    flipBack.textContent = "↩ VOLTAR À PERGUNTA";

    flipBack.addEventListener("click", () => {
      article.classList.remove("flipped");
    });

    back.append(backBadge, answer, explanation, flipBack);

    inner.append(front, back);

    // BOTÕES DE EDIÇÃO E EXCLUSÃO

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const edit = document.createElement("button");
    edit.textContent = "✎ EDITAR";

    edit.addEventListener("click", () => {
      editCard(card.id);
    });

    const remove = document.createElement("button");
    remove.textContent = "✕ EXCLUIR";
    remove.className = "delete";

    remove.addEventListener("click", () => {
      deleteCard(card.id);
    });

    actions.append(edit, remove);

    article.append(inner, actions);

    list.append(article);
  });
}

window.currentCardImage = "";

document.getElementById("cardImage").addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (file.size > 500 * 1024) {
    notice.textContent = "A imagem deve ter no máximo 500 KB.";

    this.value = "";
    return;
  }

  if (!file.type.startsWith("image/")) {
    notice.textContent = "Selecione uma imagem válida.";
    this.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    window.currentCardImage = event.target.result;
    notice.textContent = "Imagem adicionada!";
  };

  reader.readAsDataURL(file);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = clean(document.getElementById("answer").value);
  const wrong = ["wrong1", "wrong2", "wrong3"].map((id) =>
    clean(document.getElementById(id).value),
  );
  const allOptions = [answer, ...wrong].map((value) =>
    value.toLocaleLowerCase("pt-BR"),
  );
  if (new Set(allOptions).size !== 4) {
    notice.textContent =
      "A resposta correta e as três alternativas precisam ser diferentes.";
    return;
  }
  const cards = getCards();
  const editId = document.getElementById("editId").value;
  const card = {
    id:
      editId || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    theme: document.getElementById("theme").value,
    level: Number(document.getElementById("level").value),
    question: clean(document.getElementById("question").value),
    answer,
    wrong,
    explanation: clean(document.getElementById("explanation").value),
  };
  const index = cards.findIndex((item) => item.id === editId);
  if (index >= 0) cards[index] = card;
  else cards.push(card);
  saveCards(cards);
  renderCards();
  resetForm();
  window.currentCardImage = "";

  document.getElementById("cardImage").value = "";
  document.getElementById("model").value = "conhecimento";
  document.getElementById("cardColor").value = "#173b65";
  document.getElementById("collection").value = "";
  document.getElementById("hint").value = "";
  document.getElementById("favorite").checked = false;
  notice.textContent =
    "Cartão salvo! Ele já poderá aparecer nas próximas partidas neste navegador.";
});
function editCard(id) {
  const card = getCards().find((item) => item.id === id);
  if (!card) return;
  document.getElementById("editId").value = card.id;
  document.getElementById("theme").value = card.theme;
  document.getElementById("level").value = String(card.level);
  document.getElementById("question").value = card.question;
  document.getElementById("answer").value = card.answer;
  card.wrong.forEach(
    (value, index) =>
      (document.getElementById(`wrong${index + 1}`).value = value),
  );
  document.getElementById("explanation").value = card.explanation || "";
  document.getElementById("formTitle").textContent = "Editar cartão";
  document.getElementById("saveButton").textContent = "SALVAR ALTERAÇÕES";
  document.getElementById("cancelEdit").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("model").value = card.model || "conhecimento";

  document.getElementById("cardColor").value = card.color || "#173b65";

  document.getElementById("collection").value = card.collection || "";

  document.getElementById("hint").value = card.hint || "";

  document.getElementById("favorite").checked = card.favorite || false;

  window.currentCardImage = card.image || "";
}
function deleteCard(id) {
  if (!confirm("Deseja excluir este cartão?")) return;
  saveCards(getCards().filter((card) => card.id !== id));
  renderCards();
}
document.getElementById("cancelEdit").addEventListener("click", resetForm);
document.getElementById("clearAll").addEventListener("click", () => {
  if (!getCards().length) return;
  if (
    confirm("Tem certeza de que deseja apagar todos os cartões personalizados?")
  ) {
    saveCards([]);
    renderCards();
    resetForm();
  }
});
renderCards();
