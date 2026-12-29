// ==========================================================================
// IZZI | Base de Dados Operacionais e Fluxogramas
// Carregado via <script src> para funcionar tanto em servidor quanto via file://
// ==========================================================================

window.DADOS_OPERACIONAIS = {
  "metadados": {
    "titulo": "IZZI | Central de procedimentos",
    "versao": "Protótipo consolidado · revisão documental pendente",
    "qtd_pdfs": 16,
    "qtd_fontes": 17,
    "qtd_etapas": 21,
    "aviso": "Ferramenta de consulta e simulação local; não registra clientes, não compartilha status e não substitui os sistemas oficiais."
  },
  "etapas": [
    {
      "id": "entrada_slack",
      "numero": "1.1",
      "titulo": "Receber a Comunicação de Entrada e conferir os dados do CNPJ",
      "grupo": "cadastro",
      "resumo": "Conferir a Comunicação de Entrada, os dados do CNPJ e as competências para iniciar o acompanhamento.",
      "sistema": "Slack",
      "fontes": [
        "dominio",
        "jornada",
        "documentos",
        "pendencias"
      ],
      "etiquetas": [
        "Decisão",
        "Início"
      ],
      "objetivo": "Iniciar a entrada do cliente e conferir seus dados cadastrais e competências.",
      "pre": [
        "Acesso ao Slack.",
        "Acesso ao canal “processos de novos clientes” no Slack.",
      ],
      "passos": [
        "No Slack, abrir o canal “processos de novos clientes”.",
        "Localizar a Comunicação de Entrada da empresa.",
        "Reunir a razão social, o CNPJ e as demais informações enviadas.",
        "Identificar a competência de início dos serviços da IZZI (Slack).",
        "Se houver informações ausentes ou divergentes, registrá-las e solicitar confirmação ao responsável, Matheus.",
        "Identificar se o certificado digital foi enviado na Comunicação de Entrada (Slack).",
        "Caso o certificado digital tenha sido enviado, registrar na “Jornada do Cliente” como “OK”."
      ],
      "conclusao": "Comunicação de Entrada e dados do CNPJ conferidos; competências identificadas e divergências encaminhadas para confirmação.",
      "registros": "Comunicação de Entrada, Jornada do Cliente e Base Unificada.",
      "dependencias": [],
      "paralelo": []
    },
    {
      "id": "cadastro_dominio",
      "numero": "1.2",
      "titulo": "Cadastrar o novo cliente na Domínio",
      "grupo": "cadastro",
      "resumo": "Criar o registro da empresa, configurar módulos e conferir o salvamento.",
      "sistema": "Domínio / Cartão CNPJ",
      "url_documentada": "https://solucoes.receita.fazenda.gov.br/Servicos/cnpjreva/",
      "rotulo_link": "Consultar CNPJ",
      "fontes": [
        "dominio"
      ],
      "etiquetas": [
        "Obrigatória",
        "Conferência"
      ],
      "pre": [
        "Dados cadastrais e CNPJ conferidos.",
        "Competência da empresa e competência de início da parceria confirmadas."
      ],
      "passos": [
        "Abrir o sistema Domínio no navegador.",
        "Acessar a aba “Registro”.",
        "Na barra superior, selecionar “Controle” e depois “Empresas”.",
        "Na barra inferior, clicar em “Novo”.",
        "Informar o CNPJ da empresa.",
        "Realizar a autorização RFB solicitada pelo sistema.",
        "Incluir o apelido da empresa no formato “(código Domínio) | Nome da empresa”.",
        "Inserir o início das atividades da empresa (consultar no cartão CNPJ) e a primeira competência com a IZZI.",
        "Gravar o cadastro e acessar “Registro Contábil”.",
        "Marcar “Folha”, “Escrita Fiscal”, “Contabilidade” e “Registro”.",
        "Na seção “Onvio”, marcar “Portal do Cliente”.",
        "Conferir os dados e assegurar que o cadastro e as opções foram salvos."
      ],
      "decisoes": [
        "Se o sistema não salvar corretamente ou houver divergências, corrigir antes de marcar a atividade como concluída."
      ],
      "conclusao": "CNPJ, nome no padrão, código Domínio, competências, quatro opções contábeis e Portal do Cliente confirmados.",
      "registros": "Cadastro efetivamente gravado na Domínio.",
      "dependencias": [
        "entrada_slack"
      ],
      "paralelo": [
      ]
    },
    {
      "id": "Base_unificada",
      "numero": "1.3",
      "titulo": "Atualizar a Base Unificada",
      "grupo": "cadastro",
      "resumo": "Registrar a empresa do cliente na Base Unificada.",
      "sistema": "Excel",
      "url_documentada": "https://docs.google.com/spreadsheets/d/19KZ_H3CKdOJVGUVcghOfvUNxVqjpV-FKZaGlEym_Es0/edit?gid=1340913697#gid=1340913697",
      "rotulo_link": "Abrir Base Unificada",
      "fontes": [
        "jornada",
        "dominio"
      ],
      "etiquetas": [
        "Obrigatória",
        "Conferência"
      ],
      "pre": [
        "Empresa cadastrada na Domínio e código disponível.",
        "Informações da Comunicação de Entrada e da consulta ao CNPJ."
      ],
      "passos": [
        "Abrir a planilha Base Unificada.",
        "Adicionar uma nova linha e informar o código da empresa na coluna “Código”.",
        "Preencher a data de competência do cliente na coluna “1ª Competência IZZI”.",
        "Na coluna “Origem CNPJ”, selecionar “Constituído na IZZI” ou “Transição”, conforme a origem do cliente.",
        "Definir o status do cliente como “Em processo de entrada” na coluna “Classificação”.",
        "Preencher a razão social do cliente na coluna “Razão social”.",
        "Conferir a informação sobre a gestão de clientes no Slack e registrá-la na coluna “Gestão de Clientes”.",
        "Preencher o CNPJ do cliente na coluna “CNPJ”.",
        "Informar o estado (UF) do cliente na coluna “Estado”.",
        "Conferir o nome do grupo no Slack e registrá-lo na coluna “Nome do Grupo Whatsapp”.",
        "Conferir o escopo contratado no Slack e indicar na coluna “Escopo IZZI” se o serviço é completo (Fiscal, Contábil e DP) ou somente fiscal.",
        "Selecionar Viviane como responsável pelo atendimento na coluna “Resp. Atendimento”.",
        "Manter em branco os demais campos da planilha.",
        "Conferir se todos os campos previstos nesta etapa estão preenchidos."
      ],
      "conclusao": "Cliente registrado na Base Unificada, com todos os campos previstos nesta etapa preenchidos e conferidos.",
      "registros": "Base Unificada.",
      "dependencias": [
        "cadastro_dominio"
      ],
      "paralelo": [
        "notion_cadastro"
      ]
    },
    {
      "id": "Jornada_cliente",
      "numero": "1.4",
      "titulo": "Jornada do Cliente",
      "grupo": "cadastro",
      "resumo": "Registrar a empresa do cliente na planilha Jornada do Cliente.",
      "sistema": "Excel",
      "url_documentada": "https://docs.google.com/spreadsheets/d/1KMxZFf1_-9XlrlqkrfpdtUa1mBCD176PrAWW_HPkaSQ/edit?gid=0#gid=0&fvid=991239513",
      "rotulo_link": "Abrir Jornada do Cliente",
      "fontes": [
        "jornada",
        "dominio"
      ],
      "etiquetas": [
        "Obrigatória"
      ],
      "pre": [
        "Cartão CNPJ disponível.",
        "Comunicação de Entrada disponível no canal “processos de novos clientes” do Slack."
      ],
      "passos": [
        "Abrir a planilha Jornada do Cliente.",
        "Adicionar uma nova linha e informar o código da empresa na coluna “A”.",
        "Preencher a data de competência do cliente na coluna “Início”.",
        "Na coluna “Origem”, selecionar “Constituído na IZZI” ou “Transição”, conforme a origem do cliente.",
        "Preencher a razão social do cliente na coluna “Razão Social”.",
        "Conferir a informação sobre a gestão de clientes no Slack e registrá-la na coluna “Gestão de Clientes”.",
        "Preencher o CNPJ do cliente na coluna “CNPJ”.",
        "Marcar as demais colunas como “Pendente”.",
        "Consultar o Slack e verificar se o certificado digital do cliente já foi recebido.",
        "Se o recebimento estiver confirmado, marcar a coluna “Certificado Digital” como “OK”.",
        "Conferir se todos os campos previstos nesta etapa estão preenchidos."
      ]
    },
    {
      "id": "notion_cadastro",
      "numero": "1.5",
      "titulo": "Cadastrar o cliente na Base de Clientes do Notion",
      "grupo": "cadastro",
      "resumo": "Cadastrar o cliente no Notion e preencher os dados cadastrais, contratuais e operacionais.",
      "sistema": "Notion",
      "rotulo_link": "Abrir Notion",
      "fontes": [
        "notion",
        "jornada"
      ],
      "etiquetas": [
        "Obrigatória"
      ],
      "pre": [
        "Cartão CNPJ e Comunicação de Entrada disponíveis para consulta.",
        "Código da empresa na Domínio disponível.",
        "Acesso autorizado à Base de Clientes do Notion."
      ],
      "passos": [
        "Abrir o Notion.",
        "Na barra lateral, acessar “Gestão de Cliente”.",
        "Clicar em “Novo”.",
        "Em “Nome do Grupo”, informar o nome da empresa do cliente.",
        "Em “Jornada do Cliente”, selecionar “Entrada”.",
        "Consultar a classificação do cliente no Slack e informar no campo correspondente.",
        "Fechar a aba de cadastro do grupo.",
        "Na barra lateral, acessar “Base de Clientes”.",
        "Clicar em “Nova” para cadastrar o cliente.",
        "Informar o código (Domínio) da empresa.",
        "Em “Gestão de Cliente”, selecionar o cliente que está sendo cadastrado.",
        "Informar o nome fantasia do cliente.",
        "Informar a razão social do cliente.",
        "Informar o CNPJ do cliente.",
        "Informar o setor do cliente.",
        "Conferir se todos os campos previstos nesta etapa estão preenchidos."
      ],
      "alertas": [],
      "conclusao": "Cadastro inicial salvo no Notion, com os dados confirmados preenchidos e as informações faltantes solicitadas aos responsáveis.",
      "registros": "Base de Clientes do Notion.",
      "dependencias": [
        "cadastro_dominio"
      ],
      "paralelo": [
        "Base_unificada"
      ],
      "url_documentada": "https://www.notion.so/28ed1606ba584aba9f3c253a0c4c683d?v=02252bd90e244d669c03fbde4fa14225"
    },
    {
      "id": "whatsapp_grupo",
      "numero": "1.6",
      "titulo": "Cadastrar contatos e criar o grupo no Gestta/Messenger",
      "grupo": "cadastro",
      "resumo": "Cadastrar o cliente, criar o grupo e conferir seus participantes.",
      "sistema": "Gestta / Messenger / WhatsApp",
      "url_documentada": "https://onvio.com.br/login/#/",
      "rotulo_link": "Abrir Onvio",
      "fontes": [
        "whatsapp",
        "documentos"
      ],
      "etiquetas": [
        "Cliente / terceiro",
        "Condicional"
      ],
      "pre": [
        "Nome e telefone do cliente recebidos na Comunicação de Entrada.",
        "Nome do grupo enviado pelo comercial no Slack."
      ],
      "passos": [
        "Acessar o Gestta.",
        "No canto superior esquerdo, abrir o Messenger.",
        "Cadastrar o contato do cliente, conferindo o nome e o número de telefone. Usar o padrão “Nome do Cliente - Nome da Empresa”.",
        {
          "instrucao": "Enviar uma mensagem ao cliente solicitando que salve o contato da IZZI para permitir a criação do grupo.",
          "mensagem": `Olá, (nome do cliente), tudo bem?
Sou o Davi, do time de Sucesso do Cliente da IZZI, e estou responsável pela criação do grupo para comunicação entre nós.

Para que eu consiga te incluir no grupo, pode salvar esse nosso contato, por gentileza?`
        },
        "Criar o grupo no Messenger com o nome enviado pelo comercial no canal “processos de novos clientes” do Slack.",
        "Adicionar Contato IZZI (Backup), Samuel, Ana Paula, Matheus, Phelipe, Rafaela, Tharcísio e o(s) cliente(s) ao(s) grupo(s).", "Usar o celular da IZZI para adicionar a foto do(s) grupo(s).",
        "Conferir os dados do grupo e confirmar se todos os participantes foram adicionados."
      ],
      "decisoes": [],
      "alertas": [],
      "conclusao": "Contato cadastrado e grupo criado com nome, foto e participantes conferidos.",
      "registros": "Gestta Messenger; nome do grupo na Base de Clientes do Notion.",
      "dependencias": [
        "Base_unificada"
      ],
      "paralelo": [],
    },
    {
      "id": "solicitar_documentos",
      "numero": "1.7",
      "titulo": "Conduzir a comunicação no grupo com o cliente",
      "grupo": "cadastro",
      "resumo": "Apresentar o grupo, solicitar documentos e agendar reunião.",
      "sistema": "Gestta Messenger / WhatsApp",
      "url_documentada": "https://onvio.com.br/login/#/",
      "rotulo_link": "Abrir Onvio",
      "fontes": [
        "documentos",
        "whatsapp"
      ],
      "etiquetas": [
        "Cliente / terceiro",
        "Alta prioridade"
      ],
      "pre": [
        "Grupo criado com o cliente e os colaboradores da IZZI."
      ],
      "passos": [
        "Acessar o Messenger.",
        "Acessar o grupo de comunicação com o cliente.",
        {
          "instrucao": "Informar aos clientes o objetivo do grupo e perguntar se desejam adicionar mais alguém.",
          // Cole a mensagem oficial entre as crases. As quebras de linha serão preservadas.
          "mensagem": `Bom dia/Boa tarde! (nome do cliente). Tudo bem?
Criei este grupo para acompanhar seu processo de entrada na IZZI.
Este grupo é integrado ao nosso sistema, então, sempre que precisar, envie por aqui mesmo — a equipe responsável será notificada!

Existe mais alguém que queira adicionar ao(s) grupo(s)?`
        },
        "Adicionar as pessoas indicadas pelo cliente.",
        {
          "instrucao": "Após a confirmação dos participantes, solicitar ao cliente os documentos e acessos abaixo.",
          "itens": [
            "Contrato social.",
            "Telefone e e-mail da contabilidade atual.",
            "Três últimas folhas de pagamento.",
            "Fichas de registro dos funcionários.",
            "Certificado digital.",
            "Login do Empregador Web."
          ],
          // Cole a mensagem oficial entre as crases. As quebras de linha serão preservadas.
          "mensagem": `Para dar sequência, precisaremos dos seguintes documentos:

- Contrato social
- Contato da atual contabilidade (telefone e e-mail)
- Três últimas folhas de pagamento
- Fichas de registro dos colaboradores
- Login de acesso ao Empregador Web
- Certificado digital`
        },
        {
          "instrucao": "Agendar a reunião de onboarding com o cliente.",
          "mensagem": `Nosso próximo passo é agendarmos nossa reunião de onboarding, momento em que faremos a integração entre nossas empresas: (nome da empresa do cliente) e IZZI. A reunião será virtual, terá duração aproximada de uma hora e abordará os principais pontos da nossa parceria e os próximos passos.

Sugiro que a reunião aconteça no (dia da semana), (dia) de (mês), às
(horário).`
        },
      ],
      "alertas": [],
      "decisoes": [],
      "conclusao": "Participantes confirmados, documentos solicitados e reunião agendada.",
      "registros": "Tarefas e planilhas de acompanhamento.",
      "dependencias": [
        "whatsapp_grupo"
      ],
      "paralelo": [
        "contabilidade_anterior",
        "certificado_conferencia"
      ]
    },
    {
      "id": "tarefas_gestta",
      "numero": "1.8",
      "titulo": "Criar tarefas de entrada no Gestta",
      "grupo": "cadastro",
      "resumo": "Abrir as tarefas de entrada conforme a origem do cliente e conferir os departamentos envolvidos.",
      "sistema": "Gestta / Onvio Processos",
      "url_documentada": "https://onvio.com.br/login/#/",
      "rotulo_link": "Abrir Onvio",
      "fontes": [
        "rascunho_processo"
      ],
      "etiquetas": [
        "Condicional",
        "Tarefas"
      ],
      "pre": [
        "Cliente cadastrado e código de identificação disponível.",
        "Confirmar se o cliente foi constituído pela IZZI ou veio de outra contabilidade."
      ],
      "passos": [
        "Acessar o Gestta e clicar em “Nova tarefa” na barra lateral.",
        "Identificar a origem do cliente verificando se a empresa está em transição de outra contabilidade para a IZZI ou se foi constituída pela IZZI.",
        "Em cada tarefa, no campo “Cliente”, informar o código de identificação, selecionar a empresa e conferir os dados.",
        "Para cliente constituído na IZZI, selecionar o modelo “Processo de entrada - Criação do CNPJ na IZZI” e criar apenas uma tarefa.",
        "Para cliente em processo de transição, selecionar os modelos de entrada correspondentes e criar três tarefas separadas: uma para Fiscal, uma para DP e uma para CS.",
        "Salvar as tarefas e conferir se cada uma ficou vinculada ao cliente e ao departamento correto."
      ],
      "decisoes": [],
      "alertas": [],
      "conclusao": "Tarefas de entrada criadas e conferidas conforme a origem do cliente.",
      "registros": "Gestta / Onvio Processos e controles de acompanhamento.",
      "dependencias": [
        "cadastro_dominio"
      ],
      "paralelo": [
        "whatsapp_grupo"
      ]
    },
    {
      "id": "contabilidade_anterior",
      "numero": "1.9",
      "titulo": "Enviar solicitação à contabilidade anterior",
      "grupo": "cadastro",
      "resumo": "Enviar os e-mails padrão à contabilidade anterior conforme o escopo dos serviços do cliente.",
      "sistema": "E-mail corporativo",
      "fontes": [
        "contabilidade",
        "documentos"
      ],
      "etiquetas": [
        "Cliente / terceiro",
        "Alta prioridade"
      ],
      "pre": [
        "Contato da contabilidade anterior informado pelo cliente.",
        "Razão social e CNPJ da empresa cliente."
      ],
      "passos": [
        {
          "instrucao": "Usar o contato informado pelo cliente para pedir à contabilidade anterior o e-mail para solicitação de documentos.",
          "mensagem": `Bom dia/Boa tarde, (nome do escritório/responsável). Tudo bem?

Somos da IZZI Contabilidade, o novo escritório responsável pelas empresas do (Grupo de empresas que estão em processo de entrada). Neste primeiro momento, precisaremos solicitar alguns documentos e informações para dar andamento às demandas.

Poderia, por gentileza, nos informar o melhor e-mail para enviarmos essa solicitação?`
        },
        "Conferir o endereço de e-mail informado pela contabilidade anterior.",
        "Verificar se o escopo dos serviços do cliente é completo ou somente fiscal.",
        {
          "instrucao": "Selecionar os e-mails padrão conforme o escopo:",
          "itens": [
            "Escopo completo: Fiscal, DP e Societário.",
            "Escopo somente fiscal: Fiscal e Societário."
          ]
        },
        "Conferir cada e-mail por completo antes de enviar, incluindo destinatário, assunto, conteúdo e anexos.",
        "Enviar à contabilidade anterior os e-mails padrão selecionados e conferidos.",
        {
          "instrucao": "Solicitar à contabilidade atual do cliente os documentos por e-mail.",
          "pdfs": [
            {
              "rotulo": "Societário",
              "arquivo": "documentos/templates/societario.pdf"
            },
            {
              "rotulo": "DP",
              "arquivo": "documentos/templates/dp.pdf"
            },
            {
              "rotulo": "Contábil e fiscal",
              "arquivo": "documentos/templates/contabil-e-fiscal.pdf"
            }
          ]
        }
      ],
      "alertas": [
        "Não aguardar resposta da antiga contabilidade para iniciar atividades independentes."
      ],
      "conclusao": "E-mails padrão enviados conforme o escopo do cliente, após conferência integral; respostas e pendências acompanhadas.",
      "registros": "E-mail corporativo, pasta do cliente, tarefas e controles.",
      "dependencias": [
        "solicitar_documentos"
      ],
      "paralelo": [
        "certificado_conferencia",
        "whatsapp_grupo"
      ]
    },
    {
      "id": "concluir_cadastro_dominio",
      "numero": "1.10",
      "titulo": "Concluir cadastro na Domínio",
      "grupo": "cadastro",
      "resumo": "Cadastrar os sócios, informar o responsável legal e concluir o quadro societário conforme o contrato social.",
      "sistema": "Domínio e contrato social",
      "fontes": [],
      "etiquetas": [
        "Obrigatória",
        "Conferência"
      ],
      "objetivo": "Concluir o cadastro da empresa na Domínio com os sócios, o responsável legal e o quadro societário conferidos.",
      "pre": [
        "Empresa cadastrada na Domínio.",
        "Contrato social atualizado disponível para consulta.",
        "Nome completo, CPF e UF de cada sócio disponíveis."
      ],
      "passos": [
        "Abrir o contrato social em uma segunda tela e mantê-lo aberto para consulta.",
        "Acessar a Domínio e, no menu “Controle”, abrir “Sócios”.",
        "Clicar em “Novo” e preencher o CPF, o nome completo e a UF do sócio. Conferir os dados no contrato social.",
        "Clicar em “Gravar”. Repetir o cadastro para cada sócio e, ao terminar, fechar a aba “Sócios”.",
        "No menu “Controle”, abrir “Empresas” e selecionar o cadastro da empresa.",
        "Em “Responsável Legal”, informar o CPF do responsável indicado no contrato social e importar os dados.",
        "Abrir “Quadro Societário” e clicar em “Incluir”.",
        "Informar a data de emissão do contrato social e o valor total do capital social apresentado no contrato.",
        "Clicar em “Incluir” no canto inferior direito para adicionar um sócio ao quadro societário.",
        "Informar o CPF do sócio e o valor do “Capital Integralizado”. No campo “Participação”, informar o percentual do sócio conforme o contrato social.",
        "Repetir a inclusão para cada sócio. Conferir se os percentuais somam 100% e se os valores integralizados correspondem ao contrato social.",
        "Incluir a inscrição estadual do CNPJ conforme a Secretaria de Fazenda da UF.",
        "Clicar em “Gravar” e conferir se as informações foram salvas."
      ],
      "conclusao": "Todos os sócios cadastrados, responsável legal informado e quadro societário salvo com percentuais e valores conferidos conforme o contrato social.",
      "registros": "Cadastros de Sócios e Empresas e Quadro Societário gravados na Domínio.",
      "dependencias": [
        "cadastro_dominio"
      ],
      "paralelo": []
    },
    {
      "id": "certificado_conferencia",
      "numero": "2.1",
      "titulo": "Localizar e salvar o certificado digital da empresa",
      "grupo": "acessos",
      "resumo": "Identificar se a IZZI possui certificado utilizável antes de executar procurações.",
      "sistema": "Documentação interna / Slack / Jornada do Cliente",
      "fontes": [
        "certificado"
      ],
      "etiquetas": [
        "Decisão",
        "Conferência"
      ],
      "pre": [
        "Cliente cadastrado; acesso autorizado à documentação."
      ],
      "passos": [
        "Consultar a documentação no sistema da IZZI para verificar se já possuímos o certificado digital da empresa.",
        "Caso o certificado não esteja no sistema, consultar o Slack e o Messenger.",
        {
          "instrucao": "Verificar nesses canais se o certificado digital foi enviado e seguir a orientação correspondente:",
          "itens": [
            "Se encontrar o certificado, salvá-lo na pasta do CS no Drive.",
            "Se não encontrar o certificado, solicitá-lo ao cliente e, após o recebimento, salvá-lo na pasta do CS no Drive."
          ]
        }
      ],
      "decisoes": [
        "Se RFB/DET aguardarem autenticação gov.br, adiantar SEFAZ/Agência Net para clientes do DF e Conectividade Social, quando aplicável e autorizada."
      ],
      "alertas": [],
      "conclusao": "Certificado conferido, status atualizado e pendências documentadas; nenhum dado sensível incluído no painel.",
      "registros": "Jornada do Cliente, registro da pendência e repositório autorizado.",
      "dependencias": [
        "cadastro_dominio"
      ],
      "paralelo": [
        "contabilidade_anterior",
        "solicitar_documentos"
      ]
    },
    {
      "id": "certificado_instalacao",
      "numero": "2.2",
      "titulo": "Instalar certificado digital no computador",
      "grupo": "acessos",
      "resumo": "Orientação para importação local do certificado em ambiente autorizado.",
      "sistema": "Sistema operacional / gerenciador de certificados",
      "fontes": [
        "instalacao"
      ],
      "etiquetas": [
        "Condicional",
        "Atenção"
      ],
      "pre": [
        "Arquivo de certificado válido e senha obtida por canal autorizado.",
        "Colaborador e equipamento autorizados para o uso do certificado."
      ],
      "passos": [
        "Abrir o arquivo do certificado digital.",
        "Clicar em “Avançar”.",
        "No campo “Nome do arquivo”, localizar a senha de instalação informada no nome do arquivo e copiá-la.",
        "Colar a senha no campo “Senha”.",
        {
          "instrucao": "Marcar as seguintes opções de importação:",
          "itens": [
            "“Habilitar proteção de chaves privadas fortes. Se habilitar essa opção, você será avisado sempre que a chave privada for usada por um aplicativo.”",
            "“Proteger a chave privada usando a segurança virtualizada (Não exportável).”"
          ]
        },
        "Clicar em “Avançar” e, na tela seguinte, clicar novamente em “Avançar”.",
        "Clicar em “Concluir” e permitir a instalação."
      ],
      "alertas": [
      ],
      "conclusao": "Instalação finalizada no ambiente autorizado e certificado disponível.",
      "dependencias": [
        "certificado_conferencia"
      ],
      "paralelo": []
    },
    {
      "id": "certificado_validade",
      "numero": "2.3",
      "titulo": "Verificar a validade do certificado digital",
      "grupo": "acessos",
      "resumo": "Conferir o prazo de validade do certificado instalado e confirmar se pertence ao CNPJ do cliente.",
      "sistema": "Windows / Opções da Internet",
      "fontes": ["certificado"],
      "etiquetas": ["Conferência"],
      "pre": [
        "Certificado digital instalado no computador.",
        "Cartão CNPJ do cliente disponível para conferência."
      ],
      "passos": [
        "Pressionar a tecla Windows no teclado.",
        "Digitar “Opções da Internet” na pesquisa.",
        "Clicar em “Opções da Internet” para abrir a janela.",
        "Selecionar a aba “Conteúdo”.",
        "Clicar no botão “Certificados”.",
        "Na janela aberta, localizar o certificado digital da empresa do cliente na lista.",
        "Conferir a coluna “Data de validade” do certificado selecionado.",
        "Dar dois cliques no certificado para abrir suas informações.",
      ],
      "alertas": [
        "Se o certificado estiver vencido ou pertencer a outro CNPJ, solicitar a regularização ao responsável (Paralegal)."
      ],
      "conclusao": "Período de validade conferido e CNPJ do certificado confirmado como pertencente ao cliente, ou pendência registrada para regularização.",
      "dependencias": ["certificado_instalacao"],
      "paralelo": []
    },
    {
      "id": "procuracao_rfb",
      "numero": "3.1",
      "titulo": "e-CAC - cadastrar e aceitar procuração RFB",
      "grupo": "procuracoes",
      "resumo": "Autorizar acesso da IZZI na Receita Federal e validar o aceite usando o certificado da IZZI.",
      "sistema": "e-CAC / gov.br / Assinador Serpro",
      "fontes": [
        "rfb",
        "gov"
      ],
      "etiquetas": [
        "Conferência",
        "Procuração"
      ],
      "pre": [
        "Certificado digital válido do cliente.",
        "CNPJ da IZZI: 30.182.037/0001-49.",
        "Certificado digital da IZZI para a etapa de aceite."
      ],
      "passos": [
        "Em janela anônima, acessar o e-CAC pelo portal oficial.",
        "Clicar em “Entrar com gov.br” e, em seguida, em “Seu certificado digital”. Selecionar o certificado digital do cliente.",
        "Abrir “Autorizações de Acesso (Procurações)” e selecionar “Minhas Autorizações de Acesso”.",
        "Realizar a autenticação adicional do gov.br somente se o portal solicitar. Se a autenticação exigir um código de acesso, solicitá-lo ao cliente.",
        "Verificar se já existe uma autorização em nome da IZZI e conferir sua validade.",
        "Se já existir uma autorização em nome da IZZI e o prazo original de validade for diferente de cinco anos, revogá-la.",
        "Se for necessário cadastrar uma nova autorização, clicar em “Nova Autorização”.",
        "No campo “Pessoa Autorizada”, informar o CNPJ da IZZI.",
        "Informar a data de vencimento correspondente a cinco anos a partir da data do cadastro.",
        "Em “Serviços Autorizados”, selecionar “Todos” e clicar em “Avançar”.",
        "Revisar os dados e selecionar “Assinar”.",
        "Usar o certificado digital do cliente no Assinador Serpro quando solicitado.",
        "Verificar se o portal exibe a mensagem “Autorização registrada com sucesso!”.",
        "Encerrar a sessão do cliente. Em uma nova janela anônima, acessar o e-CAC com o certificado digital da IZZI.",
        "Em “Minhas Autorizações de Acesso”, abrir “Recebidas”, localizar a procuração do cliente e clicar em “Validar” e depois em “Confirmar”.",
        "Conferir o aceite da autorização e a data de validade. Em seguida, marcar a procuração como “OK” na Jornada do Cliente."
      ],
      "decisoes": [
        "Se já existir uma autorização válida em nome da IZZI com prazo original de cinco anos, conferir o procurador, os poderes e a data de vencimento antes de seguir para o aceite."
      ],
      "alertas": [],
      "conclusao": "Autorização validada pela IZZI, data de validade conferida e status atualizado na Jornada do Cliente.",
      "registros": "Minhas Autorizações de Acesso no e-CAC e planilha Jornada do Cliente.",
      "dependencias": [
        "certificado_conferencia"
      ],
      "paralelo": [
        "procuracao_det"
      ],
      "url_documentada": "https://cav.receita.fazenda.gov.br/autenticacao/login"
    },
    {
      "id": "procuracao_det",
      "numero": "3.2",
      "titulo": "SPE - cadastrar procuração DET/FGTS",
      "grupo": "procuracoes",
      "resumo": "Criar e assinar a procuração trabalhista, incluindo os poderes previstos.",
      "sistema": "SPE / gov.br / Assinador Serpro",
      "fontes": [
        "det",
        "gov"
      ],
      "etiquetas": [
        "Procuração",
        "Atenção"
      ],
      "pre": [
        "Certificado válido do cliente.",
        "CNPJ da IZZI: 30.182.037/0001-49.",
        "E-mail do DP: dp@izzicontabil.com.br."
      ],
      "passos": [
        "Em janela anônima, acessar o Sistema de Procurações Eletrônicas (SPE) no portal oficial.",
        "Entrar com gov.br, clicar em “Seu certificado digital” e selecionar o certificado digital do cliente.",
        "Em “Definir Perfil”, selecionar “Meu Perfil” e confirmar.",
        "Clicar em “Criar Procuração”.",
        "Confirmar o e-mail do cliente cadastrado no sistema.",
        "Em “Informe os dados do Outorgado”, selecionar “CNPJ” e informar o número 30.182.037/0001-49, correspondente à IZZI.",
        "Informar e confirmar o e-mail do DP (dp@izzicontabil.com.br).",
        "Selecionar todos os poderes do DET, do FGTS Digital e do Processo Eletrônico Administrativo Trabalhista. No FGTS Digital, conferir se “Bloqueio e Estorno”, “Parcelamento” e “Gestão do Histórico” estão selecionados.",
        "No campo “Data Final”, informar a data correspondente a cinco anos contados a partir de ontem.",
        { "critico": true, "instrucao": "Clicar em “Avançar”, conferir os dados da procuração e selecionar “Assinar”." },
        { "critico": true, "instrucao": "Na janela que abrir, clicar em “Permitir”." },
        { "critico": true, "instrucao": "Na faixa vermelha de aviso, clicar no link azul “aqui”." },
        { "critico": true, "instrucao": "Na nova página, clicar em “endereço com certificado do Assinador Serpro”." },
        { "critico": true, "instrucao": "Selecionar “Avançadas” e clicar em “Ir para 127.0.0.1 (não seguro)”." },
        "Voltar à janela do SPE e clicar novamente em “Assinar”.",
        "Na janela de seleção, escolher o certificado digital do cliente e clicar em “Selecionar”.",
        "Confirmar que a assinatura foi concluída e baixar a procuração.",
        "Renomear o arquivo seguindo o padrão “Procuração DET - nome do cliente” e salvá-lo no Drive do sistema IZZI."
      ],
      "alertas": [],
      "conclusao": "Procuração assinada, baixada e salva no Drive do sistema IZZI.",
      "registros": "Procuração DET/FGTS salva no Drive do sistema IZZI.",
      "dependencias": [
        "certificado_conferencia"
      ],
      "paralelo": [
        "procuracao_rfb"
      ],
      "url_documentada": "https://spe.sistema.gov.br/login?r=%2Fprocuracao"
    },
    {
      "id": "procuracao_sefaz",
      "numero": "3.3",
      "titulo": "Agência Net / SEFAZ - procuração para cliente do DF",
      "grupo": "procuracoes",
      "resumo": "Conceder poderes fiscais pelo portal Agência Net para clientes do Distrito Federal.",
      "sistema": "Agência Net / SEFAZ-DF",
      "fontes": [
        "sefaz"
      ],
      "etiquetas": [
        "Condicional",
        "Procuração"
      ],
      "pre": [
        "Cliente do Distrito Federal e CF/DF disponível.",
        "Certificado digital válido e autorizado para o CNPJ do cliente.",
        "Dados cadastrais da IZZI para a procuradora."
      ],
      "passos": [
        "Confirmar que o cliente está no Distrito Federal, pois este POP se aplica apenas ao DF.",
        "Consultar o CF/DF do cliente no serviço de consulta e conferir se está vinculado ao CNPJ correto.",
        "Em navegação anônima, acessar o portal Agência Net da SEFAZ-DF com o certificado digital do cliente.",
        "Clicar em “Serviços” → “Procuração Eletrônica” → “Cadastrar Procuração Eletrônica”.",
        "Em “Tipo da Procuração”, selecionar “Para terceiros”.",
        "Informar o CF/DF no portal Agência Net e clicar em “Consultar”.",
        "Informar o telefone do cliente ou da IZZI e conferir o número antes de avançar.",
        "Na etapa seguinte, preencher os dados da IZZI como procuradora. Conferir o CNPJ, o CRC, a razão social, o endereço, o bairro, a cidade, a UF, o CEP, o telefone e o e-mail.",
        "Selecionar todos os poderes autorizados.",
        "Selecionar a opção de validade “Indeterminada”.",
        "Conferir os dados e salvar a procuração. Quando o portal solicitar, permitir a abertura do pop-up e salvar novamente.",
        "Baixar a procuração e renomear o arquivo conforme o padrão “Procuração SEFAZ - Nome do Cliente”.",
        "Salvar a procuração no Drive do sistema IZZI."
      ],
      "alertas": [
        "Para empresas de fora do Distrito Federal, não é necessário emitir procuração SEFAZ-DF."
      ],
      "conclusao": "Procuração gerada e salva no Drive do sistema IZZI.",
      "registros": "Procuração SEFAZ-DF salva no Drive do sistema IZZI.",
      "dependencias": [
        "certificado_conferencia"
      ],
      "paralelo": [
        "procuracao_conectividade"
      ],
      "url_documentada": "https://www2.agencianet.fazenda.df.gov.br/"
    },
    {
      "id": "procuracao_conectividade",
      "numero": "3.4",
      "titulo": "Conectividade Social ICP V2 - registrar e outorgar",
      "grupo": "procuracoes",
      "resumo": "Registrar certificado quando necessário e criar procuração para a equipe de DP.",
      "sistema": "Conectividade Social ICP V2",
      "fontes": [
        "conectividade"
      ],
      "etiquetas": [
        "Procuração",
        "Condicional"
      ],
      "pre": [
        "Certificado válido do CNPJ do cliente.",
        "CNPJ da IZZI: 30.182.037/0001-49."
      ],
      "passos": [
        "Em janela anônima, acessar o portal Conectividade Social da CAIXA.",
        "Clicar em “Acesse o Conectividade Social ICP V2”.",
        "Clicar em “Registro” → “Registrar Certificado”.",
        "Selecionar o certificado da empresa e o perfil “Empresa”.",
        "Aceitar o contrato de registro e as confirmações necessárias; baixar o comprovante.",
        "Renomear o registro para “Registro Conectividade Social - Nome do Cliente” e arquivar no local definido no POP.",
        "Voltar à página inicial ou abrir nova sessão para a procuração.",
        "Clicar em “Procuração” → “Outorgar”.",
        "Conferir os dados da empresa; em “Tipo Inscrição”, selecionar CNPJ e informar 30.182.037/0001-49.",
        "Conferir os dados da IZZI, selecionar os serviços autorizados (POP indica “Adicionar todos”).",
        "Em “Serviços Selecionados”, conferir as opções e avançar.",
        "Aceitar o termo de procuração e confirmar os dados das duas empresas.",
        "Confirmar as mensagens do sistema, baixar a procuração e renomeá-la “Conectividade Social - Nome do Cliente”.",
        "Arquivar, verificar o documento e atualizar o status da atividade."
      ],
      "decisoes": [
        "Se o portal indicar que o certificado já está registrado, não repetir o registro: seguir para a outorga."
      ],
      "alertas": [
        "Conforme o POP, a procuração é realizada mesmo que ainda não haja folha ativa, em preparação para contratações futuras."
      ],
      "conclusao": "Procuração concluída, baixada e arquivada; confirmação registrada.",
      "registros": "Documentação Base → Receita Federal (RFB) → pasta do cliente (conforme PDF original).",
      "dependencias": [
        "certificado_conferencia"
      ],
      "paralelo": [
        "procuracao_sefaz"
      ],
      "url_documentada": "https://www.caixa.gov.br/empresa/conectividade-social/Paginas/default.aspx"
    },
    {
      "id": "procuracao_fapweb",
      "numero": "3.5",
      "titulo": "FapWeb - criar procuração eletrônica",
      "grupo": "procuracoes",
      "resumo": "Vincular a empresa no gov.br e conceder à IZZI acesso ao FAP do cliente.",
      "objetivo": "Permitir que a IZZI consulte e gerencie as informações do Fator Acidentário de Prevenção (FAP) do cliente sem precisar usar o certificado digital da empresa a cada acesso.",
      "sistema": "FapWeb",
      "fontes": [
        "certificado",
        "gov"
      ],
      "etiquetas": [
        "Procuração"
      ],
      "responsaveis": [
        "Analistas, assistentes e estagiários de CS."
      ],
      "ferramentas": [
        "Gestta Messenger",
        "Planilha “FapWeb”",
        "Site do FAP"
      ],
      "pre": [
        "Certificado digital válido do cliente, disponível para autenticação.",
        "Raiz do CNPJ da IZZI (oito primeiros dígitos) — 30182037."
      ],
      "passos": [
        "Baixar o certificado digital do cliente e conferir o CNPJ e a validade.",
        {
          "instrucao": "Em uma janela anônima, acessar o",
          "url": "https://empresas.acesso.gov.br/",
          "rotulo": "Vincular e-CNPJ"
        },
        "Entrar com o certificado digital do cliente.",
        "Clicar em “Vincular empresa do e-CNPJ”.",
        "Conferir a empresa e clicar em “Vincular”.",
        {
          "instrucao": "Em uma nova guia da mesma janela anônima, abrir a página do FAP:",
          "url": "https://www.gov.br/previdencia/pt-br/assuntos/previdencia-social/saude-e-seguranca-do-trabalhador/fap",
          "rotulo": "Abrir página do FAP"
        },
        "Rolar a página até encontrar “Acesse o FAP”.",
        "Clicar em “Acesse o FAP”.",
        "Selecionar “Entrar com gov.br”.",
        "Autenticar-se com o certificado digital do cliente.",
        "Abrir “Procurações Eletrônicas”.",
        "Clicar em “+ Incluir procuração”.",
        "Em “Tipo de procuração”, selecionar “Concessão de acesso”.",
        "Em “CNPJ Raiz do Outorgante”, selecionar a empresa do cliente vinculada no gov.br.",
        "Em “CNPJ Raiz do Outorgado”, informar a raiz do CNPJ da IZZI (30182037).",
        "Em “Data de início”, informar a data de hoje. Em “Data de fim”, informar a data correspondente daqui a cinco anos.",
        "Revisar os CNPJs e a vigência, clicar em “Salvar” e conferir se a procuração aparece na lista."
      ],
      "decisoes": [
        "Se a empresa já estiver vinculada, conferir o CNPJ e seguir para o passo 6.",
        "Se a empresa não aparecer como outorgante, conferir o certificado e o vínculo no gov.br. Se o problema persistir, registrar a mensagem na planilha “FapWeb” e manter a atividade pendente."
      ],
      "alertas": [
        "O cliente concede o acesso (outorgante) e a IZZI recebe o acesso (outorgada). Confira os dois campos antes de salvar."
      ],
      "conclusao": "Procuração listada no FapWeb com o cliente como outorgante, a IZZI como outorgada e a vigência conferida.",
      "registros": "Atualizar a planilha “FapWeb” com o status e as datas de início e fim da procuração.",
      "dependencias": [
        "certificado_conferencia"
      ]
    },
    {
      "id": "empregador_web_cadastrar_gestor",
      "numero": "4.1",
      "titulo": "Empregador Web - cadastrar gestor",
      "grupo": "empregador",
      "resumo": "Cadastrar e confirmar o acesso do gestor ao Empregador Web.",
      "sistema": "Empregador Web / Notion",
      "fontes": [
        "empregador"
      ],
      "etiquetas": [
        "Condicional",
        "Conferência",
        "Cliente / terceiro"
      ],
      "pre": [
        "Confirmar com o DP que o Empregador Web se aplica ao cliente; a existência de funcionários é o gatilho informado pela equipe.",
        "E-mail do cliente autorizado para o cadastro e certificado digital válido da empresa."
      ],
      "passos": [
        "Solicitar ao cliente o e-mail que será usado no cadastro do Empregador Web.",
        "Acessar o Empregador Web e clicar em “Cadastrar Gestor”.",
        "Cadastrar o acesso no portal com o e-mail informado. Solicitar ao cliente a senha de acesso enviada pelo portal ao e-mail cadastrado.",
        "Concluir a confirmação do cadastro com a senha recebida.",
        "Incluir o login e a senha de acesso no Notion, conforme a política interna de armazenamento de credenciais."
      ],
      "decisoes": [
        "Se o cadastro anterior impedir o acesso e não for possível recuperar as credenciais, seguir o procedimento de reset pelo Portal do Cidadão."
      ],
      "alertas": [
        "Se o cliente não tiver funcionários, não será necessário realizar os procedimentos do Empregador Web."
      ],
      "conclusao": "Cadastro do gestor confirmado no Empregador Web e credenciais registradas no Notion conforme a política interna.",
      "registros": "Cadastro no Empregador Web e registro de acesso no Notion.",
      "dependencias": [
        "certificado_conferencia"
      ],
      "paralelo": [
      ]
    },
    {
      "id": "empregador_web",
      "numero": "4.2",
      "titulo": "Empregador Web - realizar procuração e consulta",
      "grupo": "empregador",
      "resumo": "Cadastrar a procuração da IZZI e confirmar o registro na consulta do Empregador Web.",
      "sistema": "Empregador Web",
      "fontes": [
        "empregador"
      ],
      "etiquetas": [
        "Condicional",
        "Conferência",
        "Cliente / terceiro"
      ],
      "pre": [
        "Cadastro do gestor concluído, com login e senha disponíveis.",
        "Certificado digital válido da empresa do cliente."
      ],
      "passos": [
        "Acessar o Empregador Web e, em “Opções de Acesso”, escolher “Com Certificado Digital”.",
        "Selecionar o certificado digital da empresa do cliente e entrar com o login e a senha correspondentes.",
        "Após entrar, clicar no CNPJ da empresa exibido abaixo de “Inscrição”.",
        "Abrir “Administração” → “Manter Procuração” → “Cadastrar Procuração” → “Pessoa Jurídica”.",
        "Informar o CNPJ da IZZI, 30.182.037/0001-49, e clicar em “Cadastrar Procuração”.",
        "Para confirmar, abrir “Administração” → “Manter Procuração” → “Consultar Procuração”.",
        "Escolher “PJ”, selecionar o tipo de inscrição “CNPJ” e consultar a procuração cadastrada.",
        "Conferir se a IZZI aparece como procuradora, registrar a evidência e atualizar os controles."
      ],
      "decisoes": [
        "Se o cadastro anterior impedir o acesso e não for possível recuperar as credenciais, seguir o procedimento de reset pelo Portal do Cidadão.",
        "Se a empresa não possui funcionários, confirmar com o DP antes de marcar a atividade como “Não se aplica”."
      ],
      "alertas": [
        "Usar o canal e a política interna aprovados para credenciais; não registrar senha nem código temporário em planilhas ou em texto aberto."
      ],
      "conclusao": "Procuração da IZZI cadastrada e localizada na consulta do Empregador Web, com evidência registrada e controles atualizados.",
      "registros": "Jornada, Base Unificada, Notion (somente status/referência segura) e evidência da procuração.",
      "dependencias": [
        "certificado_conferencia"
      ],
      "paralelo": [
      ]
    },
    {
      "id": "reset_empregador_dataprev",
      "numero": "4.3",
      "titulo": "Empregador Web - reset pelo Portal do Cidadão",
      "grupo": "empregador",
      "resumo": "Solicitar a desabilitação do cadastro anterior e acompanhar o pedido em “Meus Pedidos”.",
      "sistema": "Portal do Cidadão / Dataprev",
      "fontes": [
        "rascunho_processo"
      ],
      "etiquetas": [
        "Exceção",
        "Cliente / terceiro"
      ],
      "pre": [
        "Contrato social",
        "CRC da Ana",
        "Documento do responsável legal do CNPJ (CNH ou RG)",
        "Cartão CNPJ",
        "Certificado digital válido da IZZI"
      ],
      "passos": [
        "Solicitar o documento de identificação do responsável legal (CNH/CPF).",
        "Pegar o contrato social da empresa no sistema IZZI.",
        "Obter o CRC da Ana e a procuração da IZZI; se necessário, acessar o e-CAC com o certificado da IZZI para baixar essa procuração.",
        "Acessar o Portal do Cidadão e abrir “Empregador Web — Atendimento à distância”; clicar em “Avançar”.",
        "Em “Dados Adicionais”, marcar “Você é procurador?” como “Sim”.",
        "Em “Documento de identificação do outorgado”, informar ou anexar o CRC da Ana conforme o campo apresentado.",
        "No campo “Procuração”, anexar a procuração do CNPJ do cliente obtida no e-CAC da IZZI.",
        "Em “Para qual serviço você deseja atendimento?”, selecionar “Desabilitar cadastro de empresa”.",
        "Ler a declaração e preenchê-la com o texto solicitado pelo portal, conferindo os dados antes de prosseguir.",
        "Em “Número de inscrição do empregador”, informar o CNPJ do cliente.",
        "Em “Anexos”, incluir o contrato social e o documento de identificação do responsável pelo cliente nos campos correspondentes.",
        "Clicar em “Avançar”; selecionar a UF do CNPJ do cliente e a unidade de atendimento adequada.",
        "Revisar dados, documentos e anexos; declarar ciência e concordância e concluir a solicitação.",
        "Abrir “Meus Pedidos” e confirmar que a solicitação foi registrada e está em análise.",
        "Verificar o andamento ainda no mesmo dia e manter o acompanhamento até a decisão. Se o pedido for negado, conferir o motivo e os documentos antes de reenviar.",
        "Após a desabilitação aprovada, realizar o novo cadastro no Empregador Web e registrar o resultado."
      ],
      "alertas": [
        "É necessário conferir ainda no mesmo dia, no Portal do Cidadão, se a solicitação de reset foi autorizada.",
        "Conferir a função exata dos campos de identificação e anexos na tela atual antes do envio; o rascunho não inclui capturas de tela."
      ],
      "conclusao": "Pedido de reset registrado e acompanhado em “Meus Pedidos”; após aprovação, novo cadastro concluído.",
      "registros": "Protocolo e situação em “Meus Pedidos”, anexos autorizados e controles internos.",
      "dependencias": [
        "empregador_web"
      ],
      "paralelo": [
      ],
      "url_documentada": "https://portalcidadao.dataprev.gov.br/#/trabalho",
      "decisoes": []
    },
    {
      "id": "conferencia_final",
      "numero": "5.1",
      "titulo": "Conferir o onboarding e concluir o acompanhamento",
      "grupo": "conferencia",
      "resumo": "Revisar cadastro, procurações, comunicação, evidências e atividades condicionais.",
      "sistema": "Domínio / Notion / Jornada / Base Unificada",
      "fontes": [
        "dominio",
        "jornada",
        "pendencias",
        "empregador"
      ],
      "etiquetas": [
        "Conferência",
        "Encerramento"
      ],
      "pre": [
        "Atividades aplicáveis executadas e evidências disponíveis."
      ],
      "passos": [
        "Conferir o cadastro e o código da empresa na Domínio.",
        "Conferir as planilhas Jornada do Cliente e Base Unificada.",
        "Conferir o cadastro no Notion e as tarefas no Gestta.",
        "Conferir o grupo do cliente e os documentos recebidos.",
        "Conferir os e-mails enviados e recebidos, inclusive os da contabilidade anterior, quando aplicável.",
        "Conferir na agenda a data e o horário do onboarding.",
        "Confirmar se o onboarding foi realizado ou se ainda está pendente.",
        "Conferir as pendências antes de encerrar a entrada do cliente."
      ],
      "conclusao": "Processo conferido e apto a encerramento, ou pendências mantidas abertas com responsável e motivo.",
      "registros": "Jornada do Cliente, Base Unificada, Notion e tarefas internas.",
      "dependencias": [
        "Base_unificada",
        "notion_cadastro",
        "solicitar_documentos",
        "certificado_conferencia"
      ],
      "paralelo": []
    }
  ],
  "fontes": [
    {
      "id": "dominio",
      "titulo": "Davi-POP - Cadastro de Novos Clientes na Domínio",
      "arquivo": "Davi-POP - Cadastro de Novos Clientes na Domínio.pdf",
      "categoria": "Cadastro",
      "paginas": [
        {
          "numero": 1,
          "texto": "POP - PROCEDIMENTO OPERACIONAL PADRÃO\nPOP 01 - Cadastro de Novos Clientes na Domínio\nObjetivo\nConduzir o cadastro de novos clientes da IZZI no sistema Domínio, garantindo o registro correto dos\ndados da empresa, das competências e das funcionalidades utilizadas pela equipe.\n1. Responsáveis\n•   Analistas de CS\n •   Assistentes de CS\n \n2. Ferramentas Utilizadas\n•   Comunicação de Entrada no canal \"processos de novos clientes\" do Slack\n •   Informações cadastrais e CNPJ do cliente\n •   Acesso ao sistema Domínio\n •   Acesso à ferramenta \"Consultar CNPJ\"\n \n3. Cadastro do Novo Cliente na Domínio\nGatilho: Recebimento da Comunicação de Entrada no Slack e disponibilidade das informações\nnecessárias para o cadastro.\n3.1: Identificar a Comunicação de Entrada no canal \"processos de novos clientes\" do Slack e\nconferir as informações recebidas.\n3.2: Abrir o sistema Domínio no navegador.\n3.3: Na barra superior de opções, clicar em \"Controle\" e, em seguida, em \"Empresas\".\n3.4: Na barra inferior de opções, clicar em \"Novo\" para iniciar o cadastro da empresa.\n3.5: Preencher o CNPJ do cliente e realizar a autorização da RFB solicitada durante o cadastro.\n61 98551‐7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br"
        },
        {
          "numero": 2,
          "texto": "3.6: No campo de identificação da empresa, adotar o padrão de nome \"(código) | Nome da\nempresa\", utilizando o código correspondente ao cadastro no Domínio.\n3.7: Acessar a ferramenta \"Consultar CNPJ\" e conferir as informações cadastrais da empresa,\ninclusive a data de competência necessária para o registro.\n3.8: Incluir no cadastro a data de competência da empresa e a data de competência de início da\nparceria com a IZZI, conforme as informações disponíveis.\n3.9: Após preencher os dados e gravar o cadastro, acessar a opção \"Registro Contábil\".\n3.10: Em \"Registro Contábil\", marcar as seguintes opções: \"Folha\", \"Escrita Fiscal\",\n\"Contabilidade\" e \"Registro\".\n3.11: Na opção \"Onvio\", marcar \"Portal do Cliente\".\n3.12: Conferir os campos e as opções selecionadas e garantir que as informações tenham sido\nsalvas corretamente.\n4. Conferência e Continuidade do Processo\n4.1: Verificar se CNPJ, nome da empresa, código Domínio e competências foram preenchidos de\nacordo com os dados do cliente.\n4.2: Confirmar a seleção de Folha, Escrita Fiscal, Contabilidade, Registro e Portal do Cliente.\n4.3: Após o cadastro, prosseguir com a atualização das planilhas \"Jornada do Cliente\" (Fiscal, DP\ne Paralegal), \"Base Unificada\" e da Base de Clientes no Notion, seguindo os procedimentos\ncorrespondentes.\n5. Regras e Observações\n •   Manter o padrão de identificação \"(código) | Nome da empresa\" em todos os novos cadastros.\n •   Distinguir a competência da empresa da competência referente ao início dos serviços prestados\n pela IZZI.\n•   Se houver informação ausente ou divergente, confirmar com o responsável antes de concluir o\n cadastro.\n•   Concluir a etapa somente após conferir o registro da empresa e as opções obrigatórias.\n \n61 98551‐7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br"
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/Davi-POP%20-%20Cadastro%20de%20Novos%20Clientes%20na%20Dom%C3%ADnio.pdf"
    },
    {
      "id": "jornada",
      "titulo": "Davi-POP - Atualização da Jornada do Cliente e Base Unificada",
      "arquivo": "Davi-POP - Atualização da Jornada do Cliente e Base Unificada.pdf",
      "categoria": "Cadastro",
      "paginas": [
        {
          "numero": 1,
          "texto": "POP - PROCEDIMENTO OPERACIONAL PADRÃO\nPOP 02 - Atualização da Jornada do Cliente e Base Unificada\nObjetivo\nOrientar a atualização dos controles \"Jornada do Cliente\" e \"Base Unificada\" após o cadastro do\nnovo cliente na Domínio, garantindo a consistência das informações e o registro do andamento das\natividades.\n1. Responsáveis\n•   Analistas de CS\n •   Assistentes de CS\n \n2. Ferramentas Utilizadas\n•   Comunicação de Entrada do cliente no Slack\n •   Cadastro do cliente no sistema Domínio e código de identificação\n •   Ferramenta \"Consultar CNPJ\" e dados cadastrais da empresa\n •   Planilhas \"Jornada do Cliente\" e \"Base Unificada\"\n \n3. Atualização das Planilhas\nGatilho: Conclusão do cadastro do novo cliente na Domínio e disponibilidade das informações\nrecebidas na Comunicação de Entrada.\n3.1: Confirmar o cadastro do cliente na Domínio e identificar o código atribuído à empresa.\n3.2: Conferir os dados na Comunicação de Entrada no Slack e verificar as informações da\nempresa na ferramenta \"Consultar CNPJ\".\n3.3: Abrir a planilha \"Jornada do Cliente\" e localizar a empresa. Caso ainda não exista, incluir o\nnovo cliente conforme o padrão já utilizado na planilha.\n3.4: Atualizar os registros da Jornada do Cliente para as equipes Fiscal, Departamento Pessoal\n(DP) e Paralegal, de acordo com as informações disponíveis para cada área.\n61 98551‐7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br"
        },
        {
          "numero": 2,
          "texto": "3.5: Preencher os campos aplicáveis conforme o padrão das planilhas, sem presumir informações\nque ainda não tenham sido confirmadas.\n3.6: Abrir a planilha \"Base Unificada\" e localizar o cliente. Caso não exista, incluir o novo registro\ncom os dados conferidos e o código da Domínio.\n3.7: Conferir a consistência das informações nas duas planilhas, especialmente a identificação da\nempresa e o início do atendimento pela IZZI.\n3.8: Ao concluir uma atividade, atualizar seu status de \"Pendente\" para \"OK\" nos controles em que\nessa marcação existir.\n3.9: Quando uma atividade depender de resposta ou documentação do cliente, manter a pendência\nidentificada e registrar o impedimento nas tarefas, quando aplicável.\n3.10: Prosseguir com o cadastro ou atualização na Base de Clientes do Notion, seguindo o POP\ncorrespondente.\n4. Conferência e Continuidade do Processo\n4.1: Verificar se o cliente consta na Jornada do Cliente (Fiscal, DP e Paralegal) e na Base\nUnificada.\n4.2: Confirmar a compatibilidade dos dados com a Domínio, o \"Consultar CNPJ\" e a Comunicação\nde Entrada.\n4.3: Garantir que as tarefas executadas estejam assinaladas como concluídas e as demais\npermaneçam identificadas como pendentes.\n5. Regras e Observações\n •   Atualizar as planilhas após o cadastro inicial do cliente na Domínio.\n •   Não marcar uma atividade como \"OK\" antes de sua efetiva conclusão.\n •   Confirmar informações ausentes ou divergentes com o responsável, sem preencher campos por\n suposição.\n•   Manter os controles atualizados durante a entrada do cliente, inclusive quando houver\n pendências e impedimentos.\n•   O cadastro detalhado no Notion segue o POP \"Cadastro na Base de Clientes do Notion\".\n \n61 98551‐7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br"
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/Davi-POP%20-%20Atualiza%C3%A7%C3%A3o%20da%20Jornada%20do%20Cliente%20e%20Base%20Unificada.pdf"
    },
    {
      "id": "notion",
      "titulo": "POP – Cadastro na Base de Clientes do Notion",
      "arquivo": "POP – Cadastro na Base de Clientes do Notion.pdf",
      "categoria": "Cadastro",
      "paginas": [
        {
          "numero": 1,
          "texto": " \n \nPOP - PROCEDIMENTO OPERACIONAL PADRÃO \n \nPOP – Cadastro na Base de Clientes do Notion \nObjetivo \nConduzir à criação de cadastro de novos clientes na Base de Clientes da ferramenta Notion \n \n1. Responsáveis \n● Analistas de CS \n● Assistentes de CS \n \n2. Ferramentas Utilizadas \n● Cartão CNPJ do cliente \n● Dados informados na Comunicação de Entrada no Slack \n● Acesso à Ferramenta Notion e à Base de Clientes  \n \n3. Criação de um novo cadastro na Base de Clientes \nGatilho: Recebimento da Comunicação de Entrada via Slack \n \n3.1: Acessar a ferramenta Notion, página Base de Clientes \n(https://www.notion.so/28ed1606ba584aba9f3c253a0c4c683d?v=02252bd90e244d669c03fbde\n4fa14225)  \n3.2: No canto superior direito, clicar em “Nova”  \n3.3: Em “Nova página” incluir o código Domínio do cliente  \n3.4: Em “Status do Cliente” selecionar o status atual do cliente na IZZI (Em Processo de Entrada, \nOnboarding, Ativo, etc) \n3.5: Em “Gestão de Clientes” inserir o nome do grupo do cliente. Caso ainda não tenha, clicar sobre \no nome na lista de seleção para que seja criado o grupo na página de Gestão de Clientes  \n3.6: Em “Nome Fantasia” inclua a informação conforme Cartão CNPJ do cliente  \n3.7: Em “Razão Social” inclua a informação conforme Cartão CNPJ do cliente "
        },
        {
          "numero": 2,
          "texto": " \n \n \n3.8: Em “CNPJ” inclua a informação conforme Cartão CNPJ do cliente \n3.9: Em “Nome do Grupo WhatsApp” inclua a informação conforme Comunicação de Entrada \nrecebida via Slack, especificando quando houver mais de um grupo (Ex.: IZZI + Cliente DP | IZZI + \nCliente Fiscal) \n3.10: Em “1 Competência IZZI” inclua a competência de início conforme Comunicação de Entrada \nrecebida via Slack \n3.11: Em “Entrada | Definição Competência” inclua o status conforme situação atual do cliente \n(confirmada ou a confirmar) \n3.12: Em “Entrada | Origem” inclua a informação de acordo com a origem do cliente, sendo por \nTransição de Contabilidade ou Criado pela IZZI, caso seja constituído pela equipe Paralegal \n3.13: Em “Fiscal | Regime Tributário” inclua o regime tributário atual da empresa \n3.14: Em “Fiscal | Regime” informe se ele é ou não optante pelo Simples Nacional \n3.15: Em “Setor” informe o ramo de atividade do cliente, conforme Comunicação de Entrada \n3.16: Em “e -mail principal” inclua o e -mail informado em Comunicação de Entrada e/ou \nconfirmado pelo cliente no Onboarding \n3.17: Em “Recebimento 1º Honorário” inclua a data em que haverá a primeira cobrança de \nhonorário, conforme Comunicação de Entrada recebida via Slack \n3.18: Nas caixas de seleção seguintes, dê “Ok” no checkbox que for relacionado às demandas já \nrealizadas \n3.19: Em “Certificado Digital” inclua o status do Certificado recebido  \n3.20: Em “Estado” inclua a Unidade Federativa da empresa \n3.21: Em “Serviços IZZI” inclua as atividades que serão prestadas pela IZZI \n \n4. Regras e Observações \n● Seguir o padrão de preenchimento (fonte, tamanho, efeitos, etc) das demais empresas já \ncadastradas \n● É imprescindível o preenchimento de todos os campos mencionados no POP. Não havendo \ninformação, deve ser acionado o time Comercial/Paralegal e/ou o próprio cliente "
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/POP%20%E2%80%93%20Cadastro%20na%20Base%20de%20Clientes%20do%20Notion.pdf"
    },
    {
      "id": "whatsapp",
      "titulo": "POP – Criação Contatos e Grupos no WhatsApp (Gestta Messenger)",
      "arquivo": "POP – Criação Contatos e Grupos no WhatsApp (Gestta Messenger).pdf",
      "categoria": "Cadastro",
      "paginas": [
        {
          "numero": 1,
          "texto": " \n \nPOP  -  PROCEDIMENTO  OPERACIONAL  PADRÃO  \n \nPOP  –  Criação  Contatos  e  Grupos  no  WhatsApp  (Gestta  Messenger)  \nObjetivo  \nConduzir  à  criação  de  grupos  de  WhatsApp  na  ferramenta  Gestta  Messenger  \n \n1.  Responsáveis  \n●\n \nAnalistas\n \nde\n \nCS\n \n●\n \nAssistentes\n \nde\n \nCS\n \n \n2.  Ferramentas  Utilizadas  \n●\n \nContatos\n \ndo\n \nCliente\n \nque\n \ndeverão\n \nser\n \nadicionados\n \n●\n \nInformação\n \nda\n \nquantidade\n \nde\n \ngrupos\n \ne\n \no\n \nnome\n \nque\n \ndeve\n \nser\n \ndado\n \n●\n \nAcesso\n \nao\n \nGestta\n \nMessenger\n \n \n3.  Adição  dos  contatos  de  cliente  no  Gestta  Messenger  \nGatilho:  Recebimento  da  Comunicação  de  Entrada  via  Slack  \n \n3.1:  Identificar  na  publicação  os  números  de  telefone  dos  contatos  que  devem  ser  adicionados  \n3.2:  Acessar  a  ferramenta  através  do  link  https://onvio.com.br/login/#/,  no  menu  “Ações”  clicar  em  “Onvio  Processos”  e,  na  nova  página,  acessar  o  ícone  do  canto  superior  esquerdo.  Em  seguida  \nclicar\n \nem\n \n“Messenger”\n \n3.3:  No  menu  superior  esquerdo,  selecionar  “Contatos”  e  em  seguida  “Adicionar  Contato”  \n3.4:  Em  “Nome”  preencher  o  nome  do  contato  e  nome  da  empresa/grupo  da  qual  faz  parte   \n3.5:  Em  “Telefone”  inserir  “+55”,  código  de  área  e  o  número  de  telefone  a  ser  adicionado,  em  \nseguida\n \nclicar\n \nem\n \n“Adicionar”\n \n \n \n \n \n "
        },
        {
          "numero": 2,
          "texto": " \n \n \n4.  Criação  do  Grupo  de  WhatsApp  no  Gestta  Messenger  \nGatilho:  Contatos  salvos  após  a  Comunicação  de  Entrada  via  Slack  \n \n4.1:  Tendo  os  contatos  salvos  no  Gestta,  em  “Contatos”  pesquisar  na  barra  de  busca  o  nome  do  \ncontato\n \nque\n \nserá\n \nadicionado.\n \nEncontrado\n \no\n \ncontato,\n \nclicar\n \nsobre\n \nele\n \npara\n \nabrir\n \na\n \npágina\n \nde\n \nconversa\n \n4.2:  Na  barra  “Mensagem”,  incluir  a  mensagem  de  orientação  para  que  seja  salvo  o  contato  da  \nIZZI,\n \npermitindo\n \nassim\n \nque\n \no\n \ncliente\n \nseja\n \nincluído\n \nao\n \ngrupo\n \nque\n \nserá\n \ncriado\n \n4.3:  Após  envio  da  mensagem,  no  menu  superior  esquerdo,  clicar  em  “Iniciar  Atendimento”  e,  \napós\n \na\n \ninteração\n \ncom\n \no\n \ncontato,\n \nclicar\n \nem\n \n“Concluir\n \nAtendimento”\n \n4.4:  Ainda  na  opção  “Contatos”,  ir  até  “Grupos”  e  “Adicionar  Grupo”  \n4.5:  No  canto  superior  direito,  opção  “Nome  do  grupo”,  adicionar  o  nome  que  foi  definido  na  \npublicação\n \nde\n \nentrada\n \ndo\n \ncliente\n \n \n4.6:  Em  “Buscar  contatos”,  incluir  o  nome  dos  contatos  do  cliente  que  devem  ser  adicionados.  \nEncontrado\n \no\n \ncontato,\n \nclicar\n \nsobre\n \no\n \nsímbolo\n \n“+”\n \nna\n \nlateral\n \ndireita,\n \npara\n \nadicioná-lo\n \n4.7:  Realizar  o  mesmo  procedimento  acima  para  adicionar  os  contatos  da  IZZI  que  devem  ser  \nincluídos\n \nao\n \ngrupo.\n \nSão\n \neles:\n \nAna\n \nPaula,\n \nSamuel\n \nSordi,\n \nMatheus\n \nVieira,\n \nRafaela\n \nSilva\n \ne\n \nTharcisio\n \nPimentel\n \n4.8:  Adicionados  todos  os  contatos,  selecionar  “Confirmar  grupo”   \n \n4.  Regras  e  Observações  \n●\n \nÉ\n \nnecessário\n \nque\n \ntodos\n \nos\n \ncontatos\n \nde\n \ncliente\n \nque\n \nserão\n \nadicionados\n \nsalvem\n \no\n \nnúmero\n \nda\n \nIZZI,\n \npara\n \nque\n \nseja\n \npossível\n \na\n \ninclusão\n \nao\n \ngrupo.\n \nCaso\n \ncontrário,\n \na\n \nferramenta\n \nnotificará\n \no\n \nerro\n \nem\n \ninclusão\n \n●\n \nOs\n \ncontatos\n \ninicialmente\n \nadicionados\n \nsão\n \napenas\n \nos\n \ndescritos\n \nem\n \nComunicação\n \nde\n \nEntrada,\n \nenviada\n \npelo\n \nComercial.\n \nNovos\n \ncontatos\n \na\n \nserem\n \nadicionados\n \ndevem\n \nser\n \nsolicitados\n \npelo\n \ncliente\n  "
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/POP%20%E2%80%93%20Cria%C3%A7%C3%A3o%20Contatos%20e%20Grupos%20no%20WhatsApp%20(Gestta%20Messenger).pdf"
    },
    {
      "id": "documentos",
      "titulo": "Davi-POP - Solicitação de Documentos e Informações do Novo Cliente",
      "arquivo": "Davi-POP - Solicitação de Documentos e Informações do Novo Cliente.pdf",
      "categoria": "Cadastro",
      "paginas": [
        {
          "numero": 1,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\nPOP - PROCEDIMENTO OPERACIONAL PADRÃO\nPOP - Solicitação de Documentos e Informações do Novo Cliente\nObjetivo\nPadronizar a solicitação das informações e dos documentos iniciais necessários à entrada de novos\nclientes na IZZI, priorizando o contato da contabilidade anterior e as três últimas folhas de pagamento.\n1. Responsáveis\n•   Analistas de CS\n •   Assistentes de CS\n \n2. Ferramentas Utilizadas\n•   Comunicação de Entrada no canal \"processos de novos clientes\" do Slack\n •   Contato do cliente e acesso ao Gestta Messenger/WhatsApp\n •   Dados cadastrais da empresa e controles \"Jornada do Cliente\" e \"Base Unificada\"\n \n3. Solicitação Inicial ao Cliente\nGatilho: Cadastro inicial realizado e disponibilidade dos contatos informados na Comunicação de\nEntrada.\n3.1: Conferir a Comunicação de Entrada no Slack e identificar as informações e os contatos já\nrecebidos da empresa.\n3.2: Após o cadastro na Domínio e a atualização dos controles iniciais, entrar em contato com o\ncliente pelo canal de comunicação autorizado.\n3.3: Solicitar ao cliente que salve o contato da IZZI, para possibilitar a criação do grupo de\nWhatsApp, seguindo as orientações internas de criação de grupos no Gestta Messenger.\n3.4: Solicitar os dados de contato da contabilidade anterior: telefone e endereço de e-mail.\nConfirmar os dados com o cliente mesmo que já tenham sido informados na comunicação do Slack.\n3.5: Solicitar o Contrato Social ou documento constitutivo correspondente, quando ainda não estiver\ndisponível.\n"
        },
        {
          "numero": 2,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\n3.6: Solicitar as três últimas folhas de pagamento da empresa; registrar a pendência e acompanhar\naté o recebimento. Quando não houver folhas, solicitar esclarecimento e registrar a situação\nconfirmada.\n3.7: Conferir se o e-mail da contabilidade anterior está legível e correto. Após recebê-lo, iniciar\nimediatamente o contato com a contabilidade anterior.\n4. Registro e Acompanhamento\n4.1: Registrar nas tarefas e nas planilhas quais documentos foram recebidos e quais continuam\npendentes, sem marcar a atividade como concluída antes da confirmação.\n4.2: Quando houver falta de resposta, enviar nova mensagem e realizar contato telefônico, e registrar\nas tentativas e impedimentos no acompanhamento.\n4.3: Para o Contrato Social, verificar também a possibilidade de obtenção pela contabilidade\nanterior; não dar a essa cobrança a mesma prioridade das folhas de pagamento.\n4.4: Encaminhar os documentos recebidos às áreas envolvidas e organizar o registro conforme o\npadrão interno da IZZI.\n5. Regras e Observações\n•   O contato da contabilidade anterior deve ser solicitado e conferido, ainda que já exista informação\n no Slack.\n•   As três últimas folhas de pagamento são uma solicitação prioritária; acompanhar a resposta até a\n entrega ou confirmação fundamentada de inexistência.\n•   A comunicação com a contabilidade anterior começa tão logo o endereço de e-mail esteja\n disponível.\n•   Casos de empresas constituídas pela IZZI e de grupos antigos inativos precisam seguir a\n orientação específica do responsável, pois o rascunho não define a exceção.\n"
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/Davi-POP%20-%20Solicita%C3%A7%C3%A3o%20de%20Documentos%20e%20Informa%C3%A7%C3%B5es%20do%20Novo%20Cliente.pdf"
    },
    {
      "id": "contabilidade",
      "titulo": "Davi-POP - Contato com a Contabilidade Anterior",
      "arquivo": "Davi-POP - Contato com a Contabilidade Anterior.pdf",
      "categoria": "Cadastro",
      "paginas": [
        {
          "numero": 1,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\nPOP - PROCEDIMENTO OPERACIONAL PADRÃO\nPOP - Contato com a Contabilidade Anterior\nObjetivo\nOrientar o primeiro contato e o acompanhamento da solicitação de documentos e informações à\ncontabilidade anterior, evitando atrasos na transição do atendimento para a IZZI.\n1. Responsáveis\n•   Analistas de CS\n •   Assistentes de CS\n \n2. Ferramentas Utilizadas\n•   E-mail e telefone informados pelo novo cliente para contato com a contabilidade anterior\n •   Comunicação de Entrada no Slack e informações cadastrais da empresa\n •   E-mail corporativo da IZZI e acesso às tarefas/planilhas de acompanhamento\n \n3. Envio da Solicitação\nGatilho: Confirmação, pelo cliente, do e-mail da contabilidade anterior.\n3.1: Confirmar a Razão Social, CNPJ, contato e e-mail da empresa de contabilidade anterior,\ncomparando com as informações fornecidas pelo cliente.\n3.2: Assim que o e-mail estiver disponível, enviar a primeira mensagem sem atraso, pois a\nresposta da contabilidade anterior pode demandar tempo.\n3.3: Identificar a IZZI como nova prestadora de serviços e informar a empresa cliente a que se refere\no contato.\n3.4: Solicitar o envio dos documentos necessários para a transição. Caso o Contrato Social ainda\nnão esteja disponível, incluí-lo entre as solicitações.\n3.5: Consultar as equipes Fiscal, Departamento Pessoal e Paralegal quando for necessário\nespecificar outros documentos; a relação detalhada não foi definida no rascunho.\n3.6: Conferir a mensagem, o destinatário e os anexos antes de enviá-la. Registrar a data do envio na\ntarefa de acompanhamento.\n"
        },
        {
          "numero": 2,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\n4. Acompanhamento e Retorno\n4.1: Acompanhar as respostas recebidas e conferir a quais solicitações cada documento ou\ninformação corresponde.\n4.2: Quando não houver retorno, realizar a cobrança por e-mail ou telefone, registrando a nova\ntentativa e a situação da solicitação.\n4.3: Se a ausência de retorno comprometer o andamento, registrar um impedimento e comunicar o\nresponsável interno, conforme o controle de pendências e impedimentos.\n4.4: Encaminhar os documentos recebidos às áreas interessadas e armazená-los na pasta do cliente,\nconforme a organização documental vigente.\n4.5: Atualizar os controles de acompanhamento: marcar \"OK\" somente para as atividades\nefetivamente finalizadas; manter as demais como pendentes.\n5. Regras e Observações\n•   Priorizar o primeiro e-mail assim que o contato da contabilidade anterior for confirmado.\n •   Não presumir que a antiga contabilidade já foi informada sobre a transição; apresentar claramente\n a solicitação.\n•   A relação exata de arquivos da transição depende das necessidades informadas pelas equipes da\n IZZI; não deve ser inventada.\n•   Mensagens, retornos e impedimentos devem permanecer rastreáveis nas tarefas do cliente.\n "
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/Davi-POP%20-%20Contato%20com%20a%20Contabilidade%20Anterior.pdf"
    },
    {
      "id": "certificado",
      "titulo": "Davi-POP - Recebimento e Controle de Certificados Digitais",
      "arquivo": "Davi-POP - Recebimento e Controle de Certificados Digitais.pdf",
      "categoria": "Acessos",
      "paginas": [
        {
          "numero": 1,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\nPOP - PROCEDIMENTO OPERACIONAL PADRÃO\nPOP - Recebimento e Controle de Certificados Digitais\nObjetivo\nPadronizar a conferência da disponibilidade e validade do certificado digital do cliente, seu registro\nnos controles internos e o encaminhamento para as procurações necessárias, sem repetir o\nprocedimento de instalação.\n1. Responsáveis\n•   Analistas de CS\n •   Assistentes de CS\n \n2. Ferramentas Utilizadas\n•   Comunicação de Entrada e documentação recebida do cliente\n •   Acesso à documentação do cliente e controle do status do certificado no Notion\n •   Planilhas \"Jornada do Cliente\" e \"Base Unificada\"\n •   Orientações internas de instalação de certificado digital\n \n3. Recebimento e Conferência do Certificado\nGatilho: Cadastro inicial do cliente e necessidade de realizar procurações ou liberar acessos.\n3.1: Verificar se a IZZI já possui o certificado digital do novo cliente, antes de solicitar outro arquivo.\n3.2: Quando houver certificado disponível, conferir se corresponde ao CNPJ da empresa e verificar\nsua validade.\n3.3: Caso o certificado não exista, esteja vencido ou não corresponda à empresa, registrar a\npendência e solicitar regularização por canal autorizado.\n3.4: Manter o arquivo e quaisquer credenciais vinculadas ao certificado em ambiente aprovado pela\nIZZI, com acesso apenas a colaboradores autorizados.\n3.5: Se a instalação for necessária, seguir as orientações internas de Instalação de Certificado\nDigital em vez de reproduzir o passo a passo neste procedimento.\n"
        },
        {
          "numero": 2,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\n4. Atualização dos Controles e Continuidade\n4.1: Atualizar o campo \"Certificado Digital\" do cliente no Notion, conforme o status efetivamente\nconfirmado.\n4.2: Registrar nas planilhas o recebimento, a validade verificada e as atividades que dependem do\ncertificado, seguindo os campos já existentes.\n4.3: Com o certificado válido disponível, dar andamento às procurações RFB e DET/FGTS, conforme\na prioridade operacional indicada no processo geral.\n4.4: Se a autenticação adicional do gov.br impedir temporariamente a RFB ou o DET, adiantar,\nquando aplicáveis e autorizadas, a Agência Net/SEFAZ (clientes do DF) e a Conectividade Social.\n4.5: Ao concluir cada procedimento, salvar o comprovante na pasta apropriada e atualizar seu status\nde \"Pendente\" para \"OK\".\n5. Regras e Observações\n•   O certificado digital é um material sensível: não registrar senhas, códigos temporários ou chaves\n em planilhas, tarefas ou campos comuns do Notion.\n•   Apenas o recebimento do arquivo não comprova que o certificado está válido e utilizável.\n •   As procurações devem ser feitas conforme a situação do cliente, as permissões concedidas e as\n orientações de cada serviço.\n•   Em caso de certificado ausente ou inválido, documentar a pendência, registrar o impedimento e\n acompanhar a regularização.\n"
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/Davi-POP%20-%20Recebimento%20e%20Controle%20de%20Certificados%20Digitais.pdf"
    },
    {
      "id": "instalacao",
      "titulo": "Davi- POP - Instalação de Certificado Digital na Máquina",
      "arquivo": "Davi- POP - Instalação de Certificado Digital na Máquina.pdf",
      "categoria": "Acessos",
      "paginas": [
        {
          "numero": 1,
          "texto": " \n \nPOP - PROCEDIMENTO OPERACIONAL PADRÃO \n \nPOP – Instalação de Certificado Digital na Máquina \nObjetivo \nConduzir à instalação dos certificados digitais da IZZI e/ou de clientes em máquina \n \n1. Responsáveis \n● Colaborador IZZI \n \n2. Ferramentas Utilizadas \n● Certificado Digital válido \n \n3. Instalação do Certificado Digital \nGatilho: Recebimento do Certificado Digital Válido \n \n3.1: Identificar o Certificado Digital válido recebido/salvo em pasta  \n3.2: Baixar o arquivo   \n3.3: Duplo clique sobre o arquivo \n3.4: Selecionar “Usuário Atual” e “Avançar” \n3.5: Clicar novamente em “Avançar” \n3.6: Em “Senha” preencher com a senha do certificado digital a ser instalado \n3.7: Clicar em “Exibir Senha” \n3.8: Clicar em  “Selecionar automaticamente o respositório” e “Avançar” \n3.9: Clicar em “Concluir” e “Ok” \n \n4. Regras e Observações \n● O Certificado Digital é um documento sensível, que requer cautela em instalação e \nutilização "
        }
      ],
      "quantidade_paginas": 1,
      "pdf_original": "documentos/pops/Davi-%20POP%20-%20Instala%C3%A7%C3%A3o%20de%20Certificado%20Digital%20na%20M%C3%A1quina.pdf"
    },
    {
      "id": "gov",
      "titulo": "Davi- POP - Autenticação gov.br e Verificação em Duas Etapas",
      "arquivo": "Davi- POP - Autenticação gov.br e Verificação em Duas Etapas.pdf",
      "categoria": "Acessos",
      "paginas": [
        {
          "numero": 1,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\nPOP - PROCEDIMENTO OPERACIONAL PADRÃO\nPOP - Autenticação gov.br e Verificação em Duas Etapas\nObjetivo\nOrientar o atendimento das solicitações de autenticação adicional do gov.br durante procedimentos\nautorizados com certificado digital do cliente, preservando a segurança dos códigos temporários.\n1. Responsáveis\n•   Analistas de CS\n •   Assistentes de CS\n \n2. Ferramentas Utilizadas\n•   Certificado digital válido da empresa e acesso autorizado ao serviço\n •   Portal oficial gov.br integrado ao procedimento em execução\n •   Contato do representante do cliente responsável pela autenticação\n •   Tarefa de acompanhamento e controles da Jornada do Cliente\n \n3. Identificação da Verificação Adicional\nGatilho: Ao acessar um serviço oficial, o gov.br solicita verificação adicional em duas etapas.\n3.1: Iniciar o acesso ao serviço com o certificado digital do cliente, de acordo com as orientações\ndo serviço correspondente.\n3.2: Se a plataforma não solicitar uma etapa extra de autenticação, prosseguir normalmente e\ndesconsiderar as etapas de solicitação de código.\n3.3: Se for exibida a exigência de código temporário, conferir que o acesso é legítimo, autorizado e\nrealizado no portal oficial.\n3.4: Contatar o representante autorizado do cliente e explicar que será necessário confirmar o acesso\npor meio do aplicativo gov.br.\n3.5: Solicitar a confirmação ou o código gerado especificamente para aquela sessão, utilizando o\ncanal autorizado e sem solicitar senha permanente ou código de recuperação.\n"
        },
        {
          "numero": 2,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\n3.6: Utilizar o código somente na sessão a que ele se refere. Em caso de expiração, pedir nova\nconfirmação ao representante do cliente.\n4. Continuidade das Procurações\n4.1: Depois da autenticação, continuar o procedimento de procuração RFB ou DET/FGTS, seguindo\nas etapas de cada procedimento.\n4.2: Se não houver retorno do cliente, registrar a pendência de autenticação, efetuar as tentativas de\ncontato previstas no processo de acompanhamento e não tentar contornar o mecanismo de\nsegurança.\n4.3: Com certificado válido e autorização aplicável, adiantar a SEFAZ/Agência Net (DF) ou a\nConectividade Social enquanto a autenticação gov.br estiver pendente.\n4.4: Registrar no acompanhamento apenas o resultado do acesso e a pendência ou conclusão da\nprocuração. Não copiar nem arquivar códigos temporários.\n5. Regras e Observações\n•   O procedimento se aplica apenas quando o portal exigir efetivamente a segunda etapa.\n •   Nunca armazenar códigos de verificação, senhas pessoais ou códigos de recuperação no Notion,\n nas planilhas ou em mensagens de acompanhamento.\n•   A autenticação no gov.br não substitui as etapas de assinatura, aceite e arquivamento exigidas\n para cada procuração.\n•   Se houver dúvida sobre o titular autorizado ou o acesso, interromper a etapa e alinhar com o\n responsável.\n"
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/Davi-%20POP%20-%20Autentica%C3%A7%C3%A3o%20gov.br%20e%20Verifica%C3%A7%C3%A3o%20em%20Duas%20Etapas.pdf"
    },
    {
      "id": "rfb",
      "titulo": "POP - Cadastro de procuração RFB/e-CAC",
      "arquivo": "POP - Cadastro de procuração RFB/e-CAC.pdf",
      "categoria": "Procurações",
      "paginas": [
        {
          "numero": 1,
          "texto": " \n \nPOP - PROCEDIMENTO OPERACIONAL PADRÃO \n \nPOP – Cadastro de Procuração RFB \nObjetivo \nConduzir à criação de procuração para acesso ao eCAC, plataforma da Receita Federal do Brasil - \nRFB. \n \n1. Responsáveis \n● Analistas de CS \n● Assistentes de CS \n \n2. Ferramentas Utilizadas \n● Certificado Digital do CNPJ a ter a procuração liberada \n● Certificado Digital da IZZI para aceite da procuração \n● Número de CNPJ da IZZI \n \n3. Cadastro da Procuração com o Certificado Digital do cliente \nGatilho: Recebimento do Certificado Digital do Cliente \n \n3.1: Identificar o recebimento do Certificado Digital válido \n3.2: Em janela de navegação anônima, acessar o site do eCAC pelo link \nhttps://cav.receita.fazenda.gov.br/autenticacao/login  \n3.3: Clicar em “Entrar com gov.br” e em seguida “Seu certificado digital” \n3.4: Selecionar o certificado do cliente no pop-up aberto e clicar em “Ok” \n3.5: No menu superior, clicar em “Autorizações de Acesso (Procurações)” e, na nova página, \nacessar “Minhas Autorizações de Acesso” \n3.6: Clicar em “Entrar com GovBR” e, caso apareça o pedido de “Autorização para \ncompartilhamento de Dados Pessoais”, clicar em “Autorizar” \n3.7: No canto superior direito, clicar em “Nova Autorização” \n "
        },
        {
          "numero": 2,
          "texto": " \n \n3.8: Em “Pessoa Autorizada” inserir o CNPJ da IZZI (30.182.037/0001-49) e em “Validade” incluir a \ndata considerando o dia atual + 5 anos \n3.9: Clicar em “Avançar” \n3.10: Em “Serviços Autorizados” selecionar a opção “Todos” e em seguida “Avançar” \n3.11: Na nova página, selecionar a opção “Assinar” \n3.12: No pop-up “Seleção de Certificado”, clicar no certificado do referido cliente e “Selecionar” \n3.13: Após a mensagem de “Autorização registrada com sucesso!”, clicar em “Fechar” \n \n4. Aceite da Procuração via eCAC da IZZI \nGatilho: Cadastro da procuração com o Certificado Digital do cliente \n \n4.1: Em janela de navegação anônima, acessar o site do eCAC pelo link \nhttps://cav.receita.fazenda.gov.br/autenticacao/login  \n4.2: Clicar em “Entrar com gov.br” e em seguida “Seu certificado digital” \n4.3: Selecionar o certificado da IZZI no pop-up aberto e clicar em “Ok” \n4.4: No menu superior, clicar em “Autorizações de Acesso (Procurações)” e, na nova página, \nacessar “Minhas Autorizações de Acesso” \n4.5: Clicar em “Entrar com GovBR”  \n4.6: Na nova página, acessar a opção “Recebidas” \n4.7: Identificar a procuração cadastrada pelo nome do cliente, clicar no ícone “Validar”e \n“Confirmar” \n4.8: Validada a procuração, clicar no ícone “Visualizar” e salvar o arquivo PDF com o nome \n“Procuração RFB - 0000 (ano de vencimento) - Nome do Cliente), em “Receita Federal (RFB)”, \n“Documentação Base”, na pasta do cliente  \n \n4. Regras e Observações \n● Sempre utilizar a aba de Navegação Anônima \n \n● É de extrema importância renomear os arquivos conforme padrão e salvar em pasta, como \norientado "
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/POP%20-%20Cadastro%20de%20procura%C3%A7%C3%A3o%20RFB%20-%20e-CAC.pdf"
    },
    {
      "id": "det",
      "titulo": "POP - Criação de procuração DET/FGTS",
      "arquivo": "POP - Criação de procuração DET/FGTS.pdf",
      "categoria": "Procurações",
      "paginas": [
        {
          "numero": 1,
          "texto": "POP\n \n-\n \nPROCEDIMENTO\n \nOPERACIONAL\n \nPADRÃO\n \n \nE\n \naí,\n \nCS!\n \n \nPrecisamos\n \nliberar\n \no\n \nacesso\n \ndo\n \nnosso\n \ntime\n \nde\n \nDepartamento\n \nPessoal\n \nao\n \nDET\n \n–\n \nDomicílio\n \nEletrônico\n \nTrabalhista\n \ne\n \nao\n \nFGTS\n \nDigital?\n \nNesse\n \ncaso,\n \nserá\n \nnecessário\n \nrealizar\n \no\n \ncadastro\n \nda\n \nprocuração\n \npor\n \nmeio\n \ndo\n \nSPE\n \n–\n \nSistema\n \nde\n \nProcurações\n \nEletrônicas.\n \n \nPara\n \nfacilitar\n \nesse\n \nprocesso,\n \npreparamos\n \neste\n \npasso\n \na\n \npasso\n \ncom\n \ntodas\n \nas\n \netapas\n \nnecessárias,\n \ndesde\n \na\n \nconferência\n \ndo\n \nCertificado\n \nDigital\n \naté\n \no\n \ncorreto\n \narmazenamento\n \nda\n \nprocuração\n \nna\n \npasta\n \ndo\n \ncliente.\n \nVamos\n \ncomeçar?\n \n👇\n \n \n1.\n \nResponsáveis\n \nO\n \nprocedimento\n \npoderá\n \nser\n \nrealizado\n \npor:\n \n👤\n \nAnalistas\n \nde\n \nCS\n \n👤\n \nAssistentes\n \nde\n \nCS\n \n \n📌\n \n2.\n \nPré-requisitos\n \nAntes\n \nde\n \niniciar\n \no\n \nprocedimento,\n \ncertifique-se\n \nde\n \nque\n \npossui:\n \n●\n \n  \nCertificado\n \nDigital\n \nválido\n \ndo\n \ncliente\n;\n \n●\n \n  \nCNPJ\n \nda\n \nIZZI:\n \n30.182.037/0001-49\n;\n \n●\n \n  \nE-mail\n \ndo\n \nDepartamento\n \nPessoal:\n \ndp@izzicontabil.com.br\n \n●\n \n  \nAcesso\n \nà\n \npasta\n \nde\n \ndocumentação\n \ndo\n \ncliente.\n \n⚠\n \n \n \nAtenção:\n \nUtilize\n \nsempre\n \numa\n \naba\n \nde\n \nNavegação\n \nAnônima\n \ndurante\n \ntodo\n \no\n \nprocedimento.\n \n3.\n \nCadastro\n \nda\n \nProcuração\n \nno\n \nSPE\n \n \n🚨\n \nGatilho\n \ndo\n \nprocesso\n \nRecebimento\n \ndo\n \nCertificado\n \nDigital\n \nválido\n \ndo\n \ncliente.\n \n \nAcesso\n \nao\n \nsistema:\n \nizzi\nInteligência\nTributária\n"
        },
        {
          "numero": 2,
          "texto": "1.\n \nAbra\n \numa\n \njanela\n \nde\n \nNavegação\n \nAnônima\n.\n \n2.\n \nAcesse\n \no\n \nSPE\n \n–\n \nSistema\n \nde\n \nProcurações\n \nEletrônicas\n:\n \nSPE\n \n-\n \nSistema\n \nde\n \nProcurações\n \nEletrônicas\n \n3.\n \nClique\n \nem\n \n“Entrar\n \ncom\n \ngov.br”\n.\n \n4.\n \nEm\n \nseguida,\n \nselecione\n \n“Seu\n \ncertificado\n \ndigital”\n.\n \n5.\n \nNo\n \npop-up,\n \nselecione\n \no\n \nCertificado\n \nDigital\n \ndo\n \ncliente\n \ne\n \nclique\n \nem\n \n“OK”\n.\n \n6.\n \nNo\n \npop-up\n \n“Definir\n \nPerfil”\n,\n \nselecione\n \n“Meu\n \nPerfil”\n \ne\n \nclique\n \nem\n \n“Definir”\n.\n \n \n4.\n \nCriando\n \na\n \nprocuração\n \nApós\n \nacessar\n \no\n \nsistema:\n \n1.\n \nNo\n \ncanto\n \nsuperior\n \ndireito,\n \nclique\n \nem\n \n“Criar\n \nProcuração”.\n \n2.\n \nEm\n \n“Confirme\n \no\n \ne-mail”,\n \ninforme\n \nnovamente\n \no\n \ne-mail\n \ndo\n \ncliente\n \nque\n \njá\n \nestiver\n \ncadastrado.\n \n3.\n \nCaso\n \nnão\n \nexista\n \num\n \ne-mail\n \ncadastrado,\n \ninforme\n \no\n \ne-mail\n \npadrão\n \ndefinido\n \npara\n \no\n \ncliente.\n \n4.\n \nEm\n \n“Informe\n \nos\n \ndados\n \ndo\n \nOutorgado”\n,\n \nselecione\n \na\n \nopção\n \n“CNPJ”\n.\n \n5.\n \nInforme\n \no\n \nCNPJ\n \nda\n \nIZZI:\n \n30.182.037/0001-49\n \n6.\n \nNo\n \ncampo\n \n“E-mail”,\n \ninforme:\n \ndp@izzicontabil.com.br\n \n7.\n \nConfirme\n \no\n \ne-mail\n \nno\n \ncampo\n \nseguinte.\n \n8.\n \nClique\n \nem\n \n“Avançar”.\n \n5.\n \nSeleção\n \ndos\n \npoderes\n \nNesta\n \netapa,\n \né\n \nnecessário\n \nselecionar\n \ncorretamente\n \nos\n \npoderes\n \nque\n \nserão\n \nconcedidos\n \nà\n \nIZZI.\n \n📍\n \nDomicílio\n \nEletrônico\n \nTrabalhista\n \n–\n \nDET\n \n→\n \nTodos\n \nos\n \npoderes\n \n📍\nFGTS\n \nDigital\n \n→\n \nTodos\n \nos\n \npoderes\n \n→\n \nBloqueio\n \ne\n \nEstorno\n \n→\n \nGestão\n \ndo\n \nHistórico\n \n→\n \nParcelamento\n \n📍\n \nProcesso\n \nEletrônico\n \nAdministrativo\n \nTrabalhista\n \n→\n \nTodos\n \nos\n \npoderes\n \n⚠\n \n \n \nAtenção:\n \nConfira\n \nse\n \ntodas\n \nas\n \nopções\n \nindicadas\n \nestão\n \nselecionadas\n \nantes\n \nde\n \nclicar\n \nem\n \n“Avançar”.\n \n➡\n \n \n \nApós\n \na\n \nconferência,\n \nclique\n \nem\n \n“Avançar”.\n \nizzi\nInteligência\nTributária\n"
        },
        {
          "numero": 3,
          "texto": "6.\n \nDeﬁnição\n \nda\n \nvalidade\n \nNo\n \ncampo\n \n“Data\n \nFinal”,\n \ninforme\n \na\n \ndata\n \ncorrespondente\n \na\n \n5\n \nanos\n \na\n \npartir\n \nda\n \ndata\n \natual.\n \nApós\n \ninserir\n \na\n \ndata,\n \nclique\n \nem\n \n“Avançar”.\n \n⚠\n \n \n \nAtenção:\n \nconfira\n \na\n \ndata\n \nde\n \nvencimento\n \nantes\n \nde\n \nprosseguir.\n \n7.\n \nAssinatura\n \nda\n \nprocuração\n \n \nAgora\n \nvamos\n \nrealizar\n \na\n \nassinatura\n \nda\n \nprocuração:\n \n1.\n \nClique\n \nem\n \n“Assinar”.\n \n2.\n \nNo\n \npop-up\n \nexibido,\n \nclique\n \nem\n \n“Permitir”\n.\n \n3.\n \nNa\n \nfaixa\n \nde\n \naviso\n \nem\n \nvermelho,\n \nlocalize\n \no\n \nhiperlink\n \nazul\n \n“aqui”\n \ne\n \nclique\n \nnele.\n \n4.\n \nNa\n \nnova\n \npágina,\n \nclique\n \nem\n \n“endereço\n \ncom\n \ncertificado\n \ndo\n \nAssinador\n \nSerpro”\n.\n \n5.\n \nSelecione\n \n“Avançadas”.\n \n6.\n \nClique\n \nem\n \n“Ir\n \npara\n \n127.0.0.1\n \n(não\n \nseguro)”\n.\n \n7.\n \nRetorne\n \npara\n \na\n \njanela\n \ndo\n \nSPE\n.\n \n8.\n \nClique\n \nnovamente\n \nem\n \n“Assinar”\n.\n \n9.\n \nNo\n \npop-up\n \nde\n \nseleção\n \nde\n \ncertificado,\n \nselecione\n \no\n \nCertificado\n \nDigital\n \ndo\n \ncliente\n.\n \n10.\n \nClique\n \nem\n \n“Selecionar”\n \n8.\n \nSalvamento\n \nda\n \nprocuração\n \nApós\n \nrealizar\n \no\n \ndownload,\n \nrenomeie\n \no\n \narquivo\n \nutilizando\n \no\n \npadrão:\n \nProcuração\n \nDET\n \n-\n \nNome\n \ndo\n \nCliente\n \n \nSalve\n \no\n \narquivo\n \nno\n \nseguinte\n \ncaminho:\n \n📁\n \nDocumentação\n \nBase\n \n→\n \nReceita\n \nFederal\n \n(RFB)\n \n→\n \nPasta\n \ndo\n \nCliente\n \n \nPara\n \nﬁnalizar,\n \nCS!\n \nAntes\n \nde\n \nconcluir,\n \nfaça\n \numa\n \núltima\n \nconferência\n \npara\n \ngarantir\n \nque\n \na\n \nprocuração\n \nfoi\n \ncadastrada\n \ncorretamente\n \ne\n \nsalva\n \nna\n \npasta\n \ndo\n \ncliente.\n \n🔎\n \nEm\n \ncaso\n \nde\n \ndúvida\n \nou\n \ninconsistência,\n \nalinhe\n \ncom\n \no\n \nresponsável\n \nantes\n \nde\n \nprosseguir.\n \nAssim,\n \nevitamos\n \nretrabalho\n \ne\n \nmantemos\n \no\n \nprocesso\n \norganizado.\n🤝\n \n \n \n \nizzi\nInteligência\nTributária\n"
        }
      ],
      "quantidade_paginas": 3,
      "pdf_original": "documentos/pops/POP%20-%20Cria%C3%A7%C3%A3o%20de%20procura%C3%A7%C3%A3o%20DET%20-%20FGTS.pdf"
    },
    {
      "id": "sefaz",
      "titulo": "POP - Cadastro de procuração Agência Net / SEFAZ-DF",
      "arquivo": "POP - Cadastro de procuração Agência Net / SEFAZ-DF.pdf",
      "categoria": "Procurações",
      "paginas": [
        {
          "numero": 1,
          "texto": "IZZI \nInteligência \nTributária \n \n \nPOP - PROCEDIMENTO OPERACIONAL PADRÃO \n \nE aí, CS! \nPrecisamos liberar o acesso do nosso time Fiscal às informações fiscais de um cliente do \nDistrito Federal? Nesse caso, será necessário realizar o cadastro da procuração \nEletrônica no Agência Net/SEFAZ. \nPara facilitar esse processo, preparamos este passo a passo com todas as etapas \nnecessárias, desde a conferência do Certificado Digital até o correto armazenamento da \nprocuração na pasta do cliente. \nVamos começar?       \n \n   1. Responsáveis \nO procedimento poderá ser realizado por: \n●      Analistas de CS \n●      Assistentes de CS \n \n \n     2. Pré-requisitos \nAntes de iniciar o cadastro, certifique-se de que você possui: \n●      Certificado Digital válido do CNPJ do cliente; \n●        CNPJ do cliente; \n●      CF/DF do cliente. \n⚠Atenção \nPara realizar o procedimento, utilize sempre uma aba de Navegação Anônima. \n \nEssa prática ajuda a evitar conflitos com certificados ou acessos de outras empresas que \npossam estar vinculados ao navegador \n \n3. Cadastro da Procuração no Agência Net/SEFAZ \n      Gatilho do processo "
        },
        {
          "numero": 2,
          "texto": "IZZI \nInteligência \nTributária \n \n \nRecebimento do Certificado Digital válido do cliente. \n \nApós confirmar o recebimento do certificado, siga as etapas abaixo. \n \n1 - Acesso ao sistema \n \n● Abra uma janela de Navegação Anônima. \n●  Acesse o portal Agência Net/SEFAZ: Agenci@Net \n● Selecione o Certificado Digital correspondente ao cliente. \n \n2 - Início do cadastro \n \nApós acessar o sistema: \n \n1. Clique em Serviços. \n2. Selecione Procuração Eletrônica. \n3. Clique em Cadastrar Procuração Eletrônica. \n4. Em “Tipo da Procuração”, selecione “Para terceiros”. \n5. Informe o CF/DF do cliente. \n6. Clique em “Consultar”. \n7. Informe o telefone do cliente. \n8. Clique em “Avançar”. \n \n \n4. Preenchimento dos dados do procurador \nNesta etapa, serão informados os dados da IZZI Contabilidade, que receberá a \nprocuração. \nPreencha os campos conforme abaixo: \n \nCNPJ: \n30.182.037/0001-49 \n \nCRC – Certificado de Registro: \nDF-002924/O \n \nNome/Razão Social: \nIZZI CONTABILIDADE LTDA \n \nEndereço: \nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER \n \nBairro: \nZONA INDUSTRIAL \n \nCidade: \nBRASÍLIA "
        },
        {
          "numero": 3,
          "texto": "IZZI \nInteligência \nTributária \n \n \nUF: \nDF \n \nCEP: \n70.610-440 \n \nTelefone: \n61 98551-7792 \n \nE-mail: \ncontato@izzicontabil.com.br \n \n🔎 Após o preenchimento \nAntes de avançar, realize uma conferência completa dos dados. \nEstando todas as informações corretas, clique em “Avançar”. \n⚠ Importante: qualquer divergência nos dados cadastrais deve ser verificada \nantes da conclusão da procuração. \n \n \n5. Seleção dos poderes \nNa etapa “Poderes ao Outorgado/Procurador”: \n \n1. Clique em “Selecionar todos os poderes”. \n2. Ao final da página, selecione a opção “Indeterminada”. \n3. Faça uma última conferência das informações. \n4. Prossiga para a conclusão do cadastro. \n \n \n6. Conclusão do cadastro \nPara finalizar a procuração: \n \n1. Clique em “Salvar”. \n2. Caso o navegador solicite autorização para abertura de pop-up, permita. \n3. Clique novamente em “Salvar”. \n4. Em seguida, selecione “Imprimir”. \n5. Realize o download da procuração. \n \n \n7. Organização do documento \nApós realizar o download, renomeie o arquivo utilizando o padrão: \n \nProcuração SEFAZ - Nome do Cliente "
        },
        {
          "numero": 4,
          "texto": "IZZI \nInteligência \nTributária \n \n \nNa sequência, armazene o documento em: \n   Documentação Base → SEFAZ → Pasta do Cliente \n⚠Ponto de atenção: O padrão de nomenclatura e o local de armazenamento \ndevem ser respeitados em todos os processos. \n \nEssa organização garante que o documento possa ser localizado posteriormente pelo \nCS ou pelas demais equipes envolvidas no atendimento. \n \n \nFinalizando, CS! \nEm caso de dúvida ou inconsistência, alinhe com o responsável antes de prosseguir. Assim, \nevitamos retrabalho e mantemos o processo organizado.               \n "
        }
      ],
      "quantidade_paginas": 4,
      "pdf_original": "documentos/pops/POP%20-%20Cadastro%20de%20procura%C3%A7%C3%A3o%20Ag%C3%AAncia%20Net%20-%20SEFAZ-DF.pdf",
      "dados_izzi": [
        [
          "CNPJ",
          "30.182.037/0001-49"
        ],
        [
          "CRC – Certificado de Registro",
          "DF-002924/O"
        ],
        [
          "Nome/Razão Social",
          "IZZI CONTABILIDADE LTDA"
        ],
        [
          "Endereço",
          "Q SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER"
        ],
        [
          "Bairro",
          "ZONA INDUSTRIAL"
        ],
        [
          "Cidade",
          "BRASÍLIA"
        ],
        [
          "UF",
          "DF"
        ],
        [
          "CEP",
          "70.610-440"
        ],
        [
          "Telefone",
          "61 8551-7792"
        ],
        [
          "E-mail",
          "contato@izzicontabil.com.br"
        ]
      ]
    },
    {
      "id": "conectividade",
      "titulo": "POP – Cadastro de Procuração Conectividade Social",
      "arquivo": "POP – Cadastro de Procuração Conectividade Social.pdf",
      "categoria": "Procurações",
      "paginas": [
        {
          "numero": 1,
          "texto": " \n \nPOP - PROCEDIMENTO OPERACIONAL PADRÃO \n \nPOP – Cadastro de Procuração Conectividade Social \nObjetivo \nConduzir à criação de procuração “Conectividade Social” com o certificado digital do cliente, para \nliberar acessos da equipe de Departamento Pessoal \n \n1. Responsáveis \n● Analistas de CS \n● Assistentes de CS \n \n2. Ferramentas Utilizadas \n● Certificado Digital do CNPJ a ter a procuração liberada \n● Acesso ao Cartão CNPJ  \n \n3. Registro do Certificado no “Conectividade Social” \nGatilho: Recebimento do Certificado Digital do Cliente \n \n3.1: Identificar o recebimento do Certificado Digital válido \n3.2: Acessar o site do Conectividade Social pela aba de Navegação Anônima - \nhttps://www.caixa.gov.br/empresa/conectividade-social/Paginas/default.aspx  \n3.3: Clicar em “Acesse o Conectividade Social ICP V2” \n3.4: Acessar a opção “Registro” e em seguida “Registrar Certificado” \n3.5: Selecionar o Certificado Digital correspondente \n3.6: Clicar em “Selecionar Perfil” e em seguida “Empresa” \n3.7: Clicar em “Li e concordo com todas as cláusulas e regras descritos nesse contrato” e em \nseguida “Confirmar” \n3.8: Nos Pop-Ups abertos, clicar em “Aceitar” e em seguida “Aceitar” \n "
        },
        {
          "numero": 2,
          "texto": " \n \n3.9: Clicar em “clique aqui” para baixar o contrato de registro, renomear com “Registro \nConectividade Social - Nome do Cliente” e salvar na pasta “Receita Federal (RFB)” em \n“Documentação Base”, na pasta do cliente  \n3.10: No canto superior direito, clicar em “Voltar” \n \n4. Cadastro de Procuração “Conectividade Social” \nGatilho: Recebimento do Certificado Digital do cliente e Registro do Certificado no Conectividade \nSocial \n \n4.1: Abrir a página inicial (se feito inicialmente o registro do Certificado, conforme item 3 deste \nPOP) ou acessar o site https://www.caixa.gov.br/empresa/conectividade-\nsocial/Paginas/default.aspx  \n4.2: Acessar a opção “Procuração” \n4.3: Clicar em “Outorgar” \n4.4: Conferidos os dados da empresa, clicar em “Avançar”  \n4.5: Em “Tipo Inscrição” selecionar a opção “CNPJ” e em “Inscrição” inserir o número de CNPJ da \nIZZI - 30.182.037/0001-49  \n4.6: Conferidos os dados da IZZI, clicar em “Avançar” \n4.7:Na lista de serviços demonstrada, clicar em “Adicionar todos” e em seguida “Avançar” \n4.8: Na opção 4, em “Serviços Selecionados” clicar em “Selecione todos” e em “Avançar” \n4.9: Clicar em “Li e Concordo com todas as cláusulas e regras descritos nesse Termo de Procuração” \ne em seguida “Avançar” \n4.10: Conferidos os dados de ambas as empresas, clicar em “Confirmar” \n4.11: Nos Pop-Ups abertos, clicar em “Aceitar” \n4.12: Baixar a procuração gravada, renomeando como “Conectividade Social - Nome do Cliente” e \nsalvar em “Receita Federal (RFB)” em “Documentação Base”, na pasta do cliente  \n \n \n \n4. Regras e Observações "
        },
        {
          "numero": 3,
          "texto": " \n \n● Sempre utilizar a aba de Navegação Anônima \n \n● Em casos de já haver registro do Certificado, pode ser iniciada diretamente a rotina do item \n4 deste POP \n \n● É de extrema importância renomear os arquivos conforme padrão e salvar em pasta, como \norientado \n \n● Ainda que a empresa não possua folha ativa ao entrar na IZZI, é necessário criar a \nprocuração, para o caso de haver contratações futuras. "
        }
      ],
      "quantidade_paginas": 3,
      "pdf_original": "documentos/pops/POP%20%E2%80%93%20Cadastro%20de%20Procura%C3%A7%C3%A3o%20Conectividade%20Social.pdf"
    },
    {
      "id": "empregador",
      "titulo": "Davi-POP - Cadastro inicial e procuração Empregador Web",
      "arquivo": "Davi-POP - Cadastro inicial e procuração Empregador Web.pdf",
      "categoria": "Empregador Web",
      "paginas": [
        {
          "numero": 1,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\nPOP - PROCEDIMENTO OPERACIONAL PADRÃO\nPOP - Cadastro Inicial e Procuração do Empregador Web\nObjetivo\nOrientar a verificação da necessidade do Empregador Web, o cadastro ou acesso inicial da empresa\ne o registro e a conferência da procuração em favor da IZZI.\n1. Responsáveis\n•   Analistas de CS\n •   Assistentes de CS\n \n2. Ferramentas Utilizadas\n•   Informações cadastrais do cliente e confirmação sobre existência de empregados\n •   E-mail autorizado pelo cliente para cadastro no Empregador Web\n •   Certificado digital válido da empresa e acesso ao Empregador Web\n •   CNPJ da IZZI: 30.182.037/0001-49\n •   Planilhas e registros de acompanhamento do cliente\n \n3. Verificação da Necessidade e Cadastro\nGatilho: Entrada de novo cliente com funcionários e necessidade de acesso ao Empregador Web.\n3.1: Conferir se a empresa possui funcionários. Conforme a regra interna descrita no rascunho,\nnesses casos verificar a necessidade de disponibilizar o Empregador Web.\n3.2: Quando a ferramenta for aplicável, solicitar ao cliente o e-mail autorizado que será utilizado no\ncadastro.\n3.3: Realizar o cadastro inicial no Empregador Web com os dados confirmados, de acordo com as\ntelas disponíveis no portal. O rascunho não especifica os menus do primeiro cadastro.\n3.4: Solicitar ao cliente a confirmação do código enviado ao e-mail cadastrado para finalizar a\nvalidação do acesso.\n3.5: Conferir a conclusão do cadastro e a disponibilidade do login e da senha por meio do canal\ninterno seguro definido pela IZZI.\n"
        },
        {
          "numero": 2,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\n4. Acesso e Cadastro da Procuração\n4.1: Na página do Empregador Web, selecionar \"Opções de Acesso\" e depois \"Com Certificado\nDigital\".\n4.2: Selecionar o certificado digital da empresa e autenticar-se com as credenciais autorizadas e\naplicáveis ao acesso.\n4.3: Após entrar no sistema, clicar no CNPJ exibido abaixo de \"Inscrição\".\n4.4: Na barra superior, acessar \"Administração\" → \"Manter Procuração\" → \"Cadastrar\nProcuração\" → \"Pessoa Jurídica\".\n4.5: Inserir o CNPJ da IZZI (30.182.037/0001-49) e clicar em \"Cadastrar Procuração\".\n5. Conferência e Conclusão\n5.1: Retornar a \"Administração\" → \"Manter Procuração\" → \"Consultar Procuração\".\n5.2: Selecionar \"PJ\", definir o tipo de inscrição como \"CNPJ\", informar o CNPJ pertinente e clicar em\n\"Consultar\" para verificar o cadastro.\n5.3: Confirmar que a procuração está registrada em favor da IZZI; salvar a evidência disponível e\natualizar a atividade como \"OK\".\n5.4: Se já houver cadastro inacessível ou o antigo gestor não puder ser utilizado, seguir o\nprocedimento interno de Reset do Empregador Web ou Reset DF, conforme o caso.\n6. Regras e Observações\n•   Não registrar senhas ou códigos de confirmação em texto simples no Notion ou nas planilhas.\n •   Se não houver funcionários ou a necessidade do sistema não estiver confirmada, registrar a\n verificação e alinhar com o responsável antes de abrir cadastro.\n•   O rascunho não detalha as telas do cadastro do primeiro gestor; essa parte deverá ser\n complementada após validação interna.\n•   Uma procuração só está concluída após conferência no menu de consulta.\n "
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/Davi-POP%20-%20Cadastro%20inicial%20e%20procura%C3%A7%C3%A3o%20Empregador%20Web.pdf"
    },
    {
      "id": "reset_df",
      "titulo": "POP - Solicitação de reset de acesso Empregador Web",
      "arquivo": "POP - Solicitação de reset de acesso Empregador Web.pdf",
      "categoria": "Empregador Web",
      "paginas": [
        {
          "numero": 1,
          "texto": " \nPOP – PROCEDIMENTO OPERACIONAL PADRÃO \n \nPOP – Solicitação de reset de acesso Empregador Web \nObjetivo \nResetar acesso e criar um novo (quando nem o cliente e/ou a antiga contabilidade não \npossuir) \n \n1. Responsáveis \n• Analistas de CS \n• Assistentes de CS \n \n2. Ferramentas utilizadas \n• Contrato social \n• Documento do responsável legal do CNPJ (CNH ou RG) \n• Cartão CNPJ \n• Certificado digital válido \n• Autorização preenchida pelo responsável legal \n \n3. Reset de Cadastro do Empregador Web \nGatilho: Garantir que a autorização seja preenchida pelo responsável legal do CNPJ. | \nDocumento pessoal do responsável do CNPJ. \n \n3.1: Garantir toda a documentação listada no item 2. \n3.2: Prepara o envio do e-mail para a Gerência de Seguro Desemprego do DF. \n3.3: Rascunho: “Prezados, boa tarde. \nSou contador da empresa [ Razão Social ], inscrita no CNPJ sob nº [ CNPJ ], \nlocalizada no [ Logradouro ], [ Complemento ], [ Bairro ], [ CEP ], com atividade [ CNAE \nda principal atividade ], vem através deste solicitar a desabilitação e exclusão do \nGestor cadastrado sob o CNPJ acima mencionado no Empregador Web, para que \npossamos gerar um novo login e senha de acesso.” \n3.4: Envie o e-mail e aguarde a devolutiva (tempo de resposta em até 10 dias úteis) \n3.5: Se a GSD conseguir fazer a exclusão do cadastro, irão encaminhar o e-mail \ncadastrado e é de nossa responsabilidade solicitar uma nova senha no site do \nEmpregador Web.  "
        },
        {
          "numero": 2,
          "texto": "3.6: Caso a devolutiva for negativa, eles irão informar e encaminhar um arquivo de \n“Autorização” para preencher. \n3.7: Basta seguir o passo a passo do arquivo e depois devolver com tudo o que foi \nsolicitado em resposta ao mesmo e-mail. (tempo de devolutiva da solicitação, é de até \n10 dias úteis.) \n3.8: Encaminhado e aprovado pela GSD, eles irão informar que o cadastro foi \nexcluído. \n \n4. Regras e observações \n \n• Após a solicitação feita, deve-se acompanhar diariamente a caixa de entrada \ndo e-mail. \n• Após o procedimento concluído, faça o cadastro de um novo gestor no site do \nEmpregador Web e salve as informações na pasta do cliente, conforme o POP \nde Cadastro Empregador Web. \n \n \n "
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/POP%20-%20Solicita%C3%A7%C3%A3o%20de%20reset%20de%20acesso%20Empregador%20Web.pdf"
    },
    {
      "id": "pendencias",
      "titulo": "Davi-POP - Gestão de pendências, prazos e impedimentos",
      "arquivo": "Davi-POP - Gestão de pendências, prazos e impedimentos.pdf",
      "categoria": "Conferência",
      "paginas": [
        {
          "numero": 1,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\nPOP - PROCEDIMENTO OPERACIONAL PADRÃO\nPOP - Gestão de Pendências, Prazos e Impedimentos\nObjetivo\nPadronizar a atualização dos status, o acompanhamento do prazo operacional de 24 horas, as\ntentativas de contato e o registro de impedimentos durante a entrada de novos clientes.\n1. Responsáveis\n•   Analistas de CS\n •   Assistentes de CS\n \n2. Ferramentas Utilizadas\n•   Comunicação de Entrada no Slack e tarefas de acompanhamento\n •   Planilhas \"Jornada do Cliente\" e \"Base Unificada\"\n •   Gestta Messenger/WhatsApp, e-mail corporativo e telefone\n •   Registros dos procedimentos e documentação do cliente\n \n3. Abertura das Pendências e Controle do Prazo\nGatilho: Recebimento da Comunicação de Entrada de um novo cliente no Slack.\n3.1: Identificar as atividades que precisam ser executadas: cadastros, planilhas, contato inicial,\ndocumentos, certificado, procurações e Empregador Web, quando aplicável.\n3.2: Registrar as atividades nos controles da empresa e conferir quais estão \"Pendente\" e quais já\npodem ser marcadas como \"OK\".\n3.3: Dar prioridade às ações sob responsabilidade da IZZI para execução dentro de 24 horas,\nconforme o prazo informado no processo interno.\n3.4: Quando o cumprimento depender do cliente ou de terceiros, registrar essa dependência e a\ntentativa realizada; não considerar a pendência concluída automaticamente ao fim do prazo.\n4. Tentativas de Contato e Impedimentos\n4.1: Se o cliente não responder à primeira mensagem ou ao e-mail, realizar uma nova tentativa de\ncontato.\n"
        },
        {
          "numero": 2,
          "texto": "61 98551-7792\nQ SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\ncontato@izzicontabil.com.br\n4.2: Persistindo a falta de resposta, realizar ligação telefônica para o contato disponível.\n4.3: Se não houver resposta por nenhum dos canais utilizados, registrar na tarefa o que está\npendente e que o cliente não retornou às tentativas de contato.\n4.4: Identificar a atividade como impedida no acompanhamento, mantendo claro o motivo e a\ninformação ou documento necessário para retomá-la.\n4.5: Informar o responsável interno quando o impedimento comprometer o prazo ou a continuidade de\noutras atividades.\n5. Atualização dos Status e Retomada\n5.1: Ao receber o documento, acesso ou informação pendente, retomar imediatamente o\nprocedimento correspondente.\n5.2: Alterar de \"Pendente\" para \"OK\" somente após conferir a execução da tarefa e, quando\naplicável, a evidência de conclusão.\n5.3: Atualizar os controles Jornada do Cliente e Base Unificada e registrar se o impedimento foi\nsolucionado.\n5.4: Manter as atividades sem solução identificadas e acompanhadas; não encerrar a entrada do\ncliente como concluída quando houver etapas obrigatórias pendentes.\n6. Regras e Observações\n•   O prazo de 24 horas orienta a execução e o primeiro tratamento das atividades; dependências\n externas devem ficar documentadas.\n•   Registrar o canal utilizado e a data da tentativa de contato. O rascunho não define quantas horas\n esperar entre mensagens e ligações.\n•   Não registrar como \"OK\" uma atividade ainda dependente de autorização, resposta ou documento.\n •   As pendências precisam mostrar de forma objetiva o que falta e quem deverá providenciar o\n próximo passo.\n"
        }
      ],
      "quantidade_paginas": 2,
      "pdf_original": "documentos/pops/Davi-POP%20-%20Gest%C3%A3o%20de%20pend%C3%AAncias%2C%20prazos%20e%20impedimentos.pdf"
    },
    {
      "id": "rascunho_processo",
      "titulo": "Rascunho do processo de entrada de clientes (informações complementares)",
      "arquivo": "Texto colado enviado na conversa",
      "categoria": "Rascunho operacional",
      "paginas": [
        {
          "numero": 1,
          "texto": "Processo de entrada de novos clientes na IZZI\r\n\r\nResponsáveis pela condução: analistas, assistentes e estagiário de CS, com apoio das equipes Comercial, Paralegal, Departamento Pessoal (DP), Fiscal e Contábil.\r\n\r\nInício do processo: recebimento da Comunicação de Entrada no canal “processos de novos clientes”, no Slack.\r\n\r\nObjetivo: cadastrar o cliente, organizar a comunicação e os documentos, liberar os acessos necessários e entregar às equipes os registros conferidos.\r\n\r\nOrdem de execução: conferir a entrada - cadastrar na Domínio - atualizar os controles - abrir as tarefas - contatar o cliente e a contabilidade anterior - conferir o certificado - realizar as procurações - regularizar o Empregador Web, quando aplicável - conferir e concluir.\r\n\r\nO acompanhamento de pendências acontece durante todo o processo. Assim que uma atividade for concluída e conferida, atualizar os controles correspondentes. Atividades independentes podem avançar enquanto outras aguardam documentos ou autorizações.\r\n\r\n1. Receber a entrada e conferir as informações\r\n\r\n1. Localizar a Comunicação de Entrada no Slack.\r\n2. Identificar a razão social, o CNPJ, os contatos, o grupo de atendimento, os serviços contratados e a competência de início da IZZI.\r\n3. Confirmar a origem do cliente: transição de outra contabilidade ou empresa constituída pela IZZI.\r\n4. Consultar o Cartão CNPJ e comparar os dados cadastrais com as informações recebidas.\r\n5. Confirmar a competência a ser utilizada no cadastro e a primeira competência sob responsabilidade da IZZI. A data de abertura do CNPJ não deve ser tratada automaticamente como competência de início dos serviços.\r\n6. Registrar os dados ausentes ou divergentes e solicitar a confirmação ao Comercial, ao Paralegal ou ao cliente, conforme a informação necessária.\r\n\r\nConcluir esta etapa quando: os dados necessários ao cadastro estiverem conferidos e as informações faltantes tiverem sido encaminhadas para confirmação.\r\n\r\n2. Cadastrar o cliente na Domínio\r\n\r\n1. Abrir a Domínio e acessar Controle - Empresas - Novo.\r\n2. Informar o CNPJ do cliente e realizar a autorização da RFB solicitada no cadastro.\r\n3. Identificar a empresa no padrão “(código) | Nome da empresa”, utilizando o código da Domínio.\r\n4. Preencher as competências confirmadas, distinguindo a competência da empresa da competência de início dos serviços da IZZI.\r\n5. Gravar o cadastro.\r\n6. Em Registro Contábil, marcar Folha, Escrita Fiscal, Contabilidade e Registro.\r\n7. Na opção Onvio, marcar Portal do Cliente.\r\n8. Conferir CNPJ, nome, código, competências e opções selecionadas. Confirmar o salvamento.\r\n\r\nConcluir esta etapa quando: o cadastro estiver gravado e todas as configurações previstas estiverem conferidas. A autorização solicitada durante esse cadastro não substitui a procuração RFB descrita na etapa 8.1.\r\n\r\n3. Atualizar a Jornada do Cliente, a Base Unificada e o Notion\r\n\r\n3.1. Jornada do Cliente e Base Unificada\r\n\r\n1. Localizar a empresa na Jornada do Cliente ou criar o registro, caso ainda não exista.\r\n2. Preencher as informações nas frentes Fiscal, DP e Paralegal.\r\n3. Incluir ou atualizar a empresa na Base Unificada, utilizando o mesmo código da Domínio.\r\n4. Conferir CNPJ, razão social, grupo, competência inicial, responsável pelo atendimento e escopo contratado, incluindo se o serviço é completo ou somente fiscal.\r\n5. A central interativa indica Viviane como responsável pelo atendimento na Base Unificada; conferir a atribuição antes de salvar.\r\n6. Manter os dados consistentes com a Domínio e a Comunicação de Entrada.\r\n7. Marcar “OK” somente nas atividades executadas e conferidas. Manter as demais como pendentes, com o motivo registrado.\r\n\r\n3.2. Base de Clientes do Notion\r\n\r\n1. Acessar a Base de Clientes e clicar em Nova. Se o cadastro já existir, atualizar o registro.\r\n2. Em Nova página, informar o código da Domínio.\r\n3. Preencher os seguintes campos:\r\n\r\n- Status do Cliente: Situação real do atendimento: Em Processo de Entrada, Onboarding, Ativo etc.\r\n- Gestão de Clientes: Grupo ao qual o cliente pertence; criar o vínculo quando necessário.\r\n- Nome Fantasia, Razão Social e CNPJ: Dados do Cartão CNPJ.\r\n- Nome do Grupo WhatsApp: Nome definido para o atendimento; diferenciar grupos de DP e Fiscal, se houver.\r\n- 1 Competência IZZI: Competência inicial informada na Comunicação de Entrada.\r\n- Entrada | Definição Competência: Confirmada ou a confirmar.\r\n- Entrada | Origem: Transição de Contabilidade ou Criado pela IZZI.\r\n- Fiscal | Regime Tributário: Regime tributário atual da empresa.\r\n- Fiscal | Regime: Condição de optante ou não pelo Simples Nacional.\r\n- Setor: Ramo de atividade informado.\r\n- e-mail principal: Endereço informado na entrada ou confirmado pelo cliente.\r\n- Recebimento 1º Honorário: Data da primeira cobrança informada pelo Comercial.\r\n- Certificado Digital: Situação efetivamente conferida do certificado.\r\n- Estado e Serviços IZZI: UF da empresa e atividades contratadas.\r\n\r\n4. Marcar os checkboxes apenas das demandas concluídas.\r\n5. Solicitar os dados faltantes ao responsável e manter o padrão de preenchimento dos demais cadastros.\r\n6. Atualizar posteriormente as informações que dependam da criação do grupo, do recebimento de documentos ou da conclusão de outras etapas.\r\n\r\nConcluir esta etapa quando: a empresa estiver nos três controles, com dados consistentes e lacunas identificadas. O Notion integra o cadastro inicial e deve continuar sendo atualizado durante o processo.\r\n\r\n4. Abrir as tarefas de entrada no Gestta/Onvio Processos\r\n\r\nAbrir as tarefas após o cadastro inicial, para registrar desde o início as solicitações, os prazos e os impedimentos.\r\n\r\n1. Acessar o Gestta e clicar em Nova tarefa.\r\n2. Em Template, selecionar o modelo correspondente à origem do cliente.\r\n3. Em Cliente, pesquisar pelo código da Domínio e selecionar a empresa correta.\r\n4. Para empresa constituída pela IZZI, utilizar o template de entrada específico dessa modalidade, conforme o modelo aprovado no sistema.\r\n5. Para cliente em transição de outra contabilidade, criar três tarefas, utilizando os templates de CS, DP e Fiscal & Contábil.\r\n6. Salvar e conferir o cliente, o departamento, o responsável e o prazo de cada tarefa.\r\n\r\nConcluir esta etapa quando: as tarefas aplicáveis estiverem abertas e vinculadas à empresa correta.\r\n\r\n5. Realizar o contato inicial e organizar o grupo de WhatsApp\r\n\r\n1. Acessar Onvio - Ações - Onvio Processos - Messenger.\r\n2. Em Contatos - Adicionar Contato, cadastrar os contatos informados na Comunicação de Entrada.\r\n3. Usar o padrão “Nome do contato - Nome da empresa” e informar o telefone com +55, DDD e número.\r\n4. Enviar a orientação para que os contatos do cliente salvem o número da IZZI: (61) 98551-7792.\r\n5. Utilizar Iniciar Atendimento e Concluir Atendimento, conforme o fluxo do Messenger.\r\n6. Em Contatos - Grupos - Adicionar Grupo, informar o nome definido na Comunicação de Entrada.\r\n7. Adicionar os contatos autorizados do cliente e a equipe interna definida para o atendimento.\r\n8. Confirmar o grupo e ajustar a foto pelo celular da IZZI.\r\n9. Explicar a finalidade do grupo e perguntar ao cliente se deseja incluir outras pessoas. Adicionar novos participantes mediante solicitação do cliente.\r\n10. Atualizar o nome do grupo nos controles e no Notion.\r\n\r\nParticipantes internos: a central interativa relaciona Samuel, Ana Paula, Matheus, Phelipe, Rafaela e Tharciso. O PDF traz uma lista diferente; conferir a composição com o responsável antes da inclusão.\r\n\r\nGrupo antigo e inativo: conferir com o responsável se será reutilizado ou substituído antes de criar outro grupo.\r\n\r\nConcluir esta etapa quando: os contatos estiverem cadastrados e o grupo estiver configurado, com nome, foto e participantes conferidos.\r\n\r\n6. Solicitar os documentos e iniciar a transição\r\n\r\n6.1. Solicitação ao cliente\r\n\r\n1. Solicitar o telefone e o e-mail da contabilidade anterior, quando houver transição. Confirmar os dados com o cliente mesmo que já constem no Slack.\r\n2. Solicitar o Contrato Social ou documento constitutivo correspondente, caso ainda não esteja disponível.\r\n3. Solicitar as três últimas folhas de pagamento e as fichas de registro dos funcionários, quando existentes.\r\n4. Priorizar o recebimento das folhas de pagamento e acompanhar até a entrega. Se não existirem, confirmar a situação e registrá-la.\r\n5. Verificar se o Contrato Social pode ser obtido internamente ou com a contabilidade anterior. Mantê-lo em acompanhamento, sem dar à cobrança a mesma prioridade das folhas; o documento continua necessário às etapas que o exigem.\r\n6. Agendar a reunião de entrada/onboarding com o cliente e registrar o agendamento.\r\n7. Arquivar os documentos recebidos e encaminhá-los às áreas envolvidas.\r\n\r\nEmpresa constituída pela IZZI: conferir com o Paralegal os documentos já disponíveis e identificar quais solicitações de transição não se aplicam. Não cobrar contato de contabilidade anterior inexistente.\r\n\r\n6.2. Contato com a contabilidade anterior\r\n\r\n1. Assim que o e-mail for confirmado, enviar a solicitação de transição, sem aguardar a conclusão das procurações ou das demais etapas.\r\n2. Apresentar a IZZI e identificar a empresa por razão social e CNPJ.\r\n3. Solicitar os documentos necessários à transferência. Incluir o Contrato Social se ainda não estiver disponível e confirmar com DP, Fiscal, Contábil e Paralegal a relação complementar de arquivos.\r\n4. Registrar o destinatário, a data do envio e os documentos solicitados na tarefa.\r\n5. Acompanhar as respostas e cobrar os itens faltantes por e-mail ou telefone.\r\n6. Conferir os arquivos recebidos, arquivar e encaminhar às equipes responsáveis.\r\n\r\nConcluir cada solicitação quando: o documento ou a informação tiver sido recebido, conferido e encaminhado. O envio do pedido não equivale à conclusão da pendência.\r\n\r\n7. Conferir o certificado digital e preparar os acessos\r\n\r\n7.1. Recebimento e instalação\r\n\r\n1. Verificar se a IZZI já possui o certificado digital do cliente.\r\n2. Conferir o CNPJ e a validade do certificado. Se estiver ausente, vencido ou incorreto, solicitar a regularização e registrar a dependência.\r\n3. Manter o arquivo e as credenciais no ambiente autorizado pela IZZI.\r\n4. Se a instalação for necessária, abrir o arquivo, selecionar Usuário Atual, avançar, informar a senha, selecionar automaticamente o repositório e concluir a instalação.\r\n5. Confirmar que o certificado está disponível para uso.\r\n6. Atualizar o campo Certificado Digital no Notion e os controles correspondentes.\r\n\r\n7.2. Autenticação gov.br\r\n\r\n1. Iniciar o acesso ao serviço com o certificado correspondente.\r\n2. Se o portal não exigir verificação adicional, prosseguir normalmente.\r\n3. Se houver verificação em duas etapas, contatar o representante autorizado para confirmar o acesso no aplicativo gov.br ou fornecer o código temporário daquela sessão, pelo canal autorizado.\r\n4. Utilizar o código somente na sessão correspondente e não arquivá-lo nos controles.\r\n5. Enquanto aguarda a autenticação para RFB ou DET/FGTS, adiantar a Agência Net/SEFAZ-DF e a Conectividade Social, quando houver condições de execução.\r\n\r\nRegra de registro: não inserir senhas ou códigos temporários em campos comuns do Notion, nas planilhas ou nas tarefas. Usar o meio de guarda de credenciais aprovado pela IZZI.\r\n\r\n8. Realizar as procurações\r\n\r\nPrioridade operacional: RFB - DET/FGTS - Agência Net/SEFAZ-DF - Conectividade Social. A prioridade não impede o avanço de uma procuração independente enquanto outra aguarda autenticação.\r\n\r\nUtilizar navegação anônima e conferir o certificado e o CNPJ em cada acesso. Para cada procuração, verificar a existência de autorização anterior, os poderes, a validade e o comprovante antes de marcar “OK”.\r\n\r\n8.1. Receita Federal: cadastro e aceite da procuração - e-CAC \r\n\r\n1. Acessar o e-CAC com o certificado do cliente.\r\n2. Abrir Autorizações de Acesso (Procurações) - Minhas Autorizações de Acesso e autenticar com gov.br quando solicitado.\r\n3. Se já houver autorização da IZZI, conferir o outorgado, os poderes, a validade e o aceite. Não excluir automaticamente uma autorização vigente por ter prazo menor.\r\n4. Para cadastrar uma nova autorização, clicar em Nova Autorização e informar o CNPJ da IZZI: 30.182.037/0001-49.\r\n5. Definir a validade de cinco anos a partir da data de hoje.\r\n6. Em Serviços Autorizados, selecionar Todos, conforme o POP e o escopo autorizado.\r\n7. Avançar, revisar e clicar em Assinar, mantendo o Assinador Serpro aberto. Selecionar o certificado do cliente para a assinatura da outorga.\r\n8. Confirmar a mensagem de autorização registrada com sucesso.\r\n9. Abrir uma nova sessão do e-CAC com o certificado da IZZI.\r\n10. Em Minhas Autorizações de Acesso - Recebidas, localizar a autorização do cliente e clicar em Validar - Confirmar.\r\n11. Visualizar e salvar o PDF como “Procuração RFB - [ano de vencimento] - [Nome do Cliente]”.\r\n12. Arquivar na pasta do cliente, em Documentação Base / Receita Federal (RFB), conforme a estrutura interna, e atualizar os controles.\r\n\r\nConcluir esta procuração quando: a autorização estiver cadastrada, aceita pela IZZI e com o comprovante arquivado. A criação e o aceite são operações distintas.\r\n\r\n8.2. SPE: procuração DET/FGTS Digital\r\n\r\n1. Acessar o SPE com o certificado do cliente.\r\n2. Em Definir Perfil, selecionar Meu Perfil - Definir.\r\n3. Clicar em Criar Procuração.\r\n4. Confirmar o e-mail do cliente. Se não houver endereço cadastrado, utilizar o e-mail aprovado para o cliente.\r\n5. Nos dados do outorgado, selecionar CNPJ e informar 30.182.037/0001-49.\r\n6. Informar e confirmar dp@izzicontabil.com.br como e-mail da IZZI.\r\n7. Selecionar os poderes previstos no POP para DET, FGTS Digital e Processo Eletrônico Administrativo Trabalhista, conforme o escopo autorizado.\r\n8. No FGTS Digital, conferir expressamente Bloqueio e Estorno, Gestão do Histórico e Parcelamento. Não presumir que o botão “Todos” incluiu esses três itens.\r\n9. Definir a Data Final em cinco anos a partir da data de hoje.\r\n10. Avançar, revisar e assinar com o certificado do cliente no Assinador Serpro.\r\n11. Se houver erro de integração do assinador, solicitar a validação da configuração técnica antes de aceitar exceções de certificado local.\r\n12. Baixar o documento como “Procuração DET - [Nome do Cliente]”, arquivar e atualizar os controles.\r\n\r\nConcluir esta procuração quando: o cadastro e os poderes estiverem conferidos, a assinatura concluída e o arquivo salvo.\r\n\r\n8.3. Agência Net: procuração SEFAZ-DF\r\n\r\nAplicação: clientes do Distrito Federal. Este procedimento não descreve procurações municipais ou de outras UFs.\r\n\r\n1. Consultar o CF/DF correspondente ao CNPJ do cliente.\r\n2. Se o cliente for do DF e o CF/DF não for localizado, registrar comentário na Jornada do Cliente e comunicar o responsável Fiscal. Manter a pendência até a orientação sobre a aplicabilidade e a forma de acesso.\r\n3. Com o CF/DF confirmado, acessar a Agência Net com o certificado do cliente.\r\n4. Abrir Serviços - Procuração Eletrônica - Cadastrar Procuração Eletrônica.\r\n5. Selecionar Para terceiros, informar o CF/DF e clicar em Consultar.\r\n6. Preencher o telefone do outorgante conforme a definição interna para esse campo. O PDF indica telefone do cliente; o rascunho indica telefone da IZZI.\r\n7. Preencher os dados da IZZI como procuradora, conferindo a ficha cadastral:\r\n\r\n- CNPJ: 30.182.037/0001-49\r\n- Razão social: IZZI CONTABILIDADE LTDA\r\n- CRC: DF-002924/O\r\n- Endereço: Q SIG QUADRA 4 LOTE 75 BLOCO C SALA 09 E 10 EDIF CAPITAL FINANCIAL CENTER\r\n- Bairro: ZONA INDUSTRIAL\r\n- Cidade / UF: BRASÍLIA / DF\r\n- CEP: 70.610-440\r\n- Telefone: (61) 98551-7792\r\n- E-mail: contato@izzicontabil.com.br\r\n\r\n8. Avançar e selecionar todos os poderes, conforme o POP e a autorização aplicável.\r\n9. Selecionar validade Indeterminada, quando disponível e autorizada.\r\n10. Conferir e clicar em Salvar. Permitir o pop-up necessário e salvar novamente, se solicitado.\r\n11. Selecionar Imprimir, baixar o documento e nomeá-lo “Procuração SEFAZ - [Nome do Cliente]”.\r\n12. Arquivar na pasta do cliente, em Documentação Base / SEFAZ, conforme a estrutura interna, e atualizar os controles.\r\n\r\nConcluir esta procuração quando: a outorga estiver registrada e o documento conferido e arquivado.\r\n\r\n8.4. Conectividade Social ICP V2\r\n\r\nAplicação: conforme o POP, realizar a procuração mesmo que a empresa ainda não possua folha ativa, considerando futuras contratações.\r\n\r\n1. Acessar o portal da CAIXA e selecionar Acesse o Conectividade Social ICP V2, com o certificado do cliente.\r\n2. Em Registro - Registrar Certificado, verificar a situação do certificado.\r\n3. Se já estiver registrado, seguir diretamente para a outorga.\r\n4. Se não estiver registrado, selecionar o certificado, escolher o perfil Empresa, aceitar o contrato e confirmar as mensagens do sistema.\r\n5. Baixar o contrato como “Registro Conectividade Social - [Nome do Cliente]” e arquivá-lo.\r\n6. Retornar à página inicial e acessar Procuração - Outorgar.\r\n7. Conferir os dados do cliente e avançar.\r\n8. Selecionar Tipo de Inscrição: CNPJ e informar 30.182.037/0001-49.\r\n9. Conferir os dados da IZZI e avançar.\r\n10. Clicar em Adicionar todos e, na etapa Serviços Selecionados, em Selecione todos, conforme o POP e os serviços autorizados.\r\n11. Aceitar o termo, conferir as duas empresas e confirmar a operação e as mensagens do sistema.\r\n12. Baixar como “Conectividade Social - [Nome do Cliente]”, arquivar e atualizar os controles.\r\n\r\nConcluir esta procuração quando: o certificado estiver registrado e a outorga estiver confirmada, com os documentos arquivados.\r\n\r\nArquivamento DET e Conectividade: os PDFs indicam a área Receita Federal (RFB) da Documentação Base do cliente. Utilizar a estrutura vigente da IZZI; a central interativa pede confirmação desse destino.\r\n\r\n9. Verificar e regularizar o Empregador Web\r\n\r\n9.1. Aplicabilidade e cadastro do gestor\r\n\r\n1. Verificar se a empresa possui funcionários e necessita do Empregador Web.\r\n2. Se não houver funcionários, confirmar como: “Não se aplica”.\r\n3. Conferir se já existe cadastro e se o cliente ou a contabilidade anterior possui acesso recuperável.\r\n4. Se for necessário um novo cadastro, solicitar o e-mail autorizado pelo cliente.\r\n5. Acessar Cadastrar Gestor e preencher os dados conferidos na Domínio e no Cartão CNPJ.\r\n6. Se o e-mail já estiver em uso e o cadastro exigir outro endereço, solicitar novo e-mail ao cliente.\r\n7. Concluir a validação pelo código ou confirmação enviados ao e-mail, conforme a tela apresentada.\r\n8. Conferir o login e a senha definidos e guardá-los pelo meio autorizado pela IZZI.\r\n9. Se um cadastro anterior inacessível impedir o procedimento, seguir a etapa 10.\r\n\r\n9.2. Cadastro e conferência da procuração\r\n\r\n1. Em Opções de Acesso - Com Certificado Digital, selecionar o certificado do cliente e informar as credenciais aplicáveis.\r\n2. Clicar no CNPJ exibido abaixo de Inscrição.\r\n3. Abrir Administração - Manter Procuração - Cadastrar Procuração - Pessoa Jurídica.\r\n4. Informar 30.182.037/0001-49 e clicar em Cadastrar Procuração.\r\n5. Retornar a Administração - Manter Procuração - Consultar Procuração.\r\n6. Selecionar PJ, definir o tipo de inscrição como CNPJ e consultar a procuração.\r\n7. Confirmar a IZZI como procuradora, registrar a evidência e atualizar os controles.\r\n\r\nConcluir esta etapa quando: o acesso estiver disponível e a procuração da IZZI aparecer na consulta, ou a não aplicabilidade estiver justificada e confirmada pelo DP.\r\n\r\n10. Solicitar reset do Empregador Web, somente quando necessário\r\n\r\nAntes de solicitar a desabilitação, confirmar a necessidade e a rota aplicável. Os materiais apresentam o Portal do Cidadão e uma rotina específica para o DF; os dois pedidos não devem ser abertos automaticamente em paralelo.\r\n\r\n10.1. Portal do Cidadão / Dataprev\r\n\r\n1. Reunir Contrato Social, Cartão CNPJ, documento do responsável legal (CNH ou RG) e certificado digital válido.\r\n2. Se a solicitação ocorrer por procurador, reunir também a procuração e o documento do representante exigidos pelo atendimento. O rascunho menciona o CRC da Ana e a procuração obtida no e-CAC.\r\n3. Acessar Portal do Cidadão - Seguro-Desemprego - Empregador Web - Atendimento à distância - Avançar.\r\n4. Autenticar com o certificado correspondente à modalidade de atendimento confirmada.\r\n5. Em Você é procurador?, informar a condição efetiva de representação e conferir os documentos exigidos. O PDF orienta “Não”; o rascunho e a central descrevem atuação como procurador, com “Sim”.\r\n6. Selecionar Desabilitar cadastro de empresa e informar o CNPJ do empregador.\r\n7. Ler a declaração sobre desabilitação e impossibilidade de reutilizar usuário e e-mail anteriores; confirmar a ciência conforme o portal.\r\n8. Anexar os documentos nos campos correspondentes. Quando houver representação, conferir também a procuração e a identificação do outorgado.\r\n9. Avançar e selecionar UF, município e unidade de atendimento adequados ao CNPJ.\r\n10. Revisar dados e anexos, concordar com as declarações e concluir.\r\n11. Em Meus Pedidos, confirmar o registro e guardar o protocolo.\r\n12. Conferir o andamento no mesmo dia, conforme o rascunho, e programar a próxima consulta. A frequência posterior precisa de definição interna, pois o PDF menciona acompanhamento semanal.\r\n13. Se houver indeferimento, ler o motivo e corrigir a exigência identificada antes de complementar ou reenviar. Não presumir que toda negativa decorre de documento incorreto.\r\n14. Após a aprovação e confirmação da desabilitação, realizar o novo cadastro e a procuração da etapa 9.\r\n\r\nNão marcar o reset como concluído apenas porque o pedido está “Em análise”.\r\n\r\n10.2. Rotina específica do Distrito Federal\r\n\r\nUtilizar esta alternativa quando o responsável confirmar a aplicação do POP de Reset DF e o canal de atendimento vigente.\r\n\r\n1. Reunir os documentos previstos e a autorização do responsável legal, conforme o atendimento.\r\n2. Preparar a solicitação à Gerência de Seguro-Desemprego do DF, informando razão social, CNPJ, endereço e CNAE principal, e solicitando a regularização do gestor para obtenção de novo acesso.\r\n3. Conferir o destinatário institucional antes do envio. O endereço de e-mail não está especificado no POP.\r\n4. Acompanhar diariamente a caixa de entrada e atender às exigências recebidas.\r\n5. Se for solicitado formulário de autorização, providenciar o preenchimento e devolver com a documentação exigida.\r\n6. Seguir a orientação da resposta para recuperação de senha ou confirmação da exclusão e novo cadastro.\r\n7. Concluir o cadastro e a procuração após a liberação, registrando o resultado.\r\n\r\nO POP DF menciona resposta em até 10 dias úteis. Esse prazo consta do documento recebido e não representa garantia de prazo atual do órgão.\r\n\r\n11. Controlar prazos, cobranças e impedimentos\r\n\r\n1. A partir da Comunicação de Entrada, priorizar as ações executáveis pela IZZI dentro do prazo operacional de 24 horas. A contagem em horas corridas ou úteis precisa de definição interna.\r\n2. Quando uma etapa depender do cliente, da contabilidade anterior ou de órgão público, registrar o que falta e quem deverá providenciar o próximo passo.\r\n3. Sem resposta à primeira mensagem ou ao e-mail, realizar nova tentativa de contato.\r\n4. Persistindo a ausência de retorno, telefonar para o contato disponível.\r\n5. Registrar na tarefa: item pendente, responsável pela resposta, datas, canais utilizados, resultado das tentativas, impacto e próxima ação.\r\n6. Se a dependência impedir a execução, identificar o impedimento e comunicar o responsável interno quando houver impacto no prazo ou em outras atividades.\r\n7. Continuar as ações independentes e retomar a etapa bloqueada assim que a informação, o documento ou a autorização chegar.\r\n8. Alterar de Pendente para OK somente após executar, conferir e arquivar a evidência aplicável.\r\n\r\nModelo de registro: “Pendente: [item]. Responsável pelo retorno: [nome/área]. Tentativas: [data, horário e canal]. Impedimento: [motivo e impacto]. Próxima ação: [providência e acompanhamento].”\r\n\r\nO prazo de 24 horas orienta a execução e o tratamento inicial. Dependências externas permanecem abertas e acompanhadas até a solução.\r\n\r\n12. Realizar a conferência final e concluir a entrada\r\n\r\n- Cadastro da Domínio conferido: CNPJ, código, nome, competências, módulos e Portal do Cliente.\r\n- Jornada do Cliente atualizada nas frentes Fiscal, DP e Paralegal.\r\n- Base Unificada e Notion atualizados e consistentes.\r\n- Tarefas de entrada criadas conforme a origem do cliente.\r\n- Contatos e grupo de WhatsApp conferidos.\r\n- Reunião de entrada/onboarding agendada e registrada.\r\n- Documentos aplicáveis recebidos, conferidos, arquivados e encaminhados às equipes.\r\n- Contabilidade anterior contatada e solicitações de transição acompanhadas, quando houver.\r\n- Certificado digital conferido e situação registrada.\r\n- Procuração RFB cadastrada e aceita pela IZZI.\r\n- Procuração DET/FGTS assinada, conferida e arquivada.\r\n- Procuração Agência Net/SEFAZ-DF concluída ou não aplicabilidade justificada.\r\n- Conectividade Social registrada e procuração arquivada.\r\n- Empregador Web acessível e procuração consultada, ou não aplicabilidade confirmada pelo DP.\r\n- Eventuais resets aprovados e novo acesso regularizado.\r\n- Evidências arquivadas e status atualizados.\r\n- Ausência de etapas obrigatórias pendentes."
        }
      ],
      "quantidade_paginas": 1
    }
  ],
  "pendencias": [
    {
      "titulo": "Editar o tópico 1.5 — Notion",
      "detalhe": "Revisar e editar o procedimento “Cadastrar o cliente na Base de Clientes do Notion”."
    },
    {
      "titulo": "Editar o tópico 5.2 — Conferir o onboarding e concluir o acompanhamento",
      "detalhe": "Revisar e editar o passo a passo da conferência do onboarding e da conclusão do acompanhamento."
    }
  ]
};

window.FLUXOS_PESQUISA = [
  {
    "titulo": "Agência Net: procuração SEFAZ-DF",
    "texto": "    Central de processos  Agência Net: procuração SEFAZ-DF  Conceder poderes fiscais pelo portal Agência Net quando o cliente pertence ao Distrito Federal.       3.3 · Procurações  Agência Net / SEFAZ-DF   Fluxo principal    Aplicabilidade  Confirmar cliente do DF  Verifique se o cliente é do Distrito Federal e se há CF/DF correspondente ao CNPJ.   →   Acesso  Entrar no portal Agência Net  Use o certificado digital do cliente e abra “Serviços” → “Procuração Eletrônica” → “Cadastrar Procuração Eletrônica”.   →   Tipo  Selecionar Para terceiros  Escolha “Para terceiros”, informe o CF/DF do cliente e clique em “Consultar”.    ↓    Procuradora  Preencher os dados da IZZI  Confira CNPJ, CRC, razão social e endereço na ficha atual. Informe o telefone do cliente ou da IZZI.   →   Poderes  Selecionar os poderes aprovados  O POP orienta selecionar todos os poderes; confira a autorização aplicável antes de avançar.   →   Validade  Conferir a opção Indeterminada  Selecione “Indeterminada” apenas se estiver disponível e autorizada. Revise e salve no portal.    ↓   Conclusão  Baixar e arquivar  Imprima ou baixe a procuração, renomeie com o nome do cliente e salve na pasta SEFAZ.     Se o cadastro não puder avançar    O cliente é do DF e possui CF/DF localizável?  Confirme o CNPJ na consulta de CF/DF antes de preencher o portal.   →    CF/DF encontrado  Siga o fluxo principal e confira os dados antes de salvar.    Cliente do DF sem CF/DF na consulta  Registre a ausência na Jornada do Cliente e informe os responsáveis para orientação.    Cliente fora do DF  Este POP não se aplica. Consulte a orientação do ente competente.       Pontos de conferência   Atenção:  Para empresas de fora do Distrito Federal, não é necessário emitir procuração SEFAZ-DF.   Procuração gerada e arquivada para cliente do DF.  Material de consulta operacional da IZZI. Consulte a etapa 3.3 na Central de POPs para o procedimento detalhado e as fontes.    ",
    "etapa": "procuracao_sefaz",
    "url": "fluxogramas/3.3-fluxograma-agencia-net-sefaz-df.html"
  },
  {
    "titulo": "Conectividade Social ICP V2",
    "texto": "    Central de processos  Conectividade Social ICP V2  Registrar certificado quando necessário e criar procuração para a equipe de DP.       3.4 · Procurações  Conectividade Social ICP V2   Fluxo principal    Início  Entrar no portal da CAIXA  Acesse “Conectividade Social ICP V2” com o certificado digital da empresa.   →   Registro  Verificar o certificado  Em “Registro” → “Registrar Certificado”, confira se o certificado da empresa já está registrado.   →   Se necessário  Registrar como Empresa  Selecione o perfil “Empresa”, aceite o contrato, baixe e arquive o comprovante de registro.    ↓    Outorga  Abrir Procuração → Outorgar  Inicie nova sessão quando necessário e confira os dados da empresa outorgante.   →   IZZI  Informar o CNPJ da procuradora  Selecione CNPJ e informe 30.182.037/0001-49; confira os dados carregados.   →   Serviços  Conferir serviços autorizados  Adicione os serviços aprovados, revise “Serviços Selecionados” e avance.    ↓   Conclusão  Confirmar e arquivar  Aceite o termo, confirme as empresas, baixe a procuração e atualize os controles.     Verificação do certificado    O portal informa que o certificado já está registrado?  Confira a mensagem antes de repetir o registro.   →    Sim: registro existente  Não registre novamente; vá direto a “Procuração” → “Outorgar”.    Não: registro pendente  Conclua o registro, baixe o contrato e depois siga para a outorga.       Pontos de conferência   Atenção:  O POP indica “Adicionar todos”; confira os serviços autorizados antes de confirmar.   Atenção:  O PDF orienta arquivar na pasta Receita Federal (RFB). Confirme se esse caminho continua vigente.   Procuração concluída, baixada e arquivada; confirmação registrada.  Material de consulta operacional da IZZI. Consulte a etapa 3.4 na Central de POPs para o procedimento detalhado e as fontes.    ",
    "etapa": "procuracao_conectividade",
    "url": "fluxogramas/3.4-fluxograma-conectividade-social-icp-v2.html"
  },
  {
    "titulo": "e-CAC: procuração RFB",
    "texto": "\r\n \r\n   Central de processos  e-CAC: procuração RFB  Fluxo para cadastrar a autorização da IZZI e concluir o aceite com o certificado digital da empresa.    \r\n   3.1 · Procurações  e-CAC · gov.br · Assinador Serpro   Fluxo principal \r\n \r\n  Início  Acessar o e-CAC  Abra uma janela anônima e entre com o certificado digital do cliente.   → \r\n  Navegação  Minhas Autorizações de Acesso  Acesse “Autorizações de Acesso (Procurações)” e depois “Minhas Autorizações de Acesso”. Entre com gov.br se o portal solicitar.   → \r\n  Nova autorização  Iniciar cadastro da IZZI  Clique em “Nova Autorização” e informe o CNPJ 30.182.037/0001-49 como pessoa autorizada.  \r\n \r\n ↓ \r\n \r\n  Validade  Definir o prazo de 5 anos  Para a IZZI, usar cinco anos e a data final um dia antes da data correspondente, conforme a orientação operacional recebida.   → \r\n  Serviços  Autorizar todos os serviços  Na aba “Serviços”, selecionar “Todos” para a IZZI e avançar.   → \r\n  Assinatura  Assinar com o certificado do cliente  Revise os dados, clique em “Assinar” e selecione o certificado digital do cliente. Confirme a mensagem “Autorização registrada com sucesso!”.  \r\n \r\n ↓   Aceite pela IZZI  Entrar com o certificado da IZZI e validar  Abra uma nova sessão do e-CAC com o certificado da IZZI. Em “Minhas Autorizações de Acesso” → “Recebidas”, localize a procuração do cliente e clique em “Validar” → “Confirmar”. Depois, visualize e salve o PDF.  \r\n \r\n  Se já existir uma autorização vigente    O portal informa que já existe uma autorização vigente?  Cancelar o novo cadastro e conferir a lista de autorizações.   →    IZZI na lista, validade de 5 anos  Conferir o nome, os poderes e o vencimento. Na sessão da IZZI, verificar em “Recebidas” se a autorização foi validada antes de encerrar.    IZZI na lista, prazo menor que 5 anos  Excluir pela lixeira e repetir o fluxo para cadastrar novamente com a validade orientada.    Não encontrou ou não conseguiu confirmar  Não presumir que o aceite está concluído. Conferir os dados e encaminhar a divergência para validação interna.     \r\n  Resumo de execução  \r\n  1   Preparar os certificados  Certificado do cliente para criar a autorização; certificado da IZZI para o aceite.   \r\n  2   Criar a autorização no e-CAC  Entrar em “Minhas Autorizações”, iniciar uma nova autorização e informar o CNPJ da IZZI.   \r\n  3   Configurar validade e serviços  Aplicar a validade de cinco anos com ajuste de um dia e selecionar todos os serviços.   \r\n  4   Assinar e confirmar  Assinar a criação com o certificado do cliente. Depois, acessar o e-CAC com o certificado da IZZI e validar a procuração em “Recebidas”.   \r\n   Antes de concluir:  confirme em “Recebidas” que a procuração está validada pela IZZI e que o prazo está correto. Uma autorização já vigente pode exigir apenas conferência, sem novo cadastro.  \r\n Concluído quando a autorização estiver registrada, validada pela IZZI e com o PDF salvo. \r\n Material de consulta operacional da IZZI. O conteúdo do fluxo foi organizado a partir das instruções fornecidas para este processo. \r\n \r\n \r\n \r\n",
    "etapa": "procuracao_rfb",
    "url": "fluxogramas/3.1-fluxograma-ecac-procuracao-rfb.html"
  },
  {
    "titulo": "SPE: procuração DET/FGTS",
    "texto": "    Central de processos  SPE: procuração DET/FGTS  Criar e assinar a procuração trabalhista, incluindo os poderes previstos.       3.2 · Procurações  SPE / gov.br / Assinador Serpro   Fluxo principal    Início  Acessar o SPE  Abra o Sistema de Procurações Eletrônicas e entre com o certificado digital do cliente.   →   Perfil  Confirmar Meu Perfil  Em “Definir Perfil”, selecione “Meu Perfil” e confirme.   →   Nova procuração  Informar os dados da IZZI  Clique em “Criar Procuração”, confira o e-mail do cliente e informe o CNPJ 30.182.037/0001-49 e o e-mail do DP.    ↓    Poderes  Selecionar DET, FGTS e processo trabalhista  Inclua os poderes autorizados. No FGTS Digital, confira Bloqueio e Estorno, Gestão do Histórico e Parcelamento.   →   Validade  Definir a data final  Use a regra de validade confirmada internamente. O PDF indica cinco anos; o rascunho menciona ajuste de um dia.   →   Assinatura  Revisar e assinar  Avance, revise os dados e assine com o certificado correto no Assinador Serpro.    ↓   Conclusão  Baixar e conferir a procuração  Confirme o cadastro no portal, baixe o documento, renomeie, arquive e atualize os controles.     Se a assinatura não prosseguir    O Assinador Serpro apresenta erro de integração?  Interrompa a assinatura e confira a configuração do assinador oficial.   →    Aviso de conexão insegura  Não aceite a exceção local 127.0.0.1 sem validação técnica. O procedimento antigo contém essa instrução.    Assinador autorizado  Volte ao SPE, conclua a assinatura e confirme o documento gerado.       Pontos de conferência   Atenção:  Validade: cinco anos no PDF; cinco anos menos um dia no rascunho. Confirmar a regra antes de preencher.   Atenção:  Poderes: conferir o escopo autorizado para o cliente e os três itens do FGTS Digital.   Procuração assinada, conferida e salva, com status atualizado.  Material de consulta operacional da IZZI. Consulte a etapa 3.2 na Central de POPs para o procedimento detalhado e as fontes.    ",
    "etapa": "procuracao_det",
    "url": "fluxogramas/3.2-fluxograma-spe-procuracao-det-fgts.html"
  },
  {
    "etapa": "procuracao_fapweb",
    "titulo": "FapWeb - procuração eletrônica",
    "texto": "FAP Web · Fator Acidentário de Prevenção · Vincular e-CNPJ · Concessão de acesso · CNPJ raiz do outorgante e do outorgado · Vigência de cinco anos · Planilha FapWeb",
    "url": "fluxogramas/3.5-fluxograma-fapweb.html"
  }
];
