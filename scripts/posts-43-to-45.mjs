import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'


// ==========================================
// ARTIGO 43: Acordos de São Tomé de Paripe (Salvador) e o gerenciamento de áreas contaminadas
// ==========================================
export const POST_43 = {
  _id: 'post-43',
  title: 'Acordo de São Tomé de Paripe mantém o terminal interditado e segue as etapas do gerenciamento de áreas contaminadas',
  slug: 'sao-tome-de-paripe-acordo-area-contaminada-inema',
  excerpt: 'MPF, MPBA, DPU e DPE/BA firmaram acordos sobre a contaminação em São Tomé de Paripe. Veja o que o caso ensina sobre áreas contaminadas e terminais.',
  publishedAt: '2026-11-30T13:00:00Z',
  estimatedReadTime: 11,
  featured: false,
  mainImageUrl: '/images/blog/post-43-sao-tome-de-paripe-acordo-area-contaminada-inema.webp',
  mainImageAlt: 'Imagem ilustrativa de faixa de praia isolada por cerca provisória, com poços de monitoramento em primeiro plano e píer de terminal portuário ao fundo',
  mainImageCaption: 'A investigação de uma área contaminada no litoral alcança água subterrânea, água intersticial, sedimentos, água do mar e biota.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [4], // ESG & Compliance
  body: [
    pLink([
      { text: 'A ' },
      { text: 'área contaminada de São Tomé de Paripe', strong: true },
      { text: ', em Salvador, tem desde 25 de novembro de 2026 um roteiro de investigação e recuperação fixado em acordo. Nessa data, o Ministério Público Federal (MPF), o Ministério Público do Estado da Bahia (MPBA), a Defensoria Pública da União (DPU) e a Defensoria Pública do Estado da Bahia (DPE/BA) firmaram dois acordos com a Gerdau Aços Longos S.A. sobre a contaminação química na praia, na Baía de Todos os Santos, com o INEMA como interveniente-anuente. Um acordo é ambiental, o Termo de Título Executivo Extrajudicial Preliminar, com assinaturas digitais registradas entre 24 e 25 de novembro. O outro é social e prevê auxílio emergencial às famílias atingidas.' },
    ]),
    pLink([
      { text: 'Os acordos foram divulgados pelo MPF e pelo MPBA em 25 de novembro, com a íntegra dos termos, e noticiados no mesmo dia pelo g1 Bahia e pelo Bahia Notícias. Segundo o MPF, a contaminação afeta a praia desde fevereiro de 2026 e foi caracterizada pelo vazamento de efluentes industriais com compostos nitrogenados que reagiram com metais acumulados no solo e no subsolo do Terminal Marítimo de Granéis de Paripe (TMG). O INEMA determinou a interdição total da praia e o município de Salvador decretou situação de emergência.' },
    ]),
    pLink([
      { text: 'A responsabilidade pelo caso não está definida. A cláusula primeira do termo ambiental diz que o acordo tem natureza consensual e preventiva e não implica, para a empresa, reconhecimento de responsabilidade civil, administrativa ou penal, nem de autoria, culpa ou nexo de causalidade. As obrigações foram assumidas de forma voluntária. Este artigo usa o caso para explicar o que ele mostra sobre o gerenciamento de áreas contaminadas, sem tratar de culpa.' },
    ]),
    callout('info', 'O que prevê o termo ambiental', 'Investigação complementar e monitoramento da faixa de praia interditada. Medidas emergenciais para conter o afloramento de água subterrânea com produtos químicos na areia. Cercamento e sinalização do perímetro mais crítico. Contratação de consultoria com notória experiência em áreas contaminadas. Investigação detalhada, avaliações de risco ecológico e à saúde humana, plano de intervenção e monitoramento para encerramento, aprovados pelo INEMA com apoio técnico da CETESB. Estudo epidemiológico. Averbação do termo na matrícula do imóvel do terminal. Multa de R$ 5.000 por dia de descumprimento.'),
    h2('O caso e os dois acordos'),
    pLink([
      { text: 'Segundo o MPF, o TMG era operado na época do vazamento pela empresa Intermarítima, e a área foi operada pela Gerdau entre 1989 e 2022. A cláusula terceira do termo identifica a Intermarítima e a Terminal Itapuã como atuais proprietárias e possuidoras do terminal. Em reportagem de 20 de junho de 2026, o g1 informou que o INEMA havia aplicado, em 3 de junho, multas de R$ 20 milhões à Terminal Itapuã e de R$ 50 milhões à Gerdau, com prazo para defesa administrativa, e que a Gerdau afirmou não ser titular da licença ambiental da área desde 2022. As empresas divergem sobre a responsabilidade, e a apuração continua nas esferas administrativa, civil e criminal.' },
    ]),
    pLink([
      { text: 'No acordo social, segundo o MPF, a Gerdau se comprometeu a pagar R$ 2 mil mensais por seis meses, totalizando R$ 12 mil por núcleo familiar, em parcela única, para até cerca de 2 mil famílias. A identificação dos beneficiários será feita por uma Assessoria Técnica Independente, contratada e custeada pela empresa, com busca ativa, visitas domiciliares e cadastramento. Os órgãos signatários afirmam que os termos são emergenciais e preliminares e que danos morais e outros prejuízos serão discutidos numa segunda fase.' },
    ]),
    h2('O que o termo ambiental exige'),
    pLink([
      { text: 'O termo ambiental tem força de título executivo extrajudicial, com base no art. 5º, § 6º, da Lei nº 7.347/1985, a Lei da Ação Civil Pública, que permite aos órgãos públicos legitimados tomar dos interessados compromisso de ajustamento de conduta mediante cominações. Isso significa que as obrigações podem ser executadas na Justiça sem novo processo de conhecimento. As principais obrigações são estas:' },
    ]),
    bullet('Custear investigação complementar e monitoramento da faixa de praia, com malha amostral de água do mar, água intersticial (de surgência) e sedimentos, além da biota e da água subterrânea dos poços de monitoramento instalados no TMG. A decisão de liberar a praia é do INEMA.'),
    bullet('Usar laboratório acreditado, com escopo compatível com as matrizes e os analitos, cadeia de custódia, brancos de campo, análises em duplicata e relatórios de controle de qualidade.'),
    bullet('Executar medidas emergenciais: remoção controlada da areia endurecida, bombeamento das surgências de água impactada, com destinação adequada da água e da areia, e um sistema piloto de ponteiras drenantes para testar o controle hidráulico.'),
    bullet('Cercar e sinalizar o perímetro mais crítico em até 10 dias úteis, contados da definição do perímetro pelo INEMA e das autorizações da Capitania dos Portos e da Secretaria do Patrimônio da União.'),
    bullet('Contratar consultoria ambiental com notória experiência em áreas contaminadas, aprovada pelos compromitentes, e apresentar ao INEMA um plano de trabalho para cada etapa.'),
    bullet('Contratar, em até 3 meses, instituição de notória especialização para estudo epidemiológico da população do entorno do terminal, com termo de referência aprovado pelos compromitentes.'),
    bullet('Custear o apoio técnico da CETESB, a Companhia Ambiental do Estado de São Paulo, ao INEMA, que mantém a decisão final sobre estudos e planos.'),
    bullet('Pagar os peritos independentes que auxiliaram o Ministério Público, averbar o termo na matrícula do imóvel do TMG e divulgar relatórios periódicos em sítio eletrônico de acesso livre.'),
    pLink([
      { text: 'O termo cita como bases a Lei nº 6.938/1981, nos arts. 3º, IV, 4º, VII, e 14, § 1º, e as Resoluções CONAMA nº 420/2009, 357/2005 e 454/2012. Para os estudos, adota como referência mínima a 3ª edição do Manual de Gerenciamento de Áreas Contaminadas da CETESB e admite referências internacionais quando faltar norma nacional.' },
    ]),
    h2('Interdição: o terminal fica parado durante a vigência do termo'),
    pLink([
      { text: 'A cláusula segunda obriga o INEMA a manter, durante a execução dos estudos, as medidas de restrição, interdição e controle sobre a área, salvo alteração fundamentada em estudos técnicos conclusivos. O parágrafo primeiro vai além: o INEMA não autorizará a instalação, a retomada ou a ampliação de atividades portuárias ou de outras atividades potencialmente poluidoras no TMG e nas demais áreas impactadas durante a vigência do termo, e observará a compatibilidade dos usos futuros com a recuperação ambiental. Pela cláusula vigésima oitava, o termo vigora até o cumprimento integral das obrigações.' },
    ]),
    pLink([
      { text: 'A mesma cláusula estabelece que a execução do Plano de Intervenção da Reabilitação Definitiva depende de autorização ambiental específica, a ser requerida ao INEMA, e que cada intervenção segue o regime de licenciamento, autorização ou dispensa aplicável. Para as metas da área terrestre, o termo adota como cenário de referência a implantação hipotética de um parque urbano; na praia e no mar, o objetivo é restabelecer os usos múltiplos, inclusive recreação de contato primário, pesca e acesso público.' },
    ]),
    pLink([
      { text: 'Para quem opera um terminal ou uma indústria, a lição é direta: enquanto uma área está sob investigação e intervenção, a operação depende do que os estudos demonstrarem, e o prazo é medido pelas etapas técnicas, não pelo calendário comercial. Terminais que movimentam granéis e produtos químicos também precisam manter atualizados os planos de resposta a incidentes, tratados no artigo sobre ' },
      { text: 'plano de emergência individual (PEI) e PAE no INEMA', link: '/blog/plano-emergencia-individual-pei-pae-bahia-inema' },
      { text: '.' },
    ]),
    h2('As etapas da Resolução CONAMA nº 420/2009 aplicadas ao caso'),
    pLink([
      { text: 'A Resolução CONAMA nº 420/2009 define, no art. 23, três etapas para o gerenciamento de áreas contaminadas. A identificação reúne a avaliação preliminar e a investigação confirmatória. O diagnóstico inclui a investigação detalhada e a avaliação de risco. A intervenção executa as ações de controle para eliminar o perigo ou reduzir os riscos a níveis toleráveis e monitora a eficácia dessas ações. A investigação confirmatória e o diagnóstico são feitos às expensas do responsável.' },
    ]),
    bullet('Área Contaminada sob Investigação (AI): contaminação confirmada acima dos valores de investigação no solo ou na água subterrânea (art. 25).'),
    bullet('Área Contaminada sob Intervenção (ACI): presença de fase livre ou risco à saúde humana comprovado após investigação detalhada e avaliação de risco (art. 26).'),
    bullet('Área em Processo de Monitoramento para Reabilitação (AMR): risco considerado tolerável após a avaliação de risco ou depois da intervenção (arts. 27 e 35).'),
    bullet('Área Reabilitada para o Uso Declarado (AR): declarada após o período de monitoramento que confirme a eliminação do perigo ou a redução dos riscos (art. 36).'),
    pLink([
      { text: 'O termo de São Tomé de Paripe segue essa sequência. Permite aproveitar dados já produzidos para as fases de avaliação preliminar e investigação confirmatória, desde que validados pelo INEMA, e exige investigação detalhada, avaliação de risco ecológico e à saúde humana, plano de intervenção e plano de monitoramento para encerramento, que termina com a Declaração de Área Reabilitada para o Uso Pretendido. As medidas emergenciais correspondem ao art. 28 da resolução, que manda adotar ações emergenciais sempre que for identificada condição de perigo, em qualquer etapa.' },
    ]),
    pLink([
      { text: 'Há um ponto técnico importante para áreas costeiras. O art. 2º da Resolução CONAMA nº 420/2009 diz que ela não se aplica a áreas e solos submersos no meio aquático marinho e estuarino. Por isso o termo também recorre à Resolução CONAMA nº 357/2005, que classifica as águas doces, salobras e salinas, e à Resolução CONAMA nº 454/2012, que trata do gerenciamento do material a ser dragado e traz níveis de classificação para sedimentos. A investigação de um terminal na beira-mar precisa combinar esses critérios. O roteiro geral do GAC está no artigo sobre ' },
      { text: 'gerenciamento de áreas contaminadas no INEMA', link: '/blog/gerenciamento-areas-contaminadas-gac-inema-bahia' },
      { text: ', e a caracterização de sedimentos marinhos aparece no artigo sobre ' },
      { text: 'licenciamento de dragagem e obras portuárias', link: '/blog/licenciamento-dragagem-obras-portuarias-inema-bahia' },
      { text: '.' },
    ]),
    h2('Quem responde por uma área contaminada'),
    pLink([
      { text: 'A Lei nº 6.938/1981 define poluidor, no art. 3º, IV, como a pessoa física ou jurídica responsável, direta ou indiretamente, por atividade causadora de degradação ambiental. O art. 4º, VII, impõe ao poluidor a obrigação de recuperar e/ou indenizar os danos causados, e o art. 14, § 1º, obriga o poluidor a reparar os danos independentemente da existência de culpa. É a responsabilidade civil objetiva.' },
    ]),
    pLink([
      { text: 'O Superior Tribunal de Justiça consolidou na Súmula 623 que as obrigações ambientais possuem natureza propter rem, sendo admissível cobrá-las do proprietário ou possuidor atual e/ou dos anteriores, à escolha do credor. Na prática, quem compra, arrenda ou assume a operação de uma área pode ser chamado a recuperar um passivo que não gerou, e quem vendeu ou deixou de operar não fica automaticamente livre dele. A troca de titular de uma licença ambiental, por si só, não encerra a responsabilidade civil por danos. A Resolução CONAMA nº 420/2009 reflete essa lógica: o art. 33 pede que o proprietário informe o uso pretendido da área, o art. 34 obriga os responsáveis pela contaminação a propor a intervenção e o art. 37 manda comunicar a situação ao proprietário ou possuidor e ao Cartório de Registro de Imóveis.' },
    ]),
    pLink([
      { text: 'Na Bahia, a Lei Estadual nº 10.431/2006 prevê, no art. 50, que empreendimentos ou atividades com passivos e pendências ambientais podem celebrar termos de compromisso com o órgão ambiental. Antes de comprar ou arrendar uma área industrial ou portuária, a ' },
      { text: 'investigação ambiental na compra de terrenos', link: '/blog/due-diligence-ambiental-compra-terrenos-loteamentos' },
      { text: ' é o instrumento que identifica o passivo e documenta o estado da área na data do negócio.' },
    ]),
    h2('O que uma indústria, terminal ou dono de terreno na Bahia deve fazer'),
    pLink([
      { text: 'O art. 14 da Resolução CONAMA nº 420/2009 permite ao órgão ambiental exigir de atividades com potencial de contaminação um programa de monitoramento do solo e da água subterrânea e um relatório técnico conclusivo a cada renovação de licença e antes do encerramento das atividades. Uma empresa que já tem esses dados organizados responde com rapidez a uma notificação e consegue demonstrar o estado da área em cada momento.' },
    ]),
    bullet('Fazer a avaliação preliminar do site, com histórico de ocupação, plantas, produtos armazenados, tanques, efluentes, resíduos e incidentes registrados.'),
    bullet('Instalar poços de monitoramento nos pontos de maior risco e manter campanhas periódicas de amostragem de água subterrânea e solo, com laudos de laboratório acreditado pelo INMETRO (art. 19 da resolução) e cadeia de custódia (art. 18).'),
    bullet('Guardar registros datados de efluentes, resíduos, manutenção de tanques e bacias de contenção, ocorrências e comunicações ao INEMA.'),
    bullet('Fazer uma linha de base documentada da área em toda troca de operador, arrendamento, venda ou devolução de área, com cláusulas contratuais sobre passivos.'),
    bullet('Comunicar o INEMA de imediato e adotar medidas emergenciais ao primeiro sinal de afloramento, odor, mancha ou outra condição de perigo, como prevê o art. 28 da resolução.'),
    bullet('Apresentar o relatório de qualidade do solo e da água subterrânea com a renovação da licença e antes da desativação, quando exigido.'),
    pLink([
      { text: 'Quem precisa protocolar relatórios ou pedidos de autorização no INEMA nas próximas semanas deve considerar a parada do SEIA entre 7 de dezembro de 2026 e 4 de janeiro de 2027, explicada no artigo sobre o ' },
      { text: 'SEIA fora do ar e a suspensão de prazos', link: '/blog/seia-suspenso-novo-seia-prazos-licencas-inema' },
      { text: '. Condicionantes permanentes e medidas emergenciais não ficam suspensas.' },
    ]),
    callout('alert', 'Termo de compromisso não encerra a responsabilidade', 'O parágrafo quarto da cláusula segunda diz que o termo não isenta a empresa de responsabilidades administrativas nem limita o poder de polícia do INEMA. A cláusula vigésima primeira deixa as medidas compensatórias e os danos não abrangidos para negociação posterior ou para a via judicial. Segundo o MPF, o caráter emergencial dos acordos não representa quitação definitiva e as investigações criminais continuam.'),
    h3('Investigação e monitoramento antes da notificação'),
    pLink([
      { text: 'A equipe técnica da Anjos Brandão faz avaliação preliminar e investigação confirmatória, instala e acompanha poços de monitoramento, organiza os registros exigidos pelo INEMA e conduz a investigação ambiental na compra, no arrendamento e na desativação de áreas industriais e portuárias na Bahia. ' },
      { text: 'Fale com a nossa equipe', link: '/#contato' },
      { text: ' e conheça o estado do solo e da água subterrânea da sua área.' },
    ]),
  ],
  seo: {
    metaTitle: 'São Tomé de Paripe: acordo e gestão de área contaminada',
    metaDescription: 'Acordo sobre a praia de São Tomé de Paripe mantém o terminal interditado e segue a CONAMA 420. Veja as etapas, quem responde e como prevenir.',
    keywords: [
      'são tomé de paripe acordo',
      'área contaminada conama 420',
      'gerenciamento de áreas contaminadas bahia',
      'termo de compromisso ambiental',
      'interdição terminal portuário inema',
      'responsabilidade ambiental propter rem',
      'consultoria ambiental bahia',
    ],
  },
}


// ==========================================
// ARTIGO 44: MapBiomas, eólicas e solares na Caatinga e a supressão de vegetação nativa (ASV) na Bahia
// ==========================================
export const POST_44 = {
  _id: 'post-44',
  title: 'Usinas solares e eólicas substituíram 31,3 mil hectares de Caatinga nativa: o que a supressão exige na Bahia',
  slug: 'eolicas-solares-caatinga-vegetacao-nativa-asv-bahia',
  excerpt: 'Segundo o MapBiomas, 60% da área de eólicas e solares na Caatinga era vegetação nativa em 2015. Veja o que a ASV exige desses projetos na Bahia.',
  publishedAt: '2026-11-30T13:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-44-eolicas-solares-caatinga-vegetacao-nativa-asv-bahia.webp',
  mainImageAlt: 'Usina solar fotovoltaica em terreno aberto ao lado de vegetação de Caatinga preservada, com aerogeradores em uma serra ao fundo',
  mainImageCaption: 'Segundo o MapBiomas, cerca de 60% da área ocupada por usinas solares e parques eólicos na Caatinga era vegetação nativa em 2015.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [2, 0], // Inventário & ASV, Licenciamento Ambiental
  body: [
    pLink([
      { text: 'Em 18 de novembro de 2026, o MapBiomas divulgou que ' },
      { text: '31,3 mil hectares de vegetação nativa da Caatinga deram lugar a usinas solares e parques eólicos', strong: true },
      { text: ' entre 2015 e 2025. O número corresponde a 79% dos 39,6 mil hectares de vegetação nativa substituídos por esses empreendimentos em todo o país e a cerca de 60% dos 52,4 mil hectares que as instalações ocupavam no bioma em 2025. Os dados são da Coleção 11 dos mapas anuais de cobertura e uso da terra do MapBiomas, que passou a mapear os parques eólicos em uma classe própria, ainda em versão beta.' },
    ]),
    pLink([
      { text: 'O levantamento foi noticiado pela Agência Brasil no dia da divulgação e repercutido pela coluna de Carlos Madeiro no UOL, em 26 de novembro, e pelo ClimaInfo, em 29 de novembro. Para quem desenvolve, constrói ou arrenda terras para geração renovável na Bahia, o dado chama atenção para uma etapa específica do licenciamento: a conversão de vegetação nativa em área de usina depende de autorização de supressão de vegetação, a ASV. Este artigo trata dessa etapa e de como a escolha do local muda o tamanho da exigência. O roteiro geral das licenças está no guia sobre ' },
      { text: 'licenciamento de usinas solares e parques eólicos na Bahia', link: '/blog/licenciamento-ambiental-energia-solar-eolica-bahia' },
      { text: '.' },
    ]),
    callout('info', 'Os números do MapBiomas para a Caatinga', 'Área ocupada por usinas solares e parques eólicos: 4,2 mil hectares em 2016 e 52,4 mil hectares em 2025, crescimento de 12,6 vezes. Em 2015, antes das primeiras instalações identificadas, 60% dessas áreas eram vegetação nativa e 36% eram agropecuária. A Caatinga concentra 63% da área de usinas fotovoltaicas e 85% da área de parques eólicos mapeados no Brasil. Em 2025, as usinas solares eram 53% da área desses empreendimentos no bioma, depois de ultrapassarem os parques eólicos em 2024 (24,6 mil hectares, ante 23,4 mil). No total, os empreendimentos ocupavam 0,06% do bioma.'),
    h2('O recorte da Bahia no levantamento'),
    pLink([
      { text: 'A Bahia aparece em segundo lugar nas duas modalidades. Segundo o MapBiomas, o estado reúne 18% da área de usinas fotovoltaicas na Caatinga, atrás de Minas Gerais (25%), e 28% da área de parques eólicos, atrás do Rio Grande do Norte (37%). O dado mais relevante para o licenciamento é outro: nos parques eólicos da Bahia, 88% da área hoje ocupada era coberta por vegetação nativa em 2015. É a maior proporção citada na divulgação, igual à das usinas fotovoltaicas do Piauí.' },
    ]),
    pLink([
      { text: 'O estado também tem a maior extensão de vegetação nativa da Caatinga, com 21,1 milhões de hectares em 2025, segundo a mesma publicação. Em escala de bioma, a área das usinas é pequena: a agropecuária responde por 97% das áreas transformadas pela atividade humana na Caatinga. O MapBiomas registra, porém, que desde 2020 a supressão de vegetação nativa no bioma supera a recuperação em todos os anos. Na divulgação, o coordenador da Caatinga no MapBiomas, professor Washington Rocha, afirmou: “Com planejamento, é possível ampliar a geração de energia limpa sem abrir mão da proteção do bioma”.' },
    ]),
    h2('Usina sobre vegetação nativa é uso alternativo do solo'),
    pLink([
      { text: 'A Lei nº 12.651/2012, o Código Florestal, define uso alternativo do solo no art. 3º, VI, como a substituição de vegetação nativa e formações sucessoras por outras coberturas do solo, e inclui expressamente as atividades de geração e transmissão de energia. Pelo art. 26, a supressão de vegetação nativa para uso alternativo do solo depende do cadastramento do imóvel no Cadastro Ambiental Rural (CAR) e de prévia autorização do órgão estadual competente. Na Bahia, o cadastro é feito no CEFIR, e a relação entre o cadastro, a Reserva Legal e o pedido de supressão está explicada no artigo sobre ' },
      { text: 'CEFIR, CAR e ASV', link: '/blog/cefir-car-bahia-imovel-rural-asv-reserva-legal' },
      { text: '.' },
    ]),
    pLink([
      { text: 'Quando a usina é licenciada, a supressão segue o licenciamento. A Lei Complementar nº 140/2011, no art. 13, § 2º, determina que a supressão de vegetação decorrente de licenciamentos ambientais seja autorizada pelo ente federativo licenciador. A Lei Estadual nº 10.431/2006, no art. 53-C, e o Decreto Estadual nº 14.024/2012, no art. 99, estabelecem que o licenciamento é feito em processo único, que compreende a supressão de vegetação, a outorga de uso de recursos hídricos e os demais atos associados. O § 1º do art. 99 admite que esses atos sejam emitidos em momentos distintos. Na prática, a ASV de um parque licenciado pelo INEMA tramita dentro do processo de licenciamento, e não como pedido avulso.' },
    ]),
    h2('Em que fase a ASV é pedida'),
    pLink([
      { text: 'Para parques eólicos, a Resolução CONAMA nº 462/2014 é direta: pelo parágrafo único do art. 9º, quando houver necessidade de supressão de vegetação, a autorização deve ser requerida na fase da Licença de Instalação, com a apresentação dos estudos pertinentes. Nos empreendimentos de baixo impacto, o parágrafo único do art. 5º permite que o órgão emita diretamente a Licença de Instalação, em uma única fase, desde que apresentadas medidas de controle, mitigação e compensação. Em qualquer caso, o termo de referência do Anexo I pede a estimativa das áreas de supressão, com destaque para as Áreas de Preservação Permanente e de Reserva Legal, considerando todas as áreas de apoio e infraestrutura durante as obras: canteiro, praças de montagem das torres, acessos, bota-fora e áreas de empréstimo, e não apenas a base dos aerogeradores.' },
    ]),
    pLink([
      { text: 'Na Bahia, o Anexo IV do Decreto Estadual nº 14.024/2012 enquadra a geração eólica pelo número de aerogeradores (pequeno porte abaixo de 30, médio de 30 a 119 e grande a partir de 120) e a geração solar fotovoltaica pela área da usina (pequeno porte de 1 a menos de 50 hectares, médio de 50 a menos de 200 e grande a partir de 200), ambas com potencial poluidor pequeno. A nota da tipologia eólica prevê a reclassificação para a classe 6, com exigência de EIA/RIMA, nos termos da Resolução CONAMA nº 462/2014 e de resolução do CEPRAM. A supressão de vegetação no bioma Caatinga tem tipologia própria no mesmo anexo, com porte medido pela área suprimida e potencial poluidor alto. O roteiro do ' },
      { text: 'inventário florestal e da ASV', link: '/blog/inventario-florestal-asv-supressao-vegetal-segura' },
      { text: ' detalha o que é levantado em campo.' },
    ]),
    h2('O que o pedido de supressão precisa demonstrar'),
    pLink([
      { text: 'O § 4º do art. 26 do Código Florestal lista o conteúdo mínimo do requerimento de supressão, e a Lei Estadual nº 10.431/2006 acrescenta exigências próprias no art. 123. Juntas, essas regras definem o que a empresa precisa apresentar ao INEMA:' },
    ]),
    bullet('Localização do imóvel, das Áreas de Preservação Permanente, da Reserva Legal e das áreas de uso restrito, por coordenadas geográficas.'),
    bullet('A reposição ou compensação florestal correspondente à vegetação suprimida.'),
    bullet('A utilização efetiva e sustentável das áreas do imóvel que já foram convertidas.'),
    bullet('O uso alternativo previsto para a área a ser desmatada, com o arranjo da usina e das estruturas de apoio.'),
    bullet('A viabilidade ambiental, técnica e econômica da supressão para a implantação do empreendimento (art. 123 da Lei Estadual nº 10.431/2006).'),
    bullet('O inventário florestal, estudo que estima, por metodologia apropriada, informações qualitativas e quantitativas sobre a vegetação, conforme o glossário do Decreto Estadual nº 14.024/2012.'),
    pLink([
      { text: 'Duas restrições pesam sobre o resultado do inventário. Pelo § 2º do art. 123 da lei estadual, espécies, populações ou comunidades da flora declaradas imunes ao corte não podem ser objeto de autorização de supressão, ainda que estejam isoladas em área antropizada, salvo em casos de grave risco ou iminente perigo e por utilidade pública ou interesse social. Pelo art. 27 do Código Florestal, a supressão de vegetação que abrigue espécie da flora ou da fauna ameaçada de extinção, ou espécies migratórias, depende de medidas compensatórias e mitigadoras que assegurem a conservação da espécie. Em parques eólicos, a menção a espécies migratórias tem peso particular por causa das aves.' },
    ]),
    h2('Área já convertida reduz a supressão e o risco do processo'),
    pLink([
      { text: 'Os dados do MapBiomas mostram que 36% da área hoje ocupada por usinas solares e parques eólicos na Caatinga já era agropecuária em 2015. A legislação favorece esse caminho. O § 1º do art. 123 da Lei Estadual nº 10.431/2006 manda priorizar, na supressão, as áreas com vegetação em estágio de regeneração mais recente. O § 3º do mesmo artigo proíbe autorizar supressão de vegetação nativa em imóveis rurais que tenham áreas com vegetação suprimida abandonadas, subutilizadas ou utilizadas de forma inadequada, com exceção dos casos de comprovada inviabilidade agronômica definidos em regulamento. O art. 28 do Código Florestal traz regra equivalente: não é permitida a conversão de vegetação nativa no imóvel rural que possuir área abandonada.' },
    ]),
    pLink([
      { text: 'Para um parque em área arrendada, isso significa que um pasto degradado ou uma área abandonada no mesmo imóvel pode impedir o pedido de suprimir a Caatinga nativa ao lado. Deslocar aerogeradores, placas e acessos para áreas já convertidas reduz a área de ASV, o volume do inventário, a reposição florestal e o tempo de resgate de fauna.' },
    ]),
    pLink([
      { text: 'A localização também define o tipo de estudo. O art. 3º da Resolução CONAMA nº 462/2014 manda considerar o zoneamento ambiental e os estudos do bioma no enquadramento (§ 1º) e lista, no § 3º, as situações em que o parque eólico deixa de ser de baixo impacto e passa a exigir EIA/RIMA e audiência pública. Entre elas estão a localização em zona de amortecimento de unidade de conservação de proteção integral, com limite de 3 km quando a zona não estiver estabelecida, em áreas de rota, pousio, descanso, alimentação e reprodução de aves migratórias, em áreas de ocorrência de espécies ameaçadas de extinção e de endemismo restrito, e em locais com impactos socioculturais que inviabilizem comunidades. Pelo § 2º do art. 14, um novo parque cuja área de influência se sobreponha à de parques existentes ou em licenciamento obriga a avaliação dos impactos cumulativos e sinérgicos do conjunto.' },
    ]),
    h2('Reserva Legal continua valendo no imóvel do parque'),
    pLink([
      { text: 'Fora da Amazônia Legal, o art. 12, II, do Código Florestal fixa a Reserva Legal em 20% da área do imóvel rural. Pelo art. 17, ela deve ser conservada com cobertura de vegetação nativa pelo proprietário, possuidor ou ocupante a qualquer título, e o § 3º obriga a suspensão imediata das atividades em Reserva Legal desmatada irregularmente após 22 de julho de 2008. O § 7º do art. 12 dispensa a Reserva Legal em áreas adquiridas ou desapropriadas por detentor de concessão, permissão ou autorização para exploração de potencial de energia hidráulica. Quando o parque eólico ou solar é instalado em área arrendada, o imóvel continua sendo imóvel rural, e a Reserva Legal registrada no CEFIR precisa ficar fora do desenho do projeto.' },
    ]),
    pLink([
      { text: 'A supressão sem autorização tem custo direto. O art. 52 do Decreto nº 6.514/2008 prevê multa de R$ 1.000,00 por hectare ou fração para quem desmatar, a corte raso, florestas ou demais formações nativas, fora da Reserva Legal, sem autorização da autoridade competente.' },
    ]),
    h2('Fauna: resgate na supressão e monitoramento na operação'),
    pLink([
      { text: 'O art. 135 da Lei Estadual nº 10.431/2006 determina que o licenciamento avalie os impactos sobre a fauna silvestre e incorpore a análise e a autorização do manejo das espécies, o que inclui captura, coleta, transporte, resgate, afugentamento e monitoramento. O art. 136 atribui ao empreendedor os custos dos locais de recepção e manutenção dos animais até a reintegração ao habitat. Os requisitos do ' },
      { text: 'resgate de fauna na supressão vegetal', link: '/blog/resgate-fauna-supressao-vegetal-requisitos-inema' },
      { text: ' estão em outro artigo do blog.' },
    ]),
    pLink([
      { text: 'Para os parques eólicos, a Resolução CONAMA nº 462/2014 acrescenta regras próprias. O art. 10 fixa em até 20 dias o prazo para emissão das autorizações de manejo de fauna exigidas para os estudos, contado do requerimento e da apresentação das informações solicitadas. O art. 17 exige que os empreendimentos sejam dotados de tecnologia adequada para evitar impactos negativos sobre a fauna. O termo de referência do EIA pede estudo e mapeamento do comportamento sazonal da avifauna e da quiropterofauna, e o do procedimento simplificado prevê subprograma específico de monitoramento de aves e morcegos. A experiência com ' },
      { text: 'monitoramento e afugentamento de fauna em linhas de transmissão', link: '/blog/monitoramento-afugentamento-fauna-linhas-transmissao-inema' },
      { text: ' ajuda a dimensionar essas campanhas.' },
    ]),
    h2('Compensação e reposição florestal'),
    pLink([
      { text: 'A supressão autorizada gera obrigações que entram no orçamento do projeto. Além das medidas do art. 27 do Código Florestal para espécies ameaçadas e migratórias, o art. 36 da Lei nº 9.985/2000 obriga o empreendimento de significativo impacto, licenciado com EIA/RIMA, a apoiar unidade de conservação de proteção integral. O art. 127 da Lei Estadual nº 10.431/2006 obriga quem utiliza ou consome produtos e subprodutos florestais de vegetação nativa a cumprir a reposição florestal no estado. O § 4º do art. 123 da mesma lei considera irregular a não implantação, sem justa causa, do empreendimento no prazo da licença que justificou a supressão, e o art. 127, § 8º, III, obriga o responsável, nesse caso, à reposição florestal e à recuperação da área. As modalidades de ' },
      { text: 'compensação ambiental no INEMA', link: '/blog/compensacao-ambiental-inema-reserva-legal-tcra' },
      { text: ' estão explicadas em outro artigo.' },
    ]),
    callout('alert', 'Pedidos de ASV e a parada do SEIA', 'Os pedidos de supressão, as complementações de inventário e as autorizações de manejo de fauna tramitam no SEIA, que fica fora do ar de 7 de dezembro de 2026 a 4 de janeiro de 2027. A Portaria INEMA nº 35.647/2026 suspende os prazos nesse período. Obras de parques com supressão prevista para dezembro e janeiro devem ter a ASV emitida ou o pedido protocolado antes da parada. Suprimir vegetação nativa sem autorização sujeita a empresa a multa por hectare, prevista no Decreto nº 6.514/2008.'),
    pLink([
      { text: 'O que a suspensão alcança e o que protocolar antes de 7 de dezembro está no artigo sobre a ' },
      { text: 'parada do SEIA e os prazos do INEMA', link: '/blog/seia-suspenso-novo-seia-prazos-licencas-inema' },
      { text: '.' },
    ]),
    h2('O que conferir antes de fechar o desenho do parque'),
    bullet('Cruzar a poligonal com mapas de cobertura e uso da terra, como os do MapBiomas, para separar vegetação nativa de áreas já convertidas.'),
    bullet('Conferir o CEFIR de cada imóvel arrendado, com a Reserva Legal, as Áreas de Preservação Permanente e a existência de áreas abandonadas ou subutilizadas.'),
    bullet('Fazer o inventário florestal e o levantamento de espécies imunes ao corte e ameaçadas antes de definir a posição de aerogeradores, placas e acessos.'),
    bullet('Verificar unidades de conservação e zonas de amortecimento, rotas de aves migratórias, espécies ameaçadas e comunidades, que podem levar ao EIA/RIMA.'),
    bullet('Identificar parques vizinhos licenciados ou em licenciamento cuja área de influência se sobreponha à do projeto.'),
    bullet('Planejar as campanhas de fauna, o resgate durante a supressão e o monitoramento de aves e morcegos na operação.'),
    bullet('Incluir no cronograma e no orçamento a reposição florestal, a compensação e a recuperação das áreas temporárias de obra.'),
    h3('Supressão planejada desde a escolha da área'),
    pLink([
      { text: 'A Anjos Brandão faz o diagnóstico da cobertura vegetal da área, o inventário florestal, o pedido de ASV no INEMA, o resgate e o monitoramento de fauna e a regularização do CEFIR e da Reserva Legal de parques eólicos e solares na Bahia. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' antes de fechar o desenho do projeto.' },
    ]),
  ],
  seo: {
    metaTitle: 'Eólicas e solares na Caatinga: o que a ASV exige na Bahia',
    metaDescription: 'MapBiomas: 31,3 mil ha de Caatinga nativa viraram usinas solares e eólicas de 2015 a 2025. Veja o que a ASV, a Reserva Legal e a fauna exigem na Bahia.',
    keywords: [
      'eólicas e solares na caatinga',
      'mapbiomas caatinga energia renovável',
      'asv parque eólico bahia',
      'supressão de vegetação usina solar',
      'resolução conama 462 supressão',
      'reserva legal parque eólico',
      'consultoria ambiental bahia',
    ],
  },
}


// ==========================================
// ARTIGO 45: Irrigação no Oeste da Bahia, FIBA, 54ª FPI e outorga de água (INEMA/ANA)
// ==========================================
export const POST_45 = {
  _id: 'post-45',
  title: 'Oeste da Bahia passa de 332 mil hectares irrigados por pivôs: o que a outorga de água exige e o que a fiscalização confere',
  slug: 'irrigacao-oeste-bahia-outorga-agua-pivos-inema',
  excerpt: 'Com 332 mil hectares de pivôs no Oeste, o INEMA atendeu irrigantes no FIBA e a FPI cadastra usos de água. Veja o que a outorga exige e o que muda até 7/12.',
  publishedAt: '2026-11-30T13:00:00Z',
  estimatedReadTime: 11,
  featured: false,
  mainImageUrl: '/images/blog/post-45-irrigacao-oeste-bahia-outorga-agua-pivos-inema.webp',
  mainImageAlt: 'Vista aérea de pivôs centrais circulares irrigando lavouras no cerrado, com vereda e curso d’água ao fundo',
  mainImageCaption: 'Cada pivô abastecido por rio ou poço depende de outorga de direito de uso da água, emitida pelo INEMA ou pela ANA conforme o domínio do corpo hídrico.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0], // Licenciamento Ambiental
  body: [
    pLink([
      { text: 'A ' },
      { text: 'irrigação no Oeste da Bahia', strong: true },
      { text: ' depende de outorga de direito de uso de recursos hídricos para cada captação em rio ou poço que não esteja dispensada por lei. Em 27 e 28 de novembro de 2026, o 2º Fórum de Irrigação da Bahia (FIBA), realizado pela Associação de Agricultores e Irrigantes da Bahia (Aiba) no Complexo Bahia Farm Show, em Luís Eduardo Magalhães, reuniu produtores, pesquisadores e órgãos públicos e teve um espaço de atendimento do INEMA para pedidos de outorga e de Autorização para Perfuração de Poço (APPO). O Canal Rural, em reportagem de 27 de novembro, informou que a região já ultrapassou 332 mil hectares irrigados por pivôs centrais, com crescimento de 43% entre 2022 e 2024.' },
    ]),
    pLink([
      { text: 'O número vem do levantamento da Embrapa Milho e Sorgo sobre agricultura irrigada por pivôs centrais no Brasil, publicado em 2024 no Boletim de Pesquisa e Desenvolvimento nº 261, com imagens de satélite de abril a junho daquele ano. Na mesma semana do fórum, a 54ª etapa da Fiscalização Preventiva Integrada (FPI) da Bacia do Rio São Francisco estava em campo em 12 municípios do Oeste, com uma equipe nova dedicada ao cadastro de usuários de recursos hídricos. Este artigo resume os dois fatos e explica o que a outorga exige do irrigante, o que a fiscalização confere e o que precisa ser protocolado antes de o SEIA sair do ar, em 7 de dezembro.' },
    ]),
    callout('info', 'Os números e as datas', 'Embrapa Milho e Sorgo (Boletim nº 261, 2024): a mesorregião do Extremo Oeste Baiano passou de 232.897 hectares irrigados por pivôs centrais em 2022 para 332.563 hectares em 2024, alta de 42,8%. São Desidério, com 91.687 hectares, é o município com maior área irrigada por pivôs do país, e Barreiras tem 60.919 hectares. 2º FIBA: 27 e 28 de novembro de 2026, em Luís Eduardo Magalhães, com atendimento do INEMA. 54ª FPI do São Francisco: abertura em 22 de novembro de 2026, em Barreiras, com atividades em 12 municípios.'),
    h2('O que aconteceu no Oeste na última semana de novembro'),
    pLink([
      { text: 'Segundo a Aiba, organizadora do fórum, o atendimento do INEMA no FIBA tratou de outorgas, APPO e outras demandas ambientais das propriedades, mediante cadastro prévio dos participantes inscritos. A Revista Cultivar, em 10 de novembro, informou que a programação incluiria legislação ambiental, concessões de outorga, testes de aquíferos e uma oficina técnica sobre outorga no dia 28. O fórum mostrou a dimensão da demanda: a área irrigada cresce mais rápido do que a capacidade de muitos produtores de manter a documentação de água em dia.' },
    ]),
    pLink([
      { text: 'A FPI é um programa coordenado pelo Ministério Público do Estado da Bahia, com 45 órgãos e entidades em campo nesta etapa, entre eles INEMA, IBAMA, Polícia Federal e universidades. Segundo o site oficial do programa, a abertura ocorreu em 22 de novembro, em Barreiras, e as equipes atuam em Angical, Baianópolis, Barreiras, Catolândia, Cotegipe, Cristópolis, Formosa do Rio Preto, Luís Eduardo Magalhães, Riachão das Neves, Santa Rita de Cássia, São Desidério e Wanderley. Entre os temas estão atividades agropecuárias, barragens e regularização ambiental de empreendimentos.' },
    ]),
    pLink([
      { text: 'A novidade desta etapa é a equipe de Cadastro de Usuários de Recursos Hídricos, formada por servidores do INEMA. Segundo publicação do programa de 25 de novembro, a equipe concentrou o trabalho na bacia do Rio Branco, em Barreiras e Riachão das Neves, área em que a concessão de novas outorgas de captação está suspensa porque o balanço hídrico do INEMA não aponta mais disponibilidade. O mesmo texto informa que há imóveis rurais registrados no CEFIR, alguns com produção agrícola, operando sem qualquer cadastro de uso de água. Nos dois primeiros dias, a equipe identificou cerca de 20 pontos de uso de água e orientou os responsáveis a pedir outorga ou dispensa no INEMA.' },
    ]),
    h2('Quem outorga a água da irrigação no Oeste'),
    pLink([
      { text: 'A Lei nº 9.433/1997, que institui a Política Nacional de Recursos Hídricos, sujeita à outorga, no art. 12, a captação de água de um corpo hídrico e a extração de água de aquífero subterrâneo para consumo final ou insumo de processo produtivo, o que inclui a irrigação. O art. 14 diz que a outorga é dada por ato da autoridade competente do Poder Executivo Federal, dos Estados ou do Distrito Federal, e o art. 16 limita o prazo a 35 anos, renovável.' },
    ]),
    pLink([
      { text: 'Na Bahia, a Lei Estadual nº 11.612/2009, a Política Estadual de Recursos Hídricos, atribui a outorga das águas de domínio estadual ao órgão executor da política, papel exercido pelo INEMA, que integra o Sistema Estadual de Gerenciamento de Recursos Hídricos (art. 45). O art. 18 sujeita à outorga as atividades que captem ou derivem águas superficiais ou subterrâneas, e o art. 17 determina que o ato de outorga informe a finalidade, o prazo de vigência, a vazão máxima outorgada, o regime de variação e o período de bombeamento. No estado, a outorga é emitida na modalidade de autorização. O Decreto Estadual nº 14.024/2012 regulamenta essa lei e a Lei Estadual nº 10.431/2006.' },
    ]),
    bullet('Rios de domínio da União: são federais os rios que banham mais de um estado, como o São Francisco (art. 20, III, da Constituição). Neles, a outorga é da Agência Nacional de Águas e Saneamento Básico (ANA), pelo art. 4º, IV, da Lei nº 9.984/2000.'),
    bullet('Rios de domínio estadual: a outorga é do INEMA, que também analisa barramentos e acumulações.'),
    bullet('Poços: a perfuração depende de manifestação prévia do INEMA, e a captação depende de outorga, pelo § 6º do art. 18 da Lei Estadual nº 11.612/2009. No Oeste, a Instrução Normativa INEMA nº 003/2022 trata da APPO, do monitoramento e da outorga de água subterrânea no aquífero Urucuia.'),
    pLink([
      { text: 'O passo a passo do pedido, os estudos técnicos e as modalidades de outorga estão no ' },
      { text: 'guia de outorga de recursos hídricos no INEMA', link: '/blog/outorga-recursos-hidricos-inema-bahia-captacao' },
      { text: '. Aqui o foco é o que pesa para o irrigante do Oeste neste momento.' },
    ]),
    h2('Dispensa de outorga não dispensa o cadastro'),
    pLink([
      { text: 'O § 1º do art. 18 da lei estadual dispensa de outorga os usos para pequenos núcleos populacionais no meio rural e as captações, lançamentos e acumulações considerados de pouca expressão, conforme regulamentação. O § 7º dispensa as barragens de acumulação menores que 200.000 metros cúbicos. Mas o § 2º obriga quem está dispensado a se cadastrar no INEMA, e o art. 26-A cria o Cadastro Estadual de Usuários dos Recursos Hídricos (CERH), no qual devem se inscrever as pessoas físicas e jurídicas usuárias de água.' },
    ]),
    pLink([
      { text: 'O poço tubular tem regra própria: o § 6º do art. 18 diz que ele não é considerado insignificante. Por isso, o irrigante que perfurou um poço para complementar a água do pivô, ou para abastecer um tanque de geomembrana, não pode presumir que o uso está dispensado. É esse tipo de situação que o cadastro da FPI está levantando no campo.' },
    ]),
    h2('O que a fiscalização confere em campo'),
    pLink([
      { text: 'A Lei Estadual nº 11.612/2009 assegura aos agentes do INEMA a entrada e a permanência em propriedades públicas e privadas durante a fiscalização (art. 28-A) e obriga os outorgados a fornecer os dados operacionais da outorga (art. 26, § 1º). Na prática, a vistoria compara o que está instalado na fazenda com o que está escrito na portaria de outorga.' },
    ]),
    bullet('Portaria vigente: número, titular e prazo de validade. A outorga se extingue pelo decurso do prazo de vigência (art. 20, I, da lei estadual).'),
    bullet('Ponto de captação: coordenadas do rio, barramento ou poço iguais às da portaria. Captação em ponto diferente é uso em desacordo com a outorga.'),
    bullet('Vazão e período de bombeamento: o volume captado e o horário de funcionamento devem caber na vazão máxima e no período fixados no ato.'),
    bullet('Medição: no aquífero Urucuia, o art. 26 da Instrução Normativa INEMA nº 003/2022 exige medidores de vazão nos poços antes do início da captação, e o art. 23 prevê piezômetro com medidor automático de nível de água.'),
    bullet('Poço com autorização: perfurar sem a manifestação prévia do INEMA ou operar o poço sem outorga é infração (art. 76, III, da lei estadual). A APPO tem prazo de dois anos para a perfuração, prorrogável por igual período (art. 28 da IN nº 003/2022).'),
    bullet('Condicionantes: relatórios de monitoramento, dados de medição e demais obrigações escritas na portaria, entregues no prazo.'),
    bullet('Cadastro do imóvel: CEFIR ativo e coerente com a área irrigada declarada.'),
    h2('Sanções na lei estadual e na lei federal'),
    pLink([
      { text: 'O art. 76 da Lei Estadual nº 11.612/2009 lista como infrações, entre outras, captar ou usar água sem outorga quando exigível, usar em desacordo com as condições da outorga, perfurar ou operar poço sem autorização, fraudar medições ou declarar valores diferentes dos medidos, obstar a fiscalização e prestar informação falsa no processo de outorga. O art. 255 do Decreto Estadual nº 14.024/2012 repete essas condutas no regulamento.' },
    ]),
    pLink([
      { text: 'As penalidades do art. 77 incluem advertência, multa simples ou diária, embargo, demolição de obra, tamponamento do poço, apreensão de equipamentos, interdição, suspensão de atividades e suspensão ou cassação da outorga. Na infração continuada, o art. 82 permite multa diária de R$ 50,00 a R$ 50.000,00, de acordo com a gradação da infração, com valores corrigidos periodicamente pelo Poder Executivo.A outorga também pode ser revista ou suspensa, sem infração, quando a exploração de água subterrânea atinge níveis de risco para o aquífero (art. 19, VII, e art. 39).' },
    ]),
    pLink([
      { text: 'Nos rios de domínio da União, a ANA aplica a Lei nº 9.433/1997. O art. 49 tipifica, entre outras condutas, usar água sem outorga, perfurar ou operar poço sem autorização e fraudar medições. O art. 50, com a redação da Lei nº 14.066/2020, prevê advertência, multa simples ou diária de R$ 100,00 a R$ 50.000.000,00, embargo provisório e embargo definitivo, com revogação da outorga quando for o caso, e determina a aplicação da multa em dobro na reincidência.' },
    ]),
    h2('Licença da atividade irrigada e CEFIR'),
    pLink([
      { text: 'A outorga cuida da água; a atividade agrícola tem enquadramento próprio. O art. 135 do Decreto Estadual nº 14.024/2012 sujeita os empreendimentos agrossilvopastoris ao registro no CEFIR e, quando necessário, à autorização de supressão de vegetação e à outorga. O art. 136-A submete a agricultura irrigada nova a procedimento especial de licenciamento, por cadastro no SEIA, e exige, entre outros requisitos, o CEFIR e a comprovação da outorga, quando couber. Pelo § 3º, quem usa recursos hídricos só tem o cadastro concluído depois da inspeção técnica e da emissão dos atos autorizativos pelo INEMA.' },
    ]),
    pLink([
      { text: 'O CEFIR, instituído pelo art. 14 da Lei Estadual nº 10.431/2006, migra para o sistema federal de cadastro ambiental rural na mesma data da parada do SEIA. A relação entre o cadastro, a Reserva Legal e a supressão de vegetação está explicada no artigo sobre ' },
      { text: 'CEFIR, CAR e ASV na Bahia', link: '/blog/cefir-car-bahia-imovel-rural-asv-reserva-legal' },
      { text: '.' },
    ]),
    h2('Renovação e SEIA fora do ar de 7 de dezembro a 4 de janeiro'),
    pLink([
      { text: 'Pedidos de outorga, de APPO, de dispensa e de renovação tramitam no SEIA, que ficará fora do ar a partir de 7 de dezembro de 2026 para a implantação do Novo SEIA. A Portaria INEMA nº 35.647/2026 suspende os prazos administrativos por 27 dias corridos, retoma a contagem em 4 de janeiro de 2027 e prorroga até essa data as licenças, outorgas e autorizações que vencerem durante a suspensão. A prorrogação termina em 4 de janeiro: uma outorga que venceria em 15 de dezembro, sem pedido de renovação, deixa de valer depois dessa data, e a captação passa a ser feita sem outorga.' },
    ]),
    pLink([
      { text: 'Para a licença ambiental, o art. 159 do Decreto Estadual nº 14.024/2012 exige o pedido de renovação com 120 dias de antecedência do vencimento. Para a outorga, a lei estadual diz apenas que ela se extingue pelo decurso do prazo de vigência. Por isso, quem tem portaria vencendo nos próximos meses deve protocolar a renovação antes de 6 de dezembro, último dia com o sistema disponível. Os detalhes da parada estão no artigo sobre o ' },
      { text: 'SEIA suspenso e os prazos do INEMA', link: '/blog/seia-suspenso-novo-seia-prazos-licencas-inema' },
      { text: ', e o roteiro de renovação de licença está no artigo sobre ' },
      { text: 'renovação da licença de operação', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: '.' },
    ]),
    h2('O que fazer antes de 7 de dezembro'),
    bullet('Listar todas as captações da fazenda, em rio, barramento e poço, com coordenadas, vazão instalada e área irrigada por pivô.'),
    bullet('Conferir, para cada captação, se há portaria de outorga, dispensa publicada ou cadastro, e se o órgão competente é o INEMA ou a ANA.'),
    bullet('Verificar a validade de cada portaria e protocolar no SEIA as renovações que vencem nos próximos meses.'),
    bullet('Comparar vazão, período de bombeamento e pontos de captação reais com os da portaria e pedir alteração da outorga quando houver diferença.'),
    bullet('Conferir os medidores de vazão, o piezômetro e os registros de medição exigidos nas condicionantes.'),
    bullet('Regularizar poços perfurados sem APPO ou operados sem outorga antes de uma vistoria.'),
    bullet('Atualizar o CEFIR e arquivar cópias de portarias, protocolos e relatórios para consulta durante a parada.'),
    callout('alert', 'Bacias sem disponibilidade hídrica', 'Segundo o programa da FPI, a bacia do Rio Branco, em Barreiras e Riachão das Neves, está com a concessão de novas outorgas de captação suspensa por falta de disponibilidade no balanço hídrico do INEMA. Em áreas assim, ampliar a área irrigada sem outorga não tem regularização simples depois. Antes de instalar um novo pivô ou perfurar um poço, confirme a disponibilidade hídrica e a situação da bacia no INEMA.'),
    h3('Outorga em dia antes da próxima vistoria'),
    pLink([
      { text: 'A Anjos Brandão levanta as captações da propriedade, confere portarias, vazões e medidores, conduz pedidos de outorga, APPO, dispensa e renovação no INEMA e organiza o CEFIR e o licenciamento da agricultura irrigada. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' e protocole o que for necessário antes de 7 de dezembro.' },
    ]),
  ],
  seo: {
    metaTitle: 'Irrigação no Oeste da Bahia: outorga de água e fiscalização',
    metaDescription: 'O Oeste baiano passou de 332 mil hectares de pivôs. Veja quem outorga a água, o que a fiscalização confere e o que protocolar no SEIA antes de 7/12.',
    keywords: [
      'outorga de água irrigação bahia',
      'irrigação oeste da bahia',
      'outorga pivô central inema',
      'appo poço aquífero urucuia',
      'fiscalização preventiva integrada são francisco',
      'lei 11.612/2009 infrações',
      'consultoria ambiental bahia',
    ],
  },
}
