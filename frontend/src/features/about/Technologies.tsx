import React from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { TECH_CATEGORIES } from './technologiesData';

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


export const Technologies: React.FC = () => {
  return (
    <TechContainer id="technologies">
      <Container>
        <SectionTitle>Tecnologias</SectionTitle>

        <FadeInWhenVisible delay={0.2}>
          <Grid $columns={2}>
            {TECH_CATEGORIES.map((tech, index) => (
              <CategoryCard
                key={index}
                $featured={tech.featured}
                // With the featured card on its own row, an odd last card spans both columns.
                style={index === TECH_CATEGORIES.length - 1 && TECH_CATEGORIES.filter((t) => !t.featured).length % 2 === 1 ? { gridColumn: '1 / -1' } : undefined}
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
