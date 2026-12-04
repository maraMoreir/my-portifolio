import React from "react";
import styled from "styled-components";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";
import { SectionTitle } from "../../shared/components/SectionTitle";
import { FadeInWhenVisible } from "../../shared/animations/FadeInWhenVisible";

const AIContainer = styled(Section)`
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.background} 0%,
    rgba(77, 163, 255, 0.05) 100%
  );
`;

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

const FeatureLink = styled.a`
  display: inline-block;
  margin-top: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.glow};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

interface AIItem {
  icon: string;
  name: string;
  description: string;
  link?: { href: string; label: string };
}

const items: AIItem[] = [
  {
    icon: "🤖",
    name: "Agente de IA com MCP",
    description:
      "Career Agent: agente integrado a uma LLM (Claude) por meio de três servidores MCP (Model Context Protocol), com ferramentas para busca de vagas, cálculo de compatibilidade e preparação de candidaturas com aprovação humana.",
    link: {
      href: "https://github.com/maraMoreir/career-agent",
      label: "Ver o código no GitHub",
    },
  },
  {
    icon: "🧑‍💻",
    name: "Desenvolvimento Assistido por IA",
    description:
      "Uso do Claude Code e de práticas AI First no dia a dia do desenvolvimento, tema que aprofundo no MBA em Engenharia de Software com IA.",
  },
  {
    icon: "📈",
    name: "Relatórios com IA",
    description:
      "Geração automatizada de relatórios com Inteligência Artificial em aplicações de monitoramento industrial e blockchain.",
  },
];

export const AppliedAI: React.FC = () => (
  <AIContainer id="ai">
    <Container>
      <SectionTitle>IA Aplicada</SectionTitle>
      <FadeInWhenVisible delay={0.2}>
        <Grid $columns={3}>
          {items.map((item) => (
            <Card key={item.name} $glass>
              <FeatureIcon>{item.icon}</FeatureIcon>
              <FeatureTitle>{item.name}</FeatureTitle>
              <FeatureDescription>{item.description}</FeatureDescription>
              {item.link && (
                <FeatureLink
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.link.label} →
                </FeatureLink>
              )}
            </Card>
          ))}
        </Grid>
      </FadeInWhenVisible>
    </Container>
  </AIContainer>
);
