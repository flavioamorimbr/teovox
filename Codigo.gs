/**
 * TEOVOX — Recebe os formulários do site
 *
 * Tipos de envio:
 *  - 'contrato'   : aceite da contratação (1ª tela do /briefing-website). Documento na pasta CONTRATOS
 *                   e linha na aba "Contratos" desta planilha.
 *  - 'briefing'   : briefing do Website por Assinatura (/briefing-website). Linha na aba "Respostas"
 *                   desta planilha, documento na pasta WEBSITE POR ASSINATURA e e-mail de aviso.
 *  - 'sob_medida' : briefing do site institucional da associação (/briefing-site-profissional). Linha na
 *                   planilha da pasta WEBSITE PROFISSIONAL, documento nessa pasta e e-mail de aviso.
 *
 * Para atualizar o código sem mudar o endereço: Implantar > Gerenciar implantações > lápis >
 * Versão: Nova versão > Implantar.
 */

var EMAIL_AVISO = 'contato@flavioamorim.com.br';

/* Website por Assinatura (esta planilha) */
var TITULO_EMAIL = 'BRIEFING CLIENTE - WEBSITE POR ASSINATURA';
var ABA = 'Respostas';
var ABA_CONTRATOS = 'Contratos';
var PASTA_CONTRATOS_ID = '1d0ji12-ZYF81l-8deR6hjdDi0TFbZILn'; /* TEOVOX > WEBSITE POR ASSINATURA > CONTRATOS */

/* Website Profissional sob medida */
var SM_TITULO_EMAIL = 'BRIEFING CLIENTE - WEBSITE PROFISSIONAL';
var SM_PLANILHA_ID = '1QhvL0fKBEAUz166ttQqiqIDJ5xn_ormMv6LKsDOloxQ'; /* BRIEFING CLIENTE - WEBSITE PROFISSIONAL (respostas) */
var SM_PASTA_ID = '1zm0jdCKCNF0krrCFUdR8W2u6ACSAzZ0L';               /* TEOVOX > WEBSITE PROFISSIONAL */

/* Colunas: [campo enviado pelo site, título da coluna] */
var COLUNAS = [
  ['data_envio', 'Data do envio'],
  ['plano', 'Plano'],
  ['cliente_nome', 'Cliente'],
  ['cliente_email', 'E-mail do cliente'],
  ['cliente_telefone', 'Telefone do cliente'],
  ['aceite_contratacao', 'Aceitou a contratação'],
  ['empresa_nome', 'Empresa'],
  ['empresa_segmento', 'Área de atuação'],
  ['empresa_cidade', 'Cidade / estado'],
  ['empresa_regiao', 'Regiões atendidas'],
  ['empresa_apresentacao', 'Apresentação da empresa'],
  ['empresa_diferenciais', 'Diferenciais'],
  ['servicos_lista', 'Produtos ou serviços'],
  ['publico', 'Clientes'],
  ['paginas', 'Páginas'],
  ['paginas_outra', 'Outra página'],
  ['contato_whatsapp', 'WhatsApp oficial'],
  ['contato_telefone', 'Telefone'],
  ['contato_email', 'E-mail de contato'],
  ['contato_endereco', 'Endereço'],
  ['contato_horario', 'Horário de atendimento'],
  ['redes_instagram', 'Instagram'],
  ['redes_facebook', 'Facebook'],
  ['redes_youtube', 'YouTube'],
  ['redes_outras', 'Outras redes'],
  ['logo_link', 'Logo (link)'],
  ['logo_whatsapp', 'Logo pelo WhatsApp'],
  ['logo_nao_tenho', 'Não tem logo'],
  ['identidade_estilo', 'Estilo do site'],
  ['identidade_referencias', 'Sites de referência'],
  ['imagens_link', 'Imagens (link)'],
  ['imagens_whatsapp', 'Imagens pelo WhatsApp'],
  ['imagens_nao_tenho', 'Sem imagens'],
  ['textos', 'Textos do site'],
  ['dominio', 'Tem domínio?'],
  ['dominio_atual', 'Domínio atual'],
  ['dominio_sugestao', 'Domínio desejado'],
  ['email_profissional', 'Tem e-mail profissional?'],
  ['email_profissional_atual', 'E-mail profissional atual'],
  ['email_1', 'E-mail do plano 1'],
  ['email_2', 'E-mail do plano 2'],
  ['email_3', 'E-mail do plano 3'],
  ['seo_buscas', 'Buscas no Google'],
  ['google_email_relatorio', 'E-mail do relatório (Google)'],
  ['objetivo_acao', 'Ação principal do visitante'],
  ['observacoes', 'Observações'],
  ['autorizacao', 'Autorizou o uso'],
  ['documento', 'Documento do briefing']
];

var SM_COLUNAS = [
  ['data_envio', 'Data do envio'],
  ['cliente_nome', 'Responsável'],
  ['cliente_cargo', 'Cargo ou função'],
  ['cliente_email', 'E-mail do responsável'],
  ['cliente_telefone', 'Telefone do responsável'],
  ['assoc_nome', 'Associação'],
  ['assoc_sigla', 'Sigla / nome conhecido'],
  ['assoc_convencao', 'Convenção'],
  ['assoc_sede', 'Cidade da sede'],
  ['assoc_regioes', 'Regiões abrangidas'],
  ['assoc_apresentacao', 'Apresentação'],
  ['assoc_historia', 'História'],
  ['assoc_missao', 'Missão'],
  ['assoc_visao', 'Visão'],
  ['assoc_valores', 'Valores'],
  ['assoc_declaracao_fe', 'Declaração de fé'],
  ['igrejas_quantidade', 'Quantidade de igrejas'],
  ['igrejas_cidades', 'Cidades das igrejas'],
  ['igrejas_lista_link', 'Lista das igrejas (link)'],
  ['igrejas_lista_whatsapp', 'Lista pelo WhatsApp'],
  ['igrejas_lista_texto', 'Lista das igrejas (texto)'],
  ['diretoria', 'Diretoria'],
  ['ministerios', 'Ministérios'],
  ['ministerios_outros', 'Outros ministérios'],
  ['eventos', 'Eventos anuais'],
  ['projetos', 'Projetos missionários e sociais'],
  ['site_atual', 'Tem site hoje?'],
  ['site_atual_link', 'Site atual'],
  ['site_atual_melhorar', 'O que mudar no site atual'],
  ['objetivo_site', 'Objetivo do site'],
  ['paginas', 'Páginas'],
  ['paginas_outra', 'Outras páginas'],
  ['recursos', 'Recursos'],
  ['recursos_outros', 'Outros recursos / integrações'],
  ['objetivo_acao', 'Ação principal do visitante'],
  ['atualizacao', 'Quem atualiza notícias e agenda'],
  ['contato_whatsapp', 'WhatsApp oficial'],
  ['contato_telefone', 'Telefone'],
  ['contato_email', 'E-mail de contato'],
  ['contato_endereco', 'Endereço da sede'],
  ['contato_horario', 'Horário da secretaria'],
  ['redes_instagram', 'Instagram'],
  ['redes_facebook', 'Facebook'],
  ['redes_youtube', 'YouTube'],
  ['redes_outras', 'Outras redes'],
  ['logo_link', 'Logo (link)'],
  ['logo_whatsapp', 'Logo pelo WhatsApp'],
  ['logo_nao_tenho', 'Não tem logo'],
  ['identidade_estilo', 'Estilo do site'],
  ['identidade_referencias', 'Sites de referência'],
  ['imagens_link', 'Imagens (link)'],
  ['imagens_whatsapp', 'Imagens pelo WhatsApp'],
  ['imagens_nao_tenho', 'Sem imagens'],
  ['textos', 'Textos do site'],
  ['dominio', 'Tem domínio?'],
  ['dominio_atual', 'Domínio atual'],
  ['dominio_sugestao', 'Domínio desejado'],
  ['email_profissional', 'Tem e-mail profissional?'],
  ['email_profissional_atual', 'E-mail profissional atual'],
  ['hospedagem', 'Tem hospedagem?'],
  ['hospedagem_atual', 'Hospedagem atual'],
  ['investimento', 'Investimento previsto'],
  ['prazo', 'Prazo'],
  ['prazo_data', 'Data importante'],
  ['observacoes', 'Observações'],
  ['autorizacao', 'Autorizou o uso'],
  ['documento', 'Documento do briefing']
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var dados = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    /* robôs preenchem o campo escondido: responde ok e não grava nada */
    if (dados._gotcha) return resposta({ ok: true });
    if (dados.tipo === 'contrato') return contrato(dados);

    if (dados.tipo === 'sob_medida') {
      registrarBriefing(dados, {
        planilha: SpreadsheetApp.openById(SM_PLANILHA_ID),
        pasta: DriveApp.getFolderById(SM_PASTA_ID),
        aba: 'Respostas',
        colunas: SM_COLUNAS,
        titulo: SM_TITULO_EMAIL,
        rotulo: 'Site institucional (associação)'
      });
    } else {
      var planilha = SpreadsheetApp.getActiveSpreadsheet();
      registrarBriefing(dados, {
        planilha: planilha,
        pasta: DriveApp.getFileById(planilha.getId()).getParents().next(),
        aba: ABA,
        colunas: COLUNAS,
        titulo: TITULO_EMAIL,
        rotulo: dados.plano ? 'Plano ' + limpar(dados.plano) : ''
      });
    }
    return resposta({ ok: true });
  } catch (erro) {
    return resposta({ ok: false, erro: String(erro) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* Documento + linha na planilha + e-mail de aviso */
function registrarBriefing(dados, cfg) {
  var agora = new Date();
  dados.data_envio = Utilities.formatDate(agora, 'America/Cuiaba', 'dd/MM/yyyy HH:mm');
  var empresa = limpar(dados.empresa_nome) || limpar(dados.assoc_nome) || 'Cliente';

  /* 1. documento com o briefing completo */
  var titulo = 'Briefing — ' + empresa + (cfg.rotulo ? ' — ' + cfg.rotulo : '') + ' — ' + Utilities.formatDate(agora, 'America/Cuiaba', 'dd-MM-yyyy HH.mm');
  var doc = DocumentApp.create(titulo);
  var corpo = doc.getBody();
  corpo.appendParagraph(cfg.titulo).setHeading(DocumentApp.ParagraphHeading.HEADING1);
  corpo.appendParagraph(empresa + (cfg.rotulo ? ' — ' + cfg.rotulo : '') + ' — enviado em ' + dados.data_envio);
  String(dados.briefing_completo || '').split('\n').forEach(function (linha) {
    if (/^== .* ==$/.test(linha)) corpo.appendParagraph(linha.replace(/==/g, '').trim()).setHeading(DocumentApp.ParagraphHeading.HEADING2);
    else if (/^• /.test(linha)) corpo.appendParagraph(linha.slice(2)).setHeading(DocumentApp.ParagraphHeading.HEADING3);
    else if (linha.trim()) corpo.appendParagraph(linha);
  });
  doc.saveAndClose();
  DriveApp.getFileById(doc.getId()).moveTo(cfg.pasta);
  dados.documento = doc.getUrl();

  /* 2. linha na planilha */
  var aba = cfg.planilha.getSheetByName(cfg.aba) || cfg.planilha.insertSheet(cfg.aba, 0);
  if (aba.getLastRow() === 0) {
    aba.appendRow(cfg.colunas.map(function (c) { return c[1]; }));
    aba.getRange(1, 1, 1, cfg.colunas.length).setFontWeight('bold').setBackground('#0B1F3A').setFontColor('#FFFFFF');
    aba.setFrozenRows(1);
  }
  aba.appendRow(cfg.colunas.map(function (c) { return texto(dados[c[0]]); }));

  /* 3. e-mail de aviso */
  var corpoEmail =
    'Novo briefing recebido pelo site.\n\n' +
    'Empresa: ' + empresa + '\n' +
    (cfg.rotulo ? 'Tipo: ' + cfg.rotulo + '\n' : '') +
    'Cliente: ' + (limpar(dados.cliente_nome) || '—') + ' · ' + (limpar(dados.cliente_telefone) || '—') + ' · ' + (limpar(dados.cliente_email) || '—') + '\n\n' +
    'Documento do briefing: ' + dados.documento + '\n' +
    'Planilha de respostas: ' + cfg.planilha.getUrl() + '\n\n' +
    '----------------------------------------\n\n' +
    String(dados.briefing_completo || '');
  var opcoes = { to: EMAIL_AVISO, subject: cfg.titulo, body: corpoEmail, name: 'Site Teovox' };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpar(dados.cliente_email))) opcoes.replyTo = limpar(dados.cliente_email);
  MailApp.sendEmail(opcoes);
}

/* Aceite da contratação: documento na pasta CONTRATOS + linha na aba "Contratos" */
function contrato(d) {
  var agora = new Date();
  var quando = Utilities.formatDate(agora, 'America/Cuiaba', 'dd/MM/yyyy HH:mm:ss');
  var nome = limpar(d.cliente_nome) || 'Cliente';
  var plano = limpar(d.plano);
  var pasta = DriveApp.getFolderById(PASTA_CONTRATOS_ID);

  var doc = DocumentApp.create('Contratação — ' + nome + (plano ? ' — ' + plano : '') + ' — ' + Utilities.formatDate(agora, 'America/Cuiaba', 'dd-MM-yyyy HH.mm'));
  var b = doc.getBody();
  b.appendParagraph('ACEITE DE CONTRATAÇÃO — SEU SITE POR ASSINATURA').setHeading(DocumentApp.ParagraphHeading.HEADING1);
  b.appendParagraph('Dados do cliente').setHeading(DocumentApp.ParagraphHeading.HEADING2);
  b.appendParagraph('Nome: ' + nome);
  b.appendParagraph('E-mail: ' + (limpar(d.cliente_email) || '—'));
  b.appendParagraph('Telefone: ' + (limpar(d.cliente_telefone) || '—'));
  b.appendParagraph('Contratação').setHeading(DocumentApp.ParagraphHeading.HEADING2);
  b.appendParagraph('Plano: ' + (plano || '—') + (d.mensalidade ? ' — ' + limpar(d.mensalidade) : ''));
  b.appendParagraph('Taxa única de implantação: ' + (limpar(d.taxa_implantacao) || 'R$ 97,00'));
  b.appendParagraph('Aceite registrado em: ' + quando + ' (horário de Cuiabá)');
  b.appendParagraph('Página: ' + (limpar(d.pagina) || '—'));
  b.appendParagraph('Declaração aceita (caixa de seleção marcada)').setHeading(DocumentApp.ParagraphHeading.HEADING2);
  b.appendParagraph(limpar(d.aceite_texto));
  b.appendParagraph('Resumo da contratação apresentado ao cliente').setHeading(DocumentApp.ParagraphHeading.HEADING2);
  String(d.resumo_contratacao || '').split('\n').forEach(function (l) { if (l.trim()) b.appendParagraph(l.trim()); });
  doc.saveAndClose();
  DriveApp.getFileById(doc.getId()).moveTo(pasta);

  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  var aba = planilha.getSheetByName(ABA_CONTRATOS) || planilha.insertSheet(ABA_CONTRATOS);
  if (aba.getLastRow() === 0) {
    aba.appendRow(['Data do aceite', 'Cliente', 'E-mail', 'Telefone', 'Plano', 'Mensalidade', 'Taxa de implantação', 'Documento']);
    aba.getRange(1, 1, 1, 8).setFontWeight('bold').setBackground('#0B1F3A').setFontColor('#FFFFFF');
    aba.setFrozenRows(1);
  }
  aba.appendRow([quando, texto(nome), texto(d.cliente_email), texto(d.cliente_telefone), texto(plano), texto(d.mensalidade), texto(d.taxa_implantacao), doc.getUrl()]);
  return resposta({ ok: true });
}

/* Abrir o endereço do app no navegador mostra que está no ar */
function doGet() {
  return resposta({ ok: true, servico: 'Formulários Teovox' });
}

/* Rode no editor para autorizar e conferir o Website Profissional:
   cria uma linha, um documento e um e-mail de teste. Depois apague a linha e o documento. */
function testarSobMedida() {
  var r = doPost({ postData: { contents: JSON.stringify({
    tipo: 'sob_medida', assoc_nome: 'TESTE — pode apagar', cliente_nome: 'Teste', cliente_cargo: 'Teste', cliente_telefone: '(00) 00000-0000',
    cliente_email: EMAIL_AVISO, autorizacao: 'Sim',
    briefing_completo: '== SEUS DADOS ==\n• Quem está preenchendo?\nTeste\n\n== A ASSOCIAÇÃO ==\n• Qual é o nome oficial da associação?\nTESTE — pode apagar'
  }) } });
  Logger.log(r.getContent());
}

/* Teste do Website por Assinatura */
function testarEnvio() {
  var r = doPost({ postData: { contents: JSON.stringify({
    tipo: 'briefing', plano: 'Profissional', empresa_nome: 'TESTE — pode apagar', empresa_segmento: 'Teste',
    cliente_nome: 'Teste', cliente_telefone: '(00) 00000-0000', cliente_email: EMAIL_AVISO, aceite_contratacao: 'Sim', autorizacao: 'Sim',
    briefing_completo: '== PLANO ==\n• Qual plano você escolheu?\nProfissional\n\n== SUA EMPRESA ==\n• Qual é o nome da sua empresa?\nTESTE — pode apagar'
  }) } });
  Logger.log(r.getContent());
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function limpar(v) { return v == null ? '' : String(v).trim(); }
function texto(v) {
  var s = Array.isArray(v) ? v.join(', ') : limpar(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s; /* evita que um texto vire fórmula na planilha */
}
