import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'

// ============================================================================
// POST 11: LICENCIAMENTO AMBIENTAL DE PARQUES SOLARES E EÓLICOS NA BAHIA
// ============================================================================
export const POST_11 = {
  _id: 'post-11',
  title: 'Parque solar ou eólico na Bahia: a linha de transmissão exige licença própria',
  slug: 'licenciamento-ambiental-energia-solar-eolica-bahia',
  excerpt: 'Etapas do licenciamento de parques solares e eólicos na Bahia: estudos de fauna, LP, LI e LO no SEIA e licença própria da linha de transmissão.',
  publishedAt: '2026-09-02T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-11-energia-solar-eolica-inema.webp',
  mainImageAlt: 'Complexo de energia solar e eólica em operação com subestação no semiárido da Bahia',
  mainImageCaption: 'Usinas fotovoltaicas e parque eólico integrado no sertão baiano com linha de transmissão licenciada.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0, 4], // Licenciamento, ESG
  body: [
    pLink([
      { text: 'O ' },
      { text: 'licenciamento ambiental de usinas solares', strong: true },
      { text: ' e de complexos eólicos é etapa central para quem desenvolve projetos de geração na Bahia, um dos principais estados do país em energia eólica e solar. A radiação solar do semiárido e os ventos constantes e unidirecionais do Vale do São Francisco e do Sudoeste baiano atraem novos empreendimentos ao estado. Os ritos no SEIA e os estudos bióticos exigidos pelo INEMA, porém, pedem planejamento técnico desde a fase de prospecção das áreas.' },
    ]),
    pLink([
      { text: 'Falhas na caracterização de fragmentos florestais ou no mapeamento das rotas de aves causam atrasos que podem comprometer a data de entrada em operação comercial (COD) pactuada junto à CCEE e à ANEEL. Veja o nosso ' },
      { text: 'guia de licenciamento ambiental no INEMA', link: '/licenciamento-ambiental' },
      { text: ' com as etapas do processo estadual.' },
    ]),

    h2('Como funciona o licenciamento de energias renováveis na Bahia?'),
    p('O licenciamento de parques solares e eólicos no INEMA é o processo administrativo que autoriza a localização, a implantação e a operação de usinas geradoras, subestações e linhas de transmissão. Nele são avaliados os impactos sobre a Caatinga e o Cerrado, a supressão de vegetação e as rotas de fauna, que resultam em condicionantes registradas no SEIA.'),
    pLink([
      { text: 'A base legal é a Lei Estadual nº 10.431/2006, o Decreto Estadual nº 14.024/2012 e resoluções específicas do Conselho Estadual do Meio Ambiente (CEPRAM), em conjunto com as Resoluções CONAMA nº 237/1997 e 462/2014 (específica para energia eólica em superfície terrestre). O processo tramita pelo sistema SEIA e depende de prévia ' },
      { text: 'autorização de supressão vegetal (ASV)', link: '/autorizacao-supressao-vegetal' },
      { text: ' para a limpeza das áreas dos módulos geradores.' },
    ]),

    callout('legal', 'Resolução CONAMA 462/2014 para complexos eólicos', 'Empreendimentos eólicos em áreas de baixo impacto ambiental podem tramitar com Relatório Ambiental Simplificado (RAS). Usinas localizadas em áreas de preservação, zonas de pouso de aves migratórias ou ecossistemas de dunas exigem EIA/RIMA completo, com audiências públicas.'),

    h2('Ritos processuais: do estudo prévio à Licença de Operação'),
    p('O licenciamento de um parque renovável na Bahia costuma seguir três etapas sucessivas, cada uma com estudos e exigências próprios:'),

    h3('1. Licença Prévia (LP): viabilidade locacional e estudos bióticos'),
    p('Nesta fase, verifica-se se a poligonal do complexo interfere em Unidades de Conservação de Proteção Integral ou em territórios quilombolas e indígenas:'),
    bullet('Estudos de avifauna e quirópteros: Campanhas ao longo de 12 meses, cobrindo o período seco e o chuvoso, com pontos de escuta, redes de neblina e detectores bioacústicos de ultrassom.'),
    bullet('Zoneamento de risco de colisão: Modelagem das trajetórias de voo de aves migratórias em relação ao raio de giro das pás dos aerogeradores.'),
    bullet('Efeito lago fotovoltaico: Avaliação da atração de aves aquáticas e insetos pelas superfícies refletoras das placas em áreas áridas, que podem ser confundidas com espelhos d\'água.'),

    h3('2. Licença de Instalação (LI): liberação dos canteiros e praças de montagem'),
    p('A LI autoriza o início da terraplenagem, a abertura de estradas de serviço, as fundações de concreto armado e a montagem eletromecânica:'),
    bullet('Apresentação do Plano de Controle Ambiental (PCA), com o detalhamento da drenagem perimetral e do controle de erosão.'),
    bullet('Aprovação do Plano de Supressão e Salvamento de Germoplasma Florestal no INEMA.'),
    bullet('Mobilização da equipe de biólogos de campo para resgate e afugentamento prévio da fauna silvestre.'),

    h3('3. Licença de Operação (LO): liberação para geração e injeção no SIN'),
    p('Concedida após vistoria dos técnicos do INEMA que confirma o cumprimento das condicionantes:'),
    bullet('Sinalização noturna e sistemas de parada programada dos aerogeradores durante a passagem de bandos de aves migratórias.'),
    bullet('Comprovação da recuperação e revegetação das áreas temporárias de canteiro, jazidas de empréstimo e bota-foras.'),
    bullet('Protocolo dos contratos de destinação e reciclagem dos resíduos sólidos industriais gerados na montagem.'),

    callout('warning', 'Linhas de transmissão de conexão', 'É comum licenciar o parque e deixar para depois a linha de transmissão de alta tensão e a subestação de conexão, que exigem processos ambientais próprios. O atraso nessas licenças impede o escoamento da energia gerada, mesmo com o parque pronto.'),

    h2('Estudos ambientais específicos exigidos pelo INEMA'),
    pLink([
      { text: 'A análise no SEIA depende da consistência metodológica dos estudos protocolados. Os estudos do meio biótico devem ser articulados com os levantamentos fitossociológicos do ' },
      { text: 'inventário florestal em larga escala', link: '/inventario-florestal' },
      { text: ', que identificam espécies imunes ao corte ou protegidas por lei. Quando os dois levantamentos usam a mesma base cartográfica, o órgão consegue cruzar vegetação e fauna com menos pedidos de complementação.' },
    ]),
    pLink([
      { text: 'No componente de fauna, a experiência com ' },
      { text: 'monitoramento de fauna em linhas de transmissão na Bahia', link: '/blog/monitoramento-afugentamento-fauna-linhas-transmissao-inema' },
      { text: ' ajuda a dimensionar os desviadores de voo e a prever protocolos de emergência para resgate de animais peçonhentos durante as escavações das fundações das torres.' },
    ]),

    h2('Impactos socioeconômicos e gestão fundiária no semiárido'),
    p('A implantação de parques no sertão baiano envolve grandes áreas arrendadas de pequenos posseiros e de comunidades tradicionais, o que exige atenção à relação com a vizinhança:'),
    bullet('Audiências públicas e oficinas participativas para esclarecer impactos de ruído e poeira e a geração de empregos locais.'),
    bullet('Planos de convivência e compensação social alinhados às diretrizes do Banco Mundial e da IFC (International Finance Corporation).'),
    bullet('Programas de educação ambiental direcionados a operadores de canteiro e comunidades vizinhas.'),

    h2('Como a Anjos Brandão atua no licenciamento de renováveis'),
    pLink([
      { text: 'Com sede em Salvador e atuação no interior do estado, a ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' coordena processos de licenciamento de usinas solares e eólicas, com engenharia geotécnica, estudos de fauna e ' },
      { text: 'governança ESG corporativa', link: '/blog/governanca-esg-mitigacao-riscos-ambientais' },
      { text: '. Mais conteúdo sobre o tema está na seção de ' },
      { text: 'consultoria ambiental e licenciamento', link: '/blog/categoria/licenciamento-ambiental' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre licenciamento solar e eólico (FAQ)'),
    h3('Qual a antecedência recomendada para iniciar os estudos de fauna antes de leilões de energia?'),
    p('Recomenda-se iniciar os estudos de avifauna e quirópteros com no mínimo 12 a 18 meses de antecedência, para cobrir os ciclos sazonais de seca e chuva exigidos pelo termo de referência do INEMA. Começar mais tarde costuma empurrar o protocolo da LP para depois da data desejada.'),
    h3('Parques solares fotovoltaicos precisam de audiência pública na Bahia?'),
    p('Apenas quando o empreendimento for enquadrado na exigência de EIA/RIMA, em geral usinas que ocupam centenas de hectares em áreas sensíveis ou que exigem remoção involuntária de comunidades. Na maioria dos casos em áreas já antropizadas, o licenciamento tramita com RCA/PCA ou RAS.'),
    h3('O que acontece se uma ave ameaçada de extinção colidir com um aerogerador?'),
    p('O operador do parque deve registrar o evento no livro de registro biótico do empreendimento, recolher a carcaça seguindo a cadeia de custódia e notificar o INEMA e o IBAMA no prazo fixado na licença. O descumprimento desse procedimento sujeita o operador às sanções previstas na licença e na legislação ambiental.'),
    h3('É possível compartilhar o processo de licenciamento da linha de transmissão com outros parques vizinhos?'),
    p('Sim. O licenciamento de linhas de transmissão compartilhadas por consórcios de geradores evita faixas de servidão paralelas e a fragmentação desnecessária da Caatinga e do Cerrado.'),
  ],
  seo: {
    metaTitle: 'Licenciamento ambiental solar e eólica na Bahia: guia INEMA', // 59 chars
    metaDescription: 'Etapas do licenciamento de parques solares e eólicos na Bahia: estudos de fauna, LP, LI e LO no SEIA e licença própria da linha de transmissão.',
    keywords: [
      'licenciamento ambiental energia solar bahia',
      'licenciamento parque eolico inema',
      'estudos bioticos avifauna eolica',
      'resolucao cepram renovaveis bahia',
      'SEIA energia renovavel semiárido',
      'ASV parque solar fotovoltaico',
    ],
  },
}

// ============================================================================
// POST 12: INVENTÁRIO FLORESTAL CONTÍNUO E MANEJO SUSTENTÁVEL
// ============================================================================
export const POST_12 = {
  _id: 'post-12',
  title: 'O volume e o estágio sucessional medidos no inventário definem a compensação',
  slug: 'inventario-florestal-continuo-manejo-reducao-custos',
  excerpt: 'Como o inventário florestal contínuo mede volume e estágio sucessional e ajuda a ajustar traçados e a dimensionar a compensação florestal no INEMA.',
  publishedAt: '2026-09-05T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-12-inventario-florestal-continuo.webp',
  mainImageAlt: 'Equipe técnica realizando inventário florestal contínuo e manejo biométrico na Mata Atlântica da Bahia',
  mainImageCaption: 'Levantamento biométrico contínuo de biomassa e parcelas permanentes georreferenciadas na Bahia.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [2, 3], // ASV, Fauna e Flora
  body: [
    pLink([
      { text: 'O ' },
      { text: 'inventário florestal contínuo', strong: true },
      { text: ' é usado por mineradoras, complexos logísticos, concessionárias de infraestrutura e agroindústrias na Bahia como ferramenta de planejamento ambiental. Diferente do relatório pontual feito para abrir um processo regulatório, o monitoramento periódico do crescimento, do ingresso e da mortalidade das árvores ajuda a planejar as frentes de obra e a dimensionar corretamente as compensações florestais.' },
    ]),
    pLink([
      { text: 'Conhecer a densidade volumétrica da madeira e o estágio sucessional dos fragmentos (inicial, médio ou avançado) permite ajustar traçados executivos e evitar áreas protegidas pela Lei da Mata Atlântica (Lei nº 11.428/2006). Conheça o nosso ' },
      { text: 'serviço especializado de inventário florestal e fitossociologia', link: '/inventario-florestal' },
      { text: ' para estruturar as medições de campo com georreferenciamento preciso.' },
    ]),

    h2('O que é inventário florestal contínuo e qual a sua relação com a compensação?'),
    p('O inventário florestal contínuo é o método estatístico de medição periódica de parcelas florestais fixas e permanentes. Ao longo do tempo, ele quantifica o incremento de volume e de biomassa, a fixação de carbono e a regeneração natural da floresta.'),
    pLink([
      { text: 'No INEMA, as regras de reposição florestal e a emissão da ' },
      { text: 'autorização de supressão vegetal (ASV)', link: '/autorizacao-supressao-vegetal' },
      { text: ' são balizadas pelo volume de madeira líquida aferido e pelo enquadramento fitossociológico dos estratos florestais. Quanto mais precisa a base de dados do inventário, menor a margem de erro e menor o risco de superdimensionar as compensações fixadas nos Termos de Compromisso de Compensação Florestal (TCCF).' },
    ]),

    callout('legal', 'Estágios sucessionais e a Lei da Mata Atlântica', 'Na Mata Atlântica, o corte de vegetação primária ou secundária em estágio avançado de regeneração só é admitido em caráter excepcional, para obras, projetos ou atividades de utilidade pública, pesquisa científica e práticas preservacionistas (Lei nº 11.428/2006, arts. 20 e 21). A compensação exige a destinação de área equivalente à desmatada, com as mesmas características ecológicas e na mesma bacia hidrográfica (art. 17).'),

    h2('Metodologia estatística e amostragem em campo'),
    p('A consistência do inventário contínuo depende do controle em todas as fases da coleta de dados, da instalação das parcelas à remedição:'),

    h3('1. Demarcação e georreferenciamento de parcelas permanentes'),
    p('Instalação de unidades amostrais padronizadas, distribuídas de forma a representar os diferentes estratos da paisagem florestal:'),
    bullet('Dimensões das parcelas: Parcelas retangulares ou circulares de 500 a 1.000 m², demarcadas com estacas de PVC georreferenciadas com GPS RTK geodésico.'),
    bullet('Identificação individual das árvores: Todas as árvores com DAP (Diâmetro à Altura do Peito, medido a 1,30 m do solo) superior a 5 ou 10 cm recebem plaquetas de alumínio numeradas.'),
    bullet('Ponto de medição fixo: Marcação com tinta indelével no fuste, no ponto exato da fita diamétrica, para que as remedições sejam feitas sempre na mesma altura e não distorçam o crescimento calculado.'),

    h3('2. Parâmetros biométricos e fitossociológicos aferidos'),
    p('Em cada campanha anual ou bienal, os engenheiros florestais registram os seguintes parâmetros:'),
    bullet('Incremento médio anual (IMA): Variação real do volume de madeira e de biomassa por hectare ao ano.'),
    bullet('Taxa de ingresso: Número de novos indivíduos jovens que atingiram o diâmetro mínimo de inclusão na parcela.'),
    bullet('Mortalidade natural e senescência: Árvores tombadas por ventos ou mortas por causas naturais, que entram no cálculo da biomassa acumulada.'),
    bullet('Riqueza e diversidade florística: Cálculo dos índices de Shannon-Wiener e de equabilidade de Pielou.'),

    callout('tip', 'Integração de LiDAR e drones', 'A varredura laser LiDAR aerotransportada, combinada com parcelas terrestres permanentes, reduz o tempo de campo e melhora a estimativa de volume em áreas extensas. As parcelas de campo continuam necessárias para calibrar os dados do sensor.'),

    h2('Como o inventário contínuo reduz custos de obra'),
    p('Os dados do inventário florestal geram economia direta para as empresas em pontos como estes:'),
    bullet('Ajuste de traçado em rodovias, dutos e linhas elétricas: Deslocar o eixo da obra em 30 ou 50 metros pode evitar um maciço classificado como estágio médio ou avançado e levar a supressão para área degradada, com compensação menor.'),
    bullet('Cálculo do volume de lenha e toras: Evita o recolhimento de taxas florestais calculadas com base em tabelas genéricas, que podem não refletir a floresta real.'),
    bullet('Modelagem hipsométrica e volumétrica calibrada: Equações ajustadas com dados da flora regional baiana (como os modelos de Spurr e Schumacher-Hall) evitam distorções que inflam o cálculo de reposição florestal.'),
    bullet('Redução de custos de manutenção de PRAD: Uso das taxas reais de crescimento para demonstrar ao INEMA o cumprimento das metas de revegetação sem replantios além do necessário.'),

    p('O acompanhamento anual da base de dados também permite planejar o aproveitamento comercial da madeira e a destinação da biomassa para olarias e caldeiras industriais. Assim, um material que seria descartado como resíduo vegetal passa a ter uso econômico, desde que a origem esteja registrada nos sistemas de controle florestal.'),

    h2('Conexão com projetos de crédito de carbono e restauração'),
    pLink([
      { text: 'As parcelas permanentes do inventário contínuo servem de base técnica para auditorias de projetos de crédito de carbono (mercado voluntário e REDD+). Combinadas às práticas de ' },
      { text: 'resgate de germoplasma e flora nativa', link: '/blog/resgate-de-germoplasma-flora-nativa-prad-inema' },
      { text: ', permitem acompanhar a floresta em crescimento como um ativo mensurável da empresa.' },
    ]),

    h2('Como a Anjos Brandão conduz o inventário florestal'),
    pLink([
      { text: 'A equipe de engenharia florestal da ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' trabalha com dendrômetros a laser, GPS submétrico e softwares estatísticos de modelagem biométrica, e acompanha os laudos no SEIA até a conclusão da análise. Veja também nossos conteúdos sobre ' },
      { text: 'inventário e autorização de supressão vegetal', link: '/blog/inventario-florestal-asv-guia-completo' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre inventário florestal contínuo (FAQ)'),
    h3('Qual a periodicidade ideal para realizar a remedição das parcelas florestais?'),
    p('Recomenda-se um intervalo de 1 a 2 anos entre as medições. Em florestas tropicais de crescimento rápido ou em áreas de PRAD em fase inicial de restauração, medições anuais registram melhor o vigor da regeneração.'),
    h3('É obrigatório manter as placas de numeração nas árvores para sempre?'),
    p('As plaquetas devem permanecer instaladas durante todo o ciclo do programa de monitoramento aprovado pelo órgão ambiental e ser substituídas em caso de descolamento ou de crescimento do fuste.'),
    h3('Qual a intensidade amostral exigida pelo INEMA em florestas nativas?'),
    p('O termo de referência padrão do INEMA costuma exigir erro amostral máximo de 10% a 15%, com probabilidade de 90% a 95% de confiança estatística, no volume total do estrato florestal avaliado.'),
    h3('Como o inventário contínuo auxilia na emissão do DOF no Sinaflor?'),
    p('O inventário florestal aprovado no INEMA é inserido no Sinaflor (Sistema Nacional de Controle da Origem dos Produtos Florestais), do IBAMA, e gera os créditos florestais eletrônicos que permitem emitir o DOF (Documento de Origem Florestal), necessário ao transporte legal da madeira.'),
    h3('O inventário contínuo pode ser utilizado para comprovação de Reserva Legal?'),
    p('Sim. Ele é um dos principais instrumentos técnicos para fundamentar planos de manejo florestal sustentável em Reserva Legal e para comprovar a conservação da vegetação no CAR (CEFIR, na Bahia).'),
  ],
  seo: {
    metaTitle: 'Inventário florestal contínuo e manejo: guia técnico', // 52 chars
    metaDescription: 'Como o inventário florestal contínuo mede volume e estágio sucessional e ajuda a ajustar traçados e a dimensionar a compensação florestal no INEMA.',
    keywords: [
      'inventário florestal contínuo',
      'parcelas permanentes mata atlantica',
      'compensacao florestal inema tccf',
      'biometria florestal reducao custos',
      'estagio sucessional lei mata atlantica',
      'amostragem estratificada fitossociologia',
    ],
  },
}

// ============================================================================
// POST 13: ECONOMIA CIRCULAR E PGRS NA INDÚSTRIA QUÍMICA E PESADA
// ============================================================================
export const POST_13 = {
  _id: 'post-13',
  title: 'O PGRS da indústria química deve seguir a ordem de prioridade da PNRS',
  slug: 'economia-circular-pgrs-industria-pesada-quimica',
  excerpt: 'Economia circular no PGRS da indústria química e pesada na Bahia: ordem de prioridade da PNRS, coprocessamento, regeneração e aterro zero.',
  publishedAt: '2026-09-08T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-13-economia-circular-pgrs-industria.webp',
  mainImageAlt: 'Pátio de triagem e economia circular e PGRS na indústria química e pesada na Bahia',
  mainImageCaption: 'Gestão circular de resíduos perigosos e centrais estanques de reciclagem em polo industrial baiano.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [1, 4], // PGRS, ESG
  body: [
    pLink([
      { text: 'A adoção da ' },
      { text: 'economia circular na indústria química', strong: true },
      { text: ' e no setor industrial pesado reduz os custos de destinação final de resíduos e a exposição a autuações na Bahia. Em polos como o Polo Petroquímico de Camaçari e o Centro Industrial de Aratu (CIA), o modelo linear de extração, fabricação e descarte em aterro industrial fica cada vez mais caro e difícil de conciliar com as metas ESG das próprias empresas e dos seus clientes.' },
    ]),
    pLink([
      { text: 'A simbiose industrial e o aproveitamento energético de subprodutos permitem que resíduos, inclusive perigosos, sejam usados como matéria-prima por outros setores produtivos. Para isso, é preciso conhecer a composição de cada resíduo, o volume gerado e as rotas de destinação licenciadas disponíveis. Veja o nosso ' },
      { text: 'serviço especializado em Plano de Gerenciamento de Resíduos Sólidos (PGRS)', link: '/pgrs' },
      { text: ' para reorganizar a central de resíduos da sua planta industrial.' },
    ]),

    h2('O que é economia circular na indústria química e pesada?'),
    p('A economia circular industrial é o modelo de produção que busca eliminar a geração de resíduos e de poluição na origem, mantendo produtos, subprodutos químicos e materiais em ciclos de uso, reciclagem e aproveitamento energético, em vez de encaminhá-los ao aterro depois de um único uso.'),
    pLink([
      { text: 'No plano legal, a circularidade decorre dos princípios da Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010), do Decreto Federal nº 10.936/2022 e das normas de controle ambiental do INEMA. A transferência de subprodutos deve ser registrada no sistema do ' },
      { text: 'MTR Online no SINIR para resíduos perigosos', link: '/blog/mtr-online-gestao-residuos-perigosos-classe-1' },
      { text: ', o que permite rastrear cada carga da origem ao destino e comprovar a destinação em uma fiscalização.' },
    ]),

    callout('legal', 'Ordem de prioridade da PNRS', 'O artigo 9º da Lei nº 12.305/2010 estabelece a ordem de prioridade na gestão de resíduos: não geração, redução, reutilização, reciclagem, tratamento e, por último, disposição final ambientalmente adequada dos rejeitos em aterros.'),

    h2('Rotas tecnológicas de valorização de subprodutos industriais'),
    p('A indústria química e metalomecânica da Bahia dispõe de rotas para transformar parte do custo de destinação em receita ou em economia de insumos. As três mais usadas são descritas a seguir:'),

    h3('1. Coprocessamento em fornos de cimento (clínquer)'),
    p('Destinação térmica para resíduos de alto poder calorífico, que passam a substituir parte do combustível do forno:'),
    bullet('Materiais elegíveis: Borras oleosas de refino, resinas fenólicas, borrachas vulcanizadas, solventes residuais e tintas secas.'),
    bullet('Vantagem ambiental: O resíduo substitui parte do coque de petróleo usado como combustível, os compostos orgânicos voláteis são destruídos pelas altas temperaturas do forno (acima de 1.450 °C) e as cinzas são incorporadas à matriz do cimento, sem gerar novo resíduo a destinar.'),

    h3('2. Regeneração de solventes e óleos usados'),
    p('Processamento físico-químico de purificação em circuito fechado:'),
    bullet('Destilação fracionada de solventes clorados e aromáticos usados na limpeza de reatores e tanques, que retornam ao processo como insumo.'),
    bullet('Rerrefino de óleos lubrificantes industriais usados ou contaminados (OLUC), que voltam às especificações de óleo básico de primeiro refino, em atendimento à Resolução CONAMA nº 362/2005.'),

    h3('3. Valorização de escórias, catalisadores e cinzas de caldeira'),
    p('Reaproveitamento de resíduos inorgânicos na cadeia da construção civil e da cerâmica:'),
    bullet('Escórias siderúrgicas e de fundição aplicadas como agregado em pavimentação asfáltica e em bases de concreto.'),
    bullet('Recuperação hidrometalúrgica de metais de valor (níquel, cobalto, molibdênio e platina) presentes em catalisadores químicos exaustos.'),

    callout('warning', 'Desclassificação de resíduo sem aprovação', 'Para que um resíduo perigoso Classe I passe a ser tratado como subproduto, o processo tecnológico precisa de aprovação formal do INEMA. Vender ou doar o material sem essa aprovação pode configurar crime ambiental, com apreensão da carga e aplicação de multa.'),

    h2('Reestruturação de pátios de resíduos e centrais de triagem'),
    p('Para pôr a circularidade em prática, a planta industrial precisa padronizar os pátios de armazenamento temporário. Resíduos misturados ou contaminados por armazenamento inadequado perdem valor e muitas vezes deixam de ser aceitos pelas rotas de reaproveitamento:'),
    bullet('Pisos impermeabilizados com geomembrana de PEAD e concreto resistente ao ataque químico de ácidos e bases.'),
    bullet('Bacias de contenção perimetrais com a capacidade prevista na norma ABNT NBR 12.235 (110% do volume do maior tanque armazenado).'),
    bullet('Drenagem segregada, com águas pluviais limpas separadas das canaletas estanques que coletam os lixiviados industriais para tratamento.'),
    bullet('Rotulagem e sinalização de risco conforme a ABNT NBR 7500 e o GHS (Sistema Globalmente Harmonizado de Classificação e Rotulagem de Produtos Químicos).'),

    p('Contratos de simbiose industrial entre plantas vizinhas no Polo de Camaçari pedem auditoria técnica prévia nas instalações que vão receber o material. A empresa geradora deve confirmar que o parceiro tem Licença de Operação (LO) válida, com escopo expressamente compatível com o processamento daquele tipo de subproduto, e guardar essa comprovação junto aos registros de MTR.'),

    h2('Metodologia aterro zero na Bahia'),
    pLink([
      { text: 'A meta de aterro zero consiste em desviar mais de 98% dos resíduos gerados dos aterros sanitários e industriais. Combinada a auditorias de processo e a programas de ' },
      { text: 'logística reversa e declaração de DMR no SINIR', link: '/blog/logistica-reversa-dmr-sinir-residuos-bahia' },
      { text: ', a meta exige medir com regularidade quanto de cada resíduo segue para reciclagem, coprocessamento, regeneração ou aterro, para que o índice de desvio possa ser comprovado em auditoria.' },
    ]),

    h2('Como a Anjos Brandão atua na gestão de resíduos industriais'),
    pLink([
      { text: 'A equipe técnica da ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' projeta centrais de resíduos industriais, elabora planos de gerenciamento e avalia destinadores finais em toda a Bahia. Outros textos sobre ' },
      { text: 'gestão de resíduos sólidos industriais e PGRS', link: '/blog/categoria/residuos-solidos' },
      { text: ' estão disponíveis no blog.' },
    ]),

    h2('Perguntas frequentes sobre economia circular na indústria (FAQ)'),
    h3('Qual a diferença prática entre reciclagem convencional e economia circular?'),
    p('A reciclagem atua no fim da cadeia, reaproveitando o resíduo depois que ele já foi gerado. A economia circular começa antes, na concepção do produto e da rota química, e revê os processos para que o resíduo não seja gerado ou para que cada subproduto já tenha uma aplicação industrial definida. Na prática, as duas convivem: a reciclagem continua necessária para o que não pôde ser evitado na origem.'),
    h3('O coprocessamento pode ser realizado com qualquer resíduo perigoso?'),
    p('Não. A Resolução CONAMA nº 499/2020 exclui do coprocessamento em fornos de cimento os resíduos radioativos, os explosivos e os resíduos de serviços de saúde, com as ressalvas previstas na própria norma, e limita os organoclorados a concentrações máximas. Metais como mercúrio, cádmio e chumbo não são proibidos, mas estão sujeitos a limites de emissão.'),
    h3('Como comprovar a circularidade em auditorias de certificação ISO 14001?'),
    p('A comprovação é feita com balanços de massa mensais auditáveis, Certificados de Destinação Final (CDF) emitidos no SINIR e relatórios de desvio de aterro assinados por equipe técnica habilitada com ART.'),
    h3('Como funciona a comercialização legal de subprodutos químicos entre indústrias?'),
    p('Para ser comercializado, o material precisa deixar de ser classificado como resíduo, com parecer de desclassificação ou autorização específica do INEMA. A venda é feita com nota fiscal de subproduto industrial e registrada nas rotinas do MTR com finalidade de reaproveitamento produtivo.'),
    h3('Quais incentivos fiscais existem para empresas circulares na Bahia?'),
    p('Há municípios com programas de IPTU verde, benefícios de diferimento de ICMS na aquisição de máquinas de reciclagem e critérios de sustentabilidade que dão pontuação técnica em contratações públicas. A aplicação depende do município e do enquadramento da empresa e deve ser verificada caso a caso.'),
  ],
  seo: {
    metaTitle: 'Economia circular e PGRS na indústria: guia prático', // 51 chars
    metaDescription: 'Economia circular no PGRS da indústria química e pesada na Bahia: ordem de prioridade da PNRS, coprocessamento, regeneração e aterro zero.',
    keywords: [
      'economia circular industria quimica',
      'PGRS industria pesada camacari',
      'coprocessamento fornos cimento bahia',
      'aterro zero resíduos perigosos',
      'simbiose industrial cia aratu',
      'logistica reversa subprodutos quimicos',
    ],
  },
}

// ============================================================================
// POST 14: CORREDORES ECOLÓGICOS URBANOS EM LOTEAMENTOS
// ============================================================================
export const POST_14 = {
  _id: 'post-14',
  title: 'Em loteamentos, APPs e áreas verdes públicas são a base do corredor ecológico',
  slug: 'corredores-ecologicos-planejamento-loteamentos-residenciais',
  excerpt: 'Como integrar corredores ecológicos às APPs e às áreas verdes públicas de loteamentos na Bahia, com drenagem natural e passagens de fauna.',
  publishedAt: '2026-09-10T10:00:00Z',
  estimatedReadTime: 12,
  featured: false,
  mainImageUrl: '/images/blog/post-14-corredores-ecologicos-urbanos.webp',
  mainImageAlt: 'Masterplan de loteamento residencial sustentável com corredores ecológicos loteamentos no Litoral Norte da Bahia',
  mainImageCaption: 'Integração de áreas verdes contínuas, lagoas e biovaletas de drenagem em loteamento fechado na Bahia.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0, 3], // Licenciamento, Fauna e Flora
  body: [
    pLink([
      { text: 'O projeto de ' },
      { text: 'corredores ecológicos em loteamentos', strong: true },
      { text: ' e empreendimentos imobiliários pesa no licenciamento ambiental e na percepção de valor dos lotes no Litoral Norte da Bahia, em Lauro de Freitas, Mata de São João, Camaçari e nos eixos de expansão urbana de Feira de Santana e Vitória da Conquista. Parte dos compradores procura lotes próximos a áreas verdes preservadas, o que favorece projetos urbanísticos que mantêm a vegetação nativa e a integram ao desenho das quadras.' },
    ]),
    pLink([
      { text: 'Loteamentos que fragmentam matas nativas ou tamponam cursos d\'água enfrentam exigências adicionais e restrições no INEMA e nos conselhos municipais de meio ambiente. Veja como a ' },
      { text: 'investigação ambiental de terrenos', link: '/blog/due-diligence-ambiental-compra-terrenos-loteamentos' },
      { text: ' analisa as restrições florestais e hídricas da gleba antes da assinatura do contrato de compra e venda.' },
    ]),

    h2('O que são corredores ecológicos em empreendimentos urbanos?'),
    p('Corredores ecológicos em loteamentos são faixas contínuas de vegetação preservada ou restaurada que ligam Áreas de Preservação Permanente (APPs), nascentes e fragmentos florestais urbanos, permitindo o deslocamento da fauna nativa e integrando a drenagem natural à malha viária.'),
    pLink([
      { text: 'O desenho desses corredores segue a Lei Federal de Parcelamento do Solo Urbano (Lei nº 6.766/1979), o Código Florestal Brasileiro (Lei nº 12.651/2012) e as diretrizes urbanísticas do município e do INEMA. Manter contínuos os maciços florestais reduz a área de supressão e tende a simplificar as condicionantes do ' },
      { text: 'licenciamento ambiental de loteamentos', link: '/licenciamento-ambiental' },
      { text: '.' },
    ]),

    callout('legal', 'Percentual de áreas verdes públicas e protegidas', 'A legislação urbana exige a destinação de um percentual da gleba para áreas públicas de lazer e conservação. Posicionar essas áreas ao longo das APPs de cursos d\'água aumenta a continuidade da vegetação sem reduzir a área dos lotes privativos vendáveis.'),

    h2('Conectividade da paisagem no plano urbanístico'),
    p('Para que o corredor funcione de fato para a fauna e a vegetação, e não apenas como desenho em planta, o plano urbanístico deve incorporar alguns critérios técnicos:'),

    h3('1. Largura mínima e efeito de borda'),
    p('Faixas de vegetação muito estreitas sofrem ressecamento pela insolação lateral e invasão de gramíneas exóticas, e acabam funcionando como borda em toda a sua extensão:'),
    bullet('Dimensão funcional: Recomenda-se largura útil contínua de no mínimo 30 a 50 metros, para que pequenos mamíferos e aves de sub-bosque circulem sem exposição direta às vias e às casas.'),
    bullet('Zonas de amortecimento: Plantio de arbustos nativos nas bordas do corredor para filtrar o ruído e a iluminação noturna das vias internas do condomínio.'),

    h3('2. Drenagem com soluções baseadas na natureza'),
    p('Substituição de galerias de concreto armado e bueiros profundos por sistemas que usam vegetação e solo para controlar a água da chuva:'),
    bullet('Biovaletas e jardins de chuva: Canaletas vegetadas e sinuosas que reduzem a velocidade do escoamento pluvial, retêm sedimentos e favorecem a infiltração e a recarga do lençol freático.'),
    bullet('Bacias de detenção paisagísticas: Lagoas integradas ao parque linear do loteamento que amortecem as cheias, servem como área de lazer contemplativo e abrigam aves aquáticas.'),

    h3('3. Passagens seguras de fauna nas vias internas'),
    p('O objetivo é evitar que as vias internas do condomínio se tornem pontos de atropelamento de animais:'),
    bullet('Pequenos túneis inferiores secos sob as vias que cruzam o corredor ecológico.'),
    bullet('Passarelas suspensas de corda entre as copas das árvores para a circulação de micos-estrela e preguiças.'),
    bullet('Pavimento intertravado drenante com redutores de velocidade integrados (lombadas e travessias elevadas de pedestres).'),

    callout('warning', 'Fragmentos florestais isolados', 'Fragmentos florestais isolados como "ilhas verdes" cercadas por asfalto tendem a perder espécies ao longo do tempo e acumulam biomassa seca, o que aumenta o risco de incêndio na estiagem.'),

    h2('Valor comercial e análise pelos órgãos ambientais'),
    pLink([
      { text: 'Corredores ecológicos bem projetados são um diferencial percebido pelos compradores de lotes vizinhos às áreas verdes. Além disso, estudos consistentes de ' },
      { text: 'resgate de fauna e flora no canteiro de obras', link: '/resgate-fauna-flora' },
      { text: ' reduzem os pedidos de complementação na análise das licenças municipais e do INEMA e diminuem o risco de questionamentos em audiência pública ou pelo Ministério Público.' },
    ]),

    h2('Convivência e gestão ambiental pós-ocupação'),
    p('A manutenção do corredor depende do envolvimento dos futuros moradores e de regras claras desde a entrega do loteamento:'),
    bullet('Regulamento interno com regras de cercamento vazado (telas vivas) que permitem a passagem da fauna de solo, sem muros cegos de alvenaria.'),
    bullet('Trilhas interpretativas com sinalização botânica das árvores nativas registradas durante o inventário florestal.'),
    bullet('Seleção de espécies nativas funcionais: Plantio de pau-brasil, ipês, ingás, oitis e palmeira-juçara ao longo dos passeios e áreas comuns, que oferecem abrigo e frutos a pássaros e saguis.'),
    bullet('Iluminação com luminárias LED de facho voltado exclusivamente para baixo, para reduzir a poluição luminosa noturna sobre a fauna.'),

    p('O plano de convivência ecológica deve prever atividades periódicas de educação ambiental para as equipes de jardinagem e portaria e para os moradores, além de um protocolo de acionamento de resgate veterinário quando animais silvestres entrarem em áreas privativas das residências.'),

    h2('Como a Anjos Brandão atua em loteamentos'),
    pLink([
      { text: 'A ' },
      { text: 'Anjos Brandão Soluções Ambientais', link: '/#contato' },
      { text: ' reúne arquitetos urbanistas, engenheiros ambientais e biólogos que elaboram planos urbanísticos com corredores ecológicos e projetos de drenagem com soluções baseadas na natureza, e acompanha o licenciamento junto ao município e ao INEMA. Veja outros conteúdos sobre ' },
      { text: 'projetos de licenciamento para o setor imobiliário', link: '/blog/categoria/licenciamento-ambiental' },
      { text: '.' },
    ]),

    h2('Perguntas frequentes sobre corredores ecológicos urbanos (FAQ)'),
    h3('Áreas de Preservação Permanente (APP) podem ser computadas no corredor ecológico?'),
    p('Sim. As faixas marginais de rios, córregos e lagoas (APPs) são os eixos naturais para estruturar corredores ecológicos contínuos e podem ser integradas às áreas verdes institucionais exigidas pelo município.'),
    h3('Moradores podem utilizar o corredor ecológico para caminhadas e lazer?'),
    p('Sim, com intervenções de baixo impacto: trilhas permeáveis de saibro ou decks de madeira elevados, iluminação suave e regras para a circulação de animais domésticos com coleira, de modo a proteger a fauna silvestre.'),
    h3('É permitido construir ciclovias e caminhos iluminados dentro do corredor verde?'),
    p('Ciclovias de saibro estabilizado ou de piso intertravado drenante podem ser implantadas nas bordas do corredor, desde que não impermeabilizem o solo das APPs e usem balizadores baixos de luz âmbar, que interferem menos na orientação da fauna noturna.'),
    h3('Quais espécies arbóreas devem ser utilizadas para recompor o corredor?'),
    p('Devem ser usadas espécies arbóreas nativas pioneiras e secundárias do bioma local (Mata Atlântica, Restinga ou Cerrado), com prioridade para árvores frutíferas e melíferas que forneçam alimento a pássaros e pequenos mamíferos.'),
    h3('Quem é responsável pela manutenção do corredor ecológico após a entrega do loteamento?'),
    p('A manutenção e a conservação das áreas verdes internas do loteamento fechado passam formalmente para a associação de moradores ou o condomínio, conforme estipulado na convenção e no termo de recebimento da prefeitura.'),
  ],
  seo: {
    metaTitle: 'Corredores ecológicos em loteamentos: APP e áreas verdes', // 58 chars
    metaDescription: 'Como integrar corredores ecológicos às APPs e às áreas verdes públicas de loteamentos na Bahia, com drenagem natural e passagens de fauna.',
    keywords: [
      'corredores ecologicos loteamentos',
      'urbanismo sustentavel bahia',
      'aprovacao ambiental loteamento fechado',
      'nature based solutions masterplan',
      'preservacao APP loteamento litoral norte',
      'drenagem sustentavel biovaletas',
    ],
  },
}
