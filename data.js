// Roteiro Campos do Jordão — lugares escolhidos para a viagem (dez/2026)
// Horários pesquisados em fontes de 2025–2026: confira no site oficial antes de ir.
// Coordenadas aproximadas, usadas só para calcular o que fica perto de cada lugar.

const MD = 'https://www.melhoresdestinos.com.br/wp-content/uploads/';
const IMG = 'https://imgmd.net/images/v1/guia/';

window.PLACES = [
  {
    id: 'teleferico',
    name: 'Teleférico',
    emoji: '🚡',
    cat: 'Aventura',
    region: 'Capivari',
    hours: 'Todos os dias, dentro do Parque Capivari',
    desc: 'O primeiro teleférico do Brasil sai do Parque Capivari e sobe até o topo do Morro do Elefante. A subida é curtinha, de poucos minutos, em cadeirinha aberta ou cabine fechada, e lá de cima dá para ver o Capivari inteiro e as montanhas em volta.',
    tips: ['Vá no fim da tarde e desça já com as luzes de Natal acesas', 'Dá para ir de cadeirinha aberta ou cabine fechada'],
    photos: [
      IMG + '1702245/teleferico.jpg',
      IMG + '1702246/teleferico.jpg',
      MD + '2022/11/teleferico-campos2.jpg',
      MD + '2022/12/campos-do-jordao-o-que-fazer284.jpeg'
    ],
    lat: -22.7393, lng: -45.5893,
    maps: 'Teleférico Parque Capivari Campos do Jordão'
  },
  {
    id: 'treno-tarundu',
    name: 'Trenó de montanha (Tarundu)',
    emoji: '🛷',
    cat: 'Aventura',
    region: 'Toriba',
    hours: 'Todos os dias, das 9h às 17h',
    desc: 'O Parque Tarundu inaugurou em 2026 um trenó de montanha com 1 km de descida no meio da mata preservada. Você controla a velocidade no freio. O parque ainda tem tirolesas, arvorismo, patinação no gelo e redário, se quiserem ficar mais tempo.',
    tips: ['Dá para passar o dia: o parque tem várias outras atrações', 'Leve casaco para a descida'],
    photos: [
      MD + '2026/09/treno-turundu-campos-do-jordao.jpeg',
      IMG + '1702381/tarundu.jpg',
      IMG + '1702380/tarundu.jpg',
      IMG + '1702379/tarundu.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer130.jpeg'
    ],
    lat: -22.7520, lng: -45.6000,
    maps: 'Parque Tarundu Campos do Jordão'
  },
  {
    id: 'casa-terror',
    name: 'Casa do Terror',
    emoji: '👻',
    cat: 'Sustos',
    region: 'Capivari',
    hours: 'Dom a qui 10h–18h · sex e sáb 10h–20h',
    desc: 'Fica no complexo Dreams House. É um percurso de uns 20 a 30 minutos por 12 cenários sombrios, com atores e efeitos para assustar até quem adora filme de terror. Recomendado a partir de 12 anos.',
    tips: ['O passaporte Dreams House inclui as 4 atrações do complexo', 'O ingresso vale por 1 ano'],
    photos: [
      MD + '2026/08/casa-assombrada-campos-do-jordao.jpeg',
      'https://offloadmedia.feverup.com/saopaulosecreto.com/wp-content/uploads/2026/04/28130202/image-1024x768.jpg',
      MD + '2026/08/campos-do-jordao-dream-house.jpg',
      MD + '2025/08/dreams-house-campos-jordao-820x430.jpg'
    ],
    lat: -22.7362, lng: -45.5868,
    maps: 'Dreams House Rua Roberto Jeffery 30 Campos do Jordão'
  },
  {
    id: 'castelo-terror',
    name: 'Castelo do Terror',
    emoji: '🏰',
    cat: 'Sustos',
    region: 'Capivari',
    hours: 'Dentro do Parque Capivari',
    desc: 'Atração de sustos inaugurada em maio de 2026 dentro do Parque Capivari, num castelo com cenários horripilantes. Fica ao lado do teleférico, então dá para emendar os dois.',
    tips: ['Ingresso no site do parque ou na bilheteria', 'Combina com o teleférico no mesmo fim de tarde'],
    photos: [
      MD + '2026/04/castelo-do-terror-campos.jpg',
      MD + '2026/04/castelo-do-terror-campos-do-jordao-capa-820x430.jpg',
      MD + '2026/02/parque-capivari.jpg',
      MD + '2022/11/campos-do-jordao-o-que-fazer66-820x1094.jpeg'
    ],
    lat: -22.7397, lng: -45.5900,
    maps: 'Parque Capivari Campos do Jordão'
  },
  {
    id: 'bosque-silencio',
    name: 'Bosque do Silêncio',
    emoji: '🍂',
    cat: 'Natureza',
    region: 'Perto do Capivari',
    hours: 'Todos os dias, das 9h às 17h',
    desc: 'Uma mata de araucárias a menos de 2 km do Capivari, com trilhas tranquilas, minigolfe, tirolesa e um arvorismo de quase 2 km entre as copas das árvores. Lá dentro tem uma unidade da Choperia Baden Baden com pratos alemães.',
    tips: ['Melhor em dia de sol e de manhã, com menos gente', 'Dá para almoçar na Baden Baden de lá'],
    photos: [
      IMG + '1702303/bosque-do-silencio.jpg',
      IMG + '1702302/bosque-do-silencio.jpg',
      IMG + '1702301/bosque-do-silencio.jpg',
      IMG + '1702304/bosque-do-silencio.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer64-820x615.jpeg'
    ],
    lat: -22.7372, lng: -45.5768,
    maps: 'Bosque do Silêncio Campos do Jordão'
  },
  {
    id: 'horto',
    name: 'Horto Florestal',
    emoji: '🍁',
    cat: 'Natureza',
    region: 'Horto (afastado)',
    hours: 'Confira no site do parque',
    desc: 'O Parque Estadual de Campos do Jordão é enorme: mais de 8 mil hectares de mata atlântica e araucárias. Tem trilhas fáceis, lago com pedalinho, cachoeira, arvorismo, aluguel de bike e restaurantes. Fica a uns 30 minutos do centro, então reserve meio dia.',
    tips: ['Leve casaco: lá costuma ser mais frio', 'Dá para almoçar dentro do parque'],
    photos: [
      IMG + '1702374/horto-florestal.jpg',
      IMG + '1702363/horto-florestal.jpg',
      IMG + '1702362/horto-florestal.jpg',
      IMG + '1702361/horto-florestal.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer16-820x615.jpeg'
    ],
    lat: -22.6880, lng: -45.4800,
    maps: 'Horto Florestal Parque Estadual Campos do Jordão'
  },
  {
    id: 'amantikir',
    name: 'Amantikir',
    emoji: '🌷',
    cat: 'Natureza',
    region: 'Alto Lajeado',
    hours: 'Confira no site do parque',
    desc: 'Os "jardins que falam": mais de 20 jardins inspirados em países como Japão, França e Inglaterra, com um labirinto de arbustos enorme, café e vista para a Serra da Mantiqueira. É um dos lugares mais bonitos da cidade para fotos.',
    tips: ['Fica pertinho do Mirante Mantiqueira: dá para fazer os dois juntos', 'Vá em dia de sol'],
    photos: [
      MD + '2021/06/parque-amantikir-campos-jordao-820x547.jpeg',
      MD + '2021/06/campos-jordao-amantikir-820x547.jpeg',
      MD + '2021/06/parque-campos-jordao-820x547.jpeg',
      MD + '2021/06/que-fazer-campos-jordao--820x547.jpeg'
    ],
    lat: -22.7540, lng: -45.6150,
    maps: 'Parque Amantikir Campos do Jordão'
  },
  {
    id: 'mirante-mantiqueira',
    name: 'Mirante Mantiqueira',
    emoji: '🍺',
    cat: 'Natureza',
    region: 'Alto Lajeado',
    hours: 'Confira no site do Parque da Cerveja',
    desc: 'Plataforma envidraçada a 140 metros de altura, com vista de 180° da Serra da Mantiqueira, dentro do Parque da Cerveja. No caminho tem cachoeira, jardim japonês e o bar com os chopes da Cerveja Campos do Jordão.',
    tips: ['O ingresso do mirante só é vendido na bilheteria do parque', 'Combine com o Amantikir, que fica do lado'],
    photos: [
      MD + '2022/11/campos-do-jordao-o-que-fazer143-820x615.jpeg',
      MD + '2022/06/campos-do-jordao-o-que-fazer104-820x615.jpeg',
      IMG + '1702495/parque-da-cerveja.jpg',
      IMG + '1702494/parque-da-cerveja.jpg',
      IMG + '1702493/parque-da-cerveja.jpg'
    ],
    lat: -22.7600, lng: -45.6110,
    maps: 'Parque da Cerveja Campos do Jordão'
  },
  {
    id: 'vista-chinesa',
    name: 'Vista Chinesa',
    emoji: '🏞️',
    cat: 'Natureza',
    region: 'Entrada da cidade',
    hours: 'Livre',
    desc: 'Mirante gratuito na beira da SP-123, pouco antes do portal da cidade, com uma das vistas mais bonitas do Vale do Lajeado. É uma parada rápida, perfeita para fazer na chegada ou na volta.',
    tips: ['Dá para parar o carro rapidinho', 'Aproveite e tire foto no Portal da cidade'],
    photos: [
      IMG + '1687543/vista-chinesa.jpg',
      MD + '2021/06/campos-jordao-vista-chinesa.jpeg',
      MD + '2021/06/campos-jordao-portal-chegada.jpeg'
    ],
    lat: -22.7690, lng: -45.6160,
    maps: 'Vista Chinesa Campos do Jordão'
  },
  {
    id: 'terra-dinos',
    name: 'Terra dos Dinos',
    emoji: '🦴',
    cat: 'Temático',
    region: 'Serra (local a confirmar)',
    hours: 'Compre online com data e horário',
    desc: 'Inaugurado em novembro de 2026: mais de 50 dinossauros em tamanho real espalhados por cerca de 1,5 km de trilhas na mata da Serra da Mantiqueira. Tem também tirolesa e trilha suspensa.',
    tips: ['Compre o ingresso online, com data e horário', 'Use tênis confortável para as trilhas'],
    photos: [
      MD + '2026/10/terra-dos-dinos-campos-do-jordao-inauguracao.jpeg',
      MD + '2026/10/terra-dos-dinos-campos-do-jordao-inauguracao1.jpg',
      MD + '2025/11/terra-dos-dinos-campos-do-jordao-capa-820x430.jpg',
      MD + '2025/11/parque-dos-dinos-campos-2.jpg'
    ],
    lat: null, lng: null,
    maps: 'Terra dos Dinos Campos do Jordão'
  },
  {
    id: 'museu-cera',
    name: 'Museu de Cera',
    emoji: '🗿',
    cat: 'Temático',
    region: 'Capivari',
    hours: 'Dom a qui 10h–18h · sex e sáb 10h–20h',
    desc: 'No Dreams House: mais de 80 celebridades em tamanho real, como Michael Jackson, Pelé e Nicole Kidman, em cenários de cinema. A visita é livre e dura cerca de 1 hora. Ótimo para fotos engraçadas a dois.',
    tips: ['O passaporte Dreams House inclui as 4 atrações do complexo'],
    photos: [
      MD + '2026/08/campos-do-jordao-dream-house-museu-820x547.jpg',
      MD + '2026/08/campos-do-jordao-dream-house-museu-cera-1-820x547.jpg',
      MD + '2025/08/atracao-Museu-de-Cera-campos.jpg',
      'https://offloadmedia.feverup.com/saopaulosecreto.com/wp-content/uploads/2026/04/28130136/image-1024x572.jpeg'
    ],
    lat: -22.7362, lng: -45.5868,
    maps: 'Dreams House Rua Roberto Jeffery 30 Campos do Jordão'
  },
  {
    id: 'miniland',
    name: 'MiniLand',
    emoji: '🏙️',
    cat: 'Temático',
    region: 'Capivari',
    hours: 'Dom a qui 10h–18h · sex e sáb 10h–20h',
    desc: 'Parque de miniaturas no Dreams House: cidades e construções famosas reproduzidas em escala 87 vezes menor, cheias de detalhes e partes interativas.',
    tips: ['Fica no mesmo complexo da Casa do Terror e do Museu de Cera'],
    photos: [
      MD + '2026/08/campos-do-jordao-miniland-820x547.jpg',
      MD + '2026/08/campos-do-jordao-miniland-1-820x547.jpg',
      MD + '2025/08/miniland-campos-1.png',
      MD + '2025/08/miniland-atracao-campos-1.png'
    ],
    lat: -22.7362, lng: -45.5868,
    maps: 'Dreams House Rua Roberto Jeffery 30 Campos do Jordão'
  },
  {
    id: 'vale-dinossauros',
    name: 'Vale dos Dinossauros',
    emoji: '🥚',
    cat: 'Temático',
    region: 'Capivari',
    hours: 'Dom a qui 10h–18h · sex e sáb 10h–20h',
    desc: 'Vem junto no passaporte da Dreams House: o primeiro parque de dinossauros coberto do Brasil, com mais de 40 dinossauros em tamanho real que se mexem e fazem barulho, entre trilhas, lagos, cachoeiras e uma caverna. A visita dura cerca de 1 hora.',
    tips: ['Vem junto no passaporte Dreams House'],
    photos: [
      MD + '2026/08/campos-do-jordao-dream-house-dinossauro.jpg',
      MD + '2025/11/vale-dos-dinossauros-campos-do-jordao-2.jpg',
      'https://offloadmedia.feverup.com/saopaulosecreto.com/wp-content/uploads/2026/04/28130838/image-1-1024x585.jpg'
    ],
    lat: -22.7362, lng: -45.5868,
    maps: 'Dreams House Rua Roberto Jeffery 30 Campos do Jordão'
  },
  {
    id: 'carde',
    name: 'CARDE (museu de carros)',
    emoji: '🚗',
    cat: 'Cultura',
    region: 'Alto da Boa Vista',
    hours: 'Quinta a segunda, das 10h às 18h',
    desc: 'Museu de Carro, Arte, Design e Educação no meio de um bosque de araucárias. Cerca de 100 carros raros em exposição, que contam a história do Brasil, junto com obras de Portinari, Di Cavalcanti e Vik Muniz e simuladores como o de uma Ferrari Testarossa.',
    tips: ['Fecha terça e quarta', 'O Palácio Boa Vista fica na mesma região'],
    photos: [
      MD + '2024/10/23104108_carde_img_.jpg',
      MD + '2023/05/carros-campos.jpg',
      MD + '2023/05/carros-campos3.jpg',
      MD + '2023/05/carros-campos2.jpg',
      'https://offloadmedia.feverup.com/saopaulosecreto.com/wp-content/uploads/2024/12/30113636/18991-1024x683.jpg'
    ],
    lat: -22.6985, lng: -45.5470,
    maps: 'CARDE Museu Campos do Jordão'
  },
  {
    id: 'palacio',
    name: 'Palácio Boa Vista',
    emoji: '🏛️',
    cat: 'Cultura',
    region: 'Alto da Boa Vista',
    hours: 'Qua a dom, 10h–12h e 14h–17h',
    desc: 'Residência de inverno do governador de São Paulo, inspirada em castelos europeus, com mais de 100 cômodos, móveis antigos e obras de Tarsila do Amaral, Anita Malfatti e Di Cavalcanti. A visita é guiada, em grupos, e dura uns 30 minutos.',
    tips: ['Não pode entrar com celular (tem armário na entrada)', 'Fecha segunda e terça e no almoço'],
    photos: [
      IMG + '1702398/palacio-boa-vista.jpg',
      IMG + '1702397/palacio-boa-vista.jpg',
      IMG + '1702399/palacio-boa-vista.jpg',
      MD + '2021/06/campos-jordao-palacio-820x615.jpeg'
    ],
    lat: -22.7000, lng: -45.5440,
    maps: 'Palácio Boa Vista Campos do Jordão'
  },
  {
    id: 'prana',
    name: 'Prana Park',
    emoji: '🌄',
    cat: 'Aventura',
    region: 'Estrada do Pico do Itapeva',
    hours: 'Todos os dias, das 10h às 18h',
    desc: 'Parque no alto da serra, no caminho do Pico do Itapeva, com balanço gigante, bike aérea (você pedala num cabo a 60 m de altura), megatirolesa, cavalgada e redário. É famoso pelo pôr do sol com vista para a Pedra do Baú.',
    tips: ['Chegue antes do pôr do sol', 'Leve casaco: venta bastante lá em cima'],
    photos: [
      'https://www.mercadoeeventos.com.br/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-02-at-18.50.32-1.jpeg',
      'https://www.mercadoeeventos.com.br/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-02-at-18.50.34-2.jpeg',
      'https://www.mercadoeeventos.com.br/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-02-at-18.50.31-2.jpeg',
      MD + '2022/06/284590313_429080938995816_4560955027479708989_n.jpg'
    ],
    lat: -22.7600, lng: -45.5420,
    maps: 'Prana Park Campos do Jordão'
  },
  {
    id: 'fonte-amor',
    name: 'Fonte do Amor Eterno',
    emoji: '🔒',
    cat: 'Romântico',
    region: 'Capivari',
    hours: 'Livre',
    desc: 'Chafariz no centrinho do Capivari, a poucos metros da Choperia Baden Baden. A tradição é prender na grade um cadeado com as iniciais do casal, que dá para comprar e personalizar na lojinha do fundo.',
    tips: ['À noite a fonte fica iluminada e mais bonita', 'O Romantik Dalen, ali perto, tem outra passarela de cadeados'],
    photos: [
      IMG + '1702434/fonte-do-amor-eterno.jpg',
      IMG + '1702433/fonte-do-amor-eterno.jpg',
      IMG + '1702432/fonte-do-amor-eterno.jpg',
      MD + '2022/11/campos-do-jordao-o-que-fazer9.jpeg'
    ],
    lat: -22.7381, lng: -45.5908,
    maps: 'Fonte do Amor Eterno Av Dr Vitor Godinho Campos do Jordão'
  },
  {
    id: 'natal-capivari',
    name: 'Natal no Parque Capivari',
    emoji: '🎡',
    cat: 'Romântico',
    region: 'Capivari',
    hours: 'Dom a qui 9h–19h · sex e sáb 9h–20h',
    desc: 'O Natal dos Sonhos 2026 tem decoração da Turma da Mônica e de outras criações de Mauricio de Sousa, com cenários, personagens, shows, teatro e até um túnel com efeito de neve. A decoração e as apresentações são abertas ao público. À noite o parque fica todo iluminado, com lago, roda-gigante e carrossel.',
    tips: ['Vá à noite para ver as luzes', 'Shows e teatro costumam ser nos fins de semana'],
    photos: [
      IMG + '1702452/parque-capivari.jpg',
      IMG + '1702451/parque-capivari.jpg',
      IMG + '1702450/parque-capivari.jpg',
      IMG + '1702457/parque-capivari.jpg',
      MD + '2026/02/parque-capivari.jpg'
    ],
    lat: -22.7395, lng: -45.5897,
    maps: 'Parque Capivari Campos do Jordão'
  },
  {
    id: 'boulevard',
    name: 'Vila Capivari e Boulevard Geneve',
    emoji: '🛍️',
    cat: 'Romântico',
    region: 'Capivari',
    hours: 'Livre, mais bonito à noite',
    desc: 'O centrinho charmoso da cidade, com casas em estilo europeu, calçadão com flores, malharias, chocolaterias e lojinhas. O Boulevard Geneve é uma passagem coberta por guarda-chuvas transparentes e luzinhas, com cheirinho de quentão.',
    tips: ['Deixe o carro e ande a pé: o trânsito ali é difícil', 'Ótimo para um quentão no fim do dia'],
    photos: [
      IMG + '1702389/capivari.jpg',
      IMG + '1702388/capivari.jpg',
      IMG + '1702387/capivari.jpg',
      IMG + '1702391/capivari.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer152.jpeg'
    ],
    lat: -22.7386, lng: -45.5917,
    maps: 'Boulevard Geneve Campos do Jordão'
  },
  {
    id: 'baden',
    name: 'Choperia Baden Baden',
    emoji: '🍻',
    cat: 'Comer e beber',
    region: 'Capivari',
    hours: 'Almoço e jantar; na alta temporada chegue cedo',
    desc: 'O bar mais tradicional de Campos, numa casa em estilo enxaimel na entrada do Boulevard Geneve. O clima lá dentro lembra um pub europeu, com chope da casa e cardápio variado. As mesas da calçada, sob os guarda-sóis brancos e com aquecedores, são as mais disputadas.',
    tips: ['Costuma lotar: vá cedo', 'A Fonte do Amor Eterno fica a poucos metros'],
    photos: [
      IMG + '1702492/choperia-baden-baden.jpg',
      IMG + '1702491/choperia-baden-baden.jpg',
      IMG + '1702490/choperia-baden-baden.jpg',
      MD + '2021/06/que-fazer-campos-jordao.jpeg'
    ],
    lat: -22.7383, lng: -45.5911,
    maps: 'Choperia Baden Baden Campos do Jordão'
  },
  {
    id: 'fondue',
    name: 'Noite de fondue',
    emoji: '🫕',
    cat: 'Comer e beber',
    region: 'Capivari',
    hours: 'À noite, em vários restaurantes do Capivari',
    desc: 'O programa mais clássico de casal na serra: fondue de queijo e de chocolate num restaurante aconchegante, de preferência com lareira, depois de um dia de passeio no frio.',
    tips: ['Reserve mesa em sexta e sábado', 'Escolha um lugar com lareira'],
    photos: [
      MD + '2022/06/campos-do-jordao-o-que-fazer221.jpeg',
      MD + '2021/06/fondue-campos-jordao.jpeg',
      MD + '2021/06/campos-jordao-restaurantes-820x615.jpeg',
      MD + '2021/06/restaurantes-campos-jordao--820x615.jpeg'
    ],
    lat: -22.7389, lng: -45.5905,
    maps: 'fondue Capivari Campos do Jordão'
  },
  {
    id: 'romantik',
    name: 'Romantik Dalen',
    emoji: '💞',
    cat: 'Romântico',
    region: 'Capivari',
    hours: 'Livre',
    desc: 'Um lugar para jurar amor eterno do outro lado dos trilhos do trem, na Vila Capivari: passarela de cadeados com plaquinhas para escrever as iniciais e uma mensagem, fonte, capela para casamentos e um pavilhão de lojinhas no final.',
    tips: ['Os cadeados e as plaquinhas são vendidos ali', 'Combina com a Fonte do Amor Eterno'],
    photos: [
      IMG + '1702475/romantik-dalen.jpg',
      IMG + '1702474/romantik-dalen.jpg',
      IMG + '1702479/romantik-dalen.jpg',
      IMG + '1702478/romantik-dalen.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer127.jpeg'
    ],
    lat: -22.7392, lng: -45.5927,
    maps: 'Romantik Dalen Campos do Jordão'
  },
  {
    id: 'casa-noel',
    name: 'Casa do Papai Noel na Montanha',
    emoji: '🎅',
    cat: 'Temático',
    region: 'Alto do Capivari',
    hours: 'Visita rápida, uns 30 minutos',
    desc: 'Uma casa onde é Natal o ano inteiro: cada cômodo é decorado como o lar do Papai Noel e da Mamãe Noel. Em novembro e dezembro, às vezes o próprio Papai Noel aparece. No térreo tem uma loja de enfeites e presépios.',
    tips: ['Dezembro é a melhor época para ir', 'Dá para fotografar, mas não pode mexer na decoração'],
    photos: [
      IMG + '1702428/casa-do-papai-noel-na-montanha.jpg',
      IMG + '1702426/casa-do-papai-noel-na-montanha.jpg',
      IMG + '1702427/casa-do-papai-noel-na-montanha.jpg',
      IMG + '1702425/casa-do-papai-noel-na-montanha.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer258-820x615.jpeg'
    ],
    lat: -22.7440, lng: -45.5850,
    maps: 'Casa do Papai Noel na Montanha Campos do Jordão'
  },
  {
    id: 'pico',
    name: 'Pico do Itapeva e lavandário',
    emoji: '🏔️',
    cat: 'Natureza',
    region: 'Estrada do Pico do Itapeva',
    hours: 'Parque: todos os dias, das 9h às 17h',
    desc: 'Mirante a 2.030 metros de altitude, com vista para o Vale do Paraíba: em dia limpo dá para ver umas 11 cidades. O parque do pico tem um mirante de madeira, um campo de lavanda e uma lanchonete simples.',
    tips: ['A neblina é comum: vá cedo e torça pelo céu limpo', 'Combina com o Prana Park, no mesmo caminho'],
    photos: [
      IMG + '1702338/pico-do-itapeva.jpg',
      IMG + '1702339/pico-do-itapeva.jpg',
      IMG + '1702337/pico-do-itapeva.jpg',
      IMG + '1702336/pico-do-itapeva.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer166-820x615.jpeg'
    ],
    lat: -22.7710, lng: -45.5260,
    maps: 'Pico do Itapeva'
  },
  {
    id: 'ducha',
    name: 'Ducha de Prata',
    emoji: '💦',
    cat: 'Romântico',
    region: 'Perto do Capivari',
    hours: 'Livre',
    desc: 'Quedas d’água artificiais com passarelas de madeira por cima, uma passagem coberta de guarda-chuvas coloridos e molduras gigantes de coração, perfeitas para foto de casal. Em cima tem uma galeria de lojinhas e chocolates.',
    tips: ['Depois de muita chuva a água fica barrenta', 'Fica no caminho do Bosque do Silêncio'],
    photos: [
      IMG + '1702291/ducha-de-prata.jpg',
      IMG + '1687406/ducha-de-prata.jpg',
      IMG + '1702283/ducha-de-prata.jpg',
      IMG + '1702282/ducha-de-prata.jpg',
      MD + '2021/06/campos-jordao-27-820x547.jpeg'
    ],
    lat: -22.7378, lng: -45.5815,
    maps: 'Ducha de Prata Campos do Jordão'
  },
  {
    id: 'felicia',
    name: 'Museu Felícia Leirner',
    emoji: '🖼️',
    cat: 'Cultura',
    region: 'Alto da Boa Vista',
    hours: 'Terça a domingo, das 9h às 18h',
    desc: 'Museu a céu aberto com 88 esculturas da artista Felícia Leirner espalhadas por um bosque de mata atlântica. Fica ao lado do Auditório Claudio Santoro, palco do Festival de Inverno. O pôr do sol lá é lindo.',
    tips: ['Vá no fim da tarde para o pôr do sol', 'Veja se tem show no auditório'],
    photos: [
      IMG + '1702312/museu-felicia-leirner.jpg',
      IMG + '1702311/museu-felicia-leirner.jpg',
      IMG + '1702310/museu-felicia-leirner.jpg',
      IMG + '1702313/museu-felicia-leirner.jpg',
      MD + '2021/06/campos-jordao-museu--820x547.jpeg'
    ],
    lat: -22.6935, lng: -45.5380,
    maps: 'Museu Felícia Leirner Campos do Jordão'
  },
  {
    id: 'bambui',
    name: 'Parque Bambuí',
    emoji: '🚂',
    cat: 'Natureza',
    region: 'Toriba',
    hours: 'Todos os dias, das 10h às 17h (entrada até 16h)',
    desc: 'Parque do Hotel Toriba com lagos tranquilos, bosques centenários e esculturas ao ar livre. Uma Maria-Fumaça de 1920 leva os visitantes até o restaurante Casa Bambuí, e no Natal o trem ganha decoração.',
    tips: ['O passeio de trem é cobrado à parte', 'Fica perto do Tarundu e do mirante da Aventoriba'],
    photos: [
      MD + '2023/08/parque-bambui2.png',
      MD + '2023/08/parque-bambui.png',
      MD + '2024/06/o-que-fazer-campos-do-jordao-2-820x570.jpg',
      MD + '2024/06/o-que-fazer-campos-do-jordao-1-820x570.jpg'
    ],
    lat: -22.7555, lng: -45.6010,
    maps: 'Parque Bambuí Campos do Jordão'
  },
  {
    id: 'aventoriba',
    name: 'Mirante de vidro Aventoriba',
    emoji: '🪟',
    cat: 'Aventura',
    region: 'Toriba',
    hours: 'Confira com a Aventoriba',
    desc: 'Mirante todo transparente, inclusive o chão, a 1.757 metros de altitude e com vista para a Serra da Mantiqueira. Fica a poucos metros do Hotel Toriba. Para quem tem medo de altura, é um belo desafio.',
    tips: ['Rápido de visitar: combine com o Bambuí ou o Amantikir'],
    photos: [
      IMG + '1702415/mirante-de-vidro-da-aventoriba.jpg',
      IMG + '1702416/mirante-de-vidro-da-aventoriba.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer8.jpeg'
    ],
    lat: -22.7545, lng: -45.6030,
    maps: 'Mirante de vidro Aventoriba Campos do Jordão'
  }
];

// Bingo de desafios do casal (4 x 4). "place" liga o desafio a um lugar do roteiro.
window.CHALLENGES = [
  { id: 'selfie-teleferico', emoji: '🚡', text: 'Selfie no teleférico com o Capivari lá embaixo', place: 'teleferico' },
  { id: 'cadeado', emoji: '🔒', text: 'Prender o nosso cadeado com as iniciais B & V', place: 'fonte-amor' },
  { id: 'moldura-coracao', emoji: '💦', text: 'Foto juntinhos na moldura de coração da Ducha de Prata', place: 'ducha' },
  { id: 'brinde-fondue', emoji: '🫕', text: 'Brindar com um morango no fondue de chocolate', place: 'fondue' },
  { id: 'cara-de-susto', emoji: '👻', text: 'Foto com cara de susto na saída da Casa ou do Castelo do Terror', place: 'casa-terror' },
  { id: 'celebridade', emoji: '🗿', text: 'Imitar a pose de uma celebridade no Museu de Cera', place: 'museu-cera' },
  { id: 'fugindo-dino', emoji: '🦴', text: 'Foto fugindo de um dinossauro', place: 'terra-dinos' },
  { id: 'beijo-luzes', emoji: '🎡', text: 'Beijo no meio das luzes de Natal do Capivari', place: 'natal-capivari' },
  { id: 'por-do-sol', emoji: '🌄', text: 'Ver o pôr do sol abraçadinhos', place: 'prana' },
  { id: 'labirinto', emoji: '🌷', text: 'Se encontrar no meio do labirinto do Amantikir', place: 'amantikir' },
  { id: 'carro-sonhos', emoji: '🚗', text: 'Escolher o nosso carro dos sonhos no CARDE', place: 'carde' },
  { id: 'ponto-alto', emoji: '🏔️', text: 'Foto no ponto mais alto da viagem', place: 'pico' },
  { id: 'chope-baden', emoji: '🍻', text: 'Brinde de chope na Baden Baden', place: 'baden' },
  { id: 'chocolate-quente', emoji: '☕', text: 'Dividir um chocolate quente no mesmo copo' },
  { id: 'look-frio', emoji: '🧣', text: 'Foto de look de frio combinando' },
  { id: 'bilhetinho', emoji: '💌', text: 'Escrever um bilhetinho um pro outro e fotografar' }
];
