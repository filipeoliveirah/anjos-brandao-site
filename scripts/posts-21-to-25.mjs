import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'

// ==========================================
// ARTIGO 21: Compensação Ambiental e Reserva Legal (CAR / TCRA no INEMA)
// ==========================================
export const POST_21 = {
  _id: 'post-21',
  title: 'Compensação de Reserva Legal no INEMA exige área equivalente no mesmo bioma',
  slug: 'compensacao-ambiental-inema-reserva-legal-tcra',
  excerpt: 'Como regularizar a Reserva Legal e a compensação ambiental no INEMA por meio do CAR e do TCRA, e por que o CAR regular é condição para a ASV na Bahia.',
  publishedAt: '2026-10-06T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-21-compensacao-reserva-legal-car-inema.webp',
  mainImageAlt: 'Paisagem preservada de Reserva Legal e recomposição florestal georreferenciada na Bahia',
  mainImageCaption: 'Mosaico de vegetação nativa conservada e áreas de recomposição florestal averbadas no CAR junto ao INEMA.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0, 2], // Licenciamento Ambiental, ASV
  body: [
    pLink([
      { text: 'A ' },
      { text: 'compensação ambiental inema bahia', strong: true },
      { text: ' e a regularização do passivo de Reserva Legal estão entre as questões fundiárias e florestais mais trabalhosas para produtores rurais, empreendimentos de infraestrutura e indústrias no estado. Desde a vigência do Código Florestal Federal (Lei nº 12.651/2012) e da Lei Estadual da Bahia nº 10.431/2006, o Cadastro Ambiental Rural (CAR) e o Termo de Compromisso de Recuperação Ambiental (TCRA) deixaram de ser protocolos formais e passaram a condicionar a emissão de ' },
      { text: 'autorização de supressão vegetal (ASV)', link: '/blog/inventario-florestal-asv-supressao-vegetal-segura' },
      { text: ' e de outorgas de recursos hídricos.' },
    ]),
    pLink([
      { text: 'Na Bahia, a gestão desses passivos tramita pelo Sistema Estadual de Informações Ambientais e Recursos Hídricos (SEIA), sob fiscalização do Instituto do Meio Ambiente e Recursos Hídricos (INEMA). Imóveis com déficit de vegetação nativa não compensado ou sem a devida averbação ficam sujeitos a autuação e encontram dificuldade para obter crédito e certidões de regularidade. A equipe da ' },
      { text: 'consultoria ambiental Anjos Brandão', link: '/#servicos' },
      { text: ' acompanha essas regularizações nas etapas técnica e documental.' },
    ]),
    callout('info', 'Fundamentação legal e marco regulatório', 'A regularização de Reserva Legal segue a Lei nº 12.651/2012 (Código Florestal). Na Bahia, o Decreto Estadual nº 15.180/2014 trata do CEFIR e do Programa de Regularização Ambiental, e o Decreto Estadual nº 14.024/2012 regulamenta o licenciamento e a supressão de vegetação.'),
    h2('Modalidades legais de regularização de Reserva Legal na Bahia'),
    pLink([
      { text: 'O proprietário ou empreendedor que possui imóvel com déficit de ' },
      { text: 'regularização reserva legal bahia', strong: true },
      { text: ' consolidado antes de 22 de julho de 2008 dispõe de três mecanismos previstos pelo Programa de Regularização Ambiental (PRA) estadual:' },
    ]),
    bullet('Recomposição natural ou induzida na própria propriedade: indicada quando o solo possui viabilidade edafoclimática e banco de sementes autóctone, reduzindo o custo de plantio através de regeneração natural conduzida e isolamento de fatores de degradação.'),
    bullet('Regeneração florestal com plantio de mudas nativas: necessária em áreas com solo degradado ou pastagens compactadas, exigindo a elaboração de um PRAD detalhado com espaçamento, coveamento, combate a formigas cortadeiras e adubação orgânica equilibrada.'),
    bullet('Compensação florestal fora da propriedade (compensação extrapropriedade): aquisição de Cotas de Reserva Ambiental (CRA), servidão ambiental ou doação de áreas inseridas no interior de Unidades de Conservação (UC) estaduais ou federais pendentes de regularização fundiária.'),
    pLink([
      { text: 'A compensação extrapropriedade em Unidades de Conservação costuma interessar a empresas e incorporadoras porque permite regularizar o déficit sem imobilizar terras de vocação produtiva ou comercial. Pelo art. 66 da Lei nº 12.651/2012, porém, a área usada na compensação deve ser equivalente em extensão à área de Reserva Legal a compensar e estar localizada no mesmo bioma (Cerrado, Mata Atlântica ou Caatinga, no caso baiano). A proposta precisa ser comprovada tecnicamente e aprovada pelo INEMA.' },
    ]),
    h2('Critérios de equivalência ecológica e biomas baianos'),
    pLink([
      { text: 'O INEMA aplica critérios fitofisionômicos para autorizar a compensação florestal entre diferentes imóveis rurais no território baiano. Não é permitida a compensação de passivos gerados no bioma Mata Atlântica em áreas situadas no Cerrado ou na Caatinga, justamente porque a lei exige que a área compensatória pertença ao mesmo bioma. Entre os parâmetros avaliados pelo corpo técnico do órgão ambiental estão:' },
    ]),
    bullet('Mesma bacia hidrográfica ou região hidrográfica prioritária: o órgão estadual prioriza imóveis compensatórios localizados na mesma bacia, visando manter o equilíbrio hídrico e os serviços ecossistêmicos locais.'),
    bullet('Estágio sucessional e diversidade florística: a vegetação da área compensatória deve apresentar estágio médio ou avançado de regeneração, atestado por laudo botânico e inventário florestal georreferenciado.'),
    bullet('Conectividade com remanescentes e fragmentos: a posição da área em relação a corredores ecológicos, Parques Nacionais, Estaduais ou APAs é considerada na análise técnica do SEIA.'),
    h2('Compensação por supressão vegetal (ASV) e compensação do SNUC'),
    pLink([
      { text: 'É frequente a confusão entre as compensações exigidas em processos de ' },
      { text: 'licenciamento ambiental no INEMA', link: '/blog/guia-licenciamento-ambiental-inema-bahia' },
      { text: '. Existem duas obrigações com naturezas e cálculos distintos:' },
    ]),
    bullet('Compensação florestal por ASV na Mata Atlântica (art. 17 da Lei nº 11.428/2006): exigida quando há corte ou supressão autorizados de vegetação primária ou secundária em estágio médio ou avançado de regeneração. O empreendedor deve destinar área equivalente à extensão da área desmatada, com as mesmas características ecológicas, na mesma bacia hidrográfica.'),
    bullet('Compensação ambiental do SNUC (art. 36 da Lei nº 9.985/2000): compulsória para empreendimentos de significativo impacto ambiental sujeitos a Estudo de Impacto Ambiental (EIA/RIMA). O montante financeiro (calculado pelo grau de impacto do empreendimento, até 0,5% dos investimentos necessários à implantação) é destinado à implantação e manutenção de parques e reservas biológicas geridas pelo Estado ou ICMBio. As duas obrigações podem incidir sobre o mesmo empreendimento: a da Mata Atlântica é cumprida com área, a do SNUC com recursos financeiros, e uma não substitui a outra.'),
    callout('alert', 'Atenção no SEIA: validação do CAR pendente', 'O INEMA não emite a Portaria final de ASV se a poligonal do CAR do imóvel gerador ou do imóvel compensatório estiver com sobreposição em terras indígenas, quilombolas ou áreas embargadas pelo IBAMA. Por isso, a conferência espacial do CAR deve ser feita antes do protocolo.'),
    h2('Passo a passo técnico para aprovação de TCRA no INEMA'),
    pLink([
      { text: 'A homologação de um ' },
      { text: 'Termo de Compromisso de Recuperação Ambiental (TCRA)', strong: true },
      { text: ' exige método e acompanhamento em campo. Nossa equipe conduz as seguintes etapas:' },
    ]),
    bullet('1. Levantamento cadastral e cartográfico georreferenciado: delimitação em sistema de coordenadas SIRGAS 2000, com envio dos arquivos shapefile estruturados de acordo com o padrão exigido no módulo do SEIA.'),
    bullet('2. Diagnóstico fitossociológico e de solo: determinação da densidade de espécies nativas remanescentes, identificação do estrato florestal e diagnóstico de compactação ou erosão que impeçam a sucessão ecológica.'),
    bullet('3. Protocolo do plano de recuperação no SEIA: vinculação ao processo administrativo principal com cronograma detalhado de execução (cercamento, controle de formigas cortadeiras, combate a espécies invasoras e coroamento).'),
    bullet('4. Assinatura do TCRA e registro cartorial: formalização perante o órgão ambiental e averbação na matrícula imobiliária no Cartório de Registro de Imóveis competente.'),
    bullet('5. Relatórios periódicos de monitoramento: apresentação semestral ou anual com taxa de sobrevivência de mudas, incremento médio anual (IMA) e cobertura de copa para obtenção do termo de quitação final do INEMA.'),
    h2('Consequências da falta de regularização na Bahia'),
    pLink([
      { text: 'Deixar de regularizar a Reserva Legal tem consequências administrativas, financeiras e judiciais. As mais comuns são:' },
    ]),
    bullet('Dificuldade de acesso a crédito agrícola e a financiamento de infraestrutura, já que as regras de crédito rural do Banco Central exigem a regularidade ambiental do imóvel.'),
    bullet('Dificuldade para obter certidões de regularidade ambiental, frequentemente exigidas em licitações e contratos com a administração pública.'),
    bullet('Ajuizamento de Ações Civis Públicas (ACP) pelo Ministério Público do Estado da Bahia (MP-BA), com pedidos de bloqueio de bens, reparação de dano moral coletivo e obrigação de fazer cumulada com multa diária.'),
    bullet('Autuação fiscal com multas que variam de R$ 500,00 a R$ 50.000,00 por hectare ou fração desmatada sem a devida autorização ou compensação florestal.'),
    h3('Regularização antecipada e planejamento do empreendimento'),
    pLink([
      { text: 'Regularizar a Reserva Legal e definir o plano compensatório antes de pedir a ASV evita que o processo de supressão fique parado à espera do CAR, facilita o acesso a linhas de crédito no Banco do Nordeste (BNB) e no BNDES, melhora a avaliação em auditorias de governança ESG e reduz a exposição a questionamentos do Ministério Público Estadual (MP-BA). Saiba mais no ' },
      { text: 'artigo sobre governança ESG e riscos ambientais', link: '/blog/governanca-esg-mitigacao-riscos-ambientais' },
      { text: ' e veja como estruturar um plano de recuperação florestal no ' },
      { text: 'guia de resgate de germoplasma e viveiros florestais', link: '/blog/resgate-de-germoplasma-flora-nativa-prad-inema' },
      { text: '.' },
    ]),
    pLink([
      { text: 'Para regularizar a Reserva Legal e o CAR ou instruir uma ASV no INEMA, ' },
      { text: 'entre em contato com a equipe de engenharia ambiental da Anjos Brandão', link: '/#contato' },
      { text: ' e solicite um diagnóstico fundiário e florestal do imóvel.' },
    ]),
  ],
  seo: {
    metaTitle: 'Compensação ambiental no INEMA: guia de Reserva Legal e TCRA',
    metaDescription: 'Como regularizar a Reserva Legal e a compensação ambiental no INEMA por meio do CAR e do TCRA, e por que o CAR regular é condição para a ASV na Bahia.',
    keywords: [
      'compensação ambiental inema bahia',
      'regularização reserva legal bahia',
      'tcra inema bahia',
      'car bahia seia',
      'compensação florestal asv bahia',
      'cotas de reserva ambiental bahia',
      'consultoria ambiental bahia',
    ],
  },
}

// ==========================================
// ARTIGO 22: Gerenciamento de Áreas Contaminadas (GAC e Investigação CONAMA 420)
// ==========================================
export const POST_22 = {
  _id: 'post-22',
  title: 'O gerenciamento de áreas contaminadas segue as etapas da Resolução CONAMA 420',
  slug: 'gerenciamento-areas-contaminadas-gac-inema-bahia',
  excerpt: 'Como funciona o gerenciamento de áreas contaminadas no INEMA segundo a CONAMA 420, da avaliação preliminar à remediação, e quem responde pelo passivo.',
  publishedAt: '2026-10-07T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-22-gerenciamento-areas-contaminadas-gac-inema.webp',
  mainImageAlt: 'Engenheira ambiental realizando amostragem de águas subterrâneas com piezômetro em área industrial na Bahia',
  mainImageCaption: 'Coleta técnica de amostras de água subterrânea por baixa vazão para investigação confirmatória de contaminantes.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [4, 0], // ESG e Compliance, Licenciamento Ambiental
  body: [
    pLink([
      { text: 'O ' },
      { text: 'gerenciamento de áreas contaminadas bahia inema', strong: true },
      { text: ' (GAC) é o processo técnico e regulatório que visa proteger a saúde humana, os ecossistemas e a qualidade dos recursos hídricos contra substâncias químicas acumuladas no solo e nas águas subterrâneas. Nos setores industrial, portuário, petroquímico e da construção civil na Bahia, um passivo ambiental não identificado pode levar à paralisação de obras, à suspensão de licenças e à responsabilização civil, administrativa e, conforme o caso, criminal da empresa e de seus gestores.' },
    ]),
    pLink([
      { text: 'Regido nacionalmente pela Resolução CONAMA nº 420/2009 e fiscalizado no âmbito estadual pelo INEMA, o procedimento segue etapas investigatórias encadeadas, em que cada fase depende do resultado da anterior. Antes de adquirir um terreno ou iniciar a terraplenagem de um loteamento, uma ' },
      { text: 'investigação ambiental de aquisição', link: '/blog/due-diligence-ambiental-compra-terrenos-loteamentos' },
      { text: ' reduz a incerteza financeira e jurídica para investidores e incorporadores, porque identifica o passivo antes que a responsabilidade por ele seja transferida ao comprador.' },
    ]),
    callout('info', 'Definição legal pela Resolução CONAMA nº 420/2009', 'Área Contaminada sob Investigação (AI) é aquela em que a investigação confirmatória comprovou a presença de substâncias, como hidrocarbonetos, metais ou compostos organoclorados, em concentrações acima dos Valores de Investigação (VI) no solo ou nas águas subterrâneas.'),
    h2('Etapas do gerenciamento de áreas contaminadas (GAC)'),
    pLink([
      { text: 'De acordo com o manual de gerenciamento e as diretrizes do INEMA, o GAC é composto por cinco fases sucessivas:' },
    ]),
    h3('1. Avaliação preliminar (Fase I)'),
    pLink([
      { text: 'Consiste em um diagnóstico histórico e documental, sem intervenção direta no solo. A equipe levanta plantas industriais antigas, imagens aéreas históricas, registros de licenças passadas e o histórico de armazenamento de substâncias químicas perigosas. O produto final é o Modelo Conceitual Inicial (MCA 1), que identifica as Áreas com Potencial de Contaminação (AP) e as Fontes Potenciais de Contaminação (FPC).' },
    ]),
    h3('2. Investigação confirmatória (Fase II)'),
    pLink([
      { text: 'Quando a Fase I aponta indícios de contaminação, executa-se a ' },
      { text: 'investigação confirmatória CONAMA 420', strong: true },
      { text: '. Nesta etapa, geólogos e engenheiros ambientais executam sondagens mecânicas diretas, instalam poços de monitoramento (piezômetros) e coletam amostras de solo superficial, subsolo e águas subterrâneas. As análises, feitas em laboratórios acreditados pela ABNT NBR ISO/IEC 17025, comparam as concentrações com os Valores Orientadores de Qualidade do Solo e da Água Subterrânea (VRQ, VP e VI).' },
    ]),
    h3('3. Investigação detalhada e avaliação de risco à saúde humana (Fase III)'),
    pLink([
      { text: 'Confirmada a presença de contaminantes acima do limite permitido, a área é delimitada em três dimensões: volume da pluma, espessura da fase livre (se houver hidrocarbonetos de petróleo) e direções de fluxo da água subterrânea. Em paralelo, é elaborada a Análise de Risco à Saúde Humana (ARSH), baseada na metodologia da USEPA e nas referências técnicas da CETESB, que calcula as vias de exposição (ingestão, contato dérmico e inalação de vapores).' },
    ]),
    h3('4. Plano de intervenção e tecnologias de remediação (Fase IV)'),
    pLink([
      { text: 'Se o risco for intolerável para os receptores atuais ou futuros, submete-se ao INEMA o Plano de Intervenção. As tecnologias selecionadas dependem da geologia local, da condutividade hidráulica e da natureza do contaminante:' },
    ]),
    bullet('Extração multifásica de alto vácuo: aplicação de sucção profunda para remoção simultânea de vapores voláteis e líquidos em aquíferos freáticos rasos, comumente adotada em postos de combustíveis e terminais de distribuição.'),
    bullet('Biorremediação com bioestimulação local: injeção de nutrientes minerais, aceptores de elétrons e microrganismos autóctones para degradação aeróbica ou anaeróbica de hidrocarbonetos e solventes clorados.'),
    bullet('Oxidação química em subsuperfície: aplicação direta de oxidantes, como permanganato de potássio ou persulfato ativado, para destruição de compostos recalcitrantes em plumas concentradas.'),
    bullet('Atenuação natural monitorada: acompanhamento hidrogeoquímico sistemático da diluição, dispersão, adsorção e degradação biológica intrínseca quando a estabilização da pluma é comprovada por dados de monitoramento.'),
    h3('5. Monitoramento de encerramento e reabilitação (Fase V)'),
    pLink([
      { text: 'Atingidas as Metas de Remediação e constatada a estabilidade do aquífero por quatro campanhas trimestrais consecutivas, a área pode ser declarada reabilitada para o uso declarado. Isso significa que o imóvel fica liberado para o uso considerado na avaliação de risco (residencial, comercial ou industrial, conforme o caso); uma mudança posterior de uso exige nova avaliação.' },
    ]),
    callout('alert', 'Fiscalização integrada e armazenamento de resíduos', 'Canteiros de obras e pátios industriais que manuseiam combustíveis e óleos lubrificantes devem controlar a emissão de MTR e manter bacias de contenção. Consulte nosso artigo sobre MTR online e gestão de resíduos Classe I perigosos para evitar a geração de novos passivos ambientais.'),
    h2('Protocolos técnicos de amostragem em campo'),
    pLink([
      { text: 'A confiabilidade dos laudos submetidos ao INEMA depende do método empregado em campo. Nossos especialistas utilizam procedimentos padronizados internacionalmente:' },
    ]),
    bullet('Método de baixa vazão: técnica de purga controlada que preserva a integridade de compostos voláteis e evita turbidez excessiva na água subterrânea, com medição em células de fluxo herméticas e sensores multiparâmetros.'),
    bullet('Preservação térmica e cadeia de custódia: transporte das amostras em caixas térmicas com temperatura entre 2ºC e 6ºC e selos invioláveis, o que sustenta a validade das análises inclusive em disputas judiciais.'),
    bullet('Amostragem de vapores do solo: instalação de sondas sob lajes e pisos industriais para verificar a intrusão de gases nocivos nos ambientes de trabalho e edificações fechadas.'),
    h2('Responsabilidade civil objetiva e solidária na legislação brasileira'),
    pLink([
      { text: 'O regime jurídico brasileiro de reparação por passivos ambientais em solo e águas subterrâneas é fundamentado no Art. 14, § 1º da Lei nº 6.938/1981 (Política Nacional do Meio Ambiente). Aplica-se a teoria do risco integral, em que a obrigação de reparar independe de culpa ou dolo. O adquirente de um imóvel contaminado na Bahia responde civilmente pelos custos de remediação, mesmo que a contaminação tenha sido gerada por ocupantes anteriores há décadas (obrigação propter rem). Além disso, o Supremo Tribunal Federal (STF) fixou tese no Tema 999 declarando a imprescritibilidade das ações de reparação civil por danos ambientais.' },
    ]),
    pLink([
      { text: 'Por essa razão, investidores e incorporadoras devem realizar uma investigação confirmatória antes da assinatura das escrituras de compra e venda. Veja os riscos associados no ' },
      { text: 'artigo sobre investigação ambiental na compra de terrenos', link: '/blog/due-diligence-ambiental-compra-terrenos-loteamentos' },
      { text: '.' },
    ]),
    h2('O GAC na desativação e na renovação da Licença de Operação'),
    pLink([
      { text: 'Empresas em processo de encerramento de atividades fabris ou que buscam a ' },
      { text: 'renovação de Licença de Operação (LO)', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: ' na Bahia podem ser solicitadas pelo INEMA a apresentar um plano de desativação e desmobilização das instalações. Ocupações anteriores não documentadas geram responsabilidades solidárias e reduzem o valor dos ativos em processos de fusão e aquisição de empresas.' },
    ]),
    pLink([
      { text: 'A equipe multidisciplinar da Anjos Brandão realiza desde a caracterização hidrogeológica e geofísica até o projeto executivo de remediação, com interlocução junto ao órgão ambiental. ' },
      { text: 'Fale com nossos especialistas em gerenciamento de áreas contaminadas', link: '/#contato' },
      { text: ' para avaliar a situação do seu imóvel.' },
    ]),
  ],
  seo: {
    metaTitle: 'Gerenciamento de áreas contaminadas: guia do GAC no INEMA',
    metaDescription: 'Como funciona o gerenciamento de áreas contaminadas no INEMA segundo a CONAMA 420, da avaliação preliminar à remediação, e quem responde pelo passivo.',
    keywords: [
      'gerenciamento áreas contaminadas bahia inema',
      'investigação confirmatória conama 420',
      'avaliação preliminar passivo ambiental bahia',
      'remediação de solo e água subterrânea inema',
      'poços de monitoramento piezômetros bahia',
      'due diligence ambiental industrial bahia',
      'consultoria ambiental anjos brandão',
    ],
  },
}

// ==========================================
// ARTIGO 23: Licenciamento de Dragagem e Obras Portuárias na Bahia
// ==========================================
export const POST_23 = {
  _id: 'post-23',
  title: 'Dragagem na Bahia depende de licença do INEMA, parecer da Marinha e cessão da SPU',
  slug: 'licenciamento-dragagem-obras-portuarias-inema-bahia',
  excerpt: 'Como funciona o licenciamento de dragagem e obras portuárias no INEMA e na Marinha, com gestão de sedimentos segundo a CONAMA 454 na Bahia.',
  publishedAt: '2026-10-08T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-23-licenciamento-dragagem-obras-portuarias-bahia.webp',
  mainImageAlt: 'Operação de dragagem com navio draga e cortinas de turbidez em terminal portuário na Bahia',
  mainImageCaption: 'Navio draga operando canal de navegação com cortinas flutuantes de turbidez para proteção de corais e manguezais.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0, 3], // Licenciamento Ambiental, Fauna e Flora
  body: [
    pLink([
      { text: 'O ' },
      { text: 'licenciamento dragagem obras portuárias inema', strong: true },
      { text: ' envolve direito ambiental, engenharia costeira e biologia marinha ao mesmo tempo. Com mais de 1.100 km de litoral e abrigando a Baía de Todos os Santos, o estado da Bahia concentra terminais de uso privado (TUPs), estaleiros, portos públicos e marinas turísticas que dependem de dragagens regulares de aprofundamento e manutenção para manter o calado operacional e a segurança da navegação.' },
    ]),
    pLink([
      { text: 'A intervenção na lâmina d’água costeira e a remoção de sedimentos de fundo afetam ecossistemas sensíveis, como manguezais, recifes de coral e bancos de fanerógamas marinhas. Para mitigar esses efeitos, o empreendedor percorre um rito coordenado entre o INEMA, a Capitania dos Portos (Marinha do Brasil), a Secretaria do Patrimônio da União (SPU) e, em casos de competência federal, o IBAMA. As etapas gerais do processo estão no ' },
      { text: 'guia de licenciamento ambiental no INEMA', link: '/blog/guia-licenciamento-ambiental-inema-bahia' },
      { text: '.' },
    ]),
    callout('info', 'Marco regulatório da dragagem: CONAMA nº 454/2012', 'A Resolução CONAMA nº 454/2012 estabelece as diretrizes gerais e os procedimentos referenciais para o gerenciamento do material a ser dragado em águas sob jurisdição nacional, estipulando a caracterização física, química e ecotoxicológica dos sedimentos antes de qualquer destinação.'),
    h2('Classificação e gestão dos sedimentos dragados na Bahia'),
    pLink([
      { text: 'A base técnica do processo de ' },
      { text: 'dragagem bahia CONAMA 454', strong: true },
      { text: ' é o Plano de Amostragem de Sedimentos, cujos resultados são comparados com dois níveis de referência:' },
    ]),
    bullet('Nível 1 (abaixo do limite de alerta): sedimentos com baixos teores de poluentes, compatíveis com disposição controlada em polígonos marinhos de bota-fora licenciados ou com uso benéfico (engordamento de praias e aterros hidráulicos).'),
    bullet('Nível 2 (acima do limite de investigação): sedimentos contaminados por hidrocarbonetos policíclicos aromáticos (HPAs), bifenilas policloradas (PCBs) ou metais pesados provenientes de efluentes industriais históricos. Podem exigir confinamento subaquático em cavas isoladas com geomembrana ou destinação terrestre controlada com MTR.'),
    pLink([
      { text: 'A coleta de testemunhos indeformados de fundo, com amostradores de testemunho contínuo por vibração ou pistão, exige equipe especializada e embarcações regularizadas junto à Marinha. Falhas na coleta ou na preservação das amostras podem levar o corpo técnico do INEMA a invalidar a campanha e pedir nova amostragem, o que atrasa todo o cronograma da dragagem.' },
    ]),
    h2('Competências jurisdicionais: INEMA, SPU e Marinha do Brasil'),
    pLink([
      { text: 'Atrasos em projetos portuários na Bahia muitas vezes decorrem do desalinhamento entre as instituições envolvidas. Cada entidade tem atribuições próprias:' },
    ]),
    bullet('INEMA (órgão ambiental estadual): responsável pela emissão das licenças ambientais (LP, LI e LO), aprovação do EIA/RIMA ou PCA, outorga de lançamento e autorização para supressão em áreas de manguezal ou restinga de domínio estadual.'),
    bullet('Capitania dos Portos / Marinha do Brasil: emite parecer sobre a segurança da navegação, fiscaliza a conformidade com as Normas da Autoridade Marítima (NORMAM 11) e autoriza a movimentação de dragas e batelões.'),
    bullet('Secretaria do Patrimônio da União (SPU): competente para a cessão de uso das águas públicas e terrenos de marinha, fixando a cobrança das taxas de ocupação patrimonial. Como esses atos são independentes, a licença ambiental não substitui o parecer da Marinha, e nenhum dos dois dispensa a cessão da SPU quando a obra ocupa águas públicas ou terrenos de marinha.'),
    h2('Modelagem hidrodinâmica e dispersão de sedimentos'),
    pLink([
      { text: 'Para obter a aprovação da área de bota-fora marinho no INEMA, o empreendedor apresenta estudos de modelagem computacional hidrodinâmica e de transporte de sedimentos (com plataformas como Delft3D, SisBaHiA ou MIKE 21). Esses modelos simulam as correntes de maré, a energia de ondas e o comportamento da pluma de turbidez gerada durante o descarte do material dragado. A simulação deve demonstrar que a fração fina de sedimentos não atingirá recifes de coral protegidos em Áreas de Proteção Ambiental (APAs) nem bancos de mariscos importantes para a pesca local.' },
    ]),
    h2('Programas ambientais exigidos na operação portuária'),
    pLink([
      { text: 'A emissão da Licença de Instalação (LI) e da Licença de Operação (LO) para obras portuárias e dragagens no litoral baiano é condicionada à execução de Programas de Controle Ambiental (PCA) nos meios biótico e físico:' },
    ]),
    bullet('Monitoramento da pluma de sedimento e turbidez: medições em tempo real de turbidez, oxigênio dissolvido e sólidos suspensos na água, com instalação de cortinas flutuantes de turbidez em torno de colônias de corais e berçários estuarinos quando previsto na licença.'),
    bullet('Monitoramento de cetáceos e tartarugas marinhas: afugentamento passivo e observadores de bordo capacitados para paralisar as bombas de sucção da draga na aproximação de baleias-jubarte (Megaptera novaeangliae), golfinhos e quelônios em período reprodutivo.'),
    bullet('Controle de espécies exóticas invasoras (coral-sol): vistorias subaquáticas por mergulhadores científicos nos cascos de dragas e batelões para evitar a dispersão de Tubastraea spp. nos costões rochosos da Baía de Todos os Santos.'),
    bullet('Gestão de efluentes sanitários e oleosos de embarcações: cumprimento da Convenção MARPOL 73/78, que impede o descarte de água de porão sem separador de água e óleo homologado.'),
    callout('alert', 'Intervenção em Áreas de Preservação Permanente (APP) costeiras', 'A implantação de píeres, dolfins de atracação e esteiras transportadoras frequentemente incide sobre faixas marginais de manguezal ou restinga, enquadradas como APP de preservação estrita pela Lei nº 12.651/2012. A supressão só é autorizada mediante comprovação de utilidade pública e ausência de alternativa locacional.'),
    h2('Mitigação de impactos e conectividade ecológica marinha'),
    pLink([
      { text: 'A integração entre engenharia portuária e biologia marinha é necessária para evitar que comunidades pesqueiras tradicionais e o turismo sejam prejudicados pela dispersão de sedimentos. Técnicas como a dragagem por injeção de água (WID) ou o uso de dragas de sucção e arrasto com cabeçotes de baixa turbidez reduzem a dispersão de partículas na coluna d’água. A escolha entre elas depende da granulometria do material, da profundidade e da proximidade de áreas sensíveis.' },
    ]),
    pLink([
      { text: 'Outro componente é o Programa de Compensação da Atividade Pesqueira e Comunicação Social. Durante as campanhas de dragagem, as condicionantes costumam exigir interlocução direta com as Colônias de Pescadores e Marisqueiras (como a Z-1 de Salvador e colônias de Itaparica e Madre de Deus). A demarcação das rotas de descarte e os avisos náuticos emitidos pela Capitania dos Portos evitam danos a redes artesanais e protegem os pontos de pesca de subsistência.' },
    ]),
    pLink([
      { text: 'Medidas compensatórias como o reflorestamento de manguezais e o apoio a projetos de conservação de fauna também integram os programas de sustentabilidade e governança das operadoras portuárias na Bahia. Veja nossos trabalhos de ' },
      { text: 'resgate de fauna e salvamento de flora em obras', link: '/blog/resgate-fauna-supressao-vegetal-requisitos-inema' },
      { text: ' e os procedimentos para ' },
      { text: 'outorga de recursos hídricos superficiais e subterrâneos', link: '/blog/outorga-recursos-hidricos-inema-bahia-captacao' },
      { text: '.' },
    ]),
    pLink([
      { text: 'Para planejar dragagens ou ampliações de terminais na costa baiana, ' },
      { text: 'consulte a equipe técnica da Anjos Brandão', link: '/#contato' },
      { text: ' e avalie as licenças e estudos necessários ao seu projeto.' },
    ]),
  ],
  seo: {
    metaTitle: 'Licenciamento de dragagem e obras portuárias na Bahia: ritos',
    metaDescription: 'Como funciona o licenciamento de dragagem e obras portuárias no INEMA e na Marinha, com gestão de sedimentos segundo a CONAMA 454 na Bahia.',
    keywords: [
      'licenciamento dragagem obras portuárias inema',
      'dragagem bahia conama 454',
      'licenciamento portuário baía de todos os santos',
      'plano de amostragem de sedimentos inema',
      'cortinas de turbidez dragagem',
      'consultoria ambiental portuária salvador',
      'anjos brandão soluções ambientais',
    ],
  },
}

// ==========================================
// ARTIGO 24: Plano de Emergência Individual (PEI) e PAE na Bahia
// ==========================================
export const POST_24 = {
  _id: 'post-24',
  title: 'O PEI da CONAMA 398 é exigido de instalações com risco de derramamento de óleo',
  slug: 'plano-emergencia-individual-pei-pae-bahia-inema',
  excerpt: 'Quando o PEI da CONAMA 398 é exigido, como ele se relaciona com o PAE e o que o INEMA e o Corpo de Bombeiros verificam em planos e simulados na Bahia.',
  publishedAt: '2026-10-09T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-24-plano-emergencia-individual-pei-pae-bahia.webp',
  mainImageAlt: 'Equipe de emergência ambiental realizando simulado prático de contenção de vazamento químico na Bahia',
  mainImageCaption: 'Simulado técnico de resposta a vazamentos químicos com barreiras absorventes e equipe paramentada com EPIs.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [1, 4], // PGRS & Resíduos, ESG & Compliance
  body: [
    pLink([
      { text: 'O ' },
      { text: 'plano de emergência individual pei bahia', strong: true },
      { text: ' e o Plano de Ação de Emergência (PAE) são instrumentos diferentes. O PEI, regulado pela Resolução CONAMA nº 398/2008, é exigido de instalações portuárias, plataformas, dutos, refinarias e instalações similares com risco de derramamento de óleo. Indústrias, mineradoras, canteiros de obras e transportadores de cargas perigosas que não se enquadram nessa lista trabalham, em geral, com o PAE e com os planos exigidos nas condicionantes do licenciamento e pelo Corpo de Bombeiros. Em todos os casos, incidentes como tombamento de carretas com combustíveis, vazamento de óleo em redes de drenagem ou incêndio em depósitos de produtos químicos podem contaminar aquíferos e cursos d’água sob jurisdição do INEMA.' },
    ]),
    pLink([
      { text: 'Empreendimentos que não possuem os planos de emergência aplicáveis ou que deixam de realizar os simulados previstos estão sujeitos às sanções do Decreto Federal nº 6.514/2008 e da Lei de Crimes Ambientais (Lei nº 9.605/1998), além da suspensão ou do cancelamento da sua ' },
      { text: 'Licença de Operação (LO)', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: ' pelo órgão ambiental baiano. A Anjos Brandão elabora os planos de contingência adequados a cada tipo de instalação.' },
    ]),
    callout('info', 'Marco regulatório: Resolução CONAMA nº 398/2008 e normas ABNT', 'A Resolução CONAMA nº 398/2008 dispõe sobre o conteúdo mínimo do Plano de Emergência Individual (PEI) para incidentes de poluição por óleo em águas sob jurisdição nacional, originados em instalações portuárias, plataformas, dutos, refinarias e instalações similares. Para as demais atividades, os planos de emergência seguem as condicionantes do INEMA e as normas do Corpo de Bombeiros Militar da Bahia (CBMBA).'),
    h2('Diferença entre PEI, PAE e PGR'),
    pLink([
      { text: 'A gestão integrada de riscos em canteiros e parques industriais requer a compreensão da função de cada instrumento:' },
    ]),
    bullet('Plano de gerenciamento de riscos (PGR / APR): identifica os perigos, mapeia cenários acidentais e calcula a vulnerabilidade das instalações e comunidades vizinhas antes do início das operações, com matrizes de análise preliminar de perigos e estudos de operabilidade.'),
    bullet('Plano de Ação de Emergência (PAE): focado na resposta no nível das instalações terrestres da empresa, detalhando rotas de fuga, alarmes, brigada de incêndio interna, primeiros socorros e contenção inicial com materiais de primeiro combate.'),
    bullet('Plano de Emergência Individual (PEI): obrigatório, nos termos da CONAMA 398/2008, para instalações portuárias, plataformas, dutos, refinarias e similares com risco de derramamento de óleo em águas sob jurisdição nacional, com dimensionamento formal de recursos de contenção, recolhimento e destinação ambiental. Um terminal portuário que movimenta combustíveis, por exemplo, mantém o PEI para derramamentos de óleo na água e o PAE para as emergências em terra, enquanto uma indústria sem esse enquadramento trabalha com o PGR e o PAE.'),
    h2('Integração com o Corpo de Bombeiros da Bahia (CBMBA) e AVCB'),
    pLink([
      { text: 'O PAE e o PEI devem ser coerentes com o Auto de Vistoria do Corpo de Bombeiros (AVCB) emitido pelo CBMBA. As Instruções Técnicas (ITs) estaduais, em especial a IT-25 (Líquidos Inflamáveis e Combustíveis) e a IT-28 (Manipulação e Armazenamento de Produtos Perigosos), definem os padrões de bacias de contenção secundária, sistemas de dilúvio por espuma e reservatórios de água dedicados ao combate a incêndio. Um plano de emergência incompatível com as especificações do CBMBA tende a gerar exigências do INEMA na renovação da licença.' },
    ]),
    h2('Conteúdo técnico do PAE e do PEI'),
    pLink([
      { text: 'Um ' },
      { text: 'PAE produtos perigosos canteiro obra', strong: true },
      { text: ' apresentado ao INEMA e compatível com as exigências do CBMBA costuma contemplar os seguintes capítulos:' },
    ]),
    bullet('1. Identificação da instalação e caracterização das cargas: inventário químico atualizado com fichas FDS (antiga FISPQ) em conformidade com o GHS e a NBR 14725 para cada substância manuseada no canteiro ou indústria.'),
    bullet('2. Cenários acidentais e modelagem de dispersão: simulação hidrodinâmica e atmosférica de dispersão de poluentes em caso de vazamento súbito (cenário acidental de maior gravidade) e de vazamento crônico em canais de drenagem pluvial.'),
    bullet('3. Matriz de notificação e fluxograma de comunicação: lista de acionamento com escalonamento de responsáveis em até 2 horas para INEMA, Defesa Civil, Polícia Rodoviária Federal e Estadual e órgãos de saúde pública.'),
    bullet('4. Dimensionamento de recursos materiais e humanos: kits de mitigação (barreiras absorventes sintéticas, turfa orgânica biodegradável, mantas oleofílicas, bombas de transferência pneumáticas antideflagrantes e EPIs nível A, B e C).'),
    bullet('5. Procedimentos de descontaminação e destinação de resíduos: logística reversa e incineração ou coprocessamento dos resíduos perigosos gerados no combate, com emissão de MTR Online no SINIR.'),
    callout('alert', 'Simulados práticos de emergência', 'O documento arquivado não basta. As condicionantes da licença e as normas de segurança do trabalho costumam exigir no mínimo um simulado prático anual, com registro em ata, fotos georreferenciadas, cronometragem do tempo de resposta e relatório de lições aprendidas.'),
    h2('Etapas de execução do simulado prático de emergência'),
    pLink([
      { text: 'Para que o simulado sirva como evidência perante os fiscais ambientais e auditores do INEMA, ele deve seguir uma sequência definida em campo:' },
    ]),
    bullet('Alinhamento preliminar de segurança: reunião com a brigada de emergência, operadores de máquinas e equipes de apoio operacional.'),
    bullet('Disparo do alarme e acionamento da cadeia de comando: teste real de sirenes, comunicação via rádio e evacuação ordenada dos postos de trabalho.'),
    bullet('Confinamento e bloqueio de drenagens: instalação de barreiras absorventes nas canaletas pluviais para impedir que o produto químico atinja corpos hídricos vizinhos.'),
    bullet('Neutralização e recolhimento: aplicação de agentes neutralizantes e aspiração do produto derramado para tambores homologados pelo INMETRO.'),
    bullet('Avaliação pós-simulado e relatório de desempenho: compilação dos tempos de resposta, identificação de pontos de melhoria de comunicação e plano de ação corretivo.'),
    h2('Planos de auxílio mútuo (PAM) nos polos industriais da Bahia'),
    pLink([
      { text: 'Em complexos como o Polo Industrial de Camaçari, o Centro Industrial de Aratu (CIA) e a região portuária de Candeias e Madre de Deus, a adesão ao Plano de Auxílio Mútuo (PAM) é recomendada e, em alguns casos, exigida nas condicionantes de licença ambiental. O PAM permite que empresas vizinhas compartilhem viaturas de combate, ambulâncias e estoques de espuma e barreiras de contenção em ocorrências de grande porte, o que reduz o tempo de resposta e limita a propagação de um acidente para as instalações vizinhas.' },
    ]),
    h2('Logística reversa e descarte dos resíduos pós-acidente'),
    pLink([
      { text: 'O material utilizado na contenção de um vazamento, a exemplo de barreiras saturadas de óleo, solo contaminado retirado da cava e EPIs descartáveis, é classificado como Resíduo Classe I (Perigoso) segundo a ABNT NBR 10004. O transporte e a destinação final desse material devem ser registrados no SINIR e no MTR Online. Veja mais no ' },
      { text: 'guia de logística reversa e DMR no SINIR', link: '/blog/logistica-reversa-dmr-sinir-residuos-bahia' },
      { text: ' e no ' },
      { text: 'artigo sobre MTR online e gestão de resíduos Classe I', link: '/blog/mtr-online-gestao-residuos-perigosos-classe-1' },
      { text: '.' },
    ]),
    pLink([
      { text: 'A Anjos Brandão elabora PEI e PAE, treina brigadas e conduz simulados em todo o estado da Bahia. ' },
      { text: 'Solicite uma proposta técnica de elaboração ou revisão de PEI', link: '/#contato' },
      { text: ' ou do plano de emergência aplicável à sua operação.' },
    ]),
  ],
  seo: {
    metaTitle: 'Plano de Emergência Individual (PEI): ritos e exigências',
    metaDescription: 'Quando o PEI da CONAMA 398 é exigido, como ele se relaciona com o PAE e o que o INEMA e o Corpo de Bombeiros verificam em planos e simulados na Bahia.',
    keywords: [
      'plano de emergência individual pei bahia',
      'pae produtos perigosos canteiro obra',
      'plano de ação emergência inema',
      'conama 398 simulação emergência bahia',
      'kit de mitigação vazamento químico',
      'consultoria ambiental bahia acidentes',
      'anjos brandão engenharia ambiental',
    ],
  },
}

// ==========================================
// ARTIGO 25: Licença Unificada (LU) e RAP no INEMA
// ==========================================
export const POST_25 = {
  _id: 'post-25',
  title: 'A Licença Unificada reúne localização, instalação e operação em um só ato',
  slug: 'licenca-unificada-lu-rap-inema-bahia-prazos',
  excerpt: 'Quando a Licença Unificada (LU) pode ser solicitada no INEMA, como funciona o enquadramento por classe e o que o RAP precisa conter na Bahia.',
  publishedAt: '2026-10-10T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-25-licenca-unificada-lu-rap-inema-bahia.webp',
  mainImageAlt: 'Vista panorâmica de moderno complexo industrial sustentável licenciado com Licença Unificada na Bahia',
  mainImageCaption: 'Complexo logístico e industrial com estação de tratamento de efluentes e painéis solares em Camaçari.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0, 4], // Licenciamento Ambiental, ESG & Compliance
  body: [
    pLink([
      { text: 'A ' },
      { text: 'licença unificada lu inema bahia', strong: true },
      { text: ' é uma alternativa ao rito trifásico tradicional (Licença Prévia, de Instalação e de Operação) para empreendimentos que se enquadram nos critérios da legislação baiana. Prevista na Lei Estadual nº 10.431/2006 e no Regulamento da Lei de Meio Ambiente (Decreto Estadual nº 14.024/2012), a LU reúne em um único ato administrativo a aprovação da localização, da concepção do projeto e a autorização para implantação e operação de atividades de menor e médio impacto. Em vez de três análises sucessivas, o órgão examina o empreendimento uma única vez, com base em um estudo que precisa cobrir todas essas fases.' },
    ]),
    pLink([
      { text: 'Por outro lado, enquadrar equivocadamente o porte ou apresentar estudos incompletos no Sistema Estadual de Informações Ambientais e Recursos Hídricos (SEIA) pode levar ao indeferimento do processo ou ao reenquadramento para o rito convencional, com perda do tempo já investido. A aprovação depende de um ' },
      { text: 'relatório ambiental preliminar rap bahia', strong: true },
      { text: ' tecnicamente consistente e sem inconsistências locacionais. Veja como esse processo se organiza no ' },
      { text: 'guia de licenciamento ambiental no INEMA', link: '/blog/guia-licenciamento-ambiental-inema-bahia' },
      { text: '.' },
    ]),
    callout('info', 'Critérios de enquadramento da Licença Unificada (LU)', 'Na Bahia, a LU pode ser concedida para empreendimentos de Classes 2, 3 e determinadas atividades de Classe 4 conforme a matriz de Porte x Potencial Poluidor estabelecida pelo CEPRAM, desde que a implantação e operação ocorram em etapas integradas sem necessidade de testes de longa duração.'),
    h2('Diferença entre rito trifásico, LU e Licença por Adesão e Compromisso (LAC)'),
    pLink([
      { text: 'Para decidir a rota regulatória, o empreendedor deve comparar os três ritos previstos pela legislação ambiental baiana:' },
    ]),
    bullet('Rito trifásico convencional (LP + LI + LO): obrigatório para grandes projetos de infraestrutura, mineração de grande porte e indústrias de Classe 5 e 6 (alto impacto). Exige EIA/RIMA ou RCA/PCA e, conforme o caso, audiências públicas, com uma análise para cada fase do empreendimento.'),
    bullet('Licença Unificada (LU): indicada para indústrias de transformação, galpões logísticos, usinas de menor porte e parcelamentos de solo urbanos que atendam aos limites de classe do CEPRAM. A tramitação tende a ser mais curta que a do rito trifásico, desde que o RAP esteja completo e coerente com a documentação do processo.'),
    bullet('Licença por Adesão e Compromisso (LAC): modalidade eletrônica e autodeclaratória restrita a atividades de baixo potencial poluidor (Classe 1 e certas de Classe 2), emitida eletronicamente via SEIA e sujeita a fiscalização posterior e auditoria.'),
    h2('Matriz de porte e potencial poluidor no Decreto nº 14.024/2012'),
    pLink([
      { text: 'O enquadramento no SEIA depende do cruzamento de duas variáveis fixadas pelo Conselho Estadual do Meio Ambiente (CEPRAM): o Porte do empreendimento (definido por área construída, número de funcionários, capacidade instalada ou produção diária) e o Potencial Poluidor/Degradador (PPD: Pequeno, Médio ou Alto, ponderando a carga de efluentes, resíduos e emissões atmosféricas). Essa combinação resulta em seis classes de empreendimentos (Classe 1 a Classe 6). As Classes 2 e 3 são as que mais se beneficiam da Licença Unificada, porque normalmente dispensam EIA/RIMA e permitem planejar com mais antecedência o financiamento e o início das obras civis. Um erro comum é declarar o porte com base em apenas uma das grandezas, como a área construída, quando a atividade é enquadrada por capacidade instalada ou produção diária. Por isso, antes do protocolo, convém conferir no regulamento qual parâmetro rege a atividade e documentar os números declarados.' },
    ]),
    h2('O papel do relatório ambiental preliminar (RAP) e do EAS'),
    pLink([
      { text: 'O ' },
      { text: 'Relatório Ambiental Preliminar (RAP)', strong: true },
      { text: ' e o Estudo Ambiental Simplificado (EAS) são os documentos técnicos que instruem o requerimento da LU perante o INEMA. Um RAP bem instruído deve cobrir:' },
    ]),
    bullet('Diagnóstico ambiental multidisciplinar: caracterização concisa do meio físico (geologia, relevo, hidrologia e bacia hidrográfica), meio biótico (vegetação e fauna remanescente) e meio socioeconômico regional.'),
    bullet('Projeto de controle de poluição ambiental: memória de cálculo dos sistemas de controle de emissões atmosféricas, tratamento de efluentes sanitários e industriais (ETE) e bacias de amortecimento de drenagem pluvial.'),
    bullet('Plano de gerenciamento de resíduos sólidos (PGRS): descrição completa da segregação, baias de armazenamento, transporte e destinação final de resíduos com base no nosso ' + 'guia de PGRS na construção e indústria' + '.', '/blog/pgrs-construcao-civil-reducao-custos-conformidade'),
    bullet('Análise de risco e medidas mitigadoras: relação dos impactos gerados na fase de obras e na operação, correlacionados às respectivas medidas mitigadoras.'),
    h2('Como evitar pendências e notificações no SEIA'),
    pLink([
      { text: 'Boa parte dos atrasos na tramitação da Licença Unificada ocorre por erros cadastrais e falta de certidões preliminares no SEIA. Para reduzir o risco de exigências complementares, nossa equipe adota um roteiro de verificação prévia:' },
    ]),
    bullet('Certidão de uso e ocupação do solo municipal: documento emitido pela Prefeitura local atestando que o empreendimento é compatível com o Plano Diretor Urbano (PDDU) e zoneamento municipal.'),
    bullet('Dispensa de outorga ou portaria de outorga hídrica: comprovação de abastecimento público pela EMBASA ou portaria de outorga de poço tubular emitida pelo INEMA para o volume de água demandado na operação.'),
    bullet('Declaração de inexigibilidade de ASV ou projeto de supressão: se o terreno demandar corte de árvores, o processo de ASV deve ser instruído em paralelo para não travar a emissão da LU.'),
    h2('Controle de efluentes e declaração periódica de carga poluidora'),
    pLink([
      { text: 'Para indústrias que operam com Licença Unificada na Bahia, a manutenção da conformidade exige o cumprimento da Resolução CONAMA nº 430/2011 e das resoluções do CEPRAM referentes ao lançamento de efluentes tratados. O empreendedor deve manter a rotina de automonitoramento com os parâmetros e a frequência fixados na licença, apresentando anualmente a Declaração de Carga Poluidora no SEIA. Falhas ou omissões nesses laudos podem resultar em autos de infração, multas e suspensão da licença.' },
    ]),
    callout('alert', 'Atenção às condicionantes da Licença Unificada', 'A concessão da LU autoriza a operação do empreendimento, mas vincula o titular a condicionantes de entrega periódica de laudos de efluentes, monitoramento de ruído e outorga hídrica. O descumprimento pode levar à suspensão ou ao cancelamento da licença.'),
    h2('Efeitos do rito unificado no cronograma do empreendimento'),
    pLink([
      { text: 'Concentrar o licenciamento em uma única análise permite planejar com mais segurança a mobilização do canteiro e o início da operação, além de facilitar a comprovação de regularidade perante fundos de investimento e conselhos de administração que acompanham metas de ' },
      { text: 'governança e conformidade ESG na Bahia', link: '/blog/governanca-esg-mitigacao-riscos-ambientais' },
      { text: '. A LU também simplifica a prestação de contas a fornecedores e instituições financeiras que exigem comprovação de regularidade ambiental para liberar crédito.' },
    ]),
    pLink([
      { text: 'A Anjos Brandão faz o estudo de enquadramento prévio, acompanha a interlocução técnica com o INEMA e elabora o RAP. ' },
      { text: 'Entre em contato para avaliar se o seu empreendimento pode seguir pela Licença Unificada', link: '/#contato' },
      { text: '.' },
    ]),
  ],
  seo: {
    metaTitle: 'Licença Unificada (LU) no INEMA: enquadramento e RAP',
    metaDescription: 'Quando a Licença Unificada (LU) pode ser solicitada no INEMA, como funciona o enquadramento por classe e o que o RAP precisa conter na Bahia.',
    keywords: [
      'licença unificada lu inema bahia',
      'relatório ambiental preliminar rap bahia',
      'rito simplificado licenciamento bahia',
      'estudo ambiental simplificado eas inema',
      'licença por adesão compromisso lac bahia',
      'consultoria ambiental para indústrias bahia',
      'anjos brandão engenharia ambiental',
    ],
  },
}
