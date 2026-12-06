import React, { lazy, Suspense } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";

const ThreeOrb = lazy(() =>
  import("../../shared/components/ThreeOrb").then((module) => ({
    default: module.ThreeOrb,
  })),
);

const HeroContainer = styled(Section)`
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xl};
  align-items: center;
  width: 100%;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const InterestsSection = styled(motion.div)`
  margin-top: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-top: ${({ theme }) => theme.spacing.lg};
  }
`;

const TextContent = styled.div`
  z-index: 10;
`;

const Headline = styled(motion.h1)`
  font-size: ${({ theme }) => theme.fontSizes.xxxl};
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.text},
    ${({ theme }) => theme.colors.glow}
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
  }
`;

const Description = styled(motion.p)`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.md};
  }
`;

const VisualContent = styled.div`
  position: relative;
  z-index: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    order: -1;
    height: 400px;
  }
`;

const LoadingFallback = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 500px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

const InterestCard = styled(Card)`
  text-align: center;
`;

const InterestIcon = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const InterestTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.text};
`;

const interests = [
  { icon: "🔗", title: "Integração de Sistemas" },
  { icon: "📨", title: "Mensageria" },
  { icon: "🏗️", title: "Arquitetura Backend" },
  { icon: "📄", title: "Sistemas Fiscais Eletrônicos" },
  { icon: "📊", title: "Observabilidade" },
  { icon: "⚡", title: "Performance e Segurança" },
  { icon: "🧪", title: "Testes Automatizados" },
  { icon: "🔐", title: "Autenticação e Autorização" },
  { icon: "☁️", title: "Cloud e Deploy Contínuo" },
  { icon: "🧩", title: "APIs e Microsserviços" },
];

export const Hero: React.FC = () => {
  return (
    <HeroContainer id="hero" aria-label="Hero section">
      <Container $maxWidth="1400px">
        <HeroContent>
          <TextContent>
            <Headline
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              as="h1"
              role="heading"
              aria-level={1}
            >
              Olá, me chamo Silmara!
            </Headline>
            <Description
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Sou formada em Análise e Desenvolvimento de Sistemas e atualmente
              estou cursando MBA em Engenharia de Software com IA. Sou apaixonada
              por tecnologia e por transformar desafios complexos em soluções de
              software sustentáveis, eficientes e escaláveis.
            </Description>
            <Description
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Tenho experiência com desenvolvimento Back-End .NET, sistemas
              distribuídos, integrações corporativas e modernização de sistemas
              legados, atuando na construção de soluções resilientes, arquiteturas
              desacopladas e sistemas preparados para evoluir junto às
              necessidades do negócio.
            </Description>
          </TextContent>

          <VisualContent aria-label="3D visualization">
            <Suspense
              fallback={
                <LoadingFallback>Carregando visualização 3D...</LoadingFallback>
              }
            >
              <ThreeOrb />
            </Suspense>
          </VisualContent>
        </HeroContent>

        <InterestsSection
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Grid $columns={3}>
            {interests.map((interest, index) => (
              <InterestCard key={index} $glass>
                <InterestIcon>{interest.icon}</InterestIcon>
                <InterestTitle>{interest.title}</InterestTitle>
              </InterestCard>
            ))}
          </Grid>
        </InterestsSection>
      </Container>
    </HeroContainer>
  );
};
