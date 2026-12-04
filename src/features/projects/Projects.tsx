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
  stack: [".NET 10", "PostgreSQL", "RabbitMQ", "Wolverine", "Outbox e Saga", "OpenTelemetry", "Testes de caos"],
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
