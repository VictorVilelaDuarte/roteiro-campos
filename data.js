// Roteiro Campos do Jordão — lugares escolhidos para a viagem (dez/2026)
// Preços e horários pesquisados em fontes de 2025–2026: confira no site oficial antes de ir.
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
    price: '~R$ 99 por pessoa (ida e volta)',
    priceValue: 99,
    hours: 'Todos os dias, dentro do Parque Capivari',
    desc: 'O primeiro teleférico do Brasil sai do Parque Capivari e sobe até o topo do Morro do Elefante. A subida é curtinha, de poucos minutos, em cadeirinha aberta ou cabine fechada, e lá de cima dá para ver o Capivari inteiro e as montanhas em volta.',
    tips: ['Vá no fim da tarde e desça já com as luzes de Natal acesas', 'Cadeira e cabine custam o mesmo'],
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
    price: 'Entrada R$ 66 + trenó à parte',
    priceValue: 66,
    hours: 'Todos os dias, das 9h às 17h',
    desc: 'O Parque Tarundu inaugurou em 2026 um trenó de montanha com 1 km de descida no meio da mata preservada. Você controla a velocidade no freio. O parque ainda tem tirolesas, arvorismo, patinação no gelo e redário, se quiserem ficar mais tempo.',
    tips: ['A entrada do parque é cobrada à parte das atrações', 'Existe passaporte com tudo liberado'],
    photos: [
      MD + '2026/09/treno-turundu-campos-do-jordao.jpeg',
      IMG + '1702381/tarundu.jpg',
      IMG + '1702380/tarundu.jpg',
      IMG + '1702379/tarundu.jpg',
      MD + '2022/06/campos-do-jordao-o-que-fazer130.jpeg'
    ],
    lat: -22.7275, lng: -45.5720,
    maps: 'Parque Tarundu Campos do Jordão'
  },
  {
    id: 'casa-terror',
    name: 'Casa do Terror',
    emoji: '👻',
    cat: 'Sustos',
    region: 'Capivari',
    price: 'A partir de R$ 74,99 (ou no passaporte Dreams House)',
    priceValue: 75,
    hours: 'Dom a qui 10h–18h · sex e sáb 10h–20h',
    desc: 'Fica no complexo Dreams House. É um percurso de uns 20 a 30 minutos por 12 cenários sombrios, com atores e efeitos para assustar até quem adora filme de terror. Recomendado a partir de 12 anos.',
    tips: ['O passaporte Dreams House (R$ 224,99) inclui as 4 atrações do complexo', 'O ingresso vale por 1 ano'],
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
    price: 'A partir de R$ 70',
    priceValue: 70,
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
    emoji: '🌲',
    cat: 'Natureza',
    region: 'Perto do Capivari',
    price: '~R$ 40 por pessoa',
    priceValue: 40,
    hours: 'Todos os dias, das 9h às 17h',
    desc: 'Uma mata de araucárias a menos de 2 km do Capivari, com trilhas tranquilas, minigolfe, tirolesa e um arvorismo de quase 2 km entre as copas das árvores. Lá dentro tem uma unidade da Choperia Baden Baden com pratos alemães.',
    tips: ['Melhor em dia de sol e de manhã, com menos gente', 'Arvorismo e tirolesa são pagos à parte'],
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
    emoji: '🌳',
    cat: 'Natureza',
    region: 'Horto (afastado)',
    price: '~R$ 26 por pessoa',
    priceValue: 26,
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
    price: '~R$ 80 por pessoa',
    priceValue: 80,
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
    price: 'Parque R$ 70 + mirante ~R$ 78 (até 16h)',
    priceValue: 148,
    hours: 'Mirante mais caro depois das 17h (pôr do sol)',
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
    price: 'Grátis',
    priceValue: 0,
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
    emoji: '🦖',
    cat: 'Temático',
    region: 'Serra (local a confirmar)',
    price: 'R$ 89 antecipado · R$ 119 na hora',
    priceValue: 89,
    hours: 'Compre online com data e horário',
    desc: 'Inaugurado em novembro de 2026: mais de 50 dinossauros em tamanho real espalhados por cerca de 1,5 km de trilhas na mata da Serra da Mantiqueira. Tem também tirolesa e trilha suspensa (R$ 59 cada, à parte).',
    tips: ['Compre antecipado: sai R$ 30 mais barato', 'Use tênis confortável para as trilhas'],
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
    price: 'A partir de R$ 74,99 (ou no passaporte Dreams House)',
    priceValue: 75,
    hours: 'Dom a qui 10h–18h · sex e sáb 10h–20h',
    desc: 'No Dreams House: mais de 80 celebridades em tamanho real, como Michael Jackson, Pelé e Nicole Kidman, em cenários de cinema. A visita é livre e dura cerca de 1 hora. Ótimo para fotos engraçadas a dois.',
    tips: ['Passaporte Dreams House sai pelo mesmo preço de 3 atrações e inclui a 4ª'],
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
    price: 'A partir de R$ 74,99 (ou no passaporte Dreams House)',
    priceValue: 75,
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
    emoji: '🦕',
    cat: 'Temático',
    region: 'Capivari',
    price: 'Já incluído no passaporte Dreams House',
    priceValue: 0,
    hours: 'Dom a qui 10h–18h · sex e sáb 10h–20h',
    desc: 'Bônus do passaporte: o primeiro parque de dinossauros coberto do Brasil, com mais de 40 dinossauros em tamanho real que se mexem e fazem barulho, entre trilhas, lagos, cachoeiras e uma caverna. A visita dura cerca de 1 hora.',
    tips: ['Se comprarem o passaporte, ele sai de graça'],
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
    price: 'R$ 120 (meia R$ 60)',
    priceValue: 120,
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
    price: 'Grátis',
    priceValue: 0,
    hours: 'Qua a dom, 10h–12h e 14h–17h',
    desc: 'Residência de inverno do governador de São Paulo, inspirada em castelos europeus, com mais de 100 cômodos, móveis antigos e obras de Tarsila do Amaral, Anita Malfatti e Di Cavalcanti. A visita é guiada, em grupos, e dura uns 30 minutos.',
    tips: ['Não pode entrar com celular (tem armário grátis)', 'Fecha segunda e terça e no almoço'],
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
    price: 'Entrada R$ 50 + atividades (R$ 70 a R$ 120)',
    priceValue: 50,
    hours: 'Todos os dias, das 10h às 18h',
    desc: 'Parque no alto da serra, no caminho do Pico do Itapeva, com balanço gigante, bike aérea (você pedala num cabo a 60 m de altura), megatirolesa, cavalgada e redário. É famoso pelo pôr do sol com vista para a Pedra do Baú.',
    tips: ['Chegue antes do pôr do sol', 'Estacionamento é pago à parte'],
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
    price: 'Grátis (o cadeado é vendido ali)',
    priceValue: 0,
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
  }
];
