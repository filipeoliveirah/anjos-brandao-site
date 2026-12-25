import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { POST_8, POST_9, POST_10 } from './posts-8-to-10.mjs'
import { POST_11, POST_12, POST_13, POST_14 } from './posts-11-to-14.mjs'
import { POST_15, POST_16, POST_17 } from './posts-15-to-17.mjs'
import { POST_18, POST_19 } from './posts-18-to-20.mjs'
import { POST_21, POST_22, POST_23, POST_24, POST_25 } from './posts-21-to-25.mjs'
import { POST_26, POST_27, POST_28, POST_29, POST_30 } from './posts-26-to-30.mjs'
import { POST_31, POST_32, POST_33 } from './posts-31-to-33.mjs'
import { POST_34, POST_35, POST_36 } from './posts-34-to-36.mjs'
import { POST_37, POST_38, POST_39 } from './posts-37-to-39.mjs'
import { POST_40, POST_41, POST_42 } from './posts-40-to-42.mjs'
import { POST_43, POST_44, POST_45 } from './posts-43-to-45.mjs'
import { POST_46, POST_47, POST_48 } from './posts-46-to-48.mjs'
import { POST_49, POST_51 } from './posts-49-to-51.mjs'
import { POST_50 } from './post-50.mjs'
import { POST_52, POST_53, POST_54 } from './posts-52-to-54.mjs'
import { DEFAULT_AUTHOR } from './enrich-helpers.mjs'
import { PUBLISHED_AT } from './published-dates.mjs'
import { withSources } from './article-sources.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function p(text) {
  return {
    _type: 'block',
    style: 'normal',
    children: [{ _type: 'span', text }],
  }
}

function h2(text) {
  return {
    _type: 'block',
    style: 'h2',
    children: [{ _type: 'span', text }],
  }
}

function h3(text) {
  return {
    _type: 'block',
    style: 'h3',
    children: [{ _type: 'span', text }],
  }
}

function bullet(text) {
  return {
    _type: 'block',
    style: 'bullet',
    children: [{ _type: 'span', text }],
  }
}

function callout(type, title, text) {
  return {
    _type: 'callout',
    type,
    title,
    text,
  }
}

export const RAW_RICH_POSTS = [
  // ==========================================
  // ARTIGO 1: Licenciamento Ambiental no INEMA (Bahia) [PESSOAS EM CAMPO]
  // ==========================================
  {
    _id: 'post-1',
    title: 'Licenciamento no INEMA: cada fase, da LP à LO, tem estudos e condicionantes próprios',
    slug: 'guia-licenciamento-ambiental-inema-bahia',
    excerpt: 'Etapas do licenciamento ambiental no INEMA (LP, LI e LO), modalidades simplificadas, estudos exigidos e acompanhamento de condicionantes na Bahia.',
    publishedAt: '2026-08-10T10:00:00Z',
    estimatedReadTime: 10,
    featured: true,
    mainImageUrl: '/images/blog/post-1-licenciamento-inema.webp',
    mainImageAlt: 'Engenheiros ambientais realizando vistoria técnica e licenciamento ambiental no INEMA na Bahia',
    mainImageCaption: 'Inspeção técnica e conformidade de condicionantes da LP, LI e LO em obras na Bahia.',
    author: {
      name: 'Coordenação Técnica Anjos Brandão',
      role: 'Equipe de Engenharia e Consultoria Ambiental',
      bio: 'Especialistas em coordenação ambiental integrada para construção civil, infraestrutura e indústria em toda a Bahia.',
      linkedin: 'https://www.linkedin.com/company/anjos-brandao-solucoes-ambientais',
    },
    categoryIndexes: [0, 4],
    body: [
      p('O licenciamento ambiental no INEMA é a etapa regulatória que antecede a implantação e a operação de empreendimentos na Bahia. Na construção civil, na indústria, em centros logísticos, na mineração e em parques de energia solar e eólica, a data de emissão de cada licença condiciona o cronograma da obra e dá segurança jurídica a quem investe no projeto.'),
      p('Falhas na instrução do processo no SEIA (Sistema Estadual de Informações Ambientais e de Recursos Hídricos) e estudos ambientais incompletos costumam gerar pedidos de complementação, atrasos de meses no cronograma, notificações e, quando há intervenção sem licença, embargo. A seguir, descrevemos as etapas de Licença Prévia (LP), Licença de Instalação (LI) e Licença de Operação (LO) e a forma de acompanhar as condicionantes depois da emissão.'),

      h2('O que é o licenciamento ambiental e quando é obrigatório na Bahia'),
      p('O licenciamento ambiental é o procedimento administrativo pelo qual o órgão ambiental competente, no âmbito estadual baiano o Instituto do Meio Ambiente e Recursos Hídricos (INEMA), licencia a localização, a instalação, a ampliação e a operação de empreendimentos e atividades que utilizam recursos ambientais e são consideradas efetiva ou potencialmente poluidoras.'),
      p('Na Bahia, o licenciamento é regido pela Lei Estadual nº 10.431/2006, regulamentada pelo Decreto Estadual nº 14.024/2012, em conjunto com a Política Nacional do Meio Ambiente (Lei Federal nº 6.938/1981) e a Resolução CONAMA nº 237/1997. Atividades que promovem intervenção física no solo, nos recursos hídricos ou na vegetação nativa estão sujeitas à análise prévia do órgão ambiental. O enquadramento da atividade define se o processo segue o rito ordinário ou uma das modalidades simplificadas descritas mais adiante.'),

      callout('legal', 'Base legal estadual', 'A Lei Estadual nº 10.431/2006 e o Decreto nº 14.024/2012 definem as classes de empreendimentos (Classes 1 a 6) com base no porte da atividade e no seu potencial poluidor, determinando o tipo de estudo e o rito processual exigido no SEIA.'),

      h2('As três fases do rito ordinário: LP, LI e LO'),
      p('O rito ordinário é o modelo mais completo de controle ambiental. Ele se organiza em três licenças sucessivas, que acompanham o ciclo de vida do empreendimento, do planejamento ao funcionamento. Cada licença traz condicionantes que precisam estar atendidas para que a seguinte seja requerida, de modo que um atraso numa fase se reflete nas demais.'),

      h3('1. Licença Prévia (LP): viabilidade locacional e ambiental'),
      p('A Licença Prévia é concedida na fase preliminar do planejamento. Ela não autoriza nenhuma intervenção física no terreno, mas atesta que a localização escolhida é ambientalmente viável e estabelece os requisitos básicos e as condicionantes a serem atendidos nas próximas etapas.'),
      bullet('Foco técnico da análise: Zoneamento ecológico-econômico, proximidade de Áreas de Preservação Permanente (APP), Unidades de Conservação e avaliação de alternativas locacionais.'),
      bullet('Estudos ambientais comuns: Estudo de Impacto Ambiental e Relatório de Impacto Ambiental (EIA/RIMA) ou Relatório de Controle Ambiental (RCA).'),
      bullet('Validade temporal: Fixada pelo INEMA de 2 a 5 anos, de acordo com o cronograma de planejamento do projeto.'),

      h3('2. Licença de Instalação (LI): liberação das obras e canteiro'),
      p('A Licença de Instalação autoriza o início efetivo das obras de construção civil, dos serviços de terraplenagem, da abertura de acessos e da montagem das estruturas e dos equipamentos de controle ambiental. Ela é concedida depois da aprovação do Plano de Controle Ambiental (PCA) e da comprovação do atendimento das condicionantes fixadas na LP.'),
      bullet('Foco técnico da análise: Projetos de engenharia para tratamento de efluentes, drenagem pluvial, bacias de contenção e plano de gerenciamento de resíduos.'),
      bullet('Estudos complementares: Plano de Gerenciamento de Resíduos Sólidos (PGRS), Inventário Florestal e Plano de Supressão Vegetal.'),
      bullet('Validade temporal: Geralmente vinculada ao cronograma de implantação física, variando de 3 a 6 anos.'),

      h3('3. Licença de Operação (LO): autorização para o funcionamento'),
      p('A Licença de Operação autoriza o início das atividades produtivas ou comerciais do empreendimento. Sua emissão é precedida de vistoria no local pelos técnicos do INEMA, que verificam se as medidas mitigadoras previstas no PCA foram implantadas e se os padrões de emissão estão dentro dos limites normativos.'),
      bullet('Foco técnico da análise: Eficiência operacional das Estações de Tratamento de Efluentes (ETE), laudos de emissões atmosféricas, contratos com destinadores de resíduos e programas de monitoramento.'),
      bullet('Validade temporal: De 4 a 10 anos, dependendo do porte e do histórico de conformidade do empreendimento.'),

      callout('warning', 'Prazo de 120 dias para pedir a renovação da LO', 'A renovação da Licença de Operação deve ser formalmente requerida com antecedência mínima de 120 dias antes do seu vencimento (Art. 14, § 4º da LC 140/2011). Isso assegura a prorrogação automática da validade da LO até a decisão final do INEMA.'),

      h2('Modalidades especiais e simplificadas de licenciamento na Bahia'),
      p('Para atividades com menor potencial de degradação, o INEMA adota ritos diferenciados, que reduzem o número de etapas sem dispensar o controle ambiental:'),
      bullet('Licença por Adesão e Compromisso (LAC): Procedimento eletrônico destinado a atividades de baixo e médio impacto definidas em regulamento, concedido mediante declaração de adesão aos termos técnicos do órgão.'),
      bullet('Licença de regularização (LOR): Modalidade destinada a empreendimentos que já foram instalados ou estão em operação sem licença ambiental prévia, com diagnóstico detalhado de passivos.'),
      bullet('Licença ambiental simplificada (LS): Concedida em etapa única para empreendimentos de pequeno porte e baixo impacto ambiental.'),
      bullet('Licença Unificada (LU): Unifica as fases de LP, LI e/ou LO em um único procedimento para casos específicos previstos em decreto.'),

      h2('Estudos ambientais exigidos nos processos do INEMA'),
      p('A qualidade técnica dos estudos protocolados no SEIA influencia diretamente o tempo de tramitação: estudos incompletos geram pedidos de complementação, que alongam o processo. Os principais estudos exigidos pelo INEMA são:'),
      bullet('EIA/RIMA: Exigido para empreendimentos de grande porte ou com significativo impacto regional (portos, usinas hidrelétricas, grandes mineradoras, rodovias), com realização obrigatória de audiências públicas.'),
      bullet('RCA e PCA: Diagnóstico ambiental focado nas particularidades da atividade e detalhamento dos programas de controle e mitigação de impactos.'),
      bullet('PRAD (Plano de Recuperação de Áreas Degradadas): Projeto de engenharia e restauração florestal para áreas alteradas por lavra mineral ou terraplenagem.'),
      bullet('Inventário florestal e projeto de resgate de fauna: Documentos obrigatórios para a obtenção da Autorização de Supressão de Vegetação (ASV).'),

      h2('Gestão de condicionantes depois da emissão da licença'),
      p('Um erro frequente é considerar o licenciamento concluído com a emissão do documento no SEIA. A licença ambiental vem acompanhada de condicionantes técnicas com prazos próprios de cumprimento, que podem ser mensais, semestrais ou anuais, e o atendimento delas é verificado ao longo de toda a vigência.'),
      p('A falta de envio, no prazo, de laudos de monitoramento de efluentes, relatórios de destinação de resíduos ou comprovantes de compensação florestal pode gerar notificações do INEMA, autos de infração com multa e dificuldades na renovação da licença, já que o histórico de cumprimento das condicionantes é avaliado nesse momento.'),
      p('Na Anjos Brandão, esse acompanhamento é feito com uma matriz de condicionantes que relaciona cada obrigação ao seu prazo e ao comprovante protocolado, revisada em auditorias internas periódicas. Assim, o gestor sabe com antecedência o que vence em cada mês e o que já foi entregue ao órgão.'),

      callout('tip', 'Acompanhamento técnico local', 'Uma consultoria com equipe na Bahia acompanha o processo no SEIA, responde às notificações técnicas do INEMA dentro dos prazos e reduz o risco de indeferimento por falhas documentais.'),

      h2('Perguntas frequentes sobre licenciamento ambiental no INEMA (FAQ)'),
      h3('Qual o tempo médio para o INEMA emitir uma licença ambiental?'),
      p('Processos simplificados (LAC e LS) costumam ser concluídos entre poucos dias e 30 dias. Já processos ordinários com estudos ambientais detalhados (RCA/PCA ou EIA/RIMA) levam, em média, de 6 a 18 meses, conforme a rapidez nas respostas às notificações técnicas.'),
      h3('Qual o risco de operar uma atividade sem a Licença de Operação (LO)?'),
      p('Operar sem LO válida é crime ambiental previsto no Artigo 60 da Lei Federal nº 9.605/1998 (Lei de Crimes Ambientais), com pena de detenção de um a seis meses ou multa, ou ambas. Na esfera administrativa, cabem multas que podem atingir R$ 10 milhões e o embargo do estabelecimento.'),
      h3('Quem pode atuar como responsável técnico pelo licenciamento ambiental no INEMA?'),
      p('Engenheiros ambientais, civis, florestais, agrônomos, químicos, sanitaristas ou biólogos devidamente registrados nos seus respectivos conselhos de classe (CREA, CRBio, CRQ) e com a emissão formal de Anotação de Responsabilidade Técnica (ART) ou equivalente.'),
      h3('Como consultar o andamento de um processo no INEMA?'),
      p('A consulta é realizada diretamente no portal do SEIA (Sistema Estadual de Informações Ambientais e de Recursos Hídricos) mediante o número do processo ambiental ou CNPJ do empreendedor requerente.'),
    ],
    seo: {
      metaTitle: 'Licenciamento ambiental no INEMA: etapas LP, LI e LO',
      metaDescription: 'Etapas do licenciamento ambiental no INEMA (LP, LI e LO), prazos de validade, estudos exigidos e acompanhamento das condicionantes da licença.',
      keywords: ['licenciamento ambiental inema bahia', 'licenciamento ambiental na bahia', 'licença prévia LP inema', 'licença de instalação LI bahia', 'licença de operação LO inema', 'SEIA inema processo ambiental'],
    },
  },

  // ==========================================
  // ARTIGO 2: PGRS na Construção Civil
  // ==========================================
  {
    _id: 'post-2',
    title: 'O gerador responde pelos resíduos da obra: como montar o PGRS da construção civil',
    slug: 'pgrs-construcao-civil-reducao-custos-conformidade',
    excerpt: 'Como estruturar o PGRS da obra (PGRCC na Resolução CONAMA 307), classificar os resíduos das Classes A a D e reduzir gastos com a destinação de RCC.',
    publishedAt: '2026-08-04T14:30:00Z',
    estimatedReadTime: 10,
    featured: false,
    mainImageUrl: '/images/blog/post-2-pgrs-construcao-civil.webp',
    mainImageAlt: 'Central de triagem de resíduos e PGRS na construção civil com baias segregadas Classe A B e D',
    mainImageCaption: 'Segregação correta de resíduos de construção na fonte conforme a Resolução CONAMA 307.',
    author: {
      name: 'Coordenação Técnica Anjos Brandão',
      role: 'Equipe de Engenharia e Consultoria Ambiental',
      bio: 'Especialistas em coordenação ambiental integrada para construção civil, infraestrutura e indústria em toda a Bahia.',
      linkedin: 'https://www.linkedin.com/company/anjos-brandao-solucoes-ambientais',
    },
    categoryIndexes: [1, 4],
    body: [
      p('O plano de gerenciamento de resíduos mudou a forma de gerir o canteiro de obras. Durante muito tempo o entulho foi tratado como custo residual, resolvido com caçambas e descarte. Hoje o PGRS na construção civil organiza a segregação, o transporte e a destinação dos resíduos, ajuda a reduzir o desperdício de materiais e atende aos requisitos ambientais e de ESG que incorporadoras e construtoras passaram a cobrar de suas obras.'),
      p('Obras sem um plano estruturado tendem a desperdiçar insumos e ficam sujeitas a autuações das secretarias municipais de meio ambiente e do INEMA, à paralisação de frentes de trabalho e a dificuldades na obtenção do Habite-se nos municípios que exigem a comprovação da destinação dos resíduos. Este artigo apresenta as normas aplicáveis, a classificação dos resíduos conforme a Resolução CONAMA nº 307/2002 e as práticas de canteiro que reduzem o custo de destinação.'),

      h2('O que é o PGRS e qual sua base legal na construção civil'),
      p('A Resolução CONAMA nº 307/2002 chama esse documento de Plano de Gerenciamento de Resíduos da Construção Civil (PGRCC). Neste artigo usamos PGRS, sigla pela qual o plano costuma ser chamado nas obras, mas o nome dado pela norma é PGRCC. Trata-se de um documento técnico que diagnostica e quantifica os resíduos e estabelece procedimentos para todas as etapas do manejo: geração, minimização, triagem na fonte, acondicionamento, armazenamento temporário, transporte e destinação final em locais licenciados.'),
      p('A obrigação de elaborar e seguir o plano decorre do seguinte conjunto de normas:'),
      bullet('Lei federal nº 12.305/2010: Institui a Política Nacional de Resíduos Sólidos (PNRS), consagrando o princípio da responsabilidade compartilhada pelo ciclo de vida dos produtos e a proibição de descarte de resíduos em locais não autorizados.'),
      bullet('Resolução CONAMA nº 307/2002 (e alterações das Resoluções 348/2004, 431/2011 e 448/2012): Estabelece diretrizes, critérios e procedimentos para a gestão dos resíduos da construção civil, prevê o PGRCC e atribui aos geradores a responsabilidade pelo manejo dos resíduos.'),
      bullet('Normas ABNT NBR 15112 a 15116: Estabelecem diretrizes para projetos e implantação de áreas de transbordo e triagem (ATT), aterros de resíduos da construção civil e usinas de reciclagem de agregados.'),

      callout('legal', 'Responsabilidade do gerador', 'A Resolução CONAMA 307 atribui aos geradores de resíduos da construção civil a responsabilidade pelo gerenciamento desses resíduos. Em caso de destinação inadequada, o gerador pode responder nas esferas civil, penal e administrativa.'),

      h2('Classificação dos resíduos da construção civil (Classes A a D)'),
      p('Para que o plano funcione no dia a dia, a equipe de engenharia e os operários precisam saber separar os materiais nas quatro classes definidas pela resolução. A classe determina a forma de acondicionamento e o destino permitido para cada material, e a mistura entre classes compromete o reaproveitamento.'),

      h3('Resíduos Classe A: reutilizáveis e recicláveis como agregados'),
      p('São os resíduos provenientes de construções, reformas, reparos e demolições de obras de alvenaria, concreto, argamassas, blocos cerâmicos, telhas, tubos e placas de cerâmica, bem como solos resultantes de escavações e terraplenagem.'),
      bullet('Potencial de reaproveitamento: Britagem no próprio canteiro ou envio para usinas de reciclagem para uso como sub-base de vias, contrapisos não estruturais e aterros controlados.'),
      bullet('Volume médio no canteiro: Representam entre 60% e 80% do peso total de resíduos gerados na obra.'),

      h3('Resíduos Classe B: recicláveis para outras destinações'),
      p('Englobam plásticos, papel, papelão, metais (vergalhões de aço, tubulações de cobre, fiações elétricas, perfis de alumínio), vidros e madeiras (formas de concretagem, escoras, pontaletes e pallets).'),
      bullet('Potencial de reaproveitamento: Segregação limpa para comercialização com recicladores ou doação a cooperativas de catadores credenciadas, o que pode gerar receita para o empreendimento.'),

      h3('Resíduos Classe C: resíduos sem tecnologia econômica de reciclagem'),
      p('Materiais para os quais ainda não há tecnologia comercialmente viável de recuperação em larga escala, como fitas isolantes, mantas asfálticas residuais e embalagens multicamadas.'),
      bullet('Destinação: Encaminhamento para aterros industriais licenciados ou áreas de triagem autorizadas.'),

      h3('Resíduos Classe D: resíduos perigosos do canteiro'),
      p('Resíduos perigosos oriundos do processo de construção ou de reformas, tais como tintas, solventes, óleos lubrificantes de maquinário, vernizes, estopas contaminadas com graxa, lâmpadas fluorescentes e telhas de fibrocimento com amianto.'),
      bullet('Destinação obrigatória: Acondicionamento estanque em tambores rotulados e envio para incineração, coprocessamento ou aterro Classe I, acobertados por Manifesto de Transporte de Resíduos (MTR).'),

      callout('warning', 'Proibição de bota-foras clandestinos e queima', 'É expressamente vedada a disposição de resíduos de construção em corpos hídricos, encostas, áreas de preservação permanente ou terrenos baldios, bem como a queima de madeira tratada ou plástico a céu aberto.'),

      h2('Como o PGRS reduz custos diretos no canteiro'),
      p('Aplicado no dia a dia, o plano reduz custos em várias frentes da obra:'),
      bullet('Menos caçambas: A segregação correta e a compactação dos materiais evitam pagar pelo transporte de espaço vazio e reduzem o número de viagens contratadas com a transportadora.'),
      bullet('Britagem móvel e reuso de concreto: O processamento de sobras de concreto e alvenaria no canteiro transforma entulho em brita corrida e bica corrida para pavimentação, o que reduz a compra de agregados de pedreira.'),
      bullet('Venda de sucata metálica e papelão: A venda periódica de sobras de aço de armação e de embalagens de papelão gera receita que pode ser reinvestida na própria obra, por exemplo em treinamentos da equipe de campo.'),
      bullet('Prevenção de multas e paralisações: A documentação em dia reduz o risco de autos de infração e facilita a comprovação da destinação quando ela é exigida para o Habite-se municipal.'),

      h2('MTR online e rastreabilidade no SINIR'),
      p('Com a obrigatoriedade nacional do Sistema MTR Online, integrado ao SINIR, toda saída de caçamba ou caminhão do canteiro exige a emissão prévia do manifesto digital. As construtoras devem manter arquivados os Certificados de Destinação Final (CDF) emitidos pelos receptores dos resíduos, que servem de comprovação em auditorias de certificação ISO 14001 e perante os órgãos municipais. O conjunto de manifestos e certificados também permite conferir, ao fim da obra, se os volumes destinados correspondem ao que foi previsto no plano.'),

      callout('tip', 'Treinamento e cultura de canteiro limpo', 'A segregação depende sobretudo da orientação de encarregados e serventes. Estações de coleta bem sinalizadas e a inclusão do tema nos Diálogos Diários de Segurança (DDS) reduzem a mistura indevida de resíduos.'),

      h2('Perguntas frequentes sobre PGRS na construção civil (FAQ)'),
      h3('Qualquer reforma ou obra residencial pequena precisa de PGRS?'),
      p('Pequenas reformas com geração reduzida de resíduos são atendidas pelos serviços públicos municipais de coleta de entulho. Já obras de médio e grande porte, edificações verticais, loteamentos e demolições exigem o plano protocolado e aprovado, com ART.'),
      h3('Quanto tempo dura a validade de um PGRS de obra?'),
      p('O PGRS permanece válido durante todo o período de execução física da obra. Se houver alterações substanciais no projeto arquitetônico, aumento de área construída ou mudanças no método construtivo, o plano deve passar por revisão técnica.'),
      h3('Quem é o profissional habilitado para elaborar e assinar o PGRS?'),
      p('Engenheiros ambientais, civis, sanitaristas ou florestais devidamente registrados no CREA, mediante emissão formal da respectiva Anotação de Responsabilidade Técnica (ART).'),
      h3('O que acontece se uma construtora descartar entulho sem MTR?'),
      p('O transporte e o descarte sem MTR constituem infração ambiental e sujeitam a construtora e o transportador a autos de infração com multa e, conforme o caso, à apreensão do veículo e ao embargo da obra.'),
    ],
    seo: {
      metaTitle: 'PGRS na construção civil: redução de custos e normas',
      metaDescription: 'Como estruturar o PGRS da obra (PGRCC na Resolução CONAMA 307), classificar os resíduos das Classes A a D e reduzir gastos com a destinação de RCC.',
      keywords: ['PGRS na construção civil', 'PGRS construção civil', 'gestão de resíduos RCC bahia', 'classificação conama 307', 'reduzir custos caçamba entulho', 'plano gerenciamento resíduos obra'],
    },
  },

  // ==========================================
  // ARTIGO 3: Inventário Florestal e ASV
  // ==========================================
  {
    _id: 'post-3',
    title: 'Sem inventário florestal aprovado, o INEMA não emite a ASV',
    slug: 'inventario-florestal-asv-supressao-vegetal-segura',
    excerpt: 'Como o inventário florestal fundamenta a Autorização de Supressão de Vegetação (ASV) no INEMA: metodologia de campo, PAF, compensação e prazos.',
    publishedAt: '2026-07-28T09:15:00Z',
    estimatedReadTime: 10,
    featured: false,
    mainImageUrl: '/images/blog/post-3-inventario-florestal-asv.webp',
    mainImageAlt: 'Engenheiros florestais realizando medição dendrométrica DAP para inventário florestal e ASV',
    mainImageCaption: 'Levantamento fitossociológico de campo e cubagem volumétrica para aprovação de ASV no INEMA.',
    author: {
      name: 'Coordenação Técnica Anjos Brandão',
      role: 'Equipe de Engenharia e Consultoria Ambiental',
      bio: 'Especialistas em coordenação ambiental integrada para construção civil, infraestrutura e indústria em toda a Bahia.',
      linkedin: 'https://www.linkedin.com/company/anjos-brandao-solucoes-ambientais',
    },
    categoryIndexes: [2, 3],
    body: [
      p('O inventário florestal é a primeira etapa técnica para obter a ASV (Autorização de Supressão de Vegetação) em obras que precisam intervir em terrenos com vegetação nativa. Na Bahia, onde há transição entre Mata Atlântica, Cerrado e Caatinga, a limpeza de terreno ou a terraplenagem sem autorização prévia do órgão ambiental configura crime ambiental e leva à paralisação do empreendimento.'),
      p('Para liberar as frentes de serviço perante o INEMA ou o IBAMA, a equipe técnica precisa apresentar um estudo dendrométrico e fitossociológico com precisão estatística compatível com as exigências do órgão. Este artigo trata dos parâmetros da Lei da Mata Atlântica, do cálculo do volume de madeira, do Plano de Aproveitamento Florestal (PAF) e da integração com o resgate de fauna e flora.'),

      h2('O que é o inventário florestal e qual sua função na emissão da ASV'),
      p('Inventário florestal e ASV andam juntos. O inventário é o levantamento quantitativo e qualitativo dos estratos vegetais presentes na área diretamente afetada pelo empreendimento. Ele descreve a composição florística, a densidade de indivíduos por hectare, o diâmetro à altura do peito (DAP), as alturas comercial e total, o volume de biomassa lenhosa e a presença de espécies protegidas por lei.'),
      p('Sem o inventário aprovado, o órgão ambiental não tem base técnica para expedir a Autorização de Supressão de Vegetação (ASV). O inventário permite ao INEMA:'),
      bullet('Avaliar o impacto da intervenção sobre a vegetação e a fitofisionomia da microbacia hidrográfica;'),
      bullet('Identificar se existem espécies botânicas imunes ao corte ou ameaçadas de extinção (listadas pelo MMA e pela Convenção CITES);'),
      bullet('Quantificar o volume de madeira nativa a ser aproveitado ou destinado;'),
      bullet('Dimensionar a reposição florestal e a compensação ambiental exigidas.'),

      callout('legal', 'Lei da Mata Atlântica (Lei nº 11.428/2006)', 'A lei estabelece critérios específicos para intervenção no Bioma Mata Atlântica e classifica a vegetação secundária nos estágios inicial, médio e avançado de regeneração. Pelo art. 14, a supressão de vegetação primária e secundária em estágio avançado só pode ser autorizada em caso de utilidade pública; a secundária em estágio médio, nos casos de utilidade pública e de interesse social.'),

      h2('Metodologia do levantamento fitossociológico de campo'),
      p('Para que o inventário seja aceito pelo INEMA sem pedido de complementação amostral, a metodologia de campo deve seguir procedimentos científicos consolidados:'),

      h3('1. Desenho amostral e precisão estatística'),
      p('Emprega-se comumente a amostragem casual simples ou estratificada em parcelas fixas georreferenciadas (geralmente de 10x20m ou 20x50m) distribuídas de forma representativa por toda a poligonal do imóvel. O erro amostral admitido pelos órgãos fiscalizadores não pode ultrapassar 10% para um nível de probabilidade estatística de 95%. Se a variabilidade da vegetação for maior que a prevista, é preciso lançar parcelas adicionais até atingir essa precisão.'),

      h3('2. Mensuração dendrométrica e cubagem de madeira'),
      p('Todos os indivíduos arbóreos que atendem ao nível de inclusão (usualmente DAP ≥ 5,0 cm a 1,30 m do solo) são medidos com suta ou fita diamétrica. As alturas são estimadas com hipsômetro a laser ou clinômetro. Fórmulas alométricas ajustadas regionalmente calculam o volume de madeira comercial (m³) e de lenha (estéreo).'),

      h3('3. Identificação taxonômica e botânica'),
      p('Botânicos e mateiros identificam famílias, gêneros e espécies no local e coletam material fértil (flores e frutos) para herborização quando necessário. Nessa etapa se verifica a presença de espécies imunes ao corte por norma específica e de espécies ameaçadas de extinção, conforme a lista nacional publicada pela Portaria GM/MMA nº 1.783/2026, que podem restringir ou condicionar a supressão.'),

      callout('warning', 'Supressão sem ASV é crime ambiental', 'A supressão de vegetação nativa sem a ASV emitida pelo INEMA é enquadrada nos Artigos 38, 38-A e 39 da Lei nº 9.605/1998, com penas de detenção de um a três anos, multas que variam de R$ 5.000 a R$ 50.000 por hectare e obrigação civil de recuperar a área degradada.'),

      h2('Elaboração do plano de aproveitamento florestal (PAF)'),
      p('Anexo ao inventário florestal, o Plano de Aproveitamento Florestal (PAF) detalha a destinação de toda a madeira e biomassa suprimidas:'),
      bullet('Uso interno na obra ou propriedade: Utilização de troncos para estacas, mourões de cercamento, pontilhões e lenha, devidamente registrados no órgão;'),
      bullet('Comercialização externa: Exige a emissão obrigatória do Documento de Origem Florestal (DOF / Sistema DOF+ Rastreabilidade) para transporte rodoviário regular;'),
      bullet('Aproveitamento de resíduos: Trituração de galhos e copas no local para incorporação como serapilheira e matéria orgânica no solo, auxiliando no controle de processos erosivos.'),

      h2('Compensação ambiental e reposição florestal'),
      p('A compensação ambiental é a contrapartida exigida pela supressão autorizada. Na Mata Atlântica, a regra está no art. 17 da Lei nº 11.428/2006: o corte ou a supressão de vegetação primária ou secundária nos estágios médio ou avançado de regeneração fica condicionado à destinação de área equivalente à extensão da área desmatada, com as mesmas características ecológicas, na mesma bacia hidrográfica e, sempre que possível, na mesma microbacia.'),
      p('Se o órgão ambiental verificar que essa compensação é impossível, o § 1º do mesmo artigo exige a reposição florestal com espécies nativas em área equivalente à desmatada, também na mesma bacia hidrográfica. O compromisso é formalizado em Termo de Compromisso de Compensação Florestal (TCCF), conforme o Decreto Estadual nº 14.024/2012, e, quando envolve plantio, inclui a manutenção das mudas nativas por no mínimo 3 a 5 anos, até o estabelecimento do dossel florestal.'),
      p('A Anjos Brandão elabora o Projeto Técnico de Reconstituição de Flora (PTRF), com espécies pioneiras, secundárias e climácicas adaptadas à fitofisionomia regional (Mata Atlântica de Tabuleiros, Restinga ou Caatinga Hiperxerófila).'),

      h2('Integração operacional com o resgate de fauna e flora'),
      p('A ASV traz condicionantes que precisam ser cumpridas antes do corte. Antes que tratores de esteira e motosserristas iniciem a derrubada, biólogos fazem a varredura para afugentamento da fauna silvestre e o resgate de epífitas (orquídeas, bromélias e cactos), que seguem para viveiros e depois são transplantadas.'),

      callout('tip', 'Tecnologia GIS e voo com drones RTK', 'Drones com receptores RTK permitem mapear copas em 3D e quantificar clareiras de forma preliminar, o que ajuda a planejar a amostragem de campo e reduz o tempo de processamento do inventário florestal.'),

      h2('Perguntas frequentes sobre inventário florestal e ASV (FAQ)'),
      h3('Qual a validade temporal de uma Autorização de Supressão de Vegetação (ASV)?'),
      p('O prazo de validade da ASV costuma ser vinculado ao cronograma de instalação da obra (Licença de Instalação), variando geralmente entre 1 e 3 anos, podendo ser prorrogado mediante justificativa técnica formal antes do seu vencimento.'),
      h3('O que é a reposição florestal obrigatória?'),
      p('É a obrigação legal imposta a quem utiliza ou suprime matéria-prima florestal de efetuar o plantio de novas árvores nativas ou compensar financeiramente o fundo estadual de florestas na proporção do volume de madeira extraído.'),
      h3('Como é feito o inventário florestal em áreas de Caatinga?'),
      p('No bioma Caatinga, devido à elevada densidade de indivíduos ramificados e arbustivos, utilizam-se níveis de inclusão adaptados (DAP ou DNS na base do solo ≥ 3 cm), com metodologia ajustada às normas da Rede de Manejo Florestal da Caatinga.'),
      h3('Quem assina o relatório de inventário florestal?'),
      p('O documento deve ser obrigatoriamente assinado por Engenheiro Florestal ou Engenheiro Agrônomo com registro ativo no CREA e ART devidamente recolhida.'),
      h3('Qual a área exigida para compensação na Mata Atlântica?'),
      p('Para corte ou supressão de vegetação primária ou secundária em estágio médio ou avançado de regeneração, o art. 17 da Lei nº 11.428/2006 exige a destinação de área equivalente à extensão da área desmatada, com as mesmas características ecológicas e na mesma bacia hidrográfica. A lei federal não fixa proporções diferentes por estágio sucessional: a referência é a extensão da área suprimida.'),
    ],
    seo: {
      metaTitle: 'Inventário florestal e ASV na Bahia: metodologia e normas',
      metaDescription: 'Inventário florestal e Autorização de Supressão de Vegetação (ASV) no INEMA: levantamento fitossociológico, cubagem, PAF e compensação na Mata Atlântica.',
      keywords: ['inventário florestal e ASV', 'inventário florestal bahia', 'autorização de supressão de vegetação ASV', 'levantamento fitossociológico inema', 'cubagem de madeira nativa bahia', 'lei da mata atlântica supressão'],
    },
  },

  // ==========================================
  // ARTIGO 4: Renovação de Licença de Operação (LO)
  // ==========================================
  {
    _id: 'post-4',
    title: 'A renovação da LO deve ser pedida 120 dias antes do vencimento',
    slug: 'renovacao-licenca-operacao-lo-prazos-documentos-inema',
    excerpt: 'Guia prático para renovação da Licença de Operação (LO) no INEMA. Conheça a regra dos 120 dias da LC 140/2011, documentos e condicionantes.',
    publishedAt: '2026-08-18T10:00:00Z',
    estimatedReadTime: 10,
    featured: false,
    mainImageUrl: '/images/blog/post-4-renovacao-licenca-lo.webp',
    mainImageAlt: 'Auditoria de conformidade ambiental e renovação de Licença de Operação LO em planta industrial',
    mainImageCaption: 'Monitoramento de efluentes e emissões industriais para protocolo tempestivo dos 120 dias da LO.',
    author: {
      name: 'Coordenação Técnica Anjos Brandão',
      role: 'Equipe de Engenharia e Consultoria Ambiental',
      bio: 'Especialistas em coordenação ambiental integrada para construção civil, infraestrutura e indústria em toda a Bahia.',
      linkedin: 'https://www.linkedin.com/company/anjos-brandao-solucoes-ambientais',
    },
    categoryIndexes: [0, 4],
    body: [
      p('A renovação da Licença de Operação (LO) é um dos momentos mais sensíveis para a continuidade de indústrias, polos petroquímicos, usinas, mineradoras, centros de distribuição e empresas de infraestrutura na Bahia. Diferentemente da LP e da LI, ligadas à concepção e à obra, a LO acompanha o funcionamento do empreendimento, tem vigência limitada e sua renovação depende de a empresa demonstrar que cumpriu as condicionantes ao longo de todo o período anterior.'),
      p('Perder o prazo de renovação ou acumular condicionantes não atendidas tem consequências legais concretas: a empresa perde a prorrogação automática prevista em lei, passa a operar sem licença válida depois do vencimento e fica sujeita a autuação, embargo e responsabilização criminal. A seguir, explicamos a regra dos 120 dias, a documentação exigida pelo INEMA e a organização de uma auditoria de pré-renovação.'),

      h2('A regra dos 120 dias da Lei Complementar nº 140/2011'),
      p('A base da segurança jurídica na renovação da LO está no Artigo 14, § 4º da Lei Complementar Federal nº 140/2011:'),
      callout('legal', 'Texto da Lei Complementar nº 140/2011', 'A renovação de licenças ambientais deve ser requerida com antecedência mínima de 120 (cento e vinte) dias da expiração de seu prazo de validade, fixado na respectiva licença, ficando este automaticamente prorrogado até a manifestação definitiva do órgão ambiental competente.'),
      p('Pela regra federal, se o pedido for protocolado com pelo menos 120 dias de antecedência em relação ao vencimento indicado na licença, a LO em vigor fica automaticamente prorrogada até a manifestação definitiva do órgão ambiental, mesmo que o INEMA leve meses para concluir a análise técnica e emitir a nova licença. Durante esse período, o comprovante do protocolo tempestivo é o documento que demonstra a regularidade da operação em fiscalizações e auditorias.'),
      p('A contagem parte da data de validade fixada na própria licença, e não da data de emissão. Por isso, convém calcular o dia limite assim que a licença é recebida e registrá-lo no calendário da empresa, junto com os prazos das condicionantes.'),

      h2('O que acontece se o pedido for protocolado com menos de 120 dias'),
      p('Se a empresa protocolar a renovação com 119 dias, 60 dias ou na semana do vencimento, perde a prorrogação automática. A licença continua válida até a data de vencimento, mas, a partir do dia seguinte, se o INEMA ainda não tiver decidido, as consequências são:'),
      bullet('Operação sem licença válida: A atividade passa a funcionar em desacordo com a legislação ambiental, situação que pode ser constatada em qualquer fiscalização;'),
      bullet('Sanções administrativas: O órgão ambiental pode lavrar auto de infração com multa e determinar o embargo ou a suspensão da atividade;'),
      bullet('Responsabilidade penal: Operar sem licença é crime previsto no Artigo 60 da Lei nº 9.605/1998, como detalhado abaixo;'),
      bullet('Efeitos em contratos: Contratos de financiamento, apólices de seguro e certificações podem conter cláusulas que exigem licença ambiental válida, e convém verificá-las com o departamento jurídico.'),

      callout('warning', 'Responsabilidade criminal dos administradores', 'Operar sem licença ambiental válida é crime previsto no Artigo 60 da Lei Federal nº 9.605/1998, punível com detenção de um a seis meses ou multa, ou ambas. Diretores e gerentes também podem ser responsabilizados criminalmente.'),

      h2('Lista de documentos para a renovação no INEMA'),
      p('O processo de renovação no SEIA é instruído com um dossiê técnico que comprova o cumprimento das obrigações assumidas na licença anterior:'),

      h3('1. Relatório consolidado de cumprimento de condicionantes (RCCC)'),
      p('Elaborado por engenheiro ambiental com ART, o relatório analisa cada uma das condicionantes gerais e específicas da licença a vencer e apresenta laudos, fotografias, protocolos e planilhas que comprovam o atendimento. Condicionantes atendidas parcialmente ou com atraso também devem constar no relatório, com a explicação correspondente.'),

      h3('2. Laudos laboratoriais de monitoramento ambiental (INMETRO)'),
      bullet('Análises físico-químicas e microbiológicas de efluentes tratados da ETE lançados no corpo receptor ou rede pública;'),
      bullet('Laudos de emissões atmosféricas em chaminés e caldeiras e controle de qualidade do ar ambiente;'),
      bullet('Laudos de ruído ambiental perimetral em períodos diurno e noturno em conformidade com a NBR 10151 nas divisas do terreno.'),

      h3('3. Rastreabilidade de resíduos sólidos e MTRs'),
      p('Apresentação dos Manifestos de Transporte de Resíduos (MTR) digitais emitidos no SINIR, dos Certificados de Destinação Final (CDF) e das Declarações de Movimentação de Resíduos (DMR) dos últimos trimestres.'),

      h3('4. Outorgas de uso de recursos hídricos e taxas estaduais'),
      bullet('Certificado de Outorga de Captação Subterrânea/Superficial ou protocolo tempestivo de renovação de outorga;'),
      bullet('Comprovantes de pagamento da Taxa de Fiscalização Ambiental (TFA) e taxas anuais do estado da Bahia.'),

      h2('Auditoria de pré-renovação 180 dias antes do vencimento'),
      p('Para não correr o risco de perder o prazo de 120 dias, a Anjos Brandão recomenda iniciar a auditoria de pré-renovação com 180 dias de antecedência, ou seja, 60 dias antes da data limite de protocolo. Essa janela permite:'),
      bullet('Identificar relatórios em atraso ou condicionantes com pendências documentais;'),
      bullet('Realizar novas coletas laboratoriais caso algum parâmetro esteja fora do limite padrão do CONAMA;'),
      bullet('Adequar instalações físicas no canteiro ou parque fabril antes da vistoria dos fiscais do INEMA;'),
      bullet('Reduzir o risco de que notificações de exigência atrasem o deferimento da nova licença ambiental.'),

      callout('tip', 'Gestão integrada de condicionantes', 'A Anjos Brandão acompanha o calendário regulatório dos clientes, executa as coletas periódicas e programa o protocolo no INEMA com cerca de 130 dias de antecedência, deixando margem sobre o limite legal de 120 dias.'),

      h2('Perguntas frequentes sobre renovação de Licença de Operação (FAQ)'),
      h3('Se a empresa fez ampliação fabril, basta solicitar a renovação da LO?'),
      p('Não. Se houve ampliação de área construída, inclusão de novas linhas de produção ou alteração de fontes de emissão poluidora, deve-se solicitar a Licença de Alteração ou Licença de Instalação para Ampliação, cumulada com a renovação.'),
      h3('O INEMA pode indeferir a renovação da LO?'),
      p('Sim. O indeferimento ocorre quando a empresa deixa de cumprir condicionantes básicas da licença anterior, não apresenta os laudos de monitoramento exigidos ou opera em desacordo com as normas ambientais vigentes.'),
      h3('Qual o valor da taxa para renovar a LO no INEMA?'),
      p('A taxa é calculada com base na tabela de custas ambientais do estado da Bahia, variando conforme o porte da atividade (pequeno, médio ou grande) e o seu potencial poluidor (baixo, médio ou alto).'),
      h3('É possível prorrogar uma LO que já venceu sem pedido tempestivo?'),
      p('Não. Uma licença já vencida sem protocolo no prazo dos 120 dias não pode ser prorrogada tacitamente. O empreendimento precisará requerer uma Licença de Regularização (LOR) ou abrir novo processo ordinário.'),
      h3('Com que frequência ocorrem as vistorias técnicas do INEMA na renovação?'),
      p('Geralmente é realizada pelo menos uma vistoria técnica presencial dos analistas do INEMA durante a tramitação da renovação, para conferir a fidedignidade dos relatórios apresentados.'),
    ],
    seo: {
      metaTitle: 'Renovação de Licença de Operação LO: prazos e regras INEMA',
      metaDescription: 'Guia prático para renovação da Licença de Operação (LO) no INEMA. Conheça a regra dos 120 dias da LC 140/2011, documentos e condicionantes.',
      keywords: ['renovação de licença de operação LO', 'renovação de licença de operação inema', 'prazo 120 dias renovação LO', 'renovação LO bahia', 'gestão de condicionantes licença operação', 'evitar embargo licença inema'],
    },
  },

  // ==========================================
  // ARTIGO 5: Resgate de Fauna na Supressão Vegetal
  // ==========================================
  {
    _id: 'post-5',
    title: 'O resgate de fauna é condicionante da ASV e acompanha cada frente de supressão',
    slug: 'resgate-fauna-supressao-vegetal-requisitos-inema',
    excerpt: 'Como estruturar o resgate e afugentamento de fauna na supressão vegetal de obras. Protocolos de campo, salvamento de flora e exigências do INEMA.',
    publishedAt: '2026-08-21T11:00:00Z',
    estimatedReadTime: 10,
    featured: false,
    mainImageUrl: '/images/blog/post-5-resgate-fauna-supressao.webp',
    mainImageAlt: 'Biólogos e veterinários de campo em operação de resgate e afugentamento de fauna silvestre em obra',
    mainImageCaption: 'Manejo ético e salvamento da fauna nativa durante frentes de supressão de vegetação.',
    author: {
      name: 'Coordenação Técnica Anjos Brandão',
      role: 'Equipe de Engenharia e Consultoria Ambiental',
      bio: 'Especialistas em coordenação ambiental integrada para construção civil, infraestrutura e indústria em toda a Bahia.',
      linkedin: 'https://www.linkedin.com/company/anjos-brandao-solucoes-ambientais',
    },
    categoryIndexes: [3, 2],
    body: [
      p('Programas de resgate de fauna na supressão vegetal são exigidos pelos órgãos ambientais como condição para o corte de vegetação nativa. Parques solares e eólicos, loteamentos, minerodutos, rodovias e linhas de transmissão de energia na Bahia alteram a dinâmica dos ambientes naturais afetados e, por isso, exigem biólogos e veterinários em campo durante toda a operação das máquinas pesadas.'),
      p('A supressão de árvores sem as medidas prévias de afugentamento e resgate provoca a morte e o soterramento de animais silvestres e pode resultar em autuação por crime ambiental e na suspensão da Autorização de Supressão de Vegetação (ASV). Este artigo descreve os protocolos de afugentamento, triagem veterinária, salvamento de flora e destinação dos animais.'),

      h2('Por que o resgate de fauna é obrigatório perante o INEMA e o IBAMA'),
      p('A fauna silvestre brasileira é protegida pela Lei Federal nº 5.197/1967 (Lei de Proteção à Fauna) e pela Lei de Crimes Ambientais (Lei nº 9.605/1998). Causar danos físicos, morte ou estresse severo à fauna nativa sem as medidas mitigadoras previstas no licenciamento ambiental constitui ilícito penal e administrativo.'),
      p('O Programa de Afugentamento e Resgate de Fauna tem como objetivos:'),
      bullet('Estimular a evasão voluntária de espécies com alta mobilidade (aves e grandes mamíferos) antes do avanço das máquinas;'),
      bullet('Resgatar ativamente espécies de baixa mobilidade (anfíbios, répteis, filhotes em ninhos, tatus, preguiças e pequenos roedores);'),
      bullet('Prestar atendimento médico-veterinário emergencial a indivíduos feridos durante as operações;'),
      bullet('Realizar a soltura segura e monitorada dos animais em Áreas de Soltura de Animais Silvestres (ASAS) previamente cadastradas no INEMA.'),

      callout('legal', 'Condicionante da ASV e da Licença de Instalação', 'O Plano de Trabalho de Fauna aprovado pelo INEMA integra a ASV. Iniciar o corte de vegetação sem a equipe de biologia em campo descumpre a autorização e pode levar à sua suspensão e à autuação do empreendedor.'),

      h2('As 4 fases do protocolo operacional de campo'),
      p('A operação de resgate exige coordenação diária entre a equipe de biologia e os operadores de tratores e motosserras. Antes de cada jornada, as duas equipes combinam o talhão a ser suprimido, a sequência do corte e os momentos de parada para inspeção:'),

      h3('1. Varredura prévia e técnicas de afugentamento direcionado'),
      p('Nas primeiras horas da manhã, antes de as máquinas serem ligadas, biólogos e mateiros percorrem a pé todo o talhão delimitado para o corte do dia. Com estímulos sonoros e visuais controlados, induzem a fuga dos animais silvestres em direção aos fragmentos de vegetação vizinhos. Por isso, o sentido do avanço do corte deve ser planejado para conduzir a fauna até esses fragmentos, e não para áreas isoladas.'),

      h3('2. Acompanhamento contínuo da derrubada das árvores'),
      p('Os biólogos se posicionam nas laterais de segurança da frente de máquinas e acompanham a queda de cada árvore. Logo depois, a equipe inspeciona:'),
      bullet('Copas caídas e galhos secos (abrigos de ninhos, filhotes e aves noturnas);'),
      bullet('Ocos de troncos e cascas soltas (esconderijos comuns de morcegos, serpentes e lagartos);'),
      bullet('A camada de serapilheira e tocas subterrâneas abertas pelas esteiras dos tratores.'),

      h3('3. Resgate ativo e triagem médico-veterinária'),
      p('Os animais encontrados são capturados com equipamentos de proteção individual e instrumentos adequados a cada grupo (pinças herpetológicas, puçás, ganchos e caixas de transporte ventiladas). No posto de atendimento de campo, passam por:'),
      bullet('Identificação da espécie e registro das coordenadas geográficas do resgate;'),
      bullet('Exame físico completo, pesagem, medição biométrica e avaliação de hidratação;'),
      bullet('Curativos e medicação em casos de escoriações ou fraturas leves.'),

      h3('4. Destinação ética e soltura monitorada'),
      p('Animais clinicamente saudáveis são soltos no mesmo dia em fragmentos de mata nativa contínuos e preservados (Áreas de Soltura ou Reservas Legais homologadas). Animais com ferimentos graves, que precisam de cirurgia ou reabilitação prolongada, são encaminhados formalmente ao Centro de Triagem de Animais Silvestres (CETAS) do IBAMA ou do INEMA.'),

      callout('warning', 'Procedimentos para espécies ameaçadas de extinção', 'A captura de espécimes que constam nas listas oficiais de espécies ameaçadas (MMA/IUCN) exige registro fotográfico detalhado, marcação com microchip ou anilha e comunicação técnica ao órgão ambiental, nos termos do plano de trabalho aprovado.'),

      h2('Salvamento de flora, epífitas e germoplasma botânico'),
      p('O resgate abrange também a flora fixada nas árvores que serão derrubadas:'),
      bullet('Resgate de epífitas: Coleta cuidadosa de orquídeas, bromélias, cactos e pteridófitas aderidas aos troncos e galhos;'),
      bullet('Aclimatação em viveiro: Manutenção das plantas resgatadas em viveiros sombreados com rega controlada;'),
      bullet('Transplante e enriquecimento: Reintrodução das epífitas em áreas de compensação florestal ou corredores ecológicos da propriedade.'),

      h2('Equipamentos e infraestrutura de apoio em campo'),
      p('Para proteger os profissionais e os animais resgatados, a equipe de biologia precisa dispor de infraestrutura móvel no canteiro:'),
      bullet('Equipamentos de proteção individual (EPI): Perneiras de couro contra animais peçonhentos, luvas de raspa e nitrílicas, capacetes e óculos de proteção;'),
      bullet('Instrumentos de captura e manejo: Pinças herpetológicas, ganchos de serpente, puçás, cambões para mamíferos e caixas de transporte isotérmicas perfuradas;'),
      bullet('Ambulatório veterinário de campanha: Módulos climatizados dotados de balança de precisão, foco cirúrgico portátil, kits de sutura, soro e medicamentos de emergência.'),

      callout('tip', 'Integração com o cronograma da obra', 'A Anjos Brandão planeja a varredura e o resgate em conjunto com a frente de obra, para que a equipe de biologia anteceda o corte de cada talhão e as frentes de terraplenagem e supressão não precisem aguardar a vistoria.'),

      h2('Perguntas frequentes sobre resgate de fauna (FAQ)'),
      h3('Qualquer supressão vegetal exige equipe de resgate de fauna?'),
      p('Empreendimentos licenciados por órgãos estaduais (INEMA) ou federais (IBAMA) que envolvem corte de vegetação nativa em áreas contínuas trazem o programa de fauna como condicionante obrigatória na licença.'),
      h3('O que acontece com animais peçonhentos capturados na obra?'),
      p('Serpentes peçonhentas (jararacas, cascavéis) e escorpiões são capturados com pinças apropriadas e podem ser doados a centros de pesquisa e produção de soro antiofídico ou soltos em áreas de preservação afastadas de núcleos habitados.'),
      h3('Quais relatórios devem ser entregues ao INEMA após a supressão?'),
      p('Deve ser protocolado o Relatório Consolidado do Programa de Resgate de Fauna e Flora, com a relação completa das espécies catalogadas, quantitativo de indivíduos resgatados e soltos, coordenadas geográficas e ART do responsável técnico.'),
      h3('Quem pode coordenar o programa de resgate de fauna?'),
      p('Biólogos e médicos veterinários com registro profissional ativo no CRBio ou CRMV e experiência comprovada em ecologia de campo e manejo de fauna silvestre.'),
      h3('Qual a estrutura necessária para o posto veterinário de campo?'),
      p('Uma estrutura móvel climatizada contendo mesa cirúrgica básica, medicamentos de suporte (analgésicos, antibióticos, fluidoterapia), oxigenoterapia e caixas de contenção individualizadas.'),
    ],
    seo: {
      metaTitle: 'Resgate de fauna na supressão vegetal: protocolos e leis',
      metaDescription: 'Como estruturar o resgate e afugentamento de fauna na supressão vegetal de obras. Protocolos de campo, salvamento de flora e exigências do INEMA.',
      keywords: ['resgate de fauna na supressão vegetal', 'resgate de fauna supressão vegetal', 'afugentamento de fauna obras bahia', 'condicionante fauna ASV inema', 'salvamento de flora epífitas', 'CETAS resgate de animais bahia'],
    },
  },

  // ==========================================
  // ARTIGO 6: MTR Online e Resíduos Classe I
  // ==========================================
  {
    _id: 'post-6',
    title: 'Todo resíduo perigoso transportado exige MTR, e o gerador responde pelo destino final',
    slug: 'mtr-online-gestao-residuos-perigosos-classe-1',
    excerpt: 'Como emitir o MTR no SINIR e gerir resíduos perigosos Classe I em canteiros e indústrias na Bahia: classificação, armazenamento, transporte e CDF.',
    publishedAt: '2026-08-23T08:30:00Z',
    estimatedReadTime: 10,
    featured: false,
    mainImageUrl: '/images/blog/post-6-mtr-residuos-perigosos.webp',
    mainImageAlt: 'Abrigo temporário de resíduos Classe I perigosos em conformidade com a NBR 12235 e MTR online',
    mainImageCaption: 'Rastreabilidade digital total de resíduos perigosos no SINIR e acondicionamento seguro.',
    author: {
      name: 'Coordenação Técnica Anjos Brandão',
      role: 'Equipe de Engenharia e Consultoria Ambiental',
      bio: 'Especialistas em coordenação ambiental integrada para construção civil, infraestrutura e indústria em toda a Bahia.',
      linkedin: 'https://www.linkedin.com/company/anjos-brandao-solucoes-ambientais',
    },
    categoryIndexes: [1, 4],
    body: [
      p('A emissão do MTR online e a gestão de resíduos perigosos Classe I estão entre os pontos mais fiscalizados da gestão ambiental no Brasil. Com o sistema do Ministério do Meio Ambiente no SINIR (Sistema Nacional de Informações sobre a Gestão dos Resíduos Sólidos) e os controles de órgãos estaduais como o INEMA, cada carga de resíduo perigoso gerada em indústrias, canteiros de obras da construção civil, concessionárias e mineradoras fica registrada do embarque à destinação final.'),
      p('A destinação inadequada de materiais contaminados, ou o transporte sem o manifesto eletrônico, expõe a empresa à responsabilidade civil ambiental, que é objetiva e solidária entre os participantes da cadeia. Este artigo explica a classificação da ABNT NBR 10004, a emissão do Manifesto de Transporte de Resíduos (MTR) digital, as regras de armazenamento temporário da NBR 12235 e a emissão do Certificado de Destinação Final (CDF).'),

      h2('O que são resíduos Classe I (perigosos) segundo a ABNT NBR 10004'),
      p('A norma técnica ABNT NBR 10004 classifica os resíduos sólidos quanto aos seus riscos potenciais ao meio ambiente e à saúde pública. Os resíduos de Classe I (Perigosos) são aqueles que apresentam periculosidade associada a pelo menos uma das seguintes propriedades:'),
      bullet('Inflamabilidade: Resíduos líquidos com ponto de fulgor inferior a 60°C ou sólidos capazes de provocar fogo por fricção (solventes, tintas, combustíveis residuais);'),
      bullet('Corrosividade: Substâncias aquosas com pH ≤ 2 ou ≥ 12,5 capazes de corroer recipientes metálicos (ácidos industriais, decapantes, baterias);'),
      bullet('Reatividade: Materiais instáveis que reagem violentamente com água ou liberam gases tóxicos sob condições normais de temperatura e pressão;'),
      bullet('Toxicidade: Compostos que contêm agentes tóxicos, metais pesados (chumbo, mercúrio, cádmio), pesticidas ou agentes carcinogênicos e mutagênicos;'),
      bullet('Patogenicidade: Resíduos que contêm microrganismos patogênicos (resíduos biológicos de ambulatórios e serviços de saúde).'),

      h2('Principais resíduos perigosos em obras e plantas industriais'),
      p('Na rotina de canteiros e fábricas, os resíduos Classe I mais comuns são:'),
      bullet('Estopas, panos, trapos, serragem e EPIs (luvas, botas) impregnados com óleo lubrificante, graxa ou combustíveis;'),
      bullet('Latas e recipientes usados de tintas sintéticas, solventes, adesivos, vernizes e impermeabilizantes asfálticos;'),
      bullet('Lâmpadas fluorescentes e a vapor de mercúrio descartadas;'),
      bullet('Baterias de chumbo-ácido de caminhões e geradores, pilhas industriais e óleos dielétricos de transformadores;'),
      bullet('Solos e materiais absorventes contaminados em virtude de vazamentos acidentais em frentes de serviço.'),

      callout('legal', 'Portaria MMA nº 280/2020 e obrigatoriedade nacional', 'A Portaria MMA nº 280/2020 instituiu o MTR Nacional digital no âmbito do SINIR e tornou obrigatória a emissão do manifesto eletrônico em todo o território brasileiro.'),

      h2('O ciclo do MTR online no SINIR e nos órgãos estaduais'),
      p('O sistema funciona como uma cadeia de custódia que liga os três agentes responsáveis: gerador, transportador e destinador. Cada um registra a sua etapa, e o ciclo só se encerra quando o destinador confirma o recebimento da carga:'),

      h3('1. Emissão do MTR pelo gerador (antes do embarque)'),
      p('O responsável pelo canteiro ou pela fábrica acessa o portal do SINIR/INEMA, seleciona a tipologia do resíduo (código IBAMA), informa a quantidade estimada (peso em toneladas ou volume em m³) e o tipo de acondicionamento (tambor, bombona, caçamba estanque) e vincula o transportador e o destinador final licenciados. O MTR é impresso ou disponibilizado em meio digital para acompanhar o caminhão. Os dados declarados devem corresponder ao que de fato embarca, porque o destinador confere a carga na chegada.'),

      h3('2. Transporte com documentação de produtos perigosos'),
      p('O motorista e o veículo da transportadora devem possuir certificação para transporte de cargas perigosas (Resolução ANTT nº 5.947/2021), portando a ficha de emergência, kit de contenção de vazamentos e sinalização de risco padronizada.'),

      h3('3. Recebimento e emissão do CDF pelo destinador final'),
      p('Ao chegar à unidade de destinação licenciada (aterro industrial Classe I, usina de coprocessamento em fornos de cimento ou incinerador), o destinador pesa a carga na balança rodoviária, confirma o recebimento no SINIR e emite o Certificado de Destinação Final (CDF), que atesta a destruição térmica ou a disposição controlada do resíduo.'),

      callout('warning', 'Responsabilidade solidária e imprescritível', 'O gerador do resíduo responde solidariamente por dano ambiental, vazamento em rodovia ou descarte em local clandestino praticado pelo transportador ou pelo destinador contratado. A obrigação de reparar o dano ambiental não prescreve.'),

      h2('Normas de armazenamento temporário de resíduos perigosos (NBR 12235)'),
      p('Enquanto aguardam o transporte, os resíduos Classe I devem ficar em abrigo temporário que atenda à norma ABNT NBR 12235:'),
      bullet('Piso impermeabilizado: Concreto armado com acabamento em pintura epóxi ou geomembrana PEAD para impedir a percolação de líquidos no solo;'),
      bullet('Bacia de contenção de derramamentos: Muretas ou canaletas com capacidade de retenção mínima de 110% do volume do maior recipiente estocado;'),
      bullet('Cobertura e ventilação: Telhado para proteção contra sol e chuva e laterais ventiladas para evitar acúmulo de vapores inflamáveis;'),
      bullet('Sinalização de segurança: Placas com símbolos de risco conforme NBR 7500, rotulagem individual de tambores e extintores de pó químico na entrada.'),

      callout('tip', 'Auditoria e homologação de destinadores', 'A Anjos Brandão executa a auditoria de segunda parte em transportadores e destinadores de resíduos, verificando a validade da Licença de Operação (LO) e a capacidade nominal de queima ou disposição antes da assinatura dos contratos.'),

      h2('Perguntas frequentes sobre MTR online e resíduos Classe I (FAQ)'),
      h3('O que é a DMR (declaração de movimentação de resíduos)?'),
      p('A DMR é a declaração trimestral emitida no SINIR por geradores, transportadores e destinadores, que consolida os MTRs e CDFs do período. A DMR de cada trimestre é enviada no mês seguinte ao fim do período: de 1º a 30 de abril (1º trimestre), de 1º a 31 de julho (2º trimestre), de 1º a 31 de outubro (3º trimestre) e de 1º a 31 de janeiro (4º trimestre).'),
      h3('O que acontece se uma empresa transportar resíduos perigosos sem MTR?'),
      p('O transporte de resíduos perigosos sem MTR pode configurar crime ambiental e infração administrativa, com autos de infração, multas e, conforme o caso, apreensão do veículo pela Polícia Rodoviária Federal ou Estadual.'),
      h3('Pode-se misturar resíduos perigosos com entulho comum de obra?'),
      p('Não. A mistura contamina todo o lote de entulho Classe A: a caçamba inteira passa a ser tratada como resíduo Classe I, com custo de destinação muito maior.'),
      h3('Quem é o responsável por cadastrar os resíduos no SINIR?'),
      p('O responsável técnico ambiental ou gestor de SMS da empresa geradora, utilizando o certificado digital ou login corporativo cadastrado no sistema federal.'),
      h3('Qual a diferença entre coprocessamento e incineração de resíduos Classe I?'),
      p('A incineração queima os resíduos em fornos térmicos com tratamento dos gases. O coprocessamento utiliza os resíduos como substituto energético ou matéria-prima em fornos de clínquer na fabricação de cimento, destruindo termicamente o resíduo sem gerar cinzas residuais.'),
    ],
    seo: {
      metaTitle: 'MTR online e resíduos perigosos classe 1: guia SINIR',
      metaDescription: 'Como emitir o MTR no SINIR e gerir resíduos perigosos Classe I em canteiros e indústrias na Bahia: classificação, armazenamento, transporte e CDF.',
      keywords: ['MTR online e resíduos perigosos classe 1', 'MTR online resíduos perigosos classe 1', 'MTR online sinir bahia', 'gestão de resíduos classe I perigosos', 'emissão MTR eletrônico', 'certificado destinação final CDF', 'armazenamento resíduos perigosos NBR 12235'],
    },
  },

  // ==========================================
  // ARTIGO 7: Due Diligence Ambiental na Compra de Terrenos
  // ==========================================
  {
    _id: 'post-7',
    title: 'Investigação ambiental na compra de terrenos: quem compra responde pelo passivo',
    slug: 'due-diligence-ambiental-compra-terrenos-loteamentos',
    excerpt: 'A investigação ambiental antes da compra (Fases I e II da NBR 15515) identifica contaminação, APP e restrições cujo passivo passa ao comprador.',
    publishedAt: '2026-08-25T15:00:00Z',
    estimatedReadTime: 11,
    featured: false,
    mainImageUrl: '/images/blog/post-7-due-diligence-terrenos.webp',
    mainImageAlt: 'Equipe de engenharia ambiental coletando amostras de solo e água subterrânea para Due Diligence',
    mainImageCaption: 'Investigação preliminar e confirmatória NBR 15515 para diagnóstico de passivos em terrenos.',
    author: {
      name: 'Coordenação Técnica Anjos Brandão',
      role: 'Equipe de Engenharia e Consultoria Ambiental',
      bio: 'Especialistas em coordenação ambiental integrada para construção civil, infraestrutura e indústria em toda a Bahia.',
      linkedin: 'https://www.linkedin.com/company/anjos-brandao-solucoes-ambientais',
    },
    categoryIndexes: [4, 0],
    body: [
      p('A investigação ambiental na compra de terrenos, trabalho que o mercado chama de due diligence ambiental, tornou-se uma etapa preventiva habitual para incorporadoras imobiliárias, fundos de investimento imobiliário (FIIs), loteadoras e indústrias. Glebas rurais e terrenos urbanos destinados a condomínios, galpões logísticos ou plantas industriais podem carregar passivos que não aparecem nas certidões do cartório de registro de imóveis.'),
      p('No direito brasileiro, passivos ambientais como solo contaminado por produtos químicos, água subterrânea poluída ou desmatamento ilegal antigo acompanham o imóvel, e quem adquire a área assume a obrigação de reparar o dano. A seguir, explicamos a responsabilidade propter rem, a Súmula 623 do STJ, as etapas de Avaliação Fase I e Fase II (NBR 15515) e o uso do laudo na negociação do contrato de compra e venda.'),

      h2('A obrigação propter rem e a Súmula 623 do STJ'),
      p('O principal risco jurídico na compra de imóveis está na responsabilidade civil ambiental objetiva e na sua natureza propter rem, isto é, uma obrigação que adere à coisa e acompanha o imóvel, independentemente de quem causou a degradação:'),
      callout('legal', 'Súmula 623 do Superior Tribunal de Justiça (STJ)', 'As obrigações ambientais possuem natureza propter rem, sendo admissível cobrá-las do proprietário ou possuidor atual e/ou dos anteriores, à escolha do credor (Ministério Público ou órgão ambiental).'),
      p('Na prática, se uma empresa adquire um terreno onde funcionou, há 30 anos, um posto de combustíveis com tanques com vazamento, uma fábrica que descartava solventes de forma clandestina ou um antigo curtume, a obrigação de custear a remediação pode ser cobrada diretamente dela, ainda que tenha comprado de boa-fé. Como a súmula permite cobrar o proprietário atual ou os anteriores, à escolha do credor, o comprador não pode contar com a responsabilização do antigo dono para se proteger.'),

      h2('As fases da investigação ambiental (ABNT NBR 15515)'),
      p('A investigação de passivos segue padrões metodológicos reconhecidos, como a norma ASTM E1527 e a ABNT NBR 15515:'),

      h3('1. Avaliação ambiental preliminar (Fase I - NBR 15515-1)'),
      p('A Fase I é um diagnóstico documental, histórico e visual, sem perfurações de solo. Seu objetivo é identificar Áreas com Potencial de Contaminação (AP):'),
      bullet('Análise multitemporal de satélite: Avaliação de imagens orbitais e fotografias aéreas históricas desde a década de 1970 para mapear antigas lagoas de decantação, aterros ou depósitos de resíduos soterrados;'),
      bullet('Checagem em bancos de dados públicos: Consulta formal a certidões de autos de infração e termos de embargo no IBAMA, INEMA e Secretarias Municipais;'),
      bullet('Entrevistas estruturadas: Coleta de depoimentos de vizinhos antigos, ex-funcionários e moradores do entorno;'),
      bullet('Vistoria técnica no local: Inspeção visual de trincas em pisos industriais, manchas de óleo no solo, vegetação com sinais de estresse fitotóxico e odores característicos.'),

      h3('2. Investigação confirmatória de solo e água (Fase II - NBR 15515-2)'),
      p('Se a Fase I apontar indícios de contaminação, recomenda-se executar a Fase II antes da assinatura da escritura:'),
      bullet('Sondagens mecanizadas de solo: Perfurações georreferenciadas com coleta de testemunhos de solo em diversas profundidades;'),
      bullet('Instalação de poços de monitoramento: Perfuração de poços piezométricos para amostragem de água subterrânea do lençol freático;'),
      bullet('Análises laboratoriais acreditadas: Ensaios químicos para hidrocarbonetos de petróleo (BTEX, HPA), metais pesados (chumbo, cromo, mercúrio), pesticidas organoclorados e solventes clorados (VOCs), comparando os resultados com os Valores Orientadores da Resolução CONAMA nº 420/2009.'),

      callout('warning', 'O custo da remediação pode superar o valor do terreno', 'A remediação de solos e aquíferos por dessorção térmica, oxidação química ou bombeamento e tratamento pode custar mais do que o valor de mercado da própria área e, em alguns casos, inviabilizar o empreendimento.'),

      h2('Diagnóstico de restrições florestais, APP e CAR/CEFIR'),
      p('Além da contaminação química, a investigação ambiental na compra do imóvel avalia quanto da gleba poderá de fato ser aproveitado:'),
      bullet('Demarcação de Áreas de Preservação Permanente (APP): Identificação georreferenciada de nascentes, cursos hídricos perenes ou intermitentes, topos de morro e manguezais, calculando a área não edificável obrigatória;'),
      bullet('Estágio de regeneração da Mata Atlântica: Classificação dos fragmentos florestais conforme a Lei Federal nº 11.428/2006 para determinar se o INEMA autorizará a supressão para o loteamento;'),
      bullet('Análise do cadastro florestal (CAR / CEFIR): Verificação de sobreposições de Reserva Legal, litígios possessórios com vizinhos e proximidade de Unidades de Conservação e terras indígenas ou quilombolas.'),

      h2('Uso do laudo na negociação comercial'),
      p('O resultado da investigação orienta a negociação e protege o capital do comprador:'),
      bullet('Redução do preço de aquisição: Desconto no valor da gleba proporcional ao custo orçado para a regularização ambiental e a remediação;'),
      bullet('Cláusulas de indenização: Responsabilidade expressa do vendedor por passivos ambientais anteriores à venda, registrada no contrato de compra e venda. A cláusula não impede a cobrança pelo órgão ambiental, mas permite ao comprador buscar o ressarcimento junto ao vendedor;'),
      bullet('Retenção de preço em conta vinculada: Parte do pagamento fica retida até a emissão formal da Licença Prévia ou da certidão de baixa do passivo pelo órgão ambiental.'),

      callout('tip', 'Laudo nos padrões do IFC', 'O laudo de investigação ambiental emitido pela Anjos Brandão segue os padrões do IFC (International Finance Corporation) e os Princípios do Equador, referências usadas por financiadores na captação de debêntures e fundos imobiliários.'),

      h2('Perguntas frequentes sobre investigação ambiental na compra de terrenos (FAQ)'),
      h3('Quanto tempo leva a Fase I da investigação ambiental?'),
      p('O levantamento histórico documental e a vistoria de campo da Fase I costumam ser concluídos no prazo de 10 a 20 dias úteis.'),
      h3('O que fazer se a Fase II confirmar contaminação no terreno?'),
      p('O comprador tem três caminhos: desistir da compra, sem penalidades se o contrato previr essa condição; renegociar o valor do imóvel, deduzindo o custo do plano de remediação; ou condicionar a escritura à descontaminação prévia pelo vendedor.'),
      h3('Qual a validade de um laudo de investigação ambiental?'),
      p('Recomenda-se que o laudo tenha sido emitido no máximo 6 a 12 meses antes do fechamento da transação imobiliária, para reduzir a chance de que uma nova atividade poluidora tenha ocorrido no período.'),
      h3('Quem é o profissional habilitado para emitir o laudo?'),
      p('Engenheiros ambientais, geólogos, engenheiros civis e sanitaristas com registro profissional ativo no CREA e emissão obrigatória de ART.'),
      h3('A investigação ambiental substitui a certidão negativa de débitos ambientais?'),
      p('Não. A certidão negativa atesta apenas que não há multas pendentes inscritas em dívida ativa no nome do proprietário. A investigação ambiental verifica a condição física do solo e da água e pode identificar passivos que o próprio órgão ambiental ainda desconhece.'),
    ],
    seo: {
      metaTitle: 'Investigação ambiental na compra de terrenos',
      metaDescription: 'Investigação ambiental na compra de terrenos: Súmula 623 do STJ, Fases I e II da NBR 15515, APP, CAR e cláusulas de proteção no contrato de compra.',
      keywords: ['due diligence ambiental na compra de terrenos', 'due diligence ambiental compra terrenos', 'passivo ambiental propter rem sumula 623 stj', 'investigação ambiental preliminar NBR 15515', 'avaliação passivo ambiental terreno loteamento', 'risco contaminação solo água subterrânea'],
    },
  },

  // ==========================================
  // ARTIGOS 8 a 20: ALTA DENSIDADE TÉCNICA (≥ 1.000 PALAVRAS CADA)
  // ==========================================
  POST_8,
  POST_9,
  POST_10,
  POST_11,
  POST_12,
  POST_13,
  POST_14,
  POST_15,
  POST_16,
  POST_17,
  POST_18,
  POST_19,
  POST_21,
  POST_22,
  POST_23,
  POST_24,
  POST_25,
  POST_26,
  POST_27,
  POST_28,
  POST_29,
  POST_30,
  POST_31,
  POST_32,
  POST_33,
  POST_34,
  POST_35,
  POST_36,
  POST_37,
  POST_38,
  POST_39,
  POST_40,
  POST_41,
  POST_42,
  POST_43,
  POST_44,
  POST_45,
  POST_46,
  POST_47,
  POST_48,
  POST_49,
  POST_50,
  POST_51,
  POST_52,
  POST_53,
  POST_54,
]

// ==========================================
// ORDENAÇÃO ALTERNADA: Cenário / Paisagem ↔ Pessoas em Campo
// ==========================================
const ALTERNATING_ORDER = [
  "post-52", // [Cenário] Resolução CONAMA 520/2026, lançamento de efluentes, revoga a 430
  "post-53", // [Cenário] Lei 15.587/2026, tráfico de fauna, e Operação Fauna III do INEMA
  "post-54", // [Cenário] Armazenamento de energia em baterias, Decreto 24.306/2026 e nota técnica da EPE
  "post-49", // [Cenário] CONAMA de dezembro de 2026, grandes geradores, fiscalização de resíduos e RETP
  "post-50", // [Cenário] Operação em Vitória da Conquista, transporte de produtos perigosos
  "post-51", // [Cenário] Licença de Alteração (LA) no INEMA
  "post-46", // [Cenário] STF, ADI 6.528, dispensa de alvará para baixo risco e licenciamento
  "post-47", // [Cenário] LAC em Porto Seguro, Portaria SEMAC 006/2026
  "post-48", // [Cenário] PNSB 2024 do IBGE, lixões e responsabilidade do gerador
  "post-43", // [Cenário] Acordo de São Tomé de Paripe e gerenciamento de áreas contaminadas
  "post-44", // [Cenário] Eólicas e solares na Caatinga (MapBiomas) e ASV
  "post-45", // [Cenário] Irrigação no Oeste, outorga de água e FPI do São Francisco
  "post-40", // [Cenário] SEIA fora do ar de 7/12 a 4/1 (Portaria INEMA 35.647/2026)
  "post-41", // [Cenário] Pesquisa mineral exige licença ambiental (Itarantim)
  "post-42", // [Cenário] Unidade de conservação e zona de amortecimento (Lei 15.190/2025)
  "post-37", // [Cenário] Chuvas extremas e plano de emergência (protocolo COP31)
  "post-38", // [Cenário] Loteamento sem registro e Lei 6.766/1979
  "post-39", // [Cenário] Supressão de Mata Atlântica, Lei 11.428/2006
  "post-34", // [Cenário] COP31 e calendário do SBCE (Portaria 3.199/2026)
  "post-35", // [Cenário] Queima controlada suspensa na Bahia (Portaria INEMA 35.277)
  "post-36", // [Cenário] Lei Geral do Licenciamento e o julgamento no STF
  "post-31", // [Cenário] CEFIR e CAR na Bahia
  "post-32", // [Cenário] Lançamento de Efluentes CONAMA 430
  "post-33", // [Cenário] Inventário de GEE, SBCE e CVM 193
  "post-26", // [Cenário] EIA/RIMA e Audiência Pública no INEMA
  "post-27", // [Cenário] TCFA, CTF e RAPP do IBAMA
  "post-28", // [Cenário] Postos e Tanques de Combustível CONAMA 273
  "post-29", // [Cenário] Emissões Atmosféricas e Ruído
  "post-30", // [Cenário] Licenciamento Municipal e APP Urbana
  "post-21", // [Cenário] Compensação de Reserva Legal e TCRA
  "post-22", // [Pessoas] Gerenciamento de Áreas Contaminadas (GAC)
  "post-23", // [Cenário] Dragagem Portuária e Baía de Todos os Santos
  "post-24", // [Pessoas] Simulado de Emergência PEI / PAE
  "post-25", // [Cenário] Licença Unificada e RAP Industrial
  "post-15", // [Cenário] Outorga de Recursos Hídricos no INEMA
  "post-16", // [Pessoas] Bioengenharia de Solos e PRAD
  "post-17", // [Cenário] PCA e RCA em Mineração e Indústria
  "post-18", // [Pessoas] Logística Reversa e DMR no SINIR
  "post-19", // [Cenário] Fauna em Linhas de Transmissão
  "post-10", // [Cenário] Governança ESG Monumental
  "post-1",  // [Pessoas] Licenciamento Ambiental no INEMA
  "post-8",  // [Cenário] Viaduto Verde e Passagem de Fauna
  "post-2",  // [Pessoas] PGRS na Construção Civil
  "post-11", // [Cenário] Energia Solar e Eólica Subestação
  "post-3",  // [Pessoas] Inventário Florestal e ASV
  "post-9",  // [Cenário] Viveiro Técnico de Flora e PRAD
  "post-4",  // [Pessoas] Renovação de Licença de Operação (LO)
  "post-12", // [Cenário] Inventário Florestal Contínuo e Passarela
  "post-5",  // [Pessoas] Resgate de Fauna em Obras
  "post-13", // [Cenário] Economia Circular e PGRS Industrial
  "post-7",  // [Pessoas] Due Diligence Ambiental em Terrenos
  "post-14", // [Cenário] Corredores Ecológicos Urbanos
  "post-6",  // [Pessoas] MTR Online e Resíduos Perigosos
]

const baseDate = new Date("2026-12-21T13:00:00Z")
const rawMap = new Map(RAW_RICH_POSTS.map(p => [p._id, p]))

export const RICH_POSTS = ALTERNATING_ORDER.map((id, index) => {
  const post = rawMap.get(id)
  if (!post) throw new Error(`Post ${id} não encontrado na lista RAW!`)
  
  // Clonar para não alterar referência direta
  const cloned = { ...post }
  // Data fixa da publicação original; a data calculada só vale para artigo ainda sem registro.
  cloned.publishedAt = PUBLISHED_AT[id] || new Date(baseDate.getTime() - index * 86400000 * 2).toISOString()
  cloned.featured = index === 0
  cloned.author = DEFAULT_AUTHOR
  // Seção "Fontes consultadas" com os links oficiais das normas citadas no texto.
  return withSources(cloned)
})


