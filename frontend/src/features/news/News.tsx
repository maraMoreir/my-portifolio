import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { formatDate } from '../../shared/utils/formatDate';
import { Pagination } from '../../shared/components/Pagination';
import { useMediaQuery } from '../../shared/hooks/useMediaQuery';
import { Intro, LiveBadge, Lead } from '../../shared/components/SectionIntro';
import { NEWS_ITEMS, type Category, type NewsItem } from './newsData';
import { MOBILE_PAGE_SIZE, PAGE_SIZE, categoriesWithItems, filterNews, newsArticlePath, topicsOf } from './newsUtils';

const NewsSection = styled(Section)`
  min-height: auto;
`;

const Toolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
  justify-content: center;
`;

const FilterButton = styled(Tag).attrs({ as: 'button', type: 'button' })<{ $active?: boolean }>`
  cursor: pointer;
  font-family: inherit;
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : 'rgba(123, 44, 255, 0.2)')};
  transition: background ${({ theme }) => theme.transition.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
  }
`;

const ResultCount = styled.p`
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const NewsCard = styled(Card)`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  cursor: pointer;
  transition: border-color ${({ theme }) => theme.transition.fast}, transform ${({ theme }) => theme.transition.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const CardLink = styled(Link)`
  color: inherit;
  text-decoration: none;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible::after {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

const CardHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const CategoryBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 700;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: ${({ theme }) => theme.colors.text};
`;

const OfficialBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  border: 1px solid rgba(46, 204, 113, 0.6);
  color: #2ecc71;
`;

const NewsTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.4;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const NewsMeta = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Summary = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.6;

  p {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  p + p {
    margin-top: ${({ theme }) => theme.spacing.sm};
  }
`;

const Topics = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-top: ${({ theme }) => theme.spacing.md};
`;

const SourceLine = styled.p`
  margin-top: auto;
  padding-top: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};

  a {
    position: relative;
    z-index: 1;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.glow};
  }
`;

const ReadMore = styled.span`
  align-self: flex-start;
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.glow};
`;

const NewsItemCard: React.FC<{ item: NewsItem }> = ({ item }) => (
  <NewsCard as="article" $glass>
    <CardHeader>
      <CategoryBadge>{item.category}</CategoryBadge>
      <OfficialBadge>Fonte oficial</OfficialBadge>
    </CardHeader>
    <NewsTitle>
      <CardLink to={newsArticlePath(item.id)}>{item.title}</CardLink>
    </NewsTitle>
    <NewsMeta>Publicado em {formatDate(item.publishedAt)}</NewsMeta>
    <Summary>
      <p>{item.summary[0]}</p>
    </Summary>
    <ReadMore aria-hidden="true">Ler artigo completo →</ReadMore>
    <Topics>
      {item.topics.map((itemTopic) => (
        <Tag key={itemTopic}>{itemTopic}</Tag>
      ))}
    </Topics>
    <SourceLine>
      Fonte:{' '}
      <a href={item.source.url} target="_blank" rel="noopener noreferrer">
        {item.source.name} ↗
      </a>
    </SourceLine>
  </NewsCard>
);

export const News: React.FC<{ items?: NewsItem[] }> = ({ items: all = NEWS_ITEMS }) => {
  const [category, setCategory] = useState<Category | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [requestedPage, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  const isPhone = useMediaQuery('(max-width: 768px)');
  const pageSize = isPhone ? MOBILE_PAGE_SIZE : PAGE_SIZE;

  const filtered = filterNews(all, { category, topic });
  const totalPages = Math.ceil(filtered.length / pageSize);
  const page = Math.min(requestedPage, Math.max(1, totalPages));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const filtering = Boolean(category || topic);

  const selectCategory = (value: Category | null) => {
    setCategory(value);
    setTopic(null);
    setPage(1);
  };

  const toggleTopic = (value: string) => {
    setTopic((currentTopic) => (currentTopic === value ? null : value));
    setPage(1);
  };

  const goToPage = (next: number) => {
    setPage(next);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <NewsSection id="news" ref={sectionRef}>
      <Container>
        <SectionTitle>Blog</SectionTitle>
        <Intro>
          <LiveBadge>Atualizado automaticamente</LiveBadge>
          <Lead>Acompanhe as novidades sobre as tecnologias.</Lead>
          <p>Os textos são gerados por IA a partir das fontes oficiais, indicadas em cada artigo.</p>
        </Intro>

        <Toolbar>
          <FilterBar role="group" aria-label="Filtrar por categoria">
            <FilterButton $active={category === null} onClick={() => selectCategory(null)} aria-pressed={category === null}>
              Todas
            </FilterButton>
            {categoriesWithItems(all).map((categoryOption) => (
              <FilterButton key={categoryOption} $active={category === categoryOption} onClick={() => selectCategory(categoryOption)} aria-pressed={category === categoryOption}>
                {categoryOption}
              </FilterButton>
            ))}
          </FilterBar>
          {category && (
            <FilterBar role="group" aria-label={`Tecnologias de ${category}`}>
              {topicsOf(all, category).map((topicOption) => (
                <FilterButton key={topicOption} $active={topic === topicOption} onClick={() => toggleTopic(topicOption)} aria-pressed={topic === topicOption}>
                  {topicOption}
                </FilterButton>
              ))}
            </FilterBar>
          )}
          <ResultCount aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'artigo' : 'artigos'}
            {filtering ? (filtered.length === 1 ? ' encontrado' : ' encontrados') : ''}
            {totalPages > 1 ? ` · página ${page} de ${totalPages}` : ''}
          </ResultCount>
        </Toolbar>

        <FadeInWhenVisible delay={0.1}>
          <Grid $columns={3}>
            {visible.map((item) => (
              <NewsItemCard key={item.id} item={item} />
            ))}
          </Grid>
        </FadeInWhenVisible>

        {totalPages > 1 && (
          <Pagination page={page} totalPages={totalPages} label="Páginas do Blog" onPageChange={goToPage} />
        )}
      </Container>
    </NewsSection>
  );
};
