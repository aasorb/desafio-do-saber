// ==========================================
// DESAFIO DO SABER
// JAVASCRIPT DA TELA INICIAL
// ==========================================


// ELEMENTOS PRINCIPAIS
const playButton = document.getElementById("playButton");

const modeCards = document.querySelectorAll(".mode-card");


// ==========================================
// MODALIDADES DO JOGO
// ==========================================

const modalidades = {
    fundamental: {
        nome: "Ensino Fundamental",
        descricao: "Perguntas do 1º ao 9º ano."
    },

    medio: {
        nome: "Ensino Médio",
        descricao: "Conhecimentos escolares."
    },

    concursos: {
        nome: "Concursos",
        descricao: "Desafios por área profissional."
    },

    faculdade: {
        nome: "Faculdade",
        descricao: "Conhecimentos universitários."
    },

    entretenimento: {
        nome: "Entretenimento",
        descricao: "Filmes, séries, músicas e games."
    },

    gerais: {
        nome: "Assuntos Gerais",
        descricao: "Curiosidades e conhecimentos do mundo."
    },

    atualidades: {
        nome: "Atualidades",
        descricao: "Notícias e acontecimentos."
    },

    aleatorio: {
        nome: "Aleatório Total",
        descricao: "Perguntas de todas as categorias."
    }
};


// ==========================================
// FUNÇÃO DE NOTIFICAÇÃO
// ==========================================

function mostrarMensagem(titulo, mensagem) {

    const notificacao = document.createElement("div");

    notificacao.className = "game-notification";

    notificacao.innerHTML = `
        <div class="notification-content">
            <strong>${titulo}</strong>
            <p>${mensagem}</p>
            <button class="notification-close">ENTENDI</button>
        </div>
    `;

    document.body.appendChild(notificacao);

    const fechar = notificacao.querySelector(".notification-close");

    fechar.addEventListener("click", () => {
        notificacao.remove();
    });

}


// ==========================================
// BOTÃO JOGAR AGORA
// ==========================================

playButton.addEventListener("click", () => {

    document.querySelector(".modes").scrollIntoView({
        behavior: "smooth"
    });

});


// ==========================================
// SELEÇÃO DAS MODALIDADES
// ==========================================

modeCards.forEach((card) => {

    card.addEventListener("click", (event) => {

        event.preventDefault();

        let modalidadeSelecionada = null;

        for (const classe of card.classList) {

            if (modalidades[classe]) {
                modalidadeSelecionada = modalidades[classe];
                break;

            }

        }

        if (!modalidadeSelecionada) return;

        // Guarda a modalidade escolhida.
        localStorage.setItem(
            "modalidadeSelecionada",
            JSON.stringify(modalidadeSelecionada)
        );

        // Avisa que a próxima tela será desenvolvida.
        mostrarMensagem(
            modalidadeSelecionada.nome,
            "Modalidade selecionada! A próxima etapa será configurar sua partida."
        );

    });

});


// ==========================================
// BOAS-VINDAS
// ==========================================

console.log("Desafio do Saber iniciado!");

console.log("Conhecimento que diverte!");


// ==========================================
// PREPARAÇÃO PARA FUTURAS FUNCIONALIDADES
// ==========================================

// Futuramente:
// - Criar salas multiplayer.
// - Entrar em salas por código.
// - Sistema de apostas.
// - Sistema de perguntas.
// - Sistema de ranking.
// - Perfil dos jogadores.
// - Histórico de partidas.