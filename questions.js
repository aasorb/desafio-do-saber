const questions = [
  {
    theme: "artes",
    level: 1,
    question: "Quem pintou a Mona Lisa?",
    answer: "Leonardo da Vinci",
    wrong: ["Michelangelo", "Rafael", "Botticelli"],
    explanation:
      "A Mona Lisa foi pintada por Leonardo da Vinci no início do século XVI.",
  },
  {
    theme: "artes",
    level: 2,
    question: "Qual artista brasileira pintou o quadro Abaporu?",
    answer: "Tarsila do Amaral",
    wrong: ["Anita Malfatti", "Beatriz Milhazes", "Djanira"],
    explanation:
      "Tarsila do Amaral pintou o Abaporu em 1928, obra símbolo do Modernismo brasileiro.",
  },
  {
    theme: "ciencia",
    level: 1,
    question: "Qual é o planeta mais próximo do Sol?",
    answer: "Mercúrio",
    wrong: ["Vênus", "Marte", "Terra"],
    explanation: "Mercúrio é o planeta mais próximo do Sol no Sistema Solar.",
  },
  {
    theme: "ciencia",
    level: 2,
    question: "Qual gás as plantas absorvem na fotossíntese?",
    answer: "Gás carbônico (CO₂)",
    wrong: ["Oxigênio (O₂)", "Nitrogênio (N₂)", "Hidrogênio (H₂)"],
    explanation:
      "Na fotossíntese, as plantas absorvem gás carbônico e liberam oxigênio.",
  },
  {
    theme: "entretenimento",
    level: 1,
    question: "Qual é o nome do bruxo protagonista criado por J. K. Rowling?",
    answer: "Harry Potter",
    wrong: ["Percy Jackson", "Gandalf", "Merlin"],
    explanation:
      "Harry Potter é o protagonista da série de livros de J. K. Rowling.",
  },
  {
    theme: "entretenimento",
    level: 1,
    question: "Qual cantor ficou conhecido como o Rei do Pop?",
    answer: "Michael Jackson",
    wrong: ["Elvis Presley", "Prince", "Freddie Mercury"],
    explanation:
      "Michael Jackson recebeu o apelido de Rei do Pop por causa do enorme sucesso de sua carreira.",
  },
  {
    theme: "esportes",
    level: 1,
    question: "Quantos jogadores um time de futebol tem em campo?",
    answer: "11",
    wrong: ["9", "10", "12"],
    explanation:
      "Cada time joga com 11 jogadores em campo, incluindo o goleiro.",
  },
  {
    theme: "esportes",
    level: 1,
    question: "De quantos em quantos anos acontecem as Olimpíadas?",
    answer: "A cada 4 anos",
    wrong: ["A cada 2 anos", "A cada 3 anos", "A cada 5 anos"],
    explanation: "Os Jogos Olímpicos de verão acontecem de 4 em 4 anos.",
  },
  {
    theme: "geohist",
    level: 1,
    question: "Qual é a capital do Brasil?",
    answer: "Brasília",
    wrong: ["Rio de Janeiro", "São Paulo", "Salvador"],
    explanation: "Brasília é a capital federal do Brasil desde 1960.",
  },
  {
    theme: "geohist",
    level: 2,
    question: "Em que ano o Brasil declarou sua independência?",
    answer: "1822",
    wrong: ["1500", "1808", "1889"],
    explanation:
      "D. Pedro I proclamou a independência em 7 de setembro de 1822.",
  },
  {
    theme: "concursos",
    level: 2,
    question: "Qual é o plural da palavra 'cidadão'?",
    answer: "Cidadãos",
    wrong: ["Cidadões", "Cidadães", "Cidadãoes"],
    explanation:
      "Palavras terminadas em -ão podem fazer plural em -ões, -ães ou -ãos. Cidadão faz cidadãos.",
  },
  {
    theme: "concursos",
    level: 2,
    question:
      "Em que ano foi promulgada a atual Constituição Federal do Brasil?",
    answer: "1988",
    wrong: ["1946", "1967", "1998"],
    explanation:
      "A Constituição Federal foi promulgada em 5 de outubro de 1988.",
  },
];
// Perguntas adicionais para ampliar a variedade do jogo.
questions.push(
  // ARTES
  {
    theme: "artes",
    level: 1,
    question: "Quem pintou a obra A Noite Estrelada?",
    answer: "Vincent van Gogh",
    wrong: ["Claude Monet", "Pablo Picasso", "Salvador Dalí"],
    explanation: "A Noite Estrelada foi pintada por Vincent van Gogh em 1889.",
  },
  {
    theme: "artes",
    level: 2,
    question: "Quem esculpiu a famosa obra O Pensador?",
    answer: "Auguste Rodin",
    wrong: ["Michelangelo", "Donatello", "Antônio Francisco Lisboa"],
    explanation:
      "O Pensador é uma das esculturas mais conhecidas do artista francês Auguste Rodin.",
  },
  {
    theme: "artes",
    level: 2,
    question: "Qual artista espanhol pintou o painel Guernica?",
    answer: "Pablo Picasso",
    wrong: ["Joan Miró", "Salvador Dalí", "Francisco de Goya"],
    explanation:
      "Pablo Picasso criou Guernica em 1937, como uma denúncia dos horrores da guerra.",
  },
  {
    theme: "artes",
    level: 3,
    question:
      "Qual artista brasileiro pintou os painéis Guerra e Paz, expostos na sede da ONU?",
    answer: "Candido Portinari",
    wrong: ["Di Cavalcanti", "Tarsila do Amaral", "Anita Malfatti"],
    explanation:
      "Candido Portinari pintou os painéis Guerra e Paz, doados pelo Brasil à Organização das Nações Unidas.",
  },

  // CIÊNCIAS E TECNOLOGIA
  {
    theme: "ciencia",
    level: 1,
    question: "Qual é a fórmula química da água?",
    answer: "H₂O",
    wrong: ["CO₂", "O₂", "NaCl"],
    explanation:
      "Uma molécula de água é formada por dois átomos de hidrogênio e um de oxigênio.",
  },
  {
    theme: "ciencia",
    level: 2,
    question:
      "Em que estrutura celular fica armazenada a maior parte do DNA das células humanas?",
    answer: "No núcleo",
    wrong: ["No ribossomo", "Na membrana celular", "No complexo de Golgi"],
    explanation:
      "Nas células humanas, a maior parte do DNA fica no núcleo; uma pequena quantidade também existe nas mitocôndrias.",
  },
  {
    theme: "ciencia",
    level: 1,
    question: "Quantos planetas existem no Sistema Solar?",
    answer: "8",
    wrong: ["7", "9", "10"],
    explanation:
      "A classificação astronômica atual reconhece oito planetas no Sistema Solar.",
  },
  {
    theme: "ciencia",
    level: 3,
    question:
      "Qual componente do computador executa instruções e realiza operações de processamento?",
    answer: "CPU",
    wrong: ["Monitor", "Teclado", "Fonte de alimentação"],
    explanation:
      "A CPU, ou unidade central de processamento, executa instruções dos programas e operações de processamento.",
  },

  // ENTRETENIMENTO
  {
    theme: "entretenimento",
    level: 1,
    question: "Qual é o nome do cowboy de Toy Story?",
    answer: "Woody",
    wrong: ["Buzz Lightyear", "Relâmpago McQueen", "Shrek"],
    explanation:
      "Woody é o boneco cowboy que aparece como um dos protagonistas da franquia Toy Story.",
  },
  {
    theme: "entretenimento",
    level: 2,
    question: "Quem escreveu O Hobbit?",
    answer: "J. R. R. Tolkien",
    wrong: ["C. S. Lewis", "George R. R. Martin", "J. K. Rowling"],
    explanation:
      "O Hobbit foi escrito pelo autor britânico J. R. R. Tolkien e publicado em 1937.",
  },
  {
    theme: "entretenimento",
    level: 1,
    question:
      "Qual personagem dos videogames é conhecido por ser um encanador da Nintendo?",
    answer: "Mario",
    wrong: ["Sonic", "Crash Bandicoot", "Pac-Man"],
    explanation:
      "Mario é um dos personagens mais conhecidos da Nintendo e estrela diversos jogos da empresa.",
  },
  {
    theme: "entretenimento",
    level: 3,
    question:
      "Qual filme ganhou o Oscar de Melhor Animação na cerimônia de 2024?",
    answer: "O Menino e a Garça",
    wrong: ["Elementos", "Homem-Aranha: Através do Aranhaverso", "Nimona"],
    explanation:
      "O Menino e a Garça, dirigido por Hayao Miyazaki, venceu o Oscar de Melhor Animação na cerimônia de 2024.",
  },

  // ESPORTES
  {
    theme: "esportes",
    level: 1,
    question:
      "Quantos jogadores de cada equipe ficam em quadra no basquete durante o jogo?",
    answer: "5",
    wrong: ["4", "6", "7"],
    explanation:
      "No basquete tradicional, cada equipe joga com cinco atletas em quadra.",
  },
  {
    theme: "esportes",
    level: 1,
    question: "Quantos jogadores de cada equipe ficam em quadra no voleibol?",
    answer: "6",
    wrong: ["5", "7", "8"],
    explanation:
      "No voleibol de quadra, cada equipe tem seis jogadores em quadra.",
  },
  {
    theme: "esportes",
    level: 2,
    question:
      "Em uma partida oficial de futebol, qual é a duração normal do tempo regulamentar, sem acréscimos?",
    answer: "90 minutos",
    wrong: ["60 minutos", "80 minutos", "100 minutos"],
    explanation:
      "O tempo regulamentar é dividido em dois períodos de 45 minutos, totalizando 90 minutos, sem contar acréscimos.",
  },
  {
    theme: "esportes",
    level: 3,
    question: "Em qual modalidade esportiva se disputa o torneio de Wimbledon?",
    answer: "Tênis",
    wrong: ["Golfe", "Críquete", "Badminton"],
    explanation:
      "Wimbledon é um dos principais torneios internacionais de tênis.",
  },

  // GEOGRAFIA E HISTÓRIA
  {
    theme: "geohist",
    level: 1,
    question: "Qual é o maior país do mundo em extensão territorial?",
    answer: "Rússia",
    wrong: ["Canadá", "China", "Estados Unidos"],
    explanation: "A Rússia é o maior país do mundo em área territorial.",
  },
  {
    theme: "geohist",
    level: 2,
    question: "Qual cidade foi a primeira capital do Brasil?",
    answer: "Salvador",
    wrong: ["Rio de Janeiro", "Brasília", "São Paulo"],
    explanation: "Salvador foi a primeira capital do Brasil, de 1549 até 1763.",
  },
  {
    theme: "geohist",
    level: 1,
    question:
      "Em que ano foi assinada a Lei Áurea, que aboliu legalmente a escravidão no Brasil?",
    answer: "1888",
    wrong: ["1822", "1850", "1889"],
    explanation: "A Lei Áurea foi assinada em 13 de maio de 1888.",
  },
  {
    theme: "geohist",
    level: 2,
    question: "Qual é o maior deserto quente do mundo?",
    answer: "Deserto do Saara",
    wrong: ["Deserto da Arábia", "Deserto de Gobi", "Deserto de Kalahari"],
    explanation:
      "O Saara, localizado no norte da África, é o maior deserto quente do planeta.",
  },

  // CONCURSOS
  {
    theme: "concursos",
    level: 1,
    question: "Qual é o resultado de 25% de 200?",
    answer: "50",
    wrong: ["25", "40", "75"],
    explanation:
      "25% corresponde a um quarto; 200 dividido por 4 é igual a 50.",
  },
  {
    theme: "concursos",
    level: 2,
    question: "Qual palavra é sinônimo de '谨prudente'?",
    answer: "Cauteloso",
    wrong: ["Impulsivo", "Distraído", "Descuidado"],
    explanation:
      "Prudente é quem age com cuidado e bom senso; cauteloso tem sentido semelhante.",
  },
  {
    theme: "concursos",
    level: 2,
    question:
      "Na frase 'Entreguei o documento ___ diretora', qual forma completa corretamente a lacuna?",
    answer: "à",
    wrong: ["a", "há", "á"],
    explanation:
      "O verbo entregar pede a preposição 'a' e 'diretora' admite o artigo feminino 'a'; ocorre a crase: 'à diretora'.",
  },
  {
    theme: "concursos",
    level: 3,
    question: "Qual é o valor de x na equação 3x + 5 = 20?",
    answer: "5",
    wrong: ["3", "4", "6"],
    explanation:
      "Subtraindo 5 dos dois lados, 3x = 15; dividindo por 3, x = 5.",
  },
);
