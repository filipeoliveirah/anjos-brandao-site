import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'

const DOU = 'https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=17/12/2026&jornal=603&pagina=70'

// ==========================================
// ARTIGO 52: Resolução CONAMA 520/2026, lançamento de efluentes (revoga a 430)
// ==========================================
export const POST_52 = {
  _id: 'post-52',
  title: 'CONAMA 520 substitui a 430 e muda as regras de lançamento de efluentes',
  slug: 'conama-520-2026-lancamento-efluentes-revoga-430-bahia',
  excerpt: 'A Resolução CONAMA 520/2026 revogou a 430 e já está em vigor. Veja o que muda no tratamento, no automonitoramento e nos prazos para empresas na Bahia.',
  publishedAt: '2026-12-21T13:00:00Z',
  estimatedReadTime: 13,
  featured: false,
  mainImageUrl: '/images/blog/post-52-conama-520-2026-lancamento-efluentes-revoga-430-bahia.webp',
  mainImageAlt: 'Imagem ilustrativa de estação de tratamento com tanque de aeração circular e calha que leva a água tratada até um rio de margens verdes',
  mainImageCaption: 'A Resolução CONAMA nº 520/2026 entrou em vigor na data da publicação, 17 de dezembro de 2026.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0], // Licenciamento Ambiental
  body: [
    pLink([
      { text: 'A ' },
      { text: 'Resolução CONAMA nº 520/2026', strong: true },
      { text: ' passou a reger o lançamento de efluentes em corpos de água em todo o país em 17 de dezembro de 2026, data em que foi publicada no Diário Oficial da União e entrou em vigor (art. 35). A norma revoga por inteiro a Resolução CONAMA nº 430/2011, revoga dispositivos da Resolução nº 357/2005 e redefine padrões de lançamento, automonitoramento e prazos de adequação para indústrias, estações de tratamento de esgoto e sistemas de drenagem urbana.' },
    ]),
    pLink([
      { text: 'A publicação foi noticiada em 18 de dezembro de 2026 pela ABES-DF, pelo Atlas Público e pelo Loxxi. Este artigo parte do ' },
      { text: 'texto publicado no Diário Oficial da União', link: DOU },
      { text: ' e mostra o que muda para quem lança efluente na Bahia, onde o INEMA aplica a norma no licenciamento estadual.' },
    ]),
    callout(
      'info',
      'Ficha da norma',
      'Resolução CONAMA nº 520, de 15 de dezembro de 2026. Publicação: Diário Oficial da União, Seção 1, Edição Extra nº 237-D, de 17 de dezembro de 2026, páginas 70 a 72. Processo nº 02000.001228/2024-28. Vigência: na data da publicação (art. 35). Altera a Resolução CONAMA nº 357/2005 e revoga a Resolução CONAMA nº 430/2011 (art. 34).'
    ),

    h2('O que a norma revoga e o que segue em vigor'),
    p('O art. 34 revoga a Resolução nº 430/2011 inteira e, na Resolução nº 357/2005, o inciso XXXVIII do art. 2º, os arts. 24 a 37 e os arts. 39, 43, 44 e 46. O restante da 357 segue em vigor, e a nova resolução remete a ela ao tratar das classes do corpo receptor (art. 16, § 3º, e art. 21, § 5º). Licenças com condicionantes que citam a 430 devem ser conferidas com o INEMA, para saber como o órgão vai aplicar a nova norma a cada caso.'),
    pLink([
      { text: 'Publicamos antes da revogação um artigo sobre ' },
      { text: 'lançamento de efluentes pela CONAMA 430 e outorga no INEMA', link: '/blog/lancamento-efluentes-conama-430-outorga-inema-bahia' },
      { text: '. As referências àquela resolução valem agora como histórico. A partir de 17 de dezembro de 2026, os artigos e os limites a usar em laudos, relatórios e pedidos são os da Resolução nº 520.' },
    ]),
    p('A resolução também delimita o próprio alcance. A disposição de efluentes no solo, mesmo tratados, não está sujeita aos parâmetros e padrões de lançamento da norma, mas não pode causar poluição ou contaminação das águas superficiais e subterrâneas (art. 3º).'),

    h2('Tratamento obrigatório antes do lançamento direto'),
    p('Pelo art. 4º, os efluentes de qualquer fonte poluidora só podem ser lançados diretamente nos corpos receptores após o devido tratamento e desde que atendam às condições e padrões da resolução e de outras normas aplicáveis. O § 1º permite que o órgão ambiental, a qualquer momento e com fundamentação técnica, acrescente condições e padrões, torne-os mais restritivos em razão do corpo receptor ou exija tecnologia de tratamento compatível com ele. Na Bahia, essa atribuição é exercida pelo INEMA nos processos de licenciamento estadual, e a licença pode trazer limites mais rígidos que os do Anexo.'),
    p('Outras regras gerais atingem diretamente a operação da estação de tratamento:'),
    bullet('É vedado usar diluição para atender aos padrões (art. 12). A eficiência do tratamento deve ser demonstrada pela remoção efetiva de carga poluidora, e não pela redução de concentração por diluição (§ 1º), inclusive nas etapas anteriores, concomitantes ou posteriores ao tratamento (§ 2º).'),
    bullet('É vedado lançar Poluentes Orgânicos Persistentes (POPs). Onde houver formação de dioxinas e furanos, deve ser usada tecnologia para reduzi-los até a eliminação completa (art. 11).'),
    bullet('Nas águas de classe especial, o lançamento é vedado mesmo com tratamento (art. 14).'),
    bullet('Nas demais classes, o lançamento não pode exceder os padrões de qualidade da classe, na vazão de referência ou no volume disponível (art. 15).'),
    bullet('Quando a fonte gera efluentes diferentes, os limites valem para cada lançamento ou para o conjunto após a mistura, a critério do órgão (art. 13).'),
    p('O órgão pode delimitar a zona de mistura, e os padrões do corpo receptor devem ser atendidos depois dela (art. 16). Quando a vazão do rio estiver abaixo da vazão de referência, o órgão pode impor restrições excepcionais e temporárias aos lançamentos que possam causar efeitos tóxicos ou inviabilizar o abastecimento (art. 17). Para lançamento em leito seco de rios intermitentes, o órgão pode definir condições especiais, ouvido o órgão gestor de recursos hídricos (art. 18).'),

    h2('Substâncias do efluente informadas no licenciamento'),
    p('O art. 10 manda o órgão ambiental fixar, por norma específica ou no licenciamento, a carga poluidora máxima das substâncias que podem estar presentes ou ser formadas nos processos produtivos, estejam elas listadas ou não no Anexo. O objetivo é não comprometer as metas de enquadramento do corpo receptor. O órgão pode exigir estudo de capacidade de suporte, que deve considerar tipologia, regime hidrológico e a diferença entre os padrões da classe e as concentrações existentes no corpo receptor (§§ 1º e 2º).'),
    callout(
      'alert',
      'Substância não informada pode levar à suspensão da licença',
      'Pelo art. 10, § 3º, o empreendedor deve informar ao órgão ambiental, no processo de licenciamento, as substâncias que poderão estar contidas no efluente gerado, sob pena de suspensão ou cancelamento da licença. A lista deve partir das matérias-primas, insumos e produtos químicos do processo, e não apenas dos parâmetros que já constam nas condicionantes.'
    ),

    h2('Padrões de lançamento da nova resolução'),
    p('O lançamento direto só pode ocorrer quando atendidas as condições e os padrões do Anexo, com exceção dos efluentes de drenagem pluvial (art. 19). A Tabela I traz as condições por tipo de efluente e, no caso do esgoto sanitário, pelo porte da estação em equivalente populacional. A Tabela II lista os padrões de substâncias e pode ser aplicada aos sistemas de esgoto sanitário a critério do órgão (§ 1º). Para o efluente industrial, a Tabela I fixa:'),
    bullet('pH entre 5 e 9 e temperatura inferior a 40 °C, com variação máxima de 3 °C no corpo receptor no limite da zona de mistura.'),
    bullet('Materiais sedimentáveis até 1 mL/L em teste de 1 hora em cone Imhoff e ausência de materiais flutuantes.'),
    bullet('Vazão máxima de até 1,5 vez a vazão média do período de atividade diária, salvo casos permitidos pela autoridade competente.'),
    bullet('DBO (5 dias, 20 °C): máximo de 60 mg/L ou eficiência de remoção mínima de 80%. O Carbono Orgânico Total (COT) pode substituir a DBO, com máximo de 50 mg/L ou remoção mínima de 80%, desde que o órgão aprove a equação de correlação apresentada pelo empreendedor.'),
    bullet('Nitrogênio amoniacal: máximo de 20 mg/L ou eficiência de remoção mínima de 80%.'),
    bullet('Fósforo total: máximo de 4 mg/L ou eficiência de remoção mínima de 80%.'),
    p('A comparação com a norma revogada mostra onde estão as mudanças. Na 430, a DBO do efluente industrial tinha apenas a exigência de remoção mínima de 60% (art. 16, I, g), o fósforo não tinha padrão geral e só podia ser fixado pelo órgão em corpos com histórico de floração de cianobactérias (art. 17), e o nitrogênio amoniacal tinha teto de 20 mg/L sem alternativa por eficiência. Por isso, DBO e fósforo são os primeiros parâmetros a conferir nos laudos atuais. O art. 20 da 520 ainda permite padrões mais restritivos de fósforo e nitrogênio amoniacal em corpos lênticos ou com risco de eutrofização, sobretudo em trechos com captação para abastecimento público.'),
    p('Para o esgoto sanitário, a DBO máxima é de 90 mg/L ou remoção mínima de 70% nas estações abaixo de 100 mil equivalentes populacionais, e de 60 mg/L ou 80% a partir de 100 mil. Nas estações abaixo de 10 mil equivalentes, nitrogênio amoniacal e fósforo devem atender ao padrão da classe do corpo receptor após a zona de mistura. Entre 10 mil e 100 mil, os limites são de 30 mg/L ou 40% para nitrogênio e de 6 mg/L ou 50% para fósforo. A partir de 100 mil, valem 20 mg/L ou 80% e 4 mg/L ou 80%. Na 430, o teto de DBO do esgoto sanitário era de 120 mg/L, com alternativa de remoção mínima de 60% (art. 21).'),
    p('Na Tabela II, alguns dos valores máximos que mais aparecem em laudos industriais são:'),
    bullet('Metais: arsênio 0,5 mg/L, cádmio 0,2 mg/L, chumbo 0,5 mg/L, cromo hexavalente 0,1 mg/L, mercúrio 0,01 mg/L, níquel 2,0 mg/L e zinco 5,0 mg/L.'),
    bullet('Outros inorgânicos: cianeto total 1,0 mg/L, cianeto livre 0,2 mg/L, sulfeto 1,0 mg/L, fluoreto total 10,0 mg/L e ferro dissolvido 15,0 mg/L.'),
    bullet('Orgânicos: benzeno 1,2 mg/L, tolueno 1,2 mg/L, xileno 1,6 mg/L, etilbenzeno 0,84 mg/L, estireno 0,07 mg/L e fenóis totais 0,5 mg/L.'),
    bullet('Óleos minerais até 20 mg/L e óleos vegetais e gorduras animais até 50 mg/L.'),
    p('Esses valores são os mesmos da tabela da 430 para os parâmetros acima. O efluente também não pode causar efeitos tóxicos aos organismos aquáticos, segundo critérios do órgão baseados em ensaios ecotoxicológicos com organismos de pelo menos dois níveis tróficos (art. 21). Cabe ao órgão definir quem fica dispensado desses testes, com base no histórico do efluente e nas características do corpo receptor (art. 22).'),

    h2('Efluente industrial na rede pública e lixiviado de aterro'),
    p('O lançamento indireto, feito por rede coletora com tratamento, deve atender às condições do órgão ambiental e às diretrizes da operadora do sistema, e o gerador continua responsável pela qualidade do efluente lançado na rede (art. 5º). A empresa que descarta na rede pública não transfere a responsabilidade para a concessionária.'),
    p('O recebimento de efluente não sanitário em estação de esgoto com processo biológico, pela rede ou por caminhão, depende de avaliação técnica de tratabilidade, com demonstração de biodegradabilidade e da eficiência de remoção quando aplicável (art. 6º). A avaliação pode usar estudos de tratabilidade, ensaios de laboratório ou testes em escala piloto (§ 3º). O art. 7º exige que os órgãos competentes avaliem as medidas para prevenir, no mínimo, estes riscos:'),
    bullet('Piora da qualidade do efluente tratado, do lodo e dos demais resíduos da estação.'),
    bullet('Perda de capacidade, estabilidade ou eficiência do tratamento.'),
    bullet('Riscos à saúde e à segurança dos operadores e danos às instalações, como corrosão e obstrução.'),
    bullet('Efeitos sobre a biota e excesso de carga hidráulica, orgânica ou de contaminantes.'),
    p('Para isso, devem ser avaliados o processo produtivo do gerador, as matérias-primas e os riscos de acidentes e desvios operacionais (§ 1º). Nas estações que recebem ou venham a receber lixiviado de aterro sanitário, o órgão deve indicar os parâmetros da Tabela II a atender e monitorar e os poluentes emergentes a monitorar para formar uma base de dados (art. 19, § 2º). Os efluentes de serviços de saúde podem ir para a rede coletora, segundo as diretrizes da operadora, ou ser lançados diretamente após tratamento compatível (art. 19, § 4º). O art. 33 prevê que o Ministério do Meio Ambiente e Mudança do Clima avalie, em até cinco anos, a revisão da norma para incluir regras específicas sobre poluentes emergentes e lixiviados de aterro. O lançamento por emissário submarino segue padrões próprios do art. 23.'),

    h2('Automonitoramento do efluente e do corpo receptor'),
    p('O art. 27 obriga os responsáveis pelas fontes poluidoras a fazer o automonitoramento dos efluentes lançados e do corpo receptor. As informações devem trazer a caracterização qualitativa e quantitativa do efluente e a qualitativa do corpo receptor, com amostragem representativa (§ 2º). O art. 16, § 3º, reforça que o empreendedor deve fazer a caracterização inicial e o monitoramento do corpo receptor. O órgão pode dispensar o automonitoramento de fontes de baixo potencial poluidor, com fundamentação técnica (§ 3º).'),
    p('Na 430, o automonitoramento recaía sobre os efluentes, e os critérios para avaliar o corpo receptor eram uma faculdade do órgão. Agora, o monitoramento do rio, lago ou mar que recebe o lançamento faz parte da obrigação do empreendedor. As regras de execução também ficaram mais detalhadas:'),
    bullet('Coleta e análise conforme o Guia Nacional de Coleta e Preservação de Amostras de Água da ANA e as normas específicas, a cargo do responsável técnico (art. 28).'),
    bullet('Ensaios em laboratório acreditado pelo Inmetro, por organismo signatário do mesmo acordo de cooperação mútua ou aceito pelo órgão ambiental (art. 29).'),
    bullet('Laboratório com sistema de controle de qualidade analítica implementado (art. 29, § 1º).'),
    bullet('Laudos de efluente e de corpo receptor assinados por profissional legalmente habilitado (art. 29, § 2º).'),
    p('O art. 30 orienta a busca de uso eficiente da água, redução da geração e reúso. Se o reúso reduzir a vazão e elevar a concentração acima dos padrões, o órgão pode fixar condições específicas de lançamento.'),

    h2('Envio dos dados ao Sistema Nacional de Efluentes'),
    p('O representante legal da fonte poluidora responde pelo envio das informações do automonitoramento, conforme as condicionantes da licença, ao Sistema Nacional de Efluentes (SNE) ou a sistema estadual equivalente (art. 31). O SNE é a plataforma digital do Ministério do Meio Ambiente e Mudança do Clima que reúne esses dados (art. 2º, XXII). O órgão ambiental deve exigir que o empreendedor mantenha atualizados os dados do empreendimento (§ 1º), e o órgão que já tem sistema próprio deve integrá-lo ao SNE em até 18 meses da entrada em vigor (§ 2º). Convém confirmar com o INEMA qual sistema receberá os dados e em que formato.'),
    p('A 430 previa, no art. 28, a Declaração de Carga Poluidora anual até 31 de março. A Resolução nº 520 não traz esse dispositivo. Isso não autoriza, por si só, deixar de entregar relatórios: a empresa deve confirmar com o INEMA como ficam os relatórios exigidos nas condicionantes da sua licença.'),

    h2('Prazo de até cinco anos para empreendimentos licenciados'),
    p('Quem tinha licença ambiental expedida em 17 de dezembro de 2026 pode receber prazo de até cinco anos, contados da publicação, para se adequar aos padrões novos ou mais rigorosos (art. 32). Na 430, esse prazo era de até três anos. O prazo é concedido a critério do órgão ambiental, e o empreendedor deve apresentar o cronograma das medidas necessárias (§ 2º). A prorrogação por igual período depende de motivação técnica e de aprovação do órgão (§ 3º).'),
    bullet('Estações de esgoto com obra licitada, contratada ou iniciada, ou com projeto submetido ao poder concedente ou a financiamento, têm o mesmo prazo e a mesma possibilidade de prorrogação (§ 1º).'),
    bullet('As instalações de tratamento existentes devem continuar operando com a capacidade e as condições aprovadas até a adequação (§ 4º).'),
    bullet('Fora dessa regra, o art. 9º admite prazo excepcional, com relevante interesse público, estudo de dispersão, programa de monitoramento e medidas para neutralizar os efeitos do lançamento.'),

    h2('Drenagem urbana: obrigações dos municípios'),
    p('A resolução passa a alcançar os lançamentos de águas pluviais urbanas (art. 4º, § 2º). Os responsáveis pelos sistemas de drenagem devem incluir nos planos de drenagem, com cronograma, sistemas de tratamento e manejo de águas pluviais (art. 24). Esses sistemas devem reduzir a carga de sólidos em suspensão totais dos primeiros 2 mm de precipitação efetiva, de preferência com soluções baseadas na natureza, salvo índice distinto definido pelo órgão (§ 1º). A regra vale para a macrodrenagem em áreas urbanas com população superior a 100 mil habitantes e pode ser estendida a municípios menores (§ 3º).'),
    bullet('Sistemas de drenagem existentes: dez anos para adequação, contados da publicação (art. 25).'),
    bullet('Municípios que já têm sistemas de amortecimento de água pluvial: seis anos (art. 25, parágrafo único).'),
    bullet('Novos sistemas de drenagem: atendimento imediato ao início da utilização (art. 26).'),
    p('O automonitoramento do art. 27 não se aplica aos lançamentos de drenagem pluvial (§ 4º).'),

    h2('O que fazer agora'),
    bullet('Revisar as condicionantes da Licença de Operação e listar parâmetros, frequências e relatórios de efluentes.'),
    bullet('Comparar os laudos recentes com as Tabelas I e II do Anexo, a começar por DBO, nitrogênio amoniacal e fósforo total.'),
    bullet('Listar as substâncias que podem estar no efluente, a partir de matérias-primas e insumos, para atender ao art. 10, § 3º.'),
    bullet('Conferir se o laboratório é acreditado no escopo dos ensaios contratados e se os laudos têm assinatura de profissional habilitado.'),
    bullet('Montar ou atualizar o plano de automonitoramento do efluente e do corpo receptor, com pontos, frequência e coleta pelo guia da ANA.'),
    bullet('Havendo parâmetro fora do padrão, pedir ao INEMA o prazo do art. 32 com cronograma de adequação.'),
    bullet('Para quem lança na rede pública, obter da operadora as diretrizes e a avaliação de tratabilidade do efluente.'),
    pLink([
      { text: 'A ' },
      { text: 'outorga de recursos hídricos', link: '/blog/outorga-recursos-hidricos-inema-bahia-captacao' },
      { text: ' também precisa ser revista quando mudar a vazão, a carga ou o ponto de lançamento. Se a adequação exigir obra ou troca da estação de tratamento, avalie a necessidade de ' },
      { text: 'Licença de Alteração', link: '/blog/licenca-alteracao-la-ampliacao-inema-bahia' },
      { text: '. Para licenças perto do vencimento, o ajuste pode entrar no pedido de ' },
      { text: 'renovação da Licença de Operação', link: '/blog/renovacao-licenca-operacao-lo-prazos-documentos-inema' },
      { text: '. O passo a passo dos processos está no ' },
      { text: 'guia de licenciamento ambiental no INEMA', link: '/blog/guia-licenciamento-ambiental-inema-bahia' },
      { text: '.' },
    ]),

    h3('Como a Anjos Brandão atua'),
    pLink([
      { text: 'A Anjos Brandão compara laudos e condicionantes com os padrões da Resolução CONAMA nº 520/2026, organiza o plano de automonitoramento do efluente e do corpo receptor e prepara o pedido de prazo e cronograma no INEMA. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' para avaliar o efluente da sua unidade.' },
    ]),
  ],
  seo: {
    metaTitle: 'CONAMA 520/2026: novas regras de lançamento de efluentes',
    metaDescription: 'A Resolução CONAMA 520/2026 revogou a 430 e já vale. Veja padrões, automonitoramento, envio ao SNE e prazos para quem lança efluentes na Bahia.',
    keywords: ['CONAMA 520/2026', 'lançamento de efluentes', 'revogação da CONAMA 430', 'padrões de lançamento de efluentes', 'automonitoramento de efluentes', 'Sistema Nacional de Efluentes', 'licenciamento ambiental Bahia'],
  },
}

const L15587 = 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15587.htm'
const L9605 = 'https://www.planalto.gov.br/ccivil_03/leis/l9605.htm'
const L12651 = 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm'
const D6514 = 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6514.htm'
const UOL = 'https://noticias.uol.com.br/ultimas-noticias/agencia-estado/2026/12/16/trafico-de-animais-silvestres-passa-a-ser-crime-especifico-e-pode-levar-a-8-anos-de-prisao.htm'
const FAUNA3 = 'https://www.ba.gov.br/inema/noticias/2026-12/94136/operacao-fauna-iii-recolhe-95-animais-silvestres-e-apreende-armas-e-madeira'
const SISPASS = 'https://www.ba.gov.br/inema/noticias/2026-12/94130/sispass-sera-integrado-ao-novo-seia-e-tera-parada-programada-partir-desta'

// ==========================================
// ARTIGO 53: Lei 15.587/2026 (tráfico de fauna) e Operação Fauna III do INEMA
// ==========================================
export const POST_53 = {
  _id: 'post-53',
  title: 'Lei 15.587 tipifica o tráfico de fauna silvestre com pena de até 8 anos',
  slug: 'lei-15587-trafico-fauna-silvestre-operacao-fauna-inema-bahia',
  excerpt: 'A Lei 15.587/2026 cria o crime de tráfico de fauna silvestre, com pena de até 8 anos. Veja o efeito em obras com resgate, criadouros e compra de madeira.',
  publishedAt: '2026-12-21T13:00:00Z',
  estimatedReadTime: 11,
  featured: false,
  mainImageUrl: '/images/blog/post-53-lei-15587-trafico-fauna-silvestre-operacao-fauna-inema-bahia.webp',
  mainImageAlt: 'Imagem ilustrativa de toras de madeira empilhadas ao lado de gaiolas vazias sobre chão de terra, com vegetação de caatinga e serra ao fundo',
  mainImageCaption: 'A Lei nº 15.587/2026 entrou em vigor na data da publicação, em 16 de dezembro de 2026.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [3], // Fauna e Flora
  body: [
    pLink([
      { text: 'A ' },
      { text: 'Lei nº 15.587/2026', link: L15587 },
      { text: ' criou na Lei de Crimes Ambientais o crime específico de ' },
      { text: 'tráfico de animais silvestres', strong: true },
      { text: ', com pena de reclusão de 2 a 5 anos e multa, que sobe para 3 a 8 anos nas hipóteses qualificadas. Sancionada em 15 de dezembro de 2026 e publicada no Diário Oficial da União no dia seguinte, a lei já está em vigor (art. 3º). O novo tipo alcança também quem transporta, guarda ou mantém fauna silvestre ou exótica sem autorização ou em desacordo com a autorização obtida, o que inclui atividades legais executadas fora dos limites do documento.' },
    ]),
    pLink([
      { text: 'Segundo o Senado Notícias, em 24 de novembro de 2026, o texto aprovado foi o PL 5.809/2025. A sanção foi noticiada pela ' },
      { text: 'Agência Estado, em texto republicado pelo UOL', link: UOL },
      { text: ' em 16 de dezembro. Na mesma semana, o INEMA divulgou o ' },
      { text: 'balanço da Operação Fauna III', link: FAUNA3 },
      { text: ', com animais silvestres recolhidos, armas, motosserras e madeira apreendidas na Bahia. Este artigo parte do texto oficial da lei e do release do órgão e mostra o que as duas notícias significam para empresas que lidam com fauna e madeira de forma regular.' },
    ]),
    callout(
      'info',
      'Ficha da lei',
      'Lei nº 15.587, de 15 de dezembro de 2026. Publicação: Diário Oficial da União de 16 de dezembro de 2026. Vigência: na data da publicação (art. 3º). Altera a Lei nº 9.605/1998: nova pena do art. 29, novo art. 29-A (tráfico de fauna), novas penas nos arts. 30 e 32 e revogação do inciso III do § 1º e do § 2º do art. 29 e do art. 31. Origem: PL 5.809/2025.'
    ),

    h2('O que muda na Lei de Crimes Ambientais'),
    pLink([
      { text: 'A lei altera quatro artigos da ' },
      { text: 'Lei nº 9.605/1998', link: L9605 },
      { text: ' e cria um quinto. Em todos os casos a pena passa a ser de reclusão, e não mais de detenção, nas condutas contra a fauna silvestre:' },
    ]),
    bullet('Art. 29 (matar, perseguir, caçar, apanhar ou utilizar espécimes da fauna silvestre sem autorização): a pena, que era de detenção de seis meses a um ano, passa a reclusão de 2 a 5 anos e multa. O novo § 7º exclui do artigo o manejo e o controle da fauna exótica invasora nociva feitos conforme a legislação.'),
    bullet('Art. 29-A (novo): tráfico de fauna silvestre ou exótica, com reclusão de 2 a 5 anos e multa, e de 3 a 8 anos nas qualificadoras do § 2º.'),
    bullet('Art. 30 (exportar peles e couros de anfíbios e répteis em bruto sem autorização): de reclusão de um a três anos para reclusão de 2 a 5 anos e multa.'),
    bullet('Art. 32 (maus-tratos): o § 1º-D fixa reclusão de 2 a 5 anos e multa quando o animal é silvestre nativo ou em rota migratória, e o § 1º-E prevê a mesma pena, com proibição da guarda, para equídeos.'),
    bullet('Revogações: inciso III do § 1º e § 2º do art. 29, além do art. 31, que tratava da introdução de espécime animal no país sem parecer técnico oficial e licença.'),
    p('Duas revogações merecem leitura atenta. O inciso III do § 1º do art. 29 punia a venda, a guarda, o cativeiro e o transporte de fauna sem autorização com a pena antiga de detenção de seis meses a um ano. Essas condutas passaram para o art. 29-A, com reclusão. O § 2º permitia ao juiz deixar de aplicar a pena na guarda doméstica de espécie silvestre não ameaçada, e essa possibilidade saiu do texto. A introdução de animal no país, antes prevista no art. 31, também aparece agora entre os verbos do art. 29-A.'),

    h2('O que o art. 29-A considera tráfico'),
    p('O caput do novo artigo lista as condutas de vender, expor ou anunciar à venda, oferecer, permutar, exportar, importar ou introduzir no país, adquirir, receber, trazer consigo, guardar, ter em cativeiro ou em depósito, utilizar, fornecer, remeter ou transportar ovos, larvas ou espécimes da fauna exótica ou silvestre, inclusive aquática, nativa ou em rota migratória, além de produtos e objetos dela oriundos. A conduta é crime quando ocorre sem permissão, licença ou autorização da autoridade competente ou em desacordo com a que foi obtida.'),
    p('Três pontos da redação interessam a quem atua de forma regular. O primeiro é a expressão ainda que gratuitamente: doação, empréstimo e transporte sem cobrança estão incluídos. O segundo é a inclusão da fauna exótica, o que exige documentação de origem também para espécies que não são nativas do Brasil. O terceiro é que o lucro não é elemento do tipo, e sim uma das qualificadoras. O § 1º estende as mesmas penas a quem negocia substância, princípio ativo ou patrimônio genético derivados da fauna em desacordo com as normas, e o § 3º exclui o manejo e o controle da fauna exótica invasora nociva feitos conforme a legislação.'),

    h2('As qualificadoras com pena de 3 a 8 anos'),
    p('O § 2º do art. 29-A eleva a pena para reclusão de 3 a 8 anos e multa quando o crime é praticado:'),
    bullet('Contra espécie rara, endêmica de bioma brasileiro ou ameaçada de extinção, ainda que só no local da infração, ou contra animais de unidades de conservação.'),
    bullet('Por agente que se prevalece de função pública ou que atua em guarda, vigilância, proteção ou criação de animais.'),
    bullet('Com violência ou grave ameaça à pessoa ou com emprego de arma de fogo.'),
    bullet('Com uso de gaiola, mala, caixa, saco ou recipiente similar que submeta o animal a maus-tratos, ou com armazenamento ou transporte nessa condição.'),
    bullet('Com modificação física do animal, como depenagem, pintura, tatuagem ou mutilação.'),
    bullet('Para extrair pele, penas, dentes, patas ou outras partes para vestuário, decoração, remédios populares ou artefatos.'),
    bullet('Entre estados da Federação ou entre estes e o Distrito Federal.'),
    bullet('Para obtenção de lucro ou vantagem pecuniária.'),
    bullet('Com resultado morte do animal.'),
    bullet('Com evidências de transnacionalidade.'),

    h2('O que a lei significa para quem trabalha com fauna de forma legal'),
    p('Os verbos do art. 29-A descrevem também atividades lícitas que dependem de autorização: capturar, acondicionar, transportar, guardar e manter animais em recinto. Em obras com supressão de vegetação, o resgate de fauna é exatamente isso. O que separa a atividade regular da conduta descrita na lei é a autorização vigente e o cumprimento dos seus termos. A lei entrou em vigor há poucos dias e ainda não há jurisprudência formada sobre ela, por isso os pontos abaixo são leitura do texto legal:'),
    bullet('Resgate e manejo em obras: a equipe que captura, transporta ou mantém animais sem autorização de manejo vigente, ou fora da área, das espécies ou dos destinos autorizados, pratica, em tese, conduta prevista no caput, pela expressão em desacordo com aquela obtida.'),
    bullet('Atividade de guarda ou criação: o inciso II do § 2º qualifica o crime quando o agente atua em guarda, vigilância, proteção ou criação de animais. Pela redação, criadouros, mantenedores e equipes de manejo com documentação irregular ficam no grupo em que a pena pode chegar a 8 anos.'),
    bullet('Condições de transporte: o inciso IV trata de caixas e recipientes que submetam o animal a maus-tratos. Protocolos de contenção e acondicionamento passam a ter efeito penal, e não só técnico.'),
    bullet('Rotas interestaduais: o inciso VII qualifica o transporte entre estados, o que atinge o envio de animais para instituições fora da Bahia sem a documentação correspondente.'),
    bullet('Óbitos: o inciso IX qualifica o crime quando há morte do animal, o que reforça o registro e a justificativa técnica de cada óbito ocorrido no manejo.'),
    pLink([
      { text: 'Na Bahia, a autorização de manejo de fauna no licenciamento é emitida pelo INEMA. Os requisitos do pedido estão no nosso artigo sobre ' },
      { text: 'resgate de fauna na supressão vegetal', link: '/blog/resgate-fauna-supressao-vegetal-requisitos-inema' },
      { text: ', e a rotina de campo em empreendimentos lineares está em ' },
      { text: 'monitoramento e afugentamento de fauna em linhas de transmissão', link: '/blog/monitoramento-afugentamento-fauna-linhas-transmissao-inema' },
      { text: '.' },
    ]),

    h2('O que a Operação Fauna III encontrou'),
    p('O INEMA atuou com a Companhia Independente de Polícia de Proteção Ambiental (Coppa), da Polícia Militar da Bahia, de 12 a 19 de dezembro de 2026. As equipes percorreram 2.986 quilômetros em nove municípios, com base inicial no Parque Estadual das Sete Passagens, em Miguel Calmon. A operação foi planejada a partir de denúncias de caça ilegal recebidas pela Unidade Regional Piemonte da Diamantina. O release registra:'),
    bullet('95 animais silvestres vivos recolhidos: 82 aves e 13 jabutis.'),
    bullet('3 animais provenientes de caça: dois tatus-peba e um tatu-verdadeiro.'),
    bullet('29 armas de fogo e três motosserras apreendidas.'),
    bullet('Aproximadamente 48 m³ de madeira apreendidos.'),
    bullet('Gaiolas e outros materiais de manutenção e comércio de animais silvestres apreendidos.'),
    bullet('Dois suspeitos presos e apresentados à autoridade policial em Jacobina.'),
    p('No último dia, a fiscalização na feira livre de Senhor do Bonfim recolheu sete animais silvestres e observou mais de 100 animais exóticos expostos. Segundo os técnicos do INEMA, a presença dos exóticos, por si só, não caracteriza irregularidade: é preciso verificar a espécie, a origem e a documentação. Como o art. 29-A passou a incluir a fauna exótica, essa documentação de origem é o que distingue a venda regular da conduta prevista na lei. Os animais recolhidos seguiram para identificação, triagem e avaliação física e comportamental, e a destinação, que pode incluir a soltura, depende da avaliação técnica de cada espécime.'),

    h2('Madeira e motosserras: o que a lei exige de quem recebe e opera'),
    p('Na Fazenda Jequitibá, em Mundo Novo, as equipes encontraram uma serraria em funcionamento, com grande volume de madeira armazenada, principalmente de bastião-de-arruda. Parte das peças já estava beneficiada em formatos específicos para possível comercialização internacional, ponto que, segundo o release, será objeto de investigação complementar. Pelas dificuldades de armazenamento e transporte, a madeira foi doada em campo às prefeituras de Miguel Calmon e Jaguarari e ao Parque Estadual das Sete Passagens.'),
    pLink([
      { text: 'Para a empresa que compra, transporta ou armazena madeira nativa, as regras estão no art. 36 do ' },
      { text: 'Código Florestal (Lei nº 12.651/2012)', link: L12651 },
      { text: ':' },
    ]),
    bullet('Transporte e armazenamento de madeira nativa para fins comerciais ou industriais exigem licença do órgão competente, formalizada pelo Documento de Origem Florestal (DOF), que acompanha o material até o beneficiamento final (caput e § 1º).'),
    bullet('A emissão do DOF exige registro no Cadastro Técnico Federal (§ 2º).'),
    bullet('Quem recebe ou adquire a madeira é obrigado a exigir o DOF e a ficar com a via que acompanha o material (§ 3º).'),
    bullet('O DOF informa o material, a volumetria, a origem e o destino (§ 4º).'),
    pLink([
      { text: 'Receber madeira para fins comerciais ou industriais sem exigir a licença do vendedor é crime do art. 46 da Lei nº 9.605/1998, com detenção de seis meses a um ano e multa, e o parágrafo único estende a pena a quem transporta ou guarda sem licença válida para todo o tempo da viagem ou do armazenamento. As motosserras têm regra própria: o art. 69 do Código Florestal obriga ao registro quem comercializa e quem adquire o equipamento, e a licença de porte e uso é renovada a cada 2 anos. Usar motosserra em vegetação sem licença ou registro é crime do art. 51 da Lei nº 9.605/1998, com detenção de três meses a um ano. O registro no cadastro federal está detalhado no artigo sobre ' },
      { text: 'TCFA, CTF e RAPP', link: '/blog/tcfa-ctf-rapp-ibama-obrigacoes-federais-bahia' },
      { text: ', e o controle do volume suprimido começa no ' },
      { text: 'inventário florestal da ASV', link: '/blog/inventario-florestal-asv-supressao-vegetal-segura' },
      { text: '.' },
    ]),
    callout(
      'alert',
      'Multas administrativas por animal, por metro cúbico e por motosserra',
      'O Decreto nº 6.514/2008 prevê multa de R$ 500 por indivíduo de espécie fora das listas oficiais de ameaça e de R$ 5.000 por indivíduo de espécie ameaçada (art. 24), valores que o § 3º, inciso III, aplica também a quem guarda, tem em cativeiro ou transporta fauna sem autorização. Para madeira sem licença válida, a multa é de R$ 300 por metro cúbico (art. 47). Para motosserra sem licença ou registro, R$ 1.000 por unidade (art. 57). A multa administrativa não afasta o processo criminal.'
    ),

    h2('Criadores de passeriformes: SISPASS fora do ar até 3 de janeiro'),
    pLink([
      { text: 'O INEMA, que faz a gestão estadual da criação amadora de passeriformes na Bahia, informou em ' },
      { text: 'release de 21 de dezembro de 2026', link: SISPASS },
      { text: ' que o SISPASS fica indisponível de 22 de dezembro de 2026 a 3 de janeiro de 2027. A previsão é de retorno em 4 de janeiro, já integrado ao novo SEIA, com acesso pela conta GOV.BR e cadastro básico prévio na plataforma estadual. Nesta primeira etapa, as funcionalidades atuais serão mantidas. Para exercer a atividade, o criador continua obrigado ao cadastro no Cadastro Técnico Federal do Ibama e à homologação no INEMA. Convém fazer o cadastro básico no SEIA antes da volta do sistema. As mudanças da plataforma estão no artigo sobre o ' },
      { text: 'novo SEIA e os prazos de licenças', link: '/blog/seia-suspenso-novo-seia-prazos-licencas-inema' },
      { text: '.' },
    ]),

    h2('O que a empresa deve revisar'),
    bullet('Autorização de captura, coleta e transporte de fauna vigente antes do início da supressão, com área, espécies e destinos conferidos com o que acontece em campo.'),
    bullet('Relatórios de resgate e destinação com registro de cada animal: captura, acondicionamento, transporte, soltura, encaminhamento ou óbito.'),
    bullet('DOF de toda madeira recebida ou transportada, com volume e espécie conferidos na entrada e via arquivada.'),
    bullet('Registro e licença de cada motosserra, própria ou de terceiros, com controle da renovação a cada 2 anos.'),
    bullet('Criadouros e mantenedores, próprios ou contratados para receber animais, com autorização e documentação em dia.'),
    bullet('Treinamento das equipes de campo sobre os limites da autorização e as condições de contenção e transporte dos animais.'),
    bullet('Contratos com empresas de resgate e manejo que exijam cópia da autorização vigente e dos relatórios de cada campanha.'),
    pLink([
      { text: 'Em obras lineares e de infraestrutura, a revisão deve incluir as estruturas e o monitoramento previstos na licença, tema tratado em ' },
      { text: 'passagem de fauna e monitoramento em obras', link: '/blog/passagem-de-fauna-monitoramento-obras-infraestrutura' },
      { text: '.' },
    ]),

    h3('Como a Anjos Brandão atua'),
    pLink([
      { text: 'A Anjos Brandão elabora programas de resgate e afugentamento de fauna, prepara os pedidos de autorização de manejo no INEMA, acompanha as frentes de supressão e confere DOF e licenças de motosserra na cadeia de fornecedores. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' para revisar a documentação de fauna e de madeira da sua obra antes da próxima frente de campo.' },
    ]),
  ],
  seo: {
    metaTitle: 'Lei 15.587: tráfico de fauna silvestre e o que muda',
    metaDescription: 'A Lei 15.587/2026 cria o crime de tráfico de fauna silvestre, com pena de até 8 anos. Veja o que muda para resgate de fauna, criadouros e madeira na Bahia.',
    keywords: ['Lei 15.587/2026', 'tráfico de animais silvestres', 'art. 29-A Lei 9.605', 'resgate de fauna INEMA', 'Operação Fauna III', 'DOF madeira nativa', 'SISPASS Bahia'],
  },
}

const DEC = 'https://www.legislabahia.ba.gov.br/documentos/decreto-no-24306-de-02-de-fevereiro-de-2026'
const NT = 'https://www.epe.gov.br/pt/publicacoes-dados-abertos/publicacoes/sistemas-de-armazenamento-de-energia-em-baterias-questoes-socioambientais-e-tendencias-no-licenciamento-ambiental'

// ==========================================
// ARTIGO 54: Licenciamento de armazenamento de energia em baterias na Bahia (E2.8)
// ==========================================
export const POST_54 = {
  _id: 'post-54',
  title: 'Usina de baterias tem enquadramento próprio no licenciamento da Bahia',
  slug: 'licenciamento-armazenamento-energia-baterias-bahia-inema',
  excerpt: 'O Decreto 24.306/2026 criou a tipologia E2.8 para armazenamento de energia na Bahia. Veja porte, licença, estudos e o prazo da LI do leilão de baterias.',
  publishedAt: '2026-12-21T13:00:00Z',
  estimatedReadTime: 9,
  featured: false,
  mainImageUrl: '/images/blog/post-54-licenciamento-armazenamento-energia-baterias-bahia-inema.webp',
  mainImageAlt: 'Imagem ilustrativa de contêineres brancos de baterias e transformadores sobre brita, cercados, ao lado de uma subestação em área de vegetação baixa',
  mainImageCaption: 'Na Bahia, o porte do armazenamento de energia é definido pela potência instalada, em megawatts.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0], // Licenciamento Ambiental
  body: [
    pLink([
      { text: 'O armazenamento de energia tem tipologia própria no Anexo IV do Regulamento da Lei Estadual nº 10.431/2006 desde 3 de fevereiro de 2026. O ' },
      { text: 'licenciamento ambiental de sistemas de armazenamento de energia em baterias', strong: true },
      { text: ' na Bahia segue a tipologia E2.8, que classifica o empreendimento pela potência instalada, em megawatts (MW), e atribui à atividade potencial poluidor médio. Quem pretende implantar uma usina de baterias no estado precisa partir desse enquadramento para definir a licença, os estudos e o cronograma.' },
    ]),
    pLink([
      { text: 'A mudança veio com o ' },
      { text: 'Decreto Estadual nº 24.306/2026', link: DEC },
      { text: ', publicado no Diário Oficial do Estado em 3 de fevereiro. Em dezembro, a Empresa de Pesquisa Energética (EPE) publicou a ' },
      { text: 'Nota Técnica EPE-DEA-SMA-005/2026', link: NT },
      { text: ', que analisa as questões socioambientais desses sistemas e as normas estaduais de licenciamento depois dos primeiros leilões de baterias. Este artigo reúne as duas fontes e organiza o que o empreendedor precisa preparar.' },
    ]),
    callout(
      'info',
      'Ficha do enquadramento na Bahia',
      'Norma: Decreto Estadual nº 24.306, de 2 de fevereiro de 2026 (DOE de 03/02/2026), em vigor na data da publicação. Altera o Anexo IV do Regulamento aprovado pelo Decreto nº 14.024/2012. Grupo E2: Geração, Transmissão, Distribuição e Armazenamento de Energia. Tipologia E2.8, Armazenamento de Energia. Critério: potência instalada (MW). Porte pequeno: acima de 10 até 150 MW. Porte médio: acima de 150 até 500 MW. Porte grande: acima de 500 MW. Potencial poluidor: médio (M).'
    ),

    h2('O que o Decreto nº 24.306/2026 mudou no Anexo IV'),
    p('O decreto tem dois artigos e um anexo. O art. 1º acrescenta tipologias a dois grupos do Anexo IV do Regulamento da Lei nº 10.431/2006 e da Lei nº 11.612/2009, aprovado pelo Decreto nº 14.024/2012. O art. 2º fixa a vigência na data da publicação, sem período de transição.'),
    bullet('O Grupo E2 passou a se chamar "Geração, Transmissão, Distribuição e Armazenamento de Energia".'),
    bullet('A tipologia E2.8, Armazenamento de Energia, usa a potência instalada em MW para definir o porte, com potencial poluidor médio.'),
    bullet('O Grupo E11, Outros Serviços, ganhou a tipologia E11.8, Armazenamento, Processamento e Transmissão de Dados, que mede o porte pela área total em hectares (pequeno acima de 0,5 até 10 ha, médio acima de 10 até 20 ha, grande acima de 20 ha), também com potencial poluidor médio.'),
    p('A tabela estadual começa acima de 10 MW. O decreto não traz faixa para potências menores, e por isso o enquadramento de projetos de até 10 MW deve ser confirmado com o INEMA ou com o município antes de qualquer decisão sobre o procedimento.'),

    h2('Qual licença cada porte exige'),
    pLink([
      { text: 'Segundo a nota técnica da EPE, os empreendimentos de pequeno porte na Bahia devem solicitar a ' },
      { text: 'Licença Unificada (LU)', link: '/blog/licenca-unificada-lu-rap-inema-bahia-prazos' },
      { text: ', com apresentação do Estudo Ambiental para Atividades de Pequeno Impacto (EPI). Os projetos de porte médio e grande seguem o rito trifásico, com Licença Prévia (LP), Licença de Instalação (LI) e Licença de Operação (LO), e exigem o Estudo Ambiental para Atividades de Médio Impacto (EMI), conforme a Lei nº 10.431/2006 e o Decreto nº 14.024/2012.' },
    ]),
    p('A faixa de porte pequeno vai até 150 MW, e isso tem efeito direto sobre os projetos do leilão. A EPE registra que os leilões de 2026 exigiram disponibilidade mínima de 30 MW por quatro horas, o que corresponde a pelo menos 120 MWh por empreendimento, e que a disponibilidade média ficou entre 31 e 34 MW por projeto. Nessa ordem de grandeza, a nota conclui que a maior parte dos projetos tenderia a se enquadrar no porte pequeno da Bahia.'),
    pLink([
      { text: 'O enquadramento final é do órgão licenciador, que confere a descrição do projeto, a localização e a sensibilidade da área. O roteiro geral do processo no estado está no nosso ' },
      { text: 'guia de licenciamento ambiental no INEMA', link: '/blog/guia-licenciamento-ambiental-inema-bahia' },
      { text: '.' },
    ]),

    h2('O leilão de baterias e o prazo da Licença de Instalação'),
    p('A nota técnica informa que, em dezembro de 2026, os dois Leilões de Reserva de Capacidade (LRCAP) de 2026 dedicados ao armazenamento selecionaram 93 empreendimentos em dez estados, com cerca de 3 GW de disponibilidade de potência e investimentos estimados em R$ 20,43 bilhões. O certame "Armazenamento Nacional", restrito a sistemas com requisitos mínimos de nacionalização, respondeu por 69 desses 93 empreendimentos e por cerca de 2,2 GW. O início do suprimento está previsto para 1º de agosto de 2028, e os resultados ainda dependem de habilitação e homologação pela ANEEL.'),
    p('Na fase de cadastramento, mais de 6 mil projetos foram inscritos na EPE. A Portaria Normativa MME nº 136/2026 dispensou, de forma excepcional, a apresentação de licença ambiental no cadastramento e na habilitação técnica. A exigência foi deslocada para a implantação:'),
    bullet('Os Editais ANEEL nº 5/2026 e nº 6/2026 (item 11.9.4.1) pedem que o marco de obtenção da LI corresponda a, no mínimo, 60% do prazo entre a data prevista para a outorga e o início do suprimento.'),
    bullet('Com a outorga estimada para maio de 2027, a EPE calcula que esse marco cai por volta de fevereiro de 2028 e afirma que isso pode indicar um prazo "desafiador" para os órgãos estaduais.'),
    bullet('Os editais atribuem ao empreendedor, por sua conta e risco, a obtenção das licenças, e o atraso causado pelo descumprimento de prazos sujeita o vendedor às penalidades previstas.'),
    bullet('As Resoluções Normativas ANEEL nº 1.161 e nº 1.162, de junho de 2026, exigem licença ambiental compatível com as características técnicas do projeto entre os documentos para a outorga.'),
    p('A Lei nº 15.269/2025 estabeleceu as diretrizes para a regulamentação da atividade de armazenamento de energia elétrica. Os 93 projetos do leilão são sistemas autônomos, que absorvem energia da rede, e por isso, segundo a EPE, terão licenciamento próprio, e não como parte de outro empreendimento.'),
    callout(
      'alert',
      'O prazo da LI corre contra o cronograma do contrato',
      'A licença é obrigação do empreendedor, por sua conta e risco, segundo os editais do leilão. Estudo ambiental incompleto ou supressão de vegetação não prevista podem consumir os meses entre a outorga e o marco da LI. O planejamento do licenciamento deve começar antes da outorga.'
    ),

    h2('Como a Bahia se compara a outros estados'),
    p('A EPE registra que o Piauí foi o primeiro estado a criar critérios específicos para o licenciamento da atividade, seguido por Bahia, Rio Grande do Sul, Pará, Rio Grande do Norte, Ceará e Rio de Janeiro. Os critérios de porte variam: o Piauí e o Rio Grande do Sul usam a área útil em metros quadrados, o Pará usa a potência em kW, o Rio Grande do Norte e o Ceará usam a capacidade armazenada em MWh, e a Bahia usa a potência instalada em MW. O Rio de Janeiro incluiu a atividade na lista de licenciáveis, mas ainda sem critérios de porte e potencial poluidor.'),
    p('Para quem tem projetos em mais de um estado, a consequência é prática: o mesmo arranjo de 30 MW por quatro horas pode cair em faixas diferentes conforme a regra local. A nota observa que, no Ceará e no Rio Grande do Norte, o enquadramento dependerá da capacidade de armazenamento efetivamente instalada, que pode superar o mínimo de 120 MWh.'),

    h2('Impactos e riscos que o estudo ambiental deve tratar'),
    p('A nota técnica aponta três grupos de impactos mais relevantes na instalação e na operação. Para cada um, indica medidas de mitigação:'),
    bullet('Uso e ocupação do solo: alteração da paisagem, do uso do solo e interferência na biodiversidade. A medida é o planejamento locacional, com preferência por áreas já antropizadas e de baixa sensibilidade socioambiental.'),
    bullet('Resíduos sólidos: as baterias contêm materiais tóxicos que podem alterar a qualidade do ar, da água e do solo na manutenção, no recomissionamento e no descomissionamento. A destinação deve priorizar reparo e recuperação para reúso e, depois, reciclagem.'),
    bullet('Ruído: alteração dos níveis sonoros no entorno, com efeito sobre a vizinhança. As medidas são distância das comunidades, equipamentos de menor emissão sonora e barreiras acústicas.'),
    p('Os riscos ocupam outra parte da análise. A EPE cita vazamento do eletrólito das baterias, do fluido de resfriamento (geralmente formulado com etilenoglicol, que é tóxico) e do óleo de transformador, com potencial de contaminar solo e água. O risco de incêndio e explosão tem como uma das principais causas a fuga térmica, quando uma célula superaquece e as reações químicas internas se aceleram de forma descontrolada.'),
    p('Pela base de dados do EPRI citada na nota, houve média de 19 incidentes por ano com esses sistemas no mundo entre 2018 e 2025, com taxa de incidentes em queda à medida que o mercado se expande. Entre as referências técnicas, a nota menciona o ensaio de incêndio em larga escala da UL 9540A, as normas NFPA 855 e IEC 62933-5-2 (espaçamento entre unidades e propagação de incêndio) e, no Brasil, a ABNT NBR 17153:2023 e a ABNT NBR 16976:2021.'),
    pLink([
      { text: 'O ruído deve ser avaliado com medição de fundo antes da obra e monitoramento na operação, como explicamos no artigo sobre ' },
      { text: 'monitoramento de ruído pela NBR 10151', link: '/blog/emissoes-atmosfericas-ruido-monitoramento-conama-491-nbr-10151' },
      { text: '. O risco de incêndio, explosão e vazamento pede plano de resposta a emergências, nos moldes do que tratamos em ' },
      { text: 'plano de emergência (PEI e PAE)', link: '/blog/plano-emergencia-individual-pei-pae-bahia-inema' },
      { text: '.' },
    ]),

    h2('Resíduos das baterias e fim da vida útil'),
    pLink([
      { text: 'Os editais do leilão preveem 15 anos de suprimento, com reposição de equipamentos para manter a disponibilidade contratada. A EPE conclui que o projeto submetido ao licenciamento deve prever essa reposição e a geração de resíduos ao longo da operação, e não apenas no descomissionamento. A Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010) prevê logística reversa de pilhas e baterias (art. 33), e o plano de gerenciamento deve indicar a destinação de cada lote substituído. Veja como funciona a ' },
      { text: 'logística reversa e a declaração no SINIR', link: '/blog/logistica-reversa-dmr-sinir-residuos-bahia' },
      { text: '.' },
    ]),

    h2('Checklist para o empreendedor'),
    bullet('Enquadrar o projeto pela potência instalada em MW na tipologia E2.8 do Anexo IV. Abaixo de 10 MW, confirmar o enquadramento com o INEMA ou com o município.'),
    bullet('Definir com o INEMA a licença aplicável: LU com EPI para o porte pequeno, ou LP, LI e LO com EMI para os portes médio e grande.'),
    bullet('Elaborar o estudo de análise de risco e o plano de emergência, com hipóteses de fuga térmica, incêndio e explosão.'),
    bullet('Projetar a contenção de vazamentos de eletrólito, fluido de resfriamento e óleo de transformador.'),
    bullet('Preparar o plano de gerenciamento de resíduos das baterias, com reposição durante a operação e destinação no fim da vida útil.'),
    bullet('Medir o ruído de fundo e prever barreiras acústicas quando houver vizinhança próxima.'),
    bullet('Verificar a necessidade de supressão de vegetação e de outorga de recursos hídricos, se houver captação.'),
    bullet('Comparar o prazo estimado do licenciamento com o marco da LI previsto no edital e no cronograma físico.'),
    bullet('Em projeto ligado a subestação existente ou a usina solar ou eólica já licenciada, avaliar com o órgão se cabe alteração da licença em vigor.'),
    pLink([
      { text: 'Sobre o último ponto, a EPE observa que o sistema instalado junto a empreendimento em operação pode resultar na ampliação do projeto dentro do processo já existente, e que, nos arranjos colocalizados, a avaliação dos impactos deve ser feita preferencialmente em conjunto com a atividade principal. Na Bahia, esse caminho pode passar pela ' },
      { text: 'Licença de Alteração', link: '/blog/licenca-alteracao-la-ampliacao-inema-bahia' },
      { text: '. A competência também pode mudar: a nota cita o caso de sistema colocalizado com linha de transmissão que atravessa dois estados, em que o licenciamento pode caber à União.' },
    ]),

    h3('Como a Anjos Brandão atua'),
    pLink([
      { text: 'A Anjos Brandão faz o enquadramento de projetos de armazenamento no Anexo IV, prepara o EPI ou o EMI, o estudo de risco, o plano de emergência e o plano de resíduos, e conduz o processo no INEMA ou no município. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' para montar o cronograma do licenciamento frente ao marco da Licença de Instalação.' },
    ]),
  ],
  seo: {
    metaTitle: 'Licenciamento de baterias na Bahia: tipologia E2.8',
    metaDescription: 'Veja como o Decreto 24.306/2026 enquadra o armazenamento de energia em baterias na Bahia, qual licença cada porte exige e o prazo da LI do leilão.',
    keywords: ['licenciamento ambiental baterias Bahia', 'armazenamento de energia em baterias', 'Decreto 24.306/2026', 'tipologia E2.8', 'SAEB licenciamento', 'LRCAP 2026 armazenamento', 'INEMA Licença Unificada'],
  },
}
