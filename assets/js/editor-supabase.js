// ==========================================================================
// IZZI | Cliente Supabase (Auth, Leitura, Salvamento e Histórico)
// Implementado com fetch nativo para funcionar direto no GitHub Pages sem build.
// ==========================================================================

(function () {
  'use strict';

  const CHAVE_SESSAO = 'izzi_pops_sessao_editor_v1';
  const TIMEOUT_MS = 4500;

  function obterConfig() {
    const cfg = window.IZZI_SUPABASE_CONFIG || {};
    return {
      url: String(cfg.url || '').trim().replace(/\/+$/, ''),
      anonKey: String(cfg.anonKey || '').trim(),
      editorEmail: String(cfg.editorEmail || 'editor@izzicontabil.com.br').trim()
    };
  }

  function estaConfigurado() {
    const cfg = obterConfig();
    return Boolean(cfg.url && cfg.anonKey && cfg.editorEmail);
  }

  function lerSessao() {
    try {
      const bruto = sessionStorage.getItem(CHAVE_SESSAO);
      return bruto ? JSON.parse(bruto) : null;
    } catch {
      return null;
    }
  }

  function salvarSessao(dados) {
    if (!dados?.access_token) return null;
    const sessao = {
      access_token: dados.access_token,
      refresh_token: dados.refresh_token || '',
      expires_at: Date.now() + (Number(dados.expires_in || 3600) * 1000)
    };
    try {
      sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
    } catch { }
    return sessao;
  }

  function limparSessao() {
    try {
      sessionStorage.removeItem(CHAVE_SESSAO);
    } catch { }
  }

  function estaAutenticado() {
    const sessao = lerSessao();
    if (!sessao?.access_token) return false;
    return sessao.expires_at > Date.now() + 15000 || Boolean(sessao.refresh_token);
  }

  function cabecalhos(token, extras = {}) {
    const { anonKey } = obterConfig();
    const headers = {
      apikey: anonKey,
      'Content-Type': 'application/json',
      ...extras
    };
    const bearer = token || (anonKey.split('.').length === 3 ? anonKey : '');
    if (bearer) {
      headers.Authorization = `Bearer ${bearer}`;
    }
    return headers;
  }

  async function fetchComTimeout(url, options = {}, timeoutMs = TIMEOUT_MS) {
    const controlador = new AbortController();
    const timer = setTimeout(() => controlador.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controlador.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function extrairMensagemErro(resposta, padrao) {
    try {
      const corpo = await resposta.json();
      const codigo = corpo?.code || '';
      const msg = corpo?.error_description || corpo?.msg || corpo?.message || '';
      if (/invalid login credentials/i.test(msg)) return { texto: 'Senha incorreta. Tente novamente.', authRequired: false };
      if (/email not confirmed/i.test(msg)) return { texto: 'Usuário editor não confirmado no painel do Supabase.', authRequired: false };
      if (/row-level security/i.test(msg)) {
        return {
          texto: 'Bloqueado pela política RLS: confirme se o usuário logado corresponde ao e-mail em eh_editor().',
          authRequired: false
        };
      }
      if (codigo === '42501' || /permission denied for table/i.test(msg)) {
        return {
          texto: 'Permissão negada no Supabase (42501). Execute novamente o supabase/setup.sql no SQL Editor para aplicar os GRANTs.',
          authRequired: false
        };
      }
      if (resposta.status === 401 || /jwt|pgrst301|pgrst302|pgrst303|expired/i.test(`${codigo} ${msg}`)) {
        return {
          texto: 'Sessão expirada ou inválida. Informe a senha novamente.',
          authRequired: true
        };
      }
      if (resposta.status === 403) {
        return { texto: msg || 'Sem permissão para executar esta operação.', authRequired: false };
      }
      return { texto: msg || padrao, authRequired: false };
    } catch {
      return { texto: padrao, authRequired: resposta.status === 401 };
    }
  }

  async function lancarErroResposta(resposta, padrao) {
    const info = await extrairMensagemErro(resposta, padrao);
    if (info.authRequired) {
      limparSessao();
      throw new Error('AUTH_REQUIRED');
    }
    throw new Error(info.texto);
  }

  /**
   * Autentica o usuário editor único utilizando apenas a senha informada no modal.
   */
  async function autenticarComSenha(senha) {
    if (!estaConfigurado()) {
      throw new Error('Integração com o Supabase não configurada em assets/js/supabase-config.js.');
    }
    const { url, editorEmail } = obterConfig();
    const resposta = await fetchComTimeout(`${url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: cabecalhos(null),
      body: JSON.stringify({ email: editorEmail, password: String(senha || '') })
    }, 8000);

    if (!resposta.ok) {
      const info = await extrairMensagemErro(resposta, 'Não foi possível validar a senha.');
      throw new Error(info.texto);
    }

    const dados = await resposta.json();
    return salvarSessao(dados);
  }

  async function renovarSessao(refreshToken) {
    const { url } = obterConfig();
    const resposta = await fetchComTimeout(`${url}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: cabecalhos(null),
      body: JSON.stringify({ refresh_token: refreshToken })
    }, 6000);

    if (!resposta.ok) {
      limparSessao();
      return null;
    }
    const dados = await resposta.json();
    return salvarSessao(dados);
  }

  async function garantirTokenValido() {
    if (!estaConfigurado()) {
      throw new Error('SUPABASE_NAO_CONFIGURADO');
    }
    let sessao = lerSessao();
    if (!sessao?.access_token) {
      throw new Error('AUTH_REQUIRED');
    }
    if (sessao.expires_at <= Date.now() + 60000) {
      sessao = sessao.refresh_token ? await renovarSessao(sessao.refresh_token) : null;
      if (!sessao?.access_token) {
        throw new Error('AUTH_REQUIRED');
      }
    }
    return sessao.access_token;
  }

  async function sairEditor() {
    const sessao = lerSessao();
    limparSessao();
    if (!sessao?.access_token || !estaConfigurado()) return;
    const { url } = obterConfig();
    try {
      await fetchComTimeout(`${url}/auth/v1/logout`, {
        method: 'POST',
        headers: cabecalhos(sessao.access_token)
      }, 3000);
    } catch { }
  }

  /**
   * Busca procedimentos e seções atualizadas no Supabase.
   * Retorna null em caso de offline/não configurado para preservar o fallback local.
   */
  async function carregarConteudoRemoto() {
    if (!estaConfigurado()) return null;
    const { url } = obterConfig();
    const headers = cabecalhos(null);
    const [respEtapas, respSecoes] = await Promise.all([
      fetchComTimeout(`${url}/rest/v1/etapas?select=id,grupo,dados,atualizado_em,atualizado_por_nome`, { headers }),
      fetchComTimeout(`${url}/rest/v1/secoes_conteudo?select=id,painel,dados,atualizado_em,atualizado_por_nome`, { headers })
    ]);

    if (!respEtapas.ok || !respSecoes.ok) {
      throw new Error('Falha ao carregar dados do Supabase.');
    }

    return {
      etapas: await respEtapas.json(),
      secoes: await respSecoes.json()
    };
  }

  async function upsertRegistro({ tabela, payload, token }) {
    const { url } = obterConfig();
    const resposta = await fetchComTimeout(`${url}/rest/v1/${tabela}?on_conflict=id`, {
      method: 'POST',
      headers: cabecalhos(token, { Prefer: 'resolution=merge-duplicates,return=representation' }),
      body: JSON.stringify(payload)
    }, 8000);

    if (!resposta.ok) {
      await lancarErroResposta(resposta, 'Erro ao salvar no banco de dados.');
    }
    return resposta.json();
  }

  /**
   * Garante que a versão original exista no banco antes da primeira atualização
   * (caso o usuário edite antes de rodar o seed.sql), preservando histórico restaurável.
   */
  async function garantirRegistroBase({ tabela, existeRemoto, payloadBase, token }) {
    if (existeRemoto) return;
    const { url } = obterConfig();
    const resposta = await fetchComTimeout(`${url}/rest/v1/${tabela}?on_conflict=id`, {
      method: 'POST',
      headers: cabecalhos(token, { Prefer: 'resolution=ignore-duplicates,return=minimal' }),
      body: JSON.stringify(payloadBase)
    }, 6000);
    if (!resposta.ok) {
      await lancarErroResposta(resposta, 'Erro ao registrar versão inicial no banco de dados.');
    }
  }

  async function salvarEtapa(etapaNova, { dadosOriginais, existeRemoto, responsavel, observacao }) {
    const token = await garantirTokenValido();
    if (!existeRemoto && dadosOriginais) {
      await garantirRegistroBase({
        tabela: 'etapas',
        existeRemoto,
        token,
        payloadBase: {
          id: etapaNova.id,
          grupo: etapaNova.grupo,
          dados: dadosOriginais,
          atualizado_por_nome: 'Base inicial',
          ultima_observacao: 'Versão original do sistema'
        }
      });
    }

    const resultado = await upsertRegistro({
      tabela: 'etapas',
      token,
      payload: {
        id: etapaNova.id,
        grupo: etapaNova.grupo,
        dados: etapaNova,
        atualizado_por_nome: responsavel || null,
        ultima_observacao: observacao || null
      }
    });
    return resultado[0] || null;
  }

  async function salvarSecao(id, painel, dadosNovos, { dadosOriginais, existeRemoto, responsavel, observacao }) {
    const token = await garantirTokenValido();
    if (!existeRemoto && dadosOriginais) {
      await garantirRegistroBase({
        tabela: 'secoes_conteudo',
        existeRemoto,
        token,
        payloadBase: {
          id,
          painel,
          dados: dadosOriginais,
          atualizado_por_nome: 'Base inicial',
          ultima_observacao: 'Versão original do sistema'
        }
      });
    }

    const resultado = await upsertRegistro({
      tabela: 'secoes_conteudo',
      token,
      payload: {
        id,
        painel,
        dados: dadosNovos,
        atualizado_por_nome: responsavel || null,
        ultima_observacao: observacao || null
      }
    });
    return resultado[0] || null;
  }

  async function listarHistorico(entidade, alvoId, limite = 25) {
    const token = await garantirTokenValido();
    const { url } = obterConfig();
    const params = new URLSearchParams({
      select: 'id,entidade,alvo_id,dados_anteriores,dados_novos,responsavel,observacao,editado_em',
      entidade: `eq.${entidade}`,
      alvo_id: `eq.${alvoId}`,
      order: 'editado_em.desc',
      limit: String(limite)
    });
    const resposta = await fetchComTimeout(`${url}/rest/v1/historico_edicoes?${params.toString()}`, {
      headers: cabecalhos(token)
    }, 8000);

    if (!resposta.ok) {
      await lancarErroResposta(resposta, 'Não foi possível carregar o histórico.');
    }
    return resposta.json();
  }

  window.IZZI_SUPABASE = {
    estaConfigurado,
    estaAutenticado,
    obterConfig,
    autenticarComSenha,
    garantirTokenValido,
    sairEditor,
    carregarConteudoRemoto,
    salvarEtapa,
    salvarSecao,
    listarHistorico
  };
})();
