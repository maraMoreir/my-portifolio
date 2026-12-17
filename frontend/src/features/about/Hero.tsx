import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Container } from '../../shared/components/Layout';
import { SceneVideo } from '../../shared/components/SceneVideo';
import { useSectionNav } from '../../shared/hooks/useSectionNav';

const HeroSection = styled.section`
  position: relative;
  min-height: max(560px, calc(100svh - 64px));
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  isolation: isolate;
`;

const Background = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to bottom, rgba(5, 1, 15, 0.35) 0%, transparent 18%),
      linear-gradient(to bottom, transparent 45%, rgba(5, 1, 15, 0.78) 78%, ${({ theme }) => theme.colors.background} 100%);
  }

  video {
    object-position: center 30%;
  }
`;

const Content = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  text-align: center;
  padding-bottom: clamp(56px, 9vh, 104px);
`;

const Name = styled.h1`
  font-size: clamp(2.5rem, 6vw, 4.25rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.text};
  text-shadow: 0 4px 32px rgba(5, 1, 15, 0.9);
`;

const Role = styled.p`
  font-size: clamp(1rem, 1.8vw, 1.35rem);
  font-weight: 600;
  color: ${({ theme }) => theme.colors.glow};
  text-shadow: 0 2px 18px rgba(5, 1, 15, 0.9);
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

const Button = styled.a<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 12px 28px;
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ $primary }) => ($primary ? 'transparent' : 'rgba(179, 136, 255, 0.45)')};
  background: ${({ $primary }) =>
    $primary ? 'linear-gradient(135deg, #7B2CFF, #9F5CFF)' : 'rgba(5, 1, 15, 0.45)'};
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.colors.glow};
    box-shadow: ${({ theme }) => theme.shadows.glowStrong};
  }
`;

export const Hero: React.FC = () => {
  const goTo = useSectionNav();

  return (
    <HeroSection id="hero" aria-label="Início">
      <Background>
        <SceneVideo name="/media/scenes/hero-black-hole" preload="auto" />
      </Background>
      <Container>
        <Content initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          <Name>Silmara Moreira</Name>
          <Role>.NET, ASP.NET Core - Integrações SAP &amp; Soluções Fiscais</Role>
          <Actions>
            <Button $primary href="#projects" onClick={(event) => goTo(event, '#projects')}>
              Ver projetos
            </Button>
            <Button href="#footer" onClick={(event) => goTo(event, '#footer')}>
              Contato
            </Button>
          </Actions>
        </Content>
      </Container>
    </HeroSection>
  );
};
