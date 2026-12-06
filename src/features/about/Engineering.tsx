import React from "react";
import styled from "styled-components";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";
import { SectionTitle } from "../../shared/components/SectionTitle";
import { FadeInWhenVisible } from "../../shared/animations/FadeInWhenVisible";

const EngineeringContainer = styled(Section)`
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.background} 0%,
    rgba(77, 163, 255, 0.05) 100%
  );
`;

const FeatureCard = styled(Card)``;

const FeatureIcon = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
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
    icon: "🛡️",
    name: "Sistemas Resilientes",
    description:
      "Desenvolvimento de aplicações preparadas para falhas, utilizando estratégias de retry, tratamento de exceções, isolamento de falhas e processamento confiável.",
  },
  {
    icon: "🔧",
    name: "Código Manutenível",
    description:
      "Desenvolvimento de código modular, testável e organizado, aplicando princípios SOLID, boas práticas e padrões de projeto.",
  },
  {
    icon: "🏗️",
    name: "Arquitetura Desacoplada",
    description:
      "Aplicação de Clean Architecture, DDD e separação de responsabilidades, buscando baixo acoplamento e alta coesão.",
  },
  {
    icon: "📊",
    name: "Observabilidade",
    description:
      "Monitoramento de aplicações por meio de logging estruturado, métricas e tracing distribuído, facilitando diagnóstico e análise de falhas.",
  },
  {
    icon: "🔐",
    name: "Segurança por Design",
    description:
      "Aplicação de práticas de segurança desde a concepção das soluções, incluindo validação de entradas, autenticação, autorização e proteção de APIs.",
  },
  {
    icon: "⚡",
    name: "APIs e Integrações",
    description:
      "Construção de APIs REST e integrações entre sistemas, com foco em contratos bem definidos, consistência, desempenho e confiabilidade.",
  },
  {
    icon: "📨",
    name: "Processamento Assíncrono",
    description:
      "Construção de fluxos assíncronos e orientados a eventos, utilizando mensageria, controle de idempotência, estratégias de retry, DLQ e Outbox Pattern para garantir confiabilidade na comunicação entre serviços.",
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
                <FeatureIcon>{feature.icon}</FeatureIcon>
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
