// ==========================================================================
// IZZI | Interface de Edição Protegida, Seções Dinâmicas e Histórico
// ==========================================================================

(function () {
  'use strict';

  const api = window.IZZI_SUPABASE;
  const portal = window.IZZI_PORTAL;
  if (!api || !portal) return;

  const CHAVE_RESPONSAVEL = 'izzi_pops_editor_nome_v1';

  const originaisEtapas = new Map(portal.etapas.map(e => [e.id, clonar(e)]));
  const originaisSecoes = new Map();
  const secoesAtuais = new Map();
  const idsRemotosEtapas = new Set();
  const idsRemotosSecoes = new Set();

  const CONFIG_SECOES = {
    visao_mapa: { painel: 'visao', rotulo: 'Mapa do processo' },
    visao_sequencia: { painel: 'visao', rotulo: 'Sequência sugerida' },
    visao_situacoes: { painel: 'visao', rotulo: 'Situações especiais' },
    visao_como_utilizar: { painel: 'visao', rotulo: 'Como utilizar' },
    info_ecac: { painel: 'regras', rotulo: 'O que é o e-CAC?' },
    info_spe: { painel: 'regras', rotulo: 'O que é o SPE?' },
    info_conectividade: { painel: 'regras', rotulo: 'O que é o Conectividade Social?' },
    info_agencianet: { painel: 'regras', rotulo: 'O que é a AgênciaNet?' }
  };

  let acaoPendente = null;
  let contextoEdicao = null; // { entidade: 'etapa'|'secao', id, snapshotInicial }

  function clonar(valor) {
    return JSON.parse(JSON.stringify(valor));
  }

  function limparEspacos(texto) {
    return String(texto ?? '').replace(/\s+/g, ' ').trim();
  }

  function anunciar(mensagem) {
    const regiao = document.getElementById('anunciador_status');
    if (!regiao) return;
    regiao.textContent = '';
    requestAnimationFrame(() => {
      regiao.textContent = mensagem;
    });
  }

  function htmlParaTextoNegrito(el) {
    if (!el) return '';
    let texto = '';
    for (const no of el.childNodes) {
      if (no.nodeType === Node.TEXT_NODE) {
        texto += no.nodeValue;
      } else if (no.nodeType === Node.ELEMENT_NODE) {
        if (no.tagName === 'STRONG') texto += `**${no.textContent}**`;
        else texto += no.textContent;
      }
    }
    return limparEspacos(texto);
  }

  function formatarTextoComNegrito(texto) {
    return portal.escapar_html(texto).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  // --------------------------------------------------------------------------
  // Extração e renderização das seções de Visão Geral e Informações
  // --------------------------------------------------------------------------

  function extrairSecaoDoDOM(id) {
    const bloco = document.querySelector(`[data-secao-editavel="${id}"]`);
    if (!bloco) return null;

    if (id === 'visao_mapa') {
      const fases = Array.from(bloco.querySelectorAll('.fase')).map(btn => ({
        destino: btn.dataset.destino || '',
        fase_num: limparEspacos(btn.querySelector('.fase_num')?.textContent),
        titulo: limparEspacos(btn.querySelector('strong')?.textContent),
        subtitulo: limparEspacos(btn.querySelector('small')?.textContent)
      }));
      return { fases };
    }

    if (id === 'visao_sequencia') {
      const corpo = bloco.querySelector('.corpo_secao');
      return {
        titulo: limparEspacos(bloco.querySelector('h3')?.textContent),
        itens: Array.from(corpo.querySelectorAll('ol li')).map(li => htmlParaTextoNegrito(li)),
        rodape: htmlParaTextoNegrito(corpo.querySelector('p'))
      };
    }

    if (id === 'visao_situacoes') {
      const corpo = bloco.querySelector('.corpo_secao');
      return {
        titulo: limparEspacos(bloco.querySelector('h3')?.textContent),
        itens: Array.from(corpo.querySelectorAll('details')).map(det => ({
          pergunta: limparEspacos(det.querySelector('summary')?.textContent),
          resposta: htmlParaTextoNegrito(det.querySelector('p'))
        }))
      };
    }

    if (id === 'visao_como_utilizar') {
      return {
        titulo: limparEspacos(document.getElementById('titulo_como_utilizar')?.textContent),
        paragrafo: htmlParaTextoNegrito(bloco.querySelector('.corpo_secao p'))
      };
    }

    // Artigos de Informações (info_*)
    const corpo = bloco.querySelector('.corpo_secao');
    const paragrafos = Array.from(corpo.querySelectorAll(':scope > p'));
    const ultimoParagrafo = paragrafos[paragrafos.length - 1];
    const link = ultimoParagrafo?.querySelector('a');
    const h3s = Array.from(corpo.querySelectorAll(':scope > h3'));
    const usoParagrafos = [];
    let no = h3s[1]?.nextElementSibling;
    while (no && no !== ultimoParagrafo) {
      if (no.tagName === 'P') usoParagrafos.push(htmlParaTextoNegrito(no));
      no = no.nextElementSibling;
    }

    return {
      titulo: limparEspacos(bloco.querySelector('.cabecalho_cartao h2')?.textContent),
      introducao: htmlParaTextoNegrito(paragrafos[0]),
      funcoes_titulo: limparEspacos(h3s[0]?.textContent || 'Principais funções'),
      funcoes: Array.from(corpo.querySelectorAll('ul li')).map(li => {
        const strong = li.querySelector('strong');
        const destaque = limparEspacos(strong?.textContent || '');
        const clone = li.cloneNode(true);
        clone.querySelector('strong')?.remove();
        return { destaque, descricao: htmlParaTextoNegrito(clone) };
      }),
      uso_titulo: limparEspacos(h3s[1]?.textContent || ''),
      uso_paragrafos: usoParagrafos,
      url_sistema: link?.getAttribute('href') || '',
      rotulo_url: limparEspacos(link?.textContent || '')
    };
  }

  function inicializarSecoesPadrao() {
    for (const id of Object.keys(CONFIG_SECOES)) {
      const dados = extrairSecaoDoDOM(id);
      if (dados) {
        originaisSecoes.set(id, clonar(dados));
        secoesAtuais.set(id, clonar(dados));
      }
      const containerAcoes = document.querySelector(`[data-acoes-secao="${id}"]`);
      if (containerAcoes) {
        containerAcoes.innerHTML = portal.renderizar_acoes_icone('secao', id, CONFIG_SECOES[id].rotulo);
      }
    }
  }

  function renderizarSecao(id, dados) {
    const bloco = document.querySelector(`[data-secao-editavel="${id}"]`);
    if (!bloco || !dados) return;
    secoesAtuais.set(id, clonar(dados));

    if (id === 'visao_mapa') {
      bloco.innerHTML = (dados.fases || []).map(fase => (
        `<button class="fase" data-destino="${portal.escapar_html(fase.destino)}">` +
        `<span class="fase_num">${portal.escapar_html(fase.fase_num)}</span>` +
        `<strong>${portal.escapar_html(fase.titulo)}</strong>` +
        `<small>${portal.escapar_html(fase.subtitulo)}</small>` +
        `</button>`
      )).join('');
      return;
    }

    if (id === 'visao_sequencia') {
      const tituloEl = bloco.querySelector('.cabecalho_cartao h3');
      if (tituloEl) tituloEl.textContent = dados.titulo || 'Sequência sugerida';
      const corpo = bloco.querySelector('.corpo_secao');
      corpo.innerHTML =
        `<ol class="sequencia_inicio">${(dados.itens || []).map(item => `<li>${formatarTextoComNegrito(item)}</li>`).join('')}</ol>` +
        `${dados.rodape ? `<p>${formatarTextoComNegrito(dados.rodape)}</p>` : ''}`;
      return;
    }

    if (id === 'visao_situacoes') {
      const tituloEl = bloco.querySelector('.cabecalho_cartao h3');
      if (tituloEl) tituloEl.textContent = dados.titulo || 'Situações especiais';
      const corpo = bloco.querySelector('.corpo_secao');
      corpo.innerHTML = (dados.itens || []).map(item => (
        `<details><summary>${portal.escapar_html(item.pergunta)}</summary><p>${formatarTextoComNegrito(item.resposta)}</p></details>`
      )).join('');
      return;
    }

    if (id === 'visao_como_utilizar') {
      const tituloEl = document.getElementById('titulo_como_utilizar');
      if (tituloEl) tituloEl.textContent = dados.titulo || 'Como utilizar';
      const corpo = bloco.querySelector('.corpo_secao');
      corpo.innerHTML = `<p>${formatarTextoComNegrito(dados.paragrafo || '')}</p>`;
      return;
    }

    // Artigos de Informações (info_*)
    const tituloEl = bloco.querySelector('.cabecalho_cartao h2');
    if (tituloEl) tituloEl.textContent = dados.titulo || CONFIG_SECOES[id]?.rotulo || '';
    const corpo = bloco.querySelector('.corpo_secao');
    const urlSegura = portal.validar_url_segura(dados.url_sistema);
    const funcoesHtml = (dados.funcoes || []).map(item => (
      `<li><strong>${portal.escapar_html(item.destaque)}</strong> ${formatarTextoComNegrito(item.descricao)}</li>`
    )).join('');
    const usoHtml = (dados.uso_paragrafos || []).map(p => `<p>${formatarTextoComNegrito(p)}</p>`).join('');
    const linkHtml = urlSegura
      ? `<p>Acesso ao sistema: <a href="${portal.escapar_html(urlSegura)}" target="_blank" rel="noopener noreferrer">${portal.escapar_html(dados.rotulo_url || urlSegura)}</a>.</p>`
      : '';

    corpo.innerHTML =
      `<p>${formatarTextoComNegrito(dados.introducao || '')}</p>` +
      `<h3>${portal.escapar_html(dados.funcoes_titulo || 'Principais funções')}</h3>` +
      `<ul>${funcoesHtml}</ul>` +
      `<h3>${portal.escapar_html(dados.uso_titulo || '')}</h3>` +
      `${usoHtml}${linkHtml}`;
  }

  // --------------------------------------------------------------------------
  // Controle de Sessão e Modais Nativos
  // --------------------------------------------------------------------------

  function atualizarBarraEditor() {
    const barra = document.getElementById('barra_editor');
    if (!barra) return;
    barra.hidden = !api.estaAutenticado();
  }

  function configurarModaisLightDismiss() {
    document.querySelectorAll('dialog.modal_sistema').forEach(dialog => {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const foraDoDialog = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressionouFora = false;
        dialog.addEventListener('pointerdown', e => { pressionouFora = foraDoDialog(e, dialog); });
        dialog.addEventListener('pointerup', e => {
          if (pressionouFora && foraDoDialog(e, dialog)) dialog.close();
        });
      }
    }
  }

  function limparErroSenha() {
    const input = document.getElementById('senha_editor');
    const erro = document.getElementById('erro_senha');
    input.setAttribute('aria-invalid', 'false');
    input.removeAttribute('aria-describedby');
    erro.textContent = '';
  }

  function exibirErroSenha(mensagem) {
    const input = document.getElementById('senha_editor');
    const erro = document.getElementById('erro_senha');
    erro.textContent = mensagem;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', 'erro_senha');
    input.focus();
  }

  function abrirModalSenha(acao) {
    acaoPendente = acao;
    const modal = document.getElementById('modal_senha');
    const form = document.getElementById('form_senha');
    const input = document.getElementById('senha_editor');
    const toggle = document.getElementById('alternar_visibilidade_senha');

    form.reset();
    input.value = '';
    input.type = 'password';
    toggle.setAttribute('aria-pressed', 'false');
    toggle.setAttribute('aria-label', 'Mostrar senha');
    toggle.textContent = 'Mostrar';
    limparErroSenha();

    if (!api.estaConfigurado()) {
      exibirErroSenha('Integração com o Supabase não configurada em assets/js/supabase-config.js.');
    }

    if (!modal.open) modal.showModal();
    requestAnimationFrame(() => input.focus());
  }

  async function executarAcaoAutenticada(acao) {
    if (!api.estaConfigurado()) {
      abrirModalSenha(acao);
      return;
    }
    try {
      await api.garantirTokenValido();
      atualizarBarraEditor();
      if (acao.tipo === 'editar') abrirModalEditor(acao.entidade, acao.id);
      else abrirModalHistorico(acao.entidade, acao.id);
    } catch {
      atualizarBarraEditor();
      abrirModalSenha(acao);
    }
  }

  // --------------------------------------------------------------------------
  // Construção do Formulário de Edição
  // --------------------------------------------------------------------------

  function criarLinhaListaSimples(valor, placeholder, rotuloRemover) {
    const linha = document.createElement('div');
    linha.className = 'editor_item_linha';
    linha.innerHTML =
      `<input type="text" class="editor_lista_valor" value="${portal.escapar_html(valor)}" placeholder="${portal.escapar_html(placeholder)}">` +
      `<button type="button" class="botao_mini perigo" data-remover-item aria-label="${portal.escapar_html(rotuloRemover)}">Remover</button>`;
    return linha;
  }

  function criarGrupoListaSimples(titulo, chave, itens, placeholder, textoBotao) {
    const bloco = document.createElement('div');
    bloco.className = 'editor_bloco_lista';
    bloco.dataset.listaSimples = chave;
    bloco.innerHTML =
      `<div class="editor_bloco_topo"><strong>${portal.escapar_html(titulo)}</strong>` +
      `<button type="button" class="botao_mini" data-adicionar-simples="${portal.escapar_html(chave)}" data-placeholder="${portal.escapar_html(placeholder)}">+ ${portal.escapar_html(textoBotao)}</button></div>` +
      `<div class="editor_lista_itens"></div>`;
    const lista = bloco.querySelector('.editor_lista_itens');
    for (const item of itens || []) {
      lista.append(criarLinhaListaSimples(item, placeholder, `Remover item de ${titulo}`));
    }
    return bloco;
  }

  function normalizarPassoParaEdicao(passo) {
    if (typeof passo === 'string') return { tipo: 'simples', instrucao: passo, itens: [], mensagem: '', pdfs: [] };
    if (passo?.critico) return { tipo: 'critico', instrucao: passo.instrucao || '', itens: [], mensagem: '', pdfs: [] };
    if (passo?.pdfs?.length || passo?.pdf) {
      const pdfs = passo.pdfs?.length
        ? passo.pdfs
        : [{ rotulo: passo.rotulo_pdf || 'Abrir PDF', arquivo: passo.pdf || '' }];
      return { tipo: 'pdfs', instrucao: passo.instrucao || '', itens: [], mensagem: '', pdfs };
    }
    return {
      tipo: 'mensagem',
      instrucao: passo?.instrucao || '',
      itens: passo?.itens || [],
      mensagem: passo?.mensagem ?? '',
      pdfs: []
    };
  }

  function criarLinhaPdf(pdf = { rotulo: '', arquivo: '' }) {
    const div = document.createElement('div');
    div.className = 'editor_pdf_linha';
    div.innerHTML =
      `<input type="text" class="pdf_rotulo" value="${portal.escapar_html(pdf.rotulo || '')}" placeholder="Rótulo (ex.: Societário)">` +
      `<input type="text" class="pdf_arquivo" value="${portal.escapar_html(pdf.arquivo || '')}" placeholder="Caminho ou URL (ex.: documentos/templates/dp.pdf)">` +
      `<button type="button" class="botao_mini perigo" data-remover-pdf aria-label="Remover anexo PDF">✕</button>`;
    return div;
  }

  function atualizarVisibilidadeCamposPasso(card, tipo) {
    card.querySelector('.passo_bloco_mensagem').hidden = tipo !== 'mensagem';
    card.querySelector('.passo_bloco_pdfs').hidden = tipo !== 'pdfs';
  }

  function criarCardPasso(passoBruto, indice) {
    const p = normalizarPassoParaEdicao(passoBruto);
    const card = document.createElement('div');
    card.className = 'editor_passo_card';
    card.innerHTML =
      `<div class="editor_passo_topo">` +
      `  <span class="editor_passo_num">Passo ${indice + 1}</span>` +
      `  <select class="passo_tipo" aria-label="Tipo do passo ${indice + 1}">` +
      `    <option value="simples"${p.tipo === 'simples' ? ' selected' : ''}>Texto simples</option>` +
      `    <option value="critico"${p.tipo === 'critico' ? ' selected' : ''}>Passo crítico (• Atenção)</option>` +
      `    <option value="mensagem"${p.tipo === 'mensagem' ? ' selected' : ''}>Com mensagem padrão / subitens</option>` +
      `    <option value="pdfs"${p.tipo === 'pdfs' ? ' selected' : ''}>Com anexos PDF</option>` +
      `  </select>` +
      `  <div class="editor_passo_controles">` +
      `    <button type="button" class="botao_mini" data-mover-passo="-1" aria-label="Subir passo">↑</button>` +
      `    <button type="button" class="botao_mini" data-mover-passo="1" aria-label="Descer passo">↓</button>` +
      `    <button type="button" class="botao_mini perigo" data-remover-passo aria-label="Remover passo">Remover</button>` +
      `  </div>` +
      `</div>` +
      `<div class="campo_form">` +
      `  <label>Instrução do passo</label>` +
      `  <textarea class="passo_instrucao" rows="2">${portal.escapar_html(p.instrucao)}</textarea>` +
      `</div>` +
      `<div class="passo_bloco_mensagem">` +
      `  <div class="campo_form">` +
      `    <label>Subitens do passo (um por linha, opcional)</label>` +
      `    <textarea class="passo_itens" rows="3">${portal.escapar_html((p.itens || []).join('\n'))}</textarea>` +
      `  </div>` +
      `  <div class="campo_form">` +
      `    <label>Mensagem padrão copiável (opcional; deixe vazio se não houver)</label>` +
      `    <textarea class="passo_mensagem" rows="4">${portal.escapar_html(p.mensagem || '')}</textarea>` +
      `  </div>` +
      `</div>` +
      `<div class="passo_bloco_pdfs">` +
      `  <div class="editor_bloco_topo"><span>Anexos PDF</span><button type="button" class="botao_mini" data-adicionar-pdf>+ Adicionar PDF</button></div>` +
      `  <div class="passo_pdfs_lista"></div>` +
      `</div>`;

    const listaPdfs = card.querySelector('.passo_pdfs_lista');
    for (const pdf of p.pdfs) listaPdfs.append(criarLinhaPdf(pdf));
    atualizarVisibilidadeCamposPasso(card, p.tipo);
    return card;
  }

  function renumerarPassos(container) {
    const cards = container.querySelectorAll('.editor_passo_card');
    cards.forEach((card, i) => {
      card.querySelector('.editor_passo_num').textContent = `Passo ${i + 1}`;
      card.querySelector('.passo_tipo').setAttribute('aria-label', `Tipo do passo ${i + 1}`);
    });
  }

  function construirCheckboxesVinculos(titulo, chave, opcoes, selecionados) {
    const sel = new Set(selecionados || []);
    return (
      `<details class="editor_vinculo_grupo">` +
      `<summary>${portal.escapar_html(titulo)} (${sel.size} selecionado(s))</summary>` +
      `<div class="editor_checkboxes" data-vinculos="${portal.escapar_html(chave)}">` +
      opcoes.map(op => (
        `<label class="editor_checkbox_item">` +
        `<input type="checkbox" value="${portal.escapar_html(op.id)}"${sel.has(op.id) ? ' checked' : ''}>` +
        `<span>${portal.escapar_html(op.label)}</span>` +
        `</label>`
      )).join('') +
      `</div></details>`
    );
  }

  function montarCamposEtapa(etapa, container) {
    const ehEmpregador = etapa.grupo === 'empregador';
    container.innerHTML =
      `<div class="editor_grid_2">` +
      `  ${ehEmpregador ? '' : `<div class="campo_form"><label for="ed_numero">Número</label><input id="ed_numero" type="text" value="${portal.escapar_html(etapa.numero || '')}" required></div>`}` +
      `  <div class="campo_form${ehEmpregador ? ' editor_col_2' : ''}"><label for="ed_titulo">Título do procedimento <span aria-hidden="true">*</span></label><input id="ed_titulo" type="text" value="${portal.escapar_html(etapa.titulo || '')}" required></div>` +
      `</div>` +
      `<div class="campo_form"><label for="ed_resumo">Resumo</label><textarea id="ed_resumo" rows="2">${portal.escapar_html(etapa.resumo || '')}</textarea></div>` +
      `<div class="editor_grid_2">` +
      `  <div class="campo_form"><label for="ed_sistema">Sistema ou ferramenta</label><input id="ed_sistema" type="text" value="${portal.escapar_html(etapa.sistema || '')}"></div>` +
      `  <div class="campo_form"><label for="ed_etiquetas">Etiquetas (separadas por vírgula)</label><input id="ed_etiquetas" type="text" value="${portal.escapar_html((etapa.etiquetas || []).join(', '))}" placeholder="Ex.: Obrigatória, Conferência"></div>` +
      `</div>` +
      `<div class="editor_grid_2">` +
      `  <div class="campo_form"><label for="ed_url">Link do sistema (opcional)</label><input id="ed_url" type="url" value="${portal.escapar_html(etapa.url_documentada || '')}" placeholder="https://..."></div>` +
      `  <div class="campo_form"><label for="ed_rotulo_link">Rótulo do link (opcional)</label><input id="ed_rotulo_link" type="text" value="${portal.escapar_html(etapa.rotulo_link || '')}" placeholder="Ex.: Abrir sistema"></div>` +
      `</div>` +
      `<div class="campo_form"><label for="ed_objetivo">Objetivo / resultado esperado</label><textarea id="ed_objetivo" rows="2">${portal.escapar_html(etapa.objetivo || '')}</textarea></div>`;

    container.append(criarGrupoListaSimples('Pré-requisitos', 'pre', etapa.pre, 'Descreva um pré-requisito', 'Adicionar pré-requisito'));

    const blocoPassos = document.createElement('div');
    blocoPassos.className = 'editor_bloco_lista';
    blocoPassos.innerHTML =
      `<div class="editor_bloco_topo"><strong>Passo a passo</strong>` +
      `<button type="button" class="botao_mini" id="btn_adicionar_passo">+ Adicionar passo</button></div>` +
      `<div id="editor_passos_lista" class="editor_passos_lista"></div>`;
    const listaPassos = blocoPassos.querySelector('#editor_passos_lista');
    (etapa.passos || []).forEach((passo, i) => listaPassos.append(criarCardPasso(passo, i)));
    container.append(blocoPassos);

    container.append(criarGrupoListaSimples('Alertas (⚠ Atenção)', 'alertas', etapa.alertas, 'Texto do alerta', 'Adicionar alerta'));
    container.append(criarGrupoListaSimples('Decisões ou exceções (◇)', 'decisoes', etapa.decisoes, 'Texto da decisão ou exceção', 'Adicionar decisão'));

    const rodapeEtapa = document.createElement('div');
    const opcoesEtapas = portal.etapas
      .filter(item => item.id !== etapa.id)
      .map(item => ({ id: item.id, label: portal.rotulo_etapa(item) }));
    const opcoesFontes = portal.fontes.map(f => ({ id: f.id, label: f.titulo }));

    rodapeEtapa.innerHTML =
      `<div class="campo_form"><label for="ed_conclusao">Critério de conclusão</label><textarea id="ed_conclusao" rows="2">${portal.escapar_html(etapa.conclusao || '')}</textarea></div>` +
      `<div class="campo_form"><label for="ed_registros">Registros e evidências</label><textarea id="ed_registros" rows="2">${portal.escapar_html(etapa.registros || '')}</textarea></div>` +
      construirCheckboxesVinculos('Dependências', 'dependencias', opcoesEtapas, etapa.dependencias) +
      construirCheckboxesVinculos('Pode avançar em paralelo', 'paralelo', opcoesEtapas, etapa.paralelo) +
      construirCheckboxesVinculos('Fontes documentais', 'fontes', opcoesFontes, etapa.fontes);
    container.append(rodapeEtapa);
  }

  function criarLinhaPar(chave, tituloA, valA, tituloB, valB, multilineB = false) {
    const div = document.createElement('div');
    div.className = 'editor_par_card';
    div.dataset.parGrupo = chave;
    div.innerHTML =
      `<div class="editor_par_campos">` +
      `  <div class="campo_form"><label>${portal.escapar_html(tituloA)}</label><input type="text" class="par_a" value="${portal.escapar_html(valA)}"></div>` +
      `  <div class="campo_form"><label>${portal.escapar_html(tituloB)}</label>${multilineB ? `<textarea class="par_b" rows="2">${portal.escapar_html(valB)}</textarea>` : `<input type="text" class="par_b" value="${portal.escapar_html(valB)}">`}</div>` +
      `</div>` +
      `<button type="button" class="botao_mini perigo" data-remover-par aria-label="Remover item">Remover</button>`;
    return div;
  }

  function montarCamposSecao(id, dados, container) {
    container.replaceChildren();
    if (id === 'visao_mapa') {
      const html = (dados.fases || []).map((f, i) => (
        `<div class="editor_par_card" data-fase-idx="${i}" data-destino="${portal.escapar_html(f.destino)}" data-fase-num="${portal.escapar_html(f.fase_num)}">` +
        `  <div class="editor_passo_topo"><span class="editor_passo_num">${portal.escapar_html(f.fase_num)}</span></div>` +
        `  <div class="editor_grid_2">` +
        `    <div class="campo_form"><label>Título da fase</label><input type="text" class="fase_titulo" value="${portal.escapar_html(f.titulo)}" required></div>` +
        `    <div class="campo_form"><label>Subtítulo / sistemas</label><input type="text" class="fase_subtitulo" value="${portal.escapar_html(f.subtitulo)}"></div>` +
        `  </div>` +
        `</div>`
      )).join('');
      container.innerHTML = html;
      return;
    }

    if (id === 'visao_sequencia') {
      container.innerHTML = `<div class="campo_form"><label for="sec_titulo">Título do cartão</label><input id="sec_titulo" type="text" value="${portal.escapar_html(dados.titulo || '')}" required></div>`;
      container.append(criarGrupoListaSimples('Itens da sequência', 'sec_itens', dados.itens, 'Descreva uma etapa da sequência', 'Adicionar item'));
      const rodape = document.createElement('div');
      rodape.className = 'campo_form';
      rodape.innerHTML = `<label for="sec_rodape">Texto de apoio final</label><textarea id="sec_rodape" rows="2">${portal.escapar_html(dados.rodape || '')}</textarea>`;
      container.append(rodape);
      return;
    }

    if (id === 'visao_situacoes') {
      container.innerHTML =
        `<div class="campo_form"><label for="sec_titulo">Título do cartão</label><input id="sec_titulo" type="text" value="${portal.escapar_html(dados.titulo || '')}" required></div>` +
        `<div class="editor_bloco_lista" data-pares="situacoes">` +
        `  <div class="editor_bloco_topo"><strong>Perguntas e respostas</strong><button type="button" class="botao_mini" data-adicionar-par="situacoes">+ Adicionar situação</button></div>` +
        `  <div class="editor_pares_lista"></div>` +
        `</div>`;
      const lista = container.querySelector('.editor_pares_lista');
      for (const item of dados.itens || []) {
        lista.append(criarLinhaPar('situacoes', 'Pergunta', item.pergunta, 'Orientação / resposta', item.resposta, true));
      }
      return;
    }

    if (id === 'visao_como_utilizar') {
      container.innerHTML =
        `<div class="campo_form"><label for="sec_titulo">Título da seção</label><input id="sec_titulo" type="text" value="${portal.escapar_html(dados.titulo || '')}" required></div>` +
        `<div class="campo_form"><label for="sec_paragrafo">Texto explicativo (use **texto** para negrito)</label><textarea id="sec_paragrafo" rows="4" required>${portal.escapar_html(dados.paragrafo || '')}</textarea></div>`;
      return;
    }

    // info_*
    container.innerHTML =
      `<div class="campo_form"><label for="sec_titulo">Título do tópico <span aria-hidden="true">*</span></label><input id="sec_titulo" type="text" value="${portal.escapar_html(dados.titulo || '')}" required></div>` +
      `<div class="campo_form"><label for="sec_intro">Introdução (use **texto** para negrito)</label><textarea id="sec_intro" rows="3">${portal.escapar_html(dados.introducao || '')}</textarea></div>` +
      `<div class="campo_form"><label for="sec_funcoes_titulo">Subtítulo das funções</label><input id="sec_funcoes_titulo" type="text" value="${portal.escapar_html(dados.funcoes_titulo || '')}"></div>` +
      `<div class="editor_bloco_lista" data-pares="funcoes">` +
      `  <div class="editor_bloco_topo"><strong>Lista de funções principais</strong><button type="button" class="botao_mini" data-adicionar-par="funcoes">+ Adicionar função</button></div>` +
      `  <div class="editor_pares_lista"></div>` +
      `</div>` +
      `<div class="campo_form"><label for="sec_uso_titulo">Subtítulo de uso pelo CS</label><input id="sec_uso_titulo" type="text" value="${portal.escapar_html(dados.uso_titulo || '')}"></div>`;

    const listaFuncoes = container.querySelector('.editor_pares_lista');
    for (const f of dados.funcoes || []) {
      listaFuncoes.append(criarLinhaPar('funcoes', 'Destaque em negrito', f.destaque, 'Descrição', f.descricao, true));
    }

    container.append(criarGrupoListaSimples('Parágrafos sobre o uso pelo time CS', 'uso_paragrafos', dados.uso_paragrafos, 'Parágrafo explicativo', 'Adicionar parágrafo'));

    const blocoLink = document.createElement('div');
    blocoLink.className = 'editor_grid_2';
    blocoLink.innerHTML =
      `<div class="campo_form"><label for="sec_url">URL oficial do sistema</label><input id="sec_url" type="url" value="${portal.escapar_html(dados.url_sistema || '')}" placeholder="https://..."></div>` +
      `<div class="campo_form"><label for="sec_rotulo_url">Texto do link</label><input id="sec_rotulo_url" type="text" value="${portal.escapar_html(dados.rotulo_url || '')}"></div>`;
    container.append(blocoLink);
  }

  function coletarListaSimples(container, chave) {
    return Array.from(container.querySelectorAll(`[data-lista-simples="${chave}"] .editor_lista_valor`))
      .map(el => el.value.trim())
      .filter(Boolean);
  }

  function coletarVinculos(container, chave) {
    return Array.from(container.querySelectorAll(`[data-vinculos="${chave}"] input:checked`)).map(el => el.value);
  }

  function coletarDadosFormulario() {
    const container = document.getElementById('editor_campos');
    if (!contextoEdicao) return null;

    if (contextoEdicao.entidade === 'etapa') {
      const base = clonar(portal.mapa_etapas.get(contextoEdicao.id));
      const numeroInput = document.getElementById('ed_numero');
      if (numeroInput) base.numero = numeroInput.value.trim();
      base.titulo = document.getElementById('ed_titulo').value.trim();
      base.resumo = document.getElementById('ed_resumo').value.trim();
      base.sistema = document.getElementById('ed_sistema').value.trim();
      base.etiquetas = document.getElementById('ed_etiquetas').value
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);
      const urlVal = document.getElementById('ed_url').value.trim();
      if (urlVal) base.url_documentada = urlVal;
      else delete base.url_documentada;
      const rotuloLink = document.getElementById('ed_rotulo_link').value.trim();
      if (rotuloLink) base.rotulo_link = rotuloLink;
      else delete base.rotulo_link;

      const objetivoVal = document.getElementById('ed_objetivo').value.trim();
      if (objetivoVal) base.objetivo = objetivoVal;
      else delete base.objetivo;

      base.pre = coletarListaSimples(container, 'pre');
      base.alertas = coletarListaSimples(container, 'alertas');
      base.decisoes = coletarListaSimples(container, 'decisoes');
      base.conclusao = document.getElementById('ed_conclusao').value.trim();
      const regVal = document.getElementById('ed_registros').value.trim();
      if (regVal) base.registros = regVal;
      else delete base.registros;

      base.dependencias = coletarVinculos(container, 'dependencias');
      base.paralelo = coletarVinculos(container, 'paralelo');
      base.fontes = coletarVinculos(container, 'fontes');

      base.passos = Array.from(container.querySelectorAll('.editor_passo_card')).map(card => {
        const tipo = card.querySelector('.passo_tipo').value;
        const instrucao = card.querySelector('.passo_instrucao').value.trim();
        if (tipo === 'simples') return instrucao;
        if (tipo === 'critico') return { critico: true, instrucao };
        if (tipo === 'pdfs') {
          const pdfs = Array.from(card.querySelectorAll('.editor_pdf_linha'))
            .map(row => ({
              rotulo: row.querySelector('.pdf_rotulo').value.trim(),
              arquivo: row.querySelector('.pdf_arquivo').value.trim()
            }))
            .filter(pdf => pdf.arquivo);
          return { instrucao, pdfs };
        }
        const itens = card.querySelector('.passo_itens').value
          .split('\n')
          .map(s => s.trim())
          .filter(Boolean);
        const mensagem = card.querySelector('.passo_mensagem').value;
        const obj = { instrucao };
        if (itens.length) obj.itens = itens;
        if (mensagem.trim()) obj.mensagem = mensagem;
        return obj;
      }).filter(p => typeof p === 'string' ? Boolean(p) : Boolean(p.instrucao || p.pdfs?.length || p.mensagem));

      return base;
    }

    // Coleta para seções (visao_* / info_*)
    const id = contextoEdicao.id;
    if (id === 'visao_mapa') {
      return {
        fases: Array.from(container.querySelectorAll('[data-fase-idx]')).map(el => ({
          destino: el.dataset.destino,
          fase_num: el.dataset.faseNum,
          titulo: el.querySelector('.fase_titulo').value.trim(),
          subtitulo: el.querySelector('.fase_subtitulo').value.trim()
        }))
      };
    }

    if (id === 'visao_sequencia') {
      return {
        titulo: document.getElementById('sec_titulo').value.trim(),
        itens: coletarListaSimples(container, 'sec_itens'),
        rodape: document.getElementById('sec_rodape').value.trim()
      };
    }

    if (id === 'visao_situacoes') {
      return {
        titulo: document.getElementById('sec_titulo').value.trim(),
        itens: Array.from(container.querySelectorAll('[data-par-grupo="situacoes"]'))
          .map(el => ({
            pergunta: el.querySelector('.par_a').value.trim(),
            resposta: el.querySelector('.par_b').value.trim()
          }))
          .filter(item => item.pergunta || item.resposta)
      };
    }

    if (id === 'visao_como_utilizar') {
      return {
        titulo: document.getElementById('sec_titulo').value.trim(),
        paragrafo: document.getElementById('sec_paragrafo').value.trim()
      };
    }

    return {
      titulo: document.getElementById('sec_titulo').value.trim(),
      introducao: document.getElementById('sec_intro').value.trim(),
      funcoes_titulo: document.getElementById('sec_funcoes_titulo').value.trim(),
      funcoes: Array.from(container.querySelectorAll('[data-par-grupo="funcoes"]'))
        .map(el => ({
          destaque: el.querySelector('.par_a').value.trim(),
          descricao: el.querySelector('.par_b').value.trim()
        }))
        .filter(item => item.destaque || item.descricao),
      uso_titulo: document.getElementById('sec_uso_titulo').value.trim(),
      uso_paragrafos: coletarListaSimples(container, 'uso_paragrafos'),
      url_sistema: document.getElementById('sec_url').value.trim(),
      rotulo_url: document.getElementById('sec_rotulo_url').value.trim()
    };
  }

  function ocultarConfirmacaoDescarte() {
    const faixa = document.getElementById('confirmar_descarte');
    faixa.classList.remove('visivel');
    faixa.setAttribute('aria-hidden', 'true');
  }

  function mostrarConfirmacaoDescarte() {
    const faixa = document.getElementById('confirmar_descarte');
    faixa.classList.add('visivel');
    faixa.setAttribute('aria-hidden', 'false');
    document.getElementById('btn_continuar_edicao').focus();
  }

  function temAlteracoesPendentes() {
    if (!contextoEdicao) return false;
    return JSON.stringify(coletarDadosFormulario()) !== contextoEdicao.snapshotInicial;
  }

  function solicitarFecharEditor(ev) {
    if (temAlteracoesPendentes()) {
      ev?.preventDefault();
      mostrarConfirmacaoDescarte();
      return;
    }
    fecharEditorForcado();
  }

  function fecharEditorForcado() {
    ocultarConfirmacaoDescarte();
    contextoEdicao = null;
    document.getElementById('erro_editor').textContent = '';
    const modal = document.getElementById('modal_editor');
    if (modal.open) modal.close();
  }

  function abrirModalEditor(entidade, id) {
    const modal = document.getElementById('modal_editor');
    const subtitulo = document.getElementById('modal_editor_subtitulo');
    const titulo = document.getElementById('modal_editor_titulo');
    const campos = document.getElementById('editor_campos');
    const erro = document.getElementById('erro_editor');

    erro.textContent = '';
    ocultarConfirmacaoDescarte();
    document.getElementById('editor_observacao').value = '';
    try {
      document.getElementById('editor_responsavel').value = sessionStorage.getItem(CHAVE_RESPONSAVEL) || '';
    } catch { }

    if (entidade === 'etapa') {
      const etapa = portal.mapa_etapas.get(id);
      if (!etapa) return;
      subtitulo.textContent = portal.nomes_grupos[etapa.grupo] || 'Procedimento';
      titulo.textContent = `Editar · ${portal.rotulo_etapa(etapa)}`;
      montarCamposEtapa(etapa, campos);
    } else {
      const dados = secoesAtuais.get(id);
      if (!dados) return;
      subtitulo.textContent = CONFIG_SECOES[id]?.painel === 'visao' ? 'Visão geral' : 'Informações';
      titulo.textContent = `Editar · ${CONFIG_SECOES[id]?.rotulo || id}`;
      montarCamposSecao(id, dados, campos);
    }

    contextoEdicao = { entidade, id, snapshotInicial: '' };
    contextoEdicao.snapshotInicial = JSON.stringify(coletarDadosFormulario());

    if (!modal.open) modal.showModal();
    const primeiroCampo = campos.querySelector('input, textarea, select');
    if (primeiroCampo) requestAnimationFrame(() => primeiroCampo.focus());
  }

  function validarPayloadAntesDeSalvar(entidade, id, dados) {
    if (entidade === 'etapa') {
      if (!dados.titulo) return 'Informe o título do procedimento.';
      if (dados.url_documentada && !/^https?:\/\//i.test(dados.url_documentada)) {
        return 'O link do sistema deve começar com http:// ou https://.';
      }
      for (const passo of dados.passos || []) {
        if (typeof passo === 'object' && passo.pdfs) {
          for (const pdf of passo.pdfs) {
            if (!portal.validar_url_segura(pdf.arquivo)) {
              return 'Caminho ou URL de anexo PDF inválido.';
            }
          }
        }
      }
      return '';
    }

    if (id === 'visao_mapa') {
      if ((dados.fases || []).some(f => !f.titulo)) return 'Preencha o título de todas as fases.';
      return '';
    }
    if (!dados.titulo) return 'Informe o título da seção.';
    if (dados.url_sistema && !/^https?:\/\//i.test(dados.url_sistema)) {
      return 'A URL oficial do sistema deve começar com http:// ou https://.';
    }
    return '';
  }

  // --------------------------------------------------------------------------
  // Histórico e Restauração
  // --------------------------------------------------------------------------

  function resumirCamposAlterados(entidade, antes, depois) {
    if (!antes || !depois) return [];
    const nomesEtapa = {
      numero: 'Número',
      titulo: 'Título',
      resumo: 'Resumo',
      sistema: 'Sistema',
      url_documentada: 'Link do sistema',
      rotulo_link: 'Rótulo do link',
      objetivo: 'Objetivo',
      etiquetas: 'Etiquetas',
      pre: 'Pré-requisitos',
      passos: 'Passo a passo',
      alertas: 'Alertas',
      decisoes: 'Decisões',
      conclusao: 'Conclusão',
      registros: 'Registros',
      dependencias: 'Dependências',
      paralelo: 'Paralelismo',
      fontes: 'Fontes'
    };
    const nomesSecao = {
      fases: 'Fases do mapa',
      titulo: 'Título',
      itens: 'Lista de itens',
      rodape: 'Texto final',
      paragrafo: 'Texto explicativo',
      introducao: 'Introdução',
      funcoes_titulo: 'Subtítulo das funções',
      funcoes: 'Principais funções',
      uso_titulo: 'Subtítulo de uso',
      uso_paragrafos: 'Parágrafos de uso',
      url_sistema: 'URL do sistema',
      rotulo_url: 'Texto do link'
    };
    const mapa = entidade === 'etapa' ? nomesEtapa : nomesSecao;
    return Object.keys(mapa).filter(k => JSON.stringify(antes[k] ?? null) !== JSON.stringify(depois[k] ?? null)).map(k => mapa[k]);
  }

  function resumoLegivelVersao(entidade, dados) {
    if (!dados) return '';
    if (entidade === 'etapa') {
      const passosTxt = (dados.passos || []).map((p, idx) => (
        `${idx + 1}. ${typeof p === 'string' ? p : p.instrucao}`
      )).join('\n');
      return [
        `Título: ${dados.titulo || ''}`,
        `Resumo: ${dados.resumo || ''}`,
        `Passos (${(dados.passos || []).length}):`,
        passosTxt,
        `Conclusão: ${dados.conclusao || ''}`
      ].join('\n');
    }
    return JSON.stringify(dados, null, 2);
  }

  async function abrirModalHistorico(entidade, id) {
    const modal = document.getElementById('modal_historico');
    const subtitulo = document.getElementById('modal_historico_subtitulo');
    const titulo = document.getElementById('modal_historico_titulo');
    const status = document.getElementById('historico_status');
    const lista = document.getElementById('historico_lista');

    if (entidade === 'etapa') {
      const etapa = portal.mapa_etapas.get(id);
      subtitulo.textContent = portal.nomes_grupos[etapa?.grupo] || 'Procedimento';
      titulo.textContent = `Histórico · ${etapa ? portal.rotulo_etapa(etapa) : id}`;
    } else {
      subtitulo.textContent = CONFIG_SECOES[id]?.painel === 'visao' ? 'Visão geral' : 'Informações';
      titulo.textContent = `Histórico · ${CONFIG_SECOES[id]?.rotulo || id}`;
    }

    status.textContent = 'Carregando histórico de alterações...';
    lista.replaceChildren();
    if (!modal.open) modal.showModal();

    try {
      const registros = await api.listarHistorico(entidade, id);
      if (!registros.length) {
        status.textContent = 'Nenhuma alteração anterior registrada para este item ainda.';
        return;
      }

      const formatador = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
      status.textContent = `${registros.length} registro(s) encontrado(s).`;

      for (const reg of registros) {
        const dataFmt = formatador.format(new Date(reg.editado_em));
        const camposAlterados = resumirCamposAlterados(entidade, reg.dados_anteriores, reg.dados_novos);
        const item = document.createElement('article');
        item.className = 'historico_item';
        item.innerHTML =
          `<div class="historico_topo">` +
          `  <div>` +
          `    <strong>Versão anterior salva em ${portal.escapar_html(dataFmt)}</strong>` +
          `    <p class="historico_meta">Responsável: ${portal.escapar_html(reg.responsavel || 'Editor IZZI')}${reg.observacao ? ` · ${portal.escapar_html(reg.observacao)}` : ''}</p>` +
          `    ${camposAlterados.length ? `<p class="historico_campos">Campos modificados na ocasião: ${portal.escapar_html(camposAlterados.join(', '))}</p>` : ''}` +
          `  </div>` +
          `  <div class="historico_acoes">` +
          `    <button type="button" class="botao" data-preparar-restaurar="${reg.id}">Restaurar esta versão</button>` +
          `  </div>` +
          `</div>` +
          `<div class="historico_confirmacao" hidden>` +
          `  <span>Deseja substituir a versão atual por esta? (A versão atual ficará salva no histórico.)</span>` +
          `  <button type="button" class="botao primario" data-confirmar-restaurar="${reg.id}">Confirmar restauração</button>` +
          `  <button type="button" class="botao" data-cancelar-restaurar>Cancelar</button>` +
          `</div>` +
          `<details class="historico_detalhe"><summary>Visualizar conteúdo desta versão anterior</summary><pre>${portal.escapar_html(resumoLegivelVersao(entidade, reg.dados_anteriores))}</pre></details>`;

        item._versaoAnterior = reg.dados_anteriores;
        item._dataFmt = dataFmt;
        item._entidade = entidade;
        item._alvoId = id;
        lista.append(item);
      }
    } catch (err) {
      if (err?.message === 'AUTH_REQUIRED') {
        modal.close();
        atualizarBarraEditor();
        abrirModalSenha({ tipo: 'historico', entidade, id });
        return;
      }
      status.textContent = err?.message || 'Erro ao carregar histórico.';
    }
  }

  // --------------------------------------------------------------------------
  // Sincronização Inicial com Supabase (com Fallback Local Silencioso)
  // --------------------------------------------------------------------------

  async function sincronizarConteudoRemoto() {
    if (!api.estaConfigurado()) return;
    try {
      const remoto = await api.carregarConteudoRemoto();
      if (!remoto) return;

      let alterouConteudo = false;
      for (const reg of remoto.etapas || []) {
        if (!reg?.id || !reg?.dados) continue;
        idsRemotosEtapas.add(reg.id);
        portal.aplicar_etapa_atualizada(reg.dados, { manterAberto: false, reindexar: false });
        alterouConteudo = true;
      }

      for (const reg of remoto.secoes || []) {
        if (!reg?.id || !reg?.dados || !CONFIG_SECOES[reg.id]) continue;
        idsRemotosSecoes.add(reg.id);
        renderizarSecao(reg.id, reg.dados);
        alterouConteudo = true;
      }

      if (alterouConteudo) portal.reconstruir_pesquisa();
    } catch {
      // Silencioso: em caso de offline ou file://, mantém dados locais de dados.js e index.html
    }
  }

  // --------------------------------------------------------------------------
  // Eventos da Interface
  // --------------------------------------------------------------------------

  function registrarEventos() {
    configurarModaisLightDismiss();

    document.getElementById('sair_editor')?.addEventListener('click', async () => {
      await api.sairEditor();
      atualizarBarraEditor();
      anunciar('Modo de edição encerrado.');
    });

    document.getElementById('alternar_visibilidade_senha')?.addEventListener('click', () => {
      const input = document.getElementById('senha_editor');
      const btn = document.getElementById('alternar_visibilidade_senha');
      const mostrando = input.type === 'text';
      input.type = mostrando ? 'password' : 'text';
      btn.setAttribute('aria-pressed', String(!mostrando));
      btn.setAttribute('aria-label', mostrando ? 'Mostrar senha' : 'Ocultar senha');
      btn.textContent = mostrando ? 'Mostrar' : 'Ocultar';
    });

    document.getElementById('senha_editor')?.addEventListener('input', () => {
      if (document.getElementById('erro_senha').textContent) limparErroSenha();
    });

    document.getElementById('form_senha')?.addEventListener('submit', async ev => {
      ev.preventDefault();
      const input = document.getElementById('senha_editor');
      const btn = document.getElementById('btn_confirmar_senha');
      const senha = input.value;

      if (!senha.trim()) {
        exibirErroSenha('Digite a senha de acesso.');
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Validando...';
      limparErroSenha();

      try {
        await api.autenticarComSenha(senha);
        atualizarBarraEditor();
        document.getElementById('modal_senha').close();
        const proximaAcao = acaoPendente;
        acaoPendente = null;
        if (proximaAcao) {
          if (proximaAcao.tipo === 'editar') abrirModalEditor(proximaAcao.entidade, proximaAcao.id);
          else abrirModalHistorico(proximaAcao.entidade, proximaAcao.id);
        }
      } catch (err) {
        exibirErroSenha(err?.message || 'Não foi possível validar a senha.');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Desbloquear edição';
      }
    });

    const modalEditor = document.getElementById('modal_editor');
    modalEditor?.addEventListener('cancel', ev => solicitarFecharEditor(ev));
    document.getElementById('btn_descartar_edicao')?.addEventListener('click', fecharEditorForcado);
    document.getElementById('btn_continuar_edicao')?.addEventListener('click', ocultarConfirmacaoDescarte);

    document.getElementById('form_editor')?.addEventListener('submit', async ev => {
      ev.preventDefault();
      if (!contextoEdicao) return;
      const erroEl = document.getElementById('erro_editor');
      const btn = document.getElementById('btn_salvar_editor');
      const dadosNovos = coletarDadosFormulario();
      const erroValidacao = validarPayloadAntesDeSalvar(contextoEdicao.entidade, contextoEdicao.id, dadosNovos);

      if (erroValidacao) {
        erroEl.textContent = erroValidacao;
        return;
      }

      const responsavel = document.getElementById('editor_responsavel').value.trim();
      const observacao = document.getElementById('editor_observacao').value.trim();
      try {
        if (responsavel) sessionStorage.setItem(CHAVE_RESPONSAVEL, responsavel);
      } catch { }

      erroEl.textContent = '';
      btn.disabled = true;
      btn.textContent = 'Salvando...';

      try {
        if (contextoEdicao.entidade === 'etapa') {
          await api.salvarEtapa(dadosNovos, {
            dadosOriginais: originaisEtapas.get(contextoEdicao.id),
            existeRemoto: idsRemotosEtapas.has(contextoEdicao.id),
            responsavel,
            observacao
          });
          idsRemotosEtapas.add(contextoEdicao.id);
          portal.aplicar_etapa_atualizada(dadosNovos, { manterAberto: true });
        } else {
          const painel = CONFIG_SECOES[contextoEdicao.id].painel;
          await api.salvarSecao(contextoEdicao.id, painel, dadosNovos, {
            dadosOriginais: originaisSecoes.get(contextoEdicao.id),
            existeRemoto: idsRemotosSecoes.has(contextoEdicao.id),
            responsavel,
            observacao
          });
          idsRemotosSecoes.add(contextoEdicao.id);
          renderizarSecao(contextoEdicao.id, dadosNovos);
          portal.reconstruir_pesquisa();
        }

        fecharEditorForcado();
        anunciar('Alterações salvas com sucesso.');
      } catch (err) {
        if (err?.message === 'AUTH_REQUIRED') {
          atualizarBarraEditor();
          abrirModalSenha({ tipo: 'editar', entidade: contextoEdicao.entidade, id: contextoEdicao.id });
        } else {
          erroEl.textContent = err?.message || 'Erro ao salvar alterações.';
        }
      } finally {
        btn.disabled = false;
        btn.textContent = 'Salvar alterações';
      }
    });

    // Delegação global para abrir edição/histórico e manipular listas dentro dos modais
    document.addEventListener('click', async ev => {
      const fecharId = ev.target.closest('[data-fechar-modal]')?.dataset.fecharModal;
      if (fecharId) {
        document.getElementById(fecharId)?.close();
        return;
      }

      if (ev.target.closest('[data-solicitar-fechar-editor]')) {
        solicitarFecharEditor();
        return;
      }

      const btnEditarEtapa = ev.target.closest('[data-editar-etapa]');
      if (btnEditarEtapa) {
        executarAcaoAutenticada({ tipo: 'editar', entidade: 'etapa', id: btnEditarEtapa.dataset.editarEtapa });
        return;
      }

      const btnHistEtapa = ev.target.closest('[data-historico-etapa]');
      if (btnHistEtapa) {
        executarAcaoAutenticada({ tipo: 'historico', entidade: 'etapa', id: btnHistEtapa.dataset.historicoEtapa });
        return;
      }

      const btnEditarSecao = ev.target.closest('[data-editar-secao]');
      if (btnEditarSecao) {
        executarAcaoAutenticada({ tipo: 'editar', entidade: 'secao', id: btnEditarSecao.dataset.editarSecao });
        return;
      }

      const btnHistSecao = ev.target.closest('[data-historico-secao]');
      if (btnHistSecao) {
        executarAcaoAutenticada({ tipo: 'historico', entidade: 'secao', id: btnHistSecao.dataset.historicoSecao });
        return;
      }

      // Controles dinâmicos do modal de edição
      const btnAddSimples = ev.target.closest('[data-adicionar-simples]');
      if (btnAddSimples) {
        const bloco = btnAddSimples.closest('[data-lista-simples]');
        const lista = bloco.querySelector('.editor_lista_itens');
        const nova = criarLinhaListaSimples('', btnAddSimples.dataset.placeholder || '', 'Remover item');
        lista.append(nova);
        nova.querySelector('input').focus();
        return;
      }

      if (ev.target.closest('[data-remover-item]')) {
        ev.target.closest('.editor_item_linha')?.remove();
        return;
      }

      if (ev.target.id === 'btn_adicionar_passo') {
        const lista = document.getElementById('editor_passos_lista');
        const novoCard = criarCardPasso('', lista.children.length);
        lista.append(novoCard);
        novoCard.querySelector('.passo_instrucao').focus();
        return;
      }

      const btnMover = ev.target.closest('[data-mover-passo]');
      if (btnMover) {
        const card = btnMover.closest('.editor_passo_card');
        const lista = card.parentElement;
        const dir = Number(btnMover.dataset.moverPasso);
        if (dir < 0 && card.previousElementSibling) lista.insertBefore(card, card.previousElementSibling);
        else if (dir > 0 && card.nextElementSibling) lista.insertBefore(card.nextElementSibling, card);
        renumerarPassos(lista);
        return;
      }

      if (ev.target.closest('[data-remover-passo]')) {
        const card = ev.target.closest('.editor_passo_card');
        const lista = card.parentElement;
        card.remove();
        renumerarPassos(lista);
        return;
      }

      if (ev.target.closest('[data-adicionar-pdf]')) {
        const card = ev.target.closest('.editor_passo_card');
        const lista = card.querySelector('.passo_pdfs_lista');
        const nova = criarLinhaPdf();
        lista.append(nova);
        nova.querySelector('.pdf_rotulo').focus();
        return;
      }

      if (ev.target.closest('[data-remover-pdf]')) {
        ev.target.closest('.editor_pdf_linha')?.remove();
        return;
      }

      const btnAddPar = ev.target.closest('[data-adicionar-par]');
      if (btnAddPar) {
        const tipo = btnAddPar.dataset.adicionarPar;
        const lista = btnAddPar.closest('[data-pares]').querySelector('.editor_pares_lista');
        const novo = tipo === 'situacoes'
          ? criarLinhaPar('situacoes', 'Pergunta', '', 'Orientação / resposta', '', true)
          : criarLinhaPar('funcoes', 'Destaque em negrito', '', 'Descrição', '', true);
        lista.append(novo);
        novo.querySelector('.par_a').focus();
        return;
      }

      if (ev.target.closest('[data-remover-par]')) {
        ev.target.closest('.editor_par_card')?.remove();
        return;
      }

      // Controles do modal de histórico
      const btnPrepRestaurar = ev.target.closest('[data-preparar-restaurar]');
      if (btnPrepRestaurar) {
        const item = btnPrepRestaurar.closest('.historico_item');
        item.querySelector('.historico_confirmacao').hidden = false;
        return;
      }

      if (ev.target.closest('[data-cancelar-restaurar]')) {
        ev.target.closest('.historico_item').querySelector('.historico_confirmacao').hidden = true;
        return;
      }

      const btnConfRestaurar = ev.target.closest('[data-confirmar-restaurar]');
      if (btnConfRestaurar) {
        const item = btnConfRestaurar.closest('.historico_item');
        const entidade = item._entidade;
        const alvoId = item._alvoId;
        const dadosRestaurar = item._versaoAnterior;
        const responsavel = (() => {
          try { return sessionStorage.getItem(CHAVE_RESPONSAVEL) || ''; } catch { return ''; }
        })();
        const observacao = `Restauração da versão de ${item._dataFmt}`;

        btnConfRestaurar.disabled = true;
        btnConfRestaurar.textContent = 'Restaurando...';

        try {
          if (entidade === 'etapa') {
            await api.salvarEtapa(dadosRestaurar, {
              dadosOriginais: originaisEtapas.get(alvoId),
              existeRemoto: true,
              responsavel,
              observacao
            });
            portal.aplicar_etapa_atualizada(dadosRestaurar, { manterAberto: true });
          } else {
            await api.salvarSecao(alvoId, CONFIG_SECOES[alvoId].painel, dadosRestaurar, {
              dadosOriginais: originaisSecoes.get(alvoId),
              existeRemoto: true,
              responsavel,
              observacao
            });
            renderizarSecao(alvoId, dadosRestaurar);
            portal.reconstruir_pesquisa();
          }
          anunciar('Versão restaurada com sucesso.');
          abrirModalHistorico(entidade, alvoId);
        } catch (err) {
          document.getElementById('historico_status').textContent = err?.message || 'Erro ao restaurar versão.';
          btnConfRestaurar.disabled = false;
          btnConfRestaurar.textContent = 'Confirmar restauração';
        }
      }
    });

    document.addEventListener('change', ev => {
      if (ev.target.classList.contains('passo_tipo')) {
        atualizarVisibilidadeCamposPasso(ev.target.closest('.editor_passo_card'), ev.target.value);
      }
      const vinculoGrupo = ev.target.closest('.editor_vinculo_grupo');
      if (vinculoGrupo) {
        const qtd = vinculoGrupo.querySelectorAll('input:checked').length;
        const summary = vinculoGrupo.querySelector('summary');
        summary.textContent = summary.textContent.replace(/\(\d+ selecionado\(s\)\)/, `(${qtd} selecionado(s))`);
      }
    });
  }

  inicializarSecoesPadrao();
  atualizarBarraEditor();
  registrarEventos();
  sincronizarConteudoRemoto();
})();
