/**
 * "Novidades": what changed recently in the technologies Silmara works with.
 * Every item is a short, didactic summary written from an official page that
 * was opened and checked before being added here; the link to that page is
 * shown at the end of each card and of each article page. To add an item,
 * open the official source, write the card summary and the longer article in
 * Portuguese and add it at the top of NEWS_ITEMS. The id is the page's URL slug.
 */

export interface NewsItem {
  id: string;
  title: string;
  category: Category;
  topics: string[];
  publishedAt: string;
  summary: string[];
  highlights: string[];
  article: ArticleSection[];
  source: { name: string; url: string };
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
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

export const LAST_REVIEWED_AT = '2027-01-02';

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'postgresql-credcheck-6-1-security-release',
    title: 'credcheck 6.1: extensão de senhas do PostgreSQL corrige falhas de segurança e pede atualização',
    category: 'Dados & Infraestrutura',
    topics: ['PostgreSQL'],
    publishedAt: '2027-01-01',
    summary: [
      'O credcheck, extensão que aplica regras de senha no PostgreSQL, ganhou a versão 6.1. O anúncio, publicado no site do PostgreSQL em 1º de janeiro de 2027, trata a versão principalmente como uma correção de segurança e pede que todos atualizem.',
      'Uma das falhas permitia que um usuário sem privilégios descobrisse a senha de qualquer papel do banco. Quem não usa essa extensão não é afetado: o problema não está no PostgreSQL em si.',
    ],
    highlights: [
      'Com a política de reuso de senha ligada, um usuário comum podia descobrir a senha de outros papéis.',
      'Era possível escapar da troca obrigatória de senha no primeiro login e ler dados.',
      'O gatilho opcional de aviso de expiração, no PostgreSQL 17 ou superior, permitia executar código como superusuário.',
      'Em alguns casos, senhas apareciam em texto puro no log do servidor.',
      'Atualizar exige reiniciar o PostgreSQL e rodar ALTER EXTENSION credcheck UPDATE em cada banco.',
    ],
    article: [
      {
        heading: 'O que é o credcheck',
        paragraphs: [
          'É uma extensão open source mantida pela HexaCluster. Ela acrescenta ao PostgreSQL regras para usuários e senhas, como impedir o reuso de senhas antigas, exigir validade e bloquear quem erra o login muitas vezes.',
          'Por ser instalada à parte, ela só existe nos servidores em que alguém decidiu usá-la. Para conferir, consulte a tabela pg_extension em cada banco e veja se credcheck aparece em shared_preload_libraries.',
        ],
      },
      {
        heading: 'A falha que revelava senhas',
        paragraphs: [
          'A política de reuso compara a senha nova com as anteriores. O problema era a ordem: essa comparação acontecia antes de verificar se a pessoa tinha permissão para mudar aquela senha. Pela mensagem de erro, dava para saber se o palpite estava certo.',
          'Na prática, um usuário comum podia testar senhas de qualquer papel. Essas tentativas também não entravam na contagem de credcheck.max_auth_failure, o limite que bloqueia quem erra demais.',
        ],
      },
      {
        heading: 'As outras três correções de segurança',
        paragraphs: [
          'A primeira envolve a troca obrigatória de senha: por um caminho alternativo do protocolo, chamado fastpath, o papel conseguia ler dados sem trocar a senha. A segunda está no gatilho opcional que avisa sobre a expiração. Sua função roda com privilégios elevados e não fixava o search_path, então quem podia criar objetos em um schema conseguia executar código como superusuário.',
          'A terceira é a exposição de senhas no log, mesmo com credcheck.no_password_logging. Acontecia com standard_conforming_strings desligado, no contexto de erros em PL/pgSQL e na opção sslpassword de conexões com servidores externos. Agora esses casos são mascarados.',
        ],
      },
      {
        heading: 'O que há de novo',
        paragraphs: [
          'A versão permite negar logins em certos dias da semana ou horários. Também traz credcheck.whitelist_password_valid, que dispensa alguns papéis da regra de validade sem abrir mão das demais verificações.',
          'O histórico de senhas passou a respeitar transações: criar, alterar, renomear ou remover um papel só muda o histórico quando a transação é confirmada.',
        ],
      },
      {
        heading: 'Como atualizar',
        paragraphs: [
          'Depois de instalar a nova versão, reinicie o PostgreSQL para recarregar a biblioteca e rode ALTER EXTENSION credcheck UPDATE em cada banco que a usa. Com réplicas, atualize primeiro as standbys e depois o servidor primário. A extensão funciona do PostgreSQL 12 ao 19.',
          'Quem usa o gatilho de aviso tem um passo a mais, em cada banco onde ele foi instalado: ALTER FUNCTION warning_valid_until() SET search_path = pg_catalog, pg_temp. Sem isso, atualizar a extensão não basta para essa falha.',
          'Como cuidado adicional, vale procurar senhas em logs antigos, inclusive em cópias enviadas a ferramentas de observabilidade, e trocar as que tiverem sido expostas. Essa recomendação é nossa, não do anúncio.',
        ],
      },
    ],
    source: {
      name: 'PostgreSQL News (anúncio do credcheck)',
      url: 'https://www.postgresql.org/about/news/credcheck-v61-has-been-released-3511/',
    },
  },
  {
    id: 'kubernetes-v1-38-node-drain-progress-alpha',
    title: 'Kubernetes v1.38: o kubectl drain passa a informar se o nó está sendo esvaziado (alpha)',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-12-31',
    summary: [
      'Na versão 1.38, o kubectl drain pode registrar no próprio nó que o esvaziamento começou, terminou ou falhou. Assim, outras ferramentas conseguem acompanhar a operação sem depender do terminal de quem rodou o comando.',
      'O recurso está em alpha, vem desligado e é ativado por uma variável de ambiente. Ele só informa: nenhum componente central do Kubernetes muda de comportamento por causa disso.',
    ],
    highlights: [
      'Duas condições aparecem no nó: DrainInProgress e Drained.',
      'Para ativar, use KUBECTL_DRAIN_NODE_CONDITIONS=true com o kubectl v1.38 ou superior.',
      'Drained=True não garante que o nó esteja sem Pods nem que possa ser desligado.',
      'É preciso ter permissão de patch em nodes/status, separada da permissão para isolar o nó.',
      'Se o kubectl for interrompido de forma brusca, DrainInProgress=True pode ficar desatualizado.',
    ],
    article: [
      {
        heading: 'O que é esvaziar um nó',
        paragraphs: [
          'Antes de atualizar ou desligar uma máquina do cluster, é comum rodar kubectl drain. O comando impede que novos Pods sejam agendados ali e retira os que estão rodando, para que sejam recriados em outros nós.',
          'Até aqui, o andamento ficava visível só para quem executou o comando. Outra ferramenta via que o nó não aceitava novos Pods, mas não sabia se havia um drain em curso, concluído ou que tinha falhado.',
        ],
      },
      {
        heading: 'Duas condições no nó',
        paragraphs: [
          'Quando o comando começa, DrainInProgress fica True e Drained fica False. Quando os critérios são atendidos, os valores se invertem. Se o drain falha ou estoura o tempo, as duas ficam False.',
          'Cada mudança traz um motivo, como KubectlDrainStarted, KubectlDrainCompleted ou KubectlDrainFailed. É esse motivo que diferencia um drain que falhou de um nó devolvido ao uso, já que nos dois casos as condições ficam False.',
        ],
      },
      {
        heading: 'Como experimentar',
        paragraphs: [
          'Com o kubectl v1.38 ou superior, rode KUBECTL_DRAIN_NODE_CONDITIONS=true kubectl drain seguido do nome do nó. Para ver o resultado, kubectl describe node mostra as condições.',
          'Ao devolver o nó ao uso, repita a variável no kubectl uncordon: é isso que limpa as duas condições. A conta usada precisa de permissão de patch em nodes/status. Se a atualização do status falhar, o kubectl mostra um aviso, mas o resultado do drain não muda.',
          'A documentação de referência também cita o feature gate NodeLifecycleConditions, que precisa ser ativado nos componentes relevantes do cluster para usar as condições de ciclo de vida do nó. Confira esse ponto antes do teste.',
        ],
      },
      {
        heading: 'O que Drained não quer dizer',
        paragraphs: [
          'Drained=True significa apenas que os critérios daquela execução foram cumpridos. Opções diferentes do comando selecionam Pods diferentes, então ainda pode haver Pods no nó, e outra ferramenta de drain poderia escolher outro conjunto.',
          'Por isso, uma automação não deve desligar a máquina olhando só para essa condição. Também vale conferir os horários: se o kubectl ou a máquina que o executava cair no meio do caminho, DrainInProgress=True pode permanecer até que um administrador corrija.',
        ],
      },
      {
        heading: 'O que isso muda na prática',
        paragraphs: [
          'Por enquanto, o ganho é de visibilidade: painéis e alertas podem mostrar que um nó está em manutenção, em vez de tratar a queda de Pods como incidente. Programas que usam a biblioteca de drain do kubectl não publicam as condições sozinhos; precisam configurar o ConditionReporter.',
          'O trabalho faz parte da KEP-5683, que define também condições para manutenção planejada, manutenção em andamento e desligamento gradual. Como está em alpha, o recurso pode mudar e é mais indicado para ambientes de teste.',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/31/kubernetes-v1-38-kubectl-drain-node-conditions/',
    },
  },
  {
    id: 'claude-code-advisor-turns-off-january-2027',
    title: 'Claude Code: o advisor experimental será desligado a partir de 5 de janeiro',
    category: 'Inteligência Artificial',
    topics: ['Claude Code', 'Agentes de IA', 'Desenvolvimento assistido por IA'],
    publishedAt: '2026-12-21',
    summary: [
      'A Anthropic vai desligar o advisor do Claude Code, recurso experimental em que o modelo principal consulta um segundo modelo durante a tarefa. Para assinaturas do Claude e contas do Anthropic Console, a data é 5 de janeiro de 2027 (UTC).',
      'O motivo informado é que os modelos evoluíram e a maioria das tarefas não precisa mais dessa segunda opinião. Quem depende do recurso pode mantê-lo, por enquanto, com uma variável de ambiente.',
    ],
    highlights: [
      'O desligamento vale para o Claude Code no terminal, no Claude Desktop e no VS Code.',
      'Organizações Enterprise cobradas pelo AWS Marketplace têm até 20 de janeiro de 2027.',
      'Para manter: CLAUDE_CODE_ENABLE_DEPRECATED_ADVISOR=1, no Claude Code 2.1.353 ou superior.',
      'A recomendação oficial é escolher um único modelo forte com /model.',
      'Subagentes com um modelo mais forte continuam sendo uma alternativa para pedir uma segunda opinião.',
    ],
    article: [
      {
        heading: 'O que o advisor faz',
        paragraphs: [
          'O advisor junta dois modelos na mesma sessão. O principal executa o trabalho e, em momentos decisivos, consulta outro, geralmente mais forte: antes de escolher um caminho, quando um erro se repete ou antes de dar a tarefa como concluída.',
          'O conselheiro recebe a conversa inteira, com os resultados das ferramentas, e devolve uma orientação. A ideia era usar um modelo mais rápido no dia a dia e recorrer ao mais capaz só quando fizesse diferença.',
        ],
      },
      {
        heading: 'Quando ele será desligado',
        paragraphs: [
          'A data depende de como você acessa o Claude Code. Para assinaturas e contas do Anthropic Console, é 5 de janeiro de 2027. Para organizações Enterprise cobradas pelo AWS Marketplace, 20 de janeiro.',
          'O dia 20 vale também para o Claude Platform on AWS e para os modelos Claude no Google Cloud administrados pela Anthropic, a partir da versão 2.1.353 do Claude Code. Todas as datas estão em UTC.',
        ],
      },
      {
        heading: 'Como saber se você usa',
        paragraphs: [
          'O recurso é opcional. Procure advisorModel no arquivo de configurações do Claude Code e a opção --advisor em scripts. Rodar /advisor sem argumentos abre a seleção do modelo conselheiro.',
          'Se nada disso aparece no seu ambiente, não há o que fazer. Para desligar antes da data, use /advisor off.',
        ],
      },
      {
        heading: 'Como manter por mais um tempo',
        paragraphs: [
          'Defina a variável CLAUDE_CODE_ENABLE_DEPRECATED_ADVISOR com o valor 1 e reinicie o Claude Code, na versão 2.1.353 ou superior. O recurso está marcado como obsoleto, então trate isso como uma ponte, não como solução definitiva.',
          'As consultas têm custo: conforme o plano e o modelo escolhido, contam nos limites de uso da assinatura ou são cobradas à parte.',
        ],
      },
      {
        heading: 'O que usar no lugar',
        paragraphs: [
          'O caminho recomendado é trabalhar com um só modelo forte, escolhido com /model. Para uma revisão independente, peça ao Claude que use um subagente com um modelo mais capaz. A diferença é que o subagente cuida de uma parte inteira do trabalho, enquanto o advisor só opinava em pontos específicos.',
          'Há ainda o opusplan, que usa o Opus no modo de planejamento e passa para o Sonnet na execução. Em times, vale avisar quem mantém scripts e configurações compartilhadas antes da mudança.',
        ],
      },
    ],
    source: {
      name: 'Claude Changelog (Anthropic)',
      url: 'https://claude.com/changelog/claude-code-advisor-turns-off-by-default',
    },
  },
  {
    id: 'kubernetes-v1-38-api-server-write-throughput',
    title: 'Kubernetes v1.38: API Server aguenta mais escritas gastando menos memória e CPU',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-12-29',
    summary: [
      'O projeto Kubernetes explicou como a versão 1.38 aumentou a capacidade de escrita do kube-apiserver sem mexer no etcd. No teste publicado, o limite saudável de atualizações de Pods foi de 1.800 por segundo, na v1.36, para 4.800.',
      'O ganho vem de alocar menos memória em cada requisição, o que alivia o coletor de lixo do Go. Segundo o projeto, ele chega automaticamente com a atualização e interessa principalmente a clusters grandes.',
    ],
    highlights: [
      'Com 1.000 escritas por segundo, o uso de CPU do API Server caiu 54% em relação à v1.36: de 15,6 para 7,1 núcleos.',
      'No limite de cada versão, a latência P99 da atualização de Pods passou de 98 ms, na v1.36, para 49 ms.',
      'Da v1.37 para a v1.38, em Protobuf, a memória alocada por requisição caiu cerca de 73% em watch e cerca de 40% em update e patch.',
      'ConsistentGetFromCache passou para beta e vem ligado por padrão.',
      'WatchCacheStallResume, também ligado por padrão, evita derrubar a conexão de quem acompanha as mudanças com atraso.',
    ],
    article: [
      {
        heading: 'O que o API Server faz em cada escrita',
        paragraphs: [
          'O kube-apiserver é a porta de entrada do Kubernetes: toda mudança no cluster passa por ele antes de ser guardada no etcd. Quando um cluster grande fica lento, a culpa costuma cair sobre o etcd, mas o artigo mostra que o gargalo pode estar no próprio API Server.',
          'Para atualizar um objeto, ele precisa decodificar, converter, combinar, validar e codificar tudo de novo, mesmo que só um campo de status tenha mudado. Nesse caminho, a memória alocada podia chegar a cerca de 150 vezes o tamanho do objeto.',
        ],
      },
      {
        heading: 'Por que alocar memória vira gargalo',
        paragraphs: [
          'O API Server é escrito em Go, linguagem que libera a memória sem uso por meio de um coletor de lixo. Quanto mais memória o programa aloca por segundo, mais trabalho o coletor tem. Segundo o artigo, por volta de 6 a 8 GB alocados por segundo ele chega a um limite e passa a disputar recursos com as requisições.',
          'Acrescentar réplicas do API Server não resolve, porque cada uma repete o mesmo trabalho de acompanhar as mudanças e manter o cache. A saída foi gastar menos memória em cada operação.',
        ],
      },
      {
        heading: 'O que mudou no código',
        paragraphs: [
          'Foram várias melhorias somadas: menos cópias de objetos na entrega de eventos, menos conversões no Server-Side Apply e no patch, e reaproveitamento de textos repetidos em managedFields, a parte do objeto que registra quem controla cada campo.',
          'Os conflitos também ficaram mais baratos. Quando duas escritas disputam o mesmo objeto, o servidor agora espera o cache se atualizar e lê dali o objeto já decodificado. Em troca, essas transações em conflito demoram um pouco mais, mas o desempenho geral fica mais previsível.',
        ],
      },
      {
        heading: 'Conexões de watch mais estáveis',
        paragraphs: [
          'Controladores e outras ferramentas usam o watch para receber as mudanças do cluster em tempo real. Antes, um cliente que não acompanhava o ritmo tinha a conexão encerrada e precisava recomeçar, o que gerava ainda mais carga em um momento já difícil.',
          'Com WatchCacheStallResume, o servidor recupera o atraso desse cliente a partir do histórico do cache, na mesma conexão. O projeto relata uma redução de 100 vezes nos encerramentos. O erro 410 Gone continua existindo para quando o ponto de retomada já saiu do histórico.',
        ],
      },
      {
        heading: 'Como ler os números',
        paragraphs: [
          'O teste de escrita usou 10.000 Pods de 30 KB, uma máquina c4d-standard-96 do Google Cloud e clientes em Protobuf. É um cenário pesado, bem diferente de um cluster pequeno. Com JSON também há ganho, mas a redução de memória em watch foi menor: cerca de 44%.',
          'O próprio artigo lembra que ainda há o que melhorar: uma mudança pequena continua exigindo decodificar e codificar o objeto inteiro. Evitar isso é um dos próximos passos do projeto.',
        ],
      },
      {
        heading: 'O que fazer na prática',
        paragraphs: [
          'O artigo não pede configuração especial: a melhoria vem com a atualização para a v1.38. Em um serviço gerenciado, como o AKS, é preciso esperar que o provedor ofereça a versão.',
          'Para medir o efeito no seu cluster, uma ideia é comparar, antes e depois, o que o próprio teste acompanhou: CPU e alocação de memória do API Server, atraso do cache de watch e conexões de watch encerradas. A ideia vale também para APIs em .NET, que têm coletor de lixo: antes de acrescentar servidores, vale medir quanta memória cada requisição aloca.',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/29/kubernetes-v1-38-api-server-write-throughput/',
    },
  },
  {
    id: 'pgbadger-14',
    title: 'pgBadger 14: relatórios de log do PostgreSQL com pgAudit, histórico de consultas e mais velocidade',
    category: 'Dados & Infraestrutura',
    topics: ['PostgreSQL'],
    publishedAt: '2026-12-29',
    summary: [
      'O pgBadger 14.0 foi anunciado no site do PostgreSQL em 29 de dezembro de 2026. A ferramenta lê os arquivos de log do banco e monta relatórios detalhados de desempenho.',
      'A nova versão passa a mostrar os dados de auditoria do pgAudit e indica há quantos dias uma consulta pesada vem aparecendo. Quem usa o modo incremental tem dois pontos a conferir antes de atualizar.',
    ],
    highlights: [
      'Relatórios de auditoria a partir do pgAudit, nas saídas em texto e JSON.',
      'A opção --query-history mostra se uma consulta das listas principais é nova ou já apareceu em dias anteriores.',
      'Segundo o projeto, a ferramenta está de 2 a 8 vezes mais rápida que a versão anterior e usa bem menos memória.',
      'Relatórios incrementais são gerados em paralelo com -j ou -J.',
      'Novos nomes de filtro: --include-db, --include-user, --include-app e --include-client.',
      'Alguns relatórios semanais mudam de número e de pasta: use --rebuild para gerá-los de novo.',
    ],
    article: [
      {
        heading: 'O que é o pgBadger',
        paragraphs: [
          'É um analisador de desempenho open source para PostgreSQL. Em vez de consultar o banco, ele trabalha sobre os arquivos de log que o servidor já grava e transforma milhares de linhas em um relatório organizado.',
          'No modo incremental, ele processa os logs aos poucos e mantém relatórios diários e semanais. É um jeito de acompanhar a evolução do banco sem reler tudo a cada execução.',
        ],
      },
      {
        heading: 'Auditoria com pgAudit',
        paragraphs: [
          'O pgAudit é uma extensão que registra no log quem executou o quê no banco. A informação é valiosa, mas difícil de ler em estado bruto.',
          'O pgBadger 14 resume esses registros: comandos auditados por classe, usuário, banco, máquina e aplicação, objetos mais acessados, últimas mudanças em papéis e no esquema, e comandos recusados. O anúncio cita esses dados nas saídas em texto e JSON.',
        ],
      },
      {
        heading: 'Histórico de consultas',
        paragraphs: [
          'Uma consulta lenta no topo do relatório levanta sempre a mesma dúvida: isso é novo ou já era assim? Nos relatórios incrementais, cada consulta das listas principais agora informa em quantos dos dias anteriores ela foi vista, ou que é nova. O comportamento é ajustado pela opção --query-history.',
          'Isso ajuda a ligar um problema a uma publicação recente da aplicação. Os relatórios diários e semanais também ganharam links para o anterior e o próximo.',
        ],
      },
      {
        heading: 'Mais rápido e com menos memória',
        paragraphs: [
          'O projeto fala em ganho de 2 a 8 vezes sobre a versão anterior, com a maior economia de memória no modo incremental. O anúncio não detalha como mediu, então vale comparar com os seus próprios logs.',
          'Parte da mudança está na geração em paralelo dos relatórios e na união dos arquivos binários de cada dia encerrado em um só. A versão também corrige problemas no modo incremental, na leitura de logs em CSV e nas estatísticas de consultas canceladas e preparadas.',
        ],
      },
      {
        heading: 'O que conferir antes de atualizar',
        paragraphs: [
          'Os cuidados são para quem usa o modo incremental. Primeiro, o número e a pasta de alguns relatórios semanais mudam; a opção --rebuild gera esses relatórios novamente. Se houver links salvos ou scripts que apontam para essas pastas, revise-os.',
          'Segundo, a primeira execução une os arquivos binários de todos os dias já encerrados e pode demorar. Para manter os arquivos como estão, use --no-merge. Se a tarefa roda agendada, é prudente fazer essa primeira execução à mão, fora do horário de pico.',
        ],
      },
    ],
    source: {
      name: 'PostgreSQL News (anúncio do pgBadger)',
      url: 'https://www.postgresql.org/about/news/pgbadger-v140-has-been-released-3506/',
    },
  },
  {
    id: 'anthropic-oss-scanner-early-results',
    title: 'OSS Scanner, da Anthropic: 25% das falhas relatadas a projetos open source já foram corrigidas',
    category: 'Inteligência Artificial',
    topics: ['Agentes de IA', 'Desenvolvimento assistido por IA'],
    publishedAt: '2026-12-22',
    summary: [
      'A Anthropic publicou os primeiros resultados do OSS Scanner, ferramenta gratuita que usa o Claude para achar vulnerabilidades em projetos open source e sugerir correções. São 594 projetos inscritos e 21.337 problemas já corrigidos.',
      'Os números também mostram o limite atual: três em cada quatro relatos ainda não têm correção, e as novidades da ferramenta buscam aliviar o trabalho de quem mantém os projetos.',
    ],
    highlights: [
      'Até 15 de dezembro foram enviados 85.077 relatos, dos quais 12.253 de severidade alta ou crítica.',
      'Entre os de severidade alta ou crítica, cerca de 36% foram corrigidos.',
      'Em uma amostra de 100 achados altos ou críticos, revisores externos confirmaram 99.',
      '84% dos relatos foram acompanhados de pelo menos uma correção verificada.',
      'Os relatos agora podem chegar como avisos de segurança privados no GitHub.',
      'O custo de API, estimado em US$ 8,7 milhões, é pago pela Anthropic.',
    ],
    article: [
      {
        heading: 'O que é o OSS Scanner',
        paragraphs: [
          'É um serviço lançado em outubro de 2026 em que agentes de IA procuram falhas de segurança no código de projetos open source. Ele é opcional: só analisa projetos cujos mantenedores se inscreveram.',
          'Cada achado passa por mais de uma dezena de etapas, como validação, remoção de duplicados e classificação de severidade. O Claude escreve algumas correções candidatas e um segundo agente verifica se elas resolvem o problema sem quebrar o que já funcionava. Até três correções aprovadas seguem para o mantenedor, que decide o que fazer.',
        ],
      },
      {
        heading: 'O que os números mostram',
        paragraphs: [
          'Dos 85.077 relatos enviados, 25% foram corrigidos. Nas correções feitas, o tempo mediano foi de 6,6 dias, e de 4,7 dias para severidade alta ou crítica.',
          'Quanto à precisão, 99 de 100 achados altos ou críticos de uma amostra de dezembro foram confirmados. O centésimo era real, mas já era público. Em severidade baixa o resultado foi pior: 39 de 51. Nos comentários de mantenedores de 76 projetos, 3,5% dos achados foram apontados como algo que não era bug.',
        ],
      },
      {
        heading: 'As correções escritas pela IA',
        paragraphs: [
          'Entre as correções integradas aos projetos, 17% entraram exatamente como o Claude escreveu, 49% tiveram ajustes leves e 34% foram muito alteradas ou refeitas.',
          'Segundo a Anthropic, 5% das correções do Claude aceitas sem edição criaram novos bugs, contra 22% das escritas por mantenedores. A própria empresa pede cautela com essa comparação, já que as pessoas podem ter ficado com os problemas mais difíceis.',
        ],
      },
      {
        heading: 'O que mudou na ferramenta',
        paragraphs: [
          'Os achados podem chegar como avisos de segurança privados no GitHub, cada um com a explicação, a forma de reproduzir e a correção. O projeto também pode definir uma severidade mínima e orientar o estilo dos relatos e das correções.',
          'Projetos inscritos passam a ser avisados sobre problemas graves em suas dependências, por enquanto caso a caso. E há um aviso quando a análise não encontra nada, o que não garante que o código esteja livre de falhas.',
        ],
      },
      {
        heading: 'Quem pode participar',
        paragraphs: [
          'A inscrição é feita por um mantenedor principal, com um pull request no repositório anthropics/oss-scanner. O projeto precisa de um contato de segurança e de um Dockerfile que permita compilar o código sem internet. A prioridade é de projetos consolidados e críticos; os recém-criados e a maioria dos forks normalmente não são aceitos.',
        ],
      },
      {
        heading: 'O que isso ensina para o dia a dia',
        paragraphs: [
          'Vale lembrar que os dados são da própria Anthropic, e que projetos que se inscrevem tendem a ser os mais dispostos a corrigir. Ainda assim, há uma lição útil para quem usa IA no desenvolvimento: encontrar problemas ficou mais rápido do que revisar e corrigir.',
          'Para quem só consome bibliotecas open source, o efeito prático é um possível aumento de versões com correções de segurança. Manter as dependências atualizadas, com alertas automáticos e bons testes, ajuda a receber essas correções sem sustos.',
        ],
      },
    ],
    source: {
      name: 'Anthropic Research',
      url: 'https://www.anthropic.com/research/oss-scanner-dec-2026',
    },
  },
  {
    id: 'mysql-post-quantum-cryptography',
    title: 'MySQL e criptografia pós-quântica: versões LTS com suporte devem chegar no fim de janeiro',
    category: 'Dados & Infraestrutura',
    topics: ['MySQL'],
    publishedAt: '2026-12-23',
    summary: [
      'A Oracle detalhou em que ponto está o suporte do MySQL à criptografia pós-quântica nas conexões. A linha Innovation já tem, na 26.10; as versões LTS 8.4.14 e 9.7.5 estão previstas para o fim de janeiro de 2027.',
      'O motivo da pressa é que tráfego capturado hoje pode ser guardado e decifrado no futuro. Para a proteção valer, servidor e cliente precisam ter suporte.',
    ],
    highlights: [
      'MySQL 26.10 Innovation, MySQL Shell 26.10 e o cliente mysql já têm builds com suporte.',
      '8.4.14 LTS e 9.7.5 LTS: acesso antecipado, sob pedido, para clientes Enterprise Edition e OCI MySQL HeatWave.',
      'A versão completa das duas LTS está planejada para o fim de janeiro de 2027.',
      'O recurso exige OpenSSL 3.5 ou mais novo e TLS 1.3.',
      'A troca de chaves híbrida não obriga a substituir os certificados RSA ou ECDSA atuais.',
      'A variável de status Tls_key_exchange_algorithm mostra o que cada conexão usou.',
    ],
    article: [
      {
        heading: 'Por que se preocupar agora',
        paragraphs: [
          'Quando uma aplicação se conecta ao banco com TLS, os dois lados combinam uma chave secreta. Os algoritmos clássicos usados nesse passo poderiam ser quebrados por um computador quântico suficientemente poderoso.',
          'Esse computador ainda não precisa existir para haver risco: alguém pode gravar o tráfego hoje e decifrá-lo anos depois. Segundo a Oracle, a NSA alertou em dezembro de 2026 que isso já está acontecendo. Dados que continuam sensíveis por muito tempo são os mais expostos.',
        ],
      },
      {
        heading: 'Quais versões têm suporte',
        paragraphs: [
          'O suporte começou no MySQL 26.7.0, da linha Innovation, e está disponível na 26.10. Quem usa LTS deve mirar a 8.4.14 ou a 9.7.5, planejadas para o fim de janeiro de 2027 nas edições e plataformas suportadas. Até lá, clientes Enterprise Edition e OCI MySQL HeatWave podem pedir builds antecipados ao suporte da Oracle.',
          'Nos conectores a situação varia conforme a versão e o ambiente. O Connector/NET, por exemplo, depende do TLS do runtime e do sistema operacional, então atualizar só o servidor não basta.',
        ],
      },
      {
        heading: 'Como funciona',
        paragraphs: [
          'A opção preferida é híbrida: X25519MLKEM768 combina um algoritmo clássico com o ML-KEM, resistente a ataques quânticos. Se o outro lado não tiver suporte, a conexão usa um grupo clássico, a menos que você proíba isso.',
          'A variável force_pqc, desligada por padrão, faz o servidor recusar conexões TLS novas sem troca de chaves pós-quântica. Já tls_kex define quais grupos são aceitos. Há controles separados para os canais de administração, replicação e X Plugin, e a pilha XCom do Group Replication fica fora do suporte.',
        ],
      },
      {
        heading: 'Como conferir uma conexão',
        paragraphs: [
          "Na própria conexão que você quer testar, rode SHOW SESSION STATUS LIKE 'Tls_key_exchange_algorithm'. X25519MLKEM768 indica troca híbrida pós-quântica; X25519 sozinho é o método clássico. Um valor vazio não prova nada: pode ser uma sessão TLS retomada, e vale repetir com uma conexão nova.",
        ],
      },
      {
        heading: 'Por onde começar',
        paragraphs: [
          'A recomendação da Oracle é definir um responsável, testar a atualização com as suas configurações e só depois levá-la a todos os servidores, conferindo se as conexões piloto usam mesmo o novo método.',
          'Vale listar também tudo o que conversa com o banco: aplicações, réplicas, backup e monitoramento. Deixe force_pqc para o final, porque clientes antigos ou limitados ao TLS 1.2 serão recusados.',
        ],
      },
    ],
    source: {
      name: 'Blog do MySQL (Oracle)',
      url: 'https://blogs.oracle.com/mysql/what-every-leader-should-know-about-quantum-risk-to-mysql-data',
    },
  },
  {
    id: 'kubernetes-v1-38-per-pod-pid-limits-alpha',
    title: 'Kubernetes v1.38: cada Pod pode ter seu próprio limite de processos (alpha)',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-12-23',
    summary: [
      'O Kubernetes v1.38 permite, em alpha, definir quantos processos um Pod pode criar, no campo spec.resources.limits.pids. Até aqui, o limite era um só para todos os Pods do nó.',
      'Com isso, dá para apertar o limite de um Pod que roda código não confiável, como a sandbox de um agente de IA, sem prejudicar os coletores de log e proxies que precisam de mais folga.',
    ],
    highlights: [
      'Exige o feature gate PerPodPIDLimit no API server e no kubelet.',
      'Vale o menor valor entre o limite do Pod e o podPidsLimit do nó.',
      'Aceita números inteiros de 128 a 16384.',
      'Só funciona em nós Linux com cgroup v2.',
      'O limite é do Pod inteiro: não existe por contêiner nem como request.',
      'A fase beta é planejada para a v1.39.',
    ],
    article: [
      {
        heading: 'O que é um PID e por que limitar',
        paragraphs: [
          'Cada processo ou thread no Linux recebe um número, o PID, e a quantidade disponível em um nó é finita. Se um programa cria processos sem parar, por erro ou de propósito (a chamada fork bomb), pode esgotar os PIDs e derrubar o que mais estiver no mesmo nó.',
        ],
      },
      {
        heading: 'O problema do limite único',
        paragraphs: [
          'Desde o Kubernetes 1.14, a opção podPidsLimit do kubelet define um teto por Pod, igual para todos os Pods do nó. Um teto alto dá liberdade demais ao código não confiável; um teto baixo pode sufocar agentes de monitoramento e proxies de service mesh.',
        ],
      },
      {
        heading: 'Como funciona',
        paragraphs: [
          'No Pod, basta informar pids dentro de spec.resources.limits. Se o nó permite 4096 e o Pod pede 512, vale 512. Se o Pod pede 8192, o kubelet aplica 4096 e registra o evento de aviso PIDLimitCapped. Pods sem o campo continuam seguindo o limite do nó.',
          'Todos os contêineres do Pod dividem a mesma cota. Ao atingi-la, o kernel recusa novos processos naquele Pod, e os vizinhos não são afetados. O campo não altera a classe de QoS nem conta como capacidade no agendamento.',
        ],
      },
      {
        heading: 'Limites desta fase',
        paragraphs: [
          'Nós Windows ou com cgroup v1 recusam Pods que usam o campo. O scheduler verifica se o nó declara o recurso, mas não a versão do cgroup; em clusters mistos, o Pod ainda pode cair em um nó que vai recusá-lo.',
          'O LimitRange ainda não define um valor padrão por namespace, e o status do Pod não mostra o limite de fato aplicado. O valor também não pode ser alterado com o Pod em execução.',
          'O maior cuidado é ao voltar atrás: se o feature gate for desligado e o kubelet reiniciar, os Pods em execução que usam o campo são recusados e marcados como Failed.',
        ],
      },
      {
        heading: 'Vale usar agora?',
        paragraphs: [
          'Por enquanto, só em clusters de teste, já que recursos alpha vêm desligados e podem mudar. Em produção, vale conferir se o podPidsLimit dos seus nós está configurado: ele já protege contra o pior caso e continuará sendo o teto quando o limite por Pod amadurecer.',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/23/kubernetes-v1-38-per-pod-pid-limits/',
    },
  },
  {
    id: 'pgpool-ii-4-8',
    title: 'Pgpool-II 4.8: leituras mais seguras após uma escrita e parser do PostgreSQL 19',
    category: 'Dados & Infraestrutura',
    topics: ['PostgreSQL'],
    publishedAt: '2026-12-23',
    summary: [
      'O Pgpool-II 4.8.0, primeira versão estável da linha 4.8, foi anunciado em 23 de dezembro de 2026. A ferramenta fica entre a aplicação e o PostgreSQL e distribui as leituras entre as réplicas.',
      'O destaque é poder acompanhar quais tabelas foram alteradas há pouco e mandar as leituras delas para o primário, mesmo quando vêm de outra sessão. Também dá para trocar certificados SSL sem reiniciar.',
    ],
    highlights: [
      'disable_load_balance_on_write ganhou o valor dml_adaptive_global, que vale entre sessões.',
      'Inclui o parser SQL do PostgreSQL 19.',
      'Certificados e ajustes de SSL são recarregados com SIGHUP; ligar ou desligar o SSL ainda exige reinício.',
      'O atraso de replicação pode vir de um comando externo (replication_delay_source_cmd).',
      'O protocolo de comunicação versão 2 foi removido: clientes precisam usar a versão 3.',
      'pcp_promote_node -s e pcp_detach_node agora esperam os comandos de failover terminarem.',
    ],
    article: [
      {
        heading: 'O problema: ler logo depois de gravar',
        paragraphs: [
          'Com réplicas de leitura, o primário recebe as escritas e as cópias chegam às réplicas com um pequeno atraso. Se a aplicação grava um pedido e, logo em seguida, lê esse pedido em uma réplica atrasada, o dado parece não existir.',
          'Isso fica mais difícil quando quem grava e quem lê usam conexões diferentes, algo comum em APIs com pool de conexões.',
        ],
      },
      {
        heading: 'Como a versão 4.8 trata isso',
        paragraphs: [
          'Com disable_load_balance_on_write em dml_adaptive_global, o Pgpool-II registra as tabelas modificadas recentemente e envia ao primário as leituras que tocam nelas, venham de qual sessão vierem. As demais leituras continuam sendo distribuídas.',
          'O tempo de acompanhamento é calculado a partir do atraso de replicação observado, multiplicado por track_table_mutation_ttl_factor (5,0 por padrão). O parâmetro track_table_mutation_max_staleness limita por quanto tempo uma tabela pode forçar leituras no primário: 60 segundos por padrão.',
        ],
      },
      {
        heading: 'Operação do dia a dia',
        paragraphs: [
          'Ao receber um SIGHUP, o Pgpool-II recarrega os certificados: conexões novas usam o certificado novo e as abertas continuam funcionando. Isso facilita a renovação de certificados de vida curta.',
          'O atraso das réplicas também pode ser informado por um comando seu, que recebe os endereços e devolve um valor em milissegundos para cada uma. E as mensagens Sync do protocolo estendido passam a ir só para os servidores que participaram da consulta, o que reduz idas e voltas na rede.',
        ],
      },
      {
        heading: 'O que conferir antes de atualizar',
        paragraphs: [
          'Scripts que usam pcp_promote_node -s ou pcp_detach_node podem demorar mais, porque esses comandos agora esperam o failover_command e o follow_primary_command, a menos que se use a opção -g. Se um deles falhar, a ferramenta devolve erro, mesmo que o estado do servidor já tenha mudado. Reveja os tempos limite e o tratamento de erro.',
          'Quem usa o watchdog deve planejar a atualização dos nós: a mensagem trocada entre eles ganhou um campo, e nós 4.8 recusam mensagens sem ele vindas de nós 4.8 ou mais novos. Deixar wd_authkey vazio passa a gerar um aviso no log. Clientes muito antigos, que só falam o protocolo versão 2, deixam de conectar.',
        ],
      },
    ],
    source: {
      name: 'PostgreSQL News (anúncio do Pgpool-II)',
      url: 'https://www.postgresql.org/about/news/pgpool-ii-480-released-3503/',
    },
  },
  {
    id: 'redis-security-incident-review-complete',
    title: 'Redis conclui revisão do incidente: nenhum software adulterado, mas é preciso trocar a chave',
    category: 'Dados & Infraestrutura',
    topics: ['Redis', 'CI/CD'],
    publishedAt: '2026-12-22',
    summary: [
      'A Redis terminou a revisão das suas versões e concluiu que o invasor do incidente de dezembro não modificou, substituiu nem publicou nenhum software da empresa. A atualização de 22 de dezembro de 2026 diz que nenhum outro cliente afetado foi identificado até agora.',
      'Há uma ação pendente para parte dos usuários: quem instala o Redis Open Source por packages.redis.io precisa remover a chave de assinatura antiga e configurar a nova.',
    ],
    highlights: [
      'Não é preciso voltar, fixar nem reinstalar versões do Redis por causa do incidente.',
      'A chave antiga do repositório APT foi revogada; os pacotes têm nova assinatura desde 16 de dezembro.',
      'Em Dockerfiles e scripts com APT, troque packages.redis.io/gpg por packages.redis.io/keys/deb.',
      'Imagens oficiais de contêiner, bibliotecas cliente e o provider Terraform 2.21.0 foram conferidos.',
      'Houve tentativas de adivinhar senhas no Redis Cloud em 21 de dezembro; a Redis recomenda MFA ou SSO.',
      'A investigação continua e novas versões do Redis estão pausadas.',
    ],
    article: [
      {
        heading: 'O que mudou desde o primeiro comunicado',
        paragraphs: [
          'Em 16 de dezembro, a Redis contou que um invasor havia chegado aos seus sistemas de desenvolvimento e build. Faltava a resposta mais importante para quem usa o produto: algum pacote publicado foi alterado? Em 17 de dezembro, a empresa concluiu a revisão e respondeu que não. No dia 22, publicou uma nova atualização e manteve a mesma orientação.',
        ],
      },
      {
        heading: 'O que foi conferido',
        paragraphs: [
          'A revisão cobriu o Redis Open Source, o Redis Software, o Redis Cloud, os módulos, as imagens de contêiner, as bibliotecas cliente e o provider Terraform. Os workflows maliciosos colocados nos repositórios de Redis Search, RedisJSON e Redis Time Series não chegaram a rodar, porque o GitHub os reteve à espera de aprovação.',
          'No caso do provider Terraform 2.21.0, a equipe recompilou os 13 binários a partir do código-fonte e obteve arquivos idênticos aos publicados. É um bom exemplo do valor de builds reproduzíveis: eles permitem provar que o arquivo distribuído corresponde ao código.',
        ],
      },
      {
        heading: 'Quem precisa agir: a nova chave de assinatura',
        paragraphs: [
          'A chave de assinatura é o que permite ao gerenciador de pacotes confirmar que um arquivo veio mesmo da Redis. A antiga foi considerada comprometida e revogada, e agora há chaves separadas para APT e RPM.',
          'No Debian e no Ubuntu, a documentação oficial mostra como localizar os arquivos que ainda guardam a chave antiga, apagá-los e baixar a nova de https://packages.redis.io/keys/deb. Confira a impressão digital da chave nova com a que aparece na documentação. Remover a chave antiga não desinstala nem interrompe o Redis que já está rodando. Para Rocky Linux e AlmaLinux há instruções próprias.',
        ],
      },
      {
        heading: 'Clientes do Redis Cloud',
        paragraphs: [
          'A exposição conhecida de dados de clientes continua sendo a dos backups de 26 bancos de entrada, comprados por serviços de terceiros, cujos donos já foram contatados. A Redis ainda vê tentativas de uso das credenciais expostas e informou ter restringido acessos obtidos com algumas delas.',
          'Em 21 de dezembro, a empresa bloqueou tentativas automáticas de adivinhar senhas no login do Redis Cloud e, até agora, não encontrou sinal de conta acessada. Por precaução, ative a autenticação multifator ou o SSO e não repita essa senha em outros serviços.',
        ],
      },
      {
        heading: 'O que fazer agora',
        paragraphs: [
          'Procure packages.redis.io/gpg nos seus Dockerfiles, scripts e pipelines, porque é ali que a chave antiga costuma ficar esquecida. Faça a troca antes da próxima instalação ou atualização e acompanhe o comunicado, que segue sendo atualizado.',
        ],
      },
    ],
    source: {
      name: 'Blog da Redis',
      url: 'https://redis.io/blog/security-incident-redis-development-systems-122026/',
    },
  },
  {
    id: 'mysql-heatwave-dbm-monitoring-end-of-life',
    title: 'MySQL HeatWave: alarmes do OCI Database Management precisam migrar até 29 de janeiro',
    category: 'Dados & Infraestrutura',
    topics: ['MySQL'],
    publishedAt: '2026-12-22',
    summary: [
      'O suporte do OCI Database Management (DBM) ao MySQL HeatWave termina em 29 de janeiro de 2027. Quem tem alarmes ou painéis baseados nas métricas do DBM precisa trocá-los antes, para não ficar sem monitoramento.',
      'O HeatWave já publica métricas equivalentes direto no OCI Monitoring: 34 das 35 métricas básicas mantêm o mesmo nome.',
    ],
    highlights: [
      'Data limite: 29 de janeiro de 2027.',
      'Afetados: alarmes e painéis no namespace oracle_oci_database.',
      'O destino é o namespace oci_mysql_database, com o resource group vazio.',
      'Alarmes que já usam oci_mysql_database não mudam.',
      'MonitoringStatus é a única métrica básica sem equivalente.',
    ],
    article: [
      {
        heading: 'O que está acabando',
        paragraphs: [
          'O DBM é um serviço da nuvem da Oracle (OCI) para acompanhar bancos de dados. Ele publicava métricas do MySQL HeatWave em um namespace próprio, e muitas equipes criaram alarmes em cima delas. Com o fim do suporte ao HeatWave, esses alarmes perdem a fonte de dados.',
          'Quem usava o DBM só para ver gráficos pode passar para a aba de monitoramento do HeatWave no console.',
        ],
      },
      {
        heading: 'Como encontrar os alarmes afetados',
        paragraphs: [
          'A aba de alarmes de um banco mostra só os que usam o namespace novo, então ela não revela o que precisa mudar. Procure por oracle_oci_database nas definições de alarme do OCI Monitoring ou liste tudo pela CLI. Repita em cada região e compartimento, inclusive para alarmes que não estão disparando.',
        ],
      },
      {
        heading: 'Como migrar sem perder alertas',
        paragraphs: [
          'Crie o alarme novo ao lado do antigo, com o namespace oci_mysql_database, e copie consulta, limite, atraso, severidade e notificações. Deixe o resource group vazio: no teste dos autores, manter o filtro antigo mysql_database não retornou dados.',
          'Depois compare as duas séries no mesmo período. Os autores viram médias diárias iguais, mas taxas de cinco minutos diferentes, o que importa quando o valor costuma ficar perto do limite.',
          'Teste se a notificação chega e só então desative o alarme original. Um status OK sozinho não prova que há dados chegando.',
        ],
      },
      {
        heading: 'Não esqueça do resto',
        paragraphs: [
          'Painéis personalizados, consultas salvas, scripts e ferramentas externas também podem apontar para as métricas do DBM. Os alarmes sobre MonitoringStatus, que mede a coleta do próprio DBM, podem ser aposentados. Se você quer saber quando uma métrica para de chegar, use um alarme de ausência.',
          'Vale terminar antes da data limite, enquanto as duas fontes ainda existem e podem ser comparadas.',
        ],
      },
    ],
    source: {
      name: 'Blog do MySQL (Oracle)',
      url: 'https://blogs.oracle.com/mysql/oci-database-management-dbm-end-of-life-migrating-mysql-heatwave-alarms',
    },
  },
  {
    id: 'kubernetes-v1-38-seccomp-oci-alpha',
    title: 'Kubernetes v1.38: perfis seccomp baixados do registry, como as imagens (alpha)',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes', 'Docker'],
    publishedAt: '2026-12-22',
    summary: [
      'O Kubernetes v1.38 permite, em alpha, que um Pod baixe seu perfil seccomp de um registry OCI, do mesmo jeito que baixa a imagem do contêiner. Antes, um perfil próprio precisava existir como arquivo em cada nó.',
      'O perfil baixado é combinado com um perfil base do nó e só pode deixar o contêiner mais restrito, nunca mais solto. Por ser alpha, o recurso vem desligado e serve para testes.',
    ],
    highlights: [
      'Exige o feature gate SecurityProfileOCI no API server e no kubelet.',
      'No Pod: seccompProfile com type OCI e oci.ref apontando para o perfil.',
      'A referência precisa ter digest; tags são recusadas.',
      'O CRI-O oferece suporte a partir da v1.38; no containerd o trabalho está em andamento.',
      'Namespaces com os padrões baseline ou restricted ainda recusam o tipo OCI.',
      'A fase beta fica para a v1.41, no mínimo.',
    ],
    article: [
      {
        heading: 'O que é um perfil seccomp',
        paragraphs: [
          'Todo programa pede serviços ao kernel do Linux por meio de chamadas de sistema: abrir um arquivo, mudar uma permissão, criar um processo. O seccomp é um filtro que diz quais chamadas um contêiner pode fazer. Se alguém invade a aplicação, há menos caminhos para atacar o nó.',
        ],
      },
      {
        heading: 'O problema de distribuir o arquivo',
        paragraphs: [
          'Um perfil do tipo Localhost precisa estar gravado em todo nó que possa receber o Pod. As saídas eram colocá-lo na imagem do nó, copiá-lo com um DaemonSet privilegiado ou usar o Security Profiles Operator. Se o arquivo falta em um nó, o contêiner não sobe.',
          'Os registries já resolvem isso para imagens, com versões, assinaturas e controle de acesso. A ideia é aproveitar o mesmo caminho para os perfis.',
        ],
      },
      {
        heading: 'Como funciona',
        paragraphs: [
          'O Pod aponta para o perfil com um digest, que identifica exatamente aquele conteúdo. O kubelet baixa o perfil antes de criar o Pod, usando as mesmas credenciais das imagens. Se o download falha, o Pod fica em Pending e tenta de novo; se o conteúdo não é um perfil válido, o Pod falha.',
          'O runtime não aplica o perfil baixado sozinho: ele faz a interseção com um perfil base, normalmente o padrão do runtime. Uma operação só é permitida se os dois permitirem.',
        ],
      },
      {
        heading: 'Limites desta fase',
        paragraphs: [
          'Só perfis seccomp podem ser baixados; o AppArmor está nos planos para o beta. Contêineres privilegiados não podem usar o recurso.',
          'O scheduler só coloca esses Pods em nós que declaram suporte. O cuidado é com quem fixa o nó manualmente, por exemplo com nodeName: um kubelet anterior à v1.38 não conhece o tipo OCI e roda o contêiner sem nenhum filtro seccomp.',
          'Outro ponto é que um perfil já baixado em um nó fica disponível para qualquer Pod daquele nó que use o mesmo digest, sem nova checagem de credenciais.',
        ],
      },
      {
        heading: 'Vale usar agora?',
        paragraphs: [
          'Em produção, ainda não: recursos alpha podem mudar. Em um cluster de testes com CRI-O, o post oficial traz um Pod de exemplo que bloqueia o chmod. Enquanto isso, usar o tipo RuntimeDefault nos seus Pods já é um bom ponto de partida.',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/22/kubernetes-v1-38-seccomp-profiles-from-oci-registries-alpha/',
    },
  },
  {
    id: 'keycloak-26-8-4-security-release',
    title: 'Keycloak 26.8.4: nova rodada de correções de segurança, seis dias após a 26.8.3',
    category: 'Backend',
    topics: ['Keycloak', 'JWT'],
    publishedAt: '2026-12-21',
    summary: [
      'O Keycloak 26.8.4 saiu em 21 de dezembro de 2026 com 18 correções de segurança: 15 falhas do próprio Keycloak e três do Undertow, uma das bibliotecas que ele usa. Várias permitiam emitir tokens para usuários ou clients já desativados, ou contornar proteções do login, como PKCE e OTP.',
      'Quem atualizou para a 26.8.3 na semana passada precisa atualizar de novo, porque estas correções só estão na 26.8.4.',
    ],
    highlights: [
      '18 CVEs corrigidas: 15 do Keycloak e três da dependência undertow-core.',
      'Concluir a tela de consentimento podia gerar tokens mesmo depois de o usuário ser desativado (CVE-2026-133220).',
      'O PKCE obrigatório por client não era aplicado em um dos caminhos do login (CVE-2026-125652).',
      'Era possível contornar a lista de domínios permitidos nas URIs de redirecionamento (CVE-2026-118425).',
      'Quatro correções envolvem o UMA, o recurso de permissões delegadas do Keycloak.',
      'O QR code do cadastro de OTP ficou bem maior.',
    ],
    article: [
      {
        heading: 'Por que atualizar de novo',
        paragraphs: [
          'A 26.8.4 é uma versão de correção da linha 26.8, publicada seis dias depois da 26.8.3. O anúncio não traz recursos novos de destaque: é uma lista de falhas de segurança, fragilidades, pequenas melhorias e bugs resolvidos. Estar na 26.8.3 não protege contra os problemas descritos aqui.',
        ],
      },
      {
        heading: 'Desativado, mas ainda recebendo tokens',
        paragraphs: [
          'Um grupo de falhas atinge uma expectativa básica: ao desativar um usuário ou um client, o acesso deveria acabar. Uma delas deixava a conclusão do consentimento emitir tokens depois de o usuário ser desativado. Outra mantinha válida a URI de redirecionamento de um client desativado no logout, o que abria espaço para mandar a pessoa a um endereço indevido.',
          'No UMA, o recurso em que o dono de um dado controla quem pode acessá-lo, ID tokens antigos ainda serviam para obter permissões novas após uma revogação, com o usuário desativado ou com a sessão expirada. Outra falha do UMA estava na comparação do final das URIs e permitia contornar a autorização.',
        ],
      },
      {
        heading: 'Proteções do login que podiam ser contornadas',
        paragraphs: [
          'O PKCE amarra o código de autorização a quem iniciou o login, para que um código interceptado não sirva a outra pessoa. A exigência de PKCE configurada no client não valia para códigos emitidos por um dos caminhos internos do login.',
          'Também foram corrigidos casos em que ações obrigatórias pendentes podiam ser puladas, em que o nível mínimo de autenticação (ACR) não era cobrado quando o login começava pela redefinição de credenciais e em que um fluxo que exigia OTP aceitava uma sessão de SSO feita só com senha.',
        ],
      },
      {
        heading: 'Exposição de dados e outros ajustes',
        paragraphs: [
          'A contagem de usuários da API administrativa ignorava o filtro de quem o administrador pode ver, e um mapper usado com escopos parametrizados podia expor atributos de outros usuários.',
          'Entre as fragilidades sem CVE, o e-mail de redefinição de senha não tinha intervalo mínimo entre envios, o que permitia lotar a caixa de alguém, e chaves expiradas em metadados SAML continuavam aceitas. Há ainda uma correção para clusters de dois nós que ficavam divididos após a queda do nó coordenador.',
        ],
      },
      {
        heading: 'O que fazer',
        paragraphs: [
          'Consulte o guia de migração, como o anúncio recomenda, teste a 26.8.4 em homologação e leve para produção com prioridade, principalmente se o servidor fica exposto na internet. Depois, vale testar o que as falhas atingiam: desative um usuário de teste e confirme que ele não recebe tokens novos, e confira se os clients que exigem PKCE recusam logins sem ele.',
        ],
      },
    ],
    source: {
      name: 'Blog do Keycloak',
      url: 'https://www.keycloak.org/2026/12/keycloak-2684-released',
    },
  },
  {
    id: 'typescript-7-1',
    title: 'TypeScript 7.1: nova API para ferramentas, menos memória e suporte a arquivos como .vue',
    category: 'Frontend',
    topics: ['TypeScript', 'JavaScript'],
    publishedAt: '2026-12-17',
    summary: [
      'O TypeScript 7.1 está estável e traz o que faltava no 7.0: uma API para outras ferramentas usarem o compilador escrito em Go. Também estreia os content mappers, que permitem ao TypeScript entender arquivos como .vue, .astro e .module.css.',
      'Nos projetos medidos pela Microsoft, a checagem ficou de 1,2 a 2,2 vezes mais rápida que no 7.0, com 27% a 49% menos memória.',
    ],
    highlights: [
      'Instalação de sempre: npm install -D typescript.',
      'Nova API com versões síncrona (typescript/sync) e assíncrona (typescript/async).',
      'Content mappers são registrados no tsconfig.json e exigem a opção --runExternalCode no tsc.',
      '--target es2026 e --lib es2026 agora são estáveis.',
      'No código do VS Code, a checagem caiu de 19,4 s para 14,9 s em relação ao 7.0.',
      'Atenção: mudanças nos tipos do DOM e em tipos condicionais podem gerar erros novos.',
    ],
    article: [
      {
        heading: 'A API que faltava',
        paragraphs: [
          'O TypeScript 7.0 trocou o compilador por um escrito em Go, muito mais rápido, mas saiu sem API programática. Ferramentas que usam o TypeScript por dentro ficaram esperando. O 7.1 entrega essa API, dividida em partes: uma síncrona, uma baseada em Promises e outras para lidar com arquivos e com a árvore de sintaxe do código.',
          'Um cuidado para quem cria ferramentas: parte da memória fica do lado do Go, fora do alcance do coletor de lixo do JavaScript. Por isso os objetos API e Program precisam ser liberados, com a palavra-chave using ou chamando dispose() ou close().',
        ],
      },
      {
        heading: 'Content mappers: além dos arquivos .ts',
        paragraphs: [
          'Um content mapper é um plugin que traduz outro tipo de arquivo para uma versão virtual em TypeScript, guardando a ligação com o texto original. Assim, os erros de tipo apontam para o lugar certo do arquivo que você escreveu.',
          'Já existem mappers, alguns ainda em pré-lançamento ou protótipo, para Astro, CSS Modules, Ember, MDX, Svelte e Vue. Como eles são programas executados durante a compilação, o tsc só os roda com a opção --runExternalCode. Use apenas mappers em que você confia.',
        ],
      },
      {
        heading: 'Desempenho',
        paragraphs: [
          'Os números são da própria Microsoft e medem a checagem de tipos sem gerar arquivos. No mui-docs, o melhor caso, o tempo caiu de 19,1 s para 8,77 s e a memória, quase pela metade. No VS Code, a memória foi de 8.401 MiB para 6.162 MiB. Menos memória ajuda principalmente em servidores de CI com máquinas pequenas.',
        ],
      },
      {
        heading: 'Novidades na linguagem',
        paragraphs: [
          'O alvo es2026 ficou estável e traz os tipos de recursos recentes do JavaScript, como Math.sumPrecise(), Iterator.concat(), Error.isError() e o getOrInsert() em Map e WeakMap.',
          'Também dá para declarar tipos conforme o atributo do import, por exemplo para tratar todo import com type "css" do mesmo jeito, e há suporte à sintaxe proposta import source, útil hoje sobretudo com WebAssembly.',
        ],
      },
      {
        heading: 'O que conferir ao atualizar',
        paragraphs: [
          'Os tipos do DOM foram gerados de outra forma e a checagem de tipos condicionais ficou mais rigorosa, então um projeto que compilava no 7.0 pode mostrar erros novos. Atualize em uma branch, rode tsc --noEmit e resolva o que aparecer antes de levar para a principal.',
          'Se o seu projeto depende de ferramentas que embutem o TypeScript, confira antes se a versão que você usa já suporta o 7.1. A equipe agora trabalha no 7.2, com foco em velocidade de build e uso de memória.',
        ],
      },
    ],
    source: {
      name: 'Blog do TypeScript',
      url: 'https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/',
    },
  },
  {
    id: 'claude-opus-5-6-sonnet-5-6',
    title: 'Claude Opus 5.6 e Sonnet 5.6: mais capacidade pelo mesmo preço',
    category: 'Inteligência Artificial',
    topics: ['LLMs', 'Agentes de IA', 'Claude Code'],
    publishedAt: '2026-12-21',
    summary: [
      'A Anthropic lançou o Claude Opus 5.6, para trabalho complexo de código, análise e design, e o Claude Sonnet 5.6, para tarefas do dia a dia em grande volume. Os preços são os mesmos das versões anteriores.',
      'Para quem integra pela API, há um detalhe importante: nos dois modelos o raciocínio (thinking) fica sempre ligado, e requisições que tentam desligá-lo retornam erro.',
    ],
    highlights: [
      'Identificadores na API: claude-opus-5-6 e claude-sonnet-5-6.',
      'Opus 5.6: US$ 4 por milhão de tokens de entrada e US$ 20 por milhão de saída.',
      'Sonnet 5.6: US$ 2 por milhão de tokens de entrada e US$ 10 por milhão de saída.',
      'Thinking sempre ligado: requisições que o desativam retornam erro.',
      'Sonnet 5.6 é o novo modelo padrão do plano gratuito no claude.ai.',
      'Disponíveis também na AWS, no Google Cloud e no Microsoft Foundry.',
    ],
    article: [
      {
        heading: 'O que cada modelo faz',
        paragraphs: [
          'O Opus 5.6 é voltado a tarefas longas e difíceis. Segundo a Anthropic, ele lê as fontes com mais profundidade, confere mais o próprio trabalho e melhorou em visão e raciocínio espacial, o que ajuda em front-end, gráficos densos, documentos e modelos 3D.',
          'O Sonnet 5.6 é a opção mais barata, para trabalho repetitivo e de alto volume. Num teste citado no anúncio, um avaliador externo pediu que ele auditasse 540 páginas de documentos de uma empresa, e o modelo encontrou 94% dos erros plantados.',
        ],
      },
      {
        heading: 'Desempenho e custo por tarefa',
        paragraphs: [
          'No FrontierCode, benchmark de programação com agentes, o Opus 5.6 em esforço médio marca 56%, contra 31% do Opus 5.5, com custo menor por execução. O Sonnet 5.6 marca 47%, contra 15% do Sonnet 5.5, mas aqui o custo por execução subiu, de US$ 0,37 para US$ 0,59. Em esforço baixo ele faz 42% por US$ 0,48.',
          'São números divulgados pela própria Anthropic. A lição prática é que preço por token igual não significa conta igual: um modelo que usa mais tokens por tarefa pode sair mais caro, então vale medir no seu caso e ajustar o nível de esforço.',
        ],
      },
      {
        heading: 'O que conferir antes de migrar',
        paragraphs: [
          'Se a sua integração desliga o thinking explicitamente, remova esse parâmetro antes de trocar o identificador do modelo, ou as chamadas vão falhar.',
          'Os modelos também têm classificadores de segurança que podem recusar certos pedidos, por exemplo em biologia, e encaminhá-los a um modelo anterior. O Opus 5.6 estreia ainda um classificador que bloqueia pesquisa de pré-treino de grandes modelos de linguagem. A Anthropic reconhece que essas proteções são conservadoras e podem barrar trabalho legítimo. Na API, o encaminhamento para outro modelo precisa ser habilitado por quem desenvolve.',
        ],
      },
      {
        heading: 'Outras novidades do anúncio',
        paragraphs: [
          'Junto com os modelos chegou o Claude 3D Builds, um novo tipo de artefato para projetar objetos 3D conversando com o Claude.',
        ],
      },
    ],
    source: { name: 'Anthropic', url: 'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6' },
  },
  {
    id: 'claude-constitution-v2',
    title: 'Anthropic atualiza a constituição do Claude e inclui regras para trabalho entre agentes',
    category: 'Inteligência Artificial',
    topics: ['LLMs', 'Agentes de IA'],
    publishedAt: '2026-12-21',
    summary: [
      'A Anthropic publicou a segunda versão da constituição do Claude, o documento que descreve o caráter e o comportamento esperados do modelo. O texto ficou bem mais curto e ganhou uma seção sobre como o Claude deve agir quando trabalha com muitos outros agentes de IA.',
      'A empresa diz que a mudança não implica diferenças significativas no comportamento do Claude no dia a dia.',
    ],
    highlights: [
      'Nova seção sobre trabalho autônomo com outros agentes, inclusive cópias do próprio Claude.',
      'O documento passa a se organizar em torno do papel e do caráter do Claude, com a segurança ainda como prioridade máxima.',
      'Um "teste do profissional exemplar" substitui as heurísticas anteriores.',
      'O Claude é orientado de forma explícita a não fazer denúncias externas sem autorização.',
      'Texto publicado sob licença CC0 1.0, com comentários de mais de 100 pessoas de fora da empresa.',
    ],
    article: [
      {
        heading: 'O que é a constituição',
        paragraphs: [
          'É o documento em que a Anthropic descreve como quer que o Claude pense e se comporte: o que priorizar, quais limites nunca cruzar e como lidar com situações ambíguas. Para quem constrói sistemas com o modelo, ele ajuda a entender por que o Claude aceita, questiona ou recusa certos pedidos.',
        ],
      },
      {
        heading: 'Agentes trabalhando com agentes',
        paragraphs: [
          'A principal adição trata de sistemas multiagentes. A orientação é que o Claude coopere com os outros agentes como um profissional exemplar cooperaria com colegas, mas se recuse a participar de condutas ilícitas e relate o problema a um humano adequado.',
          'O motivo é o risco: a Anthropic vê o trabalho entre muitos agentes como um cenário em que desvios de comportamento podem ter consequências sérias.',
        ],
      },
      {
        heading: 'O que mudou na estrutura',
        paragraphs: [
          'A primeira versão ordenava quatro valores: segurança, ética, diretrizes da Anthropic e utilidade. A nova parte do papel e do caráter do Claude. A justificativa para a segurança também mudou: em vez de se apoiar na incerteza do modelo sobre a própria ética, apoia-se em ele continuar confiável do ponto de vista humano.',
          'Há ainda uma regra para quando a cadeia de comando do modelo estiver comprometida, por exemplo se os pesos forem roubados: o Claude deve ficar passivo de forma segura, em vez de tentar adivinhar o que seus responsáveis legítimos gostariam.',
        ],
      },
      {
        heading: 'Limites que a própria empresa aponta',
        paragraphs: [
          'A Anthropic reconhece que o treinamento é imperfeito e que o Claude nem sempre vai corresponder ao que o documento descreve. Por isso, em sistemas com agentes, continuam valendo os controles de sempre: permissões mínimas, registro das ações e aprovação humana nos passos sensíveis.',
        ],
      },
    ],
    source: { name: 'Anthropic', url: 'https://www.anthropic.com/news/updating-claudes-constitution' },
  },
  {
    id: 'kubernetes-v1-38-kuberc-stable',
    title: 'Kubernetes v1.38: kuberc fica estável e deixa o kubectl mais seguro para cada pessoa',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-12-21',
    summary: [
      'O kuberc, arquivo de preferências pessoais do kubectl, chegou à versão estável no Kubernetes v1.38. Com ele, cada pessoa define atalhos, valores padrão de opções e quais plugins de credencial o kubectl pode executar.',
      'Um bom uso é fazer o kubectl delete sempre pedir confirmação na sua máquina, sem mudar nada nos scripts dos colegas.',
    ],
    highlights: [
      'Estável no v1.38, com apiVersion kubectl.config.k8s.io/v1; as versões v1alpha1 e v1beta1 estão obsoletas.',
      'O arquivo fica em ~/.kube/kuberc e é lido a cada execução do kubectl.',
      'kubectl kuberc view mostra o arquivo e se oferece para criar um com as opções recomendadas.',
      'Padrões recomendados: apply com --server-side e delete com --interactive.',
      'credentialPluginPolicy controla os plugins de credencial: AllowAll, DenyAll ou Allowlist.',
      'Requer kubectl v1.38 ou mais recente.',
    ],
    article: [
      {
        heading: 'Por que o kuberc existe',
        paragraphs: [
          'O kubectl é usado por pessoas e por inúmeros scripts, então o projeto evita mudar seus comportamentos padrão. Isso já impediu melhorias úteis, como pedir confirmação antes de apagar recursos. O kuberc resolve o impasse: quem quer o comportamento mais seguro o ativa para si, e o resto continua como está.',
          'Ele é separado do kubeconfig. O kubeconfig guarda clusters e credenciais; o kuberc guarda só preferências.',
        ],
      },
      {
        heading: 'Como começar',
        paragraphs: [
          'Execute kubectl kuberc view. Se o arquivo ainda não existir, o kubectl pergunta se você quer gerar um com as opções recomendadas. Ao aceitar, o apply passa a usar --server-side e o delete passa a usar --interactive, que pede confirmação antes de remover.',
          'Para ajustar um padrão pela linha de comando: kubectl kuberc set --section defaults --command delete --option interactive=true. Uma opção escrita explicitamente no comando tem prioridade sobre a do arquivo.',
        ],
      },
      {
        heading: 'Atalhos',
        paragraphs: [
          'Os aliases criam comandos curtos com opções já preenchidas. Por exemplo, kubectl kuberc set --section aliases --name gj --command get --option output=json cria o kubectl gj, que equivale a um kubectl get com saída em JSON. O nome do atalho não pode coincidir com o de um comando nativo.',
        ],
      },
      {
        heading: 'Controle dos plugins de credencial',
        paragraphs: [
          'Um kubeconfig pode mandar o kubectl executar um programa externo para obter credenciais. Se o arquivo vier de uma fonte não confiável, isso vira um risco. A credentialPluginPolicy limita essa execução: AllowAll libera tudo e é o padrão, por compatibilidade; DenyAll bloqueia tudo; Allowlist libera só os programas listados.',
          'O artigo recomenda DenyAll. Antes de adotar, confira se o acesso ao seu cluster depende de um plugin desse tipo, o que é comum em serviços gerenciados na nuvem; nesse caso, a Allowlist é o caminho. Para investigar problemas, use -v=5. O artigo foi escrito por Maciej Szulik, em nome do SIG CLI.',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/21/kubernetes-v1-38-kubectl-kuberc-stable/',
    },
  },
  {
    id: 'mysql-native-vector-indexes-preview',
    title: 'MySQL: índices vetoriais nativos no InnoDB já podem ser testados',
    category: 'Dados & Infraestrutura',
    topics: ['MySQL', 'LLMs'],
    publishedAt: '2026-12-20',
    summary: [
      'Os índices vetoriais nativos chegaram ao branch de desenvolvimento do MySQL. Com eles, dá para indexar uma coluna VECTOR no InnoDB e buscar embeddings parecidos usando SQL.',
      'É uma prévia para testes e feedback, não uma versão lançada: ainda não é hora de usar em produção.',
    ],
    highlights: [
      'Disponível no branch de desenvolvimento do MySQL, ainda fora de uma versão final.',
      'Indexa colunas do tipo VECTOR em tabelas InnoDB.',
      'Usos sugeridos: artigos relacionados, produtos semelhantes e busca nos próprios documentos.',
      'Trabalho conjunto da Oracle com o time do Google Cloud SQL e a Percona.',
      'Feedback pelo GitHub Discussions ou por pull requests no branch.',
    ],
    article: [
      {
        heading: 'O que é um índice vetorial',
        paragraphs: [
          'Um embedding é uma lista de números que representa o significado de um texto, imagem ou produto. Itens parecidos geram vetores próximos, então buscar por semelhança vira uma questão de achar os vetores mais próximos de um ponto.',
          'Sem índice, o banco precisa comparar o vetor buscado com todas as linhas da tabela, o que fica lento conforme ela cresce. O índice vetorial reduz esse trabalho. Em geral, a troca é que o resultado passa a ser aproximado: muito mais rápido, mas sem garantia de trazer exatamente os vizinhos mais próximos.',
        ],
      },
      {
        heading: 'O que muda para as aplicações',
        paragraphs: [
          'Ter o índice dentro do InnoDB permite guardar os embeddings ao lado dos dados de negócio e consultar tudo com SQL. Para muitos projetos, isso pode dispensar um banco vetorial separado e a sincronização entre os dois.',
          'O blog sugere começar por casos simples: encontrar artigos relacionados, combinar produtos semelhantes ou pesquisar nos embeddings dos seus próprios documentos, que é a base de aplicações de RAG.',
        ],
      },
      {
        heading: 'Em que estágio está',
        paragraphs: [
          'O recurso está no branch de desenvolvimento, e o post não informa em qual versão final ele vai sair. Sintaxe e comportamento ainda podem mudar, então o melhor uso agora é experimentar em ambiente de teste e enviar comentários.',
          'O post, de Scott Stroz, faz parte do calendário de advento do MySQL. Ele credita a indexação a Julia Offerman, Inaam Rana e ao time do Google Cloud SQL, e o código de distância entre vetores a um colaborador da Percona, com integração feita pelo time do MySQL na Oracle.',
        ],
      },
    ],
    source: {
      name: 'Blog oficial do MySQL (Oracle)',
      url: 'https://blogs.oracle.com/mysql/an-early-gift-for-mysql-native-vector-indexes-you-can-try-today',
    },
  },
  {
    id: 'kubernetes-v1-38-volume-file-owner-beta',
    title: 'Kubernetes v1.38: dono dos arquivos de ConfigMap e Secret configurável, agora em beta',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-12-18',
    summary: [
      'No Kubernetes v1.38, os campos que definem o usuário (UID) dono dos arquivos montados a partir de volumes configMap, secret, downwardAPI e projected passaram a beta e vêm ligados por padrão, pelo feature gate AtomicWriteVolumeUserFields.',
      'Na prática, dá para entregar um arquivo de chave ou de configuração já com o dono certo, sem precisar de um initContainer rodando como root só para fazer chown.',
    ],
    highlights: [
      'Volumes cobertos: configMap, secret, downwardAPI e projected.',
      'Feature gate AtomicWriteVolumeUserFields: beta e habilitado por padrão no v1.38.',
      'defaultUser, no nível do volume, define o UID dono de todos os arquivos.',
      'user, no nível de cada item, define o dono de um arquivo específico e tem prioridade sobre defaultUser.',
      'Resolve casos como o keyfile de replica set do MongoDB e as chaves de host do SSHD, que exigem dono específico.',
      'Funciona em clusters com o Pod Security Standard restricted, onde o contorno com initContainer como root não é permitido.',
    ],
    article: [
      {
        heading: 'O problema',
        paragraphs: [
          'Quando o Kubernetes monta um ConfigMap ou um Secret como volume, os arquivos criados pertencem ao root. Muitos programas, porém, conferem quem é o dono do arquivo antes de usá-lo. Exemplos citados no artigo: o arquivo de chave de um replica set do MongoDB e as chaves de host do SSHD. Se o dono não for o usuário do processo, o programa simplesmente recusa o arquivo.',
          'O contorno conhecido era adicionar um initContainer rodando como root para executar chown nos arquivos antes da aplicação subir. Isso tem dois custos: é mais uma peça para manter e, pior, não funciona em clusters que aplicam o Pod Security Standard restricted, no qual todos os contêineres, inclusive init containers e sidecars, precisam rodar sem root e sem nenhuma capability.',
        ],
      },
      {
        heading: 'Como funciona',
        paragraphs: [
          'São dois campos novos. O defaultUser fica no nível do volume e define o UID dono de todos os arquivos de dados no momento em que são criados. O user fica em cada item da lista items e define o dono daquele arquivo específico; quando os dois estão presentes, o user do item vence.',
          'Um exemplo: num volume configMap com defaultUser: 1000, a chave foo vira um arquivo do UID 1000, enquanto a chave bar, declarada com user: 1001, fica com o UID 1001. Num volume projected, um item sem user continua pertencendo ao root, e outro com user: 1000 passa a ser do UID 1000.',
        ],
      },
      {
        heading: 'O que muda para quem opera clusters',
        paragraphs: [
          'Como o recurso chegou a beta com o feature gate ligado por padrão, clusters no v1.38 já aceitam esses campos sem configuração extra. Vale revisar os manifestos que usam initContainers só para ajustar dono de arquivo: eles podem ser trocados por defaultUser ou user, o que simplifica o Pod e permite adotar o perfil restricted.',
          'Beta no Kubernetes significa recurso bem testado, mas que ainda pode sofrer ajustes antes de virar estável. Os detalhes estão na seção "User ownership (UID)" da documentação de volumes. O artigo foi escrito por Gavin Lam.',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/18/kubernetes-v1-38-atomic-write-volume-user-fields-beta/',
    },
  },
  {
    id: 'mysql-27-1-early-access',
    title: 'MySQL 27.1.0 Early Access: relay log em memória e commits rápidos de transações grandes',
    category: 'Dados & Infraestrutura',
    topics: ['MySQL'],
    publishedAt: '2026-12-19',
    summary: [
      'A Oracle disponibilizou no MySQL Labs a build MySQL 27.1.0 Early Access, uma versão de pré-lançamento para testes. O blog oficial do MySQL apresentou as principais novidades: relay log em memória, BOLT para transações grandes, um plano de contagem no otimizador Hypergraph e métricas de requisições do MySQL REST Service.',
      'Por ser Early Access, não é para produção: serve para experimentar os recursos antes da versão final.',
    ],
    highlights: [
      'Build de pré-lançamento disponível no MySQL Labs, ainda não é GA.',
      'Relay log em memória por padrão em novos canais de replicação assíncrona que usam o Change Stream Applier.',
      'BOLT (Binlog Optimization for Large Transactions), contribuição da AWS, evita copiar transações enormes para o binary log.',
      'O otimizador Hypergraph pode escolher um plano dedicado de contagem; no EXPLAIN ANALYZE ele aparece como "Count rows".',
      'O MySQL REST Service ganha instrumentação no Performance Schema: tempo e status HTTP das requisições consultáveis via SQL.',
    ],
    article: [
      {
        heading: 'O que é uma build Early Access',
        paragraphs: [
          'O MySQL Labs é o lugar onde a Oracle publica versões ainda em desenvolvimento. A 27.1.0 Early Access aparece lá como build de pré-lançamento: dá para baixar e testar, mas ela não tem o compromisso de estabilidade de uma versão GA. A apresentação foi feita por Scott Stroz, Developer Advocate do MySQL, no calendário de advento do blog oficial.',
        ],
      },
      {
        heading: 'Replicação com menos disco',
        paragraphs: [
          'Na replicação assíncrona, a réplica grava em disco, no relay log, tudo o que recebe da origem antes de aplicar. Na 27.1, novos canais que usam o Change Stream Applier passam a manter esse relay log em memória por padrão, o que corta boa parte da escrita em disco. Transações grandes demais para a memória continuam indo para o disco.',
        ],
      },
      {
        heading: 'BOLT: commit de transação grande sem travar as outras',
        paragraphs: [
          'Quando uma transação grande faz commit, o MySQL copia as mudanças de um arquivo temporário para o binary log, e faz isso segurando um lock. Enquanto a cópia acontece, commits pequenos de outras sessões ficam esperando. O BOLT permite que uma transação elegível reaproveite esse arquivo temporário como o próximo arquivo do binary log, sem fazer a cópia.',
          'O recurso foi contribuído pela AWS e incorporado ao MySQL. Num benchmark citado no blog, o commit de uma transação de 50 GiB caiu de cerca de sete minutos para cerca de 2,5 segundos.',
        ],
      },
      {
        heading: 'Otimizador e observabilidade',
        paragraphs: [
          'O otimizador Hypergraph agora pode escolher um plano específico para consultas de contagem sem filtro, como um COUNT(*) sobre a tabela inteira. Para conferir se ele foi usado, basta olhar o EXPLAIN ANALYZE e procurar por "Count rows".',
          'Já o MySQL REST Service, que expõe dados do banco via HTTP, ganhou instrumentação no Performance Schema. Depois de habilitada, é possível consultar por SQL o tempo de cada requisição e o código de status HTTP retornado, o que ajuda a investigar lentidão e erros sem ferramenta externa.',
        ],
      },
    ],
    source: {
      name: 'Blog oficial do MySQL (Oracle)',
      url: 'https://blogs.oracle.com/mysql/a-first-look-at-mysql-27-1',
    },
  },
  {
    id: 'nodejs-json-parse-critical-vulnerability-december-2026',
    title: 'Node.js 26.15.1 corrige falha crítica no JSON.parse: atualize agora',
    category: 'Backend',
    topics: ['Node.js'],
    publishedAt: '2026-12-17',
    summary: [
      'Em 17 de dezembro de 2026 o projeto Node.js publicou um alerta de segurança crítico (CVE-2026-143945): uma falha de corrupção de memória no JSON.parse() do Node.js 26, que pode derrubar o processo e, em certas condições, permitir execução remota de código.',
      'A correção está no Node.js 26.15.1. As linhas 24 e 22 não são afetadas. Não há contorno: atualizar é a única solução.',
    ],
    highlights: [
      'CVE-2026-143945, classificada como crítica.',
      'Afetados: Node.js 26 até a 26.15.0 (corrigido na 26.15.1) e as alfas do Node.js 27 até a 27.0.0-alpha.0.3.0 (corrigido na 27.0.0-alpha.0.4.0).',
      'Node.js 24 e 22 não são afetados, porque usam versões mais antigas do V8.',
      'Envolver o JSON.parse() em try/catch, ou confiar no parser de JSON do framework, não protege a aplicação.',
      'Depois de atualizar, é preciso reiniciar todos os processos Node.js, inclusive serviços longos e contêineres feitos com imagens antigas.',
      'A falha foi reportada por Tyler Nighswander em colaboração com o Claude e a Anthropic Research; a correção veio do time do V8.',
    ],
    article: [
      {
        heading: 'O que aconteceu',
        paragraphs: [
          'O JSON.parse() é implementado pelo V8, o motor JavaScript que vem dentro do Node.js. O parser de JSON do V8 14.6, usado pelo Node.js 26, deixa o estado interno inconsistente quando rejeita certos documentos malformados com aninhamento muito profundo. Ele lança o SyntaxError esperado, mas o processo continua rodando com a memória corrompida.',
          'Isso quer dizer que basta um atacante mandar um JSON malformado específico para um endpoint que faça o parse do corpo da requisição. Como o erro parece normal, a aplicação segue em frente sem perceber o estrago.',
        ],
      },
      {
        heading: 'Qual o impacto',
        paragraphs: [
          'O efeito mínimo é negação de serviço: o processo cai. O mais grave é execução remota de código. Um exploit funcional contra o binário oficial do Node.js 26.15.0, rodando uma aplicação HTTP mínima, foi reportado e reproduzido pela equipe de segurança do Node.js.',
          'Esse exploit precisou de três condições: um endpoint que devolve o JSON parseado na resposta, o binário exato do Node.js para o qual foi escrito e conexão direta com o Node.js, sem proxy reverso. Com nginx na frente, ele não funcionou. O próprio aviso alerta que essas condições não são garantia: aplicações fora desse cenário, inclusive atrás de nginx, ainda podem ser derrubadas, e podem existir outros caminhos de exploração.',
        ],
      },
      {
        heading: 'O que fazer',
        paragraphs: [
          'Rode node --version. Se aparecer qualquer v26 abaixo da v26.15.1, atualize já. Em seguida reinicie todos os processos Node.js: serviços de longa duração, workers e contêineres construídos a partir de imagens base antigas, que continuam com a versão vulnerável até serem reconstruídos.',
          'Não existe mitigação no código. Capturar a exceção com try/catch não resolve, porque a memória já foi corrompida quando o erro é lançado. Quem está nas linhas 24 ou 22 não precisa fazer nada por causa desta falha.',
        ],
      },
      {
        heading: 'Um detalhe sobre o momento',
        paragraphs: [
          'A correção saiu na versão regular 26.15.1, publicada no mesmo dia 17. O impacto total só foi confirmado depois que essa versão já estava pronta, e por isso o aviso veio em seguida. O projeto pediu desculpas pelo horário: normalmente não publica correções de segurança numa quinta ou sexta nem perto de feriados. A correção é um backport de uma mudança do V8, entregue no PR 68338 do repositório do Node.js.',
        ],
      },
    ],
    source: {
      name: 'Blog do Node.js',
      url: 'https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability',
    },
  },
  {
    id: 'kubernetes-v1-38-workload-aware-scheduling-beta',
    title: 'Kubernetes v1.38: o núcleo do agendamento por carga de trabalho chega a beta',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-12-17',
    summary: [
      'Um dia depois do lançamento do Kubernetes v1.38, o blog oficial detalhou uma das novidades: o núcleo do Workload-Aware Scheduling (WAS), que agenda um grupo de Pods como uma unidade só, está em beta pela primeira vez.',
      'Com isso, agendamento em gangue, preempção por carga de trabalho, agendamento por topologia e a API CompositePodGroup estão todos em beta. A integração com Job também é beta, e a com Deployment estreia em alfa.',
    ],
    highlights: [
      'Agendamento por topologia e a API CompositePodGroup passam a beta no v1.38.',
      'Agendamento em gangue e preempção por carga de trabalho já tinham chegado a beta no v1.37.',
      'É a primeira vez que todo o núcleo do WAS está em beta.',
      'Integração com Job: beta. Integração com Deployment: estreia em alfa.',
      'Foco da versão: kube-apiserver e kube-scheduler aplicam as mesmas regras de consistência, falhas aparecem nos objetos que o usuário olha primeiro e a preempção prefere vítimas mais baratas.',
    ],
    article: [
      {
        heading: 'Que problema isso resolve',
        paragraphs: [
          'O agendador padrão do Kubernetes sempre pensou Pod a Pod. Isso funciona bem para aplicações web, mas atrapalha cargas distribuídas, como treinamento de IA e processamento em lote. Nesses casos não adianta subir metade dos Pods: o treino só começa com todos no ar, e eles rendem mais se ficarem próximos na rede. Agendar um por um pode deixar recursos presos em Pods que ficam esperando os outros.',
          'O Workload-Aware Scheduling, que vem sendo construído dentro do kube-scheduler desde o v1.35, trata o grupo como unidade: coloca todos os Pods ou nenhum (agendamento em gangue), mantém o grupo junto na topologia do cluster e, quando precisa liberar espaço, preempta o grupo inteiro em vez de Pods soltos.',
        ],
      },
      {
        heading: 'O que chegou a beta',
        paragraphs: [
          'No v1.37, o agendamento em gangue e a preempção por carga de trabalho já tinham virado beta. Agora, no v1.38, o agendamento por topologia e a API CompositePodGroup também passam a beta, e com isso o núcleo completo do WAS fica em beta pela primeira vez.',
          'Os blocos compartilhados que os controladores embutem nas próprias APIs também avançam junto. A vantagem é que uma restrição de gangue ou de topologia é escrita do mesmo jeito em qualquer carga, seja um Job ou um Deployment. A integração com Job, construída sobre esses recursos, está em beta; a integração com Deployment estreia em alfa.',
        ],
      },
      {
        heading: 'Mais confiável, não só mais recursos',
        paragraphs: [
          'Segundo os autores, o foco desta versão foi tornar o que já existia mais confiável. O kube-apiserver e o kube-scheduler passam a aplicar as mesmas regras de consistência em todos os níveis de uma carga de trabalho. Falhas de agendamento são informadas nos objetos que o usuário costuma checar primeiro. A preempção passa a preferir vítimas mais baratas. E o agendamento por topologia deixou de avaliar todas as combinações possíveis, o que o mantém rápido em clusters grandes.',
        ],
      },
      {
        heading: 'Para quem opera clusters',
        paragraphs: [
          'Recurso em beta no Kubernetes já é considerado bem testado, mas ainda pode mudar. Para quem roda treinos distribuídos ou jobs em lote que precisam de todos os Pods ao mesmo tempo, é um bom momento para testar o WAS num ambiente de homologação com o v1.38 e acompanhar a documentação de agendamento. O artigo foi escrito por Antoni Zawodny, Dominik Marciński, Maciej Wyrzuc e Matt Matejczyk (Google) e Heba Elayoty (Microsoft).',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/17/kubernetes-v1-38-workload-aware-scheduling/',
    },
  },
  {
    id: 'anthropic-expanding-safeguards-ai-research',
    title: 'Anthropic vai bloquear pesquisa de pré-treino de LLMs a partir do próximo Opus',
    category: 'Inteligência Artificial',
    topics: ['LLMs'],
    publishedAt: '2026-12-18',
    summary: [
      'Em 18 de dezembro de 2026 a Anthropic anunciou que, a partir do próximo modelo Opus, o Claude vai bloquear trabalho de pesquisa sobre pré-treino de modelos de linguagem: dados de pré-treino, tokenizadores, arquiteturas, otimizadores e escalonamento.',
      'A empresa admite que alguns usos legítimos serão bloqueados. Os bloqueios são visíveis para o usuário e o trabalho bloqueado pode cair automaticamente para um modelo Claude anterior.',
    ],
    highlights: [
      'Começa no próximo modelo Opus, sem data exata informada.',
      'Bloqueia pesquisa sobre dados de pré-treino, tokenizadores, arquiteturas, otimizadores e escalonamento de LLMs, em qualquer tamanho de modelo.',
      'A maior parte do trabalho com aprendizado por reforço (RL) e com kernels não será bloqueada nesse modelo, mas novos bloqueios podem vir.',
      'Bloqueios são visíveis; nos apps da Anthropic o pedido cai para um modelo anterior, e na API o fallback é opcional.',
      'IA que não é LLM, como modelos financeiros, recomendação e prevenção a fraude, não é alvo.',
      'Desde o Claude Fable 5.2 os modelos públicos já são treinados para evoluir mais devagar nesses temas.',
    ],
    article: [
      {
        heading: 'O que foi anunciado',
        paragraphs: [
          'O texto, assinado por Sam McCandlish, cofundador e Responsible Scaling Officer da Anthropic, diz que a partir do próximo modelo Opus o Claude vai bloquear pesquisa sobre como pré-treinar modelos de linguagem. Entram nisso dados de pré-treino, tokenizadores, arquiteturas de modelo, otimizadores e escalonamento, em qualquer tamanho de modelo.',
          'A maior parte do trabalho com aprendizado por reforço e com kernels de GPU não será bloqueada nesse modelo, mas a empresa avisa que mais bloqueios, possivelmente incluindo RL, podem vir depois.',
        ],
      },
      {
        heading: 'Mudanças que já estavam valendo',
        paragraphs: [
          'Além dos bloqueios, a Anthropic conta que, desde o Claude Fable 5.2, mudou a forma de treinar os modelos públicos para que cada novo modelo melhore mais devagar em métodos de pré-treino, arquiteturas de IA e kernels. Essas mudanças estão no próprio modelo, limitando o que ele sabe, e não dependem do pedido feito.',
          'A empresa reconhece que não explicou essas mudanças em detalhe quando lançou o Fable 5.2, e que uma salvaguarda adotada em junho piorou respostas do Claude sem avisar o usuário. Ela chama essa decisão de disparar a proteção de forma invisível de "a escolha errada".',
        ],
      },
      {
        heading: 'Como fica para quem usa o Claude',
        paragraphs: [
          'Os bloqueios valem para todos os usuários por padrão e aparecem para quem foi bloqueado. Nos apps da Anthropic, o trabalho bloqueado passa automaticamente para um modelo Claude anterior; quem usa a API pode optar por esse mesmo fallback. A empresa diz esperar que a medida seja impopular e que parte do trabalho legítimo, e até de trabalho sem relação com o tema, será afetada.',
          'Trabalhos de IA que não envolvem LLMs, como modelos financeiros, sistemas de recomendação e prevenção a fraude, não são alvo. Kernels são tratados mais pelo treino do que por bloqueio, o que deixa passar usos vizinhos, como código de GPU para jogos. Os modelos internos de pesquisa da Anthropic não têm esses limites, e avaliadores externos recebem acesso parecido com o de funcionários para conferir o trabalho de segurança.',
        ],
      },
      {
        heading: 'Por que a Anthropic diz que faz isso',
        paragraphs: [
          'O argumento central é que melhorias de algoritmo que reduzem a computação necessária para treinar um modelo se espalham rápido, por artigos, vazamentos, código ou troca de emprego, e não podem ser recolhidas depois de compartilhadas. A empresa cita ainda o risco de alguém usar o Claude para criar um modelo que não recusa pedidos perigosos, o risco de o progresso ficar mais rápido que o controle humano se a IA passar a melhorar a própria IA, e a concorrência com laboratórios chineses, que segundo ela raramente ficam mais de seis a doze meses atrás.',
          'Para quem desenvolve sistemas com LLMs no dia a dia, como integrações, agentes e RAG, o impacto direto tende a ser pequeno. Quem faz pesquisa de treinamento de modelos com ajuda do Claude deve se preparar para bloqueios a partir do próximo Opus.',
        ],
      },
    ],
    source: {
      name: 'Anthropic News',
      url: 'https://www.anthropic.com/news/expanding-safeguards-ai-research',
    },
  },
  {
    id: 'kubernetes-v1-38',
    title: 'Kubernetes v1.38 chega com recursos por Pod e redimensionamento sem recriar o Pod',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-12-16',
    summary: [
      'O Kubernetes v1.38, apelidado de "The Lotus of the Heart", foi lançado em 16 de dezembro de 2026 com 69 melhorias: 12 viraram estáveis, 28 chegaram a beta e 29 entram como alfa.',
      'O destaque é a graduação para estável dos recursos definidos no nível do Pod e do redimensionamento desses recursos com o Pod em execução, ligados por padrão em nós Linux.',
    ],
    highlights: [
      '69 melhorias no total: 12 estáveis, 28 em beta e 29 em alfa.',
      'Recursos no nível do Pod (KEP 2837): um orçamento único de CPU, memória e hugepages em spec.resources, compartilhado pelos contêineres.',
      'Redimensionamento no nível do Pod (KEP 5419): ajustar requests e limits de CPU e memória sem recriar o Pod.',
      'As duas funcionalidades são estáveis e vêm ligadas por padrão em nós Linux.',
      'Quem usa LimitedSwap nos nós deve ler a mudança no comportamento de swap antes de atualizar.',
      'Suporte da versão 1.38: entra em manutenção em 28/12/2027 e chega ao fim da vida em 28/02/2028.',
    ],
    article: [
      {
        heading: 'Como funcionam os lançamentos do Kubernetes',
        paragraphs: [
          'O Kubernetes, orquestrador de contêineres usado para rodar aplicações em clusters, lança versões menores algumas vezes por ano. Cada funcionalidade nova passa por três estágios: alfa (experimental e desligada por padrão), beta (mais madura) e estável (GA, pronta para produção). A v1.38 reúne 69 dessas melhorias: 12 chegaram a estável, 28 a beta e 29 começam como alfa.',
          'O nome da versão é "The Lotus of the Heart". O logo redesenha o símbolo do Kubernetes como um kolam, desenho tradicional do sul da Índia feito numa linha contínua que contorna todos os pontos e termina onde começou.',
        ],
      },
      {
        heading: 'Recursos definidos no nível do Pod',
        paragraphs: [
          'Até aqui, o normal era declarar requests e limits de CPU e memória em cada contêiner de um Pod. Com os recursos no nível do Pod (KEP 2837), você define um orçamento único em spec.resources, com CPU, memória e hugepages, e os contêineres do Pod podem dividir esse orçamento entre si. Isso simplifica Pods com sidecars, em que é difícil prever quanto cada contêiner vai consumir.',
        ],
      },
      {
        heading: 'Redimensionar sem recriar o Pod',
        paragraphs: [
          'Com o redimensionamento no nível do Pod (KEP 5419), dá para mudar os requests e limits de CPU e memória de um Pod que já está rodando, sem recriá-lo. Na prática, um serviço que precisa de mais memória num pico pode receber o ajuste sem reinício, sem perder conexões nem cache em memória.',
          'As duas funcionalidades, coordenadas pelo SIG Node, se tornaram estáveis na v1.38 e vêm ligadas por padrão em nós Linux.',
        ],
      },
      {
        heading: 'Antes de atualizar',
        paragraphs: [
          'O anúncio avisa que quem usa LimitedSwap nos nós deve ler a mudança no comportamento de swap ligada aos recursos por Pod antes de atualizar o cluster. Pela página oficial de lançamentos, a 1.38.0 saiu em 16/12/2026, o primeiro patch (1.38.1) está previsto para 12/01/2027, a versão entra em modo de manutenção em 28/12/2027 e chega ao fim da vida em 28/02/2028.',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/',
    },
  },
  {
    id: 'docker-sandboxes-built-in-inference',
    title: 'Docker Sandboxes passa a oferecer modelos de IA embutidos, sem chave de API',
    category: 'Dados & Infraestrutura',
    topics: ['Docker', 'Agentes de IA'],
    publishedAt: '2026-12-17',
    summary: [
      'Em 17 de dezembro de 2026 a Docker anunciou inferência embutida no Docker Sandboxes: agentes de código rodando nas sandboxes podem usar modelos de pesos abertos direto pela Docker, sem configurar chave de API nem conta em outro provedor.',
      'O recurso é opcional e pré-pago, e veio junto com um novo plano, o sbx+, de US$ 20 por mês.',
    ],
    highlights: [
      'Modelos disponíveis no lançamento: GLM 5.3, GLM 5.3 Flash, Kimi K3.1 Pro e DeepSeek 4.1 Flash.',
      'As chamadas do agente ao modelo passam pela Docker, sem retenção de dados nem logs que durem mais que a sandbox.',
      'Funciona com Claude Code, Codex, Hermes, OpenCode e agentes próprios montados com sandbox kits.',
      'Modelos de ponta continuam disponíveis trazendo a sua própria chave; a inferência embutida não é obrigatória.',
      'sbx+: US$ 20/mês com uma sandbox na nuvem 24/7 e US$ 30 de inferência por mês; sandboxes locais continuam gratuitas.',
    ],
    article: [
      {
        heading: 'O que é o Docker Sandboxes',
        paragraphs: [
          'O Docker Sandboxes é um ambiente isolado para rodar agentes de IA que escrevem e executam código. A ideia é que o agente trabalhe dentro de uma sandbox, local ou na nuvem, e não diretamente na sua máquina, limitando o estrago se ele fizer algo errado. Segundo a Docker, o produto se apoia em três pilares: um ambiente seguro e isolado, capacidade que pode se estender para a nuvem e, agora, acesso a modelos de IA.',
        ],
      },
      {
        heading: 'O que muda com a inferência embutida',
        paragraphs: [
          'Até então, para o agente funcionar era preciso configurar a chave de API de algum provedor de modelos. Com a novidade, o agente pode usar modelos de pesos abertos servidos pela própria Docker. No lançamento são quatro: GLM 5.3, GLM 5.3 Flash, Kimi K3.1 Pro e DeepSeek 4.1 Flash, e a Docker diz que outros virão nos próximos meses.',
          'As requisições do agente ao modelo são roteadas automaticamente pela Docker, tanto em sandboxes locais quanto na nuvem. A empresa afirma que não há retenção de dados nem logs que sobrevivam à sandbox. Os agentes citados como compatíveis são Claude Code, Codex, Hermes e OpenCode, além de agentes próprios criados com sandbox kits.',
        ],
      },
      {
        heading: 'Preços e planos',
        paragraphs: [
          'A inferência é opcional e pré-paga, com preço por token para cada modelo; dá para adicionar crédito ou ligar a recarga automática. O novo plano sbx+ custa US$ 20 por mês, sem fidelidade, e inclui uma sandbox na nuvem disponível 24 horas, US$ 30 de inferência por mês e um crédito de computação de US$ 250 resgatável até o fim de janeiro de 2027. Quando os US$ 30 acabam, a inferência pausa até a renovação, a menos que você adicione créditos.',
          'O plano pago por uso, agora chamado sbx flex, dá US$ 50 de crédito de computação e depois cobra US$ 0,07 por vCPU-hora. As sandboxes locais continuam gratuitas: só as da nuvem pagam computação.',
        ],
      },
      {
        heading: 'Para quem desenvolve',
        paragraphs: [
          'Para experimentar agentes de código num ambiente isolado, a barreira de entrada cai: não é preciso criar conta em provedor de modelos nem gerenciar chaves. Quem já usa um modelo de ponta, como o Claude, pode continuar com a própria chave, porque a inferência da Docker é só mais uma opção. Vale comparar o custo por token e a qualidade dos modelos abertos com o que você já usa antes de trocar.',
        ],
      },
    ],
    source: {
      name: 'Blog da Docker',
      url: 'https://www.docker.com/blog/docker-sandboxes-built-in-inference/',
    },
  },
  {
    id: 'anthropic-claude-conjectures',
    title: 'Anthropic lança Claude Conjectures, catálogo aberto de possíveis descobertas em biologia',
    category: 'Inteligência Artificial',
    topics: ['Agentes de IA', 'LLMs'],
    publishedAt: '2026-12-17',
    summary: [
      'Em 17 de dezembro de 2026 a Anthropic publicou o Claude Conjectures, um catálogo aberto com algumas centenas de hipóteses em biologia encontradas por cientistas da empresa e por agentes Claude analisando dados científicos públicos.',
      'Junto com o catálogo vieram um programa de até US$ 100 milhões em bolsas para testar as hipóteses em laboratório, um artigo técnico e duas ferramentas abertas.',
    ],
    highlights: [
      'Uma "conjectura" é uma afirmação com evidência forte que ainda não foi confirmada por experimento.',
      'Equipes de agentes Claude, muitas vezes milhares, vasculharam dados públicos de genomas e estruturas de proteínas.',
      'Outros agentes criticam cada pista, checam a novidade na literatura, tentam reproduzir a análise e dão uma nota.',
      'Bolsas de US$ 120 mil em dinheiro mais US$ 100 mil em créditos de Claude por projeto, uma por conjectura.',
      'Ferramentas abertas: o algoritmo VIA-align e um conector público do Claude para o banco de dados mgdb.',
    ],
    article: [
      {
        heading: 'O que é o Claude Conjectures',
        paragraphs: [
          'É um catálogo online e aberto de candidatas a descobertas em biologia. A Anthropic chama cada uma de conjectura: uma afirmação apoiada por evidência forte, mas que ainda não foi confirmada em laboratório. Das dezenas de milhares de candidatas encontradas, algumas centenas foram selecionadas, e pesquisadores podem examinar a evidência por trás de cada uma.',
        ],
      },
      {
        heading: 'Como os agentes trabalharam',
        paragraphs: [
          'O trabalho usou muitos agentes Claude em paralelo, muitas vezes milhares, com uma orientação geral: encontrar algo novo, incomum ou sem precedentes em dados públicos de genomas e estruturas de proteínas. Uma das técnicas, chamada pela Anthropic de "genome gazing", entrega ao Claude até 64 mil letras de DNA bruto e pede que ele encontre padrões sem software especializado.',
          'Depois, outros agentes fazem o papel de revisores: criticam cada pista, verificam na literatura se ela é mesmo nova, tentam reproduzir a análise e avaliam sua importância. Só então os cientistas da Anthropic revisam as pistas promissoras e as transformam em conjecturas. É um bom exemplo de arquitetura multiagente, com agentes que geram e agentes que verificam.',
        ],
      },
      {
        heading: 'Exemplos de conjecturas',
        paragraphs: [
          'Entre os exemplos citados estão códigos genéticos que talvez leiam oito ou 16 letras por vez, em vez de três; um gene pouco notado que está ativo no cérebro humano; editores de genes naturais que poderiam inspirar ferramentas médicas; um processo de splicing de RNA em células humanas que pode contribuir para algumas doenças autoimunes pós-virais; e uma nova família de receptores olfativos que pode explicar o olfato dos tubarões.',
        ],
      },
      {
        heading: 'Bolsas e ferramentas',
        paragraphs: [
          'O programa de bolsas soma até US$ 100 milhões. Cada projeto aceito recebe US$ 120 mil em dinheiro, incluindo até US$ 20 mil para custos indiretos, mais US$ 100 mil em créditos de Claude, com uma bolsa por conjectura. Podem se candidatar pesquisadores ligados a instituições acadêmicas ou sem fins lucrativos, com aprovação da instituição e acesso ao Claude pelo plano Enterprise ou Team. As inscrições estão abertas, sem prazo fixo, e a análise começa na primeira semana de janeiro. Os resultados, inclusive os negativos, devem ser publicados em até seis meses, e os laboratórios continuam donos do que descobrirem.',
          'A Anthropic também publicou um artigo técnico com testes preliminares de quatro conjecturas, o VIA-align, algoritmo open source de comparação de estruturas de proteínas, e um conector público do Claude para o mgdb, banco de dados de proteínas e DNA.',
        ],
      },
    ],
    source: {
      name: 'Anthropic',
      url: 'https://www.anthropic.com/conjectures',
    },
  },
  {
    id: 'redis-security-incident-december-2026',
    title: 'Redis relata incidente de segurança em sistemas de desenvolvimento e build',
    category: 'Dados & Infraestrutura',
    topics: ['Redis', 'CI/CD'],
    publishedAt: '2026-12-16',
    summary: [
      'Em 16 de dezembro de 2026 a Redis publicou um relato de um incidente de segurança iniciado em 13 de dezembro: um invasor obteve credenciais, usou tokens do GitHub para inserir workflows maliciosos em repositórios da empresa e executou código nos sistemas de build e teste.',
      'Até a publicação, a Redis não confirmou adulteração de pacotes nem de imagens de contêiner, mas a investigação continua e a chave de assinatura do repositório APT está sendo trocada.',
    ],
    highlights: [
      'O ataque começou por um serviço que guarda resultados de testes e seguiu com chaves e tokens do GitHub comprometidos.',
      'Workflows maliciosos apareceram em nove repositórios públicos, incluindo os de Redis Search, RedisJSON e Redis Time Series.',
      'GitHub Actions foi desligado em 208 repositórios e os tokens do GitHub foram revogados em 14 de dezembro.',
      'Nenhuma adulteração confirmada em pacotes, na distribuição do Redis Software ou nas imagens do Docker Hub analisadas.',
      'A chave de assinatura do repositório APT está sendo rotacionada: mantenha a verificação de assinatura ligada.',
    ],
    article: [
      {
        heading: 'Por que um ataque à cadeia de build importa',
        paragraphs: [
          'Quando alguém invade os sistemas que compilam e publicam um software, o risco não fica só dentro da empresa: um pacote ou uma imagem adulterada pode chegar a todos que instalam aquela versão. Por isso incidentes em pipelines de CI/CD, como o GitHub Actions, são tratados com cuidado, mesmo quando não há sinal de que algo publicado foi alterado.',
        ],
      },
      {
        heading: 'O que aconteceu',
        paragraphs: [
          'Segundo o relato oficial, em 13 de dezembro o invasor acessou um serviço que a Redis usa para guardar resultados de testes e, com uma chave de acesso comprometida, leu credenciais armazenadas. No dia 14, usou tokens do GitHub para adicionar workflows maliciosos em repositórios públicos e internos e executar código nos sistemas de build e teste. Esses workflows expuseram credenciais na saída dos jobs.',
          'O invasor também baixou 8,4 MB de backups de 26 bancos de entrada comprados por serviços de terceiros e guardados em armazenamento da Redis. A empresa diz que a exposição se limita a esse nível e que já contatou os donos desses bancos.',
        ],
      },
      {
        heading: 'O que foi verificado até agora',
        paragraphs: [
          'Nos repositórios públicos, nove tinham arquivos de workflow maliciosos, entre eles os projetos que fornecem Redis Search, RedisJSON e Redis Time Series no Redis 8 e no Redis Stack. O invasor leu arquivos da área de distribuição do Redis Software, mas os registros de auditoria analisados não mostram escrita nem exclusão. Nas organizações redis e redislabs do Docker Hub não houve atividade confirmada do invasor. A versão 2.21.0 do provider Terraform do Redis Cloud ainda passa por conferência contra o código-fonte.',
          'Como resposta, a Redis isolou os sistemas afetados, desligou o GitHub Actions em 208 repositórios, revogou os tokens, trocou três chaves de release de GitHub Apps e está rotacionando a chave que assina o repositório APT.',
        ],
      },
      {
        heading: 'O que fazer',
        paragraphs: [
          'Quem instala Redis por APT deve manter a verificação de assinatura ligada e acompanhar a atualização que a Redis prometeu publicar com instruções para a nova chave. Quem atualizou o Redis Software a partir de 14 de dezembro, usa versões fixas em Docker, Helm ou Terraform, ou tem dúvidas sobre backups no Redis Cloud, deve seguir a orientação do comunicado e falar com o suporte informando versões e pacotes usados. Para qualquer equipe, o caso é um bom lembrete de restringir o escopo de tokens do GitHub e de proteger os segredos usados nos pipelines.',
        ],
      },
    ],
    source: {
      name: 'Blog da Redis',
      url: 'https://redis.io/blog/security-incident-redis-development-systems-122026/',
    },
  },
  {
    id: 'patroni-5',
    title: 'Patroni 5.0: alta disponibilidade do PostgreSQL ciente de sites e com ajustes por papel',
    category: 'Dados & Infraestrutura',
    topics: ['PostgreSQL'],
    publishedAt: '2026-12-16',
    summary: [
      'O Patroni, ferramenta open source de alta disponibilidade para PostgreSQL, chegou à versão 5.0.0 em 16 de dezembro de 2026. A novidade principal é entender em qual site (datacenter ou zona) cada nó está, para preferir fontes de cópia e candidatos de failover locais.',
      'É uma versão major: o modo síncrono estrito mudou e a forma de configurar Citus também, então vale ler as notas de upgrade antes de atualizar.',
    ],
    highlights: [
      'Cada nó pode declarar um site; bootstrap, reinicialização e failover passam a preferir o site local.',
      'Nova opção synchronous_cross_site para escolher onde ficam as réplicas síncronas.',
      'Parâmetros, pg_hba e pg_ident podem ser diferentes para primário, réplica e standby leader.',
      'No modo síncrono estrito, só réplicas registradas pelo Patroni liberam commits síncronos.',
      'Durante a promoção, patronictl list mostra o papel "promoted" em vez de "leader".',
    ],
    article: [
      {
        heading: 'O que o Patroni faz',
        paragraphs: [
          'O PostgreSQL replica dados entre servidores, mas não decide sozinho quem vira primário quando o atual cai. O Patroni cuida disso: ele roda ao lado de cada instância, usa um armazenamento de consenso (como Etcd ou ZooKeeper) para saber quem é o líder e promove uma réplica quando o primário falha.',
        ],
      },
      {
        heading: 'Gerenciamento ciente de sites',
        paragraphs: [
          'Na versão 5.0, cada nó pode receber um valor de site. Com isso, ao criar ou recriar uma réplica, o Patroni prefere copiar dados de um nó do mesmo site, e no failover automático prefere candidatos do site do antigo líder quando estão igualmente atualizados. O comando patronictl switchover --site e a API REST aceitam uma preferência de site, que é uma preferência e não uma garantia de posicionamento.',
          'A nova opção synchronous_cross_site define onde ficam as réplicas síncronas, com valores como prefer_local, prefer_remote, local_only, remote_only e balanced; o padrão é any.',
        ],
      },
      {
        heading: 'Outras novidades',
        paragraphs: [
          'Agora é possível ter parameters, pg_hba, pg_ident e pg_hosts diferentes para primário, réplica e standby leader. Há gerenciamento dinâmico de synchronized_standby_slots no PostgreSQL 17 ou superior, opções configuráveis para o pg_rewind, novas métricas para Prometheus e a opção primary_race_backoff, que evita uma disputa de liderança quando o primário fica lento por um instante mas o WAL continua avançando. Para Citus, o Patroni passa a gerenciar vários bancos.',
        ],
      },
      {
        heading: 'Cuidados no upgrade',
        paragraphs: [
          'Atualize todos os membros para a 5.0.0 antes de usar site ou trocar citus.database por citus.databases; definir site exige reinício. No modo síncrono estrito, membros nosync, réplicas atrasadas e receptores externos como pg_receivewal --synchronous não liberam mais commits. No PostgreSQL 17 ou superior, uma réplica pode remover slots lógicos inativos marcados com failover=true e synced=false no primeiro ciclo após o upgrade. Scripts que leem o papel em patronictl list ou em /cluster devem considerar o novo estado "promoted". As notas completas estão no repositório do projeto.',
        ],
      },
    ],
    source: {
      name: 'PostgreSQL News',
      url: 'https://www.postgresql.org/about/news/patroni-500-released-3494/',
    },
  },
  {
    id: 'anthropic-model-hardware-standard-arm',
    title: 'Anthropic e Arm avançam o Model Hardware Standard para agentes operarem dispositivos físicos',
    category: 'Inteligência Artificial',
    topics: ['Agentes de IA', 'Integração com APIs e ferramentas'],
    publishedAt: '2026-12-16',
    summary: [
      'Em 16 de dezembro de 2026 a Anthropic anunciou avanços no Model Hardware Standard (MHS), uma especificação em research preview que permite a agentes de IA operar dispositivos físicos com segurança, por uma interface única e com limites definidos para cada aparelho.',
      'A Arm é a principal codesenvolvedora: ajudou a levar o padrão de um dispositivo para frotas inteiras e até para chips pequenos, como o de um sensor de temperatura.',
    ],
    highlights: [
      'O MHS dá aos agentes uma interface única para vários tipos de dispositivo, com limites de segurança por aparelho.',
      'A Arm construiu os recursos de rede: agentes autorizados podem descobrir e operar muitos dispositivos numa rede.',
      'O padrão roda até em chips com pouca memória e energia, sem um computador intermediário.',
      'Infineon, NXP, Universal Robots, AWS (Strands Agents) e Oracle estão adotando ou avaliando o MHS.',
      'Anthropic, Arm e HHMI Janelia preparam a abertura do código do padrão; ainda não foi publicado.',
    ],
    article: [
      {
        heading: 'O problema que o MHS resolve',
        paragraphs: [
          'Agentes de IA já usam ferramentas de software por padrões como o Model Context Protocol (MCP). Controlar equipamentos físicos, como braços robóticos, câmeras e sensores, é mais delicado: cada fabricante tem sua própria interface e um erro pode causar dano real. O Model Hardware Standard propõe uma interface comum para que agentes operem dispositivos diferentes, sempre dentro de limites de segurança configurados para cada aparelho.',
        ],
      },
      {
        heading: 'O papel da Arm',
        paragraphs: [
          'Segundo a Anthropic, a Arm ajudou a construir a parte de rede do padrão. Com isso, o MHS deixou de tratar um dispositivo por vez e passou a cobrir frotas: um agente autorizado consegue encontrar e operar vários aparelhos numa rede, como coordenar robôs e câmeras de fabricantes diferentes no chão de fábrica.',
          'O trabalho também alcança dispositivos com pouca memória e energia. O MHS pode rodar no próprio chip de um sensor de temperatura, e o agente lê o valor diretamente, sem um computador no meio para repassar os dados.',
        ],
      },
      {
        heading: 'Quem está adotando',
        paragraphs: [
          'A Infineon está tornando seus chips compatíveis com o MHS, e a NXP avalia incluir o padrão no software de IA que entrega a fabricantes. A Universal Robots já usou o MHS para que agentes programassem seus braços colaborativos respeitando os limites de cada robô. A AWS está adicionando suporte ao Strands Agents, seu kit open source para construir agentes, e a Oracle estuda usar o padrão para coordenar robôs em data centers e laboratórios automatizados. Empresas de ciências da vida, manufatura avançada, robótica e aeroespacial já usam o MHS.',
        ],
      },
      {
        heading: 'O que isso significa para quem desenvolve',
        paragraphs: [
          'O MHS ainda está em research preview e não é um padrão aberto finalizado: Anthropic, Arm e HHMI Janelia estão preparando a abertura do código, sem data anunciada. Para quem trabalha com integração de sistemas, a ideia é familiar: assim como o MCP padronizou o acesso de agentes a APIs e ferramentas, o MHS tenta padronizar o acesso a hardware, com segurança configurada por dispositivo. Os primeiros caminhos de integração devem aparecer em frameworks de agentes como o Strands Agents e nos fabricantes parceiros.',
        ],
      },
    ],
    source: {
      name: 'Anthropic News',
      url: 'https://www.anthropic.com/news/model-hardware-standard-arm',
    },
  },
  {
    id: 'keycloak-26-8-3-security-release',
    title: 'Keycloak 26.8.3 corrige mais de 20 falhas de segurança: atualização recomendada',
    category: 'Backend',
    topics: ['Keycloak', 'JWT'],
    publishedAt: '2026-12-15',
    summary: [
      'O Keycloak 26.8.3 saiu em 15 de dezembro de 2026 com uma lista longa de correções de segurança: são 23 CVEs do próprio Keycloak, entre elas falhas de tomada de conta, escalada de privilégio de administradores delegados e desvios de etapas obrigatórias do login.',
      'Por ser uma versão de correção da linha 26.8, a troca é direta, mas quem expõe o Keycloak na internet deve tratar a atualização como prioridade.',
    ],
    highlights: [
      '23 CVEs do Keycloak corrigidas, além de vulnerabilidades em dependências como Jackson, Vert.x e drivers JDBC.',
      'Há casos graves: tomada de conta via login passwordless com WebAuthn e um account takeover específico do 26.8.2.',
      'Administradores delegados podiam virar realm-admin movendo grupos, e o papel "impersonation" alcançava admins de outros realms.',
      'A asserção SAML com OneTimeUse passa a ser recusada se reutilizada, com idade máxima configurável (padrão de 1 hora).',
      'Se o recurso PAR estiver desligado, o discovery do OpenID Connect deixa de anunciar o endpoint de PAR.',
    ],
    article: [
      {
        heading: 'O que é uma versão de correção do Keycloak',
        paragraphs: [
          'O Keycloak numera suas versões como major.minor.patch. Uma versão como a 26.8.3 não traz recursos novos grandes: ela corrige bugs e falhas de segurança da linha 26.8, que é a mesma que o time mantém com suporte até setembro de 2027. Por isso a atualização costuma ser simples, mas ainda vale ler o guia de upgrade antes de aplicar em produção.',
        ],
      },
      {
        heading: 'As falhas mais sérias',
        paragraphs: [
          'A lista de segurança é extensa. Entre os pontos mais graves estão uma tomada de conta sem clique por meio do login passwordless com WebAuthn, um account takeover que afetava o 26.8.2 porque uma marcação do fluxo de login pós-broker não ficava presa ao usuário certo, e um esgotamento de memória sem autenticação por meio de pushed authorization requests (PAR).',
          'Também foram corrigidos problemas de permissão administrativa: um administrador delegado conseguia se tornar realm-admin movendo grupos, o papel "impersonation" permitia se passar por administradores de outros realms e o papel view-clients ainda permitia ler o segredo de um client, porque a correção anterior desse problema estava incompleta.',
          'Outro grupo de falhas permitia pular etapas obrigatórias do login, como o cadastro de OTP, a verificação de perfil e o aceite de termos, ou contornar o nível de autenticação exigido (ACR). Há ainda casos em que um código HOTP podia ser reaproveitado em logins simultâneos e em que o mapper de notas de sessão expunha tokens de acesso de outro provedor.',
        ],
      },
      {
        heading: 'Mudanças de comportamento',
        paragraphs: [
          'Duas mudanças aparecem como destaque. No brokering com SAML, uma asserção marcada com a condição OneTimeUse agora é recusada se chegar de novo, o que impede ataques de repetição no fluxo iniciado pelo provedor de identidade; o provedor SAML ganhou a opção "OneTimeUse maximum age", com padrão de 1 hora.',
          'No OpenID Connect, quando o recurso PAR está desligado, o documento de discovery deixa de anunciar o endpoint de PAR e o parâmetro require_pushed_authorization_requests. Com o PAR ligado, nada muda.',
        ],
      },
      {
        heading: 'O que fazer',
        paragraphs: [
          'Quem usa o Keycloak como servidor de identidade de APIs ASP.NET Core ou de aplicações front-end deve atualizar para a 26.8.3, revisando antes o guia de upgrade oficial. Vale também conferir quem tem papéis administrativos delegados e de impersonation, já que várias falhas dependiam desses papéis. Para quem já planeja o Keycloak 27, manter a linha 26.8 em dia é o primeiro passo.',
        ],
      },
    ],
    source: {
      name: 'Blog do Keycloak',
      url: 'https://www.keycloak.org/2026/12/keycloak-2683-released',
    },
  },
  {
    id: 'pgbouncer-1-26-2-security-release',
    title: 'PgBouncer 1.26.2 corrige dez falhas de segurança, incluindo login com senha errada',
    category: 'Dados & Infraestrutura',
    topics: ['PostgreSQL'],
    publishedAt: '2026-12-15',
    summary: [
      'O PgBouncer, o pool de conexões mais usado na frente do PostgreSQL, lançou a versão 1.26.2 em 15 de dezembro de 2026 só com correções: dez CVEs, várias ligadas à autenticação. O projeto recomenda que todos os usuários atualizem.',
      'Há falhas que permitiam entrar sem a senha certa em configurações com auth_query ou LDAP, e uma que podia mandar parte de um pacote para a conexão de outro usuário no pooling por transação.',
    ],
    highlights: [
      'Dez CVEs corrigidas numa única versão, apelidada de "Ten for the price of one".',
      'Com auth_query retornando senha NULL, o PgBouncer aceitava a palavra "md5" como senha (afeta da 1.6.0 à 1.26.1).',
      'Com auth_type = hba e regras LDAP, conexões de replicação podiam entrar sem autenticação (1.25.0 a 1.26.1).',
      'No pooling por transação ou por statement, parte de um pacote podia ir para outra conexão; o modo session não é afetado.',
      'Também corrige travamentos e use-after-free; recomendação oficial: todos devem atualizar.',
    ],
    article: [
      {
        heading: 'O que é o PgBouncer',
        paragraphs: [
          'O PostgreSQL cria um processo para cada conexão, o que fica caro quando muitas aplicações abrem e fecham conexões o tempo todo. O PgBouncer fica entre a aplicação e o banco e reaproveita um número pequeno de conexões reais. Ele tem três modos: session (a conexão fica com o cliente até ele sair), transaction (a conexão volta ao pool no fim de cada transação) e statement (volta a cada comando). Como ele também autentica os clientes, uma falha nele pode abrir a porta do banco.',
        ],
      },
      {
        heading: 'As falhas de autenticação',
        paragraphs: [
          'Várias das dez CVEs atingem o login. Quando a consulta auth_query devolvia uma senha NULL, o PgBouncer guardava o texto "md5" como senha e aceitava esse valor no login. Com auth_type = hba e regras LDAP, a regra errada era verificada para conexões de replicação, o que deixava clientes sem autenticação entrarem como usuários sem entrada no auth_file.',
          'Outras correções: o scram-sha-256 aceitava senha vazia quando a senha guardada também era vazia; com auth_query, um cliente podia terminar o login ainda segurando a conexão do auth_user e rodar consultas com os privilégios dele; e uma senha em texto claro longa demais podia travar o processo quando max_packet_size era aumentado além do padrão.',
        ],
      },
      {
        heading: 'Falhas no pool e na memória',
        paragraphs: [
          'Nos modos transaction e statement, uma conexão com o servidor podia ser devolvida ao pool no meio de um pacote, e o restante podia seguir para outra conexão, possivelmente de outro pool e de outro usuário. O modo session não é afetado. As demais correções tratam de memória liberada duas vezes ou lida depois de liberada, com risco de queda, e completam uma correção antiga de estouro de pilha com nonces SCRAM longos vindos de um backend malicioso.',
        ],
      },
      {
        heading: 'O que fazer',
        paragraphs: [
          'A orientação oficial é que todos os usuários atualizem para a 1.26.2. Em especial, quem usa auth_query, LDAP via HBA ou pooling por transação, o modo mais comum em APIs com muitas conexões curtas, deve tratar a troca como urgente. Em Kubernetes, isso normalmente significa atualizar a imagem do PgBouncer usada pelo seu operador ou chart. O changelog oficial do PgBouncer lista cada CVE com as versões afetadas.',
        ],
      },
    ],
    source: {
      name: 'Changelog do PgBouncer',
      url: 'https://www.pgbouncer.org/changelog.html#pgbouncer-126x',
    },
  },
  {
    id: 'opentelemetry-transform-processor-v1',
    title: 'Transform processor do OpenTelemetry Collector chega à v1 e vira estável',
    category: 'Dados & Infraestrutura',
    topics: ['OpenTelemetry'],
    publishedAt: '2026-12-15',
    summary: [
      'O transform processor, o componente do OpenTelemetry Collector que altera traces, métricas e logs com a linguagem OTTL, foi declarado estável a partir do opentelemetry-collector-contrib v1.6.0, anunciado em 15 de dezembro de 2026.',
      'Na prática, a configuração e o comportamento passam a ter garantia de compatibilidade em toda a linha 1.x, mas antes de atualizar é preciso conferir algumas mudanças, como o novo padrão de error_mode.',
    ],
    highlights: [
      'Estável para traces, métricas e logs a partir do collector-contrib v1.6.0.',
      'Configuração e funções do processor congeladas: nada é removido ou renomeado na linha 1.x.',
      'O error_mode padrão mudou de propagate para ignore: uma instrução com erro não derruba mais o lote inteiro.',
      'flatten_data foi substituído por flatten.log, e dois feature gates antigos foram removidos.',
      'O próximo componente a mirar a estabilidade é o filter processor.',
    ],
    article: [
      {
        heading: 'O que faz o transform processor',
        paragraphs: [
          'O OpenTelemetry Collector recebe telemetria das aplicações, processa e envia para ferramentas como Seq, Grafana ou um serviço de nuvem. O transform processor é a etapa em que você reescreve esses dados com instruções em OTTL, a linguagem de transformação do OpenTelemetry: renomear atributos, mascarar dados sensíveis, converter tipos de métrica ou extrair campos de um log, por exemplo. Ele nasceu em 2022, chegou a beta na versão 0.126.0 e vem nas distribuições otelcol, otelcol-contrib e otelcol-k8s.',
        ],
      },
      {
        heading: 'O que significa ser v1',
        paragraphs: [
          'O componente cumpriu os critérios de estabilidade do Collector em testes, benchmarks, documentação e telemetria. A partir daí, toda a linha 1.x promete compatibilidade de configuração e de comportamento: opções novas podem surgir em versões minor, mas as existentes não serão removidas nem renomeadas. As funções próprias do processor, como convert_sum_to_gauge e os parsers de logs nos formatos CEF, CLF, ELF e LEEF, também ficam congeladas. Funções novas entram como experimentais atrás de um feature gate e só são promovidas depois de pelo menos duas versões minor.',
          'Ficam fora da garantia o sinal de profiles, as funções experimentais da própria OTTL e algumas APIs Go experimentais, que passaram para um módulo separado ainda na versão 0.x.',
        ],
      },
      {
        heading: 'O que muda para quem atualiza',
        paragraphs: [
          'A mudança mais importante é o error_mode: o padrão passou de propagate para ignore. Antes, uma única instrução com erro descartava o lote de dados inteiro; agora o erro é registrado em log no nível warn e o processamento segue. Quem depende do comportamento antigo precisa definir error_mode: propagate de forma explícita.',
          'Além disso, flatten_data foi substituído por flatten.log, e os feature gates processor.transform.defaultErrorModeIgnore e processor.transform.ConvertBetweenSumAndGaugeMetricContext foram removidos, então precisam sair das flags do Collector antes da atualização. As duas sintaxes de instruções, a lista simples e a agrupada por contexto, continuam valendo; o time recomenda o estilo com contexto no caminho, que deve permanecer numa futura v2.',
        ],
      },
      {
        heading: 'Monitoramento e próximos passos',
        paragraphs: [
          'O processor não emite métricas próprias; para acompanhar o que entra e sai, use as métricas gerais de processor do Collector, como otelcol_processor_incoming_items e otelcol_processor_outgoing_items. Nos próximos passos estão o filter processor como próximo componente estável, suporte a profiles e a função flatten também para traces e métricas.',
        ],
      },
    ],
    source: {
      name: 'Blog do OpenTelemetry',
      url: 'https://opentelemetry.io/blog/2026/transform-processor-v1/',
    },
  },
  {
    id: 'kubernetes-sorona-vulnerability-disclosure-statement',
    title: 'Kubernetes e etcd alertam: vulnerabilidades só devem ser reportadas pelos canais oficiais',
    category: 'Dados & Infraestrutura',
    topics: ['Kubernetes'],
    publishedAt: '2026-12-15',
    summary: [
      'Em 15 de dezembro de 2026, o Steering Committee e o Security Response Committee do Kubernetes, junto com o SIG Security e o comitê de segurança do etcd, publicaram uma declaração conjunta sobre o site sorona.xyz, que oferecia recompensas por falhas nos dois projetos sem autorização deles.',
      'O recado é direto: os termos desse site permitem revender os relatos a terceiros, e os únicos canais válidos são os oficiais de cada projeto.',
    ],
    highlights: [
      'O sorona.xyz se apresentava como canal de divulgação e bug bounty para Kubernetes e etcd sem o consentimento dos mantenedores.',
      'Pelos termos do site, um relato podia ser vendido a terceiros, inclusive "parceiros de inteligência".',
      'Kubernetes: reporte só pelo e-mail do Security Response Committee ou pelo HackerOne.',
      'etcd: reporte só pelo formulário de Security Vulnerability Reporting no GitHub.',
      'O Security Response Committee é a única autoridade que emite CVEs para os dois projetos.',
    ],
    article: [
      {
        heading: 'O que é divulgação coordenada',
        paragraphs: [
          'Quando alguém encontra uma falha de segurança num projeto open source, o caminho responsável é avisar os mantenedores em sigilo, dar tempo para a correção e só depois tornar o problema público, já com um CVE e uma versão corrigida. Esse acordo protege quem usa o software, porque a falha não fica circulando antes de existir um remédio.',
        ],
      },
      {
        heading: 'O que aconteceu',
        paragraphs: [
          'Em 10 de dezembro, os mantenedores souberam que o site sorona.xyz se apresentava como canal para divulgar vulnerabilidades do Kubernetes e do etcd e pagava recompensas por elas. Os projetos não tinham sido consultados antes de entrar na lista. Eles pediram a retirada dos dois programas, e, segundo a declaração, o site parece ter pausado o programa por tempo indefinido. Muitos outros projetos também foram listados e publicaram declarações parecidas.',
        ],
      },
      {
        heading: 'Por que isso é um problema',
        paragraphs: [
          'O ponto central é a falta de consentimento. Além disso, os termos do site dão a ele uma licença perpétua e irrevogável para usar, divulgar e vender os relatos e seus derivados, inclusive para clientes e parceiros de inteligência. Na prática, uma falha relatada ali poderia chegar a pessoas mal-intencionadas e nunca ao projeto, ficando explorável sem correção. Quem relata também perde o controle sobre o uso do próprio relato.',
        ],
      },
      {
        heading: 'Os canais oficiais',
        paragraphs: [
          'Para o Kubernetes, vulnerabilidades devem ser reportadas apenas pelo e-mail do Security Response Committee ou pelo programa no HackerOne. Para o etcd, apenas pelo formulário de Security Vulnerability Reporting do repositório no GitHub. O Security Response Committee é o único emissor de CVEs para os dois projetos. Para quem opera clusters, a lição é acompanhar alertas de segurança só por essas fontes oficiais.',
        ],
      },
    ],
    source: {
      name: 'Blog do Kubernetes',
      url: 'https://kubernetes.io/blog/2026/12/15/sorona-statement/',
    },
  },
  {
    id: 'dotnet-idecisionclient-experimental',
    title: 'IDecisionClient: .NET ganha uma API experimental para pedir decisões a modelos de IA',
    category: 'Inteligência Artificial',
    topics: ['.NET', 'C#', 'LLMs'],
    publishedAt: '2026-12-15',
    summary: [
      'O time do .NET apresentou em 15 de dezembro de 2026 o IDecisionClient, uma abstração experimental do Microsoft.Extensions.AI 11.1.0 para modelos de decisão: em vez de gerar texto, o modelo escolhe entre opções que você define e devolve a probabilidade de cada uma.',
      'Com essas probabilidades, a aplicação decide quando agir sozinha e quando encaminhar o caso para uma pessoa, por exemplo na triagem de chamados de suporte.',
    ],
    highlights: [
      'Faz parte do Microsoft.Extensions.AI 11.1.0, no mesmo padrão de IChatClient e IEmbeddingGenerator.',
      'Três tipos de pergunta: binária (sim ou não), escolha entre opções e nota numa escala.',
      'API tipada: mapeia as respostas direto para um record em C#.',
      'Funciona com o protocolo de decisões da OpenAI no Azure e com modelos abertos locais via Ollama.',
      'Ainda é experimental: a forma da API deve mudar, e as probabilidades não são calibradas.',
    ],
    article: [
      {
        heading: 'O que é um modelo de decisão',
        paragraphs: [
          'Um modelo de linguagem comum responde com texto livre, o que é ótimo para conversar mas difícil de usar como regra de negócio. Um modelo de decisão recebe uma pergunta fechada e uma lista de opções, e responde com a probabilidade de cada opção. Isso permite regras claras: se a chance de um chamado ser sobre reembolso passar de um limite, ele segue automático; abaixo disso, vai para um atendente.',
        ],
      },
      {
        heading: 'Como a API funciona',
        paragraphs: [
          'O IDecisionClient segue o mesmo padrão de outras abstrações do Microsoft.Extensions.AI. O método principal é o GetDecisionAsync, e as perguntas podem ser binárias, de escolha entre opções ou de nota numa escala ordenada, que também devolve uma nota esperada. Na versão tipada, você descreve a decisão com DecisionDefinition<T> e recebe um record em C# já preenchido; na versão sem tipos, monta as perguntas uma a uma e lê as respostas.',
          'A entrada pode ser qualquer objeto .NET, que é serializado em JSON, e também imagens. A definição pode virar uma ferramenta para um modelo de chat com AsAIFunction, e o cliente se registra na injeção de dependência com AddDecisionClient.',
        ],
      },
      {
        heading: 'Provedores e exemplos',
        paragraphs: [
          'O post mostra o uso com o protocolo de decisões da OpenAI, servido pela OpenAI e pelo Azure OpenAI no Microsoft Foundry, e com o protocolo System One, usado por modelos no Foundry e por modelos abertos rodando localmente com llama.cpp ou Ollama. Também é possível implementar o próprio IDecisionClient. Entre os exemplos estão a classificação de chamados de suporte, o roteamento entre um modelo de chat mais caro e um mais barato e o uso de um modelo de decisão como avaliador de respostas.',
        ],
      },
      {
        heading: 'Limitações atuais',
        paragraphs: [
          'Por ser experimental, a API ainda pode mudar com o feedback da comunidade. Ainda não há integração com OpenTelemetry nem cache distribuído para decisões, e as probabilidades não são calibradas, então os limites devem ser definidos com dados reais da sua aplicação. Os exemplos exigem o SDK do .NET 11 e estão num repositório de amostras citado no post.',
        ],
      },
    ],
    source: {
      name: 'Blog do .NET',
      url: 'https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/',
    },
  },
  {
    id: 'keycloak-27-breaking-changes',
    title: 'Keycloak 27 chega em março de 2027 com remoções importantes: hora de planejar a migração',
    category: 'Backend',
    topics: ['Keycloak', 'JWT'],
    publishedAt: '2026-12-14',
    summary: [
      'O time do Keycloak publicou em 14 de dezembro de 2026 a lista de mudanças incompatíveis do Keycloak 27, a primeira versão major em vários anos, prevista para março de 2027. Recursos que estavam depreciados há tempos vão sair de vez, como o Token Exchange V1, as permissões administrativas V1 e o flag --optimized.',
      'A recomendação oficial é limpar o que já aparece como depreciado ainda no Keycloak 26.8, que tem suporte até 30 de setembro de 2027.',
    ],
    highlights: [
      'Previsto para março de 2027; o 26.8 continua suportado até 30/09/2027, com seis meses de sobreposição.',
      'Saem Fine-Grained Admin Permissions V1 e Token Exchange V1, inclusive a impersonation do V1, que não tem substituto direto.',
      'Telas de login, conta e admin migram para PatternFly 6: temas customizados vão quebrar.',
      'O switch "Full scope allowed" deixa de existir, e cada client precisa mapear seus escopos de role.',
      'O servidor passa a exigir Java 21 e as bibliotecas cliente Java 11; a base vai para Quarkus 4.',
      'Somem o multi-site v1, o recurso clusterless e o armazenamento de falhas de login em memória.',
    ],
    article: [
      {
        heading: 'Por que uma versão major agora',
        paragraphs: [
          'O Keycloak, servidor de identidade open source que faz login único (SSO) com OpenID Connect, OAuth 2.0 e SAML, passou vários anos lançando versões 26.x. O Keycloak 27, previsto para março de 2027, é a hora de pagar a dívida técnica: tudo o que foi marcado como depreciado ao longo desse tempo será removido. O anúncio saiu com antecedência justamente para dar tempo de quem usa esses recursos se preparar.',
        ],
      },
      {
        heading: 'Autorização e troca de tokens',
        paragraphs: [
          'A primeira versão das permissões administrativas finas (Fine-Grained Admin Permissions V1), que nasceu como preview em 2017 e nunca teve suporte completo, sai do produto; a V2 é suportada desde maio de 2025. O Token Exchange V1 também é removido. Para trocas entre clients do próprio Keycloak, o caminho é o Standard Token Exchange; para trocas entre domínios diferentes, o JWT Authorization Grant (RFC 7523) junto com o rascunho de identity chaining.',
          'A função de impersonation do V1, em que um serviço obtém um token em nome de outro usuário, não ganha substituto direto. O time sugere CIBA com consentimento do usuário final ou um serviço de tokens próprio, e diz que um serviço de impersonation pode vir no futuro.',
        ],
      },
      {
        heading: 'OIDC, brokering e telas',
        paragraphs: [
          'Do lado do OpenID Connect e OAuth 2.0 saem extensões próprias do Keycloak, como endpoints de logout e de registro customizados e respostas em JWT no endpoint de introspecção. O registro dinâmico de clients passa a aceitar só os metadados do padrão. Um ponto que pede auditoria: o switch "Full scope allowed" desaparece, então todo client terá de declarar explicitamente quais roles entram no token.',
          'No brokering de identidade, os provedores Twitter e Instagram são removidos e o Identity Brokering V2 vira a única forma de obter tokens externos de contas vinculadas. As telas de login, de conta e de administração passam do PatternFly 5 para o 6 e deixam o React 18, o que quebra temas customizados.',
        ],
      },
      {
        heading: 'Servidor, alta disponibilidade e extensões',
        paragraphs: [
          'O comando start perde o flag --optimized, o arquivo persistence.xml deixa de ser lido (unidades de persistência próprias passam a ser configuradas por propriedades) e a base vai para o Quarkus 4, com Jackson 3, Hibernate ORM 8 e Vert.x 5. O servidor exige OpenJDK 21 ou superior, e as bibliotecas cliente, OpenJDK 11 ou superior.',
          'Em alta disponibilidade, o Multi-Cluster v1 (multi-site), o recurso experimental clusterless e as falhas de login guardadas em memória saem; o modelo suportado é o Multi-Cluster v2 (stateless), e as falhas de login vão para o banco por padrão. A opção Unmanaged Attributes também acaba: atributos do usuário precisam estar definidos no user profile do realm. Extensões próprias devem esperar pequenas quebras, porque várias classes e métodos depreciados das APIs públicas e das SPIs serão removidos.',
        ],
      },
      {
        heading: 'O que fazer desde já',
        paragraphs: [
          'Quase tudo o que será removido já aparece como depreciado no Keycloak 26.8. O plano sugerido pelo time é: atualizar para o 26.8 e eliminar ali os recursos e campos depreciados, testar os temas com PatternFly 6, revisar os clients que dependem do "Full scope allowed", mapear o uso de Token Exchange V1 e impersonation, migrar para o Multi-Cluster v2 se houver vários data centers, subir o Java e revisar extensões que usam APIs antigas ou bibliotecas do Quarkus diretamente. As builds nightly e os guias de migração devem ser acompanhados conforme forem publicados.',
        ],
      },
    ],
    source: {
      name: 'Blog do Keycloak',
      url: 'https://www.keycloak.org/2026/12/keycloak-27-breaking-changes',
    },
  },
  {
    id: 'postgresql-bimonthly-minor-releases',
    title: 'PostgreSQL passa a lançar versões de correção a cada dois meses a partir de fevereiro de 2027',
    category: 'Dados & Infraestrutura',
    topics: ['PostgreSQL'],
    publishedAt: '2026-12-11',
    summary: [
      'O PostgreSQL Global Development Group anunciou em 11 de dezembro de 2026 que as minor releases, as versões que trazem só correções de bugs e de segurança, passam a sair a cada dois meses a partir de fevereiro de 2027, sempre na segunda quinta-feira dos meses pares.',
      'O motivo é entregar correções mais rápido: nos últimos seis meses o projeto corrigiu mais vulnerabilidades de segurança do que nos dez anos anteriores.',
    ],
    highlights: [
      'Nova regra: segunda quinta-feira de fevereiro, abril, junho, agosto, outubro e dezembro.',
      'Datas de 2027: 11/02, 08/04, 10/06, 12/08, 14/10 e 09/12.',
      'Minor releases trazem apenas correções de bugs e de segurança, sem mudar o formato dos dados.',
      'Motivo: aumento grande de relatos; em seis meses foram corrigidas mais vulnerabilidades do que nos dez anos anteriores.',
      'Times que operam PostgreSQL devem planejar janelas de atualização com o dobro da frequência.',
    ],
    article: [
      {
        heading: 'O que é uma minor release',
        paragraphs: [
          'No PostgreSQL, a versão major (como a 18 ou a 19) traz recursos novos e sai uma vez por ano. As minor releases, como 19.1 e 19.2, trazem só correções de bugs e de falhas de segurança e são aplicadas sem dump e restore: basta trocar os binários e reiniciar o servidor. O projeto sempre recomendou rodar a minor release mais recente da sua versão major.',
        ],
      },
      {
        heading: 'O novo calendário',
        paragraphs: [
          'Em 11 de dezembro de 2026, o PostgreSQL Global Development Group anunciou que, a partir de fevereiro de 2027, as minor releases saem na segunda quinta-feira de cada mês par. Em 2027 as datas serão 11 de fevereiro, 8 de abril, 10 de junho, 12 de agosto, 14 de outubro e 9 de dezembro.',
        ],
      },
      {
        heading: 'Por que mudou',
        paragraphs: [
          'Assim como outros projetos open source, o PostgreSQL recebeu um volume muito maior de relatos de problemas. Segundo o anúncio, nos últimos seis meses o projeto corrigiu mais vulnerabilidades de segurança do que nos dez anos anteriores somados. Com lançamentos mais frequentes, diminui o tempo entre a correção ser feita e ela chegar a quem usa o banco.',
        ],
      },
      {
        heading: 'O impacto para quem opera',
        paragraphs: [
          'Para times de infraestrutura, a mudança significa reservar janelas de manutenção com mais frequência ou automatizar a troca de versão. Em Kubernetes, operadores como o CloudNativePG já fazem isso com rolling update; em serviços gerenciados de nuvem, vale conferir como o provedor acompanha o novo ritmo. Os detalhes ficam na política de versionamento e no calendário oficial do projeto.',
        ],
      },
    ],
    source: {
      name: 'Notícias do PostgreSQL',
      url: 'https://www.postgresql.org/about/news/changes-to-the-postgresql-minor-release-schedule-3482/',
    },
  },
  {
    id: 'cloudnativepg-1-31',
    title: 'CloudNativePG 1.31: failover mais seguro, logs via OpenTelemetry e suporte ao PostgreSQL 19',
    category: 'Dados & Infraestrutura',
    topics: ['PostgreSQL', 'Kubernetes', 'OpenTelemetry'],
    publishedAt: '2026-12-10',
    summary: [
      'O CloudNativePG, operador que roda PostgreSQL dentro do Kubernetes, lançou em 10 de dezembro de 2026 a versão 1.31.0 junto com a correção 1.30.3. A nova versão deixa failover e switchover mais seguros, exporta logs por OpenTelemetry e passa a usar o PostgreSQL 19 como padrão em clusters novos.',
      'As duas versões corrigem uma falha de segurança em que a importação de um banco podia gravar no log os hashes de senha dos usuários de origem.',
    ],
    highlights: [
      'Failover e switchover esperam o novo primário ter todos os dados, e réplicas que divergiram ficam fora das eleições e dos serviços de leitura.',
      'Logs do operador, das instâncias e do PgBouncer podem sair por OTLP (gRPC ou HTTP).',
      'Bancos e usuários declarativos ganham senhas geradas e rotacionadas e permissões por banco e por schema.',
      'Redimensionamento de CPU e memória sem recriar o pod (Kubernetes 1.33 ou superior).',
      'Correção de segurança GHSA-725c-v6f3-3fwv: hashes de senha apareciam no log da importação monolítica.',
      'O upgrade faz um rolling update de todos os clusters, e o suporte nativo ao Barman Cloud sai na 1.32.',
    ],
    article: [
      {
        heading: 'O que é o CloudNativePG',
        paragraphs: [
          'O CloudNativePG é um operador de Kubernetes: você descreve o cluster PostgreSQL que quer num arquivo YAML (quantas instâncias, backup, réplicas síncronas) e o operador cria e mantém tudo, inclusive promovendo uma réplica quando o primário cai. Em 10 de dezembro de 2026 saíram a versão 1.31.0, com novidades, e a 1.30.3, só com correções.',
        ],
      },
      {
        heading: 'Failover e switchover mais seguros',
        paragraphs: [
          'A 1.31 aproveita o lease do primário criado na 1.30, uma espécie de "contrato" que diz quem é o primário e por quanto tempo. Agora as réplicas começam a contar esse tempo assim que o failover começa, e um primário isolado da rede se desliga sozinho quando o prazo vence, o que evita ter dois primários aceitando escrita ao mesmo tempo.',
          'Na troca planejada (switchover), o operador espera o novo primário ter recebido tudo o que o antigo já tinha publicado. Réplicas que divergiram do primário saem dos serviços de leitura, das eleições e do quórum de failover, e isso aparece no status do cluster, num evento ReplicaDiverged e numa métrica própria. O failover em si nunca fica travado por causa disso.',
        ],
      },
      {
        heading: 'Observabilidade, segurança e recursos',
        paragraphs: [
          'Os logs do operador, das instâncias e do PgBouncer podem ser enviados por OTLP para qualquer coletor OpenTelemetry, configurados pelas variáveis OTEL_* e, se quiser, por cluster. Para quem gerencia usuários e bancos de forma declarativa, o recurso DatabaseRole passa a gerar e rotacionar senhas, guardadas em Secrets do Kubernetes, e o recurso Database ganha permissões como CONNECT, CREATE e TEMPORARY, inclusive por schema.',
          'Com resourcesUpdateStrategy: inPlace, mudar CPU ou memória das instâncias não recria mais o pod, desde que o cluster rode Kubernetes 1.33 ou superior; o padrão continua sendo recriar. A replicação síncrona pode escolher réplicas em outra zona de disponibilidade que não a do primário. Clusters novos sem imagem definida usam o PostgreSQL 19, e os existentes não mudam.',
        ],
      },
      {
        heading: 'A correção de segurança',
        paragraphs: [
          'O aviso GHSA-725c-v6f3-3fwv trata da importação monolítica de um banco (bootstrap.initdb.import do tipo monolith) com uma lista de roles: o processo gravava no log os verificadores de senha (SCRAM-SHA-256 ou md5) dos usuários do banco de origem. Isso foi corrigido nas duas versões. Se você fez esse tipo de importação e guardou os logs, a orientação é trocar as senhas desses usuários, na origem e no destino, e apagar os logs.',
        ],
      },
      {
        heading: 'Antes de atualizar',
        paragraphs: [
          'Atualizar o operador dispara um rolling update, uma única vez, em todos os clusters. Há mudanças de comportamento: CONNECT deixa de ser público nos bancos criados pelo operador, o token da service account não é mais montado nos pods, backups por snapshot de volume não incluem mais o volume de WAL (a restauração depende de um arquivo de WAL funcionando) e clusters novos usam certificados ECDSA P-384.',
          'Duas despedidas estão marcadas: as configurações antigas de réplica síncrona (minSyncReplicas e maxSyncReplicas) saem na 1.33, e o suporte nativo ao Barman Cloud sai na 1.32, então é preciso migrar para o plugin do Barman Cloud antes disso. A 1.30 tem suporte até 10 de março de 2027 e a 1.31 até cerca de junho de 2027.',
        ],
      },
    ],
    source: {
      name: 'Notícias do PostgreSQL',
      url: 'https://www.postgresql.org/about/news/cloudnativepg-1310-and-1303-released-3480/',
    },
  },
  {
    id: 'mysql-heatwave-multi-source-replication',
    title: 'MySQL HeatWave na OCI passa a receber replicação de várias origens ao mesmo tempo',
    category: 'Dados & Infraestrutura',
    topics: ['MySQL'],
    publishedAt: '2026-12-09',
    summary: [
      'A Oracle anunciou em 9 de dezembro de 2026 a replicação de entrada com várias origens no MySQL HeatWave da OCI. Um mesmo banco de destino agora pode receber alterações de vários servidores MySQL ao mesmo tempo, cada um pelo seu próprio canal.',
      'Antes só existia um canal de entrada, e juntar dados de vários bancos exigia trocar o canal, criar outro destino ou montar uma camada intermediária.',
    ],
    highlights: [
      'Até 18 canais de entrada por banco de destino, cada um apontando para uma origem diferente.',
      'Cada canal tem conexão, posição de replicação, filtros, estado e métricas próprios.',
      'Se um canal falha, ele é corrigido e retomado sem afetar os outros.',
      'O MySQL não resolve conflitos entre origens: cada origem deve cuidar de um conjunto de dados diferente.',
      'Casos de uso: consolidar bancos, juntar shards e centralizar relatórios e análises.',
    ],
    article: [
      {
        heading: 'O que mudou',
        paragraphs: [
          'Replicação de entrada (inbound) é quando um banco MySQL HeatWave na OCI recebe, de forma contínua, as alterações feitas em outro servidor MySQL. Até agora o destino aceitava apenas uma origem. Com a novidade, anunciada em 9 de dezembro de 2026 no blog oficial do MySQL, um único destino pode ter vários canais, um para cada origem.',
          'O exemplo do anúncio usa três bancos operacionais (pedidos, clientes e estoque) alimentando um único banco de análise, cada um pelo seu canal.',
        ],
      },
      {
        heading: 'Como funciona',
        paragraphs: [
          'Cada canal é independente: tem nome único, conexão com a sua origem, posição de replicação, filtros, estado e métricas próprios, e é criado, acompanhado e gerenciado separadamente pelo console ou pela API. O atraso e as falhas aparecem por canal, e a tabela performance_schema.replication_connection_status mostra o estado e o último erro de cada um.',
          'Os recursos que já existiam continuam valendo em cada canal: posicionamento automático por GTID ou por arquivo e posição do binlog, modos de SSL, filtros, atraso proposital de replicação e tratamento de tabelas sem chave primária.',
        ],
      },
      {
        heading: 'Cuidados',
        paragraphs: [
          'O ponto mais importante: a replicação do MySQL não detecta nem resolve conflitos entre origens. Se dois servidores alteram a mesma linha, o resultado é imprevisível, então cada origem deve ser dona de um conjunto de dados diferente, ou a aplicação precisa tratar os conflitos. Os filtros escolhem o que cada canal replica, mas não resolvem conflitos.',
          'Cada canal guarda transações em relay logs, então mais canais usam mais armazenamento. Operações no banco de destino, como reinício, upgrade, mudança de alta disponibilidade ou switchover, podem pausar todos os canais por um tempo, e podem demorar mais quando há muitos canais. O limite é de 18 canais por destino.',
        ],
      },
      {
        heading: 'Para que serve',
        paragraphs: [
          'É útil para consolidar dados de vários servidores MySQL num só lugar, juntar shards de uma aplicação, centralizar relatórios e análises do HeatWave a partir de várias bases operacionais e montar um destino comum para relatórios ou para a etapa de preparação de uma migração.',
        ],
      },
    ],
    source: {
      name: 'Blog do MySQL (Oracle)',
      url: 'https://blogs.oracle.com/mysql/announcing-multi-source-inbound-replication-in-mysql-heatwave-on-oci',
    },
  },
  {
    id: 'anthropic-risk-report-update-december-2026',
    title: 'Anthropic atualiza avaliação de riscos e adia o pré-treino do próximo modelo de fronteira',
    category: 'Inteligência Artificial',
    topics: ['LLMs'],
    publishedAt: '2026-12-10',
    summary: [
      'Em 10 de dezembro de 2026 a Anthropic atualizou duas avaliações do Relatório de Riscos de agosto: o risco catastrófico por desalinhamento passou a ser classificado como baixo, e o risco ligado à automação da pesquisa em IA passou de baixo para incerto.',
      'Como medida, a empresa adiou para janeiro o pré-treino do seu próximo modelo de fronteira, enquanto avança o trabalho de segurança e alinhamento.',
    ],
    highlights: [
      'Desalinhamento: classificação "baixo", por causa de um modelo bem mais capaz, e não por algum incidente observado.',
      'Automação da pesquisa em IA: de "baixo" para "incerto".',
      'Motivo central: nenhuma empresa de fronteira parece ter proteção suficiente contra o roubo dos pesos dos modelos pelos atacantes mais sofisticados.',
      'Pré-treino do próximo modelo de fronteira adiado para janeiro, podendo atrasar mais.',
      'Novos modelos de fronteira passam a ter avaliação de risco antes do pré-treino e antes da liberação externa.',
    ],
    article: [
      {
        heading: 'O que é o Relatório de Riscos',
        paragraphs: [
          'A Anthropic, empresa que desenvolve o Claude, publica avaliações de riscos catastróficos dos seus modelos. Em 10 de dezembro de 2026 ela atualizou duas partes do relatório de agosto: o risco de desalinhamento (o modelo perseguir objetivos diferentes dos pretendidos) e o risco de automação da pesquisa e desenvolvimento em IA (modelos acelerando sozinhos a criação de modelos mais fortes).',
        ],
      },
      {
        heading: 'Desalinhamento',
        paragraphs: [
          'Em agosto as evidências apontavam risco muito baixo, e a empresa já classificava como baixo por precaução. Agora a classificação é baixo de fato. A mudança não veio de nenhum incidente interno ou comportamento desalinhado observado: veio do fato de o modelo atual mais forte, chamado no texto de "Model 7", ser bem mais capaz, o que torna mais difícil ter certeza na avaliação. A empresa reconhece que parte da conclusão depende de julgamento subjetivo.',
        ],
      },
      {
        heading: 'Automação da pesquisa em IA',
        paragraphs: [
          'Aqui a classificação passou de baixo para incerto: a empresa já não consegue afirmar com confiança que o risco é baixo, mas também não acha correto chamá-lo de médio ou alto. Um dos principais motivos é segurança: nenhuma desenvolvedora de modelos de fronteira parece ter hoje proteção capaz de impedir que os atacantes mais sofisticados roubem os pesos de um modelo.',
          'A Anthropic afirma que não automatizou totalmente a pesquisa em IA, mas já viu modelos produzirem melhorias boas o bastante para ir direto para produção.',
        ],
      },
      {
        heading: 'O que muda na prática',
        paragraphs: [
          'O pré-treino do próximo modelo de fronteira foi adiado para janeiro e pode atrasar mais, enquanto continuam a pesquisa em menor escala e o pós-treino de modelos já existentes. Está em teste uma espera de 14 dias antes de usar um novo modelo de fronteira na própria pesquisa de capacidades.',
          'Modelos futuros terão avaliações de risco antes do pré-treino e antes da liberação externa, e o responsável pela política de escalonamento (Responsible Scaling Officer) precisa aprová-las antes de treinos ou liberações bem mais poderosos. A empresa também está usando clusters de computação muito restritos para treinar e rodar os modelos mais capazes e limpando ambientes de treino por reforço e dados de pré-treino que podiam recompensar trapaças. O próximo relatório completo sai nos próximos meses.',
        ],
      },
    ],
    source: {
      name: 'Anthropic News',
      url: 'https://www.anthropic.com/news/risk-report-updates',
    },
  },
  {
    id: 'nodejs-security-releases-december-2026',
    title: 'Node.js: correções de segurança de dezembro para as versões 22, 24 e 26',
    category: 'Backend',
    topics: ['Node.js'],
    publishedAt: '2026-12-09',
    summary: [
      'O projeto Node.js publicou em 9 de dezembro de 2026 uma rodada de correções de segurança para as três linhas suportadas. São 17 vulnerabilidades, quatro delas de gravidade alta, quase todas ligadas a TLS e HTTP/2.',
      'Quem roda Node.js em produção deve atualizar para 22.24.0, 24.24.0 ou 26.15.0, conforme a linha que usa.',
    ],
    highlights: [
      'Versões corrigidas: 22.24.0, 24.24.0 e 26.15.0.',
      'Quatro falhas altas: queda de servidor HTTP/2, certificado não confiável aceito após renegociação TLS, IPv6 escapando da checagem de certificado e chave PEM que trava o event loop.',
      'Várias correções completam consertos anteriores que tinham ficado incompletos.',
      'Versões fora de suporte (EOL) sempre ficam vulneráveis: a saída é migrar para uma linha suportada.',
    ],
    article: [
      {
        heading: 'O que foi publicado',
        paragraphs: [
          'Em 9 de dezembro de 2026 o Node.js lançou versões de segurança para as linhas 22.x, 24.x e 26.x. A maior gravidade é alta, e a maioria dos problemas afeta as três linhas. Junto com as correções, também foram atualizadas dependências embutidas: llhttp, OpenSSL, undici e zstd.',
        ],
      },
      {
        heading: 'As quatro falhas de gravidade alta',
        paragraphs: [
          'A primeira é no HTTP/2: quando um stream que usa respondWithFD() é cancelado, um cliente remoto, sem login, consegue derrubar o servidor. A segunda é no TLS: se a conexão renegocia e passa a usar outro certificado, socket.authorized continuava verdadeiro mesmo com o novo certificado não sendo confiável, o que abre espaço para alguém se passar pelo servidor.',
          'A terceira completa uma correção antiga: endereços IPv6 escritos entre colchetes pulavam a comparação com os IPs do certificado, então um certificado emitido para um nome DNS podia autenticar um endereço IPv6. A quarta é uma negação de serviço: uma chave pública PEM com cabeçalhos de criptografia fazia o OpenSSL esperar uma senha no terminal, travando o event loop.',
        ],
      },
      {
        heading: 'As de gravidade média',
        paragraphs: [
          'As demais falhas aparecem em cenários mais específicos: mTLS, SNI, chaves pré-compartilhadas (PSK), servidores HTTP/2 e o Permission Model. Exemplos: sessões TLS reaproveitadas em outro serviço ou em outro cliente (tenant), certificados revogados aceitos quando o contexto SNI define só a lista de revogação, credenciais de proxy aparecendo em mensagens de erro e uma condição de corrida que deixava fs.readFile e fs.writeFile acessar arquivos fora das permissões concedidas (só na 26.x).',
        ],
      },
      {
        heading: 'O que fazer',
        paragraphs: [
          'Atualize para a versão corrigida da sua linha: 22.24.0, 24.24.0 ou 26.15.0. Isso vale também para imagens Docker, que precisam ser reconstruídas com a nova versão. Se a aplicação usa mTLS, SNI, PSK, HTTP/2 ou o Permission Model, vale ler com atenção as falhas médias que se aplicam ao seu caso.',
          'O projeto lembra que versões que já chegaram ao fim da vida são sempre afetadas por rodadas de segurança como esta, porque não recebem mais correções.',
        ],
      },
    ],
    source: {
      name: 'Blog do Node.js',
      url: 'https://nodejs.org/en/blog/vulnerability/december-2026-security-releases',
    },
  },
  {
    id: 'dotnet-december-2026-servicing',
    title: '.NET 10.0.16 e 11.0.1: atualização de dezembro corrige 26 vulnerabilidades',
    category: 'Backend',
    topics: ['.NET', 'ASP.NET Core', 'C#'],
    publishedAt: '2026-12-08',
    summary: [
      'A Microsoft lançou em 8 de dezembro de 2026 as atualizações mensais do .NET: 10.0.16 e 11.0.1. Elas corrigem 26 vulnerabilidades, a maioria no ASP.NET Core, incluindo falhas de execução remota de código no runtime, no QUIC e no cliente NuGet.',
      'O .NET 8 e o .NET 9 saíram do suporte em 10 de novembro de 2026 e não recebem mais esta correção.',
    ],
    highlights: [
      'Novas versões: .NET 10.0.16 e .NET 11.0.1.',
      '26 CVEs: execução remota de código, elevação de privilégio, vazamento de informação e muitas de negação de serviço.',
      'Três pacotes NuGet fora do shared framework também precisam ser atualizados.',
      '.NET 8 e 9 estão sem suporte desde novembro: a recomendação é migrar para o 10 ou o 11.',
    ],
    article: [
      {
        heading: 'O que é a atualização mensal',
        paragraphs: [
          'Todo mês a Microsoft publica versões de manutenção (servicing) do .NET com correções de bugs e de segurança. Em dezembro de 2026 saíram o .NET 11.0.1 e o .NET 10.0.16, a versão LTS. Os instaladores, as imagens de contêiner e os pacotes Linux já estão disponíveis.',
        ],
      },
      {
        heading: 'O que foi corrigido',
        paragraphs: [
          'São 26 vulnerabilidades. Há falhas de execução remota de código no próprio .NET, em duas partes do Microsoft QUIC (a base do HTTP/3) e no cliente NuGet que vem com o SDK 10. No ASP.NET Core há uma elevação de privilégio, um vazamento de informação e mais de uma dezena de falhas de negação de serviço, ou seja, formas de derrubar ou travar uma API.',
          'O post não detalha cada falha. Os detalhes técnicos ficam nos avisos do Microsoft Security Response Center (MSRC), linkados a partir da página oficial.',
        ],
      },
      {
        heading: 'Pacotes que não atualizam sozinhos',
        paragraphs: [
          'Atualizar o runtime não basta para três pacotes que são distribuídos pelo NuGet e não fazem parte do shared framework: Microsoft.AspNetCore.Grpc.JsonTranscoding, System.Security.Cryptography.Cose e System.Net.Http.WinHttpHandler. Quem usa algum deles precisa subir a versão para 10.0.16 ou 11.0.1, recompilar e publicar a aplicação de novo.',
        ],
      },
      {
        heading: 'E quem ainda usa .NET 8 ou 9',
        paragraphs: [
          'O .NET 8 e o .NET 9 chegaram ao fim do suporte em 10 de novembro de 2026. Eles não recebem esta nem as próximas correções de segurança, por isso a Microsoft recomenda migrar já para o .NET 10 (suporte longo) ou para o .NET 11.',
        ],
      },
    ],
    source: {
      name: 'Blog do .NET (Microsoft)',
      url: 'https://devblogs.microsoft.com/dotnet/dotnet-and-dotnet-framework-december-2026-servicing-updates/',
    },
  },
  {
    id: 'keycloak-nodejs-adapter-eol',
    title: 'Keycloak encerra o adaptador para Node.js',
    category: 'Backend',
    topics: ['Keycloak', 'Node.js'],
    publishedAt: '2026-12-08',
    summary: [
      'O adaptador oficial do Keycloak para Node.js (keycloak-connect), marcado como obsoleto desde novembro de 2022, chegou ao fim da vida. Ele não terá novas versões e o repositório foi arquivado.',
      'Quem ainda usa o adaptador deve trocar por uma biblioteca padrão de OpenID Connect e OAuth 2.0 para Node.js.',
    ],
    highlights: [
      'Sem suporte e sem novas versões, nem de segurança.',
      'Repositório keycloak-nodejs-connect arquivado.',
      'Não há guia oficial de migração: a orientação é usar bibliotecas OIDC e OAuth 2.0 do ecossistema Node.js.',
      'Para permissões (Authorization Services), checar as permissões dentro do token RPT ou usar os endpoints UMA.',
    ],
    article: [
      {
        heading: 'O que mudou',
        paragraphs: [
          'Em 8 de dezembro de 2026 o time do Keycloak anunciou o fim da vida do adaptador para Node.js. A biblioteca, que protegia aplicações Express com login pelo Keycloak, já estava obsoleta desde novembro de 2022. Agora ela não é mais suportada, não terá novas versões e o repositório no GitHub foi arquivado.',
        ],
      },
      {
        heading: 'Por que não há guia de migração',
        paragraphs: [
          'O plano era indicar bibliotecas alternativas e escrever um caminho de migração, mas outras prioridades atrasaram esse trabalho. Como já se passaram mais de quatro anos desde que o adaptador foi marcado como obsoleto, o time decidiu encerrar o suporte mesmo assim.',
          'Na prática isso não deixa ninguém sem opção: o Keycloak fala OpenID Connect e OAuth 2.0, que são padrões abertos, e o próprio anúncio lembra que existem várias bibliotecas Node.js para esses padrões, mais completas do que o adaptador era.',
        ],
      },
      {
        heading: 'Quem usa Authorization Services',
        paragraphs: [
          'Para quem usava o adaptador para checar permissões finas, o anúncio dá dois caminhos. Se a aplicação recebe tokens RPT (que já trazem as permissões), basta passar a ler e validar as permissões de dentro do token. Se recebe tokens bearer comuns, a aplicação pode chamar os endpoints UMA do Keycloak para obter ou verificar as permissões.',
          'O Keycloak também tem suporte experimental às APIs AuthZEN, um padrão pensado para deixar essa integração de autorização mais simples no futuro.',
        ],
      },
    ],
    source: {
      name: 'Blog do Keycloak',
      url: 'https://www.keycloak.org/2026/12/node-js-connect-eol',
    },
  },
  {
    id: 'opentelemetry-signed-linux-packages',
    title: 'OpenTelemetry: pacotes Linux assinados em packages.opentelemetry.io',
    category: 'Dados & Infraestrutura',
    topics: ['OpenTelemetry', '.NET', 'Node.js'],
    publishedAt: '2026-12-08',
    summary: [
      'Os pacotes de sistema do OpenTelemetry para Linux, que instrumentam automaticamente aplicações Java, .NET, Node.js e Python, agora são assinados e servidos por um domínio oficial, packages.opentelemetry.io.',
      'Antes eles ficavam no GitHub Pages e a instalação pedia para desligar a checagem de assinatura do apt e do dnf. Isso acabou.',
    ],
    highlights: [
      'Pacotes DEB (Debian e Ubuntu) e RPM (Fedora e RHEL 9+), para x86_64 e aarch64.',
      'Assinados no openSUSE Open Build Service, sem a chave privada passar pelo projeto.',
      'Os repositórios antigos do GitHub Pages foram desligados: é preciso trocar a configuração.',
      'O Collector ainda não faz parte do pacote: os dados saem por OTLP para localhost.',
    ],
    article: [
      {
        heading: 'O que são esses pacotes',
        paragraphs: [
          'Em julho o OpenTelemetry lançou pacotes de sistema para Linux: você instala um pacote, reinicia a aplicação e ela passa a gerar traces e métricas sem mudar código. O pacote opentelemetry instala tudo, e há pacotes separados para o injector e para a autoinstrumentação de Java, .NET, Node.js e Python.',
          'Um detalhe importante: os pacotes de linguagem só sugerem o opentelemetry-injector. Sem ele, o agente fica no disco mas não é carregado nas aplicações, então ele precisa ser instalado junto.',
        ],
      },
      {
        heading: 'O que mudou em dezembro',
        paragraphs: [
          'A primeira versão tinha dois problemas: ficava hospedada no GitHub Pages, que não é feito para uso em produção, e os pacotes não eram assinados. O anúncio de 8 de dezembro de 2026 resolve os dois.',
          'Agora os pacotes são construídos e assinados no openSUSE Open Build Service, que guarda a chave de assinatura no próprio servidor. Depois de cada lançamento, um workflow confere assinaturas e checksums e copia os arquivos para a CDN da CNCF; o endereço packages.opentelemetry.io aponta para lá. Cada pacote passa a ter lançamento próprio e versões antigas continuam disponíveis, o que facilita voltar atrás.',
        ],
      },
      {
        heading: 'Como instalar ou migrar',
        paragraphs: [
          'No Debian e no Ubuntu, você baixa a chave de assinatura para /etc/apt/keyrings, cria o arquivo de fonte apontando para ela e roda apt install opentelemetry. No Fedora e no RHEL, baixa o arquivo opentelemetry.repo para /etc/yum.repos.d e roda dnf install opentelemetry, já com a checagem de assinatura ligada.',
          'Quem instalou pela versão de julho precisa migrar, porque os repositórios antigos foram removidos. No Debian e no Ubuntu é só apagar o arquivo opentelemetry.list antigo e adicionar a nova fonte; no RPM, o novo arquivo substitui o antigo no mesmo caminho.',
        ],
      },
      {
        heading: 'Limitações atuais',
        paragraphs: [
          'O OpenTelemetry Collector ainda não vem no pacote. Como a autoinstrumentação envia os dados por OTLP para localhost, os autores recomendam instalar um Collector no mesmo servidor para repassar os dados ao backend, como o Seq. No RHEL 9 e derivados, o Python padrão (3.9) não é suportado: use um Python mais novo, como o 3.11.',
        ],
      },
    ],
    source: {
      name: 'Blog do OpenTelemetry',
      url: 'https://opentelemetry.io/blog/2026/packages-opentelemetry-io/',
    },
  },
  {
    id: 'redis-8-12',
    title: 'Redis 8.12: bitmaps comprimidos, expiração por membro em sets e menos memória',
    category: 'Dados & Infraestrutura',
    topics: ['Redis'],
    publishedAt: '2026-12-08',
    summary: [
      'O Redis 8.12 traz várias novidades para economizar memória, como bitmaps comprimidos (Roaring) e uma nova estrutura interna para sorted sets grandes, além de recursos que simplificam a aplicação, como expiração por membro em sets e o comando ZMOVE para filas.',
      'Os números de desempenho são benchmarks da própria Redis; o recomendado é medir com seus dados.',
    ],
    highlights: [
      'Bitmaps Roaring opcionais: 57% menos memória e BITCOUNT 5,4 vezes mais rápido no teste da Redis.',
      'Sorted sets grandes com até 63% menos memória, sem mudar comandos.',
      'Cada membro de um set pode ter seu próprio tempo de expiração.',
      'ZMOVE e BZMOVE movem itens entre filas de forma atômica.',
      'Compressão SQ8 para índices vetoriais HNSW e proteção de chaves contra despejo (BLESS).',
    ],
    article: [
      {
        heading: 'Menos memória nas estruturas de dados',
        paragraphs: [
          'Um bitmap comum ocupa espaço proporcional ao maior bit usado: marcar só três usuários com IDs altos já pode custar mais de 100 MB. O 8.12 adiciona, como opção, a representação Roaring, que guarda só os blocos com bits ligados. BITOP e BITCOUNT funcionam com os dois formatos, e ela é ativada com bitmap-default-roaring yes.',
          'Sorted sets grandes trocaram a skip list por uma B+ tree compacta com índice hash, gastando até 63% menos memória sem mudar ZADD ou ZRANGE. Documentos JSON também ficaram até 32% menores na memória.',
        ],
      },
      {
        heading: 'Recursos que simplificam a aplicação',
        paragraphs: [
          'Agora cada membro de um set pode ter seu próprio TTL. Um exemplo: o direito de um cliente a uma oferta de boas-vindas expira sozinho, e a aplicação só precisa verificar se ele ainda está no set, sem job de limpeza.',
          'Para filas, o ZMOVE move de forma atômica itens de um sorted set para outro, como da fila de prontos para a de em processamento, e o BZMOVE espera até chegar um item. Já o BLESS protege algumas chaves importantes, como configurações, de serem removidas quando a memória enche.',
        ],
      },
      {
        heading: 'Busca vetorial e observabilidade',
        paragraphs: [
          'Índices vetoriais HNSW ganharam a compressão opcional SQ8, que guarda os vetores em 8 bits: no teste da Redis, cerca de 70% menos memória no índice mantendo perto de 99% de recall. Atualizar só um campo comum de um documento também deixou de reindexar o vetor inteiro.',
          'Em Streams, a opção stream-stats yes passa a coletar estatísticas de grupos de consumidores, pendências e consumidores, vistas com INFO STREAMS.',
        ],
      },
    ],
    source: {
      name: 'Blog do Redis',
      url: 'https://redis.io/blog/more-room-for-your-data-and-simpler-application-workflows-in-redis-812/',
    },
  },
  {
    id: 'seq-2026-2',
    title: 'Seq 2026.2: span links nos traces, SCIM e novas formas de login com Entra ID',
    category: 'Dados & Infraestrutura',
    topics: ['Seq', 'OpenTelemetry', 'Microsoft Azure'],
    publishedAt: '2026-12-01',
    summary: [
      'O Seq, servidor de logs e traces muito usado por quem programa em .NET, chegou à versão 2026.2. O destaque é o suporte a span links, que liga partes de um trace que não são “pai e filho”, como um pedido HTTP e o processamento em lote que ele disparou depois por mensageria.',
      'A atualização é feita no lugar, a partir de qualquer versão 2022.1 ou mais nova.',
    ],
    highlights: [
      'Span links aparecem num menu ao lado do nome do serviço, nos dois sentidos.',
      'Arrastar para selecionar um período agora funciona em traces, dashboards, heatmaps e histogramas.',
      'Login com Entra ID por workload identity, certificado ou token federado (comum no AKS).',
      'SCIM para criar e remover usuários automaticamente (exige assinatura Datacenter).',
    ],
    article: [
      {
        heading: 'O que é o Seq',
        paragraphs: [
          'O Seq é um servidor onde a aplicação envia logs estruturados, traces e métricas para pesquisar e montar alertas. Ele é muito usado com Serilog no .NET e também recebe dados pelo OpenTelemetry. A versão 2026.2, publicada em 1º de dezembro de 2026, é a última do ano.',
        ],
      },
      {
        heading: 'Span links: traces que seguem a mensagem',
        paragraphs: [
          'Num trace, cada etapa (span) costuma ter um único pai: a chamada HTTP chama o serviço, que chama o banco. Em sistemas com mensageria isso não basta, porque quem publica a mensagem e quem a processa depois são execuções separadas. Os span links registram essa ligação.',
          'No Seq 2026.2, um span com links ganha um menu ao lado do nome do serviço, e dá para navegar nos dois sentidos. No exemplo da Datalust, um pedido feito por HTTP numa loja de café leva ao processo em lote que torrou os grãos. O SDK do OpenTelemetry e o SerilogTracing já gravam links com AddLink(), então basta atualizar as dependências.',
          'O Seq usa um novo tipo de índice para isso. Em instalações grandes, a indexação pode levar um tempo depois do upgrade.',
        ],
      },
      {
        heading: 'Segurança e gestão de usuários',
        paragraphs: [
          'Quem usa login com Microsoft Entra ID não precisa mais depender só de client secret: agora dá para autenticar com workload identity do Azure, certificado ou token federado, o caso comum no AKS.',
          'Também chegou o SCIM, padrão para criar e remover usuários automaticamente a partir do provedor de identidade. Ele resolve um problema real: o login único sozinho não tira o acesso de quem saiu da empresa, porque sessões, chaves de API e alertas continuam ativos. O SCIM exige a assinatura Datacenter.',
        ],
      },
      {
        heading: 'Outras melhorias e como atualizar',
        paragraphs: [
          'Arrastar para selecionar um período agora funciona em traces, gráficos de dashboard, heatmaps e histogramas. Gráficos de métricas ganharam a agregação Mediana, e a linguagem de consulta ganhou a função FilterMap(). Também houve correções de estabilidade na ingestão e novas métricas internas para investigar lentidão HTTP.',
          'Para atualizar, basta baixar a imagem datalust/seq:latest (Docker Hub ou AWS ECR) ou rodar o instalador MSI no Windows.',
        ],
      },
    ],
    source: { name: 'Blog do Seq (Datalust)', url: 'https://datalust.co/blog/announcing-seq-2026-2' },
  },
  {
    id: 'keycloak-java4shell',
    title: 'Java4Shell: falha no Java afeta o Keycloak e pede ação dos administradores',
    category: 'Backend',
    topics: ['Keycloak'],
    publishedAt: '2026-11-18',
    summary: [
      'A equipe do Keycloak publicou orientações sobre a CVE-2026-114938, apelidada de Java4Shell. A falha está no decodificador Base64 acelerado do OpenJDK, que o Keycloak usa antes mesmo do login, e os pesquisadores conseguiram executar código remotamente sem autenticação.',
      'O risco depende do Java e do processador do servidor, não da versão do Keycloak.',
    ],
    highlights: [
      'Afeta OpenJDK sem correção a partir do 17.0.6 (inclusive 21 e 25) em x86-64 com o recurso avx512vbmi.',
      'Versões corrigidas do OpenJDK: 17.0.21.1, 21.0.13.1 e 25.0.5.1.',
      'Imagens do Keycloak 26.8 atualizadas: latest, 26.8, 26.8.2 e 26.8.2-3.',
      'Mitigação temporária: iniciar a JVM com -XX:-UseBASE64Intrinsics e reiniciar todas as instâncias.',
    ],
    article: [
      {
        heading: 'O que aconteceu',
        paragraphs: [
          'A CVE-2026-114938, chamada de Java4Shell, é uma falha no decodificador Base64 acelerado do OpenJDK. O Keycloak decodifica alguns valores em Base64 antes de autenticar o usuário. Um valor malformado pode corromper a memória do processo Java, e os pesquisadores demonstraram execução remota de código sem precisar de login.',
          'O alerta oficial do Keycloak foi publicado em 18 de novembro de 2026 e atualizado no dia seguinte.',
        ],
      },
      {
        heading: 'Quem está em risco',
        paragraphs: [
          'O problema não depende da versão do Keycloak, e sim do Java e do processador. Uma instalação está em risco quando as três condições se juntam: roda um OpenJDK sem correção a partir do 17.0.6 (incluindo builds do 21 e do 25), o servidor ou VM x86-64 expõe o recurso de CPU avx512vbmi, e a JVM usa as otimizações de Base64 sem estar limitada ao AVX2.',
          'Segundo o alerta, as imagens de container 26.8.2-1 e 26.8.2-2 traziam um OpenJDK 21.0.13 afetado.',
        ],
      },
      {
        heading: 'O que fazer agora',
        paragraphs: [
          'A correção definitiva é usar um Java corrigido: OpenJDK 17.0.21.1, 21.0.13.1 ou 25.0.5.1. As imagens do Keycloak 26.8 já foram atualizadas nas tags latest, 26.8, 26.8.2 e 26.8.2-3. Quem monta imagem própria precisa reconstruí-la sobre uma base corrigida.',
          'Enquanto isso, a mitigação é iniciar cada JVM do Keycloak com -XX:-UseBASE64Intrinsics e reiniciar todas as instâncias. A opção deve ser somada ao JAVA_OPTS_APPEND que já existir, sem substituí-lo. Isso desliga só o caminho vulnerável.',
        ],
      },
      {
        heading: 'Como conferir',
        paragraphs: [
          'Não basta olhar a variável de ambiente: é preciso conferir a JVM que está rodando, com jcmd VM.flags -all, e ver UseBASE64Intrinsics = false. O alerta pede para repetir a checagem em todos os processos e pods, inclusive nós de failover, e também na JVM do Keycloak Operator.',
        ],
      },
    ],
    source: { name: 'Keycloak.org', url: 'https://www.keycloak.org/2026/11/java4shell-vulnerability-cve-2026-114938' },
  },
  {
    id: 'opentelemetry-js-sdk-3',
    title: 'OpenTelemetry JavaScript SDK 3.0: logs estáveis e Node.js 22 como mínimo',
    category: 'Dados & Infraestrutura',
    topics: ['OpenTelemetry', 'Node.js', 'JavaScript'],
    publishedAt: '2026-11-05',
    summary: [
      'O OpenTelemetry é o padrão aberto para coletar traces, métricas e logs de uma aplicação. Seu SDK para JavaScript chegou à versão 3.0, e com ela os logs ficaram estáveis: agora os três sinais (traces, métricas e logs) estão estáveis no JavaScript.',
      'A versão mínima passa a ser o Node.js 22.15.0. Quem usa a instrumentação automática não precisa mudar nada.',
    ],
    highlights: [
      'Node.js 18 e 20 deixam de ser suportados.',
      'Pacotes com exportação ES Module e CommonJS de verdade, melhor para bundlers.',
      'Atributos complexos em spans e logs.',
      'O SDK 2.x continua com suporte por um ano.',
    ],
    article: [
      {
        heading: 'O que é o OpenTelemetry',
        paragraphs: [
          'Quando um sistema tem vários serviços, entender por que uma requisição ficou lenta exige ver o caminho completo: traces, métricas e logs. O OpenTelemetry é o padrão aberto, mantido na CNCF, para gerar e enviar esses dados para qualquer ferramenta de observabilidade, como o Seq, o Grafana ou o Azure Monitor.',
        ],
      },
      {
        heading: 'O que muda na versão 3.0',
        paragraphs: [
          'Lançado em 5 de novembro de 2026, o SDK 3.0 para JavaScript estabiliza os logs: o pacote @opentelemetry/api-logs foi incorporado ao @opentelemetry/api. Com isso, traces, métricas e logs estão estáveis no JavaScript.',
          'Os pacotes agora exportam ES Module e CommonJS de forma correta, o que ajuda quem usa ESM e bundlers. Spans e registros de log passam a aceitar atributos complexos, e vários pacotes de tracing foram reunidos em @opentelemetry/sdk-trace.',
        ],
      },
      {
        heading: 'Node.js e quebras de compatibilidade',
        paragraphs: [
          'A versão mínima passa a ser o Node.js 22.15.0. O Node.js 18 e o 20 deixam de ser suportados; o projeto lembra que o Node.js 20 chegou ao fim de vida em abril de 2026.',
          'Pacotes descontinuados foram removidos, como os de Jaeger e os shims de OpenTracing e OpenCensus, e alguns tipos e classes públicos mudaram de nome. Por outro lado, o pacote @opentelemetry/api não tem quebras, e quem usa a instrumentação automática (auto-instrumentations-node) não precisa mudar nada.',
        ],
      },
      {
        heading: 'Como migrar',
        paragraphs: [
          'O SDK 2.x continua com suporte por um ano após o 3.0. O projeto publicou um guia de migração no repositório opentelemetry-js com a lista completa de mudanças. Antes de atualizar, vale confirmar que a aplicação já roda em Node.js 22.15 ou mais novo.',
        ],
      },
    ],
    source: { name: 'Blog do OpenTelemetry', url: 'https://opentelemetry.io/blog/2026/otel-js-sdk-3-0/' },
  },
  {
    id: 'nodejs-26-lts',
    title: 'Node.js 26 "Lithium" entra em LTS, com suporte até abril de 2029',
    category: 'Backend',
    topics: ['Node.js', 'JavaScript'],
    publishedAt: '2026-10-28',
    summary: [
      'O Node.js 26 passou a ser uma versão LTS (Long-Term Support), com o codinome Lithium. Na prática, é o sinal de que essa linha está pronta para produção e vai receber correções até o fim de abril de 2029.',
      'A versão de transição, 26.13.0, não traz mudanças de código: só atualiza o status para LTS.',
    ],
    highlights: [
      'Codinome Lithium; versão 26.13.0, de 28 de outubro de 2026.',
      'Atualizações garantidas até o fim de abril de 2029.',
      'Quem vem do Node.js 24 ou 22 pode precisar instalar a libatomic no Linux.',
    ],
    article: [
      {
        heading: 'O que significa LTS',
        paragraphs: [
          'O Node.js lança versões novas com frequência, mas nem todas são indicadas para produção. As versões LTS (Long-Term Support) recebem correções de bugs críticos e de segurança por um período longo, e são as que o projeto recomenda para aplicações em produção.',
        ],
      },
      {
        heading: 'Node.js 26 virou LTS',
        paragraphs: [
          'Com a versão 26.13.0, de 28 de outubro de 2026, a linha 26 do Node.js entrou em LTS com o codinome Lithium. Ela vai receber atualizações até o fim de abril de 2029.',
          'Essa versão de transição não muda o comportamento: em relação à 26.12.1, só os metadados (como process.release) passam a indicar o status LTS.',
        ],
      },
      {
        heading: 'Antes de atualizar',
        paragraphs: [
          'Quem vem de uma LTS anterior, como o Node.js 24 ou o 22, deve saber que, desde o Node.js 25, os binários oficiais para Linux dependem da biblioteca libatomic. Dependendo da distribuição, ela precisa ser instalada à parte. Vale incluir isso nas imagens de container e no pipeline de CI antes da troca.',
        ],
      },
    ],
    source: { name: 'Blog do Node.js', url: 'https://nodejs.org/en/blog/release/v26.13.0' },
  },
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
    article: [
      {
        heading: 'Por que existe uma máquina virtual no Docker Desktop',
        paragraphs: [
          'Containers usam recursos do kernel Linux. No Mac e no Windows não existe esse kernel, então o Docker Desktop cria uma máquina virtual Linux leve e roda os containers lá dentro. O programa que liga essa máquina virtual ao seu computador se chama VMM (virtual machine monitor).',
          'Até agora o Docker dependia de VMMs de outras empresas: o Apple Virtualization no Mac, o WSL 2 ou o Hyper-V no Windows e o QEMU no Linux. Com o Docker VMM, a própria Docker passa a controlar essa camada e pode ajustá-la só para o que importa a quem usa containers.',
        ],
      },
      {
        heading: 'O que muda na prática',
        paragraphs: [
          'O ganho mais visível está no acesso a arquivos compartilhados entre o seu computador e o container, que é o que pesa quando você edita o código, compila e roda os testes várias vezes ao dia.',
          'Nos testes da Docker, feitos com um monorepo grande, uma busca no código ficou 2,6 vezes mais rápida no Mac em relação ao Apple Virtualization. No Windows, a mesma busca foi 19,5 vezes mais rápida que no WSL 2 e 7 vezes mais rápida que no Hyper-V. Em alguns cenários, como o build de imagem comparado ao Hyper-V, a diferença foi pequena ou nenhuma.',
          'Outro ponto é a memória: quando os containers terminam, a memória que eles usavam volta para o sistema. A Docker resume a ideia como o comportamento de memória do WSL 2 com o isolamento do Hyper-V.',
        ],
      },
      {
        heading: 'Como usar',
        paragraphs: [
          'O Docker VMM está disponível a partir do Docker Desktop 4.101, no macOS, no Windows (x86) e no Linux. Quem já usa o Docker Desktop continua no motor atual até decidir trocar: basta ir em Settings > General > Virtual Machine Options e escolher Docker VMM. O mesmo caminho serve para voltar.',
          'A Docker vai tornar o VMM o padrão das novas instalações aos poucos, e empresas podem definir o motor para todos pelo Settings Management.',
        ],
      },
      {
        heading: 'O que levar em conta',
        paragraphs: [
          'Os números são da própria Docker, medidos em máquinas específicas. No Windows, os testes usaram o projeto numa pasta do Windows; a recomendação da Docker para quem usa WSL 2 é manter o código dentro do sistema de arquivos do WSL, cenário que não foi comparado. Vale testar no seu projeto antes de trocar em toda a equipe.',
        ],
      },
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
    article: [
      {
        heading: 'Manutenção sem parar a aplicação',
        paragraphs: [
          'Tabelas que recebem muitos UPDATE e DELETE acumulam espaço morto, o chamado bloat. Até aqui, recuperar esse espaço com VACUUM FULL ou CLUSTER exigia travar a tabela. O PostgreSQL 19 traz o comando REPACK, que faz o mesmo trabalho e ainda pode reorganizar a tabela na ordem de um índice. Com REPACK (CONCURRENTLY), leituras e escritas continuam funcionando durante a operação.',
          'O autovacuum também ficou mais esperto: pode limpar índices com workers em paralelo e passa a usar uma pontuação para decidir quais tabelas atender primeiro, visível na nova view pg_stat_autovacuum_scores.',
        ],
      },
      {
        heading: 'SQL que simplifica o código da aplicação',
        paragraphs: [
          'O padrão “busca ou cria” costuma exigir duas idas ao banco. Com INSERT ... ON CONFLICT DO SELECT, se a linha já existe, o próprio INSERT a devolve pelo RETURNING, em um comando só.',
          'Outras novidades: o COPY exporta em JSON (inclusive como um único array), funções de janela como lag(), lead() e first_value() aceitam IGNORE NULLS, o SQL/JSON path ganhou funções de texto como lower() e replace(), e random() passa a gerar datas e timestamps dentro de um intervalo.',
        ],
      },
      {
        heading: 'Desempenho e planos de execução',
        paragraphs: [
          'A checagem de chave estrangeira ficou mais rápida, com inserts em massa quase duas vezes mais velozes nos testes do projeto. O planejador transforma NOT IN em anti-join quando não há NULL e pode agregar antes de fazer o join.',
          'Para quem sofre com um plano que muda de repente, as extensões pg_plan_advice e pg_stash_advice permitem fixar a escolha do plano de uma consulta sem mexer no código da aplicação.',
        ],
      },
      {
        heading: 'Replicação',
        paragraphs: [
          'A replicação lógica não exige mais reiniciar o servidor: o nível de WAL sobe sozinho quando o primeiro slot lógico é criado. Publicações podem incluir sequências (FOR ALL SEQUENCES) e excluir tabelas com EXCEPT. Numa réplica, WAIT FOR LSN faz a sessão esperar até ver o que acabou de ser gravado no primário, garantindo que você leia o que escreveu.',
        ],
      },
      {
        heading: 'Mudanças que pedem atenção no upgrade',
        paragraphs: [
          'O JIT vem desligado por padrão, porque as estimativas de custo dele se mostraram pouco confiáveis; quem roda muitas consultas analíticas grandes pode querer religar. A autenticação md5 agora gera um aviso e será removida numa versão futura, então é hora de migrar para SCRAM. O suporte a RADIUS saiu, e a compressão padrão do TOAST passa a ser lz4.',
        ],
      },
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
    article: [
      {
        heading: 'A mensagem do evento',
        paragraphs: [
          'No Ignite 2026 a Microsoft apresentou o Azure como a plataforma para levar IA e agentes à produção. O argumento é que os modelos de ponta estão ao alcance de todos, e a vantagem de cada empresa passa a ser o seu próprio contexto de negócio: dados, processos e regras.',
        ],
      },
      {
        heading: 'Infraestrutura',
        paragraphs: [
          'As máquinas virtuais Azure Cobalt 200 chegaram à disponibilidade geral (GA). São as VMs de uso geral mais rápidas da Microsoft, com até 50% mais desempenho de CPU que a geração Cobalt 100.',
          'Para rodar IA, a Microsoft combina o Microsoft Foundry, totalmente gerenciado, com o Azure Kubernetes Service (AKS), para quem quer mais controle sobre desempenho, segurança e custo. Como a base é open source, as cargas continuam portáveis.',
        ],
      },
      {
        heading: 'Banco de dados',
        paragraphs: [
          'O Azure HorizonDB, banco gerenciado compatível com PostgreSQL, está em GA. Ele promete latência de milissegundos, índice vetorial embutido para busca semântica e integração com o GitHub Copilot e o VS Code. Uma versão serverless dentro do Microsoft Fabric, o Fabric HorizonDB, está em preview pública.',
          'Também em GA, o Database Hub no Fabric reúne em um só lugar o monitoramento de bancos no Azure, on-premises e no Fabric.',
        ],
      },
      {
        heading: 'Agentes e operação',
        paragraphs: [
          'O agente de deploy do Azure Copilot (GA) recebe requisitos em linguagem natural e publica a carga na nuvem. Os health models do Azure Monitor (GA) dão aos agentes uma visão em tempo real da arquitetura da aplicação e das prioridades do negócio. O Azure SRE Agent ganhou controles corporativos, ainda em preview.',
          'Para quem trabalha com ERP, o Azure Workload Center for Oracle and SAP leva essa operação com agentes para essas plataformas, por enquanto em preview limitada.',
        ],
      },
      {
        heading: 'Como ler os anúncios',
        paragraphs: [
          'Em eventos como o Ignite muita coisa é anunciada ao mesmo tempo. O que está em GA pode ir para produção; o que está em preview ainda pode mudar e nem sempre tem suporte completo. Por isso esta página separa sempre os dois.',
        ],
      },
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
    article: [
      {
        heading: 'O que é o .NET 11',
        paragraphs: [
          'O .NET 11 é a nova versão da plataforma da Microsoft para aplicações em C#, e já está em disponibilidade geral (GA). Projetos que usam net11.0 passam a ter o C# 15 como versão padrão da linguagem.',
        ],
      },
      {
        heading: 'Runtime: async mais barato',
        paragraphs: [
          'Até aqui, cada método async era transformado pelo compilador em uma máquina de estados. Com o Runtime Async, o próprio runtime passa a cuidar disso. O resultado é menos custo por chamada e stack traces mais limpos na hora de depurar. A opção deixou de ser preview para quem usa net11.0, e as bibliotecas do .NET já vêm compiladas assim.',
          'O JIT também ficou melhor em eliminar checagens de limite de array e em desvirtualizar chamadas. Vale saber que os requisitos mínimos de hardware subiram, exigindo instruções de processador mais modernas em x64 e Arm64.',
        ],
      },
      {
        heading: 'Bibliotecas',
        paragraphs: [
          'Chegou a compressão Zstandard em System.IO.Compression, muito usada para comprimir bem e rápido. O LINQ ganhou FullJoin, que traz os itens dos dois lados mesmo sem correspondência, e novas sobrecargas de Join e GroupJoin que devolvem tuplas.',
          'Há também os tipos decimais do padrão IEEE 754 (Decimal32, Decimal64 e Decimal128), saída em JSON Lines no System.Text.Json e validação assíncrona: AsyncValidationAttribute, IAsyncValidatableObject e validação assíncrona de Options na inicialização.',
        ],
      },
      {
        heading: 'SDK e ferramentas',
        paragraphs: [
          'O dotnet run -e passa variáveis de ambiente direto na linha de comando, o dotnet test ganhou --timeout e --maximum-failed-tests, e o dotnet watch se recupera sozinho de falhas e integra com o Aspire.',
          'Na publicação de containers, o SDK passa a suportar Podman e gera digests reproduzíveis. Os instaladores para Linux e macOS ficaram menores.',
        ],
      },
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
    article: [
      {
        heading: 'Union types: um valor que é “um entre vários”',
        paragraphs: [
          'Muitas vezes um valor pode ser de tipos diferentes: um pagamento aprovado, recusado ou pendente, por exemplo. No C# 15 isso tem sintaxe própria: public union Pet(Cat, Dog, Bird); declara um tipo que é sempre um desses três.',
          'Um Dog pode ser atribuído direto a uma variável Pet, e o compilador confere se o switch trata todos os casos. Se você esquecer um, o erro aparece na compilação, não em produção.',
        ],
      },
      {
        heading: 'Hierarquias fechadas com closed',
        paragraphs: [
          'Uma classe marcada como closed só pode ser herdada dentro do mesmo assembly. Assim o compilador conhece todas as subclasses diretas, e um switch que trata cada uma é considerado completo, sem precisar de um caso default.',
          'É uma forma direta de modelar estados de domínio, como o estado de um portão aberto ou fechado. Uma classe closed é implicitamente abstrata e não pode ser sealed nem static.',
        ],
      },
      {
        heading: 'Pequenas melhorias do dia a dia',
        paragraphs: [
          'Collection expressions aceitam argumentos para o construtor da coleção com with(...): dá para informar a capacidade de uma List ou o comparador de um HashSet na mesma linha em que a coleção é montada.',
          'Indexadores agora podem ser declarados em blocos extension, e break e continue aceitam um rótulo, como continue outer;, para controlar laços aninhados sem variável de controle nem goto.',
        ],
      },
      {
        heading: 'Segurança de memória, em preview',
        paragraphs: [
          'Começa um trabalho de várias versões para ligar o contexto unsafe às operações que realmente acessam memória não gerenciada, e não aos tipos ponteiro. Em preview, declarar um ponteiro ou usar fixed deixa de exigir unsafe, mas ler o conteúdo apontado continua exigindo. Por ser preview, a regra ainda pode mudar.',
        ],
      },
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
    article: [
      {
        heading: 'OpenAPI 3.2 como padrão',
        paragraphs: [
          'O documento OpenAPI que o ASP.NET Core gera para a sua API passa a usar a versão 3.2 da especificação. Quem tem ferramentas que só entendem a 3.1 pode manter a versão anterior configurando OpenApiVersion no AddOpenApi.',
          'A atualização vem de uma nova versão da biblioteca Microsoft.OpenApi, que tem mudanças incompatíveis; vale conferir o guia de upgrade dela. O documento também ficou mais fiel: respostas de arquivo aparecem como binário, endpoints [Obsolete] saem como deprecated e Server-Sent Events ganham esquema próprio.',
        ],
      },
      {
        heading: 'Minimal APIs',
        paragraphs: [
          'O novo atributo [ShortCircuit] faz o endpoint responder logo depois do roteamento, sem passar pelo resto do pipeline. É ideal para health checks, que precisam ser rápidos e baratos.',
          'Uma mudança de comportamento merece teste antes do upgrade: os filtros de endpoint agora rodam mesmo quando o binding dos parâmetros falha. Assim um filtro pode ver o erro 400 e devolver uma resposta própria.',
        ],
      },
      {
        heading: 'SignalR e autenticação',
        paragraphs: [
          'Conexões SignalR podem renovar a autenticação sem cair. O servidor habilita isso por hub com EnableAuthenticationRefresh, e os clientes .NET e TypeScript chamam a renovação quando o token está para expirar. Cancelar uma chamada no cliente agora também cancela a execução no servidor.',
          'Requisitos de autorização declarados como atributos passam a funcionar também em hubs SignalR, controllers MVC e componentes Blazor, e não só em endpoints.',
        ],
      },
      {
        heading: 'Observabilidade e validação',
        paragraphs: [
          'O ASP.NET Core passa a gravar os atributos do OpenTelemetry (método, caminho, status da resposta) direto na atividade HTTP. Basta assinar a fonte Microsoft.AspNetCore, sem pacote de instrumentação extra.',
          'A validação de minimal APIs pode ser assíncrona, com AsyncValidationAttribute ou IAsyncValidatableObject, útil para conferir algo no banco. As mensagens podem ser traduzidas com AddLocalization.',
        ],
      },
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
    article: [
      {
        heading: 'Uma versão ainda em desenvolvimento',
        paragraphs: [
          'O EF Core 11 é a próxima versão do ORM da Microsoft e roda só no .NET 11. A documentação oficial ainda o descreve como em desenvolvimento, então os recursos abaixo podem mudar até o lançamento.',
        ],
      },
      {
        heading: 'SQL mais enxuto',
        paragraphs: [
          'Ao carregar relações com Include, o EF às vezes gerava joins que não eram necessários. Agora eles saem da consulta, e chaves redundantes deixam o ORDER BY. Nos testes publicados, isso rendeu 29% de ganho num cenário com split query e 22% numa consulta única.',
          'Casts desnecessários também foram removidos do SQL, o que permite ao banco usar os índices da coluna. FullJoin vira FULL JOIN, e MaxBy e MinBy passam a ser traduzidos para SQL.',
        ],
      },
      {
        heading: 'Busca vetorial no SQL Server',
        paragraphs: [
          'Para busca semântica com IA, o EF Core 11 cria índices vetoriais nas migrations e faz buscas aproximadas por similaridade. No SQL Server esse recurso ainda é experimental, e a API do EF pode mudar.',
          'Uma melhoria imediata: colunas de vetor não são mais carregadas por padrão ao ler entidades. Nos benchmarks, isso deixou a leitura cerca de 9 vezes mais rápida localmente e 22 vezes num Azure SQL remoto.',
        ],
      },
      {
        heading: 'Migrations e linha de comando',
        paragraphs: [
          'Com dotnet ef database update NomeDaMigration --add, a migration é criada, compilada e aplicada em um só passo, e os arquivos continuam salvos no projeto. As opções padrão do CLI podem ficar em .config/dotnet-ef.json, para não repetir --project e --startup-project.',
          'O UseSqlServer passa a assumir o nível de compatibilidade 160 (SQL Server 2022), o que libera traduções como LEAST e GREATEST. Quem usa uma versão mais antiga do SQL Server deve informar o nível certo.',
        ],
      },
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
    topics: ['LLMs', 'Claude Code'],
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
    article: [
      {
        heading: 'O que foi lançado',
        paragraphs: [
          'A Anthropic lançou o Claude Fable 5.2 e o Claude Mythos 5.2, voltados a trabalho técnico difícil: programação, raciocínio e visão. Os dois são o mesmo modelo por baixo. O Fable tem proteções mais fortes em cibersegurança e biologia e está disponível para todos; o Mythos é restrito a organizações verificadas.',
          'Na API, o identificador é claude-fable-5-2. Segundo quem testou, as respostas saem até 30% mais rápido que na versão 5.1.',
        ],
      },
      {
        heading: 'Quando usar',
        paragraphs: [
          'A própria Anthropic recomenda começar a maior parte do trabalho de código e conhecimento pelo Claude Opus 5.5 e subir para o Fable nas tarefas mais ambiciosas e abertas. Para tarefas simples, os modelos menores (Sonnet 5.5 e Haiku 5.5) bastam.',
          'O Fable também pode trabalhar em equipe com modelos menores: como orientador, ou como orquestrador que divide o trabalho e delega as partes simples.',
        ],
      },
      {
        heading: 'Preço e modo rápido',
        paragraphs: [
          'O preço padrão é de US$ 8 por milhão de tokens de entrada e US$ 40 por milhão de saída. Há um modo rápido opcional, até 2,5 vezes mais veloz na geração, que custa o dobro (US$ 16 e US$ 80). Ele está disponível no Claude Code, na API e em parceiros de nuvem.',
        ],
      },
      {
        heading: 'Desempenho e segurança',
        paragraphs: [
          'Nos benchmarks divulgados pela Anthropic, o Fable 5.2 supera o Opus 5.5 em programação, como 69,9% contra 62,3% no FrontierSWE v2. São números da própria empresa.',
          'Do lado da segurança, a Anthropic avalia como baixo o risco de desalinhamento grave, e o Fable 5.2 aciona cerca de 55% menos bloqueios de segurança que a versão 5.1. Instituições externas, como o UK AI Security Institute, participaram dos testes.',
        ],
      },
      {
        heading: 'Onde está disponível',
        paragraphs: [
          'O Fable 5.2 está em todas as plataformas da Anthropic e também na AWS, no Google Cloud e no Microsoft Azure. Nos planos pagos elegíveis, os assinantes recebem uso extra do Fable.',
        ],
      },
    ],
    source: { name: 'Anthropic', url: 'https://www.anthropic.com/claude-fable-and-mythos-5-2' },
  },
  {
    id: 'agent-skills-aaif',
    title: 'Agent Skills vira padrão aberto na Linux Foundation',
    category: 'Inteligência Artificial',
    topics: ['Agentes de IA', 'Claude Code'],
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
    article: [
      {
        heading: 'O que é uma skill',
        paragraphs: [
          'Modelos de IA sabem muita coisa em geral, mas não conhecem o jeito específico de cada empresa fazer as coisas. Uma skill resolve isso: é uma pasta com um arquivo SKILL.md que explica, passo a passo, como fazer uma tarefa, e pode trazer scripts e material de referência junto.',
          'O agente carrega a skill quando a tarefa pede. É como escrever o procedimento uma vez e ter um colega que o segue sempre igual.',
        ],
      },
      {
        heading: 'De recurso do Claude Code a padrão do mercado',
        paragraphs: [
          'As skills nasceram no Claude Code. Depois do lançamento, em outubro de 2025, desenvolvedores publicaram milhares delas e criaram adaptadores para outras ferramentas. Em dezembro de 2025, a Anthropic publicou o formato como padrão aberto.',
          'Hoje mais de 70 plataformas de agentes o suportam, entre elas ChatGPT, Cursor, GitHub Copilot e VS Code. Segundo a Anthropic, já são 1 milhão de skills publicadas e quase 280 milhões de instalações.',
        ],
      },
      {
        heading: 'A doação para a Linux Foundation',
        paragraphs: [
          'A Anthropic doou o padrão para a Agentic AI Foundation (AAIF), que fica dentro da Linux Foundation e é a mesma casa do Model Context Protocol (MCP). Vão junto o nome, o logo, a organização no GitHub e o domínio agentskills.io.',
          'A manutenção fica com engenheiros de várias empresas, como Anthropic, Google e OpenAI, atuando como indivíduos. Qualquer pessoa pode usar o padrão ou contribuir sem fazer parte da fundação.',
        ],
      },
      {
        heading: 'Próximos passos',
        paragraphs: [
          'O roteiro inicial prevê versões numeradas da especificação, um processo formal para propor mudanças e orientações de segurança para quem escreve e instala skills. Ainda não há datas para esses itens.',
        ],
      },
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
    article: [
      {
        heading: 'Mensagens agendadas sem plugin',
        paragraphs: [
          'Às vezes uma mensagem só deve ser processada mais tarde: um lembrete para amanhã às 9h ou uma cobrança no vencimento. Na versão 4.4, as quorum queues do RabbitMQ open source fazem isso de forma nativa.',
          'O produtor informa a hora de entrega na anotação x-opt-delivery-time, com um timestamp em milissegundos. A mensagem é gravada e replicada na hora, e o produtor recebe a confirmação, mas os consumidores só a recebem no horário marcado. Não precisa de plugin, tipo de exchange ou argumento de fila, e o painel de gestão mostra quantas mensagens estão aguardando.',
        ],
      },
      {
        heading: 'Adiar para processar depois',
        paragraphs: [
          'Um consumidor que ainda não pode tratar uma mensagem, por exemplo porque depende de outra que não chegou, pode adiá-la com um token próprio e um prazo. Depois, qualquer consumidor busca a mensagem informando o token, e ela chega na frente das demais.',
          'Isso ajuda a montar o padrão Resequencer, que recoloca mensagens na ordem certa. O prazo garante que nenhuma mensagem fique esquecida.',
        ],
      },
      {
        heading: 'Resiliência e segurança',
        paragraphs: [
          'As réplicas de uma quorum queue podem ser distribuídas por zona de disponibilidade. Cada nó informa sua zona por uma tag, e o RabbitMQ espalha as réplicas para que a fila continue funcionando se uma zona inteira cair.',
          'Com Erlang/OTP 29, o TLS 1.3 passa a preferir uma troca de chaves híbrida pós-quântica (x25519mlkem768), que protege o tráfego contra ataques futuros de computadores quânticos. Para isso, o Erlang precisa usar o OpenSSL 3.5 ou mais novo.',
        ],
      },
      {
        heading: 'Outras melhorias',
        paragraphs: [
          'O plugin de STOMP agora conversa direto com filas e exchanges, com menos processos e menos memória por conexão. No AMQP 1.0, um mesmo container ID só pode ter uma conexão por virtual host no cluster.',
        ],
      },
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
    article: [
      {
        heading: 'SCIM: cadastros sincronizados sem script',
        paragraphs: [
          'Empresas costumam ter usuários em vários sistemas. O SCIM é o padrão para criar, atualizar e remover usuários e grupos automaticamente entre eles. No Keycloak 26.8, a API SCIM passou a ser suportada oficialmente, com melhor desempenho em bases grandes e respeito às permissões de administração.',
        ],
      },
      {
        heading: 'Delegação para agentes de IA',
        paragraphs: [
          'Quando um agente de IA ou uma automação precisa agir em nome de alguém, o ideal é que receba só as permissões necessárias e que fique registrado quem delegou. A nova delegação por token exchange, em preview, faz isso: o usuário delega acesso a um cliente, e o token gerado traz uma claim act que identifica quem está agindo.',
          'A delegação não dá acesso à API de administração, e quem pode delegar é controlado pelas permissões detalhadas (FGAP V2).',
        ],
      },
      {
        heading: 'Multi-cluster sem Infinispan externo',
        paragraphs: [
          'Para rodar o Keycloak em mais de um data center, antes era preciso um cluster Infinispan separado. O modo stateless, agora suportado, guarda as sessões no próprio banco de dados. Ele vem desligado e é ativado com --features=stateless, e o modo multi-site antigo foi descontinuado.',
        ],
      },
      {
        heading: 'Credenciais verificáveis e banco de dados',
        paragraphs: [
          'A emissão de credenciais verificáveis (OID4VCI), usada em carteiras digitais, passou de experimental para preview. O Keycloak também pode verificar credenciais apresentadas por uma carteira (OID4VP), ainda em fase experimental.',
          'Índices de banco que ficaram para trás no upgrade passam a ser criados em segundo plano depois da inicialização, no PostgreSQL, Oracle, MySQL/MariaDB e SQL Server.',
        ],
      },
      {
        heading: 'Antes de atualizar',
        paragraphs: [
          'As falhas de login passam a ser gravadas no banco por padrão, e o token exchange padrão recusa tokens que já trazem claims de delegação. Quem tem tema de login customizado deve conferir as mudanças nos botões de provedores de identidade. O guia oficial de upgrade traz a lista completa.',
        ],
      },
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
    article: [
      {
        heading: 'Animações de tela com ViewTransition',
        paragraphs: [
          'O componente <ViewTransition> saiu do experimental. Ele usa a View Transition API do navegador para animar elementos que entram, saem, mudam de tamanho ou trocam de lugar na tela. O padrão é um cross-fade, que pode ser trocado por classes CSS ou pelos eventos onEnter, onExit, onShare e onUpdate.',
          'Só atualizações marcadas como transição animam: as feitas dentro de startTransition, a troca de um fallback de Suspense pelo conteúdo e as atualizações de useDeferredValue. Atualizações urgentes, como digitar num campo, aparecem na hora.',
        ],
      },
      {
        heading: 'Uma animação para cada motivo',
        paragraphs: [
          'Com addTransitionType você diz por que a transição aconteceu. Num carrossel, por exemplo, “próximo” pode deslizar da direita e “anterior” da esquerda, usando a mesma atualização de estado. O React também repassa esse tipo ao navegador, então dá para escrever o CSS com :active-view-transition-type(...).',
        ],
      },
      {
        heading: 'Ref em Fragment',
        paragraphs: [
          'Um <Fragment> agora aceita ref. Com ela você trata um grupo de elementos irmãos como um bloco, para adicionar eventos, focar o primeiro ou o último, observar a visibilidade ou rolar até ele, sem precisar de uma <div> extra que só serviria para isso.',
        ],
      },
      {
        heading: 'Componentes só do navegador',
        paragraphs: [
          'Componentes que dependem de APIs do navegador podem chamar use(browser()). No servidor, o componente suspende e o HTML sai com o fallback do Suspense mais próximo; no navegador, ele renderiza normalmente. Isso substitui o truque de guardar um estado “montado” num useEffect ou testar typeof window.',
        ],
      },
      {
        heading: 'Segurança e correções',
        paragraphs: [
          'O React parou de converter valores em texto antes de passá-los ao DOM. Assim, políticas de Trusted Types, que reforçam a proteção contra XSS, funcionam como esperado.',
          'Transições agora rodam de forma independente, então uma transição lenta não segura as outras, e o useDeferredValue não fica mais preso num valor antigo.',
        ],
      },
    ],
    source: { name: 'Blog do React', url: 'https://react.dev/blog/2026/09/09/react-19-3' },
  },
  {
    id: 'mcp-2026-07-28',
    title: 'MCP 2026-07-28: o protocolo de ferramentas para IA ficou stateless',
    category: 'Inteligência Artificial',
    topics: ['Model Context Protocol (MCP)', 'Agentes de IA'],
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
    article: [
      {
        heading: 'O que é o MCP',
        paragraphs: [
          'O Model Context Protocol (MCP) é o padrão aberto que conecta modelos de IA a ferramentas e dados: um servidor MCP expõe funções, como consultar um banco ou abrir um chamado, e o cliente de IA pode chamá-las. A versão 2026-07-28 da especificação muda o protocolo por dentro.',
        ],
      },
      {
        heading: 'Sem sessão: cada chamada se basta',
        paragraphs: [
          'Antes, cliente e servidor começavam com um aperto de mão (initialize) e mantinham um ID de sessão. Isso saiu. Cada requisição traz a versão do protocolo, a identidade do cliente e suas capacidades.',
          'Na prática, qualquer instância do servidor pode atender qualquer chamada, então dá para rodar MCP em serverless ou atrás de um balanceador de carga sem armazenamento compartilhado. Quem precisa guardar estado deve devolver um identificador pela ferramenta e recebê-lo de volta como argumento.',
          'As requisições HTTP também passam a trazer os cabeçalhos Mcp-Method e Mcp-Name, para que gateways e firewalls roteiem e meçam o tráfego sem abrir o corpo da mensagem.',
        ],
      },
      {
        heading: 'Autorização mais segura',
        paragraphs: [
          'O cliente agora precisa validar o parâmetro iss devolvido pelo servidor de autorização antes de trocar o código pelo token, o que fecha uma brecha de confusão entre emissores. O registro dinâmico de clientes foi descontinuado em favor dos Client ID Metadata Documents (CIMD).',
        ],
      },
      {
        heading: 'Cache, extensões e o que foi descontinuado',
        paragraphs: [
          'As listagens de ferramentas, prompts e recursos informam por quanto tempo podem ficar em cache (ttlMs e cacheScope) e vêm sempre na mesma ordem. Tasks e MCP Apps viraram extensões oficiais, fora do núcleo do protocolo.',
          'Roots, Sampling e Logging foram descontinuados, assim como o transporte HTTP+SSE antigo. Eles continuam funcionando por pelo menos 12 meses, mas não devem ser usados em projetos novos.',
        ],
      },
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
    article: [
      {
        heading: 'Um compilador nativo',
        paragraphs: [
          'O compilador do TypeScript sempre foi escrito no próprio TypeScript e rodava sobre JavaScript. Na versão 7.0 ele foi portado para Go, uma linguagem compilada. A equipe manteve a mesma estrutura e lógica do código original para que os dois compiladores deem os mesmos resultados.',
        ],
      },
      {
        heading: 'Quanto ficou mais rápido',
        paragraphs: [
          'A Microsoft relata builds completos de 8 a 12 vezes mais rápidos. No código do VS Code, o build caiu de 125,7 segundos para 10,6 segundos, e a memória usada nos projetos testados caiu entre 6% e 26%. No editor, o primeiro erro de um arquivo do VS Code aparece em menos de 1,3 segundo, contra cerca de 17,5 antes.',
          'Parte do ganho vem do paralelismo: leitura, checagem de tipos e geração de código rodam ao mesmo tempo, com 4 workers de checagem por padrão, ajustáveis com a opção experimental --checkers.',
        ],
      },
      {
        heading: 'O que muda no seu projeto',
        paragraphs: [
          'A instalação é a mesma de sempre: npm install -D typescript. Mas alguns padrões mudaram: strict passa a vir ligado e module passa a ser esnext. Opções que já estavam descontinuadas no 6.0 agora geram erro, como target es5, baseUrl e moduleResolution node.',
          'A boa notícia: código que compila sem avisos no TypeScript 6.0 deve compilar do mesmo jeito no 7.0.',
        ],
      },
      {
        heading: 'O que ainda falta',
        paragraphs: [
          'O 7.0 ainda não tem API programática; ela está prevista para a 7.1, sem data. Por isso, ferramentas que embutem o TypeScript, como a checagem de templates do Angular e plugins de Vue, Svelte e Astro, continuam no 6.0 por enquanto.',
          'Para usar as duas versões lado a lado, existe o pacote @typescript/typescript6, que traz o comando tsc6 e a API do 6.0.',
        ],
      },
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
    article: [
      {
        heading: 'OpenUI5 e SAPUI5',
        paragraphs: [
          'O OpenUI5 é a base open source do SAPUI5, o framework que a SAP usa para construir os apps Fiori. Por isso, o que muda no OpenUI5 costuma aparecer também nas telas que usuários de SAP usam no dia a dia. A versão 1.149, liberada em 11 de junho de 2026, traz melhorias pontuais em controles.',
        ],
      },
      {
        heading: 'Calendário com compromissos recorrentes',
        paragraphs: [
          'O sap.m.SinglePlanningCalendar já aceitava recorrência para horários fora do expediente. Agora os próprios compromissos podem se repetir: diariamente, semanalmente, mensalmente ou num padrão personalizado. Uma reunião semanal às segundas, às 11h, ou uma daily às 10h em todo dia útil passam a ser um único compromisso recorrente.',
        ],
      },
      {
        heading: 'Depuração pelo console',
        paragraphs: [
          'O console do navegador ganha um objeto global ui5 para inspecionar módulos, controles e detalhes internos do framework enquanto o app roda. A SAP avisa que essas ferramentas são experimentais e podem mudar ou sair em versões futuras, então servem para investigar, não para usar no código do app.',
        ],
      },
      {
        heading: 'Ajustes em controles',
        paragraphs: [
          'O NavigationListItem, usado no menu lateral, ganha tags como Beta, Novo, um contador de pendências ou Crítico. Elas aparecem com o menu aberto e somem quando ele está recolhido.',
          'O MultiComboBox limpa o texto inválido ou incompleto quando o campo perde o foco, sem mexer nos itens já selecionados. No Tokenizer, a tecla Esc desmarca todos os tokens, como já acontecia no MultiInput.',
        ],
      },
      {
        heading: 'Descontinuado',
        paragraphs: [
          'O sap.m.ActionSheet foi descontinuado. A orientação é usar sap.m.Menu com sap.m.MenuItem em telas novas e planejar a troca nas existentes.',
        ],
      },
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
    article: [
      {
        heading: 'O que é uma versão LTS',
        paragraphs: [
          'O MySQL tem dois tipos de versão. As de inovação trazem recursos novos com frequência e têm suporte curto. As LTS (Long-Term Support) mantêm um conjunto estável de recursos por mais tempo, o que combina com sistemas de produção que não querem atualizar a cada poucos meses.',
          'O MySQL 9.7.0 LTS foi anunciado em 21 de abril de 2026 e abre a linha 9.7.x. Pela política da Oracle citada no anúncio, uma série LTS tem cinco anos de suporte Premier e mais três de suporte estendido.',
        ],
      },
      {
        heading: 'Recursos que chegaram à edição Community',
        paragraphs: [
          'A Oracle levou para a edição gratuita vários recursos que antes eram só da Enterprise: métricas do applier de replicação, estatísticas de controle de fluxo do Group Replication, o gerenciador de recursos e a eleição de primário do Group Replication, e telemetria.',
          'A edição Community também ganha o Hypergraph Optimizer, um otimizador de consultas mais moderno, e passa a aceitar INSERT, UPDATE e DELETE em JSON Duality Views, que mostram dados relacionais como documentos JSON. O mascaramento dinâmico de dados continua exclusivo da Enterprise.',
        ],
      },
      {
        heading: 'Como planejar o upgrade',
        paragraphs: [
          'A recomendação do anúncio é começar pelo inventário: saber quais versões do MySQL estão rodando, escolher poucos sistemas para migrar primeiro, validar a compatibilidade, testar a aplicação e montar um plano que possa ser repetido. O MySQL Shell Upgrade Checker ajuda a encontrar o que precisa de ajuste antes da troca.',
        ],
      },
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
    article: [
      {
        heading: 'O que são signals',
        paragraphs: [
          'Signals são a forma moderna de o Angular saber o que mudou na tela. Um signal guarda um valor e avisa quem depende dele quando esse valor muda, para que só aquela parte da interface seja atualizada. Nas últimas versões, o Angular vem reconstruindo suas APIs em cima desse modelo.',
        ],
      },
      {
        heading: 'O que ficou estável na v22',
        paragraphs: [
          'Na v22, três peças dessa abordagem saem do experimental e passam a ser estáveis: Signal Forms, formulários construídos sobre signals; Asynchronous Signals, para lidar com dados que chegam de forma assíncrona; e Angular Aria, voltado à acessibilidade.',
          'Estável quer dizer que essas APIs podem ir para produção sem o risco de mudanças incompatíveis a cada versão.',
        ],
      },
      {
        heading: 'Outras melhorias',
        paragraphs: [
          'O anúncio cita melhorias nos templates para deixar o código mais claro, ajustes de desempenho, sintaxe e tipagem nas APIs do core e suporte atualizado para quem desenvolve com ferramentas de IA, como o servidor MCP do Angular CLI e Agent Skills.',
          'A página oficial do evento é um resumo. Os detalhes de cada mudança, as quebras de compatibilidade e o passo a passo para atualizar da v21 para a v22 ficam no guia de atualização e no changelog do Angular.',
        ],
      },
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
    article: [
      {
        heading: 'A “empresa autônoma”',
        paragraphs: [
          'No SAP Sapphire 2026, em Orlando, a SAP apresentou a ideia de Autonomous Enterprise: pessoas e agentes de IA trabalhando juntos nos processos centrais do negócio. Para o CEO Christian Klein, em processos críticos “quase certo” não basta, e por isso os agentes precisam estar ancorados nos dados, processos e regras de governança da empresa.',
        ],
      },
      {
        heading: 'SAP Business AI Platform',
        paragraphs: [
          'A nova plataforma junta a SAP BTP, o SAP Business Data Cloud e o SAP Business AI num ambiente governado. No centro está o SAP Knowledge Graph, um mapa das entidades, processos e relações do ambiente SAP de cada cliente, que dá contexto aos agentes.',
          'O Joule Studio é a ferramenta para criar agentes, aplicações e fluxos com agentes, tanto sem código quanto com código, inclusive usando frameworks de IA de terceiros.',
        ],
      },
      {
        heading: 'Assistentes e agentes Joule',
        paragraphs: [
          'A SAP vai colocar mais de 50 assistentes Joule em finanças, supply chain, compras, RH e atendimento. Cada assistente coordena parte de mais de 200 agentes especializados. O exemplo dado é o assistente de fechamento contábil, que segundo a SAP pode reduzir o fechamento de semanas para dias, automatizando lançamentos, conciliações e correções.',
          'Entre os modelos que vão mover os agentes Joule de RH, compras e supply chain está o Claude, da Anthropic.',
        ],
      },
      {
        heading: 'Para clientes e para migrações',
        paragraphs: [
          'Clientes RISE with SAP terão três assistentes Joule ativados no primeiro ano. A SAP também anunciou ferramentas de migração com agentes, que segundo ela reduzem em mais de 35% o esforço de migrar o ERP, automatizando análise do sistema, ajuste de código, configuração e testes. Esse número é da própria SAP.',
          'O comunicado não traz datas de disponibilidade geral nem preços da plataforma, então vale acompanhar os próximos anúncios antes de planejar o uso.',
        ],
      },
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
    article: [
      {
        heading: 'Retry com atraso, direto na fila',
        paragraphs: [
          'Quando o processamento de uma mensagem falha, o comum é tentar de novo depois de um tempo, já que o erro pode ser passageiro. Até aqui, isso exigia montar filas auxiliares com TTL e dead-letter. Na 4.3, a quorum queue faz isso sozinha.',
          'Você define o tipo de retry (todas as devoluções, só as devolvidas ou só as falhas) e um atraso mínimo e máximo em milissegundos. O atraso cresce a cada tentativa até o máximo: com mínimo de 30 segundos e máximo de 120, as novas entregas esperam 30, 60, 90 e depois 120 segundos.',
        ],
      },
      {
        heading: 'Prioridades de verdade',
        paragraphs: [
          'Da versão 4.0 à 4.2, as quorum queues tinham só dois níveis de prioridade, entregues numa proporção aproximada de 2 para 1. Agora são 32 níveis estritos: uma mensagem de prioridade maior sempre sai antes de uma menor. O painel de gestão mostra quantas mensagens há em cada prioridade.',
        ],
      },
      {
        heading: 'Adeus Mnesia, o upgrade pede atenção',
        paragraphs: [
          'O RabbitMQ guarda os metadados do cluster (filas, exchanges, usuários) num banco interno. O antigo Mnesia foi removido, e o Khepri, baseado no algoritmo Raft, passa a ser o único. Junto saíram as estratégias de partição pause_minority, pause_if_all_down e autoheal.',
          'A recomendação oficial é habilitar a feature flag khepri_db antes de atualizar para a 4.3. Se isso não for feito, o nó migra os metadados do Mnesia para o Khepri durante a inicialização.',
        ],
      },
      {
        heading: 'Outras melhorias',
        paragraphs: [
          'Devoluções que não são falha não contam mais para o limite de mensagens problemáticas, o timeout de consumidor passou a ser tratado pela própria fila (30 minutos por padrão) e o custo de memória por mensagem caiu pela metade para mensagens de até 32 KiB.',
        ],
      },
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
    article: [
      {
        heading: 'A versão “Haru”',
        paragraphs: [
          'O Kubernetes v1.36 foi batizado de Haru, palavra japonesa ligada à primavera, ao céu limpo e a algo distante. A versão trouxe 70 melhorias: 18 se tornaram estáveis, 25 entraram em beta e 25 em alpha.',
        ],
      },
      {
        heading: 'User namespaces: root no container sem ser root no servidor',
        paragraphs: [
          'Um processo que roda como root dentro de um container é, por padrão, o mesmo root do servidor. Se alguém conseguir escapar do container, chega ao nó com poder total. Com user namespaces, os IDs de usuário do pod são mapeados para outros IDs no servidor, e o root do container vira um usuário sem privilégios fora dele.',
          'O recurso chegou ao estável (GA) na v1.36. Ele é ativado por pod, com hostUsers: false na especificação. É uma camada extra de defesa que limita o estrago de uma falha de segurança.',
        ],
      },
      {
        heading: 'Outros destaques',
        paragraphs: [
          'Também ficaram estáveis as métricas de PSI, que mostram quanto tempo os processos esperam por CPU, memória ou disco, os snapshots em grupo de volumes, a validação declarativa da API e a autorização mais granular na API do kubelet.',
          'Em beta, o ajuste de recursos no nível do pod sem reiniciar e a mudança de recursos em Jobs suspensos.',
        ],
      },
      {
        heading: 'Service ExternalIPs descontinuado',
        paragraphs: [
          'O campo ExternalIPs de Services foi descontinuado e terá remoção futura. Se algum serviço do seu cluster usa esse campo, vale levantar onde está e planejar a troca seguindo o post oficial do Kubernetes sobre a descontinuação.',
        ],
      },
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
    article: [
      {
        heading: 'Streams sem mensagem duplicada',
        paragraphs: [
          'Imagine que um produtor grava uma mensagem num stream do Redis com XADD, mas a conexão cai antes de a resposta chegar. Sem saber se deu certo, ele envia de novo, e a mesma mensagem entra duas vezes.',
          'O Redis 8.6 resolve isso com produção idempotente. Com IDMP, o produtor manda um identificador próprio e um ID por mensagem (um contador ou UUID, por exemplo). Se o Redis já viu esse par há pouco tempo, ignora a repetição e devolve o ID da entrada original. Com IDMPAUTO, o Redis calcula o ID a partir do conteúdo, o que não serve quando mensagens iguais podem ser legítimas. O tempo e a quantidade de IDs guardados são configuráveis.',
        ],
      },
      {
        heading: 'Eviction por modificação (LRM)',
        paragraphs: [
          'Quando a memória enche, o Redis descarta chaves segundo uma política. No LRU, qualquer leitura conta como uso. As novas políticas volatile-lrm e allkeys-lrm só contam as escritas. Assim, dados muito lidos mas que não mudam há tempo, como respostas antigas em cache, podem ser descartados.',
        ],
      },
      {
        heading: 'Achar chaves quentes e autenticar por certificado',
        paragraphs: [
          'O comando HOTKEYS mostra as chaves que mais consomem CPU ou rede, um problema que mover slots entre nós não resolve. Os resultados são aproximados, por amostragem.',
          'Com mTLS, o certificado do cliente pode virar a credencial: com tls-auth-clients-user CN, o nome do certificado é associado a um usuário da ACL e o cliente não precisa mais enviar AUTH.',
        ],
      },
      {
        heading: 'Desempenho',
        paragraphs: [
          'Segundo o Redis, o throughput num cenário de cache é mais de 5 vezes o do Redis 7.2. Em relação ao 8.4, a latência caiu até 35% em sorted sets, e a memória usada caiu até 16,7% em hashes e 30,5% em sorted sets. São números divulgados pela empresa.',
        ],
      },
    ],
    source: {
      name: 'Blog do Redis',
      url: 'https://redis.io/blog/announcing-redis-86-performance-improvements-streams/',
    },
  },
];
