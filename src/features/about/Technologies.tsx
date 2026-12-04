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
    techs: ['React', 'TypeScript', 'Styled-components', 'HTML5 / CSS3'],
  },
  {
    category: 'Backend',
    techs: ['C#', '.NET / ASP.NET Core', 'Entity Framework Core'],
  },
  {
    category: 'Dados & Infra',
    techs: ['SQL Server', 'PostgreSQL', 'MySQL', 'Docker', 'RabbitMQ', 'Microsoft Azure'],
  },
  {
    category: 'Enterprise & Integração',
    techs: ['SAP Business One', 'SAP ERP', 'Integrações Corporativas', 'NF-e / NFSe / DFe', 'Sistemas Legados'],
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
                    <Tag key={i}>{item}</Tag>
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
