import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Container, Section } from '../../shared/components/Layout';
import { SceneVideo } from '../../shared/components/SceneVideo';
import { IconTile } from '../../shared/components/IconTile';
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
} from 'lucide-react';

const AboutContainer = styled(Section)`
  position: relative;
  scroll-margin-top: 64px;
`;

const AboutLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const TextColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const CoreVisual = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 520px;
  aspect-ratio: 1 / 1;
  justify-self: center;
  border-radius: 50%;
  mask-image: radial-gradient(circle at center, #000 52%, transparent 71%);
  -webkit-mask-image: radial-gradient(circle at center, #000 52%, transparent 71%);

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    max-width: 380px;
    order: -1;
  }
`;

const BioCard = styled(motion.div)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  text-align: left;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.01) 40%), rgba(5, 1, 15, 0.45);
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

const Description = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: rgba(236, 232, 245, 0.88);
  line-height: 1.55;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.sm};
  }
`;

const InterestsGrid = styled.ul`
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
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.01) 40%), rgba(5, 1, 15, 0.45);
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

  &:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    justify-content: center;
  }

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
  { icon: Network, title: 'Integração de Sistemas' },
  { icon: MessagesSquare, title: 'Mensageria' },
  { icon: Layers, title: 'Arquitetura Backend' },
  { icon: CloudUpload, title: 'Cloud e Deploy Contínuo' },
  { icon: Activity, title: 'Observabilidade' },
  { icon: Gauge, title: 'Performance e Segurança' },
  { icon: FlaskConical, title: 'Testes Automatizados' },
  { icon: KeyRound, title: 'Autenticação e Autorização' },
  { icon: FileText, title: 'Sistemas Fiscais Eletrônicos' },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, delay },
});

export const About: React.FC = () => {
  return (
    <AboutContainer id="about" aria-label="Sobre">
      <Container>
        <AboutLayout>
          <TextColumn>
            <BioCard {...fadeUp(0.1)}>
              <Description>
                Desenvolvo sistemas distribuídos, APIs e integrações corporativas de missão crítica com C# e .NET. Desde
                2020, ajudo empresas a conectarem seus processos de negócio por meio de arquiteturas resilientes e da
                modernização de sistemas legados.
              </Description>
              <Description>
                Atualmente, atuo no desenvolvimento do módulo de Documentos Fiscais Eletrônicos integrado ao SAP Business
                One e aos serviços da SEFAZ.
              </Description>
              <Description>
                Antes disso, já participei de diversos projetos complexos de integração com ERP SAP, soluções envolvendo
                produtos Thomson Reuters, automação de fluxos operacionais e evolução de plataformas legadas.
              </Description>
              <Description>
                Graduada em Análise e Desenvolvimento de Sistemas e pós-graduanda (MBA) em Engenharia de Software com IA,
                aplico boas práticas de arquitetura para construir soluções escaláveis, sustentáveis e preparadas para
                regras de negócio complexas.
              </Description>
            </BioCard>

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
          </TextColumn>

          <CoreVisual
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1 }}
          >
            <SceneVideo name="/media/scenes/about-core" />
          </CoreVisual>
        </AboutLayout>
      </Container>
    </AboutContainer>
  );
};
