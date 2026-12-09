import React from "react";
import styled from "styled-components";
import { Activity, Code, FlaskConical, Layers, Lock, Plug, ShieldCheck, Workflow } from "lucide-react";
import { IconTile } from "../../shared/components/IconTile";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";
import { SectionTitle } from "../../shared/components/SectionTitle";
import { FadeInWhenVisible } from "../../shared/animations/FadeInWhenVisible";

const EngineeringContainer = styled(Section)`
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(77, 163, 255, 0.05) 100%
  );
`;

const FeatureCard = styled(Card)``;

const FeatureIcon = styled(IconTile)`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const FeatureTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.text};
`;

const FeatureDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const features = [
  {
    icon: ShieldCheck,
    name: "Sistemas Resilientes",
    description:
      "Desenvolvimento de aplicações tolerantes a falhas, com estratégias de retry, tratamento de exceções, isolamento de falhas e mecanismos para garantir a continuidade dos processos.",
  },
  {
    icon: Code,
    name: "Código Manutenível",
    description:
      "Desenvolvimento de código modular, testável e organizado, aplicando princípios SOLID, padrões de projeto e boas práticas de engenharia.",
  },
  {
    icon: Layers,
    name: "Arquitetura Desacoplada",
    description:
      "Aplicação de Clean Architecture, DDD e separação de responsabilidades, buscando baixo acoplamento, alta coesão e facilidade de evolução.",
  },
  {
    icon: Activity,
    name: "Observabilidade",
    description:
      "Implementação de logging estruturado, métricas e tracing distribuído para monitoramento, diagnóstico e análise do comportamento das aplicações.",
  },
  {
    icon: Lock,
    name: "Segurança por Design",
    description:
      "Aplicação de práticas de segurança desde a concepção das soluções, incluindo validação de entradas, autenticação, autorização e proteção de APIs.",
  },
  {
    icon: Plug,
    name: "APIs e Integrações",
    description:
      "Desenvolvimento de APIs REST e integrações corporativas, priorizando contratos bem definidos, consistência de dados, desempenho e confiabilidade.",
  },
  {
    icon: Workflow,
    name: "Processamento Assíncrono",
    description:
      "Desenvolvimento de fluxos assíncronos e orientados a eventos com mensageria, utilizando idempotência, retry, Dead Letter Queue (DLQ) e Outbox Pattern para aumentar a confiabilidade da comunicação entre serviços.",
  },
  {
    icon: FlaskConical,
    name: "Testes Automatizados",
    description:
      "Desenvolvimento de testes unitários e de integração para validar comportamentos, reduzir regressões e aumentar a confiabilidade das aplicações.",
  },
];

export const Engineering: React.FC = () => {
  return (
    <EngineeringContainer id="engineering">
      <Container>
        <SectionTitle>Práticas de Engenharia de Software</SectionTitle>

        <FadeInWhenVisible delay={0.2}>
          <Grid $columns={2}>
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                $glass
                // An odd last card spans both columns instead of sitting alone.
                style={features.length % 2 === 1 && index === features.length - 1 ? { gridColumn: "1 / -1" } : undefined}
              >
                <FeatureIcon icon={feature.icon} />
                <FeatureTitle>{feature.name}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureCard>
            ))}
          </Grid>
        </FadeInWhenVisible>
      </Container>
    </EngineeringContainer>
  );
};
