import React from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';

const TechContainer = styled(Section)``;

const CategoryCard = styled(Card)<{ $featured?: boolean }>`
  ${({ $featured, theme }) =>
    $featured &&
    `
    grid-column: 1 / -1;
    border: 1px solid ${theme.colors.primary};
    box-shadow: 0 0 24px rgba(123, 44, 255, 0.25);
  `}
`;

const FocusBadge = styled.span`
  margin-left: ${({ theme }) => theme.spacing.sm};
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;
  vertical-align: middle;
`;

const CategoryTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.glow};
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

/** Back-End .NET is the main focus, so its card comes first and stands out. */
const technologies = [
  {
    category: 'Backend',
    featured: true,
    techs: ['C#', '.NET', 'ASP.NET Core', 'APIs REST', 'Microsserviços', 'GraphQL', 'SOAP', 'WebSockets', 'Entity Framework Core', 'Dapper', 'JWT', 'Keycloak'],
  },
  {
    category: 'Frontend',
    techs: ['React', 'Angular', 'TypeScript', 'JavaScript', 'SAP UI5', 'HTML5', 'CSS3', 'Styled-components'],
  },
  {
    category: 'Dados & Infraestrutura',
    techs: ['SQL Server', 'PostgreSQL', 'MySQL', 'SAP HANA', 'Redis', 'Docker', 'Kubernetes', 'CI/CD', 'Microsoft Azure'],
  },
  {
    category: 'Mensageria & Arquitetura',
    techs: ['RabbitMQ', 'Arquitetura orientada a eventos', 'Outbox Pattern', 'CQRS', 'Clean Architecture', 'Arquitetura Hexagonal', 'DDD'],
  },
  {
    category: 'Enterprise & Integrações',
    techs: ['SAP Business One', 'SAP ERP', 'SAP DI API', 'SAP UI API', 'SAP MM', 'SAP FI', 'SAP CO', 'SAP PI/PO', 'ABAP', 'Webservices SEFAZ', 'TaxPlus', 'TaxOne', 'Mastersaf', 'Qive'],
  },
  {
    category: 'Inteligência Artificial',
    techs: ['LLMs', 'Agentes de IA', 'Model Context Protocol (MCP)', 'Integração com APIs e ferramentas', 'Claude Code', 'Desenvolvimento assistido por IA'],
  },
];

export const Technologies: React.FC = () => {
  return (
    <TechContainer id="technologies">
      <Container>
        <SectionTitle>Tecnologias</SectionTitle>

        <FadeInWhenVisible delay={0.2}>
          <Grid $columns={2}>
            {technologies.map((tech, index) => (
              <CategoryCard
                key={index}
                $featured={tech.featured}
                // With the featured card on its own row, an odd last card spans both columns.
                style={index === technologies.length - 1 && technologies.filter((t) => !t.featured).length % 2 === 1 ? { gridColumn: '1 / -1' } : undefined}
              >
                <CategoryTitle>
                  {tech.category}
                  {tech.featured && <FocusBadge>Foco principal · .NET</FocusBadge>}
                </CategoryTitle>
                <TechList>
                  {tech.techs.map((item, i) => (
                    <Tag key={i} translate="no">{item}</Tag>
                  ))}
                </TechList>
              </CategoryCard>
            ))}
          </Grid>
        </FadeInWhenVisible>
      </Container>
    </TechContainer>
  );
};
