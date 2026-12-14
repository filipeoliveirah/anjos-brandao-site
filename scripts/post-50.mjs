import { p, h2, h3, bullet, callout, pLink, DEFAULT_AUTHOR } from './enrich-helpers.mjs'

const NOTICIA_CONQUISTA = 'https://www.ba.gov.br/noticias/386445/operacao-conjunta-fiscaliza-transporte-de-produtos-perigosos-em-vitoria-da-conquista'
const SERVICO_IBAMA = 'https://www.gov.br/pt-br/servicos/obter-autorizacao-ambiental-para-transporte-maritimo-e-interestadual-de-produtos-perigosos'
const FAQ_ANTT = 'https://www.gov.br/antt/pt-br/assuntos/cargas/produtos-perigosos/perguntas-frequentes-pp'

// ==========================================
// ARTIGO 50: operação em Vitória da Conquista e transporte de produtos perigosos
// ==========================================
export const POST_50 = {
  _id: 'post-50',
  title: 'Transporte de produtos perigosos na Bahia: quem licencia e quais documentos acompanham a carga',
  slug: 'transporte-produtos-perigosos-licenca-inema-bahia',
  excerpt: 'Operação do INEMA, Ibama e PRF em Vitória da Conquista autuou veículo sem licença ambiental. Veja qual autorização vale em cada rota e os documentos.',
  publishedAt: '2026-12-14T13:00:00Z',
  estimatedReadTime: 7,
  featured: false,
  mainImageUrl: '/images/blog/post-50-transporte-produtos-perigosos-licenca-inema-bahia.webp',
  mainImageAlt: 'Imagem ilustrativa de caminhão-tanque branco em rodovia de pista simples, entre vegetação de caatinga e serras baixas',
  mainImageCaption: 'A rota define quem autoriza: INEMA no transporte dentro da Bahia, Ibama no interestadual.',
  author: DEFAULT_AUTHOR,
  categoryIndexes: [0], // Licenciamento Ambiental
  body: [
    pLink([
      { text: 'O ' },
      { text: 'transporte de produtos perigosos', strong: true },
      { text: ' depende de licença ou autorização ambiental, e a falta dela gerou autuação em uma operação divulgada em 11 de dezembro de 2026. Em operação conjunta em Vitória da Conquista, o INEMA, o Ibama e a Polícia Rodoviária Federal (PRF) abordaram mais de 63 veículos em três dias de campo. Um deles levava carga perigosa sem a licença ambiental exigida e foi autuado no local.' },
    ]),
    pLink([
      { text: 'A informação foi publicada pela ' },
      { text: 'assessoria da Secretaria do Meio Ambiente, no portal do Governo da Bahia', link: NOTICIA_CONQUISTA },
      { text: '. A seguir, mostramos qual órgão autoriza cada tipo de rota, quais documentos acompanham a carga e o que cabe a quem contrata o frete.' },
    ]),
    callout(
      'info',
      'Dados da operação',
      'Local: Vitória da Conquista. Órgãos: INEMA, Ibama e PRF. Veículos abordados: mais de 63, em três dias. Cargas encontradas: líquidos inflamáveis, amônia anidra, cianeto em solução, ácido sulfúrico, GLP, álcool etílico, dióxido de carbono líquido refrigerado, estireno, enxofre e resíduos de serviços de saúde. Fonte: Ascom/Sema, 11 de dezembro de 2026.'
    ),

    h2('O que a operação encontrou'),
    p('Segundo a nota oficial, as cargas circulavam entre a Bahia e os estados de Minas Gerais, São Paulo, Espírito Santo e Pernambuco, e também em trajetos dentro do estado, com passagem por Jequié, Vitória da Conquista e Condeúba. Jequié, Vitória da Conquista e Candeias aparecem entre os municípios de origem ou destino.'),
    p('João Alcântara, especialista do INEMA e coordenador do Plantão de Emergência, descreveu na mesma nota o Instituto como "órgão responsável pelo controle e fiscalização dessa atividade" e associou as fiscalizações rotineiras a um transporte rodoviário mais seguro. A conferência da licença na rodovia, portanto, faz parte da rotina do órgão. Convém manter cópia do documento válido no veículo em todas as rotas.'),

    h2('Quem autoriza: INEMA ou Ibama'),
    p('A Lei Complementar nº 140/2011 divide a competência pela rota. Cabe à União o controle ambiental do transporte interestadual de produtos perigosos, por via terrestre ou fluvial, e do transporte marítimo (art. 7º, XXIV e XXV). Cabe ao estado o controle do transporte dentro do seu território (art. 8º, XXI).'),
    bullet('Origem e destino na Bahia, sem cruzar a divisa: licenciamento no órgão estadual, o INEMA.'),
    bullet('Carga que entra, sai ou atravessa a Bahia: autorização ambiental do Ibama para transporte interestadual.'),
    bullet('Empresa que faz os dois tipos de rota: precisa das duas situações regulares.'),
    pLink([
      { text: 'O ' },
      { text: 'serviço oficial do Ibama', link: SERVICO_IBAMA },
      { text: ' informa que a autorização interestadual tem validade de três meses, com possibilidade de renovação, e depende de inscrição no Cadastro Técnico Federal na categoria de transporte (código 18). A norma que criou o documento, a Instrução Normativa Ibama nº 5/2012, exige cópia em cada veículo ou composição e condiciona a emissão aos requisitos do Certificado de Regularidade. Pendência no cadastro federal, portanto, impede a autorização. Detalhamos essas obrigações no artigo sobre ' },
      { text: 'TCFA, CTF e RAPP', link: '/blog/tcfa-ctf-rapp-ibama-obrigacoes-federais-bahia' },
      { text: '.' },
    ]),

    h2('Como é o licenciamento da transportadora na Bahia'),
    p('O Anexo IV do Decreto Estadual nº 14.024/2012 lista a atividade "Transportadora de Resíduos e/ou Produtos Perigosos e de Serviços de Saúde" no código D3.1. O porte é medido pela capacidade de carga mensal, e o potencial poluidor geral é pequeno. Com a tabela do art. 109, o resultado é este:'),
    bullet('Menos de 5.000 toneladas por mês: pequeno porte, Classe 1.'),
    bullet('De 5.000 a menos de 10.000 toneladas por mês: médio porte, Classe 2.'),
    bullet('A partir de 10.000 toneladas por mês: grande porte, Classe 4.'),
    pLink([
      { text: 'As classes 1 e 2 seguem por ' },
      { text: 'Licença Unificada (LU)', link: '/blog/licenca-unificada-lu-rap-inema-bahia-prazos' },
      { text: ', com Estudo Ambiental para Atividades de Pequeno Impacto. A Classe 4 passa por Licença Prévia, de Instalação e de Operação, com estudo de médio impacto (art. 110).' },
    ]),
    pLink([
      { text: 'A base operacional com lavagem interna ou externa de veículos tem código próprio, D2.1, com porte medido pela área total e potencial poluidor médio. Quem tem garagem com lavagem de tanques deve verificar os dois enquadramentos, porque o art. 111 manda adotar a maior classe quando há mais de uma tipologia. O passo a passo do pedido está no nosso ' },
      { text: 'guia de licenciamento no INEMA', link: '/blog/guia-licenciamento-ambiental-inema-bahia' },
      { text: '.' },
    ]),

    h2('Resíduo perigoso tem uma exigência a mais'),
    p('Quando a carga é resíduo perigoso e cruza municípios dentro da Bahia, o art. 156 do Decreto Estadual nº 14.024/2012 exige a Declaração de Transporte de Resíduos Perigosos (DTRP), encaminhada ao INEMA com:'),
    bullet('Licença de Operação da empresa geradora, quando couber.'),
    bullet('Licença de Operação da empresa receptora.'),
    bullet('Anuência da instalação que vai receber o resíduo.'),
    bullet('Roteiro programado para o transporte.'),
    bullet('Ficha de Emergência.'),
    pLink([
      { text: 'O condutor leva cópia da DTRP durante o percurso, e a troca de transportador ou o acréscimo de resíduo pede novo requerimento. O ' },
      { text: 'Manifesto de Transporte de Resíduos', link: '/blog/mtr-online-gestao-residuos-perigosos-classe-1' },
      { text: ' continua necessário: são documentos com finalidades diferentes.' },
    ]),
    p('Os arts. 84 e 85 do mesmo decreto completam o quadro. O transportador responde solidariamente com o gerador pelos danos durante o transporte, só pode entregar em local licenciado, deve comunicar de imediato qualquer acidente e devolve o resíduo ao gerador se a entrega não for possível.'),

    h2('O que a ANTT exige no veículo'),
    pLink([
      { text: 'A regra de segurança do transporte terrestre é a Resolução ANTT nº 5.998/2022, em vigor desde junho de 2023 e alterada depois. Ela é cumulativa com a licença ambiental. As ' },
      { text: 'perguntas frequentes da ANTT', link: FAQ_ANTT },
      { text: ' esclarecem que a agência não emite licença específica para produto perigoso, mas o transporte remunerado exige registro do transportador (RNTRC). Entre os itens conferidos estão:' },
    ]),
    bullet('Condutor com curso específico para produtos perigosos (art. 20).'),
    bullet('Documento de transporte com as informações do produto (art. 23).'),
    bullet('Certificados de inspeção do equipamento e do veículo, no transporte a granel (art. 23).'),
    bullet('Sinalização, equipamentos de emergência e condições do veículo.'),
    p('Um ponto gera dúvida frequente. Pela regra federal, a Ficha de Emergência e o envelope deixaram de ser obrigatórios no transporte terrestre. A norma estadual de resíduos, porém, ainda lista a Ficha de Emergência entre os documentos da DTRP. Para resíduo perigoso em rota intermunicipal na Bahia, ela continua no processo.'),

    h2('A responsabilidade de quem contrata o frete'),
    p('A indústria que vende, compra ou descarta produto perigoso também responde. A Resolução ANTT nº 5.998/2022 atribui deveres ao contratante e ao expedidor, como usar veículo adequado, verificar a habilitação do condutor, exigir a documentação e fornecer os documentos da carga (arts. 29 e 34).'),
    p('Para resíduos, o art. 32 da Lei Estadual nº 10.431/2006 estabelece responsabilidade independente de culpa pelos danos do transporte e da destinação, mesmo após a transferência a terceiros, sem afastar a do transportador e a do receptor. Em qualquer contrato de carga perigosa, a medida de controle é conferir a licença antes do carregamento e guardar a prova da conferência.'),
    callout(
      'alert',
      'Multa e crime ambiental',
      'O Decreto nº 6.514/2008 prevê multa de R$ 500 a R$ 2 milhões para quem transporta produto perigoso em desacordo com as exigências legais (art. 64) e de R$ 500 a R$ 10 milhões para atividade sem licença (art. 66). A Lei nº 9.605/1998, art. 56, trata o transporte irregular de substância perigosa como crime, com reclusão de um a quatro anos e multa.'
    ),

    h2('Lista de conferência antes de liberar a carga'),
    bullet('Identificar a rota: dentro da Bahia, interestadual ou as duas.'),
    bullet('Conferir licença estadual ou autorização do Ibama, com validade e produtos abrangidos.'),
    bullet('Confirmar a inscrição da transportadora no Cadastro Técnico Federal e no RNTRC.'),
    bullet('Verificar curso do condutor e certificados do veículo e do equipamento.'),
    bullet('Para resíduo perigoso, juntar MTR, DTRP e licença do destinador.'),
    bullet('Manter plano de atendimento a emergência com contatos atualizados.'),
    bullet('Arquivar cópia de tudo por viagem.'),
    pLink([
      { text: 'O plano de resposta a acidentes deve conversar com o plano da unidade que carrega e da que descarrega. Explicamos a estrutura em ' },
      { text: 'plano de emergência individual e plano de ação de emergência', link: '/blog/plano-emergencia-individual-pei-pae-bahia-inema' },
      { text: '.' },
    ]),

    h3('Como a Anjos Brandão atua'),
    pLink([
      { text: 'A Anjos Brandão enquadra a transportadora no Anexo IV, prepara o pedido de licença no INEMA, regulariza o cadastro federal e monta a rotina de conferência para quem contrata o frete. ' },
      { text: 'Fale com a nossa equipe técnica', link: '/#contato' },
      { text: ' antes da próxima viagem com carga perigosa.' },
    ]),
  ],
  seo: {
    metaTitle: 'Transporte de produtos perigosos na Bahia: qual licença',
    metaDescription: 'INEMA ou Ibama? Veja qual licença o transporte de produtos perigosos exige na Bahia, os documentos no veículo, a DTRP e as multas por falta de licença.',
    keywords: ['transporte de produtos perigosos', 'licença ambiental transportadora Bahia', 'INEMA transporte', 'autorização Ibama transporte interestadual', 'DTRP Bahia', 'Resolução ANTT 5.998/2022', 'Vitória da Conquista fiscalização'],
  },
}
