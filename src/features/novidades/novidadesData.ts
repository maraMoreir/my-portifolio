/**
 * "Novidades": what changed recently in the technologies Silmara works with.
 * Every item is a short, didactic summary written from an official page that
 * was opened and checked before being added here; the link to that page is
 * shown at the end of each card. To add an item, open the official source,
 * write the summary in Portuguese and add it at the top of NOVIDADES.
 */

export interface Novidade {
  id: string;
  title: string;
  /** Category, as in the Tecnologias section (Backend, Frontend...). */
  category: Category;
  /** Technologies from the Tecnologias list this item is about (used by the filters). */
  topics: string[];
  /** Publication date of the official source (YYYY-MM-DD). */
  publishedAt: string;
  /** Didactic summary: one or two short paragraphs. */
  summary: string[];
  /** The main points, one line each. */
  highlights: string[];
  source: { name: string; url: string };
}

export const CATEGORIES = [
  'Backend',
  'Frontend',
  'Dados & Infraestrutura',
  'Mensageria & Arquitetura',
  'Enterprise & Integrações',
  'Inteligência Artificial',
] as const;

export type Category = (typeof CATEGORIES)[number];

/** Date the list below was last reviewed against the official sources. */
export const LAST_REVIEWED_AT = '2026-12-08';

export const NOVIDADES: Novidade[] = [
  {
    id: 'docker-vmm-ga',
    title: 'Docker VMM está disponível: o Docker Desktop ganhou um motor de virtualização próprio',
    category: 'Dados & Infraestrutura',
    topics: ['Docker'],
    publishedAt: '2026-12-01',
    summary: [
      'No Mac e no Windows, os containers do Docker Desktop rodam dentro de uma máquina virtual Linux. Quem cuida dessa máquina é o VMM (virtual machine monitor). Até agora o Docker usava um VMM de terceiros; com o Docker VMM, ele passa a ter o seu, feito sob medida para containers.',
      'O ganho aparece principalmente no acesso a arquivos entre a sua máquina e o container, que é o que pesa no ciclo de editar, compilar e testar.',
    ],
    highlights: [
      'Disponível no Docker Desktop 4.101, para macOS, Windows (x86) e Linux.',
      'Nos testes do Docker no Windows, uma busca no código ficou 19,5 vezes mais rápida que no WSL 2.',
      'A memória volta para o sistema quando os containers terminam.',
      'Vai virar o padrão das novas instalações aos poucos; quem já usa WSL 2 ou Hyper-V continua onde está até trocar.',
    ],
    source: { name: 'Docker Blog', url: 'https://docker.com/blog/announcing-docker-vmm-ga' },
  },
  {
    id: 'postgresql-19',
    title: 'PostgreSQL 19: REPACK sem travar a tabela e "get or create" em um comando',
    category: 'Dados & Infraestrutura',
    topics: ['PostgreSQL'],
    publishedAt: '2026-11-19',
    summary: [
      'A nova versão do PostgreSQL traz ferramentas para manutenção do dia a dia e alguns atalhos de SQL que simplificam o código da aplicação.',
      'O destaque para quem administra é o REPACK: ele recupera o espaço de tabelas inchadas e, com CONCURRENTLY, faz isso sem bloquear leituras e escritas. Ele substitui o VACUUM FULL e o CLUSTER, que continuam existindo por compatibilidade.',
    ],
    highlights: [
      'ON CONFLICT DO SELECT: o INSERT devolve a linha que já existia, o clássico "busca ou cria" em um comando só.',
      'COPY passa a exportar em JSON.',
      'Funções de janela como lag() e lead() aceitam IGNORE NULLS.',
      'Verificação de chave estrangeira mais rápida: quase o dobro de velocidade em inserts em massa, nos testes do projeto.',
      'JIT desligado por padrão e aviso ao autenticar com md5, que está sendo descontinuado.',
    ],
    source: { name: 'PostgreSQL.org', url: 'https://postgresql.org/about/news/postgresql-19-released-3449' },
  },
  {
    id: 'azure-ignite-2026',
    title: 'Microsoft Ignite 2026: o que chegou ao Azure',
    category: 'Dados & Infraestrutura',
    topics: ['Microsoft Azure', 'PostgreSQL'],
    publishedAt: '2026-11-17',
    summary: [
      'No Ignite 2026, a Microsoft apresentou o Azure como uma plataforma pensada para rodar IA e agentes em produção. Para quem desenvolve, as novidades se dividem em infraestrutura, banco de dados e agentes que ajudam na operação.',
      'Vale prestar atenção no que já está disponível (GA) e no que ainda é preview.',
    ],
    highlights: [
      'GA: Azure HorizonDB, banco gerenciado compatível com PostgreSQL, com índice vetorial embutido.',
      'GA: máquinas virtuais Cobalt 200, com até 50% mais desempenho de CPU que as Cobalt 100.',
      'GA: agente de deploy do Azure Copilot, que transforma requisitos em linguagem natural em workloads publicados.',
      'GA: health models do Azure Monitor, uma visão em tempo real da arquitetura da aplicação.',
      'Preview: controles corporativos para o Azure SRE Agent.',
    ],
    source: {
      name: 'Blog do Azure',
      url: 'https://azure.microsoft.com/en-us/blog/microsoft-ignite-2026-whats-new-in-azure-the-platform-purpose-built-for-ai/',
    },
  },
  {
    id: 'dotnet-11',
    title: '.NET 11 lançado: async no runtime, Zstandard e FullJoin no LINQ',
    category: 'Backend',
    topics: ['.NET', 'C#'],
    publishedAt: '2026-11-12',
    summary: [
      'O .NET 11 já está disponível (GA) e chega com o C# 15 como versão padrão da linguagem.',
      'Para quem faz backend, as mudanças estão no runtime, nas bibliotecas e no SDK.',
    ],
    highlights: [
      'Runtime Async: o async/await passa a ser tratado pelo próprio runtime, com menos custo e stack traces mais limpos.',
      'Bibliotecas: compressão Zstandard, FullJoin no LINQ, tipos Decimal32/64/128 e saída em JSON Lines.',
      'Validação assíncrona em DataAnnotations e Options.',
      'SDK: dotnet run -e para variáveis de ambiente e build de containers multiarquitetura com Podman.',
    ],
    source: {
      name: 'Microsoft Learn',
      url: 'https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/overview',
    },
  },
  {
    id: 'csharp-15',
    title: 'C# 15: union types e hierarquias fechadas',
    category: 'Backend',
    topics: ['C#', '.NET'],
    publishedAt: '2026-11-10',
    summary: [
      'A novidade mais esperada do C# 15 são os union types. Com a palavra-chave union você declara um tipo que é "um entre vários": public union Pet(Cat, Dog, Bird);. O compilador confere se o switch trata todos os casos, então esquecer um deles vira erro de compilação, não bug em produção.',
      'O modificador closed completa a ideia: uma classe closed só pode ser herdada dentro do mesmo assembly, e o compilador conhece todos os subtipos. É uma forma direta de modelar estados de domínio.',
    ],
    highlights: [
      'Argumentos em collection expressions: [with(capacity: 10), .. itens].',
      'Indexadores de extensão, dentro de blocos extension.',
      'break e continue com rótulo, para sair de laços aninhados sem variável de controle.',
      'Regras novas de segurança de memória, ainda em preview.',
    ],
    source: { name: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15' },
  },
  {
    id: 'aspnet-core-11',
    title: 'ASP.NET Core 11 para APIs: OpenAPI 3.2 por padrão e SignalR que renova o token',
    category: 'Backend',
    topics: ['ASP.NET Core', 'APIs REST', 'WebSockets', 'JWT'],
    publishedAt: '2026-11-18',
    summary: [
      'O ASP.NET Core 11 mexe em pontos que aparecem em quase toda API: documentação OpenAPI, validação, autenticação e observabilidade.',
      'Duas mudanças podem quebrar comportamento existente e merecem teste antes de atualizar: o documento OpenAPI gerado passa a ser 3.2, e os filtros de minimal API agora rodam mesmo quando o binding dos parâmetros falha.',
    ],
    highlights: [
      'OpenAPI 3.2 por padrão; para continuar na 3.1, configure OpenApiVersion.',
      'Atributo [ShortCircuit]: o endpoint responde sem passar pelo resto do pipeline, bom para health checks.',
      'SignalR mantém a conexão aberta quando o token (bearer) expira, renovando a autenticação.',
      'OpenTelemetry nativo na fonte Microsoft.AspNetCore, sem pacote extra de instrumentação.',
      'Validação assíncrona com AsyncValidationAttribute e IAsyncValidatableObject.',
    ],
    source: {
      name: 'Microsoft Learn',
      url: 'https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-11',
    },
  },
  {
    id: 'ef-core-11',
    title: 'EF Core 11 (em desenvolvimento): SQL mais enxuto nos joins e busca vetorial no SQL Server',
    category: 'Backend',
    topics: ['Entity Framework Core', 'SQL Server'],
    publishedAt: '2026-08-10',
    summary: [
      'O EF Core 11 é a próxima versão do ORM, feita para o .NET 11, e a documentação oficial ainda a marca como em desenvolvimento. Ela destaca um SQL melhor para consultas com Include de relações um-para-um: joins desnecessários saem da consulta, com ganhos de 22% a 29% nos benchmarks publicados.',
      'Para quem usa SQL Server, chegam índices vetoriais e busca vetorial, úteis para busca semântica com IA. No SQL Server esse recurso ainda é experimental, então a API pode mudar.',
    ],
    highlights: [
      'FullJoin vira FULL JOIN, e MaxBy/MinBy passam a ser traduzidos para SQL.',
      'dotnet ef database update --add cria e aplica a migration em um passo.',
      'Opções padrão do CLI em .config/dotnet-ef.json.',
      'UseSqlServer passa a assumir o nível de compatibilidade 160 (SQL Server 2022).',
    ],
    source: {
      name: 'Microsoft Learn',
      url: 'https://learn.microsoft.com/en-us/ef/core/what-is-new/ef-core-11.0/whatsnew',
    },
  },
  {
    id: 'claude-fable-5-2',
    title: 'Claude Fable 5.2: modelo mais rápido para programação e agentes',
    category: 'Inteligência Artificial',
    topics: ['Desenvolvimento com IA', 'Agentes de IA'],
    publishedAt: '2026-11-09',
    summary: [
      'A Anthropic lançou o Claude Fable 5.2, disponível para todos os usuários e pela API com o identificador claude-fable-5-2. Ele responde até 30% mais rápido que a versão 5.1.',
      'A própria Anthropic recomenda começar pelo Opus 5.5 na maior parte do trabalho de código e subir para o Fable nas tarefas mais difíceis. O Fable também pode atuar como orquestrador, delegando tarefas simples a modelos menores.',
    ],
    highlights: [
      'Preço: US$ 8 por milhão de tokens de entrada e US$ 40 por milhão de saída.',
      'Modo rápido opcional, até 2,5x mais veloz, no Claude Code e na API.',
      'Disponível também na AWS, no Google Cloud e no Microsoft Azure.',
    ],
    source: { name: 'Anthropic', url: 'https://www.anthropic.com/claude-fable-and-mythos-5-2' },
  },
  {
    id: 'agent-skills-aaif',
    title: 'Agent Skills vira padrão aberto na Linux Foundation',
    category: 'Inteligência Artificial',
    topics: ['Desenvolvimento em modo agente', 'Design Docs com IA'],
    publishedAt: '2026-10-22',
    summary: [
      'Uma skill é uma pasta com um arquivo SKILL.md que ensina um agente de IA a fazer uma tarefa específica, podendo incluir scripts e material de referência. É uma forma de documentar um processo uma vez e deixar que o agente siga esse roteiro sempre que precisar.',
      'O formato nasceu no Claude Code e já é usado por mais de 70 plataformas de agentes. Agora a Anthropic doou o padrão para a Agentic AI Foundation, da Linux Foundation.',
    ],
    highlights: [
      'A especificação fica em agentskills.io e pode ser usada sem fazer parte da fundação.',
      'Mantida por engenheiros de Anthropic, Google, OpenAI e outras empresas.',
      'O roteiro inclui versões numeradas e orientações de segurança para quem escreve e instala skills.',
    ],
    source: {
      name: 'Anthropic',
      url: 'https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation',
    },
  },
  {
    id: 'rabbitmq-4-4',
    title: 'RabbitMQ 4.4: mensagens agendadas nativas nas quorum queues',
    category: 'Mensageria & Arquitetura',
    topics: ['RabbitMQ', 'Arquitetura orientada a eventos'],
    publishedAt: '2026-10-20',
    summary: [
      'Agendar uma mensagem para "entregar só amanhã às 9h" costumava exigir plugin ou filas auxiliares. Na 4.4, as quorum queues do RabbitMQ open source fazem isso sozinhas: o produtor informa a hora de entrega e a mensagem só fica disponível para os consumidores nesse momento.',
      'Também dá para o consumidor adiar uma mensagem e buscá-la depois com um token, o que ajuda em fluxos que esperam outro evento antes de continuar.',
    ],
    highlights: [
      'Réplicas das quorum queues espalhadas por zona de disponibilidade.',
      'Suporte a Erlang/OTP 29, com troca de chaves pós-quântica preferida no TLS 1.3.',
      'STOMP nativo, com menos processos e menos memória por conexão.',
    ],
    source: { name: 'Blog do RabbitMQ', url: 'https://www.rabbitmq.com/blog/2026/10/20/rabbitmq-4.4-release' },
  },
  {
    id: 'keycloak-26-8',
    title: 'Keycloak 26.8: SCIM, credenciais verificáveis e delegação para agentes de IA',
    category: 'Backend',
    topics: ['Keycloak', 'JWT'],
    publishedAt: '2026-10-01',
    summary: [
      'O Keycloak 26.8 passa a suportar SCIM, o padrão para criar e atualizar usuários e grupos automaticamente entre sistemas de identidade. Na prática, menos script próprio para sincronizar cadastros.',
      'Em preview, a delegação por token exchange permite que um agente de IA ou uma automação aja em nome do usuário, com consentimento e permissões controladas.',
    ],
    highlights: [
      'Multi-cluster v2 suportado: o modo stateless guarda a sessão no banco, sem Infinispan externo.',
      'Emissão de credenciais verificáveis (OID4VCI) em preview; login com credenciais de carteira (OID4VP) experimental.',
      'Índices de banco que faltam passam a ser criados automaticamente em segundo plano.',
    ],
    source: { name: 'Keycloak.org', url: 'https://www.keycloak.org/2026/10/keycloak-2680-released.html' },
  },
  {
    id: 'react-19-3',
    title: 'React 19.3: View Transitions estáveis e refs em Fragment',
    category: 'Frontend',
    topics: ['React', 'JavaScript'],
    publishedAt: '2026-09-09',
    summary: [
      'O componente <ViewTransition> saiu do experimental. Ele anima elementos que entram, saem ou mudam de lugar usando a View Transition API do navegador, e a animação acontece nas atualizações marcadas como transição, como as feitas dentro de startTransition.',
      'Com addTransitionType você diz o motivo da transição (por exemplo, "próximo" ou "anterior") e escolhe uma animação diferente para cada caso.',
    ],
    highlights: [
      'Ref em <Fragment>: controla um grupo de elementos irmãos sem precisar de uma <div> extra.',
      'use(browser()) faz um componente renderizar só no navegador.',
      'Suporte a Trusted Types, que reforça a proteção contra XSS.',
      'Transições lentas deixam de travar outras transições independentes.',
    ],
    source: { name: 'Blog do React', url: 'https://react.dev/blog/2026/09/09/react-19-3' },
  },
  {
    id: 'mcp-2026-07-28',
    title: 'MCP 2026-07-28: o protocolo de ferramentas para IA ficou stateless',
    category: 'Inteligência Artificial',
    topics: ['Protocolos de Comunicação', 'Desenvolvimento de Agentes'],
    publishedAt: '2026-07-28',
    summary: [
      'O MCP (Model Context Protocol) é o padrão que conecta modelos de IA a ferramentas e dados. A versão 2026-07-28 da especificação removeu o handshake inicial e o ID de sessão: cada requisição carrega tudo o que precisa. Assim, qualquer instância do servidor atende qualquer chamada, o que facilita rodar MCP em serverless e atrás de balanceador.',
      'Para quem opera, as requisições HTTP passam a trazer os cabeçalhos Mcp-Method e Mcp-Name, e gateways conseguem rotear sem ler o corpo.',
    ],
    highlights: [
      'Autorização mais rígida: o cliente precisa validar o parâmetro iss do servidor de autorização.',
      'Respostas de listagem podem ser cacheadas (ttlMs e cacheScope).',
      'Tasks e MCP Apps viraram extensões oficiais.',
      'Roots, Sampling, Logging e o transporte HTTP+SSE antigo foram descontinuados, com suporte por mais 12 meses.',
    ],
    source: { name: 'Blog do MCP', url: 'https://blog.modelcontextprotocol.io/posts/2026-07-28/' },
  },
  {
    id: 'typescript-7',
    title: 'TypeScript 7.0: compilador reescrito em Go, até 12x mais rápido',
    category: 'Frontend',
    topics: ['TypeScript', 'JavaScript'],
    publishedAt: '2026-07-08',
    summary: [
      'O compilador do TypeScript foi portado para Go, com processamento em paralelo. Segundo a Microsoft, builds completos ficam de 8 a 12 vezes mais rápidos; no código do VS Code, o build caiu de 125,7 s para 10,6 s.',
      'A instalação continua igual (npm install -D typescript), mas os padrões mudaram: strict passa a vir ligado e opções antigas, como target es5 e baseUrl, agora dão erro.',
    ],
    highlights: [
      'Código que compila sem avisos no TypeScript 6.0 deve compilar igual no 7.0.',
      'Ainda não há API programática; ela está prevista para a 7.1.',
      'Ferramentas que embutem o TypeScript, como os templates do Angular, continuam no 6.0 por enquanto.',
      'Dá para manter as duas versões lado a lado com o pacote @typescript/typescript6.',
    ],
    source: {
      name: 'Blog do TypeScript',
      url: 'https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/',
    },
  },
  {
    id: 'openui5-1-149',
    title: 'OpenUI5 1.149: calendário com recorrência e utilitários de debug',
    category: 'Frontend',
    topics: ['SAP UI5'],
    publishedAt: '2026-06-11',
    summary: [
      'A versão 1.149 do OpenUI5, a base open source do SAPUI5, traz melhorias pontuais em controles usados em apps Fiori.',
      'O SinglePlanningCalendar passa a aceitar compromissos recorrentes (diários, semanais, mensais ou personalizados), e o console do navegador ganha um objeto global ui5, ainda experimental, para inspecionar módulos e controles.',
    ],
    highlights: [
      'NavigationListItem ganha a agregação tag, para contadores e indicadores de status.',
      'MultiComboBox e MultiInput limpam a entrada inválida ao perder o foco.',
      'sap.m.ActionSheet foi descontinuado; use sap.m.Menu e sap.m.MenuItem.',
    ],
    source: {
      name: 'Documentação do OpenUI5',
      url: 'https://ui5.github.io/docs/01_Whats-New/what-s-new-in-openui5-1-149-8591ff4.md',
    },
  },
  {
    id: 'mysql-9-7-lts',
    title: 'MySQL 9.7 LTS: nova linha de suporte longo, com recursos que eram só da Enterprise',
    category: 'Dados & Infraestrutura',
    topics: ['MySQL'],
    publishedAt: '2026-06-09',
    summary: [
      'O MySQL 9.7 inaugura uma nova linha LTS (Long-Term Support), indicada para quem prefere um conjunto estável de recursos e um período de suporte mais longo do que as versões de inovação.',
      'A Oracle também levou para a edição Community vários recursos que antes eram exclusivos da Enterprise.',
    ],
    highlights: [
      'Hypergraph Optimizer na edição Community.',
      'INSERT, UPDATE e DELETE em JSON Duality Views.',
      'Métricas do applier de replicação e estatísticas de controle de fluxo do Group Replication.',
      'Telemetria na edição Community.',
    ],
    source: {
      name: 'Blog do MySQL (Oracle)',
      url: 'https://blogs.oracle.com/mysql/mysql-9-7-lts-is-here-upgrade-and-modernize-on-a-stronger-community-edition',
    },
  },
  {
    id: 'angular-22',
    title: 'Angular v22: Signal Forms e sinais assíncronos estáveis',
    category: 'Frontend',
    topics: ['Angular', 'TypeScript'],
    publishedAt: '2026-06-03',
    summary: [
      'Com a v22, a abordagem do Angular baseada em signals fica completa: Signal Forms (formulários construídos sobre signals), Asynchronous Signals e Angular Aria saem do experimental e passam a ser estáveis.',
      'Na prática, dá para usar essas APIs em produção sem medo de mudanças incompatíveis a cada versão.',
    ],
    highlights: [
      'Signal Forms, Asynchronous Signals e Angular Aria estáveis.',
      'Melhorias de template para deixar o código mais claro.',
      'Ajustes de desempenho, sintaxe e tipagem nas APIs do core.',
      'Suporte atualizado para fluxos de desenvolvimento com IA.',
    ],
    source: { name: 'Angular.dev', url: 'https://angular.dev/events/v22' },
  },
  {
    id: 'sap-sapphire-2026',
    title: 'SAP Sapphire 2026: Business AI Platform e agentes Joule no ERP',
    category: 'Enterprise & Integrações',
    topics: ['SAP ERP', 'Agentes de IA'],
    publishedAt: '2026-05-12',
    summary: [
      'A SAP apresentou a SAP Business AI Platform, que junta a SAP BTP, o SAP Business Data Cloud e o SAP Business AI em um só ambiente. Dentro dela ficam o SAP Knowledge Graph, que dá aos agentes um mapa das entidades e processos do negócio, e o Joule Studio, para criar agentes e fluxos.',
      'A SAP também anunciou mais de 50 assistentes Joule, que coordenam mais de 200 agentes especializados em finanças, supply chain, compras, RH e atendimento.',
    ],
    highlights: [
      'Clientes RISE with SAP recebem três assistentes Joule ativados no primeiro ano.',
      'Ferramentas de migração com agentes, que segundo a SAP reduzem em mais de 35% o esforço de migrar o ERP.',
      'Claude, da Anthropic, entre os modelos que movem os agentes Joule.',
      'O anúncio não traz datas de disponibilidade geral da plataforma.',
    ],
    source: { name: 'SAP News Center', url: 'https://news.sap.com/2026/05/sap-sapphire-sap-unveils-autonomous-enterprise/' },
  },
  {
    id: 'rabbitmq-4-3',
    title: 'RabbitMQ 4.3: retry com atraso nativo e fim do Mnesia',
    category: 'Mensageria & Arquitetura',
    topics: ['RabbitMQ', 'Arquitetura orientada a eventos'],
    publishedAt: '2026-04-23',
    summary: [
      'Tentar de novo uma mensagem que falhou, esperando um pouco entre as tentativas, costumava exigir filas auxiliares com TTL e dead-letter. Na 4.3, a própria quorum queue separa a mensagem e a devolve depois de um atraso que cresce a cada tentativa, até um máximo configurado.',
      'A mudança que pede atenção no upgrade: o Mnesia foi removido e o Khepri passa a ser o único armazenamento de metadados do cluster.',
    ],
    highlights: [
      '32 níveis de prioridade estrita nas quorum queues (antes eram dois).',
      'Recomendação oficial: habilitar a feature flag khepri_db antes de atualizar.',
      'As estratégias de partição pause_minority, pause_if_all_down e autoheal saíram junto com o Mnesia.',
    ],
    source: { name: 'Blog do RabbitMQ', url: 'https://www.rabbitmq.com/blog/2026/04/23/rabbitmq-4.3-release' },
  },
  {
    id: 'kubernetes-1-36',
    title: 'Kubernetes v1.36: user namespaces estáveis e Service ExternalIPs descontinuado',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-04-22',
    summary: [
      'A v1.36 ("Haru") trouxe 70 melhorias: 18 viraram estáveis, 25 entraram em beta e 25 em alpha.',
      'Um destaque de segurança é o suporte estável a user namespaces: o root dentro do container passa a ser um usuário sem privilégios no host, o que limita o estrago se alguém escapar do container.',
    ],
    highlights: [
      'Estáveis: métricas PSI, snapshots em grupo de volumes e validação declarativa da API.',
      'Beta: ajuste de CPU e memória no nível do pod sem reiniciar.',
      'Service ExternalIPs foi descontinuado; vale revisar quem usa.',
    ],
    source: { name: 'Blog do Kubernetes', url: 'https://kubernetes.io/blog/2026/04/22/kubernetes-v1-36-release/' },
  },
  {
    id: 'redis-8-6',
    title: 'Redis 8.6: streams sem mensagem duplicada e novas políticas de eviction',
    category: 'Dados & Infraestrutura',
    topics: ['Redis', 'Arquitetura orientada a eventos'],
    publishedAt: '2026-02-10',
    summary: [
      'Quando um produtor cai e reenvia, uma mesma mensagem pode entrar duas vezes num stream. O Redis 8.6 resolve isso com produção idempotente: o produtor manda um identificador e o Redis ignora a repetição.',
      'Também chegaram as políticas de eviction LRM (least recently modified), em que só escritas contam como uso. Elas servem para dados muito lidos que já não mudam.',
    ],
    highlights: [
      'Idempotência em streams com IDMP e IDMPAUTO.',
      'Comando HOTKEYS para achar chaves que consomem CPU ou rede demais.',
      'Autenticação mTLS automática: o certificado do cliente vira o usuário da ACL.',
      'Segundo o Redis, mais de 5x de throughput em relação ao Redis 7.2 num cenário de cache.',
    ],
    source: {
      name: 'Blog do Redis',
      url: 'https://redis.io/blog/announcing-redis-86-performance-improvements-streams/',
    },
  },
];
