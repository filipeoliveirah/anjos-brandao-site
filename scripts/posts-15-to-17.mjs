import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'

// ============================================================================
// POST 15: OUTORGA DE RECURSOS HÍDRICOS NO INEMA
// ============================================================================
export const POST_15 = {
  _id: 'post-15',
  title: 'Captar água ou lançar efluente na Bahia exige outorga do INEMA',
  slug: 'outorga-recursos-hidricos-inema-bahia-captacao',
  excerpt: 'Aprenda como regularizar poços tubulares e captação superficial no INEMA. Guia sobre testes de bombeamento, vazão ecológica Q90 e condicionantes no SEIA.',
  publishedAt: '2026-09-24T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-15-outorga-recursos-hidricos-inema.webp',
  mainImageAlt: 'Estação de outorga de recursos hídricos no INEMA com captação de água na Bahia',
  mainImageCaption: 'Infraestrutura técnica de captação e monitoramento de vazão em corpo hídrico outorgado na Bahia.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0, 4], // Licenciamento, ESG
  body: [
    pLink([
      { text: 'A ' },
      { text: 'outorga de recursos hidricos no inema', strong: true },
      { text: ' é o ato administrativo que autoriza o uso de águas públicas na Bahia, seja para captação superficial, extração subterrânea por poços tubulares profundos ou lançamento de efluentes tratados. Empreendimentos de construção civil pesada, mineração, agroindústria e parques industriais dependem de suprimento hídrico contínuo, e a outorga define quanto, onde e em que condições essa água pode ser retirada ou devolvida ao corpo hídrico.' },
    ]),
    pLink([
      { text: 'Operar captação ou lançamento sem a portaria de outorga publicada no Diário Oficial do Estado (DOE) é infração ambiental sujeita a multa, lacração de bombas e embargo das frentes que dependem da água. Conheça as etapas do ' },
      { text: 'licenciamento ambiental estadual no INEMA', link: '/licenciamento-ambiental' },
      { text: ' e veja como encaixar o pedido de outorga no cronograma da obra.' },
    ]),

    h2('O que é outorga de recursos hídricos e quem deve solicitar na Bahia?'),
    p('A outorga de recursos hídricos é a autorização concedida pelo INEMA para captar água superficial em rios e barragens, extrair água de aquíferos subterrâneos ou lançar efluentes tratados em corpos d’água no território baiano.'),
    pLink([
      { text: 'A gestão das águas na Bahia é regida pela Lei Estadual nº 11.612/2009 (Política Estadual de Recursos Hídricos) e pelo Decreto Estadual nº 14.024/2012, em consonância com a Lei das Águas federal (Lei nº 9.433/1997). Devem solicitar a outorga as pessoas físicas ou jurídicas cuja demanda supere os limites de uso insignificante definidos pelos Comitês de Bacia Hidrográfica (CBHs). Quando há lançamento de efluentes, o pedido se relaciona diretamente com o ' },
      { text: 'gerenciamento de resíduos e efluentes industriais (PGRS)', link: '/pgrs' },
      { text: ' do empreendimento.' },
    ]),

    callout('legal', 'Outorga preventiva e outorga de direito', 'A outorga preventiva não autoriza o uso da água: ela reserva a vazão durante o planejamento do projeto, na fase de LP. Somente a outorga de direito, concedida na LI ou na LO, autoriza a captação e o bombeamento efetivo da água.'),

    h2('Modalidades de outorga e critérios de enquadramento no SEIA'),
    p('O requerimento tramita eletronicamente no Sistema Estadual de Informações Ambientais e de Recursos Hídricos (SEIA) e se divide em modalidades, cada uma com estudos próprios:'),

    h3('1. Outorga para captação subterrânea (poços tubulares profundos)'),
    p('Aplicada a indústrias, mineradoras e canteiros que extraem água de aquíferos sedimentares ou fissurais:'),
    bullet('Teste de bombeamento contínuo: ensaio hidrodinâmico ininterrupto, com duração de 12 a 24 horas, para determinar a vazão crítica, o rebaixamento máximo e a velocidade de recuperação dos níveis estático e dinâmico. É com esses dados que se define a vazão que o poço sustenta sem esgotar o aquífero no entorno.'),
    bullet('Raio de interferência hidrogeológica: cálculo da área de rebaixamento do lençol freático, para demonstrar que a captação não compromete poços vizinhos nem o nível de nascentes próximas.'),
    bullet('Laudo de potabilidade e qualidade da água: análises físico-químicas e microbiológicas completas em laboratório credenciado, com comparação dos parâmetros à Portaria GM/MS nº 888/2021.'),

    h3('2. Outorga para captação superficial (rios, riachos e barramentos)'),
    p('Destinada a projetos que derivam água diretamente de cursos d’água naturais ou de canais de irrigação:'),
    bullet('Estudo hidrológico de disponibilidade hídrica: determinação da vazão de referência da bacia hidrográfica (Q90 para a maioria dos rios baianos ou Q7,10 em bacias federais do São Francisco). A vazão de referência é o valor estatístico sobre o qual se calcula quanto pode ser outorgado sem comprometer os usos a jusante.'),
    bullet('Balanço hídrico regional: demonstração de que a retirada pretendida cabe no saldo outorgável que ainda resta naquele trecho do rio, descontadas as outorgas já concedidas.'),
    bullet('Curva cota-volume de barramentos: em açudes e represas, cálculo da capacidade de regularização para atravessar os períodos de estiagem do semiárido.'),

    h3('3. Outorga para lançamento de efluentes tratados'),
    p('Exigida para o lançamento de efluentes sanitários ou industriais tratados em corpos receptores:'),
    bullet('Modelagem de autodepuração do rio: avaliação da capacidade de assimilação de carga orgânica (DBO), fósforo e nitrogênio pelo corpo receptor, conforme as Resoluções CONAMA nº 357/2005, que estabelece os padrões de qualidade do corpo d’água, e nº 430/2011, que trata das condições e padrões de lançamento de efluentes.'),
    bullet('Eficiência da ETE: comprovação da remoção percentual mínima de poluentes antes do ponto de lançamento. A modelagem indica quanto o rio suporta; a eficiência da ETE mostra se o efluente chega ao rio dentro desse limite.'),

    callout('warning', 'Hidrômetro e horímetro na captação', 'A portaria de outorga exige a instalação de hidrômetro lacrado e de horímetro no cabeçote do poço ou na sucção da bomba. A ausência desses dispositivos durante uma fiscalização do INEMA resulta em lavratura de auto de infração.'),

    h2('Documentos e estudos técnicos obrigatórios para protocolo no INEMA'),
    p('A consistência dos relatórios protocolados no SEIA pesa no tempo de análise, porque estudos incompletos geram pedidos de complementação pelo corpo técnico do órgão:'),
    bullet('Anotação de Responsabilidade Técnica (ART) emitida por engenheiro civil, sanitarista, ambiental ou geólogo habilitado.'),
    bullet('Perfil litológico e construtivo do poço tubular, com espessura dos filtros e cimentação sanitária de boca.'),
    bullet('Planta planialtimétrica georreferenciada em coordenadas UTM (SIRGAS 2000), demarcando os pontos de captação e a área irrigada ou fabril.'),
    bullet('Cadastro Estadual Florestal de Imóveis Rurais (CEFIR) ativo, para imóveis localizados em zona rural.'),

    h2('Gestão contínua de condicionantes da portaria de outorga'),
    pLink([
      { text: 'A portaria publicada no Diário Oficial traz condicionantes que devem ser cumpridas anualmente. O empreendedor deve manter livro de registro diário da vazão captada e enviar ao INEMA os relatórios piezométricos periódicos. Esses registros comprovam que a captação respeita a vazão outorgada e servem de base para o pedido de renovação. O ' },
      { text: 'guia de licenciamento ambiental na Bahia', link: '/blog/guia-licenciamento-ambiental-inema-bahia' },
      { text: ' mostra como integrar o controle das outorgas à gestão de conformidade ambiental da empresa.' },
    ]),

    h2('Como a Anjos Brandão atua em outorga de recursos hídricos'),
    pLink([
      { text: 'A ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' realiza testes de vazão em poços, estudos hidrogeológicos e o acompanhamento técnico dos pedidos de outorga no SEIA. Outros conteúdos sobre ' },
      { text: 'licenciamento e recursos hídricos', link: '/blog/categoria/licenciamento-ambiental' },
      { text: ' estão reunidos no blog.' },
    ]),

    h2('Perguntas frequentes sobre outorga de água no INEMA (FAQ)'),
    h3('Qual a validade de uma portaria de outorga de recursos hídricos na Bahia?'),
    p('A outorga de direito de uso de recursos hídricos é concedida pelo INEMA pelo prazo de até 5 anos para atividades temporárias (canteiros de obras) ou de 10 a 20 anos para atividades industriais e agrícolas consolidadas, e deve ser renovada com antecedência mínima de 120 dias do vencimento.'),
    h3('O que caracteriza o uso insignificante da água que dispensa outorga?'),
    p('São pequenas captações destinadas exclusivamente à subsistência de famílias rurais ou a pequenas criações, com vazões inferiores aos limites fixados pelos comitês de bacia (geralmente abaixo de 0,5 a 1 litro por segundo). Mesmo o uso insignificante exige cadastro prévio e declaração de dispensa no SEIA.'),
    h3('Quem fiscaliza o cumprimento da outorga de água no estado?'),
    p('O INEMA é a autoridade fiscalizadora em rios e aquíferos de domínio estadual. Nos rios de domínio da União, como o Rio São Francisco, a competência é da ANA (Agência Nacional de Águas e Saneamento Básico).'),
    h3('É possível transferir a titularidade de uma outorga existente?'),
    p('Sim. Em caso de venda do imóvel ou alienação do empreendimento, o novo proprietário deve solicitar a transferência de titularidade da outorga no SEIA, mantidas as condições de captação e os prazos de validade da portaria original.'),
  ],
  seo: {
    metaTitle: 'Outorga de recursos hídricos no INEMA | Anjos Brandão', // 53 chars
    metaDescription: 'Outorga de recursos hídricos no INEMA: captação superficial, poços tubulares e lançamento de efluentes na Bahia. Estudos e documentos exigidos.',
    keywords: [
      'outorga de recursos hidricos no inema',
      'captacao de agua bahia seia',
      'teste de bombeamento poco tubular',
      'outorga preventiva direito de uso',
      'legislacao recursos hidricos bahia',
      'vazao ecologica q90 inema',
    ],
  },
}

// ============================================================================
// POST 16: BIOENGENHARIA DE SOLOS E PRAD
// ============================================================================
export const POST_16 = {
  _id: 'post-16',
  title: 'Bioengenharia de solos: vegetação e biomantas estabilizam taludes no PRAD',
  slug: 'bioengenharia-solos-prad-recuperacao-taludes-cavas',
  excerpt: 'Descubra como aliar biomantas antierosivas, hidrossemeadura e espécies nativas para estabilizar taludes e cumprir condicionantes de PRAD no INEMA.',
  publishedAt: '2026-09-26T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-16-bioengenharia-solos-prad-taludes.webp',
  mainImageAlt: 'Engenheiros inspecionando bioengenharia de solos e PRAD em talude na Bahia',
  mainImageCaption: 'Equipe técnica da Anjos Brandão em campo monitorando o pegamento vegetal e a estabilidade geotécnica de talude bioengenhado.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [2, 3], // ASV, Fauna e Flora
  body: [
    pLink([
      { text: 'A aplicação da ' },
      { text: 'bioengenharia de solos e PRAD', strong: true },
      { text: ' (Plano de Recuperação de Áreas Degradadas) é uma das alternativas técnicas para conter processos erosivos, escorregamentos de terra e assoreamento de mananciais na Bahia. Em obras rodoviárias, loteamentos, ferrovias e cavas de mineração, os taludes sem cobertura ficam expostos às chuvas intensas e pedem intervenções que combinem materiais inertes e vegetação nativa.' },
    ]),
    pLink([
      { text: 'Soluções convencionais de alvenaria e concreto projetado têm custo elevado e podem sofrer descolamento precoce por pressão de poros. A bioengenharia, por sua vez, forma um manto de raízes que ganha resistência à medida que as plantas crescem. A camada superficial do solo resgatada durante a ' },
      { text: 'autorização de supressão vegetal (ASV)', link: '/autorizacao-supressao-vegetal' },
      { text: ' é um dos insumos que mais favorecem essa recuperação, como se explica adiante.' },
    ]),

    h2('O que é bioengenharia de solos e qual a sua função no PRAD?'),
    p('A bioengenharia de solos é a disciplina técnica que combina materiais biodegradáveis, como biomantas de fibra de coco e biorretentores, com plantas vivas para estabilizar encostas, conter voçorocas e cumprir condicionantes de PRAD perante o INEMA na Bahia.'),
    pLink([
      { text: 'Na Bahia, o PRAD se insere no licenciamento regido pelo Decreto Estadual nº 14.024/2012 e pelas resoluções do CEPRAM sobre recuperação de passivos de mineração e construção pesada. A integração entre a engenharia geotécnica e o ' },
      { text: 'resgate de germoplasma e flora nativa', link: '/blog/resgate-de-germoplasma-flora-nativa-prad-inema' },
      { text: ' permite revegetar a área com espécies adaptadas ao local, o que ajuda o solo a recuperar a fertilidade natural e reduz a necessidade de manutenção ao longo do tempo.' },
    ]),

    callout('legal', 'Critérios de quitação do PRAD no INEMA', 'Para que o INEMA dê baixa formal no Termo de Compromisso de Recuperação, a área degradada deve apresentar cobertura vegetal homogênea superior a 80%, estabilidade mecânica dos taludes e regeneração natural de espécies clímax, sem voçorocamento ativo.'),

    h2('Comparativo técnico e financeiro: bioengenharia e concreto projetado'),
    p('A substituição de métodos convencionais pela bioengenharia traz diferenças práticas em custo, drenagem e efeito sobre o entorno:'),
    bullet('Custo de implantação: o metro quadrado de biomanta vegetada com hidrossemeadura costuma custar menos que o de tela metálica ancorada com concreto projetado. A diferença varia conforme a inclinação do talude, o acesso à frente de obra e o volume de material, e deve ser confirmada no orçamento de cada projeto.'),
    bullet('Drenagem e porosidade natural: o concreto pode aprisionar a água no interior do talude e gerar sobrepressão hidrostática capaz de romper a estrutura. As raízes, ao contrário, favorecem a infiltração lenta e a retirada contínua de água do solo pela transpiração das plantas.'),
    bullet('Conforto térmico e microclima: a cobertura vegetal reduz em até 15 °C a temperatura da superfície da encosta e favorece o retorno de insetos polinizadores, aves e pequenos animais silvestres.'),

    h2('Principais técnicas de bioengenharia'),
    p('A escolha da intervenção depende da inclinação do talude, do tipo de solo (argiloso, arenoso ou regolito) e do regime de chuvas local:'),

    h3('1. Hidrossemeadura mecanizada'),
    p('Aplicação hidropneumática, sob pressão, de uma calda com sementes e insumos sobre o terreno:'),
    bullet('Composição da calda: água, fertilizantes de liberação lenta, condicionadores de solo, fixadores poliméricos, inoculantes de micorrizas e sementes de espécies pioneiras. O fixador mantém a mistura aderida ao talude até a germinação.'),
    bullet('Espécies empregadas: mistura calibrada de gramíneas de enraizamento profundo e fasciculado (como capim-vetiver e braquiárias) com leguminosas fixadoras de nitrogênio (crotalária e feijão-de-porco). As gramíneas cobrem o solo em pouco tempo e as leguminosas enriquecem o substrato para as espécies que se instalam depois.'),

    h3('2. Biomantas antierosivas e telas de fibra de coco'),
    p('Mantas industrializadas tramadas com fibras naturais biodegradáveis de coco e sisal:'),
    bullet('Proteção desde a instalação: protegem o solo contra o impacto direto das gotas de chuva (efeito splash) e contra a força de arraste das enxurradas superficiais.'),
    bullet('Degradação programada: as biomantas resistem de 24 a 36 meses em campo, prazo suficiente para que o sistema radicular das plantas se estabeleça e assuma a sustentação da encosta.'),

    h3('3. Biorretentores, fascinas e palissadas vivas'),
    p('Elementos estruturais lineares estaqueados em curvas de nível ao longo do talude:'),
    bullet('Feixes de galhos vivos que enraízam no solo e funcionam como pequenas barragens naturais, dissipando a energia da água que escoa pelo talude.'),
    bullet('Retenção dos sedimentos carreados pelas chuvas, formando pequenos degraus planos que facilitam a fixação de novas mudas florestais.'),

    callout('tip', 'Uso do capim-vetiver (Chrysopogon zizanioides)', 'As raízes do capim-vetiver atingem até 4 metros de profundidade em dois anos e têm resistência à tração equivalente a 1/6 da resistência do aço macio, funcionando como grampos vivos no solo.'),

    h2('Manejo e reutilização da camada superficial do solo resgatada na ASV'),
    pLink([
      { text: 'A camada superficial do solo, rica em matéria orgânica, raspada durante a implantação da obra e mapeada no ' },
      { text: 'inventário florestal prévio', link: '/inventario-florestal' },
      { text: ', é um dos principais insumos da bioengenharia. Espalhar uma camada de 5 a 10 cm desse material sob as biomantas acelera o pegamento vegetal em até 300%, porque o banco de sementes natural da flora baiana já está adaptado ao regime de chuvas da região. Além das sementes, essa camada traz matéria orgânica e microrganismos que o subsolo exposto pela terraplenagem não tem.' },
    ]),

    h2('Protocolo de monitoramento e manutenção até a quitação do PRAD'),
    p('A Anjos Brandão acompanha a área em campo com uma rotina definida até a baixa do PRAD:'),
    bullet('Inspeções após chuvas fortes, para identificar sulcos de erosão logo no início e fazer a recomposição localizada.'),
    bullet('Adubação de cobertura foliar aos 60 e 120 dias, para estimular o crescimento radicular profundo.'),
    bullet('Controle preventivo de formigas cortadeiras e de espécies invasoras que possam sufocar as plântulas nativas.'),
    bullet('Elaboração de laudos fotográficos comparativos, com Anotação de Responsabilidade Técnica (ART), para protocolo no SEIA.'),

    h2('Como a Anjos Brandão atua em bioengenharia e PRAD'),
    pLink([
      { text: 'A ' },
      { text: 'equipe de engenheiros geotécnicos e agrônomos da Anjos Brandão', link: '/#contato' },
      { text: ' elabora projetos executivos de bioengenharia de solos, hidrossemeadura e recuperação de cavas de mineração na Bahia, que podem ser integrados aos serviços de ' },
      { text: 'resgate de fauna e flora nativa', link: '/resgate-fauna-flora' },
      { text: '. Outros conteúdos estão na seção de ' },
      { text: 'consultoria florestal e conservação', link: '/blog/categoria/florestal-fauna' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre bioengenharia de solos (FAQ)'),
    h3('A bioengenharia de solos funciona em taludes rochosos ou verticais?'),
    p('Em taludes puramente rochosos ou com inclinações próximas a 90°, a bioengenharia não é aplicável isoladamente. Nesses casos, utiliza-se a bioengenharia mista ou solo grampeado verde, que combina chumbadores metálicos e telas com hidrossemeadura de alta aderência.'),
    h3('Qual a melhor época do ano para implantar a hidrossemeadura na Bahia?'),
    p('Recomenda-se iniciar a aplicação nas primeiras semanas do período chuvoso da região (outono e inverno no Litoral; primavera e verão no Oeste e no Centro da Bahia), aproveitando a umidade natural para dispensar a irrigação com caminhões-pipa.'),
    h3('Quanto tempo leva para um talude bioengenhado estar completamente estável?'),
    p('A proteção física contra erosão começa com a fixação da biomanta. A estabilidade biológica plena se consolida entre 6 e 12 meses após a germinação das sementes, quando o manto de raízes ultrapassa 1 metro de profundidade.'),
    h3('O que acontece se o empreendimento abandonar o PRAD sem concluir a recuperação?'),
    p('O abandono do PRAD é descumprimento de condicionante e da obrigação legal de recuperar a área degradada. O empreendedor fica sujeito a autuação e multas pelo INEMA e à cobrança judicial da recuperação.'),
  ],
  seo: {
    metaTitle: 'Bioengenharia de solos e PRAD na Bahia | Anjos Brandão', // 54 chars
    metaDescription: 'Conheça técnicas de bioengenharia de solos e PRAD para estabilização de taludes na Bahia. Biomantas e hidrossemeadura no INEMA. Fale conosco.', // 145 chars
    keywords: [
      'bioengenharia de solos e PRAD',
      'estabilizacao de taludes bahia',
      'hidrossemeadura mecanizada inema',
      'biomantas fibra de coco prad',
      'recuperacao de cavas mineracao',
      'capim vetiver contencao de encostas',
    ],
  },
}

// ============================================================================
// POST 17: PCA E RCA NO LICENCIAMENTO DE MINERAÇÃO E INDÚSTRIA
// ============================================================================
export const POST_17 = {
  _id: 'post-17',
  title: 'Mineração e indústria na Bahia precisam de RCA na LP e de PCA na LI',
  slug: 'pca-rca-licenciamento-mineracao-industria-inema',
  excerpt: 'Elaboração de PCA e RCA no INEMA para mineradoras e indústrias na Bahia: controle de emissões, efluentes e pilhas de estéril exigido para a LI.',
  publishedAt: '2026-09-28T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-17-pca-rca-licenciamento-mineracao-inema.webp',
  mainImageAlt: 'Complexo minerário com PCA e RCA no INEMA com bacias de decantação na Bahia',
  mainImageCaption: 'Infraestrutura de controle ambiental de mineração no interior da Bahia: bacias de decantação e controle de emissões.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0, 4], // Licenciamento, ESG
  body: [
    pLink([
      { text: 'A aprovação técnica de ' },
      { text: 'PCA e RCA no INEMA para mineração', strong: true },
      { text: ' e para complexos industriais na Bahia define se a implantação do projeto seguirá o cronograma previsto ou ficará parada em pedidos de complementação no SEIA. A mineração baiana, com destaque para ferro, ouro, níquel e rochas ornamentais, e as indústrias de transformação química exigem estudos ambientais bem fundamentados desde a concepção do projeto.' },
    ]),
    pLink([
      { text: 'Erros no dimensionamento de bacias de decantação, no controle de poeira e na caracterização de pilhas de estéril levam a indeferimentos e adiam a emissão da Licença de Instalação (LI). Conheça as fases do ' },
      { text: 'licenciamento ambiental estadual no INEMA', link: '/licenciamento-ambiental' },
      { text: ' e veja como antecipar os estudos executivos para não atrasar as obras.' },
    ]),

    h2('Qual a diferença entre o RCA e o PCA no INEMA?'),
    p('O Relatório de Controle Ambiental (RCA) é o estudo de diagnóstico exigido na fase de Licença Prévia (LP) para atestar a viabilidade locacional, enquanto o Plano de Controle Ambiental (PCA) é o projeto de engenharia executiva exigido na Licença de Instalação (LI) para detalhar as medidas mitigadoras. Em termos práticos, o RCA identifica os impactos e o PCA mostra, com projeto e cálculo, como cada um deles será controlado.'),
    pLink([
      { text: 'Essa sistemática é orientada pela Resolução CONAMA nº 237/1997, pela Lei Estadual da Bahia nº 10.431/2006 e pelo Decreto Estadual nº 14.024/2012. Os dois documentos devem estar articulados ao ' },
      { text: 'Plano de Gerenciamento de Resíduos Sólidos (PGRS)', link: '/pgrs' },
      { text: ' e ao plano de lavra aprovado pela Agência Nacional de Mineração (ANM), para que as estruturas previstas no licenciamento ambiental coincidam com as da lavra.' },
    ]),

    callout('legal', 'Exigência específica para mineração e indústria classe 4 a 6', 'Para atividades de médio e grande porte poluidor na Bahia, o INEMA exige que o PCA apresente projetos executivos com memorial de cálculo detalhado, plantas assinadas por responsáveis técnicos habilitados e Anotação de Responsabilidade Técnica (ART) do CREA.'),

    h2('Estrutura e conteúdo obrigatório do RCA (fase de LP)'),
    p('O RCA consolida o inventário ambiental prévio da área diretamente afetada pelo empreendimento:'),
    bullet('Caracterização geológica e hidrogeológica: estratigrafia da jazida mineral, permeabilidade do solo, profundidade do lençol freático e inventário de nascentes em um raio mínimo de 5 km.'),
    bullet('Diagnóstico de flora e fauna regional: mapeamento de fragmentos de Mata Atlântica ou Caatinga e da presença de cavernas e cavidades naturais subterrâneas, protegidas pelo Decreto Federal nº 10.935/2022.'),
    bullet('Matriz de impactos ambientais: avaliação qualitativa e quantitativa dos impactos sobre a qualidade do ar, os regimes hídricos e a dinâmica socioeconômica dos municípios vizinhos. A matriz cruza cada atividade do empreendimento com os componentes ambientais afetados e orienta quais programas o PCA precisará detalhar na fase seguinte.'),

    h2('Projetos executivos que devem constar no PCA (fase de LI)'),
    p('O PCA reúne projetos executivos prontos para construção, cada um com memorial de cálculo, plantas e responsável técnico:'),

    h3('1. Sistema de drenagem pluvial e bacias de decantação de sedimentos'),
    p('Controle do arraste de sólidos suspensos totais (SST) para os rios da região:'),
    bullet('Canaletas de crista e de pé de talude, que separam as águas limpas externas à cava das águas que passam pelas áreas de lavra e precisam de tratamento.'),
    bullet('Dimensionamento hidrológico de bacias de decantação pelo método de Stokes, com tempo de detenção hidráulica adequado para reter partículas finas antes do vertimento. O método relaciona o tamanho da partícula à velocidade com que ela sedimenta, o que permite definir a área e o volume necessários da bacia.'),

    h3('2. Plano de mitigação de emissões atmosféricas e poeira fugitiva'),
    p('Controle de material particulado (PTS e PM10) gerado pelo tráfego de caminhões fora de estrada e pela britagem:'),
    bullet('Aspersão automatizada das vias de transporte de minério com água ou aditivos supressores de poeira.'),
    bullet('Enclausuramento de correias transportadoras, silos e britadores, com instalação de filtros de manga e lavadores de gases.'),

    h3('3. Plano de monitoramento sismográfico e desmontes com explosivos'),
    p('Segurança estrutural em lavras que realizam detonações com explosivos civis:'),
    bullet('Monitoramento com sismógrafos triaxiais de engenharia, medindo a Velocidade de Partícula de Pico (VPP) e a sobrepressão acústica (ruído), em atendimento à norma ABNT NBR 9653.'),
    bullet('Zoneamento de segurança perimetral para proteger residências e comunidades vizinhas.'),

    h3('4. Projeto de estabilidade de pilhas de estéril e bota-foras'),
    p('Estabilidade geotécnica permanente dos depósitos de materiais não aproveitáveis:'),
    bullet('Dimensionamento de bermas e banquetas intermediárias com inclinações estáveis.'),
    bullet('Sistemas de drenagem interna de fundo, com drenos de brita e geomantas, para impedir a liquefação por excesso de água.'),

    callout('warning', 'Estudos copiados de outras jazidas', 'O corpo técnico do INEMA identifica com facilidade parâmetros hidrológicos e litológicos genéricos, incompatíveis com a bacia hidrográfica do projeto. Estudos nessas condições retornam com exigências técnicas que podem atrasar o processo em mais de 12 meses no SEIA.'),

    h2('Articulação com a renovação da Licença de Operação (LO)'),
    pLink([
      { text: 'A eficácia dos programas executados durante a vigência do PCA será avaliada na concessão e na posterior ' },
      { text: 'renovação da Licença de Operação (LO) no INEMA', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: '. Além disso, plantas minerárias e químicas devem manter o autocontrole ambiental exigido pelo art. 54 da Lei Estadual nº 10.431/2006, com sistemas que controlam e monitoram o desempenho das bacias e dos filtros instalados.' },
    ]),

    h2('Como a Anjos Brandão atua na elaboração de RCA e PCA'),
    pLink([
      { text: 'A equipe da ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' reúne engenheiros de minas, civis e ambientais e geólogos com experiência nos procedimentos do INEMA, elabora os estudos, acompanha as vistorias e integra o PCA às práticas de ' },
      { text: 'governança ESG corporativa', link: '/blog/governanca-esg-mitigacao-riscos-ambientais' },
      { text: '. Outros conteúdos estão na área de ' },
      { text: 'consultoria ambiental para mineração e indústria', link: '/blog/categoria/licenciamento-ambiental' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre RCA e PCA no INEMA (FAQ)'),
    h3('Qualquer atividade de mineração exige EIA/RIMA ou o RCA é suficiente?'),
    p('Nem toda mineração exige EIA/RIMA. Jazidas de pequeno e médio porte, lavras a céu aberto de agregados para construção civil (areia, cascalho e brita) e de rochas ornamentais costumam ser licenciadas mediante RCA e PCA, com prazos e custos menores que os do rito do EIA/RIMA.'),
    h3('Quanto tempo leva para o INEMA analisar e aprovar um PCA de mineração?'),
    p('Quando o projeto executivo atende integralmente ao Termo de Referência padrão do INEMA, com plantas detalhadas e ARTs, a análise técnica dura em média de 4 a 8 meses.'),
    h3('O que acontece se a empresa alterar o layout da mina durante as obras?'),
    p('Qualquer alteração substancial na geometria da cava, na localização das bacias de decantação ou das pilhas de estéril deve ser formalmente comunicada ao INEMA por meio de um aditivo ao PCA, sob pena de autuação por alteração de projeto sem autorização prévia.'),
    h3('Quem pode assinar a responsabilidade técnica do PCA?'),
    p('Engenheiros de minas, civis, ambientais ou sanitaristas e geólogos registrados no CREA, sendo obrigatória a anotação de responsabilidade técnica específica para cada programa do plano.'),
  ],
  seo: {
    metaTitle: 'PCA e RCA no INEMA para mineração na BA | Anjos Brandão', // 55 chars
    metaDescription: 'Elaboração de PCA e RCA no INEMA para mineradoras e indústrias na Bahia: controle de emissões, efluentes e projetos executivos exigidos na LI.',
    keywords: [
      'PCA e RCA no INEMA para mineração',
      'licenciamento mineracao bahia seia',
      'plano de controle ambiental pca inema',
      'relatorio de controle ambiental rca bahia',
      'bacias de decantacao mineracao',
      'licenca de instalacao mineracao inema',
    ],
  },
}
