import React from "react";
import styled from "styled-components";
import { Container, Section } from "../../shared/components/Layout";
import { Card, Tag } from "../../shared/components/Card";
import { SectionTitle } from "../../shared/components/SectionTitle";
import { FadeInWhenVisible } from "../../shared/animations/FadeInWhenVisible";

const ProjectsContainer = styled(Section)``;

const ProjectCard = styled(Card)`
  max-width: 900px;
  margin: 0 auto;
`;

const Context = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const ProjectTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Summary = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const PointsTitle = styled.h4`
  color: ${({ theme }) => theme.colors.glow};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Points = styled.ul`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  padding-left: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Stack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ProjectLink = styled.a`
  color: ${({ theme }) => theme.colors.glow};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const AdrDetails = styled.details`
  margin-bottom: ${({ theme }) => theme.spacing.md};

  summary {
    cursor: pointer;
    color: ${({ theme }) => theme.colors.glow};
    font-weight: 700;
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
`;

const AdrIntro = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const AdrScroll = styled.div`
  max-height: 420px;
  overflow-y: auto;
  padding-right: ${({ theme }) => theme.spacing.sm};
`;

const AdrGroup = styled.section`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const AdrGroupTitle = styled.h4`
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const AdrList = styled.ol`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const AdrLink = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  line-height: 1.6;

  span {
    color: ${({ theme }) => theme.colors.glow};
    font-weight: 600;
    margin-right: ${({ theme }) => theme.spacing.xs};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const ADR_BASE_URL =
  "https://github.com/maraMoreir/retail-flow/blob/HEAD/docs/ADRs/";

const adrGroups = [
  {
    role: "Arquiteto Corporativo",
    adrs: [
      { number: "0020", title: "PDV multi-ERP, não plataforma de varejo: o ADR que reenquadrou os outros 19", file: "ADR-0020-escopo-pdv-multi-erp.md" },
    ],
  },
  {
    role: "Arquiteto de Soluções",
    adrs: [
      { number: "0002", title: "Poucos processos, não seis serviços: extrair sob pressão, não por antecipação", file: "ADR-0002-quatro-deployables.md" },
      { number: "0005", title: "Store Edge: a loja continua vendendo com o link caído", file: "ADR-0005-store-edge-operacao-offline.md" },
      { number: "0006", title: "Fiscal partido em dois: NFC-e na loja, NF-e e governança na cloud", file: "ADR-0006-fiscal-contexto-isolado.md" },
      { number: "0016", title: "Saga de venda: compensação explícita e um ponto de não retorno", file: "ADR-0016-saga-venda-compensacao.md" },
      { number: "0017", title: "Cancelamento, devolução e troca: três fluxos, não uma venda negativa", file: "ADR-0017-devolucao-troca-cancelamento.md" },
      { number: "0018", title: "Sessão de caixa com conferência cega: o controle que faz o dinheiro bater", file: "ADR-0018-sessao-de-caixa.md" },
      { number: "0021", title: "ERP Connector: anticorrupção para o primeiro cliente não definir o produto", file: "ADR-0021-erp-connector-anticorrupcao.md" },
      { number: "0023", title: "Contrato versionado entre a loja e a cloud: frota não atualiza junto", file: "ADR-0023-contrato-versionado-edge-cloud.md" },
      { number: "0024", title: "Integração com ERP por capacidades: chega de NotSupportedException", file: "ADR-0024-integracao-erp-por-capacidade.md" },
      { number: "0028", title: "Evolução do modelo canônico: o canônico não é a união dos ERPs", file: "ADR-0028-evolucao-do-modelo-canonico.md" },
      { number: "0033", title: "Fechamento do dia: o manifesto que confere o que o trickle perdeu", file: "ADR-0033-fechamento-do-dia.md" },
      { number: "0034", title: "Preço, promoção e imposto resolvidos no balcão, mesmo offline", file: "ADR-0034-resolucao-de-preco-e-imposto-no-balcao.md" },
      { number: "0035", title: "Pagamento na loja: concentrador TEF, dois identificadores e floor limit", file: "ADR-0035-pagamento-tef-floor-limit.md" },
      { number: "0037", title: "Níveis de degradação da loja (proposta)", file: "ADR-0037-niveis-de-degradacao.md" },
    ],
  },
  {
    role: "Arquiteto de Software",
    adrs: [
      { number: "0001", title: "Organize por contexto, não por camada", file: "ADR-0001-modulos-por-contexto.md" },
      { number: "0022", title: "O grafo de dependência entre módulos: quem referencia quem, e por quê", file: "ADR-0022-grafo-de-dependencia-entre-modulos.md" },
      { number: "0029", title: "Fronteiras dentro do servidor da loja: monólito modular, não bola de lama", file: "ADR-0029-fronteiras-internas-do-store-edge.md" },
      { number: "0003", title: "Outbox e inbox: o evento que nunca chegou", file: "ADR-0003-outbox-inbox.md" },
      { number: "0004", title: "Idempotency-Key no PDV: quando o retry é rotina, não exceção", file: "ADR-0004-idempotencia-pdv.md" },
      { number: "0009", title: "Preço não é um campo do produto: regras com vigência, resolvidas no balcão", file: "ADR-0009-pricing-contexto-cache.md" },
      { number: "0030", title: "Estratégia de testes e resiliência: testar o que dói antes de doer", file: "ADR-0030-estrategia-de-testes-e-resiliencia.md" },
    ],
  },
  {
    role: "Arquiteto de Dados & Informação",
    adrs: [
      { number: "0007", title: "Estoque como ledger append-only: nenhum UPDATE de saldo", file: "ADR-0007-estoque-ledger-append-only.md" },
      { number: "0010", title: "Particionar desde o schema inicial: o volume está no que cresce sem parar", file: "ADR-0010-particionamento-retencao.md" },
      { number: "0014", title: "TenantId dormente: a coluna existe, o mecanismo não", file: "ADR-0014-tenantid-dormente.md" },
      { number: "0015", title: "Importação em massa com COPY binário: o gargalo não é CPU", file: "ADR-0015-import-copy-staging.md" },
      { number: "0031", title: "Identidade da transação: data de movimento e sequência por caixa", file: "ADR-0031-identidade-da-transacao.md" },
      { number: "0032", title: "Hierarquia de parâmetro: rede, região, loja e terminal, com vigência", file: "ADR-0032-hierarquia-de-parametro.md" },
      { number: "0012", title: "OpenSearch para busca de catálogo (decisão removida do escopo)", file: "ADR-0012-opensearch-busca-catalogo.md" },
    ],
  },
  {
    role: "Arquiteto de Infraestrutura",
    adrs: [
      { number: "0008", title: "RabbitMQ com quorum queues, sem Kafka: escolhendo o broker pelo padrão de uso", file: "ADR-0008-rabbitmq-sem-kafka.md" },
      { number: "0011", title: "PgBouncer e um pool por workload: o banco cai por conexão antes da CPU", file: "ADR-0011-pgbouncer-isolamento-pools.md" },
      { number: "0013", title: "Telemetria única via OTLP: um clique do trace ao log", file: "ADR-0013-observabilidade-otlp.md" },
      { number: "0025", title: "Atualizando uma frota de servidores de loja: o Edge é um dispositivo gerenciado", file: "ADR-0025-atualizacao-frota-edge.md" },
    ],
  },
  {
    role: "Arquiteto de Segurança",
    adrs: [
      { number: "0019", title: "Certificado A1 nas lojas: enrollment, rotação e revogação", file: "ADR-0019-ciclo-de-vida-certificado-a1.md" },
      { number: "0026", title: "Identidade do servidor da loja: o dispositivo se autentica, não a loja", file: "ADR-0026-identidade-do-edge.md" },
      { number: "0036", title: "Identidade de pessoas e back-office: Keycloak validado no Gateway", file: "ADR-0036-identidade-de-pessoas-keycloak.md" },
      { number: "0027", title: "Dados pessoais numa frota de lojas: LGPD, obrigação fiscal e um SQLite que não pode crescer para sempre", file: "ADR-0027-dados-pessoais-e-retencao.md" },
    ],
  },
];

const adrCount = adrGroups.reduce((total, group) => total + group.adrs.length, 0);

const retailFlow = {
  context: "Projeto pessoal, em desenvolvimento",
  title: "RetailFlow: PDV offline-first para varejo",
  summary:
    "Ponto de venda para redes de varejo brasileiras, que integra com o ERP que o cliente já usa. Foi construído para mostrar como tomo decisões de arquitetura: cada escolha difícil de reverter está registrada em um ADR, com as alternativas descartadas e as consequências.",
  pointsTitle: "O que torna o problema difícil",
  points: [
    "A loja precisa continuar vendendo quando o link cai: um Store Edge local com SQLite, outbox local e faixa de numeração fiscal própria.",
    "A NFC-e precisa ser autorizada antes do cupom; quando a SEFAZ cai, a emissão entra em contingência offline como modo de operação legal.",
    "Precisa falar com qualquer ERP (SAP, Protheus, Sankhya): camada anticorrupção com modelo canônico e adaptadores.",
    "LGPD: CPF guardado só como fingerprint HMAC, consultas auditadas e retenção por categoria de dado.",
  ],
  stack: [".NET 10", "PostgreSQL", "RabbitMQ", "Wolverine", "Outbox transacional", "OpenTelemetry"],
  link: {
    href: "https://github.com/maraMoreir/retail-flow",
    label: "Ler o código e os ADRs no GitHub",
  },
};

export const Projects: React.FC = () => (
  <ProjectsContainer id="projects">
    <Container>
      <SectionTitle>Projetos</SectionTitle>
      <FadeInWhenVisible delay={0.2}>
        <ProjectCard $glass>
          <Context>{retailFlow.context}</Context>
          <ProjectTitle>{retailFlow.title}</ProjectTitle>
          <Summary>{retailFlow.summary}</Summary>
          <PointsTitle>{retailFlow.pointsTitle}</PointsTitle>
          <Points>
            {retailFlow.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </Points>
          <AdrDetails>
            <summary>Decisões de arquitetura ({adrCount} ADRs)</summary>
            <AdrIntro>
              Cada decisão difícil de reverter do RetailFlow está registrada
              em um ADR, com o contexto, as alternativas descartadas e as
              consequências. Organizados pelo papel de arquitetura dono da
              decisão.
            </AdrIntro>
            <AdrScroll>
              {adrGroups.map((group) => (
                <AdrGroup key={group.role}>
                  <AdrGroupTitle>{group.role}</AdrGroupTitle>
                  <AdrList>
                    {group.adrs.map((adr) => (
                      <li key={adr.number}>
                        <AdrLink
                          href={ADR_BASE_URL + adr.file}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>ADR-{adr.number}</span>
                          {adr.title}
                        </AdrLink>
                      </li>
                    ))}
                  </AdrList>
                </AdrGroup>
              ))}
            </AdrScroll>
          </AdrDetails>
          <Stack>
            {retailFlow.stack.map((tech) => (
              <Tag key={tech} translate="no">{tech}</Tag>
            ))}
          </Stack>
          <ProjectLink
            href={retailFlow.link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {retailFlow.link.label} →
          </ProjectLink>
        </ProjectCard>
      </FadeInWhenVisible>
    </Container>
  </ProjectsContainer>
);
