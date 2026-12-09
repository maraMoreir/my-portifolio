import React from "react";
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";
import { Container, Section } from "../../shared/components/Layout";
import { BlackHole } from "./BlackHole";

// `main` already offsets the fixed header (64px). The scroll margin makes
// "Sobre" land on the very top of the page instead of under the menu.
const HeroContainer = styled(Section)`
  min-height: auto;
  /* Room for the black hole that hangs from the top of the page. */
  padding-top: clamp(150px, 15vw, 220px);
  scroll-margin-top: 64px;
  display: flex;
  align-items: flex-start;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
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

const Description = styled(motion.p)`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  &:first-of-type {
    font-size: ${({ theme }) => theme.fontSizes.xl};
    color: ${({ theme }) => theme.colors.text};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.md};

    &:first-of-type {
      font-size: ${({ theme }) => theme.fontSizes.lg};
    }
  }
`;

// Key phrases in the same purple-to-cyan gradient as the 2023 site.
const Highlight = styled.strong`
  font-weight: 600;
  background: linear-gradient(90deg, #a855f7, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

// A thin glowing "horizon" between the text and the interest areas.
const Horizon = styled(motion.div)`
  position: relative;
  z-index: 1;
  height: 1px;
  max-width: 900px;
  margin: ${({ theme }) => theme.spacing.xl} auto;
  background: linear-gradient(90deg, transparent, #a855f7 30%, #06b6d4 70%, transparent);
  box-shadow: 0 0 16px rgba(168, 85, 247, 0.7);
  transform-origin: center;
`;

const InterestsGrid = styled.ul`
  position: relative;
  z-index: 1;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

const InterestCard = styled(motion.li)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  /* Glass: the menu's dark tone, translucent, with a light sheen on top so
     the stars and nebulas show softly through. */
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.01) 40%),
    rgba(5, 1, 15, 0.45);
  backdrop-filter: blur(3px) saturate(140%);
  -webkit-backdrop-filter: blur(3px) saturate(140%);
  border: 1px solid rgba(179, 136, 255, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 8px 32px rgba(0, 0, 0, 0.35);
  border-radius: ${({ theme }) => theme.radius.md};
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadows.glowStrong};
  }

  /* On phones: two per row, planet above the title. */
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    justify-content: center;
    text-align: center;
    gap: ${({ theme }) => theme.spacing.sm};
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.sm};
  }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

// Each icon sits in a small glowing planet with an orbit ring around it.
const Planet = styled.span`
  position: relative;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  font-size: 1.5rem;
  background: radial-gradient(circle at 35% 30%, rgba(168, 85, 247, 0.45), rgba(5, 1, 15, 0.9) 70%);
  box-shadow:
    0 0 18px rgba(123, 44, 255, 0.45),
    inset 0 0 10px rgba(6, 182, 212, 0.25);

  &::after {
    content: "";
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 1px dashed rgba(179, 136, 255, 0.45);
    animation: ${spin} 14s linear infinite;
  }
`;

const InterestTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.text};
  text-align: left;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.sm};
    text-align: center;
  }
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

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay },
});

export const Hero: React.FC = () => {
  return (
    <HeroContainer id="hero" aria-label="Sobre">
      <BlackHole />
      <Container $maxWidth="1400px">
        <HeroContent>
          <VisuallyHiddenHeading>Silmara Moreira, desenvolvedora Back-End .NET</VisuallyHiddenHeading>
          <Description {...fadeUp(0.1)}>
            Sou formada em <Highlight>Análise e Desenvolvimento de Sistemas</Highlight> e atualmente curso <Highlight>MBA em Engenharia de Software com IA</Highlight>. Sou apaixonada por tecnologia e por desenvolver soluções que resolvam problemas reais, unindo qualidade de código, boas práticas de engenharia e visão de negócio.
          </Description>
          <Description {...fadeUp(0.2)}>
            Tenho experiência em <Highlight>APIs, sistemas distribuídos, integrações corporativas</Highlight> e modernização de sistemas legados. Também trabalho com o ecossistema <Highlight>SAP</Highlight> e soluções voltadas ao processamento de <Highlight>documentos fiscais eletrônicos</Highlight>.
          </Description>
          <Description {...fadeUp(0.3)}>
            Busco desenvolver sistemas bem estruturados, confiáveis e manuteníveis, aplicando princípios de <Highlight>arquitetura de software</Highlight> para construir soluções que acompanhem a evolução e as necessidades do negócio.
          </Description>
        </HeroContent>

        <Horizon
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        />

        <InterestsGrid>
          {interests.map((interest, index) => (
            <InterestCard
              key={interest.title}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 * index }}
            >
              <Planet aria-hidden="true">{interest.icon}</Planet>
              <InterestTitle>{interest.title}</InterestTitle>
            </InterestCard>
          ))}
        </InterestsGrid>
      </Container>
    </HeroContainer>
  );
};
