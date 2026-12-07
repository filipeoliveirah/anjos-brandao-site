import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'



// ==========================================
// ARTIGO 46: STF, ADI 6.528, dispensa de alvará para baixo risco (Lei 13.874/2019) e licenciamento ambiental na Bahia
// ==========================================
export const POST_46 = {
  _id: 'post-46',
  title: 'STF mantém dispensa de alvará para atividade de baixo risco, e a licença ambiental segue exigida no INEMA e nos municípios',
  slug: 'stf-adi-6528-dispensa-alvara-baixo-risco-licenciamento-ambiental-bahia',
  excerpt: 'Na ADI 6.528, o STF validou a dispensa de alvará da Lei 13.874/2019 para baixo risco. Veja por que a licença ambiental continua exigida na Bahia.',
  publishedAt: '2026-12-07T13:00:00Z',
  estimatedReadTime: 11,
  featured: false,
  mainImageUrl: '/images/blog/post-46-stf-adi-6528-dispensa-alvara-baixo-risco-licenciamento-ambiental-bahia.webp',
  mainImageAlt: 'Imagem ilustrativa de pequeno imóvel comercial de esquina com portas de enrolar, numa rua arborizada, com galpões industriais ao fundo',
  mainImageCaption: 'A dispensa de alvará depende da classificação de risco por CNAE, e a licença ambiental depende do enquadramento por tipologia, porte e potencial poluidor.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0], // Licenciamento Ambiental
  body: [
    pLink([
      { text: 'Em 2 de dezembro de 2026, o Supremo Tribunal Federal (STF) declarou constitucional a ' },
      { text: 'dispensa de alvará para atividade de baixo risco', strong: true },
      { text: ' prevista na Lei nº 13.874/2019, a Lei da Liberdade Econômica. Por maioria, o Plenário julgou improcedente a Ação Direta de Inconstitucionalidade (ADI) 6.528 e manteve os dispositivos que tratam da dispensa de atos públicos de liberação para baixo risco, da aprovação tácita de pedidos e do limite às compensações urbanísticas. Segundo notícia do STF do mesmo dia, prevaleceu o entendimento de que essas medidas de simplificação não se aplicam ao licenciamento ambiental.' },
    ]),
    pLink([
      { text: 'O julgamento foi noticiado em 2 de dezembro de 2026 pelo g1 e pela revista Consultor Jurídico (Conjur). A fonte primária é a ' },
      { text: 'notícia oficial do STF', link: 'https://noticias.stf.jus.br/postsnoticias/stf-valida-regras-da-lei-de-liberdade-economica-para-atividades-de-baixo-risco/' },
      { text: ', e o resultado consta da ' },
      { text: 'página da ADI 6.528 no portal do tribunal', link: 'https://portal.stf.jus.br/processos/detalhe.asp?incidente=5972781' },
      { text: '. Para a empresa na Bahia, a decisão não muda a lista de atividades que dependem de licença do INEMA ou da prefeitura: dispensa de alvará e licenciamento ambiental continuam sendo verificações separadas.' },
    ]),
    callout('info', 'O que o STF decidiu na ADI 6.528', 'Resultado: pedido julgado improcedente, por maioria, nos termos do voto do relator, ministro Cristiano Zanin. Dispositivos declarados constitucionais: art. 3º, incisos I, IX e XI, alínea d, e § 1º da Lei nº 13.874/2019. Vencidos: ministros Flávio Dino, Cármen Lúcia e Edson Fachin. A ata de julgamento foi publicada no DJe de 4 de dezembro de 2026. Até 7 de dezembro, o acórdão não havia sido publicado e o andamento do processo não registrava embargos.'),
    h2('O que foi julgado na ADI 6.528'),
    pLink([
      { text: 'A ação foi protocolada em agosto de 2020 pelo Partido Socialista Brasileiro (PSB) contra os dispositivos da Lei da Liberdade Econômica que dispensam autorizações prévias para atividades de baixo risco e permitem a aprovação tácita de pedidos quando o poder público não responde no prazo, além do dispositivo que proíbe exigir, no direito urbanístico, compensações para áreas não afetadas diretamente pelo empreendimento. Segundo o STF, o autor sustentava que essas normas enfraquecem o controle ambiental e os direitos territoriais de povos indígenas, quilombolas e comunidades tradicionais.' },
    ]),
    pLink([
      { text: 'O julgamento começou no plenário virtual em setembro de 2026 e foi levado ao plenário presencial por destaque do ministro Flávio Dino. Na sessão de 2 de dezembro, o relator foi acompanhado pelos ministros André Mendonça, Nunes Marques, Alexandre de Moraes, Luiz Fux e Dias Toffoli.' },
    ]),
    pLink([
      { text: 'O g1 registrou a frase do relator: “A dispensa alcança apenas atividade de baixo risco, definidas em ato técnico do competente e sujeitas a fiscalização repressiva”. De acordo com o Conjur, o relator citou como exemplos salões de beleza, chaveiros e escolas de dança, música e idiomas, e disse que o baixo risco não afasta a responsabilização por danos ambientais.' },
    ]),
    h2('O que a decisão diz sobre o licenciamento ambiental'),
    pLink([
      { text: 'A notícia do STF diz que o relator considerou que as medidas não se aplicam ao licenciamento ambiental nem afastam a proteção constitucional garantida a povos indígenas, quilombolas e demais comunidades tradicionais. Sobre a aprovação tácita, o relator lembrou que a legislação já veda expressamente a licença ambiental automática, que a liberação por decurso de prazo é exceção e não vale quando houver proibição em lei, e que a regra não se aplica a procedimentos que dependam da manifestação dos órgãos de proteção a esses povos.' },
    ]),
    pLink([
      { text: 'Segundo o g1, o ministro Edson Fachin propôs uma interpretação conforme para deixar expresso que a dispensa de atos de liberação para baixo risco não alcança os atos exigidos pela legislação ambiental ou de proteção dos povos indígenas e comunidades tradicionais. O ministro Flávio Dino incorporou a proposta ao seu voto, e os três ministros ficaram vencidos. Por isso, o resultado publicado declara a constitucionalidade dos dispositivos sem ressalva escrita sobre meio ambiente, e a certidão de julgamento não registra tese. A exclusão do licenciamento ambiental está nos fundamentos do voto do relator, cuja redação exata só será conhecida com o acórdão.' },
    ]),
    h2('O que é ato público de liberação'),
    pLink([
      { text: 'O § 6º do art. 1º da Lei nº 13.874/2019 define como atos públicos de liberação a licença, a autorização, a concessão, a inscrição, a permissão, o alvará, o cadastro, o credenciamento, o estudo, o plano, o registro e os demais atos exigidos, sob qualquer denominação, como condição para o exercício de atividade econômica, inclusive para instalação, construção, operação e funcionamento. A definição é ampla e, em tese, inclui a licença ambiental. Por isso a leitura do relator importa: segundo o STF, a simplificação não se aplica ao licenciamento ambiental.' },
    ]),
    pLink([
      { text: 'O direito previsto no art. 3º, inciso I, tem duas condições. A atividade precisa ser de baixo risco e precisa usar exclusivamente propriedade privada própria ou de terceiros que consintam com o uso. O § 2º do mesmo artigo estabelece que a fiscalização desse direito é feita depois, de ofício ou a partir de denúncia.' },
    ]),
    h2('Quem classifica o risco: União, Estado e município'),
    pLink([
      { text: 'O § 1º do art. 3º, também mantido pelo STF, organiza a classificação de baixo risco em camadas. Ato do Poder Executivo federal define a classificação a ser observada na ausência de legislação estadual, distrital ou municipal específica. Sem esse ato federal, aplica-se resolução do CGSIM, o comitê gestor da Redesim. Quando o Estado ou o município tem norma própria, ela prevalece.' },
    ]),
    pLink([
      { text: 'O Decreto nº 10.178/2019 regulamenta a classificação. O art. 3º prevê três níveis: nível I, para risco leve, irrelevante ou inexistente; nível II, para risco moderado; e nível III, para risco alto. Pelo art. 8º, a atividade de nível I dispensa a solicitação de qualquer ato público de liberação, e pelo art. 9º a de nível II segue procedimento simplificado. O capítulo da classificação vale para Estados e municípios só como norma subsidiária, na falta de legislação própria (art. 1º, § 1º, I).' },
    ]),
    pLink([
      { text: 'O art. 3º, § 2º, II, do decreto permite enquadrar a mesma atividade em níveis distintos de risco quando ela depende de dois ou mais atos públicos de liberação, e nesse caso o enquadramento é feito por ato. O risco que dispensa o alvará de funcionamento não decide, por si, o risco ambiental.' },
    ]),
    pLink([
      { text: 'Salvador seguiu essa lógica. O Decreto Municipal nº 32.636/2020 estabelece a classificação de risco das atividades econômicas no município e, no art. 6º, só dispensa o ato público de liberação quando a atividade se qualifica, simultaneamente, como de baixo risco A quanto à segurança sanitária, ambiental, de prevenção contra incêndio e pânico, de ambiente de trabalho e econômica. Outros municípios baianos têm decretos próprios, consultados pelo código CNAE.' },
    ]),
    h2('Classificação de risco não substitui o enquadramento ambiental'),
    pLink([
      { text: 'A Lei Complementar nº 140/2011 define quem licencia. O art. 8º, XIV, atribui aos Estados o licenciamento das atividades efetiva ou potencialmente poluidoras, ressalvadas as competências da União e dos municípios. O art. 9º, XIV, a, atribui aos municípios o licenciamento das atividades de impacto ambiental de âmbito local, conforme a tipologia definida pelo Conselho Estadual de Meio Ambiente, considerados porte, potencial poluidor e natureza da atividade.' },
    ]),
    pLink([
      { text: 'Na Bahia, o art. 42 da Lei Estadual nº 10.431/2006 exige prévio licenciamento para atividades que utilizem recursos ambientais ou possam causar degradação, e o art. 44 manda considerar natureza, porte e potencial poluidor. O Decreto Estadual nº 14.024/2012 aplica esses critérios: pelo art. 108, as atividades sujeitas a licenciamento seguem a lista do Anexo IV, com critérios conjugados de potencial poluidor e porte; o art. 109 distribui o enquadramento em seis classes, da Classe 1 (pequeno porte e pequeno potencial poluidor) à Classe 6 (grande porte e alto potencial poluidor); e o art. 111 manda enquadrar pela maior classe quando o empreendimento reúne mais de uma tipologia. Para o impacto local, a Resolução CEPRAM nº 4.579/2018 traz a tabela de tipologia, porte e potencial poluidor das atividades licenciadas pelos municípios. O caminho completo está no ' },
      { text: 'guia de licenciamento ambiental no INEMA', link: '/blog/guia-licenciamento-ambiental-inema-bahia' },
      { text: ' e no artigo sobre ' },
      { text: 'licenciamento ambiental municipal em Salvador e na RMS', link: '/blog/licenciamento-ambiental-municipal-app-urbana-salvador-rms' },
      { text: '.' },
    ]),
    pLink([
      { text: 'O mesmo decreto estadual tem a figura mais próxima da dispensa para baixo risco. O art. 98-A diz que as atividades do Anexo VIII, em razão do porte ou da natureza, não são consideradas potencialmente degradadoras e ficam submetidas ao Cadastro de Empreendimentos e Atividades não sujeitos ao Licenciamento Ambiental, no SEIA. O § 1º esclarece que o cadastro não isenta a empresa da outorga de uso de recursos hídricos, da autorização de supressão de vegetação nativa e dos demais atos associados, e o § 2º mantém a fiscalização e as sanções da Lei nº 10.431/2006.' },
    ]),
    pLink([
      { text: 'A Lei nº 15.190/2025, a Lei Geral do Licenciamento Ambiental, em vigor desde o fim da vacância de 180 dias, segue a mesma linha. O § 1º do art. 4º manda os entes federativos definirem as tipologias sujeitas a licenciamento, respeitada a Lei Complementar nº 140/2011, e o art. 8º, III, dispensa do licenciamento as atividades fora dessas listas, sem prejuízo das demais licenças, outorgas e autorizações. O art. 18, § 1º, determina que o enquadramento considere localização, natureza, porte e potencial poluidor. Os pontos da lei questionados no STF estão no artigo sobre a ' },
      { text: 'Lei Geral do Licenciamento e as ações no STF', link: '/blog/lei-geral-licenciamento-15190-stf-adi-empresas-bahia' },
      { text: '.' },
    ]),
    pLink([
      { text: 'São duas perguntas diferentes. A classificação de risco responde, a partir do CNAE, se a atividade precisa de alvará e de outros atos de funcionamento. O enquadramento ambiental responde, a partir de tipologia, porte, potencial poluidor e localização, se a atividade precisa de licença, autorização ou cadastro ambiental. Uma atividade pode estar dispensada de alvará municipal e, ainda assim, constar do Anexo IV do Decreto Estadual nº 14.024/2012 ou da lista de impacto local do município.' },
    ]),
    h2('Aprovação tácita não gera licença ambiental'),
    pLink([
      { text: 'O inciso IX do art. 3º da Lei nº 13.874/2019, também mantido, garante que, apresentados todos os elementos do pedido, o silêncio da autoridade após o prazo importa aprovação tácita, ressalvadas as hipóteses vedadas em lei. Pelo § 5º do art. 1º, essa regra só alcança Estados e municípios quando o ato for derivado ou delegado por lei federal ou quando o próprio ente decidir se vincular a ela.' },
    ]),
    pLink([
      { text: 'No licenciamento ambiental, a vedação é expressa. O art. 14, § 3º, da Lei Complementar nº 140/2011 diz que o decurso dos prazos de licenciamento, sem a emissão da licença, não implica emissão tácita nem autoriza a prática de ato que dela dependa ou decorra, e apenas instaura a competência supletiva do art. 15. O art. 47, § 3º, da Lei nº 15.190/2025 repete a regra. O Decreto nº 10.178/2019, no art. 10, § 3º, IV e V, também exclui da aprovação tácita o licenciamento em competência supletiva e as atividades com impacto significativo ao meio ambiente. Segundo o Conjur, o relator acrescentou que o prazo só corre com a documentação completa, inclusive manifestações da Funai ou da Fundação Cultural Palmares quando exigidas.' },
    ]),
    h2('O que checar antes de operar sem alvará'),
    pLink([
      { text: 'Na dispensa de alvará, nenhum órgão confere a classificação antes do início da atividade, e a fiscalização confere depois. Antes de abrir ou ampliar uma atividade na Bahia contando com ela, verifique:' },
    ]),
    bullet('A classificação de cada CNAE do estabelecimento na norma do município. Na falta de norma municipal ou estadual, vale a classificação federal.'),
    bullet('Se a classificação municipal exige baixo risco também no aspecto ambiental, como faz o art. 6º do Decreto nº 32.636/2020, de Salvador.'),
    bullet('Se a tipologia aparece no Anexo IV do Decreto Estadual nº 14.024/2012 ou na lista de impacto local do município, com o porte do empreendimento.'),
    bullet('Se a atividade está no Anexo VIII do decreto estadual e, nesse caso, se o cadastro no SEIA foi feito.'),
    bullet('Se há captação de água, lançamento de efluentes, supressão de vegetação ou intervenção em área de preservação permanente, que têm autorização própria.'),
    bullet('Se o imóvel está em unidade de conservação, zona de amortecimento ou área de comunidade tradicional, situações que podem mudar o ente licenciador ou exigir a manifestação de outros órgãos.'),
    bullet('Se o imóvel é próprio ou cedido com consentimento, condição do art. 3º, I, da Lei nº 13.874/2019, e se o uso é permitido pelo zoneamento.'),
    bullet('Se há parecer técnico ou consulta ao órgão ambiental arquivada, com a justificativa do enquadramento.'),
    pLink([
      { text: 'Para a água, veja o roteiro de ' },
      { text: 'outorga de recursos hídricos no INEMA', link: '/blog/outorga-recursos-hidricos-inema-bahia-captacao' },
      { text: '. Para protocolos no INEMA, a Portaria INEMA nº 35.647/2026 suspendeu os prazos do instituto por 27 dias corridos a partir de 7 de dezembro de 2026, por causa da parada do ' },
      { text: 'SEIA', link: '/blog/seia-suspenso-novo-seia-prazos-licencas-inema' },
      { text: '.' },
    ]),
    callout('alert', 'A dispensa de alvará não afasta a fiscalização', 'Pelo § 2º do art. 3º da Lei nº 13.874/2019, a fiscalização da atividade de baixo risco ocorre depois, de ofício ou por denúncia. Segundo o g1, o relator afirmou que quem obtém deferimento pelo silêncio fica na mesma posição de quem teve aprovação expressa, sujeito à fiscalização, à autotutela administrativa e à responsabilidade civil objetiva por dano ambiental. Uma atividade que deveria ter licença e opera só com base na dispensa de alvará está irregular perante o órgão ambiental.'),
    h3('Enquadramento ambiental antes de abrir as portas'),
    pLink([
      { text: 'A Anjos Brandão confere o enquadramento da atividade no Decreto Estadual nº 14.024/2012 e nas listas municipais de impacto local, identifica outorgas, autorizações de supressão e cadastros associados e conduz o licenciamento no INEMA e nas prefeituras da Bahia. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' e confirme se a sua atividade está dispensada de alvará, de licença ou de nenhum dos dois.' },
    ]),
  ],
  seo: {
    metaTitle: 'ADI 6.528: dispensa de alvará não afasta licença ambiental',
    metaDescription: 'Na ADI 6.528, o STF validou a dispensa de alvará para baixo risco. Veja o que é ato de liberação, como cruzar risco e enquadramento no INEMA e o que checar.',
    keywords: [
      'adi 6528 stf',
      'dispensa de alvará baixo risco',
      'lei da liberdade econômica licenciamento ambiental',
      'ato público de liberação',
      'classificação de risco decreto 10.178',
      'enquadramento ambiental inema',
      'licenciamento ambiental bahia',
    ],
  },
}



// ==========================================
// ARTIGO 47: Porto Seguro regulamenta a Licença por Adesão e Compromisso (LAC), Portaria SEMAC 006/2026
// ==========================================
export const POST_47 = {
  _id: 'post-47',
  title: 'Porto Seguro regulamenta a licença por adesão e compromisso (LAC) na Portaria SEMAC 006/2026',
  slug: 'porto-seguro-lac-licenca-adesao-compromisso-semac-006-2026',
  excerpt: 'A Portaria SEMAC 006/2026 levou a LAC ao licenciamento de Porto Seguro. Veja quem pode aderir, as vedações, os riscos e o que preparar antes do pedido.',
  publishedAt: '2026-12-07T13:00:00Z',
  estimatedReadTime: 11,
  featured: false,
  mainImageUrl: '/images/blog/post-47-porto-seguro-lac-licenca-adesao-compromisso-semac-006-2026.webp',
  mainImageAlt: 'Imagem ilustrativa de vista aérea de falésias com vegetação de restinga e coqueiros junto ao mar, ao lado de terreno em terraplenagem para loteamento',
  mainImageCaption: 'Na LAC, o empreendedor declara que o projeto atende aos requisitos legais e às condicionantes fixadas pela SEMAC, e a verificação pelo município ocorre depois da emissão.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0], // Licenciamento Ambiental
  body: [
    pLink([
      { text: 'A ' },
      { text: 'Licença por Adesão e Compromisso (LAC) em Porto Seguro', strong: true },
      { text: ' tem regras próprias desde 27 de outubro de 2026. Nessa data, a Edição 11.283 do Diário Oficial do Município publicou a ' },
      { text: 'Portaria SEMAC nº 006/2026', link: 'https://doem.org.br/ba/portoseguro/arquivos/download/662631b0816ab292d7f95daa3ea378a2/PORTARIA_SEMAC_006_2026.pdf' },
      { text: ', assinada em 26 de outubro pela Secretaria Municipal de Meio Ambiente e Causa Animal (SEMAC). A portaria fixa critérios, procedimentos e modalidades para o licenciamento ambiental de competência do município e adapta o Código Municipal de Meio Ambiente às normas gerais da Lei nº 15.190/2025, a Lei Geral do Licenciamento Ambiental. Pelo art. 54, entrou em vigor na data da publicação.' },
    ]),
    pLink([
      { text: 'O tema ganhou repercussão com a reportagem ' },
      { text: 'Licenciamento ambiental em Porto Seguro passa a prever licença sem análise técnica prévia', link: 'https://oeco.org.br/reportagens/licenciamento-ambiental-em-porto-seguro-passa-a-prever-licenca-sem-analise-tecnica-previa' },
      { text: ', de Karina Cassimiro, publicada pelo ((o))eco em 3 de dezembro de 2026. Segundo a reportagem, um mês após a publicação nenhum pedido de LAC havia sido registrado. Este artigo segue o texto oficial da portaria e explica o que muda para condomínios, loteamentos, comércio e turismo no município.' },
    ]),
    callout('info', 'O que a Portaria SEMAC 006/2026 prevê para a LAC', 'A LAC vale para empreendimentos das Classes 1, 2 e 3, com tipologia previamente admitida pela SEMAC e atendimento simultâneo dos requisitos do art. 22 da Lei nº 15.190/2025. O pedido leva estudo ambiental simplificado com responsabilidade técnica e declaração de adesão e compromisso. As condicionantes são fixadas antes pela SEMAC, e a emissão não impede fiscalização posterior. Onze situações vedam a LAC, entre elas supressão de vegetação nativa que dependa de autorização e unidade de conservação, salvo APA.'),
    h2('O que é a LAC na Lei Geral do Licenciamento Ambiental'),
    pLink([
      { text: 'A Lei nº 15.190/2025 define a LAC, no art. 3º, XXVII, como a licença que atesta a viabilidade da instalação, da ampliação e da operação de uma atividade mediante declaração de adesão e compromisso do empreendedor com requisitos estabelecidos antes pela autoridade licenciadora. O estudo do pedido é o Relatório de Caracterização do Empreendimento (RCE), segundo o art. 5º, § 1º, V. A lei está em vigor desde 4 de fevereiro de 2026, 180 dias após a publicação (art. 67).' },
    ]),
    pLink([
      { text: 'O art. 22 foi vetado na sanção e voltou ao texto com a derrubada do veto pelo Congresso, conforme a promulgação das partes vetadas registrada no Planalto. Depois, a Lei nº 15.300/2025 revogou o inciso III, que proibia a LAC com supressão de vegetação nativa, e incluiu o inciso IV, com a lista de vedações. Na redação vigente, a LAC exige, ao mesmo tempo, pequeno ou médio porte com baixo ou médio potencial poluidor, conhecimento prévio da região, das condições de instalação e operação, dos impactos da tipologia e das medidas de controle, e ausência de qualquer vedação.' },
    ]),
    pLink([
      { text: 'O artigo também obriga a autoridade licenciadora a definir em ato próprio quais atividades podem usar a LAC (§ 1º), a fixar as condicionantes antes do pedido (§ 2º) e a fazer vistorias anuais por amostragem (§ 4º). As ações contra a lei no Supremo Tribunal Federal, entre elas a ADI 7.919, foram retiradas da pauta do plenário virtual em 12 de novembro de 2026, e o andamento da ADI 7.919 consultado em 7 de dezembro não registra decisão que suspenda dispositivos. O cenário está no artigo sobre a ' },
      { text: 'Lei Geral do Licenciamento Ambiental em julgamento no STF', link: '/blog/lei-geral-licenciamento-15190-stf-adi-empresas-bahia' },
      { text: '.' },
    ]),
    h2('Quem pode pedir a LAC em Porto Seguro'),
    pLink([
      { text: 'O município licencia as atividades de impacto local com base no art. 9º, XIV, da Lei Complementar nº 140/2011, conforme a tipologia definida pelo conselho estadual de meio ambiente. Na Bahia, a referência é a Resolução CEPRAM nº 4.579/2018, adotada pela portaria nos arts. 4º e 7º. Na consulta da Secretaria do Meio Ambiente da Bahia, Porto Seguro aparece como município capaz para o licenciamento, no nível 3. A portaria distribui as modalidades pela classe do empreendimento, que cruza porte e potencial poluidor (Anexo I):' },
    ]),
    bullet('Classes 1 e 2: LAC precedida do Estudo Ambiental para Atividades de Pequeno Impacto (EPI), conforme o art. 8º. Quando a LAC não couber, o caminho é a Licença Ambiental Única (LAU), com análise técnica da SEMAC.'),
    bullet('Classe 3 (médio porte e médio potencial poluidor): LAC com o Estudo Ambiental para Atividades de Médio Impacto (EMI), se atendido o art. 22 da lei federal (art. 9º, § 3º, e art. 11). Caso contrário, procedimento bifásico ou em três fases.'),
    bullet('Classes 4, 5 e 6: fora da LAC, porque envolvem alto potencial poluidor ou grande porte.'),
    pLink([
      { text: 'Estar numa classe admitida não basta. O art. 11, § 2º, afasta a LAC sempre que as características do local exigirem análise individualizada, e o art. 1º, § 2º, preserva o poder da SEMAC de exigir outro procedimento ou estudo por manifestação técnica fundamentada.' },
    ]),
    h2('Condomínios, loteamentos e turismo no litoral sul'),
    pLink([
      { text: 'Para tipologias que a resolução estadual não detalha, a portaria criou critérios de porte em metros quadrados, com base no Código Municipal de Meio Ambiente:' },
    ]),
    bullet('Condomínios de lotes (art. 17): porte pela área total. De 200 m² até 2.000 m², fase única por LAC, ou por LAU se a LAC não couber. Acima de 2.000 m², procedimento bifásico, com Licença Prévia e Licença de Instalação.'),
    bullet('Condomínios residenciais (art. 18): porte pela área construída total, incluindo áreas comuns e infraestrutura. Até 2.000 m², LAC ou LAU. Acima disso, procedimento bifásico.'),
    bullet('Empreendimentos mistos e estabelecimentos comerciais (art. 19): mesmos limites e regras dos condomínios residenciais.'),
    pLink([
      { text: 'Na prática, condomínios com mais de 2.000 m² continuam com análise técnica prévia. Os loteamentos convencionais estão na tipologia de parcelamento do solo da Resolução CEPRAM nº 4.579/2018, com potencial poluidor médio: o porte pequeno (acima de 10 e abaixo de 50 hectares) é Classe 2 e o médio (de 50 a 200 hectares) é Classe 3. Em tese, podem chegar à LAC, mas só sem supressão de vegetação nativa sujeita a autorização e sem outra vedação. Os efeitos de parcelar e vender lotes sem licença estão no artigo sobre ' },
      { text: 'loteamento sem licença e venda de lotes', link: '/blog/loteamento-sem-licenca-venda-lotes-lei-6766-bahia' },
      { text: '.' },
    ]),
    pLink([
      { text: 'No turismo, complexos turísticos e empreendimentos hoteleiros aparecem na resolução estadual, a partir de 10 hectares, com alto potencial poluidor, o que os deixa fora da LAC. Pousadas e estabelecimentos menores dependem do enquadramento da SEMAC, por analogia técnica (art. 16) ou pelos critérios do art. 19. Para empreendimentos urbanísticos, turísticos e de lazer não há Licença de Operação, e o empreendedor comunica o início da operação, regra do art. 150-A do regulamento aprovado pelo Decreto Estadual nº 14.024/2012 (a portaria cita o art. 150).' },
    ]),
    pLink([
      { text: 'Parte do município está na APA Caraíva/Trancoso, gerida pelo INEMA. A lei federal não veda a LAC em APA, mas o art. 15, § 1º, I, da portaria permite exigir procedimento mais detalhado nessas áreas. Segundo o ((o))eco, o secretário adjunto da SEMAC afirmou que 75% da APA não podem receber empreendimentos pela LAC. A relação entre essas áreas e o licenciamento está no artigo sobre ' },
      { text: 'unidade de conservação e zona de amortecimento', link: '/blog/unidade-conservacao-zona-amortecimento-licenciamento' },
      { text: '.' },
    ]),
    h2('As vedações que impedem a LAC'),
    pLink([
      { text: 'O art. 11, § 2º, da portaria reproduz o art. 22, IV, da Lei nº 15.190/2025. A LAC não pode ser emitida para atividades ou empreendimentos:' },
    ]),
    bullet('minerários, exceto exploração de areia, cascalho, brita e lavra de diamante por faiscação sem desmonte de talude;'),
    bullet('que demandem supressão de vegetação nativa dependente de autorização específica, exceto o corte de árvores isoladas;'),
    bullet('que envolvam remoção ou realocação de população;'),
    bullet('localizados em área declarada contaminada, segundo as normas técnicas vigentes;'),
    bullet('localizados no interior de unidades de conservação, exceto Área de Proteção Ambiental (APA);'),
    bullet('localizados em áreas reconhecidas como Sítios Ramsar, pela Convenção sobre Zonas Úmidas de Importância Internacional;'),
    bullet('localizados em áreas de bens arqueológicos ou culturais acautelados;'),
    bullet('localizados em terras indígenas, territórios quilombolas e de comunidades tradicionais, exceto se realizados pela própria comunidade;'),
    bullet('localizados em áreas suscetíveis a deslizamentos de grande impacto, inundações bruscas ou processos geológicos ou hidrológicos correlatos;'),
    bullet('que tiveram ou venham a ter licença de instalação negada por incompatibilidade ambiental da área com a atividade;'),
    bullet('localizados no mar territorial.'),
    pLink([
      { text: 'Na faixa costeira, as vedações de vegetação nativa, território tradicional e patrimônio arqueológico pedem atenção especial. A supressão na Mata Atlântica segue regime próprio, explicado no artigo sobre ' },
      { text: 'supressão na Mata Atlântica e estágio sucessional', link: '/blog/supressao-mata-atlantica-lei-11428-estagio-sucessional-bahia' },
      { text: ', e a Lei Complementar nº 140/2011 (art. 13, § 2º) atribui ao ente licenciador a autorização da supressão decorrente do licenciamento.' },
    ]),
    h2('Documentos e declarações do pedido'),
    pLink([
      { text: 'O art. 25 da portaria exige, no mínimo, requerimento online, documentos do empreendedor e prova de titularidade ou uso da área, localização georreferenciada, EPI ou EMI, informações sobre água, esgoto, drenagem e resíduos, autorizações e outorgas exigíveis, PRAD ou projeto paisagístico quando couber, declaração de inexistência de poço quando couber e a declaração de adesão e compromisso, tudo com ART ou RRT. A ' },
      { text: 'página do serviço no portal Cidade Online', link: 'https://cidadeonline.portoseguro.ba.gov.br/servico.jsf?servico=1791' },
      { text: ' acrescenta itens obrigatórios: protocolo e projeto aprovado da Secretaria Municipal de Desenvolvimento Urbano (SEDUR), matrícula emitida há até 30 dias, polígono da área em shapefile ou KML (SIRGAS 2000), projetos de drenagem, água e esgoto, PGRCC com ART a partir de 500 m² e outorga ou dispensa de poço no INEMA. O tempo médio de atendimento informado é de 120 dias.' },
    ]),
    pLink([
      { text: 'Na declaração do Anexo III, o empreendedor e o responsável técnico afirmam que porte e potencial poluidor são compatíveis com a LAC, que não há vedação do art. 22, que as informações do RCE são completas e verdadeiras e que cumprirão integralmente as condicionantes. O Anexo V prevê que poço omitido ou divergência encontrada em vistoria leva ao indeferimento ou cancelamento da licença, a processo por captação irregular, com multa e embargo, e ao envio dos autos ao Ministério Público.' },
    ]),
    h2('Vistoria posterior, validade e mudanças no projeto'),
    pLink([
      { text: 'Pelo art. 11, § 5º, a emissão da LAC não impede fiscalização posterior, auditoria documental ou verificação da veracidade do que foi declarado. A reportagem do ((o))eco menciona vistorias em até 180 dias, mas esse prazo não aparece no texto da portaria, nos anexos nem na página do serviço. A lei federal prevê vistorias anuais por amostragem. O empreendedor deve estar pronto para uma vistoria a qualquer momento, com as condicionantes cumpridas e documentadas.' },
    ]),
    pLink([
      { text: 'Dois pontos merecem conferência no ato emitido. O art. 37 da portaria fixa validade de até três anos, enquanto o art. 6º, IV, da Lei nº 15.190/2025 prevê, para a LAC, mínimo de cinco e máximo de dez anos. E a portaria pede a renovação com 30 dias de antecedência, mas o art. 7º da lei federal só garante a prorrogação automática quando o pedido é feito com 120 dias. Protocolar com 120 dias atende às duas regras. Além disso, o art. 14, § 4º, afasta a Licença de Alteração para atividades licenciadas por LAC: ampliação ou modificação exige nova licença. Os atos ficam públicos no Cidade Online (art. 52).' },
    ]),
    h2('Riscos para o empreendedor'),
    pLink([
      { text: 'Na LAC, a responsabilidade pelo enquadramento é de quem declara. O art. 57 da Lei nº 15.190/2025 diz que profissionais e empreendedores respondem pelas informações apresentadas, nas esferas administrativa, civil e penal, e o art. 16, I, permite suspender ou cancelar a licença por omissão relevante ou falsa descrição de informações determinantes, mantidas as condicionantes necessárias. O art. 69-A da Lei nº 9.605/1998 pune com reclusão de três a seis anos, e multa, quem apresenta no licenciamento estudo, laudo ou relatório falso ou enganoso, inclusive por omissão.' },
    ]),
    pLink([
      { text: 'O art. 48 da portaria prevê comunicação ao conselho profissional do responsável técnico diante de indícios de falsidade, plágio ou manipulação de dados. Pelo art. 41, a LAC não substitui outorgas do INEMA, manifestações do IPHAN nem atos da Secretaria do Patrimônio da União em terreno de marinha. Há também incerteza normativa: segundo a reportagem, um abaixo-assinado que pede a revogação da portaria foi encaminhado ao Ministério Público da Bahia, à Câmara e à prefeitura, e a lei federal ainda será julgada pelo STF. Um processo com provas do enquadramento protege a licença se as regras forem revistas.' },
    ]),
    h2('O que preparar antes de aderir'),
    bullet('Confirmar tipologia e classe pela Resolução CEPRAM nº 4.579/2018 ou pelos arts. 17 a 19 da portaria, e confirmar com a SEMAC se a tipologia está admitida para LAC.'),
    bullet('Mapear a vegetação em campo, separando fragmentos de vegetação nativa de árvores isoladas, porque só o corte de árvores isoladas é compatível com a LAC.'),
    bullet('Verificar sobreposição com unidades de conservação, zonas de amortecimento, APP, manguezal, áreas úmidas, terreno de marinha, sítios arqueológicos, territórios tradicionais e áreas de risco.'),
    bullet('Consultar o histórico de uso do terreno para afastar a hipótese de área contaminada.'),
    bullet('Preparar EPI ou EMI com ART, projetos de água, esgoto e drenagem, PGRCC, arquivo georreferenciado, registro fotográfico e matrícula atualizada.'),
    bullet('Regularizar o poço no INEMA, com outorga ou dispensa, ou documentar o abastecimento pela rede pública.'),
    bullet('Ler as condicionantes da SEMAC para a tipologia e montar um plano de cumprimento com registros datados.'),
    bullet('Conferir a validade no ato emitido e agendar a renovação com 120 dias de antecedência.'),
    callout('alert', 'Declaração falsa ou omissa cancela a LAC e gera sanções', 'Se a vistoria encontrar supressão de vegetação não declarada, poço omitido ou enquadramento incompatível, a licença pode ser suspensa ou cancelada (art. 16, I, da Lei nº 15.190/2025), as condicionantes continuam exigíveis e os signatários respondem nas esferas administrativa, civil e penal (art. 57 da mesma lei e art. 69-A da Lei nº 9.605/1998). Na dúvida sobre uma vedação, a LAU ou o rito bifásico, com análise técnica prévia, dão mais segurança.'),
    h3('Avaliação de enquadramento antes do pedido de LAC'),
    pLink([
      { text: 'A equipe técnica da Anjos Brandão faz o enquadramento pela Resolução CEPRAM nº 4.579/2018 e pela Portaria SEMAC nº 006/2026, levanta vegetação, APP e restrições locacionais, elabora EPI, EMI, PGRCC e projetos ambientais com responsabilidade técnica e acompanha condicionantes e vistorias no litoral sul da Bahia. ' },
      { text: 'Fale com a nossa equipe', link: '/#contato' },
      { text: ' e confirme se o seu projeto cabe na LAC antes de assinar a declaração.' },
    ]),
  ],
  seo: {
    metaTitle: 'LAC em Porto Seguro: Portaria SEMAC 006/2026',
    metaDescription: 'Porto Seguro regulamentou a LAC pela Portaria SEMAC 006/2026. Veja quem pode aderir, as vedações da Lei 15.190/2025, os riscos e o que preparar.',
    keywords: [
      'lac porto seguro',
      'portaria semac 006/2026',
      'licença por adesão e compromisso',
      'lei 15.190/2025 art. 22',
      'licenciamento ambiental municipal bahia',
      'condomínio de lotes licença ambiental',
      'cepram 4.579/2018',
    ],
  },
}



// ==========================================
// ARTIGO 48: PNSB 2024 do IBGE, lixões na Bahia e a responsabilidade do gerador de resíduos sólidos
// ==========================================
export const POST_48 = {
  _id: 'post-48',
  title: 'IBGE aponta lixão em 28,9% dos municípios, e a destinação dos resíduos continua sendo dever da empresa geradora',
  slug: 'pnsb-2024-lixoes-bahia-responsabilidade-gerador-residuos',
  excerpt: 'A PNSB 2024 do IBGE mostra lixão em 74,7% dos municípios baianos com coleta convencional. Veja por que a destinação dos resíduos segue dever da empresa.',
  publishedAt: '2026-12-07T13:00:00Z',
  estimatedReadTime: 11,
  featured: false,
  mainImageUrl: '/images/blog/post-48-pnsb-2024-lixoes-bahia-responsabilidade-gerador-residuos.webp',
  mainImageAlt: 'Imagem ilustrativa de vista aérea de aterro sanitário com célula impermeabilizada por manta e pátio de caçambas de resíduos segregados',
  mainImageCaption: 'Segundo a PNSB 2024 do IBGE, 298 dos 399 municípios baianos com coleta convencional informaram lixão no próprio território.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [1], // PGRS & Resíduos
  body: [
    pLink([
      { text: 'Em 25 de novembro de 2026, o IBGE divulgou a Pesquisa Nacional de Saneamento Básico (PNSB) 2024 com um dado que interessa a toda empresa que gera resíduos: o lixão (vazadouro a céu aberto) foi o tipo de unidade de destinação mais informado pelos municípios, presente em 28,9% deles em 2024. Na Bahia, 298 dos 399 municípios com coleta convencional de resíduos informaram lixão no próprio território. O dado não altera a ' },
      { text: 'responsabilidade do gerador de resíduos sólidos', strong: true },
      { text: ': pela Lei nº 12.305/2010, a empresa obrigada a ter plano de gerenciamento responde pela destinação ambientalmente adequada dos seus resíduos, qualquer que seja a unidade usada pelo município.' },
    ]),
    pLink([
      { text: 'Os resultados foram publicados pela ' },
      { text: 'Agência de Notícias do IBGE', link: 'https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/48719-coleta-seletiva-avanca-e-atinge-48-1-dos-municipios-mas-lixoes-persistem-pelo-pais' },
      { text: ' e noticiados no mesmo dia pelo ' },
      { text: 'g1', link: 'https://g1.globo.com/politica/noticia/2026/11/25/saneamento-basico-lixoes-brasil-ibge.ghtml' },
      { text: ', que destacou que quase três em cada dez municípios ainda encaminhavam resíduos para lixões em 2024, ano em que terminou o último prazo legal para a disposição adequada dos rejeitos, e pelo jornal ' },
      { text: 'Correio', link: 'https://correio24horas.com.br/bahia/bahia-esta-entre-os-estados-com-maior-presenca-de-lixoes-veja-os-dados-1126' },
      { text: ', que mostrou a Bahia entre os estados com maior presença de lixões. Segundo o IBGE, o levantamento foi feito junto aos prestadores de serviços de saneamento, com referência a 2024 e coleta de dados entre abril e dezembro de 2025.' },
    ]),
    callout('info', 'O que a PNSB 2024 mostra sobre lixões', 'No Brasil, 1.562 dos 5.408 municípios com coleta convencional de resíduos domésticos ou públicos informaram vazadouro a céu aberto no próprio território (28,9%). Por região: Norte 69,2%, Centro-Oeste 49,2%, Nordeste 46,4%, Sudeste 11,6% e Sul 2,6%. O aterro sanitário no município aparece em 15,1%. Na Bahia, 298 de 399 municípios (74,7%) informaram lixão e 58 (14,5%) informaram aterro sanitário no próprio território.'),
    h2('O que a pesquisa do IBGE mediu'),
    pLink([
      { text: 'Segundo a Agência de Notícias do IBGE, "o lixão (vazadouro a céu aberto) foi o tipo de unidade mais frequentemente informado, estando presente em 28,9% dos municípios". Nas ' },
      { text: 'tabelas de resultados da PNSB 2024', link: 'https://www.ibge.gov.br/estatisticas/multidominio/meio-ambiente/9073-pesquisa-nacional-de-saneamento-basico.html' },
      { text: ', o percentual corresponde à Tabela 32: 1.562 municípios com vazadouro a céu aberto entre os 5.408 que têm coleta convencional de resíduos domésticos e/ou públicos. Um mesmo município pode usar mais de um tipo de unidade. A presença de lixões chega a 35,8% entre os municípios de 10.001 a 20 mil habitantes e cai para 4,2% entre os que têm mais de 500 mil habitantes.' },
    ]),
    p('A Lei nº 12.305/2010 previa, na redação original do art. 54, a disposição final ambientalmente adequada dos rejeitos em até quatro anos após a publicação. Na redação dada pela Lei nº 14.026/2020, o prazo geral passou a 31 de dezembro de 2020, com prazos escalonados para municípios com plano de resíduos e mecanismos de cobrança. O último, para municípios com menos de 50 mil habitantes no Censo 2010, terminou em 2 de agosto de 2024.'),
    h2('A Bahia tem a quarta maior proporção de municípios com lixão entre os estados'),
    p('Pela Tabela 32 da PNSB 2024, 298 dos 399 municípios baianos com coleta convencional informaram vazadouro a céu aberto no próprio território, o equivalente a 74,7%. O Correio, em reportagem de 25 de novembro de 2026, somou a esse número os vazadouros em áreas alagadas ou alagáveis e chegou a 300 municípios (75,2%), a quarta maior proporção entre os estados, atrás de Maranhão (88,9%), Pará (87,8%) e Amazonas (87,1%). A ordem é a mesma quando se considera só o vazadouro a céu aberto. Os mesmos dados mostram 58 municípios baianos com aterro sanitário no próprio território, 40 com aterro controlado e 41 que encaminham resíduos para aterro sanitário em outro município.'),
    p('Para uma indústria, um canteiro de obras, uma fazenda ou um terminal no interior da Bahia, isso tem consequência direta. A coleta pública pode levar os resíduos para uma área sem controle ambiental, e ter usado o serviço disponível não exime a empresa geradora. A pergunta que o gerador precisa responder, com documentos, é para onde foi cada carga de resíduo da sua atividade.'),
    h2('Por que o lixão do município não transfere a responsabilidade da empresa'),
    p('O art. 10 da Lei nº 12.305/2010 atribui aos municípios a gestão integrada dos resíduos sólidos gerados no seu território, sem prejuízo da responsabilidade do gerador pelo gerenciamento de resíduos. São obrigações paralelas: a do município, com os resíduos domiciliares e de limpeza urbana, e a do gerador, com os resíduos da sua atividade.'),
    p('A lei encerra a responsabilidade com a simples entrega à coleta em um único caso: o art. 28 diz que o gerador de resíduos sólidos domiciliares tem cessada sua responsabilidade com a disponibilização adequada para a coleta ou, na logística reversa, com a devolução. Para quem está no art. 20, a regra é outra. O art. 27 torna essas pessoas físicas e jurídicas responsáveis pela implementação e operacionalização integral do plano de gerenciamento de resíduos sólidos (PGRS) aprovado, e o § 1º estabelece que a contratação de serviços de coleta, armazenamento, transporte, transbordo, tratamento ou destinação final, ou de disposição final de rejeitos, não as isenta da responsabilidade por danos provocados pelo gerenciamento inadequado. O § 2º manda remunerar o poder público pelas etapas sob responsabilidade do gerador que ele realizar.'),
    p('O padrão exigido está no art. 3º. Destinação final ambientalmente adequada inclui reutilização, reciclagem, compostagem, recuperação, aproveitamento energético e outras destinações admitidas pelos órgãos competentes, entre elas a disposição final (inciso VII). Disposição final ambientalmente adequada é a distribuição ordenada de rejeitos em aterros, com normas operacionais que evitem danos ou riscos à saúde pública e à segurança (inciso VIII).'),
    p('O art. 47 proíbe o lançamento de resíduos em praias, no mar ou em corpos hídricos; o lançamento in natura a céu aberto, exceto os resíduos de mineração; a queima a céu aberto ou em instalações não licenciadas para essa finalidade; e outras formas vedadas pelo poder público. O lixão corresponde ao lançamento a céu aberto do inciso II. Na Bahia, a Lei Estadual nº 12.932/2014, que institui a Política Estadual de Resíduos Sólidos, repete a proibição no art. 62 e traz, no art. 46, § 1º, a mesma regra de que a contratação de terceiros não isenta o gerador obrigado ao PGRS.'),
    h2('Quem precisa de PGRS e o que o plano deve conter'),
    p('O art. 20 da Lei nº 12.305/2010 lista quem está sujeito ao plano de gerenciamento de resíduos sólidos:'),
    bullet('Geradores de resíduos dos serviços públicos de saneamento básico, industriais, de serviços de saúde e de mineração (art. 20, I).'),
    bullet('Estabelecimentos comerciais e de serviços que gerem resíduos perigosos ou resíduos não equiparados aos domiciliares pelo poder público municipal (art. 20, II).'),
    bullet('Empresas de construção civil, nos termos do regulamento ou de normas do Sisnama (art. 20, III).'),
    bullet('Responsáveis por portos, aeroportos, terminais alfandegários, rodoviários e ferroviários e, nos termos do regulamento, empresas de transporte (art. 20, IV).'),
    bullet('Responsáveis por atividades agrossilvopastoris, se exigido pelo órgão competente (art. 20, V).'),
    p('O art. 21 define o conteúdo mínimo: descrição da atividade; diagnóstico dos resíduos, com origem, volume, caracterização e passivos; responsáveis e procedimentos de cada etapa; ações preventivas e corretivas para gerenciamento incorreto ou acidentes; metas de minimização, reutilização e reciclagem; medidas saneadoras dos passivos; e periodicidade de revisão, observado o prazo da licença de operação. A falta de plano municipal de gestão integrada não impede o PGRS (§ 2º).'),
    p('O art. 22 exige responsável técnico habilitado, incluído o controle da disposição final dos rejeitos. O art. 23 obriga a manter informações atualizadas sobre a execução do plano à disposição do órgão municipal e do órgão licenciador, e o art. 58 do Decreto nº 10.936/2022 fixa periodicidade anual, por meio eletrônico. Pelo art. 24, o PGRS é parte integrante do licenciamento ambiental. Na Bahia, a Lei Estadual nº 12.932/2014 prevê, no art. 29, que o PGRS, quando couber, integra o licenciamento e, no art. 10, II, que o Estado controla e fiscaliza, por meio do órgão ambiental competente, os geradores sujeitos a licenciamento. Nas atividades licenciadas pelo INEMA, o plano integra o processo conduzido pelo instituto.'),
    pLink([
      { text: 'O Decreto nº 10.936/2022 dispensa do PGRS as microempresas e empresas de pequeno porte que gerem só resíduos domiciliares ou equiparados até 200 litros por empreendimento por dia (art. 63), mas o art. 67 diz que a dispensa não as exime da destinação final ambientalmente adequada. Quem opera com resíduos perigosos precisa também do plano de gerenciamento de resíduos perigosos, que pode constar do PGRS (art. 69). Exemplos setoriais estão nos artigos sobre ' },
      { text: 'PGRS na construção civil', link: '/blog/pgrs-construcao-civil-reducao-custos-conformidade' },
      { text: ' e sobre ' },
      { text: 'economia circular e PGRS na indústria química', link: '/blog/economia-circular-pgrs-industria-pesada-quimica' },
      { text: '.' },
    ]),
    h2('MTR, CDF e DMR comprovam a destinação'),
    p('A responsabilidade do gerador se demonstra com documentos. A Portaria MMA nº 280/2020 instituiu o Manifesto de Transporte de Resíduos (MTR) nacional, emitido pelo Sistema Nacional de Informações sobre a Gestão dos Resíduos Sólidos (Sinir), e tornou seu uso obrigatório em todo o território nacional para os geradores sujeitos ao PGRS do art. 20 da Lei nº 12.305/2010. A identificação dos resíduos segue a Lista Brasileira de Resíduos Sólidos do IBAMA.'),
    bullet('MTR: emitido pelo gerador no Sinir para cada remessa enviada à destinação. O transportador confirma as informações e o documento acompanha a carga.'),
    bullet('CDF (Certificado de Destinação Final): emitido exclusivamente pelo destinador, atesta a tecnologia aplicada e as quantidades recebidas. Só vale quando emitido pelo sistema do MTR, e o MTR não substitui o CDF.'),
    bullet('DMR (Declaração de Movimentação de Resíduos): registra as quantidades geradas, transportadas e destinadas, e pode ser acessada pelo órgão ambiental no Sinir.'),
    pLink([
      { text: 'Como é o destinador quem emite o CDF, a escolha dele decide se a empresa terá prova da destinação. Antes de contratar, o gerador confirma que o destinador tem licença ambiental vigente para aquele tipo de resíduo e que o transportador está licenciado para a carga. O passo a passo dos sistemas está nos artigos sobre ' },
      { text: 'MTR online e resíduos perigosos classe I', link: '/blog/mtr-online-gestao-residuos-perigosos-classe-1' },
      { text: ' e sobre ' },
      { text: 'logística reversa, DMR e Sinir na Bahia', link: '/blog/logistica-reversa-dmr-sinir-residuos-bahia' },
      { text: '.' },
    ]),
    h2('Responsabilidade compartilhada e logística reversa'),
    p('O art. 30 da Lei nº 12.305/2010 institui a responsabilidade compartilhada pelo ciclo de vida dos produtos, de forma individualizada e encadeada entre fabricantes, importadores, distribuidores, comerciantes, consumidores e titulares dos serviços públicos de limpeza urbana. O art. 33 obriga fabricantes, importadores, distribuidores e comerciantes de agrotóxicos e suas embalagens, pilhas e baterias, pneus, óleos lubrificantes, certas lâmpadas e eletroeletrônicos a manter logística reversa independente do serviço público de limpeza urbana. Para a empresa, são duas frentes: os resíduos da operação seguem o PGRS, e os produtos e embalagens da logística reversa voltam ao sistema do setor, não à coleta municipal. A PNSB 2024 registrou coleta direta de resíduos sujeitos à logística reversa em 46,6% dos municípios.'),
    h2('Sanções para a destinação inadequada'),
    p('O art. 51 da Lei nº 12.305/2010 sujeita quem descumpre a lei às sanções previstas em lei, em especial na Lei nº 9.605/1998, sem prejuízo da obrigação de reparar os danos independentemente de culpa. Pelo art. 29, se o poder público agir para conter um dano ligado ao gerenciamento de resíduos, os responsáveis devem ressarcir integralmente os gastos.'),
    bullet('Esfera penal: o art. 54, § 2º, V, da Lei nº 9.605/1998 prevê reclusão de um a cinco anos quando o crime de poluição ocorre por lançamento de resíduos sólidos em desacordo com leis ou regulamentos. O art. 56, § 1º, II, alcança quem dá destinação final a resíduos perigosos de forma diversa da estabelecida em lei ou regulamento.'),
    bullet('Esfera administrativa: o art. 62 do Decreto nº 6.514/2008 aplica as multas do art. 61, de R$ 5.000,00 a R$ 50.000.000,00, a quem lança resíduos in natura a céu aberto ou os deposita em unidades inadequadas, não licenciadas (inciso X, na redação do Decreto nº 10.936/2022), a quem deixa de dar destinação ambientalmente adequada a resíduos (inciso VI) e a quem deixa de atualizar e disponibilizar as informações sobre a execução do PGRS (inciso XVI).'),
    bullet('Esfera civil: reparação do dano independentemente de culpa, inclusive da área contaminada pela disposição, regular ou irregular, de resíduos (art. 3º, II, da Lei nº 12.305/2010).'),
    pLink([
      { text: 'A investigação e a remediação de uma área que recebeu resíduos estão descritas no artigo sobre ' },
      { text: 'gerenciamento de áreas contaminadas no INEMA', link: '/blog/gerenciamento-areas-contaminadas-gac-inema-bahia' },
      { text: '.' },
    ]),
    h2('O que a empresa deve fazer na Bahia'),
    bullet('Confirmar se a atividade está no art. 20 da Lei nº 12.305/2010 e se o PGRS está aprovado no licenciamento, com responsável técnico designado.'),
    bullet('Separar o resíduo equiparado a domiciliar, que pode seguir para a coleta municipal conforme a regra local, do resíduo da atividade, que segue o PGRS.'),
    bullet('Verificar a licença ambiental do transportador e do destinador para cada tipo de resíduo e saber para onde vai o rejeito final.'),
    bullet('Emitir o MTR a cada remessa, arquivar o CDF correspondente e conciliar as quantidades com o diagnóstico do PGRS.'),
    bullet('Manter atualizadas, com periodicidade anual, as informações sobre a execução do plano.'),
    bullet('Encaminhar produtos e embalagens sujeitos à logística reversa aos sistemas do setor empresarial.'),
    pLink([
      { text: 'Como a revisão do PGRS acompanha o prazo da licença de operação (art. 21, IX), convém organizar MTRs, CDFs e contratos antes do pedido de renovação, descrito no artigo sobre ' },
      { text: 'renovação da licença de operação no INEMA', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: '.' },
    ]),
    callout('alert', 'Contratar terceiros não transfere a responsabilidade', 'O art. 27, § 1º, da Lei nº 12.305/2010 diz que a contratação de coleta, transporte, tratamento ou destinação não isenta o gerador obrigado ao PGRS da responsabilidade por danos causados pelo gerenciamento inadequado dos seus resíduos. Se a carga acaba em um lixão, a empresa geradora pode ser chamada a responder nas esferas civil, administrativa e penal. O MTR conferido e o CDF emitido por destinador licenciado são a prova de que a destinação foi adequada.'),
    h3('PGRS e controle da destinação na Bahia'),
    pLink([
      { text: 'A equipe técnica da Anjos Brandão elabora e revisa o PGRS para o licenciamento no INEMA e nos municípios, verifica a licença de transportadores e destinadores, organiza MTR, CDF e DMR e prepara a empresa para fiscalizações e renovações de licença. ' },
      { text: 'Fale com a nossa equipe', link: '/#contato' },
      { text: ' e saiba para onde vão os resíduos da sua operação.' },
    ]),
  ],
  seo: {
    metaTitle: 'Lixões na PNSB 2024 e a responsabilidade do gerador',
    metaDescription: 'PNSB 2024 do IBGE aponta lixão em 28,9% dos municípios e 74,7% na Bahia. Veja PGRS, MTR, CDF e por que a empresa responde pela destinação.',
    keywords: [
      'pnsb 2024 lixões',
      'lixões bahia ibge',
      'responsabilidade do gerador de resíduos',
      'pgrs lei 12.305',
      'mtr e cdf sinir',
      'destinação ambientalmente adequada',
      'consultoria ambiental bahia',
    ],
  },
}
