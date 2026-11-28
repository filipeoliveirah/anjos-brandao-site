import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'

// ============================================================================
// POST 8: PASSAGEM DE FAUNA EM RODOVIAS E INFRAESTRUTURA
// ============================================================================
export const POST_8 = {
  _id: 'post-8',
  title: 'Passagem de fauna em rodovia só funciona com cerca direcionadora e monitoramento',
  slug: 'passagem-de-fauna-monitoramento-obras-infraestrutura',
  excerpt: 'Tipos de passagem de fauna, cercas direcionadoras e monitoramento exigidos pelo INEMA em rodovias e ferrovias na Bahia.',
  publishedAt: '2026-08-25T09:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-8-passagem-fauna-infraestrutura.webp',
  mainImageAlt: 'Passagem de fauna monumental e viaduto ecológico integrado em floresta tropical na Bahia',
  mainImageCaption: 'Estrutura de conectividade ecológica e viaduto verde para travessia de fauna silvestre em rodovia.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [3, 0], // Fauna e Flora, Licenciamento
  body: [
    pLink([
      { text: 'A implantação de ' },
      { text: 'passagens de fauna em rodovias', strong: true },
      { text: ' e ferrovias é uma das principais medidas mitigadoras no licenciamento ambiental de obras lineares na Bahia. A abertura da faixa de domínio secciona maciços florestais contínuos, cria efeito de borda, isola populações reprodutivas e aumenta os atropelamentos de animais silvestres, inclusive de espécies ameaçadas de extinção. Por isso, o INEMA e o IBAMA costumam exigir que o projeto da obra preveja estruturas de travessia para a fauna.' },
    ]),
    pLink([
      { text: 'Nas vistorias que antecedem a Licença de Instalação (LI) e a Licença de Operação (LO), os analistas verificam se o projeto executivo prevê passagens aéreas e subterrâneas e se há meios de comprovar que elas são usadas pelos animais. Projetos que não consideram a conectividade da paisagem ficam sujeitos a notificações, multas e paralisação das frentes de obra. Veja o nosso ' },
      { text: 'serviço especializado de resgate de fauna e flora', link: '/resgate-fauna-flora' },
      { text: ' para organizar as frentes da obra de acordo com as normas aplicáveis.' },
    ]),

    h2('O que são passagens de fauna e qual a sua função no licenciamento?'),
    p('A passagem de fauna é uma estrutura de engenharia que permite a travessia de animais silvestres sobre ou sob a pista. Ela reduz a mortalidade por atropelamento e restabelece o fluxo gênico entre fragmentos de vegetação que a rodovia ou a ferrovia separou. Sem essa ligação, as populações de cada lado da via ficam isoladas e tendem a perder diversidade genética ao longo das gerações.'),
    pLink([
      { text: 'Essas estruturas se apoiam na Lei Federal nº 6.938/1981 (Política Nacional do Meio Ambiente), na Lei Federal nº 5.197/1967 (Proteção à Fauna) e na Lei Estadual da Bahia nº 10.431/2006. O detalhamento construtivo e o cronograma de instalação devem constar do Plano Básico Ambiental (PBA) e seguir as condicionantes do ' },
      { text: 'licenciamento ambiental estadual no INEMA', link: '/licenciamento-ambiental' },
      { text: '.' },
    ]),

    callout('legal', 'Exigência técnica nas condicionantes de LI e LO', 'Em rodovias concessionadas e ferrovias na Bahia, a Licença de Operação costuma ficar condicionada à comprovação, em campo, de que as passagens instaladas são usadas pela fauna. Essa comprovação é feita por relatórios sazonais de monitoramento biótico protocolados no sistema SEIA.'),

    h2('Tipologias de passagens de fauna em obras de infraestrutura'),
    p('A escolha do tipo de passagem deve partir de levantamentos prévios de mastozoologia, herpetologia e ornitologia, que indicam quais espécies usam a área, por onde se deslocam e em que épocas do ano:'),

    h3('1. Passagens superiores (viadutos verdes e pontes ecológicas)'),
    p('São estruturas construídas sobre as pistas de rolamento e recobertas com a camada superficial do solo, arbustos e árvores de pequeno e médio porte, de modo a reproduzir o ambiente das margens:'),
    bullet('Público-alvo biótico: Médios e grandes mamíferos (onça-parda, anta, cervídeos, lobo-guará, jaguatirica) que evitam ambientes escuros ou tubulares.'),
    bullet('Critérios de engenharia: Largura útil de 30 a 60 metros, taludes laterais suaves e barreiras visuais e acústicas que reduzem o brilho dos faróis e o ruído de frenagem dos veículos pesados.'),
    bullet('Integração de paisagem: Conexão direta com as matas ciliares e com fragmentos protegidos como Reserva Legal ou APP.'),

    h3('2. Passagens inferiores (túneis e galerias adaptadas)'),
    p('Galerias celulares de concreto armado posicionadas sob o leito da rodovia ou ferrovia, associadas ou não à drenagem pluvial:'),
    bullet('Público-alvo biótico: Pequenos e médios mamíferos (tatus, quatis, furões, cachorros-do-mato), serpentes, cágados e anfíbios.'),
    bullet('Banqueta seca elevada: Passarela seca construída nas laterais dos bueiros hidráulicos, que permite a travessia mesmo quando a galeria está conduzindo água no período chuvoso.'),
    bullet('Substrato e ambientação: Fundo de solo natural e brita graduada, com plantio de arbustos nas embocaduras para orientar a entrada dos animais.'),

    h3('3. Passagens de dossel (passarelas aéreas e cordas estruturadas)'),
    p('Sistemas suspensos ancorados em postes de concreto ou em árvores de grande porte nas margens da via:'),
    bullet('Público-alvo biótico: Primatas (macaco-prego, guigó, mico-leão), bicho-preguiça, tamanduá-mirim e roedores arborícolas.'),
    bullet('Materiais e segurança: Malhas de cabos de aço galvanizado com revestimento plástico resistente a UV e cordas sintéticas reforçadas, dimensionadas para resistir a rajadas de vento sem oscilação excessiva.'),

    callout('warning', 'Bueiros sem banqueta seca', 'Bueiros convencionais sem banqueta seca elevada ficam inutilizáveis pela fauna durante o período chuvoso, quando a galeria está ocupada pela água. A falha costuma ser apontada como não conformidade nas vistorias do INEMA.'),

    h2('Cercas direcionadoras e barreiras antifuga'),
    p('Sem cercas que conduzam os animais até a embocadura, a passagem de fauna tem uso reduzido, por melhor que seja a estrutura. Os animais seguem suas rotas habituais e continuam cruzando a pista nos mesmos pontos. Por isso, as cercas direcionadoras instaladas ao longo da faixa de domínio são parte central do projeto executivo:'),
    bullet('Extensão e angulação: As cercas devem se estender por no mínimo 500 a 1.000 metros em cada margem da passagem, afunilando gradualmente em direção à embocadura para interceptar as rotas de forrageamento.'),
    bullet('Malha enterrada: Para conter tatus, pacas e canídeos que escavam sob a cerca, a tela galvanizada deve ser enterrada de 40 a 50 cm no solo, com dobra horizontal de 30 cm voltada para o lado da mata.'),
    bullet('Dispositivos de saída unidirecional: Se um animal saltar ou transpuser a barreira e chegar à pista, precisa encontrar rampas de escape em terra ou portões unidirecionais que permitam a saída da rodovia e impeçam o retorno.'),

    h2('Metodologia de monitoramento biótico e afugentamento em obra'),
    pLink([
      { text: 'As condicionantes da LO pedem monitoramento antes, durante e depois da implantação física do empreendimento. Antes do desmatamento inicial, é obrigatório realizar o inventário prévio, em conformidade com a ' },
      { text: 'autorização de supressão vegetal (ASV)', link: '/autorizacao-supressao-vegetal' },
      { text: ' e com os protocolos de afugentamento de campo.' },
    ]),
    pLink([
      { text: 'Durante a terraplenagem, biólogos acompanham o corte da vegetação seguindo os procedimentos descritos no nosso ' },
      { text: 'guia de resgate de fauna na supressão vegetal', link: '/blog/resgate-fauna-supressao-vegetal-obras' },
      { text: '. Depois da obra, o uso efetivo das passagens é verificado com armadilhas fotográficas com sensor infravermelho, que operam 24 horas por dia.' },
    ]),
    p('Os registros são processados em softwares de ecologia de estradas, como o SIRIEMA, que calculam a taxa de travessias bem-sucedidas, identificam as espécies e comparam a mortalidade na rodovia com a linha de base anterior à obra. É essa comparação que permite ao órgão avaliar se a medida mitigadora cumpriu a função prevista no licenciamento. Sem a linha de base, o relatório descreve a estrutura instalada, mas não demonstra o resultado.'),

    h2('Diferenças por bioma em rodovias e ferrovias da Bahia'),
    p('Na Bahia, as soluções variam conforme o bioma atravessado pela obra:'),
    bullet('Litoral Norte e Mata Atlântica (BA-099 e BR-101): Prioridade para passagens de dossel para primatas e túneis para anfíbios em áreas de brejo e restinga úmida.'),
    bullet('Caatinga e Chapada Diamantina (BR-242 e trechos da FIOL): Prioridade para túneis inferiores para tatus, tamanduás e carnívoros, com sombreamento nas embocaduras para atenuar o calor do pavimento asfáltico.'),
    bullet('Cerrado do oeste baiano (BR-020 e BR-135): Maior demanda por viadutos verdes, adequados ao deslocamento de grandes herbívoros e predadores de topo de cadeia alimentar.'),

    h2('Como a Anjos Brandão atua em passagens de fauna'),
    pLink([
      { text: 'A ' },
      { text: 'equipe técnica da Anjos Brandão', link: '/#contato' },
      { text: ', formada por engenheiros civis e ambientais e por biólogos com experiência em ecologia de paisagem, elabora projetos executivos de passagens de fauna, estudos de atropelamento, protocolos no SEIA e relatórios de monitoramento. Veja também nossos conteúdos sobre ' },
      { text: 'consultoria para fauna e flora', link: '/blog/categoria/florestal-fauna' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre passagem de fauna em rodovias (FAQ)'),
    h3('Toda rodovia duplicada ou nova é legalmente obrigada a implantar viadutos verdes?'),
    p('Não. Viadutos verdes costumam ser exigidos em áreas de alta sensibilidade ecológica, em zonas de amortecimento de Unidades de Conservação ou em rotas de grandes mamíferos. Na maior parte dos trechos, a combinação de túneis inferiores com banquetas secas e passagens aéreas de dossel atende às exigências do INEMA e do IBAMA.'),
    h3('Qual o período de monitoramento de fauna exigido pelo INEMA após a inauguração da rodovia?'),
    p('Em geral, as condicionantes da LO fixam monitoramento contínuo de no mínimo 2 a 5 anos, com relatórios consolidados semestrais ou anuais sobre o uso das passagens.'),
    h3('Qual a punição para o empreendedor que descumprir as passagens de fauna da licença?'),
    p('O descumprimento de condicionante ambiental é infração prevista no Decreto Federal nº 6.514/2008 e na Lei de Crimes Ambientais (Lei 9.605/1998). As consequências incluem multa, que pode ser aplicada por dia enquanto a irregularidade persistir, e a suspensão da Licença de Operação.'),
    h3('Quem está habilitado perante o conselho de classe para assinar o projeto de fauna?'),
    p('Biólogos, engenheiros ambientais, médicos veterinários e engenheiros florestais com experiência comprovada em ecologia de estradas e ART ou TRT ativa junto ao CRBio, CREA ou CRMV.'),
  ],
  seo: {
    metaTitle: 'Passagem de fauna em rodovias na Bahia | Anjos Brandão', // 54 chars
    metaDescription: 'Passagens de fauna e monitoramento biótico em obras de infraestrutura na Bahia: tipos de estrutura, cercas direcionadoras e exigências do INEMA.',
    keywords: [
      'passagem de fauna rodovias',
      'passagem de fauna infraestrutura bahia',
      'monitoramento de fauna inema',
      'viadutos verdes corredor ecologico',
      'afugentamento e resgate de fauna obra',
      'licenciamento ambiental obras lineares',
    ],
  },
}

// ============================================================================
// POST 9: RESGATE DE GERMOPLASMA E FLORA NATIVA (PRAD)
// ============================================================================
export const POST_9 = {
  _id: 'post-9',
  title: 'O resgate de germoplasma começa antes da supressão e abastece o PRAD',
  slug: 'resgate-de-germoplasma-flora-nativa-prad-inema',
  excerpt: 'Como planejar o resgate de germoplasma e flora nativa, do mapeamento de matrizes ao viveiro, e usar o material no PRAD exigido pelo INEMA.',
  publishedAt: '2026-08-28T11:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-9-resgate-germoplasma-flora-prad.webp',
  mainImageAlt: 'Viveiro de mudas florestais nativas para resgate de germoplasma bahia e cumprimento de PRAD',
  mainImageCaption: 'Viveiro técnico e aclimatação de espécies nativas resgatadas para recuperação florestal na Bahia.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [2, 3], // ASV, Fauna e Flora
  body: [
    pLink([
      { text: 'O ' },
      { text: 'resgate de germoplasma', strong: true },
      { text: ' e o salvamento de flora nativa são etapas exigidas, em regra, antes da supressão de vegetação autorizada na Bahia. Além de cumprir a condicionante da Autorização de Supressão de Vegetação (ASV), o resgate permite que o material genético de formações como a Mata Atlântica de Tabuleiros, o Cerrado e a Caatinga baiana seja coletado, aclimatado e reaplicado na recuperação das áreas degradadas pelo próprio empreendimento.' },
    ]),
    pLink([
      { text: 'Falhas no salvamento florestal ou viveiros mal estruturados levam à reprovação dos relatórios de condicionantes e obrigam o empreendedor a refazer etapas. Veja como nossa consultoria em ' },
      { text: 'inventário florestal e fitossociologia', link: '/inventario-florestal' },
      { text: ' mapeia as árvores matrizes de sementes antes do início do corte, quando ainda é possível escolher os melhores indivíduos de cada espécie.' },
    ]),

    h2('O que é resgate de germoplasma e quando é exigido pelo INEMA?'),
    p('O resgate de germoplasma florestal é a coleta sistemática de sementes, estacas, plântulas, propágulos vegetativos e epífitas em áreas autorizadas para supressão. O material segue para viveiros, onde são produzidas as mudas usadas no reflorestamento e no cumprimento do PRAD.'),
    pLink([
      { text: 'Na Bahia, o procedimento se apoia na Lei Estadual nº 10.431/2006 e no Decreto Estadual nº 14.024/2012. O INEMA vincula a aprovação do Plano de Trabalho de Supressão à comprovação de que o empreendedor mobilizará equipe botânica qualificada antes e durante o desmatamento, sob responsabilidade técnica formal, com ART registrada. Veja as exigências legais da ' },
      { text: 'autorização de supressão vegetal (ASV)', link: '/autorizacao-supressao-vegetal' },
      { text: ' em nosso portal.' },
    ]),

    callout('legal', 'Reposição florestal e origem das mudas', 'Na quitação do Termo de Compromisso de Compensação Florestal (TCCF), o INEMA verifica a origem genética das mudas plantadas. Mudas produzidas com sementes não adaptadas ao ecossistema local podem levar à reprovação do PRAD pelo corpo técnico do órgão.'),

    h2('Fases operacionais do programa de resgate de flora nativa'),
    p('O programa de resgate segue uma sequência de etapas em campo, e cada uma depende da anterior:'),

    h3('1. Mapeamento e marcação georreferenciada de árvores matrizes'),
    p('Antes de qualquer corte mecânico, engenheiros florestais e botânicos percorrem a poligonal e fazem a identificação dendrológica das espécies em campo:'),
    bullet('Seleção fenotípica: Marcação, com plaquetas numeradas de alumínio, de árvores sadias, de fuste reto, copa vigorosa e sem sinais visíveis de fitopatógenos.'),
    bullet('Variabilidade genética: Amostragem de no mínimo 15 a 20 matrizes por espécie-alvo, distantes mais de 50 metros entre si, para evitar a consanguinidade nas sementes coletadas.'),
    bullet('Espécies ameaçadas e imunes ao corte: Registro prioritário das espécies listadas na Portaria GM/MMA nº 1.783/2026 e das protegidas pela legislação estadual, como braúna, jacarandá-da-bahia, jequitibá-rosa e aroeira-do-sertão.'),

    h3('2. Coleta de sementes, frutos e propágulos vegetativos'),
    p('A coleta segue o calendário fenológico de floração e frutificação de cada bioma baiano, com podões articulados, escalada com equipamento de segurança e lonas coletoras sob a projeção da copa:'),
    bullet('Beneficiamento e triagem: Despolpamento dos frutos carnosos logo após a coleta, para evitar a fermentação das sementes e o ataque de fungos.'),
    bullet('Secagem e teste de viabilidade: Medição do teor de umidade, quebra de dormência tegumentar (escarificação mecânica ou química) e testes de germinação em canteiros de areia lavada esterilizada.'),
    bullet('Armazenamento controlado: Acondicionamento em câmara fria, com temperatura e umidade relativa monitoradas, para conservar o vigor das sementes, inclusive das espécies recalcitrantes, que são mais sensíveis à perda de umidade.'),

    h3('3. Salvamento de epífitas, bromélias, orquídeas e cactáceas'),
    p('O sub-bosque e as epífitas concentram parte relevante da diversidade vegetal da área e precisam ser resgatados antes da derrubada das árvores do dossel, que os sustentam:'),
    bullet('Manejo: Retirada manual de orquídeas, bromélias e cactos com canivetes botânicos esterilizados, sem ferir o sistema radicular.'),
    bullet('Acondicionamento e transporte: Caixas plásticas perfuradas e higienizadas, com umidificação constante até a chegada ao viveiro.'),

    callout('tip', 'Resgate da camada superficial do solo', 'A raspagem e a estocagem dos primeiros 15 a 20 cm do solo preservam o banco de sementes nativas e as micorrizas da área. Espalhada depois sobre as áreas do PRAD, essa camada acelera a regeneração e reduz a necessidade de adubação e de plantio.'),

    h2('Viveiros de aclimatação nos canteiros de obras'),
    p('Um viveiro temporário próximo às frentes de obra encurta o transporte do material resgatado, reduz as perdas no caminho e melhora a taxa de pegamento das mudas no campo:'),
    bullet('Sombreamento técnico: Telas de monofilamento com bloqueio solar de 50% a 70%, que permitem a aclimatação gradual à radiação plena.'),
    bullet('Substrato: Mistura de solo local, matéria orgânica curtida, casca de arroz carbonizada e hidrogel polimérico para reter umidade durante os veranicos do semiárido baiano.'),
    bullet('Rustificação pré-plantio: Redução escalonada da irrigação e exposição direta ao sol nas últimas 3 semanas antes do plantio nas áreas de talude e bacias, para que a muda chegue ao campo adaptada às condições que vai encontrar.'),

    h2('Integração com o PRAD e indicadores do INEMA para quitação do termo'),
    pLink([
      { text: 'O germoplasma resgatado abastece as intervenções de ' },
      { text: 'bioengenharia de solos e recuperação de taludes', link: '/blog/bioengenharia-solos-prad-recuperacao-taludes-cavas' },
      { text: ' previstas no Plano de Recuperação de Áreas Degradadas (PRAD). Para dar quitação ao termo de compromisso, o INEMA verifica em campo critérios objetivos, e todos dependem da qualidade das mudas produzidas a partir do resgate:' },
    ]),
    bullet('Densidade mínima de 1.100 a 1.660 indivíduos por hectare nas áreas reflorestadas.'),
    bullet('Riqueza florística com representação equilibrada dos grupos funcionais (espécies pioneiras, secundárias iniciais e clímax).'),
    bullet('Índice de sobrevivência superior a 85% após o terceiro ano de implantação, comprovado por levantamentos em parcelas permanentes.'),
    bullet('Evolução da cobertura do dossel e ausência de voçorocas ou deslizamentos de terra nas encostas recuperadas.'),

    h2('Como a Anjos Brandão atua no resgate de flora'),
    pLink([
      { text: 'A Anjos Brandão conta com botânicos com experiência em taxonomia de campo e com veículos 4x4 equipados para o resgate florestal. Estruturamos viveiros, acompanhamos os relatórios no SEIA e articulamos o resgate com nossa consultoria em ' },
      { text: 'projetos florestais e gestão de fauna', link: '/blog/categoria/florestal-fauna' },
      { text: '. Para solicitar uma proposta, fale com a ' },
      { text: 'equipe especializada da Anjos Brandão', link: '/#contato' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre resgate de germoplasma e flora (FAQ)'),
    h3('É permitido comprar mudas no comércio para substituir o resgate de germoplasma?'),
    p('Em regra, não. Quando a ASV prevê o resgate de germoplasma, a compra de mudas não o substitui, porque o objetivo é preservar os ecótipos da área suprimida. O INEMA costuma admitir mudas comerciais apenas em caráter complementar, desde que o produtor comprove a procedência genética e a inscrição no RENASEM (Registro Nacional de Sementes e Mudas).'),
    h3('O que acontece com as bromélias e orquídeas após o resgate?'),
    p('As epífitas saudáveis são aclimatadas em viveiro sombreado e depois reintroduzidas em árvores de Áreas de Preservação Permanente (APP) ou de Reserva Legal do próprio imóvel, ou doadas a jardins botânicos e herbários cadastrados.'),
    h3('Qual a antecedência necessária para iniciar a coleta de sementes antes da obra?'),
    p('Recomenda-se iniciar o monitoramento fenológico de 6 a 12 meses antes da supressão vegetal, para cobrir os ciclos de frutificação das diferentes espécies da região. Espécies que frutificam fora desse intervalo podem ser resgatadas por estacas, plântulas ou outros propágulos.'),
    h3('Quem emite a responsabilidade técnica do resgate florestal?'),
    p('Engenheiros florestais, engenheiros agrônomos ou biólogos botânicos registrados no CREA ou no CRBio, com ART de execução técnica averbada no processo ambiental.'),
  ],
  seo: {
    metaTitle: 'Resgate de germoplasma e flora nativa: guia PRAD INEMA', // 54 chars
    metaDescription: 'Resgate de germoplasma e flora nativa na Bahia: mapeamento de matrizes, coleta, viveiro e uso das mudas no PRAD exigido pelo INEMA.',
    keywords: [
      'resgate de germoplasma bahia',
      'resgate de flora nativa inema',
      'viveiro de mudas nativas bahia',
      'cumprimento de prad inema seia',
      'salvamento de epifitas bromelias',
      'compensacao florestal reposicao',
    ],
  },
}

// ============================================================================
// POST 10: GOVERNANÇA ESG E MITIGAÇÃO DE RISCOS AMBIENTAIS
// ============================================================================
export const POST_10 = {
  _id: 'post-10',
  title: 'Desde 2021, bancos são obrigados a gerenciar o risco ambiental de quem financiam',
  slug: 'governanca-esg-mitigacao-riscos-ambientais',
  excerpt: 'Como a governança ESG ajuda obras e indústrias na Bahia a identificar riscos ambientais, cumprir condicionantes e atender exigências de financiadores.',
  publishedAt: '2026-08-30T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-10-esg-governanca-riscos.webp',
  mainImageAlt: 'Reunião de diretoria executiva e equipe de campo analisando governança ESG riscos ambientais na Bahia',
  mainImageCaption: 'Diretoria e equipe de engenharia ambiental avaliando riscos ESG de obras na Bahia.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [4, 0], // ESG, Licenciamento
  body: [
    pLink([
      { text: 'A ' },
      { text: 'governança ESG sobre riscos ambientais', strong: true },
      { text: ' passou a pesar nas decisões de crédito, de investimento e de contratação de obras e indústrias na Bahia. A área ambiental deixou de ser tratada apenas como centro de custo e cumprimento de formalidades. Fundos de investimento, bancos de desenvolvimento (BNDES, BID, IFC) e órgãos reguladores pedem governança transparente, medição de impacto socioambiental e gestão antecipada de passivos.' },
    ]),
    pLink([
      { text: 'Empreendimentos de infraestrutura, mineração, energia renovável e construção civil que não identificam seus riscos ambientais materiais ficam expostos a restrições de crédito, a ações do Ministério Público estadual e a danos de reputação. Veja como a ' },
      { text: 'investigação ambiental na compra de terrenos', link: '/blog/due-diligence-ambiental-compra-terrenos-loteamentos' },
      { text: ' identifica passivos antes que eles se tornem problemas operacionais.' },
    ]),

    h2('O que é governança ESG na mitigação de riscos ambientais?'),
    p('Governança ESG na gestão ambiental é o conjunto de controles internos, rotinas de conformidade legal e políticas corporativas auditáveis usado para identificar, quantificar e reduzir impactos ambientais e climáticos antes que eles resultem em autuações ou perdas econômicas para o negócio.'),
    pLink([
      { text: 'No Brasil, o tema aparece na regulação do Conselho Monetário Nacional e do Banco Central (Resoluções CMN nº 4.943 e 4.945/2021, sobre riscos sociais, ambientais e climáticos), na Resolução CVM 59/2021 e na Política Nacional sobre Mudança do Clima. Para o empreendedor, isso significa que as informações produzidas no licenciamento, como licenças, condicionantes e autuações, passam a ser lidas também por financiadores e investidores. Consulte as etapas do ' },
      { text: 'licenciamento ambiental na Bahia', link: '/licenciamento-ambiental' },
      { text: ' para alinhar as metas ESG às exigências legais.' },
    ]),

    callout('legal', 'Regulação do Sistema Financeiro Nacional', 'As Resoluções CMN nº 4.943 e 4.945/2021 obrigam as instituições financeiras a gerenciar os riscos sociais, ambientais e climáticos das suas operações. Na análise de crédito, isso inclui a situação ambiental do tomador, como embargos registrados no INEMA ou no IBAMA e a validade das licenças.'),

    h2('Riscos que compõem a matriz de materialidade ambiental e climática'),
    p('Para que a governança ESG funcione, a empresa precisa mapear os riscos materiais que podem afetar a continuidade das suas operações. Os principais grupos são três:'),

    h3('1. Riscos físicos e eventos extremos'),
    p('Avaliação da capacidade das instalações produtivas e dos canteiros de suportar mudanças no regime de chuvas da Bahia:'),
    bullet('Inundações e cheias em bacias hidrográficas com canteiros instalados perto de cursos d\'água.'),
    bullet('Secas prolongadas e redução da vazão disponível para outorga em aquíferos e rios do semiárido baiano e do oeste do estado.'),
    bullet('Estabilidade geotécnica de taludes e barragens de contenção sob chuvas intensas e concentradas.'),

    h3('2. Riscos regulatórios e de conformidade legal'),
    p('Acompanhamento contínuo de novas leis, portarias de fiscalização e prazos administrativos:'),
    bullet('Controle sistematizado das condicionantes de LP, LI e LO, para evitar notificações por descumprimento de prazo.'),
    bullet('Cumprimento integral das compensações ambientais de fauna, flora e reposição florestal obrigatória.'),
    bullet('Gestão de resíduos perigosos e declarações eletrônicas no SINIR e no MTR Online.'),

    h3('3. Riscos de litígio e relação com as partes interessadas'),
    p('Diálogo transparente com comunidades tradicionais, quilombolas, pescadores e povos indígenas vizinhos às obras:'),
    bullet('Prevenção de conflitos fundiários e respeito aos procedimentos de consulta prévia, livre e informada (Convenção OIT 169).'),
    bullet('Controle de ruído, poeira fugitiva e impactos do tráfego de carretas pesadas na vizinhança.'),

    callout('warning', 'O custo da judicialização', 'A paralisação de uma obra de infraestrutura por ação civil pública do Ministério Público gera custos de mobilização enquanto equipes e equipamentos ficam parados, além do risco de rescisão de contratos com clientes públicos ou privados.'),

    h2('Integração entre o canteiro de obras e o conselho de administração'),
    p('Um dos desafios das empresas é levar a realidade de campo às decisões do conselho de administração. Algumas práticas ajudam a fazer essa ligação:'),
    bullet('Indicadores ambientais atualizados: Painéis gerenciais com consumo de água por metro quadrado construído, índice de reciclagem de resíduos sólidos (PGRS) e emissões de gases de efeito estufa (Escopos 1 e 2).'),
    bullet('Auditorias independentes periódicas: Inspeções técnicas semestrais com relatórios de não conformidade enviados diretamente à diretoria executiva.'),
    bullet('Reporte sem punição: Incentivo ao registro de quase-acidentes ambientais pelos colaboradores de campo, sem caráter punitivo, para corrigir processos antes que um dano aconteça.'),
    bullet('Avaliação contínua de subcontratados: Verificação periódica de transportadores de resíduos, concreteiras e fornecedores de madeira, para confirmar que todos operam com licença válida no INEMA.'),

    p('Essa estrutura se completa com canais anônimos de denúncia e com um comitê de crise preparado para agir em caso de vazamento acidental de combustível, carreamento de sedimentos para mananciais ou autuação por fiscais ambientais. O comitê deve ter responsáveis definidos, contatos atualizados e um roteiro de comunicação com o órgão ambiental.'),

    h2('Acesso a crédito verde e financiamentos com critérios socioambientais'),
    pLink([
      { text: 'Projetos que comprovam conformidade com os Princípios do Equador e com os critérios da Taxonomia Sustentável Brasileira podem acessar títulos verdes e linhas de financiamento com condições vinculadas ao desempenho socioambiental. A gestão consistente do ' },
      { text: 'Plano de Gerenciamento de Resíduos Sólidos (PGRS)', link: '/pgrs' },
      { text: ' e as práticas de economia circular ajudam a demonstrar esse desempenho a fundos e financiadores que adotam critérios ESG.' },
    ]),

    h2('Como a Anjos Brandão atua em governança ESG'),
    pLink([
      { text: 'A ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' monta matrizes de risco ajustadas a cada operação, implanta planos de gestão de condicionantes e ' },
      { text: 'acompanha a renovação de licenças de operação', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: '. Outros textos sobre o tema estão na seção de ' },
      { text: 'consultoria em ESG e conformidade', link: '/blog/categoria/esg-compliance' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre governança ESG e riscos ambientais (FAQ)'),
    h3('Qual a diferença entre simples cumprimento da lei e governança ESG?'),
    p('O cumprimento da lei (conformidade legal) tem como foco evitar multas e infrações. A governança ESG vai além: antecipa riscos climáticos, reduz o consumo de insumos e organiza as informações que investidores e financiadores pedem, com o objetivo de gerar valor econômico no longo prazo.'),
    h3('Pequenas e médias construtoras também precisam se preocupar com ESG?'),
    p('Sim. Construtoras e prestadoras de serviço de médio porte que atuam como subcontratadas de grandes empresas, ou que buscam financiamento bancário, já são avaliadas por listas de verificação ESG dos contratantes e podem ser desclassificadas em concorrências privadas.'),
    h3('Como o INEMA avalia as práticas de governança ambiental das empresas?'),
    p('O INEMA analisa o histórico de conformidade do empreendedor no SEIA, o atendimento às notificações dentro do prazo e a qualidade técnica dos estudos apresentados. Um histórico regular tende a facilitar a análise de novos requerimentos e de renovações de licença.'),
    h3('Quais as sanções para práticas comprovadas de greenwashing em relatórios corporativos?'),
    p('A divulgação de dados ambientais falsos ou distorcidos em relatórios de sustentabilidade pode sujeitar a empresa a processos sancionadores na CVM, à perda de selos e certificações, a multas do PROCON por publicidade enganosa e à responsabilização civil e criminal dos administradores.'),
    h3('Quem deve liderar o comitê de governança socioambiental na empresa?'),
    p('Recomenda-se um comitê multidisciplinar formado por um diretor estatutário, o gestor de engenharia e operações, a assessoria jurídica e a liderança da consultoria ambiental contratada.'),
  ],
  seo: {
    metaTitle: 'Governança ESG e mitigação de riscos ambientais em obras', // 56 chars
    metaDescription: 'Como a governança ESG ajuda obras e indústrias na Bahia a identificar riscos ambientais, cumprir condicionantes e atender exigências de financiadores.',
    keywords: [
      'governança ESG riscos ambientais',
      'compliance ambiental obras bahia',
      'matriz de materialidade esg inema',
      'credito verde financimento sustentavel',
      'mitigacao de passivos ambientais',
      'principios do equador engenharia',
    ],
  },
}
