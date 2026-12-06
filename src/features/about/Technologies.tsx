import React from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';

const TechContainer = styled(Section)``;

const CategoryCard = styled(Card)``;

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

const technologies = [
  {
    category: 'Frontend',
    techs: ['React', 'Angular', 'TypeScript', 'JavaScript', 'SAP UI5', 'HTML5 / CSS3', 'Styled-components'],
  },
  {
    category: 'Backend',
    techs: ['C#', '.NET 8 / ASP.NET Core', 'APIs REST', 'Microsserviços', 'GraphQL', 'SOAP', 'WebSockets', 'Entity Framework Core', 'Dapper'],
  },
  {
    category: 'Dados & Infra',
    techs: ['SQL Server', 'PostgreSQL', 'MySQL', 'SAP HANA', 'Redis', 'Docker', 'Kubernetes', 'CI/CD (GitLab)', 'Microsoft Azure'],
  },
  {
    category: 'Mensageria & Arquitetura',
    techs: ['RabbitMQ', 'Event-Driven', 'Outbox Pattern', 'CQRS', 'Clean Architecture', 'Arquitetura Hexagonal', 'DDD'],
  },
  {
    category: 'Enterprise & Integração',
    techs: ['SAP Business One', 'SAP ERP', 'NF-e / NFS-e / CT-e / GNRE', 'TaxPlus', 'TaxOne / Mastersaf', 'Webservices SEFAZ', 'Qive (Arquivei)', 'Integrações Corporativas', 'Sistemas Legados'],
  },
  {
    category: 'GenAI',
    techs: ['LLMs', 'Agentes de IA com ferramentas e APIs', 'MCP · Model Context Protocol', 'Claude Code · Dev assistido por IA', 'Práticas AI First'],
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
              <CategoryCard key={index}>
                <CategoryTitle>{tech.category}</CategoryTitle>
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
