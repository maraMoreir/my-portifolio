import React from 'react';
import styled from 'styled-components';
import { Car, Earth, Network, Radar, Sun, Telescope, type LucideIcon } from 'lucide-react';
import { IconTile } from '../../shared/components/IconTile';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';

const ProjectsContainer = styled(Section)``;

const ProjectCard = styled(Card)`
  display: flex;
  flex-direction: column;
`;

const ProjectIcon = styled(IconTile)`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ProjectTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const ProjectDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  flex: 1;
`;

const ProjectLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.md};
`;

const ProjectLink = styled.a`
  color: ${({ theme }) => theme.colors.glow};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

interface Project {
  icon: LucideIcon;
  name: string;
  description: string;
  links: ProjectLinkData[];
}

interface ProjectLinkData {
  href: string;
  label: string;
  external?: boolean;
}

const projects: Project[] = [
  {
    icon: Radar,
    name: 'Radar da Reforma Tributária',
    description:
      'Plataforma de monitoramento de notícias, legislação e atualizações técnicas relacionadas à Reforma Tributária e aos documentos fiscais eletrônicos.',
    links: [{ href: '#radar', label: 'Ver o Radar' }],
  },
  {
    icon: Network,
    name: 'PDV Offline-First Multi-ERP Multi-tenant',
    description:
      'PDV para varejo multi-ERP em .NET que continua vendendo sem internet, com mensageria RabbitMQ e Outbox/Inbox, NFC-e emitida na loja, NF-e na nuvem e integração com diferentes ERPs.',
    links: [{ href: 'https://github.com/maraMoreir/retail-flow', label: 'Ver o RetailFlow no GitHub', external: true }],
  },
  {
    icon: Telescope,
    name: 'ExoAtlas',
    description:
      'Catálogo de exoplanetas em .NET 11 com os dados do NASA Exoplanet Archive, imagens da NASA, filtros combinados e indicadores de habitabilidade comparados à Terra e a Júpiter.',
    links: [
      { href: 'https://exoatlas-web.onrender.com/', label: 'Ver online', external: true },
      { href: 'https://github.com/maraMoreir/exo-atlas', label: 'GitHub', external: true },
    ],
  },
  {
    icon: Earth,
    name: 'Planetary Pulse',
    description:
      'Monitoramento de eventos naturais em .NET 11: sincroniza a EONET da NASA, cruza incêndios, tempestades e vulcões com áreas monitoradas e avisa por webhook, com painel em globo 3D.',
    links: [
      { href: 'https://planetary-pulse-4opd.onrender.com/', label: 'Ver online', external: true },
      { href: 'https://github.com/maraMoreir/planetary-pulse', label: 'GitHub', external: true },
    ],
  },
  {
    icon: Sun,
    name: 'Space Weather Telemetry',
    description:
      'Painel em tempo real do clima espacial em ASP.NET Core 11: lê flares, CMEs, tempestades geomagnéticas e asteroides da NASA, calcula o risco e envia alertas via SignalR.',
    links: [
      { href: 'https://swt-api-qo6i.onrender.com/', label: 'Ver online', external: true },
      { href: 'https://github.com/maraMoreir/space-weather-telemetry', label: 'GitHub', external: true },
    ],
  },
  {
    icon: Car,
    name: 'Saga BMW Goiânia',
    description:
      'Redesign do site da concessionária Saga BMW Goiânia em React 19 e TypeScript, com visual escuro premium, efeito vidro, animações com GSAP e ScrollTrigger e efeitos de luz em Canvas/WebGL.',
    links: [
      { href: 'https://saga-bmw.onrender.com/', label: 'Ver online', external: true },
      { href: 'https://github.com/maraMoreir/saga-bmw', label: 'GitHub', external: true },
    ],
  },
];

export const Projects: React.FC = () => (
  <ProjectsContainer id="projects">
    <Container>
      <SectionTitle>Projetos</SectionTitle>
      <FadeInWhenVisible delay={0.2}>
        <Grid $columns={3}>
          {projects.map((project) => (
            <ProjectCard key={project.name} $glass>
              <ProjectIcon icon={project.icon} />
              <ProjectTitle>{project.name}</ProjectTitle>
              <ProjectDescription>{project.description}</ProjectDescription>
              <ProjectLinks>
                {project.links.map((link) => (
                  <ProjectLink
                    key={link.href}
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label} {link.external ? '↗' : '→'}
                  </ProjectLink>
                ))}
              </ProjectLinks>
            </ProjectCard>
          ))}
        </Grid>
      </FadeInWhenVisible>
    </Container>
  </ProjectsContainer>
);
