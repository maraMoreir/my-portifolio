import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Container, Section } from "../../shared/components/Layout";
import { BlackHole } from "./BlackHole";
import { IconTile } from "../../shared/components/IconTile";
import {
  Activity,
  CloudUpload,
  FileText,
  FlaskConical,
  Gauge,
  KeyRound,
  Layers,
  MessagesSquare,
  Network,
} from "lucide-react";

// `main` already offsets the fixed header (64px). The scroll margin makes
// "Sobre" land on the very top of the page instead of under the menu.
const HeroContainer = styled(Section)`
  min-height: auto;
  /* Room for the black hole that hangs from the top of the page. */
  padding-top: clamp(110px, 11vw, 160px);
  scroll-margin-top: 64px;
  display: flex;
  align-items: flex-start;
  position: relative;
  overflow: hidden;
`;

// Two columns on desktop: her text on the left, the areas on the right.
// Stacked (text first) on tablets and phones.
const AboutLayout = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.xl};
  align-items: stretch;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

// Glass card holding the bio, in the same style as the area cards.
const HeroContent = styled(motion.div)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  text-align: left;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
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

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    text-align: center;
  }
`;

const Name = styled(motion.h1)`
  font-size: clamp(2.25rem, 4vw, 3.25rem);
  line-height: 1.1;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Role = styled(motion.p)`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.glow};

  /* One line on desktop; it may wrap only on narrow screens. */
  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    white-space: nowrap;
  }
`;

const HeroHeading = styled.div`
  position: relative;
  z-index: 1;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    text-align: center;
  }
`;

// Bio text inside the glass card, a bit smaller than before.
const Description = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: rgba(236, 232, 245, 0.88);
  line-height: 1.55;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.sm};
  }
`;

const InterestsGrid = styled.ul`
  position: relative;
  z-index: 1;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

const InterestCard = styled(motion.li)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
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

  /* An odd last card spans both columns instead of sitting alone. */
  &:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    justify-content: center;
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
  { icon: Network, title: "Integração de Sistemas" },
  { icon: MessagesSquare, title: "Mensageria" },
  { icon: Layers, title: "Arquitetura Backend" },
  { icon: CloudUpload, title: "Cloud e Deploy Contínuo" },
  { icon: Activity, title: "Observabilidade" },
  { icon: Gauge, title: "Performance e Segurança" },
  { icon: FlaskConical, title: "Testes Automatizados" },
  { icon: KeyRound, title: "Autenticação e Autorização" },
  { icon: FileText, title: "Sistemas Fiscais Eletrônicos" },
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
      <Container>
        <HeroHeading>
          <Name {...fadeUp(0)}>Silmara Moreira</Name>
          <Role {...fadeUp(0.05)}>.NET | ASP.NET Core - Integrações SAP &amp; Soluções Fiscais</Role>
        </HeroHeading>
        {/* The bio card and the areas grid share one row, so both get the same height. */}
        <AboutLayout>
          <HeroContent {...fadeUp(0.1)}>
            <Description>
              Desenvolvo sistemas distribuídos, APIs e integrações corporativas de missão crítica com C# e .NET. Desde 2020, ajudo empresas a conectarem seus processos de negócio por meio de arquiteturas resilientes e da modernização de sistemas legados.
            </Description>
            <Description>
              Atualmente, na Invent Software, atuo no desenvolvimento do módulo de Documentos Fiscais Eletrônicos integrado ao SAP Business One e aos serviços da SEFAZ.
            </Description>
            <Description>
              Antes disso, na Action Consultoria e na Liberty Group IT, participei de projetos complexos de integração com ERP SAP, soluções envolvendo produtos Thomson Reuters, automação de fluxos operacionais e evolução de plataformas legadas.
            </Description>
            <Description>
              Graduada em Análise e Desenvolvimento de Sistemas e pós-graduanda (MBA) em Engenharia de Software com IA, aplico boas práticas de arquitetura para construir soluções escaláveis, sustentáveis e preparadas para regras de negócio complexas.
            </Description>
          </HeroContent>

          <InterestsGrid>
            {interests.map((interest, index) => (
              <InterestCard
                key={interest.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: -4 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 * index }}
              >
                <IconTile icon={interest.icon} size={36} />
                <InterestTitle>{interest.title}</InterestTitle>
              </InterestCard>
            ))}
          </InterestsGrid>
        </AboutLayout>
      </Container>
    </HeroContainer>
  );
};
