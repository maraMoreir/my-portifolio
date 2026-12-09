import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";
import { BlackHole } from "./BlackHole";

// `main` already offsets the fixed header (64px), so the hero only adds a
// small gap — no full-screen height pushing the text down. The scroll margin
// makes "Sobre" land on the very top of the page instead of under the menu.
const HeroContainer = styled(Section)`
  min-height: auto;
  /* Room for the black hole that hangs from the top of the page. */
  padding-top: clamp(200px, 22vw, 320px);
  scroll-margin-top: 64px;
  display: flex;
  align-items: flex-start;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 860px;
  margin: 0 auto;
  text-align: center;
`;

const InterestsSection = styled(motion.div)`
  position: relative;
  z-index: 1;
  margin-top: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-top: ${({ theme }) => theme.spacing.lg};
  }
`;

// No visible title on the hero (Silmara asked for only the paragraphs); the
// page still gets an h1 for screen readers and search engines.
const VisuallyHiddenHeading = styled.h1`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;

const Subtitle = styled(motion.p)`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.glow};
  letter-spacing: 0.02em;
  margin-bottom: ${({ theme }) => theme.spacing.md};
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
];

export const Hero: React.FC = () => {
  return (
    <HeroContainer id="hero" aria-label="Hero section">
      <BlackHole />
      <Container $maxWidth="1400px">
        <HeroContent>
          <VisuallyHiddenHeading>Silmara Moreira, desenvolvedora Back-End .NET</VisuallyHiddenHeading>
          <Subtitle
            aria-hidden="true"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Desenvolvedora Back-End .NET
          </Subtitle>
          <Description
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Sou formada em Análise e Desenvolvimento de Sistemas e atualmente curso MBA em Engenharia de Software com IA. Sou apaixonada por tecnologia e por desenvolver soluções que resolvam problemas reais, unindo qualidade de código, boas práticas de engenharia e visão de negócio.
          </Description>
          <Description
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Tenho experiência em APIs, sistemas distribuídos, integrações corporativas e modernização de sistemas legados. Também trabalho com o ecossistema SAP e soluções voltadas ao processamento de documentos fiscais eletrônicos.
          </Description>
          <Description
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Busco desenvolver sistemas bem estruturados, confiáveis e manuteníveis, aplicando princípios de arquitetura de software para construir soluções que acompanhem a evolução e as necessidades do negócio.
          </Description>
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
