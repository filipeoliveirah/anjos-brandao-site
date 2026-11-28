import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'

// ============================================================================
// POST 18: LOGÍSTICA REVERSA E DMR NO SINIR
// ============================================================================
export const POST_18 = {
  _id: 'post-18',
  title: 'Geradores de resíduos devem declarar a DMR no SINIR a cada trimestre',
  slug: 'logistica-reversa-dmr-sinir-residuos-bahia',
  excerpt: 'Gestão de logística reversa e declaração de DMR no SINIR na Bahia. Rastreabilidade com MTR online e conformidade com o INEMA. Solicite suporte técnico.',
  publishedAt: '2026-09-30T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-18-logistica-reversa-dmr-sinir-residuos.webp',
  mainImageAlt: 'Inspeção de logística reversa e DMR no SINIR em centro de resíduos na Bahia',
  mainImageCaption: 'Supervisores ambientais da Anjos Brandão conferindo conformidade de MTRs e baias de triagem para elaboração de DMR.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [1, 4], // PGRS, ESG
  body: [
    pLink([
      { text: 'A implementação de ' },
      { text: 'logística reversa e DMR no SINIR', strong: true },
      { text: ' (Declaração de Movimentação de Resíduos) é obrigação legal para indústrias, construtoras, importadores e distribuidores em todo o território da Bahia. Empresas que não comprovam documentalmente a destinação final de seus resíduos e embalagens ficam sujeitas a autuação e multa pelos órgãos ambientais.' },
    ]),
    pLink([
      { text: 'Com a Portaria MMA nº 280/2020, o Manifesto de Transporte de Resíduos (MTR) emitido no SINIR passou a ser obrigatório em todo o país, e o caminho dos resíduos perigosos e recicláveis, do gerador ao destinador, passou a ser registrado eletronicamente. O manifesto manual fica reservado a situações de indisponibilidade do sistema, como documento provisório. Conheça o nosso ' },
      { text: 'serviço especializado de elaboração e gestão de PGRS', link: '/pgrs' },
      { text: ', que organiza essas obrigações dentro do plano de resíduos da empresa.' },
    ]),

    h2('O que é a DMR no SINIR e como funciona a logística reversa?'),
    p('A Declaração de Movimentação de Resíduos (DMR) é o documento eletrônico trimestral emitido no Sistema Nacional de Informações sobre a Gestão dos Resíduos Sólidos (SINIR) que consolida a quantidade e a destinação dos resíduos gerados, transportados e recebidos na Bahia.'),
    pLink([
      { text: 'A obrigatoriedade decorre da Política Nacional de Resíduos Sólidos (Lei Federal nº 12.305/2010), do Decreto Federal nº 10.936/2022 e da Portaria MMA nº 280/2020, recepcionada no âmbito estadual pelo INEMA. Na prática, a DMR reúne os dados dos ' },
      { text: 'manifestos de transporte de resíduos (MTR Online)', link: '/blog/mtr-online-gestao-residuos-perigosos-classe-1' },
      { text: ' emitidos no trimestre e os confronta com os Certificados de Destinação Final (CDF) emitidos pelas empresas receptoras. Se um MTR não tiver o CDF correspondente, a carga aparece como pendente na declaração.' },
    ]),

    callout('legal', 'Prazos da DMR no SINIR', 'A DMR de cada trimestre é enviada no mês seguinte ao fim do período: de 1º a 30 de abril (1º trimestre), de 1º a 31 de julho (2º trimestre), de 1º a 31 de outubro (3º trimestre) e de 1º a 31 de janeiro (4º trimestre). O envio fora do prazo caracteriza descumprimento de obrigação ambiental e sujeita a empresa a autuação.'),

    h2('Cadeias prioritárias e obrigatórias de logística reversa na Bahia'),
    p('A legislação brasileira estabelece sistemas obrigatórios de logística reversa, independentes do serviço público de limpeza urbana:'),

    h3('1. Óleos lubrificantes usados ou contaminados (OLUC) e embalagens plásticas'),
    p('Resíduos perigosos, com alto potencial de contaminação dos recursos hídricos:'),
    bullet('Obrigação de destinação: todo gerador (oficinas mecânicas, transportadoras, canteiros de obras com frotas pesadas) deve destinar todo o óleo lubrificante usado à coleta autorizada, entregando-o a coletor autorizado pela ANP, que o encaminha ao rerrefino, conforme a Resolução CONAMA nº 362/2005.'),
    bullet('Embalagens plásticas contaminadas: devem ser separadas do lixo comum e enviadas a recicladoras licenciadas, com emissão de MTR específico.'),

    h3('2. Baterias chumbo-ácido e pilhas industriais'),
    p('Resíduos com metais pesados, regidos pela Resolução CONAMA nº 401/2008:'),
    bullet('Recebimento no ponto de venda: a resolução obriga os estabelecimentos que comercializam baterias chumbo-ácido a recebê-las dos usuários e a repassá-las aos fabricantes ou importadores, para reciclagem e recuperação do chumbo. Frotistas e mineradoras que substituem baterias devolvem as inservíveis por esse canal.'),

    h3('3. Pneus inservíveis de frotas e equipamentos pesados'),
    p('Regulamentados pela Resolução CONAMA nº 416/2009:'),
    bullet('Destinação ambientalmente adequada: trituração para asfalto-borracha, coprocessamento em fornos de clínquer ou granulação para solados e pisos absorventes.'),

    h3('4. Embalagens de tintas, solventes, desmoldantes e defensivos agrícolas'),
    p('Resíduos de canteiros da construção civil e do agronegócio baiano:'),
    bullet('Tríplice lavagem obrigatória das embalagens de defensivos e devolução a postos de recebimento credenciados do sistema inPEV (Instituto Nacional de Processamento de Embalagens Vazias).'),

    callout('warning', 'Responsabilidade objetiva e solidária do gerador', 'A terceirização do transporte não transfere a responsabilidade ambiental. Se um transportador clandestino despejar resíduos perigosos em rios ou terrenos baldios, a empresa geradora responde solidariamente pela reparação dos danos e pode ser responsabilizada também nas esferas administrativa e criminal.'),

    h2('Como evitar discrepâncias de balanço de massa na DMR'),
    p('As inconsistências de dados na plataforma estão entre os motivos mais comuns de questionamento pela fiscalização do INEMA:'),
    bullet('Cruzamento de peso líquido: a quantidade declarada pelo gerador no MTR de expedição deve coincidir com o peso aferido na balança do destinador final e informado no CDF.'),
    bullet('Códigos IBAMA e NBR 10.004 compatíveis: a classificação dos resíduos (Classe I, perigosos, ou Classe II, não perigosos) deve ser a mesma no MTR, no CDF e na DMR.'),
    bullet('Baixa tempestiva de manifestos: o receptor tem prazo de até 30 dias após o recebimento para emitir o CDF no sistema eletrônico.'),

    p('Recomenda-se uma conciliação mensal interna, comparando as notas fiscais de expedição com os relatórios emitidos pelo SINIR, para que nenhuma carga movimentada fique pendente de validação no fechamento trimestral da DMR. Corrigir a divergência no mês em que ela ocorre é mais simples do que reconstituir o histórico de seis meses às vésperas do prazo.'),

    h2('Integração com a economia circular e a redução de custos'),
    pLink([
      { text: 'Os dados consolidados da DMR mostram onde a operação gera mais resíduo e servem de base para programas de ' },
      { text: 'economia circular e simbiose industrial', link: '/blog/economia-circular-pgrs-industria-pesada-quimica' },
      { text: '. Reduzir a geração na fonte e aproveitar subprodutos diminui o volume transportado e, com ele, o custo de frete e destinação, além de demonstrar desempenho ambiental nos processos de ' },
      { text: 'licenciamento ambiental na Bahia', link: '/licenciamento-ambiental' },
      { text: '.' },
    ]),

    h2('Como a Anjos Brandão atua na gestão de resíduos'),
    pLink([
      { text: 'A equipe de engenheiros sanitaristas e ambientais da ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' faz a regularização cadastral de empresas no SINIR, acompanha a emissão de MTRs, elabora a DMR trimestral e avalia destinadores finais na Bahia. Outros conteúdos estão na seção sobre ' },
      { text: 'gestão de resíduos sólidos e conformidade', link: '/blog/categoria/residuos-solidos' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre logística reversa e DMR no SINIR (FAQ)'),
    h3('Toda empresa geradora de resíduos é obrigada a emitir a DMR no SINIR?'),
    p('Todas as empresas sujeitas à elaboração de PGRS (indústrias, construtoras, mineradoras, portos, hospitais e grandes geradores comerciais) são obrigadas a emitir a DMR trimestral no SINIR.'),
    h3('O que acontece se a empresa perder o prazo de envio da DMR no sistema?'),
    p('A empresa fica em situação irregular e sujeita a auto de infração ambiental, com multas de R$ 5.000,00 a R$ 50.000,00 por descumprimento de obrigação acessória.'),
    h3('Qual a diferença entre MTR e DMR?'),
    p('O MTR (Manifesto de Transporte de Resíduos) é o documento individual que acompanha cada carga de resíduo desde a expedição no gerador até o portão do destinador. A DMR (Declaração de Movimentação de Resíduos) é o relatório trimestral consolidado que resume todas as movimentações registradas em MTR no período.'),
    h3('Empresas na Bahia utilizam o SINIR federal ou há um sistema estadual próprio?'),
    p('O estado da Bahia utiliza o SINIR federal em cooperação com o INEMA. Toda a movimentação de MTR e DMR deve ser realizada na plataforma unificada do SINIR/MMA.'),
  ],
  seo: {
    metaTitle: 'Logística reversa e DMR no SINIR na BA | Anjos Brandão', // 54 chars
    metaDescription: 'Gestão de logística reversa e DMR no SINIR na Bahia. Rastreabilidade com MTR online e conformidade com o INEMA. Solicite consultoria especializada.', // 148 chars
    keywords: [
      'logística reversa e DMR no SINIR',
      'declaracao movimentacao residuos sinir bahia',
      'MTR online certificado cdf inema',
      'gestao de oleo lubrificante oluc',
      'pnrs logistica reversa embalagens',
      'fiscalizacao residuos solidos inema',
    ],
  },
}

// ============================================================================
// POST 19: FAUNA EM LINHAS DE TRANSMISSÃO
// ============================================================================
export const POST_19 = {
  _id: 'post-19',
  title: 'Linhas de transmissão exigem afugentamento e monitoramento de fauna no licenciamento',
  slug: 'monitoramento-afugentamento-fauna-linhas-transmissao-inema',
  excerpt: 'Monitoramento de fauna em linhas de transmissão na Bahia: protocolos de afugentamento, avifauna e cumprimento de condicionantes do INEMA.',
  publishedAt: '2026-10-02T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-19-monitoramento-fauna-linhas-transmissao.webp',
  mainImageAlt: 'Faixa de servidão e proteção de fauna em linhas de transmissão na Bahia',
  mainImageCaption: 'Faixa de servidão de linha de transmissão na Bahia equipada com sinalizadores anti-colisão de avifauna.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [3, 0], // Fauna e Flora, Licenciamento
  body: [
    pLink([
      { text: 'A proteção e o monitoramento da ' },
      { text: 'fauna em linhas de transmissão na Bahia', strong: true },
      { text: ' estão entre as exigências técnicas mais detalhadas do INEMA e do IBAMA no licenciamento de infraestrutura do setor elétrico. Com a expansão das linhas de alta tensão (230 kV e 500 kV) que escoam a energia de parques eólicos e solares do semiárido baiano até a rede básica nacional, a abertura de centenas de quilômetros de faixas de servidão gera impactos relevantes sobre a fauna.' },
    ]),
    pLink([
      { text: 'A intervenção linear sobre áreas de Caatinga e Cerrado exige afugentamento prévio durante a supressão e prevenção contínua de colisões de aves com os cabos. Conheça nosso ' },
      { text: 'serviço especializado de resgate de fauna e flora', link: '/resgate-fauna-flora' },
      { text: ', que planeja essas atividades de acordo com as condicionantes da licença e o cronograma da obra.' },
    ]),

    h2('O que é o programa de fauna em linhas de transmissão?'),
    p('O Programa de Monitoramento e Manejo de Fauna em Linhas de Transmissão é o conjunto de protocolos científicos executados por equipes de biólogos para afugentar, resgatar e monitorar animais silvestres durante a implantação e a operação de linhas de transmissão na Bahia.'),
    pLink([
      { text: 'As diretrizes normativas se fundamentam na Lei Federal nº 5.197/1967 (Proteção à Fauna), na Lei Estadual da Bahia nº 10.431/2006 e nas condicionantes específicas da Licença de Instalação (LI) e da Licença de Operação (LO) expedidas pelo INEMA. Todo o cronograma deve estar articulado à ' },
      { text: 'autorização de supressão vegetal (ASV)', link: '/autorizacao-supressao-vegetal' },
      { text: ' concedida para a faixa de servidão.' },
    ]),

    callout('legal', 'Condicionante de LO para concessionárias de energia', 'A renovação da Licença de Operação de linhas de transmissão fica condicionada à apresentação de relatórios sazonais de colisão de avifauna, que demonstrem que os desviadores de voo instalados reduziram as taxas de impacto nos vãos críticos.'),

    h2('Protocolos de campo na fase de implantação e abertura de faixa'),
    p('A fase de obras civis e montagem de torres exige equipe de biologia à frente das máquinas:'),

    h3('1. Afugentamento prévio e direcionado'),
    p('Procedimento que precede o avanço das motosserras e escavadeiras:'),
    bullet('Varredura em linha: biólogos e auxiliares percorrem a poligonal da faixa emitindo estímulos visuais e sonoros controlados, para que aves e mamíferos se desloquem por conta própria para fragmentos de vegetação contíguos.'),
    bullet('Direcionamento de fuga: o corte da vegetação segue um único sentido e mantém corredores de conexão abertos, para que os animais não fiquem encurralados em pequenas "ilhas" de mata.'),

    h3('2. Resgate ativo de herpetofauna e pequenos mamíferos'),
    p('Animais de baixa mobilidade não conseguem fugir a tempo e precisam ser resgatados:'),
    bullet('Busca ativa sob troncos caídos, em tocas no solo, fendas de rochas e vegetação de sub-bosque.'),
    bullet('Captura com equipamentos adequados (ganchos herpetológicos, pinças e puçás) e uso de equipamentos de proteção individual.'),
    bullet('Triagem veterinária em campo, hidratação e soltura em áreas de mata preservada, previamente georreferenciadas e autorizadas na licença ambiental.'),

    h3('3. Proteção e manejo de ninhos e espécies ameaçadas'),
    p('Atenção especial às espécies ameaçadas do semiárido baiano, como a arara-azul-de-lear e a águia-cinzenta:'),
    bullet('Inspeção com binóculos na copa das árvores de grande porte antes da derrubada.'),
    bullet('Se houver ninho com ovos ou filhotes em desenvolvimento, demarca-se um raio de proteção provisório e a frente de supressão é paralisada naquele ponto até que os filhotes deixem o ninho.'),

    callout('warning', 'Destruição de ninhos de espécies ameaçadas', 'Derrubar árvores que abriguem ninhos ativos de espécies ameaçadas de extinção é crime ambiental e pode levar ao embargo da obra pelo INEMA e à comunicação do fato ao Ministério Público Federal.'),

    h2('Fase de operação: mitigação de riscos de colisão e eletrocussão'),
    p('Após a energização da linha, o risco principal passa a estar no espaço aéreo, com a colisão de aves contra os cabos:'),

    h3('1. Instalação de desviadores de voo e sinalizadores anticolisão'),
    p('Dispositivos visuais instalados nos cabos para-raios (OPGW), que ficam na parte mais alta das torres:'),
    bullet('Sinalizadores espirais de PVC colorido, defletores dinâmicos refletivos que giram com o vento e fitas fluorescentes visíveis à noite.'),
    bullet('Espaçamento técnico a cada 10 ou 15 metros nos vãos que cruzam rios, lagoas, serras e rotas migratórias comprovadas.'),

    h3('2. Metodologia de busca sistemática de carcaças'),
    p('Campanhas periódicas sob os cabos para avaliar a eficácia dos desviadores:'),
    bullet('Transectos padronizados a pé sob a faixa de servidão, inspecionando o solo sob os vãos entre torres.'),
    bullet('Taxa de remoção por carniceiros: experimentos com carcaças de controle estimam quantos animais mortos são consumidos por urubus e raposas antes da passagem da equipe.'),
    bullet('Eficiência do observador: testes medem a proporção de carcaças que a equipe consegue encontrar. Com esse fator e a taxa de remoção, corrige-se estatisticamente a contagem de campo para estimar o número real de colisões.'),

    h2('Conexão com projetos de passagens de fauna e conectividade'),
    pLink([
      { text: 'A faixa de servidão desmatada pode funcionar como barreira artificial para espécies terrestres de sub-bosque. A equipe da Anjos Brandão projeta soluções integradas de ' },
      { text: 'passagens de fauna em obras de infraestrutura', link: '/blog/passagem-de-fauna-monitoramento-obras-infraestrutura' },
      { text: ' e corredores de vegetação rasteira nativa, para reduzir esse efeito de barreira na paisagem.' },
    ]),

    h2('Como a Anjos Brandão atua no manejo de fauna em linhas de transmissão'),
    pLink([
      { text: 'A ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' conta com biólogos de campo e veterinários com experiência em linhas de transmissão, veículos 4x4 equipados e drones de monitoramento termográfico. Outros conteúdos estão no setor de ' },
      { text: 'consultoria para fauna e flora na Bahia', link: '/blog/categoria/florestal-fauna' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre fauna em linhas de transmissão (FAQ)'),
    h3('Por que as aves colidem com cabos de linhas de transmissão?'),
    p('A maioria das aves de médio e grande porte voa com a cabeça ligeiramente voltada para baixo para rastrear alimento no solo. Os cabos condutores inferiores são mais grossos e visíveis, mas o cabo para-raios (OPGW) no topo da torre é fino e fica praticamente invisível no voo crepuscular ou sob neblina, o que provoca as colisões.'),
    h3('Quais trechos de uma linha de transmissão são obrigatoriamente sinalizados?'),
    p('O INEMA exige sinalização anticolisão nos trechos que cruzam corpos d’água (rios e lagoas), topos de serras, vales de voo concentrado, proximidades de Unidades de Conservação e rotas de aves migratórias identificadas nos estudos de EIA/RIMA.'),
    h3('O que é feito com os animais feridos resgatados durante a obra?'),
    p('Os animais feridos recebem atendimento clínico em ambulatório veterinário de campo, no canteiro. Casos graves são estabilizados e encaminhados a Centros de Triagem de Animais Silvestres (CETAS) credenciados pelo INEMA ou pelo IBAMA na Bahia.'),
    h3('Qual a frequência de envio dos relatórios de fauna ao órgão ambiental?'),
    p('Durante a implantação, os relatórios de afugentamento e resgate costumam ser trimestrais ou semestrais. Na fase de operação, os relatórios de monitoramento de colisão de avifauna são apresentados anualmente ao INEMA.'),
  ],
  seo: {
    metaTitle: 'Fauna em linhas de transmissão na Bahia | Anjos Brandão', // 55 chars
    metaDescription: 'Monitore a fauna em linhas de transmissão na Bahia. Protocolos de afugentamento, avifauna e cumprimento de condicionantes do INEMA. Saiba mais.', // 144 chars
    keywords: [
      'fauna em linhas de transmissão na Bahia',
      'monitoramento de avifauna linha transmissao',
      'desviadores de voo cabos opgw inema',
      'afugentamento e resgate fauna servidao',
      'licenciamento ambiental energia alta tensao',
      'cetas resgate fauna silvestre bahia',
    ],
  },
}

// ============================================================================
// POST 20: AUDITORIA AMBIENTAL COMPULSÓRIA CEPRAM
// ============================================================================
export const POST_20 = {
  _id: 'post-20',
  title: 'A auditoria ambiental compulsória exige equipe externa e independente',
  slug: 'auditoria-ambiental-compulsoria-cepram-inema-plano-acao',
  excerpt: 'Auditoria ambiental compulsória do CEPRAM na Bahia: quem é obrigado, escopo de conformidade da LO e Plano de Ação Corretiva (PAC). Solicite proposta.',
  publishedAt: '2026-10-04T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-20-auditoria-ambiental-cepram-inema.webp',
  mainImageAlt: 'Auditores conduzindo auditoria ambiental CEPRAM em planta industrial na Bahia',
  mainImageCaption: 'Auditores ambientais da Anjos Brandão checando parâmetros de efluentes e plano de ação em vistoria técnica.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [4, 0], // ESG, Licenciamento
  body: [
    pLink([
      { text: 'A realização periódica da ' },
      { text: 'auditoria ambiental CEPRAM na Bahia', strong: true },
      { text: ' é dever legal de indústrias petroquímicas, metalúrgicas, mineradoras, terminais portuários e concessionárias de saneamento enquadradas nas classes de médio e alto potencial de degradação. A auditoria avalia o desempenho real das plantas em operação e identifica não conformidades antes que resultem em acidentes ou em sanções do INEMA.' },
    ]),
    pLink([
      { text: 'O protocolo do Relatório de Auditoria e do Plano de Ação Corretiva (PAC) é necessário para a manutenção e a posterior renovação da Licença de Operação (LO). Veja as exigências da ' },
      { text: 'renovação de Licença de Operação no INEMA', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: ' e como a auditoria se encaixa nesse processo.' },
    ]),

    h2('O que é a auditoria ambiental compulsória do CEPRAM?'),
    p('A auditoria ambiental compulsória do CEPRAM é uma inspeção técnica sistemática, documentada e independente, realizada por consultoria externa cadastrada, que avalia a conformidade de instalações industriais e de infraestrutura com as condicionantes de suas licenças e com a legislação ambiental na Bahia.'),
    pLink([
      { text: 'A disciplina jurídica está na Lei Estadual nº 10.431/2006 (artigos 94 a 104), regulamentada pelo Decreto Estadual nº 14.024/2012, com detalhes procedimentais na Resolução CEPRAM nº 3.925/2009. Ela complementa as rotinas internas de ' },
      { text: 'governança ESG e conformidade ambiental', link: '/blog/governanca-esg-mitigacao-riscos-ambientais' },
      { text: ' e oferece à diretoria e ao mercado uma avaliação externa do desempenho ambiental da empresa.' },
    ]),

    callout('legal', 'Resolução CEPRAM nº 3.925/2009: independência obrigatória', 'A auditoria ambiental compulsória só tem validade perante o INEMA se realizada por equipe multidisciplinar externa e independente. É vedada a execução por colaboradores próprios ou por terceirizados com vínculo de subordinação direta à empresa auditada.'),

    h2('Quem está legalmente obrigado a realizar a auditoria?'),
    p('A obrigação de submeter-se à auditoria ambiental compulsória no território baiano atinge atividades de Classe 4, 5 e 6:'),
    bullet('Indústrias químicas, petroquímicas e de refino de petróleo e gás no Polo de Camaçari e na Baía de Todos os Santos.'),
    bullet('Complexos minerários com lavra e beneficiamento mineral, barragens de contenção de rejeitos e usinas de concentração.'),
    bullet('Terminais marítimos, portos organizados e instalações de armazenamento de combustíveis e granéis líquidos perigosos.'),
    bullet('Usinas siderúrgicas, metalúrgicas de não ferrosos e fundições.'),
    bullet('Sistemas públicos e privados de esgotamento sanitário com ETEs e aterros de resíduos industriais perigosos (Classe I).'),

    h2('Periodicidade obrigatória fixada na Licença de Operação'),
    p('A periodicidade da auditoria é fixada expressamente nas condicionantes da LO ou por notificação do INEMA:'),
    bullet('Periodicidade bienal (a cada 2 anos): para atividades de Classe 6 ou com histórico de notificações e incidentes graves de contaminação.'),
    bullet('Periodicidade trienal (a cada 3 anos): para as demais atividades enquadradas nas Classes 4 e 5 em situação regular de conformidade.'),

    h2('Escopo técnico da auditoria em campo e documental'),
    p('A auditoria independente conduzida pela Anjos Brandão abrange todas as matrizes ambientais da instalação:'),

    h3('1. Verificação de condicionantes da LO e outorgas'),
    p('Verificação, item a item, do cumprimento dos prazos e termos de todas as licenças estaduais ativas no SEIA:'),
    bullet('Comprovação do envio, dentro do prazo, dos relatórios de automonitoramento de efluentes líquidos à gerência técnica do INEMA.'),
    bullet('Validação da outorga de captação de água e dos laudos piezométricos dos poços de monitoramento do lençol freático.'),

    h3('2. Inspeção física das unidades de controle de poluição'),
    p('Vistoria in loco das estruturas de engenharia da planta:'),
    bullet('Estações de tratamento de efluentes (ETE): eficiência de aeração, lodo ativado, neutralização de pH e laudos de DBO e metais.'),
    bullet('Sistemas de controle de emissões atmosféricas: integridade de lavadores de gases, filtros de manga, ciclones e precipitadores eletrostáticos.'),
    bullet('Armazenamento de substâncias perigosas: diques de contenção de tanques (ABNT NBR 17505), válvulas de alívio e sistemas corta-chamas.'),

    h3('3. Gestão e rastreabilidade de resíduos perigosos'),
    pLink([
      { text: 'Auditoria das centrais de resíduos, com conferência dos registros de ' },
      { text: 'MTR online e declarações trimestrais de DMR no SINIR', link: '/blog/logistica-reversa-dmr-sinir-residuos-bahia' },
      { text: ', além da comprovação dos Certificados de Destinação Final (CDF) de coprocessamento e incineração. A equipe confere se as quantidades geradas, transportadas e destinadas fecham entre si.' },
    ]),

    callout('warning', 'Planos de emergência desatualizados', 'Durante a auditoria, a equipe inspeciona o Plano de Ação de Emergência (PAE). A ausência de simulados práticos de vazamento registrados em ata constitui não conformidade crítica e pode levar à paralisação de setores da fábrica.'),

    h2('Estruturação do plano de ação corretiva (PAC) e protocolo no INEMA'),
    p('O resultado da auditoria é consolidado em dois documentos:'),
    bullet('Relatório de auditoria ambiental: diagnóstico que classifica as não conformidades apuradas em três níveis de gravidade: leves (documentais), moderadas (manutenção sem risco iminente) e críticas (risco iminente de dano ambiental).'),
    bullet('Plano de ação corretiva (PAC): documento em que a empresa assume, para cada falha, a ação de correção, os responsáveis técnicos por setor, os investimentos orçados e o cronograma de implantação.'),
    p('O relatório e o PAC são assinados pela equipe auditora independente e pela diretoria da empresa e protocolados no SEIA para homologação e acompanhamento pelo INEMA. Um PAC bem estruturado trata primeiro as não conformidades críticas, com prazos curtos, e distribui as demais conforme o investimento necessário, o que facilita o acompanhamento tanto pelo órgão quanto pela própria empresa.'),

    h2('Como a Anjos Brandão conduz a auditoria compulsória'),
    pLink([
      { text: 'A ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' reúne auditores líderes certificados (ISO 14001), engenheiros químicos, civis e ambientais e biólogos com experiência na indústria baiana, e também realiza ' },
      { text: 'investigação ambiental para aquisições', link: '/blog/due-diligence-ambiental-compra-terrenos-loteamentos' },
      { text: '. Outros conteúdos estão na área de ' },
      { text: 'auditorias e conformidade ambiental na Bahia', link: '/blog/categoria/esg-compliance' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre auditoria ambiental CEPRAM (FAQ)'),
    h3('Qual a consequência de não realizar a auditoria compulsória no prazo fixado?'),
    p('O não envio do relatório de auditoria e do PAC no prazo é descumprimento de condicionante da LO e sujeita a empresa a auto de infração e multa pelo INEMA, além de comprometer a validade da licença e a sua renovação.'),
    h3('A empresa auditada pode escolher os auditores ambientais que preferir?'),
    p('A empresa deve contratar consultorias ambientais independentes que comprovem registro ativo de sua equipe multidisciplinar no CREA ou no CRBio, ausência de impedimento legal e experiência no escopo industrial a ser auditado.'),
    h3('Quem fiscaliza se o plano de ação corretiva (PAC) está sendo cumprido?'),
    p('O INEMA realiza vistorias periódicas de acompanhamento e exige relatórios semestrais de evolução física do PAC, assinados pelo responsável técnico da planta.'),
    h3('A auditoria do CEPRAM substitui as auditorias de certificação ISO 14001?'),
    p('Não. A ISO 14001 é uma certificação voluntária de sistema de gestão, enquanto a auditoria do CEPRAM é obrigação imposta pela legislação baiana, com rito, penalidades e prazos próprios sob a tutela do Estado.'),
  ],
  seo: {
    metaTitle: 'Auditoria ambiental CEPRAM na Bahia | Anjos Brandão', // 51 chars
    metaDescription: 'Auditoria ambiental compulsória do CEPRAM na Bahia: quem é obrigado, escopo de conformidade da LO e Plano de Ação Corretiva (PAC). Solicite proposta.',
    keywords: [
      'auditoria ambiental CEPRAM na Bahia',
      'resolucao cepram 3925 auditoria',
      'plano de acao corretiva pac inema',
      'auditoria compulsoria polo camacari',
      'conformidade licenca de operacao lo',
      'consultoria auditoria ambiental salvador',
    ],
  },
}
