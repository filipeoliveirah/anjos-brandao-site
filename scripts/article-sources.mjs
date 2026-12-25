// Fontes primárias dos artigos do blog. Cada norma tem o link do texto oficial (Planalto, sistema do
// CONAMA, Legisla Bahia, Diário Oficial, CVM, STF) conferido em 28/11/2026. O gerador acrescenta ao fim de
// cada artigo a seção "Fontes consultadas" com as normas do catálogo citadas no texto, na ordem em que
// aparecem, mais as fontes extras do artigo (notícia oficial, decisão, página do órgão).
// Artigo novo que cita norma fora do catálogo: acrescentar aqui a norma com o link oficial conferido.
// Normas técnicas da ABNT (NBR) não entram: o texto é vendido pela ABNT e não tem página pública oficial.

const num = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\.?')
const NO = '(?:n[º°o]\\.?\\s?)?'
const SPHERE = '(?:(?:Federal|Estadual|Municipal)\\s)?'

const act = (prefix, n, year) => new RegExp(`\\b${prefix}\\s${SPHERE}${NO}0*${num(n)}\\/${year}\\b`)
const lei = (n, year) => act('Lei', n, year)
const leiComplementar = (n, year) => act('Lei Complementar', n, year)
const decreto = (n, year) => act('Decreto', n, year)
const conama = (n, year) => new RegExp(`\\bCONAMA\\s${NO}0*${num(n)}\\/${year}\\b`)
const cepram = (n, year) => new RegExp(`\\bCEPRAM\\s${NO}0*${num(n)}\\/${year}\\b`)

const PLANALTO = 'Presidência da República'
const CONAMA = 'Conselho Nacional do Meio Ambiente'
const PL = 'https://www.planalto.gov.br/ccivil_03/'
const CN = (id) => `https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=${id}`

export const LEGAL_SOURCES = [
  // Leis e decretos federais (Planalto)
  { label: 'Lei nº 6.938/1981, Política Nacional do Meio Ambiente', publisher: PLANALTO, url: `${PL}leis/l6938.htm`, pattern: lei(6938, 1981) },
  { label: 'Lei nº 9.605/1998, Lei de Crimes Ambientais', publisher: PLANALTO, url: `${PL}leis/l9605.htm`, pattern: lei(9605, 1998) },
  { label: 'Lei nº 12.305/2010, Política Nacional de Resíduos Sólidos', publisher: PLANALTO, url: `${PL}_ato2007-2010/2010/lei/l12305.htm`, pattern: lei(12305, 2010) },
  { label: 'Lei nº 11.428/2006, Lei da Mata Atlântica', publisher: PLANALTO, url: `${PL}_ato2004-2006/2006/lei/l11428.htm`, pattern: lei(11428, 2006) },
  { label: 'Lei Complementar nº 140/2011, competências no licenciamento ambiental', publisher: PLANALTO, url: `${PL}leis/lcp/lcp140.htm`, pattern: leiComplementar(140, 2011) },
  { label: 'Lei nº 5.197/1967, proteção à fauna', publisher: PLANALTO, url: `${PL}leis/l5197.htm`, pattern: lei(5197, 1967) },
  { label: 'Decreto nº 6.514/2008, infrações e sanções administrativas ambientais', publisher: PLANALTO, url: `${PL}_ato2007-2010/2008/decreto/d6514.htm`, pattern: decreto(6514, 2008) },
  { label: 'Decreto nº 10.936/2022, regulamento da Política Nacional de Resíduos Sólidos', publisher: PLANALTO, url: `${PL}_ato2019-2022/2022/decreto/d10936.htm`, pattern: decreto(10936, 2022) },
  { label: 'Decreto nº 10.935/2022, proteção das cavidades naturais subterrâneas', publisher: PLANALTO, url: `${PL}_ato2019-2022/2022/decreto/D10935.htm`, pattern: decreto(10935, 2022) },
  { label: 'Lei nº 6.766/1979, parcelamento do solo urbano', publisher: PLANALTO, url: `${PL}leis/l6766.htm`, pattern: lei(6766, 1979) },
  { label: 'Lei nº 12.651/2012, Código Florestal', publisher: PLANALTO, url: `${PL}_ato2011-2014/2012/lei/l12651.htm`, pattern: lei(12651, 2012) },
  { label: 'Lei nº 9.433/1997, Política Nacional de Recursos Hídricos', publisher: PLANALTO, url: `${PL}leis/l9433.htm`, pattern: lei(9433, 1997) },
  { label: 'Lei nº 9.985/2000, Sistema Nacional de Unidades de Conservação (SNUC)', publisher: PLANALTO, url: `${PL}leis/l9985.htm`, pattern: lei(9985, 2000) },
  { label: 'Lei nº 10.165/2000, Taxa de Controle e Fiscalização Ambiental (TCFA)', publisher: PLANALTO, url: `${PL}leis/l10165.htm`, pattern: lei(10165, 2000) },
  { label: 'Lei nº 14.285/2021, áreas de preservação permanente em área urbana consolidada', publisher: PLANALTO, url: `${PL}_ato2019-2022/2021/lei/l14285.htm`, pattern: lei(14285, 2021) },
  { label: 'Lei nº 13.887/2019, prazo de inscrição no CAR', publisher: PLANALTO, url: `${PL}_ato2019-2022/2019/lei/l13887.htm`, pattern: lei(13887, 2019) },
  { label: 'Lei nº 14.595/2023, prazos do Programa de Regularização Ambiental', publisher: PLANALTO, url: `${PL}_ato2023-2026/2023/lei/l14595.htm`, pattern: lei(14595, 2023) },
  { label: 'Lei nº 15.042/2024, Sistema Brasileiro de Comércio de Emissões (SBCE)', publisher: PLANALTO, url: `${PL}_ato2023-2026/2024/lei/l15042.htm`, pattern: lei(15042, 2024) },
  { label: 'Lei nº 12.187/2009, Política Nacional sobre Mudança do Clima', publisher: PLANALTO, url: `${PL}_ato2007-2010/2009/lei/l12187.htm`, pattern: lei(12187, 2009) },
  { label: 'Lei nº 14.944/2024, Política Nacional de Manejo Integrado do Fogo', publisher: PLANALTO, url: `${PL}_ato2023-2026/2024/lei/l14944.htm`, pattern: lei(14944, 2024) },
  { label: 'Lei nº 15.190/2025, Lei Geral do Licenciamento Ambiental', publisher: PLANALTO, url: `${PL}_ato2023-2026/2025/lei/l15190.htm`, pattern: lei(15190, 2025) },
  { label: 'Lei nº 15.300/2025, licenciamento ambiental especial', publisher: PLANALTO, url: `${PL}_ato2023-2026/2025/lei/l15300.htm`, pattern: lei(15300, 2025) },
  { label: 'Lei nº 12.608/2012, Política Nacional de Proteção e Defesa Civil', publisher: PLANALTO, url: `${PL}_ato2011-2014/2012/lei/l12608.htm`, pattern: lei(12608, 2012) },
  { label: 'Lei nº 14.904/2024, planos de adaptação à mudança do clima', publisher: PLANALTO, url: `${PL}_ato2023-2026/2024/lei/l14904.htm`, pattern: lei(14904, 2024) },
  { label: 'Lei nº 5.868/1972, Sistema Nacional de Cadastro Rural', publisher: PLANALTO, url: `${PL}leis/l5868.htm`, pattern: lei(5868, 1972) },
  { label: 'Lei nº 13.465/2017, regularização fundiária rural e urbana', publisher: PLANALTO, url: `${PL}_ato2015-2018/2017/lei/l13465.htm`, pattern: lei(13465, 2017) },
  { label: 'Decreto nº 6.660/2008, regulamento da Lei da Mata Atlântica', publisher: PLANALTO, url: `${PL}_ato2007-2010/2008/decreto/d6660.htm`, pattern: decreto(6660, 2008) },
  { label: 'Lei nº 7.347/1985, Lei da Ação Civil Pública', publisher: PLANALTO, url: `${PL}leis/l7347orig.htm`, pattern: lei(7347, 1985) },
  { label: 'Lei nº 9.984/2000, criação da Agência Nacional de Águas e Saneamento Básico (ANA)', publisher: PLANALTO, url: `${PL}leis/l9984.htm`, pattern: lei(9984, 2000) },
  { label: 'Lei nº 14.066/2020, alteração da Política Nacional de Segurança de Barragens e da Lei nº 9.433/1997', publisher: PLANALTO, url: `${PL}_ato2019-2022/2020/lei/l14066.htm`, pattern: lei(14066, 2020) },
  { label: 'Súmula 623 do STJ, obrigações ambientais propter rem', publisher: 'Superior Tribunal de Justiça', url: 'https://scon.stj.jus.br/SCON/sumstj/doc.jsp?livre=%22623%22.num.&b=SUMU&p=false&l=10&i=1&ordenacao=-@NUM,-@DOCN&h=true', pattern: /\bSúmula\s(?:n[º°o]\.?\s?)?623\b/ },
  { label: 'Instrução Normativa INEMA nº 003/2022, APPO, monitoramento e outorga de água subterrânea no aquífero Urucuia', publisher: 'Instituto do Meio Ambiente e Recursos Hídricos (INEMA)', url: 'https://www.ba.gov.br/inema/sites/site-inema/files/migracao_2024/arquivos/wp-content/files/INEMA_-_Instrucao_Normativa_003_-_Procedimentos_Administrativos_e_Critrios_de_Autorizao_para_Perfurao_de_Poos_-_APPO__no_aqufero_Urucuia.pdf', pattern: /\bInstrução Normativa INEMA\s(?:n[º°o]\.?\s?)?0*3\/2022\b/ },
  { label: 'Decreto-Lei nº 227/1967, Código de Mineração', publisher: PLANALTO, url: `${PL}decreto-lei/del0227.htm`, pattern: /\b(?:Decreto-Lei|Lei)\s(?:n[º°o]\.?\s?)?0*227\/1967\b/ },

  // Resoluções do CONAMA (sistema oficial de atos normativos)
  { label: 'Resolução CONAMA nº 1/1986, estudo de impacto ambiental (EIA/RIMA)', publisher: CONAMA, url: CN(745), pattern: conama(1, 1986) },
  { label: 'Resolução CONAMA nº 9/1987, audiência pública', publisher: CONAMA, url: CN(60), pattern: conama(9, 1987) },
  { label: 'Resolução CONAMA nº 1/1990, ruído', publisher: CONAMA, url: CN(98), pattern: conama(1, 1990) },
  { label: 'Resolução CONAMA nº 3/1990, padrões de qualidade do ar (revogada)', publisher: CONAMA, url: CN(100), pattern: conama(3, 1990) },
  { label: 'Resolução CONAMA nº 5/1994, estágios da vegetação de Mata Atlântica na Bahia', publisher: CONAMA, url: CN(146), pattern: conama(5, 1994) },
  { label: 'Resolução CONAMA nº 237/1997, licenciamento ambiental', publisher: CONAMA, url: CN(237), pattern: conama(237, 1997) },
  { label: 'Resolução CONAMA nº 273/2000, postos de combustíveis', publisher: CONAMA, url: CN(271), pattern: conama(273, 2000) },
  { label: 'Resolução CONAMA nº 307/2002, resíduos da construção civil', publisher: CONAMA, url: CN(305), pattern: conama(307, 2002) },
  { label: 'Resolução CONAMA nº 319/2002, alteração da Resolução nº 273/2000', publisher: CONAMA, url: CN(337), pattern: conama(319, 2002) },
  { label: 'Resolução CONAMA nº 357/2005, classificação dos corpos de água', publisher: CONAMA, url: CN(450), pattern: conama(357, 2005) },
  { label: 'Resolução CONAMA nº 362/2005, óleo lubrificante usado ou contaminado', publisher: CONAMA, url: CN(457), pattern: conama(362, 2005) },
  { label: 'Resolução CONAMA nº 382/2006, emissões de fontes fixas novas', publisher: CONAMA, url: CN(510), pattern: conama(382, 2006) },
  { label: 'Resolução CONAMA nº 388/2007, convalidação das resoluções da Mata Atlântica', publisher: CONAMA, url: CN(519), pattern: conama(388, 2007) },
  { label: 'Resolução CONAMA nº 398/2008, plano de emergência individual para incidentes com óleo', publisher: CONAMA, url: CN(556), pattern: conama(398, 2008) },
  { label: 'Resolução CONAMA nº 401/2008, pilhas e baterias', publisher: CONAMA, url: CN(570), pattern: conama(401, 2008) },
  { label: 'Resolução CONAMA nº 416/2009, pneus inservíveis', publisher: CONAMA, url: CN(597), pattern: conama(416, 2009) },
  { label: 'Resolução CONAMA nº 418/2009, inspeção de emissões de veículos', publisher: CONAMA, url: CN(599), pattern: conama(418, 2009) },
  { label: 'Resolução CONAMA nº 420/2009, qualidade do solo e áreas contaminadas', publisher: CONAMA, url: CN(601), pattern: conama(420, 2009) },
  { label: 'Resolução CONAMA nº 428/2010, licenciamento que afeta unidade de conservação', publisher: CONAMA, url: CN(622), pattern: conama(428, 2010) },
  { label: 'Resolução CONAMA nº 430/2011, lançamento de efluentes', publisher: CONAMA, url: CN(627), pattern: conama(430, 2011), notes: { 'post-52': ' (revogada pela Resolução CONAMA nº 520/2026)' } },
  { label: 'Resolução CONAMA nº 436/2011, emissões de fontes fixas existentes', publisher: CONAMA, url: CN(640), pattern: conama(436, 2011) },
  { label: 'Resolução CONAMA nº 454/2012, material a ser dragado', publisher: CONAMA, url: CN(667), pattern: conama(454, 2012) },
  { label: 'Resolução CONAMA nº 462/2014, licenciamento de energia eólica', publisher: CONAMA, url: CN(677), pattern: conama(462, 2014) },
  { label: 'Resolução CONAMA nº 491/2018, padrões de qualidade do ar (em grande parte revogada)', publisher: CONAMA, url: CN(766), pattern: conama(491, 2018) },
  { label: 'Resolução CONAMA nº 499/2020, coprocessamento de resíduos em fornos de cimento', publisher: CONAMA, url: CN(798), pattern: conama(499, 2020) },
  { label: 'Resolução CONAMA nº 506/2024, padrões nacionais de qualidade do ar', publisher: CONAMA, url: CN(827), pattern: conama(506, 2024) },

  // Outros atos federais
  { label: 'Portaria GM/MMA nº 1.783/2026, lista nacional da flora ameaçada de extinção', publisher: 'Diário Oficial da União', url: 'https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=28/10/2026&jornal=515&pagina=55', pattern: /\bPortaria\s(?:GM\/)?MMA\s(?:n[º°o]\.?\s?)?1\.?783\/2026\b/ },
  { label: 'Portaria MMA nº 280/2020, Manifesto de Transporte de Resíduos (MTR) nacional', publisher: 'Diário Oficial da União', url: 'https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=30/06/2020&jornal=515&pagina=95', pattern: /\bPortaria\s(?:GM\/)?MMA\s(?:n[º°o]\.?\s?)?280\/2020\b/ },
  { label: 'Portaria GM/MS nº 888/2021, potabilidade da água para consumo humano', publisher: 'Ministério da Saúde', url: 'https://bvsms.saude.gov.br/bvs/saudelegis/gm/2021/prt0888_07_05_2021.html', pattern: /\bPortaria\sGM\/MS\s(?:n[º°o]\.?\s?)?888\/2021\b/ },
  { label: 'Instrução Normativa IBAMA nº 13/2021, Cadastro Técnico Federal', publisher: 'IBAMA', url: 'https://www.gov.br/ibama/pt-br/servicos/cadastros/ctf/ctf-app/ctf-app/20210916IN_13_23082021.pdf', pattern: /\bInstrução Normativa IBAMA\s(?:n[º°o]\.?\s?)?13\/2021\b/ },
  { label: 'Instrução Normativa IBAMA nº 22/2021, Relatório Anual de Atividades (RAPP)', publisher: 'IBAMA', url: 'https://www.gov.br/ibama/pt-br/servicos/arquivos/relatorios/atividades_poluidoras/2024/20240103_IN_22_2021_RAPP_consolidada.pdf', pattern: /\bInstrução Normativa IBAMA\s(?:n[º°o]\.?\s?)?22\/2021\b/ },
  { label: 'Resolução CVM nº 193/2023, relatório de informações financeiras de sustentabilidade', publisher: 'Comissão de Valores Mobiliários', url: 'https://conteudo.cvm.gov.br/legislacao/resolucoes/resol193.html', pattern: /\bResolução CVM\s(?:n[º°o]\.?\s?)?193\b/ },
  { label: 'Resolução CVM nº 244/2026, fim da obrigatoriedade do relatório de sustentabilidade', publisher: 'Comissão de Valores Mobiliários', url: 'https://conteudo.cvm.gov.br/legislacao/resolucoes/resol244.html', pattern: /\bResolução CVM\s(?:n[º°o]\.?\s?)?244\b/ },
  { label: 'Portaria SEMC/MF nº 3.199/2026, etapas de implementação do SBCE', publisher: 'Diário Oficial da União', url: 'https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=29/10/2026&jornal=600&pagina=1', pattern: /\bPortaria\s(?:SEMC\/MF\s)?(?:n[º°o]\.?\s?)?3\.?199\/2026\b/ },
  { label: 'ADI 7.919, Lei Geral do Licenciamento Ambiental', publisher: 'Supremo Tribunal Federal', url: 'https://portal.stf.jus.br/processos/detalhe.asp?incidente=7474918', pattern: /\bADI\s(?:n[º°o]\.?\s?)?7\.?919\b/ },
  { label: 'ADI 8.007, Lei Geral do Licenciamento Ambiental', publisher: 'Supremo Tribunal Federal', url: 'https://portal.stf.jus.br/processos/detalhe.asp?incidente=7666066', pattern: /\bADI\s(?:n[º°o]\.?\s?)?8\.?007\b/ },

  // Bahia (Legisla Bahia e sistema de publicações da SEMA) e Salvador (SEDUR)
  { label: 'Lei Estadual nº 10.431/2006, Política de Meio Ambiente da Bahia', publisher: 'Legisla Bahia', url: 'https://www.legislabahia.ba.gov.br/documentos/lei-no-10431-de-20-de-dezembro-de-2006', pattern: lei(10431, 2006) },
  { label: 'Decreto Estadual nº 14.024/2012, regulamento da Lei nº 10.431/2006 e da Lei nº 11.612/2009', publisher: 'Legisla Bahia', url: 'https://www.legislabahia.ba.gov.br/documentos/decreto-no-14024-de-06-de-junho-de-2012', pattern: decreto(14024, 2012) },
  { label: 'Lei Estadual nº 11.612/2009, Política Estadual de Recursos Hídricos', publisher: 'Legisla Bahia', url: 'https://www.legislabahia.ba.gov.br/documentos/lei-no-11612-de-08-de-outubro-de-2009', pattern: lei(11612, 2009) },
  { label: 'Lei Estadual nº 12.050/2011, Política sobre Mudança do Clima da Bahia', publisher: 'Legisla Bahia', url: 'https://www.legislabahia.ba.gov.br/documentos/lei-no-12050-de-07-de-janeiro-de-2011', pattern: lei(12050, 2011) },
  { label: 'Decreto Estadual nº 15.682/2014, alteração do regulamento ambiental', publisher: 'Legisla Bahia', url: 'https://www.legislabahia.ba.gov.br/documentos/decreto-no-15682-de-19-de-novembro-de-2014', pattern: decreto(15682, 2014) },
  { label: 'Resolução CEPRAM nº 4.579/2018, atividades de impacto local licenciadas pelos municípios', publisher: 'Secretaria do Meio Ambiente da Bahia', url: 'https://gestor.meioambiente.ba.gov.br/ArquivosSistemas/SistemaPublicacao/Arquivos/4642/RESOLUCAO_4.579_de_06_de_marco_de_2018_alte.pdf', pattern: cepram(4579, 2018) },
  { label: 'Portaria INEMA nº 35.647/2026, parada do SEIA e suspensão de prazos', publisher: 'Diário Oficial do Estado da Bahia', url: 'https://www.ba.gov.br/inema/sites/site-inema/files/2026-11/doe_2026-11-10_pag_27.pdf', pattern: /\bPortaria\sINEMA\s(?:n[º°o]\.?\s?)?35\.?647\/2026\b/ },
  { label: 'Lei Municipal nº 8.915/2015, Política Municipal de Meio Ambiente de Salvador', publisher: 'Prefeitura de Salvador, SEDUR', url: 'https://sedur.salvador.ba.gov.br/images/arquivos_processos/2015/09/Lei_8915_2015.pdf', pattern: lei(8915, 2015) },
  { label: 'Lei Municipal nº 9.069/2016, Plano Diretor de Desenvolvimento Urbano de Salvador (PDDU)', publisher: 'Prefeitura de Salvador, SEDUR', url: 'https://sedur.salvador.ba.gov.br/images/arquivos_processos/2016/07/LEI-n.-9.069-PDDU-2016.pdf', pattern: lei(9069, 2016) },
  { label: 'Lei Municipal nº 9.148/2016, ordenamento do uso e da ocupação do solo de Salvador (LOUOS)', publisher: 'Prefeitura de Salvador, SEDUR', url: 'https://sedur.salvador.ba.gov.br/images/arquivos_processos/2016/09/novalouossancionada.pdf', pattern: lei(9148, 2016) },

  // Lote 12 (7/12/2026)
  { label: 'Lei nº 13.874/2019, Lei da Liberdade Econômica', publisher: PLANALTO, url: `${PL}_ato2019-2022/2019/lei/l13874.htm`, pattern: lei(13874, 2019) },
  { label: 'Decreto nº 10.178/2019, classificação de risco de atividade econômica e aprovação tácita', publisher: PLANALTO, url: `${PL}_ato2019-2022/2019/decreto/d10178.htm`, pattern: decreto(10178, 2019) },
  { label: 'ADI 6.528, Lei da Liberdade Econômica (baixo risco e aprovação tácita)', publisher: 'Supremo Tribunal Federal', url: 'https://portal.stf.jus.br/processos/detalhe.asp?incidente=5972781', pattern: /\bADI\s(?:n[º°o]\.?\s?)?6\.?528\b/ },
  { label: 'Decreto Municipal nº 32.636/2020, classificação de risco das atividades econômicas em Salvador', publisher: 'Ministério Público do Estado da Bahia (cópia do texto publicado)', url: 'https://www.mpba.mp.br/sites/default/files/biblioteca/saude/coronavirus-material-tecnico/legislacao/decreto_no_32.636_de_30_de_julho_de_2020_-_estabelece_a_classificacao_de_risco_das_atividades_economicas_no_municipio_de_salvador_e_da_outras_providencias.pdf', pattern: decreto(32636, 2020) },
  { label: 'Portaria SEMAC nº 006/2026, licenciamento ambiental municipal de Porto Seguro e LAC', publisher: 'Diário Oficial do Município de Porto Seguro', url: 'https://doem.org.br/ba/portoseguro/arquivos/download/662631b0816ab292d7f95daa3ea378a2/PORTARIA_SEMAC_006_2026.pdf', pattern: /\bPortaria\sSEMAC\s(?:n[º°o]\.?\s?)?0*6\/2026\b/ },
  { label: 'Lei Estadual nº 12.932/2014, Política Estadual de Resíduos Sólidos da Bahia', publisher: 'Legisla Bahia', url: 'https://www.legislabahia.ba.gov.br/documentos/lei-no-12932-de-07-de-janeiro-de-2014', pattern: lei(12932, 2014) },
  { label: 'Lei nº 14.026/2020, novo marco legal do saneamento básico', publisher: PLANALTO, url: `${PL}_ato2019-2022/2020/lei/l14026.htm`, pattern: lei(14026, 2020) },

  // Lote 14 (21/12/2026)
  { label: 'Lei nº 15.587/2026, crime de tráfico de animais silvestres', publisher: PLANALTO, url: `${PL}_ato2023-2026/2026/lei/l15587.htm`, pattern: lei(15587, 2026) },
  { label: 'Lei nº 15.269/2025, marco do setor elétrico e diretrizes do armazenamento de energia', publisher: PLANALTO, url: `${PL}_ato2023-2026/2025/lei/l15269.htm`, pattern: lei(15269, 2025) },
  { label: 'Resolução CONAMA nº 520/2026, lançamento de efluentes (DOU, Seção 1, Edição Extra 237-D, 17/12/2026, p. 70 a 72)', publisher: 'Diário Oficial da União, Imprensa Nacional', url: 'https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=17/12/2026&jornal=603&pagina=70', pattern: conama(520, 2026) },
  { label: 'Decreto Estadual nº 24.306/2026, armazenamento de energia no Anexo IV do regulamento ambiental', publisher: 'Legisla Bahia', url: 'https://www.legislabahia.ba.gov.br/documentos/decreto-no-24306-de-02-de-fevereiro-de-2026', pattern: decreto(24306, 2026) },

  // Lote 13 (14/12/2026)
  { label: 'Resolução ANTT nº 5.998/2022, transporte rodoviário de produtos perigosos (perguntas frequentes da agência)', publisher: 'Agência Nacional de Transportes Terrestres (ANTT)', url: 'https://www.gov.br/antt/pt-br/assuntos/cargas/produtos-perigosos/perguntas-frequentes-pp', pattern: /\bResolução ANTT\s(?:n[º°o]\.?\s?)?5\.?998\/2022\b/ },

  // Conselho Monetário Nacional
  { label: 'Resolução CMN nº 4.943/2021, gerenciamento de riscos sociais, ambientais e climáticos', publisher: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4943', pattern: /\bCMN\s(?:n[º°o]\.?\s?)?4\.?943\b/ },
  { label: 'Resolução CMN nº 4.945/2021, política de responsabilidade social, ambiental e climática', publisher: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4945', pattern: /\bCMN\s(?:n[º°o]\.?\s?)?4\.?943 e 4\.?945\b|\bCMN\s(?:n[º°o]\.?\s?)?4\.?945\b/ },
]

// Fontes de fato (ato publicado, decisão, comunicado oficial) próprias de cada artigo de notícia.
export const EXTRA_SOURCES = {
  'post-6': [{ label: 'Declaração de Movimentação de Resíduos (DMR): emissão e prazos por trimestre', publisher: 'gov.br, Ministério do Meio Ambiente', url: 'https://www.gov.br/pt-br/servicos/obter-a-declaracao-de-movimentacao-de-residuos-dmr' }],
  'post-18': [{ label: 'Declaração de Movimentação de Resíduos (DMR): emissão e prazos por trimestre', publisher: 'gov.br, Ministério do Meio Ambiente', url: 'https://www.gov.br/pt-br/servicos/obter-a-declaracao-de-movimentacao-de-residuos-dmr' }],
  'post-37': [{ label: 'SESI e CN-SESI apresentam protocolo de emergências climáticas para empresas', publisher: 'Agência de Notícias da Indústria (CNI)', url: 'https://noticias.portaldaindustria.com.br/noticias/sustentabilidade/sesi-e-cn-sesi-apresentam-protocolo-de-emergencias-climaticas-para-empresas/' }],
  'post-41': [{ label: 'Empresas devem parar exploração de minerais raros no sudoeste da Bahia (20/11/2026)', publisher: 'Ministério Público do Estado da Bahia', url: 'https://www.mpba.mp.br/noticia/84759' }],
  'post-43': [
    { label: 'Acordos preveem auxílio emergencial a famílias e recuperação da Praia de São Tomé de Paripe em Salvador (BA) (25/11/2026)', publisher: 'Ministério Público Federal na Bahia', url: 'https://www.mpf.mp.br/o-mpf/unidades/pr-ba/noticias/acordos-preveem-auxilio-emergencial-a-familias-e-recuperacao-da-praia-de-sao-tome-de-paripe-em-salvador-ba' },
    { label: 'Termo de Título Executivo Extrajudicial Preliminar Ambiental, São Tomé de Paripe (íntegra)', publisher: 'Ministério Público Federal na Bahia', url: 'https://www.mpf.mp.br/o-mpf/unidades/pr-ba/noticias/acordo-ambiental_mps_dps_gerdau_inema_25-11-2026.pdf/@@download/file' },
    { label: 'Acordos preveem auxílio emergencial a famílias e recuperação da Praia de São Tomé de Paripe em Salvador (25/11/2026)', publisher: 'Ministério Público do Estado da Bahia', url: 'https://www.mpba.mp.br/noticia/84798' },
  ],
  'post-44': [{ label: 'De cada 10 hectares de vegetação nativa substituídos por usinas solares e eólicas no Brasil, oito estão na Caatinga (18/11/2026)', publisher: 'MapBiomas', url: 'https://brasil.mapbiomas.org/de-cada-10-hectares-de-vegetacao-nativa-substituidos-por-usinas-solares-e-eolicas-no-brasil-oito-estao-na-caatinga/' }],
  'post-45': [
    { label: 'Novidade da 54ª etapa, FPI do São Francisco cadastra usuários de recursos hídricos em Riachão das Neves (25/11/2026)', publisher: 'Programa de Fiscalização Preventiva Integrada do São Francisco', url: 'https://fpisaofrancisco.inf.br/index.php/2026/11/25/novidade-da-54a-etapa-fpi-do-sao-francisco-cadastra-usuarios-de-recursos-hidricos-em-riachao-das-neves/' },
    { label: 'Agricultura irrigada por pivôs centrais no Brasil em 2024 (Boletim de Pesquisa e Desenvolvimento nº 261)', publisher: 'Embrapa Milho e Sorgo', url: 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1167756/1/Agricultura-irrigada-por-pivos-centrais-no-Brasil-em-2024.pdf' },
    { label: 'Novo SEIA: notícias e orientações', publisher: 'INEMA', url: 'https://www.ba.gov.br/inema/novo-seia-noticias-e-orientacoes' },
  ],
  'post-46': [
    { label: 'STF valida regras da Lei de Liberdade Econômica para atividades de baixo risco (02/12/2026)', publisher: 'Supremo Tribunal Federal', url: 'https://noticias.stf.jus.br/postsnoticias/stf-valida-regras-da-lei-de-liberdade-economica-para-atividades-de-baixo-risco/' },
    { label: 'ADI 6.528, decisão de julgamento de 02/12/2026', publisher: 'Supremo Tribunal Federal', url: 'https://portal.stf.jus.br/processos/downloadTexto.asp?id=7034197&ext=RTF' },
  ],
  'post-47': [
    { label: 'Diário Oficial do Município de Porto Seguro, Edição 11.283 (27/10/2026)', publisher: 'Prefeitura Municipal de Porto Seguro', url: 'https://doem.org.br/ba/portoseguro/diarios/previsualizar/zVXGPAj8' },
    { label: 'Licença Ambiental por Adesão e Compromisso (LAC): requisitos e documentos', publisher: 'Prefeitura de Porto Seguro, Cidade Online (SEMAC)', url: 'https://cidadeonline.portoseguro.ba.gov.br/servico.jsf?servico=1791' },
    { label: 'Consulta GAC: nível de licenciamento dos municípios da Bahia', publisher: 'Secretaria do Meio Ambiente da Bahia', url: 'https://gestor.meioambiente.ba.gov.br/Consultas/ConsultaGAC/?PaginaMostrada=0&muni=PORTO%20SEGURO&situacao=&nivel=&juridico=' },
  ],
  'post-48': [
    { label: 'Coleta seletiva avança e atinge 48,1% dos municípios, mas lixões persistem pelo país (25/11/2026)', publisher: 'Agência de Notícias do IBGE', url: 'https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/48719-coleta-seletiva-avanca-e-atinge-48-1-dos-municipios-mas-lixoes-persistem-pelo-pais' },
    { label: 'Pesquisa Nacional de Saneamento Básico 2024: tabelas de resultados de limpeza urbana e manejo de resíduos sólidos (25/11/2026)', publisher: 'IBGE', url: 'https://ftp.ibge.gov.br/Indicadores_Sociais/Saneamento_Basico/2024/Tabelas_de_Resultados/xlsx/MRS.xlsx' },
  ],
  'post-49': [
    { label: '152ª Reunião Ordinária do CONAMA, pauta e documentos (2 e 3/12/2026)', publisher: 'Conselho Nacional do Meio Ambiente', url: 'https://conama.mma.gov.br/index.php?option=com_sisconama&view=reuniao&id=2715' },
    { label: '152ª Reunião Ordinária do CONAMA, resultado das deliberações', publisher: 'Conselho Nacional do Meio Ambiente', url: 'https://conama.mma.gov.br/index.php?option=com_sisconama&task=documento.download&id=27743' },
    { label: 'Minuta de resolução sobre grandes geradores de resíduos, processo 02000.010129/2025-18', publisher: 'Conselho Nacional do Meio Ambiente', url: 'https://conama.mma.gov.br/index.php?option=com_sisconama&task=documento.download&id=27714' },
    { label: 'Minuta de resolução sobre fiscalização de resíduos pelo Sisnama, processo 02000.001476/2026-31', publisher: 'Conselho Nacional do Meio Ambiente', url: 'https://conama.mma.gov.br/index.php?option=com_sisconama&task=documento.download&id=27709' },
    { label: 'Minuta de resolução do RETP, processo 02000.001373/2026-71', publisher: 'Conselho Nacional do Meio Ambiente', url: 'https://conama.mma.gov.br/index.php?option=com_sisconama&task=documento.download&id=27715' },
  ],
  'post-50': [
    { label: 'Operação conjunta fiscaliza transporte de produtos perigosos em Vitória da Conquista (11/12/2026)', publisher: 'Governo do Estado da Bahia, Ascom/Sema', url: 'https://www.ba.gov.br/noticias/386445/operacao-conjunta-fiscaliza-transporte-de-produtos-perigosos-em-vitoria-da-conquista' },
    { label: 'Autorização ambiental para transporte marítimo e interestadual de produtos perigosos: requisitos e validade', publisher: 'gov.br, IBAMA', url: 'https://www.gov.br/pt-br/servicos/obter-autorizacao-ambiental-para-transporte-maritimo-e-interestadual-de-produtos-perigosos' },
  ],
  'post-53': [
    { label: 'Operação Fauna III recolhe 95 animais silvestres e apreende armas e madeira (21/12/2026)', publisher: 'INEMA', url: 'https://www.ba.gov.br/inema/noticias/2026-12/94136/operacao-fauna-iii-recolhe-95-animais-silvestres-e-apreende-armas-e-madeira' },
    { label: 'SISPASS será integrado ao novo SEIA e terá parada programada a partir desta terça-feira (22) (21/12/2026)', publisher: 'INEMA', url: 'https://www.ba.gov.br/inema/noticias/2026-12/94130/sispass-sera-integrado-ao-novo-seia-e-tera-parada-programada-partir-desta' },
  ],
  'post-54': [
    { label: 'Nota Técnica EPE-DEA-SMA-005/2026, sistemas de armazenamento de energia em baterias: questões socioambientais e tendências no licenciamento ambiental', publisher: 'Empresa de Pesquisa Energética (EPE)', url: 'https://www.epe.gov.br/pt/publicacoes-dados-abertos/publicacoes/sistemas-de-armazenamento-de-energia-em-baterias-questoes-socioambientais-e-tendencias-no-licenciamento-ambiental' },
  ],
}

function bodyText(body) {
  return body.map((block) => block._type === 'callout'
    ? `${block.title || ''} ${block.text || ''}`
    : (block.children || []).map((child) => child.text || '').join('')).join('\n')
}

export function sourcesFor(post) {
  const text = bodyText(post.body)
  const legal = LEGAL_SOURCES
    .map((source) => ({ source, at: text.search(source.pattern) }))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at)
    // notes: complemento do rótulo só no artigo indicado, sem mudar as fontes dos artigos já publicados.
    .map(({ source }) => source.notes?.[post._id] ? { ...source, label: source.label + source.notes[post._id] } : source)
  return [...(EXTRA_SOURCES[post._id] || []), ...legal]
}

const sourceItem = (source, index) => ({
  _type: 'block',
  style: 'bullet',
  markDefs: [{ _key: `fonte_${index}`, _type: 'link', href: source.url }],
  children: [
    { _type: 'span', text: source.label, marks: [`fonte_${index}`] },
    { _type: 'span', text: ` (${source.publisher}).` },
  ],
})

export function withSources(post) {
  const sources = sourcesFor(post)
  if (!sources.length) return post
  return {
    ...post,
    body: [
      ...post.body,
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: 'Fontes consultadas' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'Textos oficiais das normas e dos documentos citados neste artigo.' }] },
      ...sources.map(sourceItem),
    ],
  }
}
