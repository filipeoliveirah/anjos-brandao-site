import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'

const REUNIAO = 'https://conama.mma.gov.br/index.php?option=com_sisconama&view=reuniao&id=2715'
const RESULTADO = 'https://conama.mma.gov.br/index.php?option=com_sisconama&task=documento.download&id=27743'
const MINUTA_GERADORES = 'https://conama.mma.gov.br/index.php?option=com_sisconama&task=documento.download&id=27714'
const MINUTA_RETP = 'https://conama.mma.gov.br/index.php?option=com_sisconama&task=documento.download&id=27715'

// ==========================================
// ARTIGO 49: CONAMA, grandes geradores, fiscalização de resíduos e RETP
// ==========================================
export const POST_49 = {
  _id: 'post-49',
  title: 'CONAMA aprova regras para grandes geradores de resíduos e registro público de emissões',
  slug: 'conama-grandes-geradores-residuos-retp-empresas-bahia',
  excerpt: 'Plenário do CONAMA aprovou em dezembro de 2026 textos sobre grandes geradores, fiscalização de resíduos e RETP. Veja o que já vale e o que preparar.',
  publishedAt: '2026-12-14T13:00:00Z',
  estimatedReadTime: 8,
  featured: false,
  mainImageUrl: '/images/blog/post-49-conama-grandes-geradores-residuos-retp-empresas-bahia.webp',
  mainImageAlt: 'Imagem ilustrativa de doca coberta com contentores azuis, verdes e cinza-escuros sobre rodas, separados em três grupos',
  mainImageCaption: 'O texto aprovado separa os resíduos do grande gerador em recicláveis secos, orgânicos e rejeitos.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [1], // PGRS & Resíduos
  body: [
    pLink([
      { text: 'Em 2 e 3 de dezembro de 2026, o Conselho Nacional do Meio Ambiente (CONAMA) aprovou em plenário três propostas que atingem diretamente a gestão de resíduos das empresas: a que define critérios para ' },
      { text: 'grandes geradores de resíduos', strong: true },
      { text: ', a que organiza a fiscalização de resíduos entre União, estados e municípios e a que cria o Registro de Emissões e Transferência de Poluentes (RETP). As três passaram com emendas e, até 14 de dezembro, não haviam sido publicadas no Diário Oficial da União.' },
    ]),
    pLink([
      { text: 'A reunião foi noticiada pelo Instituto Arayara em 3 de dezembro e, em 9 de dezembro, pelo ' },
      { text: 'portal ((o))eco', link: 'https://oeco.org.br/analises/grandes-geradores-de-residuos-o-que-muda-apos-a-plenaria-do-conama-de-2-e-3-de-dezembro/' },
      { text: ' e pela ' },
      { text: 'Agenda do Poder', link: 'https://agendadopoder.com.br/resolucoes-conama-protecao-ambiental/' },
      { text: '. Este artigo parte do ' },
      { text: 'resultado oficial da 152ª Reunião Ordinária', link: RESULTADO },
      { text: ' e das minutas levadas ao plenário, e separa o que a lei já exige hoje do que depende de publicação.' },
    ]),
    callout(
      'info',
      'O que foi aprovado',
      '152ª Reunião Ordinária do CONAMA, 2 e 3 de dezembro de 2026, Brasília. Processos 02000.010129/2025-18 (grandes geradores), 02000.001476/2026-31 (fiscalização de resíduos) e 02000.001373/2026-71 (RETP). Resultado dos três: matéria aprovada, com emendas de plenário. Ainda sem número de resolução e sem publicação no Diário Oficial da União até 14 de dezembro de 2026.'
    ),

    h2('O que o CONAMA decidiu na reunião de dezembro'),
    pLink([
      { text: 'O documento de resultado registra seis matérias aprovadas com emendas. Além das três que tratam deste artigo, o plenário alterou a resolução sobre ' },
      { text: 'qualidade do solo e áreas contaminadas', link: '/blog/gerenciamento-areas-contaminadas-gac-inema-bahia' },
      { text: ' (nº 420, de 2009), criou nova fase de limites de emissão para máquinas agrícolas e rodoviárias e mudou a resolução sobre Áreas de Preservação Permanente (nº 303, de 2002).' },
    ]),
    p('Emenda de plenário significa que o texto final pode ser diferente da minuta disponível no site do conselho. Por isso, os artigos e prazos citados a seguir como "minuta" servem para planejamento. A obrigação nasce com a publicação, e a leitura deve ser refeita sobre o texto publicado.'),

    h2('Quem é grande gerador de resíduos'),
    pLink([
      { text: 'A ' },
      { text: 'minuta sobre grandes geradores', link: MINUTA_GERADORES },
      { text: ' trata das pessoas físicas ou jurídicas, de direito público ou privado, cujos resíduos não perigosos, pela natureza, composição ou volume, não são equiparados aos resíduos domiciliares. O anexo traz uma lista exemplificativa:' },
    ]),
    bullet('Indústrias, centros de distribuição, supermercados e atacadistas.'),
    bullet('Shoppings, hotéis, restaurantes e condomínios não residenciais ou mistos.'),
    bullet('Postos de combustíveis, concessionárias e oficinas.'),
    bullet('Estabelecimentos de saúde, quanto aos resíduos comuns (Grupo D).'),
    bullet('Instituições de ensino, órgãos públicos, academias, cinemas e centros de convenções.'),
    bullet('Organizadores de eventos.'),
    p('O volume que separa o pequeno do grande gerador é definido em norma municipal. Onde o município não tem regra, a minuta adota 200 litros por empreendimento por dia, a mesma referência que o Decreto nº 10.936/2022 já usa, no art. 63, para dispensar microempresas e empresas de pequeno porte do plano de gerenciamento quando elas geram apenas resíduos domiciliares ou equiparados. A empresa com unidades em vários municípios baianos precisa, portanto, conferir a regra de cada um.'),

    h2('O que a Lei nº 12.305/2010 já exige hoje'),
    p('Boa parte do conteúdo aprovado detalha deveres que estão na Política Nacional de Resíduos Sólidos desde 2010. A empresa que ainda não cumpre estes pontos está irregular agora, independentemente da nova resolução:'),
    bullet('Plano de Gerenciamento de Resíduos Sólidos (PGRS) para indústrias, serviços de saúde, construção civil e para comércio e serviços que gerem resíduos perigosos ou resíduos não equiparados aos domiciliares pelo poder público municipal (art. 20).'),
    bullet('Responsável técnico habilitado para elaborar, implantar e monitorar o plano (art. 22).'),
    bullet('Informações completas e atualizadas à disposição do município e do órgão licenciador, com sistema declaratório no mínimo anual (art. 23).'),
    bullet('PGRS como parte do licenciamento ambiental. Quando a atividade não é licenciada, a aprovação cabe ao município (art. 24).'),
    bullet('Responsabilidade mantida mesmo com a contratação de coleta, transporte, tratamento ou destinação por terceiros (art. 27, § 1º).'),
    pLink([
      { text: 'Na Bahia, o art. 86 do Decreto Estadual nº 14.024/2012 repete a lógica: o PGRS integra o processo de licenciamento e precisa trazer inventário, segregação, ações preventivas, minimização e responsável técnico. A Lei Estadual nº 12.932/2014 institui a política estadual de resíduos. Para setores com resíduo industrial complexo, vale ler também o nosso artigo sobre ' },
      { text: 'PGRS na indústria pesada e química', link: '/blog/economia-circular-pgrs-industria-pesada-quimica' },
      { text: '.' },
    ]),
    callout(
      'alert',
      'A contratação de terceiro não transfere a responsabilidade',
      'O art. 27, § 1º, da Lei nº 12.305/2010 mantém o gerador responsável por danos provocados pelo gerenciamento inadequado, ainda que a coleta, o transporte ou a destinação sejam contratados. Contrato, licença do prestador e certificado de destinação precisam estar arquivados e conferidos.'
    ),

    h2('O que a minuta acrescenta ao grande gerador'),
    p('Quando a resolução for publicada, caberá ao município regulamentar o tema no seu território. A minuta dá até 18 meses, contados da publicação, para essa regulamentação, e só depois os geradores adequam os planos. O cadastro municipal deve pedir:'),
    bullet('Alvará de funcionamento, CNPJ e documento do responsável legal.'),
    bullet('PGRS com Anotação ou Registro de Responsabilidade Técnica (ART ou RRT).'),
    bullet('Contrato com cooperativa de catadores ou empresa habilitada.'),
    bullet('Informações sobre os resíduos gerados e licença ambiental da unidade de destinação.'),
    bullet('Atualização a cada 12 meses ou quando houver alteração.'),
    p('A separação mínima passa a ter três frações: recicláveis secos, orgânicos e rejeitos. O PGRS deve identificar as cooperativas contratadas ou justificar a ausência delas. Também entram as provas de destinação: quantidade em quilos e litros, Manifesto de Transporte de Resíduos (MTR) por viagem, Certificado de Destinação Final (CDF) e identificação do responsável técnico.'),
    pLink([
      { text: 'Há ainda duas previsões úteis. Geradores do mesmo condomínio ou de área contígua podem apresentar plano coletivo, com instrumento formal entre eles. E condomínios e loteamentos fechados enquadrados como grandes geradores devem manter os documentos por no mínimo cinco anos. Quem já emite ' },
      { text: 'MTR para resíduos perigosos', link: '/blog/mtr-online-gestao-residuos-perigosos-classe-1' },
      { text: ' tem metade da rotina montada e precisa estender o controle aos resíduos comuns.' },
    ]),

    h2('Quem fiscaliza os resíduos da empresa'),
    p('A segunda proposta distribui tarefas entre os órgãos do Sistema Nacional do Meio Ambiente (Sisnama). Na prática, a mesma empresa pode receber pedidos de informação de três esferas:'),
    bullet('Ibama: cumprimento da Lei nº 12.305/2010 e dos sistemas de logística reversa de âmbito nacional, inclusive importadores.'),
    bullet('Estado: licenciamento e fiscalização de unidades de transbordo, reciclagem, tratamento, coprocessamento e disposição final, uso do MTR e logística reversa estadual.'),
    bullet('Município: aprovação e fiscalização do PGRS no âmbito do licenciamento municipal e das atividades não licenciadas, além de descarte irregular em lotes vagos.'),
    pLink([
      { text: 'A minuta autoriza estados e municípios a pedir, no licenciamento, a prova do atendimento à ' },
      { text: 'logística reversa', link: '/blog/logistica-reversa-dmr-sinir-residuos-bahia' },
      { text: '. Para fabricantes, importadores, distribuidores e comerciantes de produtos com sistema obrigatório, convém deixar essa comprovação pronta no dossiê de renovação da licença.' },
    ]),

    h2('RETP: emissões declaradas por estabelecimento'),
    pLink([
      { text: 'O RETP é um registro nacional de emissões e transferências de poluentes com acesso público. Pela ' },
      { text: 'minuta do RETP', link: MINUTA_RETP },
      { text: ', declara o estabelecimento que, ao mesmo tempo, exerce atividade listada e sujeita a licenciamento ou outra autorização ambiental e emite ou transfere poluente da lista. As duas listas serão publicadas pelo Ministério do Meio Ambiente em até 180 dias, com consulta pública de pelo menos 30 dias.' },
    ]),
    bullet('Declaração por estabelecimento, com responsável técnico.'),
    bullet('Dados pré-preenchidos a partir de bases como CTF/APP, RAPP e SINIR, cuja conferência cabe à empresa.'),
    bullet('Envio de 1º de maio a 30 de junho, com dados do ano anterior. Nos três primeiros anos, o prazo vai até 31 de agosto.'),
    bullet('Documentos de apoio guardados por cinco anos.'),
    bullet('Entrada escalonada a partir da disponibilização do sistema: dois anos para grande porte, três para médio e quatro para microempresas e empresas de pequeno porte.'),
    p('A minuta afirma que o registro, por si, não cria obrigação nova de monitoramento. O efeito está no cruzamento de informações: o número declarado no RETP poderá ser comparado com o Relatório Anual de Atividades (RAPP), com os MTRs e com as condicionantes da licença. Divergência entre essas bases é o ponto a corrigir antes da primeira declaração.'),

    h2('Penalidades previstas na legislação em vigor'),
    p('O descumprimento da Lei nº 12.305/2010 sujeita o infrator às sanções da Lei nº 9.605/1998 e do seu regulamento, o Decreto nº 6.514/2008, e o dever de reparar o dano independe de culpa. A minuta do RETP remete ao mesmo decreto nos casos de informação falsa ou enganosa. Há ainda um ponto pouco observado: manter informações completas e atualizadas sobre o plano (art. 23) é obrigação de relevante interesse ambiental, e o descumprimento pode levar ao crime do art. 68 da Lei nº 9.605/1998 (art. 52).'),

    h2('O que a empresa pode fazer agora'),
    bullet('Medir a geração diária por unidade, em litros e em quilos, em semanas representativas da operação.'),
    bullet('Verificar a norma do município sobre grandes geradores e registrar a consulta.'),
    bullet('Atualizar o PGRS e conferir se há responsável técnico com ART ou RRT válida.'),
    bullet('Conferir licença, contrato e CDF de cada transportador e destinador.'),
    bullet('Comparar os números do PGRS, dos MTRs, do RAPP e da licença e corrigir diferenças.'),
    bullet('Acompanhar a publicação das três resoluções no Diário Oficial da União.'),
    pLink([
      { text: 'A pauta, os documentos e as minutas estão na ' },
      { text: 'página oficial da reunião', link: REUNIAO },
      { text: '. Sobre a destinação nos municípios baianos, veja ' },
      { text: 'a responsabilidade do gerador onde ainda há lixão', link: '/blog/pnsb-2024-lixoes-bahia-responsabilidade-gerador-residuos' },
      { text: '.' },
    ]),

    h3('Como a Anjos Brandão atua'),
    pLink([
      { text: 'A Anjos Brandão elabora e atualiza PGRS, confere a documentação de transportadores e destinadores e organiza os dados de resíduos e emissões para o licenciamento no INEMA e nos municípios. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' para verificar em que enquadramento a sua unidade está e o que falta no plano atual.' },
    ]),
  ],
  seo: {
    metaTitle: 'Grandes geradores de resíduos: o que o CONAMA aprovou',
    metaDescription: 'Veja o que o CONAMA aprovou em dezembro de 2026 sobre grandes geradores, fiscalização de resíduos e RETP, e o que a lei já exige das empresas na Bahia.',
    keywords: ['grandes geradores de resíduos', 'CONAMA dezembro 2026', 'RETP', 'PGRS Bahia', 'Lei 12.305/2010', 'fiscalização de resíduos sólidos', 'cadastro de grande gerador'],
  },
}

// ==========================================
// ARTIGO 51: Licença de Alteração (guia permanente)
// ==========================================
export const POST_51 = {
  _id: 'post-51',
  title: 'Licença de Alteração no INEMA: quando a ampliação da empresa exige nova análise',
  slug: 'licenca-alteracao-la-ampliacao-inema-bahia',
  excerpt: 'Ampliar área, trocar equipamento ou mudar o processo pode exigir Licença de Alteração na Bahia. Veja quando pedir, quando basta comunicar e os prazos.',
  publishedAt: '2026-12-14T13:00:00Z',
  estimatedReadTime: 7,
  featured: false,
  mainImageUrl: '/images/blog/post-51-licenca-alteracao-la-ampliacao-inema-bahia.webp',
  mainImageAlt: 'Imagem ilustrativa de planta industrial com tanques metálicos ao lado de terreno em obra, com fundação de concreto e estrutura metálica de galpão',
  mainImageCaption: 'A ampliação com agravamento de impacto passa pelo órgão ambiental antes da obra.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0], // Licenciamento Ambiental
  body: [
    pLink([
      { text: 'A ' },
      { text: 'Licença de Alteração (LA)', strong: true },
      { text: ' é o documento que autoriza ampliar ou modificar, na Bahia, um empreendimento que já tem licença ambiental. A Lei Estadual nº 10.431/2006 coloca a alteração no mesmo nível da localização, da implantação e da operação: as quatro dependem de licenciamento prévio (art. 42). A licença em vigor cobre o que foi descrito no processo, e a mudança capaz de agravar o impacto precisa de análise antes de ser executada.' },
    ]),
    pLink([
      { text: 'O assunto costuma aparecer no fim do ano, quando a empresa fecha o orçamento e define obras, novas linhas e troca de equipamentos. Este guia mostra quando a LA é exigida, quando basta comunicar o órgão, como o pedido é analisado e o que mudou com a ' },
      { text: 'Lei Geral do Licenciamento Ambiental', link: '/blog/lei-geral-licenciamento-15190-stf-adi-empresas-bahia' },
      { text: '.' },
    ]),
    callout(
      'info',
      'Base legal',
      'Lei Estadual nº 10.431/2006, arts. 42 a 46 (alteração depende de licença e previsão da LA). Decreto Estadual nº 14.024/2012, arts. 109 a 116, 151, 154, 158 e 159 (enquadramento, regras da LA e prazos). Lei nº 15.190/2025, arts. 5º e 56 (alterações na operação e no projeto licenciado).'
    ),

    h2('O que a lei considera alteração'),
    p('O art. 45, inciso V, da Lei Estadual nº 10.431/2006 prevê a LA para ampliação ou modificação de empreendimento, atividade ou processo regularmente existente. O art. 116, § 1º, do Decreto Estadual nº 14.024/2012 detalha duas situações:'),
    bullet('Modificação ou ampliação capaz de agravar os impactos ambientais, dentro do mesmo objeto da atividade já licenciada.'),
    bullet('Mudança no processo produtivo ou substituição de equipamento que altere características da operação e aumente a carga poluidora ou as emissões líquidas, sólidas ou gasosas previstas no processo de licenciamento.'),
    p('O critério é o impacto adicional, e não o valor do investimento. Uma obra cara pode não agravar nada, e a troca de um único equipamento pode elevar emissões. A redação original do decreto trabalhava com um aumento de até 20% da carga poluidora. Esse percentual saiu do texto em 2012, com o Decreto nº 14.032, e não serve mais de referência para decidir se cabe LA.'),

    h2('Exemplos de mudanças que pedem análise'),
    p('A lista abaixo é ilustrativa. O enquadramento depende do que está descrito na licença e nos estudos de cada empreendimento.'),
    bullet('Nova linha de produção ou aumento da capacidade instalada.'),
    bullet('Troca de combustível ou instalação de caldeira, forno ou gerador com novas emissões.'),
    bullet('Aumento do volume de efluente ou mudança na estação de tratamento.'),
    bullet('Uso de nova matéria-prima perigosa ou aumento da tancagem.'),
    bullet('Ampliação da área construída ou do pátio, com terraplenagem ou nova drenagem.'),
    bullet('Aumento da frota ou da capacidade de carga em transportadora de produtos perigosos.'),
    pLink([
      { text: 'Alguns casos puxam outros atos. Captar mais água pede revisão da ' },
      { text: 'outorga', link: '/blog/outorga-recursos-hidricos-inema-bahia-captacao' },
      { text: '. Suprimir vegetação para ampliar exige ' },
      { text: 'inventário florestal e autorização de supressão', link: '/blog/inventario-florestal-asv-supressao-vegetal-segura' },
      { text: '. Lançar mais efluente obriga a rever os ' },
      { text: 'limites de lançamento', link: '/blog/lancamento-efluentes-conama-430-outorga-inema-bahia' },
      { text: '. Esses processos devem andar juntos com a LA.' },
    ]),

    h2('Quando a mudança não precisa de licença'),
    p('O art. 116, § 2º, do decreto estadual afirma que a alteração incapaz de causar impacto ambiental adicional não é passível de licenciamento. O § 3º acrescenta uma obrigação que costuma ser esquecida: essa alteração deve ser informada ao órgão licenciador, na forma definida em portaria do INEMA.'),
    p('A Lei nº 15.190/2025 traz regra parecida em âmbito nacional. Pelo art. 5º, § 5º, alterações na operação que não aumentem os impactos negativos avaliados antes, a ponto de mudar o enquadramento, independem de manifestação do órgão, desde que comunicadas com antecedência mínima de 30 dias.'),
    callout(
      'alert',
      'Comunicar com antecedência e guardar o protocolo',
      'A dispensa de licença não dispensa a comunicação. Antes de executar a mudança, a empresa deve ter um parecer técnico que demonstre a ausência de impacto adicional e o protocolo da comunicação ao órgão. Sem esses dois documentos, a fiscalização pode tratar a mudança como ampliação sem licença.'
    ),

    h2('Como o INEMA enquadra a ampliação'),
    p('O art. 116 manda licenciar a modificação de acordo com o Anexo IV do decreto, considerando os impactos produzidos pela adicionalidade. O porte e o potencial poluidor definem a classe, de 1 a 6, pela tabela do art. 109. Três regras evitam erro no pedido:'),
    bullet('Quando há mais de uma tipologia no mesmo empreendimento, vale a maior classe. Se o conjunto puder causar significativo impacto ambiental, o enquadramento vai para a Classe 6 (art. 111).'),
    bullet('Dividir a ampliação em partes menores para reduzir a classe é vedado pelo art. 115.'),
    bullet('O empreendedor pode pedir revisão do enquadramento, com requerimento fundamentado e direito a recurso (arts. 111 e 112).'),
    pLink([
      { text: 'A ampliação enquadrada como de significativo impacto segue o rito do ' },
      { text: 'EIA/RIMA com audiência pública', link: '/blog/eia-rima-audiencia-publica-inema-bahia-licenca-previa' },
      { text: ', o que muda prazo e custo do projeto. Por isso, o enquadramento deve ser feito antes de fechar o contrato da obra.' },
    ]),

    h2('Passo a passo do pedido'),
    bullet('Reunir a licença vigente, as condicionantes e o relatório de cumprimento de cada uma.'),
    bullet('Descrever a mudança com situação atual e futura: área, capacidade, matérias-primas, água, energia, efluentes, emissões e resíduos.'),
    bullet('Calcular o impacto adicional e fazer o enquadramento pelo Anexo IV.'),
    bullet('Obter o Termo de Referência, em que o órgão lista laudos, estudos e documentos (art. 151, § 2º).'),
    bullet('Providenciar os atos ligados, como outorga, supressão de vegetação e anuência municipal.'),
    bullet('Protocolar o requerimento e acompanhar as notificações.'),
    bullet('Executar a obra somente depois da licença emitida.'),
    pLink([
      { text: 'Os prazos de processos no INEMA estão suspensos desde 7 de dezembro por causa da troca de sistema e voltam a correr em 4 de janeiro de 2027, conforme a Portaria INEMA nº 35.647/2026. O período serve para preparar estudos e documentos. Os detalhes estão no artigo sobre ' },
      { text: 'a parada do SEIA', link: '/blog/seia-suspenso-novo-seia-prazos-licencas-inema' },
      { text: '.' },
    ]),

    h2('Prazo de validade e renovação'),
    p('A LA pode ser pedida em qualquer fase do licenciamento, dentro do prazo de validade da licença que será alterada. O prazo dela acompanha o da licença principal, e o conteúdo é incorporado à licença seguinte (arts. 151 e 158, inciso V). Se a Licença de Operação estiver perto do fim, convém avaliar os dois pedidos em conjunto.'),
    pLink([
      { text: 'A renovação precisa ser requerida com pelo menos 120 dias de antecedência do vencimento (art. 159). O pedido de alteração não substitui o de renovação, e vice-versa. Veja o roteiro em ' },
      { text: 'renovação da Licença de Operação', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: '.' },
    ]),
    p('Quem opera com Licença por Adesão e Compromisso (LAC) tem regra própria: o art. 154, § 7º, do decreto não admite Licença de Alteração nesse caso. A ampliação exige nova licença.'),

    h2('O que muda com a Lei nº 15.190/2025'),
    p('A lei federal não incluiu a LA na lista de licenças do art. 5º, mas permite que os entes federativos definam licenças específicas por ato próprio (§ 2º), o que dá espaço à modalidade baiana. O art. 56 determina que alterações no projeto já licenciado, não previstas na licença que autorizou a operação, sejam analisadas no processo existente e, se viáveis, autorizadas por retificação.'),
    p('Na prática, o pedido deve indicar o processo original e explicar por que a mudança cabe nele. Como a lei é questionada no Supremo Tribunal Federal na ADI 7.919 e na ADI 8.007, ainda pode haver ajuste de interpretação. A orientação segura é confirmar com o INEMA o procedimento aplicável na data do protocolo.'),

    h2('Riscos de ampliar sem licença'),
    bullet('Multa de R$ 500 a R$ 10 milhões para quem constrói, amplia ou opera sem licença ou em desacordo com ela (Decreto nº 6.514/2008, art. 66).'),
    bullet('Crime previsto no art. 60 da Lei nº 9.605/1998, com detenção de seis meses a dois anos, multa ou ambas, e pena maior quando a atividade exige EIA.'),
    bullet('Embargo da obra ou da atividade, previsto no art. 3º do mesmo decreto.'),
    bullet('Dificuldade na renovação da licença principal, porque a vistoria pode comparar o que existe com o que foi licenciado.'),
    p('A divergência entre a planta real e a licença também pesa em auditoria, financiamento e venda da empresa. Por isso, a conferência periódica entre licença e instalação deve entrar na rotina de gestão ambiental.'),

    h3('Como a Anjos Brandão atua'),
    pLink([
      { text: 'A Anjos Brandão compara o projeto de ampliação com a licença vigente, faz o enquadramento, prepara o parecer ou os estudos e conduz o pedido no INEMA ou no município. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' antes de contratar a obra.' },
    ]),
  ],
  seo: {
    metaTitle: 'Licença de Alteração (LA) no INEMA: quando é exigida',
    metaDescription: 'Saiba quando ampliar ou modificar a empresa exige Licença de Alteração no INEMA, quando basta comunicar, como é o enquadramento e quais são os prazos.',
    keywords: ['Licença de Alteração', 'LA INEMA', 'ampliação de empresa licença ambiental', 'licenciamento ambiental Bahia', 'Decreto 14.024/2012', 'Lei 15.190/2025', 'enquadramento Anexo IV'],
  },
}
