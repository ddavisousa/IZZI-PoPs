// ==========================================================================
// IZZI | Configuração do Supabase (Cenário A — Edição protegida por senha)
// ==========================================================================
// Preencha `url` (Project URL) e `anonKey` (Publishable key: sb_publishable_...
// ou anon public) com os dados do seu projeto Supabase:
//   Painel Supabase -> Connect / Project Settings -> API Keys.
// O `editorEmail` deve ser o mesmo usuário único criado em Authentication -> Users
// e configurado na função public.eh_editor() em supabase/setup.sql.
// NUNCA coloque a Secret key / service_role nem a Direct connection string aqui.

window.IZZI_SUPABASE_CONFIG = {
  url: 'https://oklatikeblpzmypnxyta.supabase.co',
  anonKey: 'sb_publishable_GSMBvAlnJLtW1bDCLt6nFg_HCw32c88',
  editorEmail: 'editor@izzicontabil.com.br'
};
