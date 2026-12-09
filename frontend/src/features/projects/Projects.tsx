import React from "react";
import styled from "styled-components";
import { Bot, Network, Radar, type LucideIcon } from "lucide-react";
import { IconTile } from "../../shared/components/IconTile";
import { Container, Section, Grid } from "../../shared/components/Layout";
import { Card } from "../../shared/components/Card";
import { SectionTitle } from "../../shared/components/SectionTitle";
import { FadeInWhenVisible } from "../../shared/animations/FadeInWhenVisible";

const ProjectsContainer = styled(Section)``;

const Intro = styled.p`
  text-align: center;
  max-width: 760px;
  margin: -${({ theme }) => theme.spacing.md} auto ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const ProjectCard = styled(Card)`
  display: flex;
  flex-direction: column;
`;

const ProjectIcon = styled(IconTile)`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ProjectTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const ProjectDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  flex: 1;
`;

const ProjectLink = styled.a`
  margin-top: ${({ theme }) => theme.spacing.md};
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
  link?: { href: string; label: string; external?: boolean };
}

const projects: Project[] = [
  {
    icon: Radar,
    name: "Radar da Reforma Tributária",
    description:
      "Plataforma de monitoramento de notícias, legislação e atualizações técnicas relacionadas à Reforma Tributária e aos documentos fiscais eletrônicos.",
    link: { href: "#radar", label: "Ver o Radar" },
  },
  {
    icon: Network,
    name: "Sistemas Distribuídos e Integrações",
    description:
      "RetailFlow: PDV para varejo multi-ERP em .NET que continua vendendo sem internet, com mensageria RabbitMQ e Outbox/Inbox, NFC-e emitida na loja, NF-e na nuvem e integração com diferentes ERPs.",
    link: { href: "https://github.com/maraMoreir/retail-flow", label: "Ver o RetailFlow no GitHub", external: true },
  },
  {
    icon: Bot,
    name: "Inteligência Artificial e MCP",
    description:
      "Agentes de IA integrados a ferramentas e APIs via Model Context Protocol (MCP). Career Agent: agente de carreira integrado ao Claude Desktop via MCP, que busca vagas, calcula a compatibilidade com o perfil e prepara a candidatura, sempre com aprovação humana.",
    link: { href: "https://github.com/maraMoreir/career-agent", label: "Ver o Career Agent no GitHub", external: true },
  },
];

export const Projects: React.FC = () => (
  <ProjectsContainer id="projects">
    <Container>
      <SectionTitle>Projetos</SectionTitle>
      <Intro>
        Soluções e experimentos que demonstram minha experiência em engenharia de software, integração de
        sistemas, arquitetura de aplicações e exploração de novas tecnologias.
      </Intro>
      <FadeInWhenVisible delay={0.2}>
        <Grid $columns={3}>
          {projects.map((project) => (
            <ProjectCard key={project.name} $glass>
              <ProjectIcon icon={project.icon} />
              <ProjectTitle>{project.name}</ProjectTitle>
              <ProjectDescription>{project.description}</ProjectDescription>
              {project.link && (
                <ProjectLink
                  href={project.link.href}
                  {...(project.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {project.link.label} {project.link.external ? "↗" : "→"}
                </ProjectLink>
              )}
            </ProjectCard>
          ))}
        </Grid>
      </FadeInWhenVisible>
    </Container>
  </ProjectsContainer>
);
