const questions = [
  // 01 — ARTES | FÁCIL
  {
    theme: "artes",
    level: 1,
    cardTitle: "O Enigma do Retrato",
    collection: "Grandes Obras de Arte",
    cardColor: "#704c91",
    hint: "Foi um artista italiano do período renascentista.",
    question:
      "Qual artista italiano do Renascimento é o autor da famosa pintura Mona Lisa?",
    answer: "Leonardo da Vinci",
    wrong: ["Michelangelo Buonarroti", "Rafael Sanzio", "Sandro Botticelli"],
    explanation:
      "Leonardo da Vinci pintou a Mona Lisa, também conhecida como La Gioconda. A obra é famosa pelo sorriso enigmático da personagem e está exposta no Museu do Louvre, em Paris.",
  },

  // 02 — ARTES | NORMAL
  {
    theme: "artes",
    level: 2,
    cardTitle: "A Arte Brasileira",
    collection: "Grandes Obras de Arte",
    cardColor: "#b45d39",
    hint: "A artista participou do movimento modernista brasileiro.",
    question:
      "Qual artista brasileira pintou Abaporu, obra que inspirou o movimento antropofágico no Modernismo brasileiro?",
    answer: "Tarsila do Amaral",
    wrong: ["Anita Malfatti", "Djanira", "Lygia Clark"],
    explanation:
      "Tarsila do Amaral pintou Abaporu em 1928. A obra inspirou o Manifesto Antropófago, escrito por Oswald de Andrade, e tornou-se um dos principais símbolos do Modernismo brasileiro.",
  },

  // 03 — CIÊNCIAS | FÁCIL
  {
    theme: "ciencia",
    level: 1,
    cardTitle: "Viagem pelo Sistema Solar",
    collection: "Universo e Ciências",
    cardColor: "#246caa",
    hint: "Seu nome começa com a letra M.",
    question:
      "Considerando a ordem dos planetas a partir do Sol, qual deles ocupa a primeira posição?",
    answer: "Mercúrio",
    wrong: ["Vênus", "Terra", "Marte"],
    explanation:
      "Mercúrio é o planeta mais próximo do Sol. Por estar tão perto da estrela, apresenta temperaturas muito elevadas durante o dia e temperaturas extremamente baixas durante a noite.",
  },

  // 04 — CIÊNCIAS | NORMAL
  {
    theme: "ciencia",
    level: 2,
    cardTitle: "O Segredo das Plantas",
    collection: "Universo e Ciências",
    cardColor: "#31845a",
    hint: "É o mesmo gás liberado na queima de combustíveis fósseis.",
    question:
      "Durante a fotossíntese, qual gás as plantas retiram da atmosfera para produzir matéria orgânica?",
    answer: "Dióxido de carbono (CO₂)",
    wrong: ["Oxigênio (O₂)", "Nitrogênio (N₂)", "Hidrogênio (H₂)"],
    explanation:
      "Na fotossíntese, as plantas utilizam água, dióxido de carbono e energia luminosa para produzir açúcares. Nesse processo, também liberam oxigênio para o ambiente.",
  },

  // 05 — ENTRETENIMENTO | FÁCIL
  {
    theme: "entretenimento",
    level: 1,
    cardTitle: "O Mundo da Magia",
    collection: "Cinema, Livros e Séries",
    cardColor: "#633d91",
    hint: "Sua história começa com uma carta de admissão para Hogwarts.",
    question:
      "Qual é o nome do jovem bruxo protagonista da série de livros escrita por J. K. Rowling?",
    answer: "Harry Potter",
    wrong: ["Percy Jackson", "Frodo Bolseiro", "Newt Scamander"],
    explanation:
      "Harry Potter é o protagonista da série literária criada pela escritora britânica J. K. Rowling. A história acompanha sua trajetória no mundo da magia, especialmente na escola de Hogwarts.",
  },

  // 06 — ENTRETENIMENTO | FÁCIL
  {
    theme: "entretenimento",
    level: 1,
    cardTitle: "A Lenda da Música",
    collection: "Ícones da Música",
    cardColor: "#a83e61",
    hint: "Um de seus maiores sucessos é a música Thriller.",
    question:
      "Qual cantor e dançarino ficou mundialmente conhecido pelo apelido de Rei do Pop?",
    answer: "Michael Jackson",
    wrong: ["Elvis Presley", "Prince", "Freddie Mercury"],
    explanation:
      "Michael Jackson ficou conhecido como Rei do Pop por sua enorme influência na música, na dança e na cultura popular. Entre seus trabalhos mais famosos está o álbum Thriller, lançado em 1982.",
  },

  // 07 — ESPORTES | FÁCIL
  {
    theme: "esportes",
    level: 1,
    cardTitle: "Paixão Nacional",
    collection: "Conhecimentos Esportivos",
    cardColor: "#27844d",
    hint: "A formação tradicional inclui um goleiro.",
    question:
      "De acordo com as regras oficiais do futebol, quantos jogadores de cada equipe começam uma partida em campo?",
    answer: "11 jogadores",
    wrong: ["9 jogadores", "10 jogadores", "12 jogadores"],
    explanation:
      "Cada equipe inicia uma partida de futebol com 11 jogadores em campo, incluindo obrigatoriamente um goleiro.",
  },

  // 08 — ESPORTES | FÁCIL
  {
    theme: "esportes",
    level: 1,
    cardTitle: "Desafio Olímpico",
    collection: "Conhecimentos Esportivos",
    cardColor: "#276e9b",
    hint: "Esse intervalo corresponde a quatro anos.",
    question:
      "Qual é o intervalo tradicional entre duas edições dos Jogos Olímpicos de Verão?",
    answer: "4 anos",
    wrong: ["2 anos", "3 anos", "5 anos"],
    explanation:
      "Os Jogos Olímpicos de Verão são realizados tradicionalmente a cada quatro anos. Os Jogos Olímpicos de Inverno também seguem esse intervalo, mas acontecem em anos diferentes.",
  },

  // 09 — GEOGRAFIA | FÁCIL
  {
    theme: "geohist",
    level: 1,
    cardTitle: "Conhecendo o Brasil",
    collection: "Geografia Brasileira",
    cardColor: "#267b59",
    hint: "É uma cidade planejada e inaugurada em 1960.",
    question:
      "Qual cidade brasileira é a capital federal do país e sede dos três Poderes da República?",
    answer: "Brasília",
    wrong: ["Rio de Janeiro", "São Paulo", "Salvador"],
    explanation:
      "Brasília é a capital federal do Brasil desde 21 de abril de 1960. A cidade foi planejada por Lúcio Costa, e seus principais edifícios foram projetados por Oscar Niemeyer.",
  },

  // 10 — HISTÓRIA | NORMAL
  {
    theme: "geohist",
    level: 2,
    cardTitle: "A Independência do Brasil",
    collection: "História do Brasil",
    cardColor: "#9b7130",
    hint: "O acontecimento ficou conhecido como Grito do Ipiranga.",
    question:
      "Em qual ano Dom Pedro declarou a independência política do Brasil em relação a Portugal?",
    answer: "1822",
    wrong: ["1500", "1808", "1889"],
    explanation:
      "A independência do Brasil foi proclamada por Dom Pedro em 7 de setembro de 1822, às margens do riacho Ipiranga, em São Paulo. O processo marcou o rompimento político com Portugal.",
  },
  // 11 — ARTES | FÁCIL
  {
    theme: "artes",
    level: 1,
    cardTitle: "O Pai da Escultura",
    collection: "Grandes Obras de Arte",
    cardColor: "#704c91",
    hint: "Uma de suas esculturas mais famosas representa o rei Davi.",
    question:
      "Qual artista italiano esculpiu a famosa estátua de Davi, considerada uma obra-prima do Renascimento?",
    answer: "Michelangelo",
    wrong: ["Leonardo da Vinci", "Donatello", "Rafael Sanzio"],
    explanation:
      "Michelangelo foi um dos maiores artistas do Renascimento. Sua escultura Davi, feita em mármore, representa o personagem bíblico antes de enfrentar Golias.",
  },

  // 12 — ARTES | NORMAL
  {
    theme: "artes",
    level: 2,
    cardTitle: "O Grito da Arte",
    collection: "Grandes Obras de Arte",
    cardColor: "#a34c40",
    hint: "A obra apresenta uma figura com as mãos no rosto e uma expressão de angústia.",
    question:
      "Quem pintou a famosa obra O Grito, uma das imagens mais conhecidas do Expressionismo?",
    answer: "Edvard Munch",
    wrong: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet"],
    explanation:
      "Edvard Munch pintou O Grito em 1893. A obra é associada ao Expressionismo e representa sentimentos de angústia, medo e desespero.",
  },

  // 13 — ARTES | DIFÍCIL
  {
    theme: "artes",
    level: 3,
    cardTitle: "A Revolução Cubista",
    collection: "Movimentos Artísticos",
    cardColor: "#704c91",
    hint: "Um de seus quadros mais conhecidos retrata uma cidade espanhola bombardeada.",
    question:
      "Qual artista espanhol é considerado um dos principais criadores do Cubismo?",
    answer: "Pablo Picasso",
    wrong: ["Salvador Dalí", "Diego Velázquez", "Francisco Goya"],
    explanation:
      "Pablo Picasso, ao lado de Georges Braque, foi um dos principais responsáveis pelo desenvolvimento do Cubismo, movimento que revolucionou a representação visual no século XX.",
  },

  // 14 — CIÊNCIAS | FÁCIL
  {
    theme: "ciencia",
    level: 1,
    cardTitle: "O Corpo Humano",
    collection: "Universo e Ciências",
    cardColor: "#246caa",
    hint: "Esse órgão funciona como uma bomba.",
    question:
      "Qual órgão do corpo humano é responsável por bombear o sangue para todo o organismo?",
    answer: "Coração",
    wrong: ["Pulmão", "Fígado", "Estômago"],
    explanation:
      "O coração é um órgão muscular que bombeia o sangue pelo sistema circulatório, permitindo que oxigênio e nutrientes cheguem aos tecidos.",
  },

  // 15 — CIÊNCIAS | NORMAL
  {
    theme: "ciencia",
    level: 2,
    cardTitle: "A Força Invisível",
    collection: "Física para Todos",
    cardColor: "#246caa",
    hint: "É a força que mantém os planetas em órbita ao redor do Sol.",
    question:
      "Qual é o nome da força de atração entre corpos que possuem massa?",
    answer: "Gravidade",
    wrong: ["Magnetismo", "Atrito", "Eletricidade"],
    explanation:
      "A gravidade é a interação de atração entre corpos com massa. Ela mantém os planetas em órbita e faz os objetos caírem em direção à superfície da Terra.",
  },

  // 16 — CIÊNCIAS | DIFÍCIL
  {
    theme: "ciencia",
    level: 3,
    cardTitle: "O Código da Vida",
    collection: "Biologia Avançada",
    cardColor: "#31845a",
    hint: "Sua estrutura é frequentemente representada como uma escada torcida.",
    question:
      "Qual molécula armazena a maior parte das informações genéticas dos seres vivos?",
    answer: "DNA",
    wrong: ["ATP", "Glicose", "Hemoglobina"],
    explanation:
      "O DNA, ácido desoxirribonucleico, armazena as informações genéticas que orientam o desenvolvimento, o funcionamento e a reprodução dos organismos.",
  },

  // 17 — ENTRETENIMENTO | FÁCIL
  {
    theme: "entretenimento",
    level: 1,
    cardTitle: "O Reino dos Brinquedos",
    collection: "Cinema e Animação",
    cardColor: "#633d91",
    hint: "O personagem principal é um cowboy que usa chapéu.",
    question:
      "Qual é o nome do cowboy protagonista da franquia de animação Toy Story?",
    answer: "Woody",
    wrong: ["Buzz Lightyear", "Relâmpago McQueen", "Shrek"],
    explanation:
      "Woody é o cowboy de brinquedo que protagoniza Toy Story, franquia produzida pela Pixar. O primeiro filme foi lançado em 1995.",
  },

  // 18 — ENTRETENIMENTO | NORMAL
  {
    theme: "entretenimento",
    level: 2,
    cardTitle: "O Mundo de Westeros",
    collection: "Séries de Sucesso",
    cardColor: "#633d91",
    hint: "A família Targaryen possui uma ligação muito forte com essas criaturas.",
    question:
      "Qual é o nome da série de televisão baseada nos livros As Crônicas de Gelo e Fogo, de George R. R. Martin?",
    answer: "Game of Thrones",
    wrong: ["The Witcher", "Vikings", "The Last Kingdom"],
    explanation:
      "Game of Thrones é uma série de fantasia produzida pela HBO, baseada na obra literária de George R. R. Martin. A história acompanha disputas pelo poder em Westeros.",
  },

  // 19 — ENTRETENIMENTO | FÁCIL
  {
    theme: "entretenimento",
    level: 1,
    cardTitle: "A Casa do Mickey",
    collection: "Personagens Inesquecíveis",
    cardColor: "#a83e61",
    hint: "Ele é um famoso camundongo que usa luvas brancas.",
    question:
      "Qual personagem criado por Walt Disney é conhecido por suas grandes orelhas redondas e suas calças vermelhas?",
    answer: "Mickey Mouse",
    wrong: ["Pato Donald", "Pateta", "Pernalonga"],
    explanation:
      "Mickey Mouse é um dos personagens mais famosos da Disney. Sua estreia oficial aconteceu no curta-metragem Steamboat Willie, em 1928.",
  },

  // 20 — ENTRETENIMENTO | DIFÍCIL
  {
    theme: "entretenimento",
    level: 3,
    cardTitle: "A Jornada de Tolkien",
    collection: "Literatura e Fantasia",
    cardColor: "#633d91",
    hint: "O protagonista é um hobbit que recebe uma missão relacionada a um anel.",
    question: "Quem escreveu a trilogia literária O Senhor dos Anéis?",
    answer: "J. R. R. Tolkien",
    wrong: ["C. S. Lewis", "George R. R. Martin", "J. K. Rowling"],
    explanation:
      "J. R. R. Tolkien foi um escritor britânico que criou a Terra-média e escreveu O Senhor dos Anéis, uma das obras mais influentes da literatura fantástica.",
  },

    // 21 — ESPORTES | FÁCIL
  {
    theme: "esportes",
    level: 1,
    cardTitle: "O Rei do Futebol",
    collection: "Lendas do Esporte",
    cardColor: "#27844d",
    hint: "Ele conquistou três Copas do Mundo com a Seleção Brasileira.",
    question: "Qual jogador brasileiro ficou mundialmente conhecido como Rei do Futebol?",
    answer: "Pelé",
    wrong: ["Romário", "Ronaldo Fenômeno", "Ronaldinho Gaúcho"],
    explanation: "Pelé é considerado um dos maiores jogadores da história do futebol. Ele conquistou as Copas do Mundo de 1958, 1962 e 1970 pela Seleção Brasileira."
  },

  // 22 — ESPORTES | NORMAL
  {
    theme: "esportes",
    level: 2,
    cardTitle: "O Esporte da Raquete",
    collection: "Conhecimentos Esportivos",
    cardColor: "#276e9b",
    hint: "A pontuação utiliza termos como 15, 30, 40 e game.",
    question: "Em qual esporte são disputados torneios famosos como Wimbledon e Roland Garros?",
    answer: "Tênis",
    wrong: ["Badminton", "Squash", "Tênis de mesa"],
    explanation: "Wimbledon e Roland Garros são dois dos quatro torneios do Grand Slam, as principais competições do tênis profissional."
  },

  // 23 — ESPORTES | DIFÍCIL
  {
    theme: "esportes",
    level: 3,
    cardTitle: "A Estratégia do Tabuleiro",
    collection: "Esportes e Modalidades",
    cardColor: "#27844d",
    hint: "O objetivo é colocar o rei adversário em uma posição sem saída.",
    question: "No xadrez, como é chamado o movimento que coloca o rei adversário sob ameaça direta e sem possibilidade legal de escapar?",
    answer: "Xeque-mate",
    wrong: ["Roque", "En passant", "Promoção"],
    explanation: "Xeque-mate acontece quando o rei está ameaçado e não existe nenhuma jogada legal capaz de eliminar a ameaça. Nesse momento, a partida termina."
  },

  // 24 — ESPORTES | NORMAL
  {
    theme: "esportes",
    level: 2,
    cardTitle: "A Velocidade das Pistas",
    collection: "Conhecimentos Esportivos",
    cardColor: "#276e9b",
    hint: "É uma das provas mais tradicionais do atletismo.",
    question: "Qual é a distância oficial da prova de maratona no atletismo?",
    answer: "42,195 quilômetros",
    wrong: ["40 quilômetros", "41 quilômetros", "45 quilômetros"],
    explanation: "A maratona possui oficialmente 42,195 quilômetros. Essa distância foi padronizada no início do século XX."
  },

  // 25 — GEOGRAFIA | FÁCIL
  {
    theme: "geohist",
    level: 1,
    cardTitle: "O Gigante da América do Sul",
    collection: "Geografia Mundial",
    cardColor: "#267b59",
    hint: "É o maior país do continente sul-americano.",
    question: "Qual é o maior país da América do Sul em extensão territorial?",
    answer: "Brasil",
    wrong: ["Argentina", "Peru", "Colômbia"],
    explanation: "O Brasil é o maior país da América do Sul e possui uma extensa área territorial, ocupando aproximadamente metade do continente."
  },

  // 26 — GEOGRAFIA | NORMAL
  {
    theme: "geohist",
    level: 2,
    cardTitle: "A Cidade Luz",
    collection: "Geografia Mundial",
    cardColor: "#267b59",
    hint: "Seu monumento mais famoso é a Torre Eiffel.",
    question: "Qual é a capital da França?",
    answer: "Paris",
    wrong: ["Roma", "Madri", "Lisboa"],
    explanation: "Paris é a capital da França e um dos principais centros mundiais de cultura, turismo, moda, arte e história."
  },

  // 27 — GEOGRAFIA | DIFÍCIL
  {
    theme: "geohist",
    level: 3,
    cardTitle: "O Gigante Gelado",
    collection: "Geografia Mundial",
    cardColor: "#267b59",
    hint: "É um continente sem população permanente nativa.",
    question: "Qual é o continente mais frio da Terra?",
    answer: "Antártida",
    wrong: ["Europa", "Ásia", "América do Norte"],
    explanation: "A Antártida é o continente mais frio do planeta. Grande parte de sua superfície é coberta por gelo e suas condições climáticas são extremamente rigorosas."
  },

  // 28 — HISTÓRIA | FÁCIL
  {
    theme: "geohist",
    level: 1,
    cardTitle: "O Descobrimento do Brasil",
    collection: "História do Brasil",
    cardColor: "#9b7130",
    hint: "O acontecimento ocorreu no século XVI.",
    question: "Em qual ano a expedição portuguesa comandada por Pedro Álvares Cabral chegou ao território que hoje conhecemos como Brasil?",
    answer: "1500",
    wrong: ["1492", "1530", "1600"],
    explanation: "A expedição de Pedro Álvares Cabral chegou ao território brasileiro em abril de 1500, acontecimento tradicionalmente associado ao início da colonização portuguesa."
  },

  // 29 — HISTÓRIA | NORMAL
  {
    theme: "geohist",
    level: 2,
    cardTitle: "O Fim da Monarquia",
    collection: "História do Brasil",
    cardColor: "#9b7130",
    hint: "O acontecimento levou à formação da República brasileira.",
    question: "Em qual ano foi proclamada a República no Brasil?",
    answer: "1889",
    wrong: ["1822", "1888", "1930"],
    explanation: "A República foi proclamada no Brasil em 15 de novembro de 1889, por meio de um movimento liderado pelo marechal Deodoro da Fonseca."
  },

  // 30 — HISTÓRIA | DIFÍCIL
  {
    theme: "geohist",
    level: 3,
    cardTitle: "A Revolução Francesa",
    collection: "História Mundial",
    cardColor: "#9b7130",
    hint: "O movimento começou no final do século XVIII.",
    question: "Em qual ano começou a Revolução Francesa, marcada pela queda da Bastilha?",
    answer: "1789",
    wrong: ["1776", "1804", "1815"],
    explanation: "A Revolução Francesa começou em 1789. O movimento transformou profundamente a França e influenciou ideias políticas como liberdade, igualdade e cidadania."
  },

    // 31 — CIÊNCIAS | FÁCIL
  {
    theme: "ciencia",
    level: 1,
    cardTitle: "O Planeta Azul",
    collection: "Universo e Ciências",
    cardColor: "#246caa",
    hint: "Grande parte de sua superfície é coberta por oceanos.",
    question: "Qual planeta do Sistema Solar é conhecido como Planeta Azul?",
    answer: "Terra",
    wrong: ["Netuno", "Urano", "Vênus"],
    explanation: "A Terra é conhecida como Planeta Azul porque aproximadamente 71% de sua superfície é coberta por água, principalmente pelos oceanos."
  },

  // 32 — CIÊNCIAS | NORMAL
  {
    theme: "ciencia",
    level: 2,
    cardTitle: "A Transformação da Água",
    collection: "Química do Cotidiano",
    cardColor: "#246caa",
    hint: "É o processo que acontece quando a água líquida vira vapor.",
    question: "Como é chamado o processo de transformação da água do estado líquido para o estado gasoso?",
    answer: "Vaporização",
    wrong: ["Solidificação", "Condensação", "Fusão"],
    explanation: "Vaporização é a passagem do estado líquido para o gasoso. Ela pode acontecer por evaporação, ebulição ou calefação."
  },

  // 33 — CIÊNCIAS | DIFÍCIL
  {
    theme: "ciencia",
    level: 3,
    cardTitle: "A Energia das Células",
    collection: "Biologia Avançada",
    cardColor: "#31845a",
    hint: "Sua sigla é formada por três letras.",
    question: "Qual molécula é considerada a principal moeda energética utilizada pelas células?",
    answer: "ATP",
    wrong: ["DNA", "RNA", "Glicogênio"],
    explanation: "O ATP, adenosina trifosfato, armazena e fornece energia para diversas atividades celulares, como transporte de substâncias e contração muscular."
  },

  // 34 — ENTRETENIMENTO | NORMAL
  {
    theme: "entretenimento",
    level: 2,
    cardTitle: "O Universo Marvel",
    collection: "Cinema e Super-Heróis",
    cardColor: "#a83e61",
    hint: "Seu nome verdadeiro é Tony Stark.",
    question: "Qual super-herói da Marvel é conhecido como Homem de Ferro?",
    answer: "Tony Stark",
    wrong: ["Steve Rogers", "Bruce Banner", "Peter Parker"],
    explanation: "Tony Stark é um inventor e empresário que utiliza uma armadura tecnológica para atuar como Homem de Ferro no universo Marvel."
  },

  // 35 — ENTRETENIMENTO | DIFÍCIL
  {
    theme: "entretenimento",
    level: 3,
    cardTitle: "O Mestre do Suspense",
    collection: "Cinema Mundial",
    cardColor: "#633d91",
    hint: "Dirigiu filmes como Psicose e Janela Indiscreta.",
    question: "Qual diretor de cinema ficou conhecido como o Mestre do Suspense?",
    answer: "Alfred Hitchcock",
    wrong: ["Stanley Kubrick", "Steven Spielberg", "Francis Ford Coppola"],
    explanation: "Alfred Hitchcock foi um cineasta britânico conhecido por sua habilidade em criar tensão e suspense. Entre seus filmes mais famosos estão Psicose e Janela Indiscreta."
  },

  // 36 — ESPORTES | FÁCIL
  {
    theme: "esportes",
    level: 1,
    cardTitle: "A Rede e a Bola",
    collection: "Conhecimentos Esportivos",
    cardColor: "#27844d",
    hint: "É um esporte praticado em quadra dividida por uma rede.",
    question: "Quantos jogadores de cada equipe ficam em quadra durante uma partida oficial de voleibol?",
    answer: "6 jogadores",
    wrong: ["5 jogadores", "7 jogadores", "8 jogadores"],
    explanation: "No voleibol de quadra, cada equipe possui seis jogadores em quadra. O objetivo é fazer a bola tocar o chão da quadra adversária."
  },

  // 37 — ESPORTES | NORMAL
  {
    theme: "esportes",
    level: 2,
    cardTitle: "O Esporte das Piscinas",
    collection: "Conhecimentos Esportivos",
    cardColor: "#276e9b",
    hint: "Um dos estilos é conhecido como borboleta.",
    question: "Qual modalidade esportiva possui estilos como livre, costas, peito e borboleta?",
    answer: "Natação",
    wrong: ["Remo", "Polo aquático", "Saltos ornamentais"],
    explanation: "A natação competitiva possui diferentes estilos, incluindo livre, costas, peito e borboleta, disputados em provas de várias distâncias."
  },

  // 38 — GEOGRAFIA | FÁCIL
  {
    theme: "geohist",
    level: 1,
    cardTitle: "O Maior Oceano",
    collection: "Geografia Mundial",
    cardColor: "#267b59",
    hint: "Ele fica entre a Ásia, a Oceania e as Américas.",
    question: "Qual é o maior oceano do planeta Terra?",
    answer: "Oceano Pacífico",
    wrong: ["Oceano Atlântico", "Oceano Índico", "Oceano Ártico"],
    explanation: "O Oceano Pacífico é o maior e mais profundo oceano da Terra, ocupando uma enorme área entre a Ásia, a Oceania e as Américas."
  },

  // 39 — HISTÓRIA | NORMAL
  {
    theme: "geohist",
    level: 2,
    cardTitle: "A Abolição da Escravidão",
    collection: "História do Brasil",
    cardColor: "#9b7130",
    hint: "A lei foi assinada pela princesa Isabel.",
    question: "Qual lei brasileira, assinada em 1888, declarou oficialmente o fim da escravidão no país?",
    answer: "Lei Áurea",
    wrong: ["Lei do Ventre Livre", "Lei Eusébio de Queirós", "Lei dos Sexagenários"],
    explanation: "A Lei Áurea foi assinada em 13 de maio de 1888 pela princesa Isabel e declarou extinta a escravidão no Brasil."
  },

  // 40 — HISTÓRIA | DIFÍCIL
  {
    theme: "geohist",
    level: 3,
    cardTitle: "A Segunda Guerra Mundial",
    collection: "História Mundial",
    cardColor: "#9b7130",
    hint: "O conflito terminou em 1945.",
    question: "Qual organização internacional foi criada em 1945, após a Segunda Guerra Mundial, com o objetivo de promover a paz e a cooperação entre os países?",
    answer: "Organização das Nações Unidas (ONU)",
    wrong: ["Organização Mundial do Comércio (OMC)", "Organização do Tratado do Atlântico Norte (OTAN)", "União Europeia (UE)"],
    explanation: "A Organização das Nações Unidas foi fundada em 1945, após a Segunda Guerra Mundial, para promover a paz, a segurança internacional e a cooperação entre as nações."
  },

  
];
