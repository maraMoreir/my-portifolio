import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { formatDate } from '../../shared/utils/formatDate';
import { pageList } from '../../shared/utils/pageList';
import { useMediaQuery } from '../../shared/hooks/useMediaQuery';
import { LAST_REVIEWED_AT, NEWS_ITEMS, type Category, type NewsItem } from './newsData';
import { MOBILE_PAGE_SIZE, PAGE_SIZE, categoriesWithItems, filterNews, newsArticlePath, newsStats, topicsOf } from './newsUtils';

const NewsSection = styled(Section)`
  min-height: auto;
`;


const Indicators = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Indicator = styled(Card)`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.md};
`;

const IndicatorLabel = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const IndicatorValue = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: ${({ theme }) => theme.spacing.xs} 0;
`;

const IndicatorValueSmall = styled(IndicatorValue)`
  font-size: ${({ theme }) => theme.fontSizes.md};
`;

const IndicatorHint = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Toolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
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

  /* Stretches the link over the whole card, so clicking anywhere opens the article. */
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

// The source closes the card, pinned to the bottom so cards in a row line up.
const SourceLine = styled.p`
  margin-top: auto;
  padding-top: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};

  a {
    /* Above the card's stretched link, so it still opens the official page. */
    position: relative;
    z-index: 1;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.glow};
  }
`;

const Pagination = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  justify-content: center;
  align-items: center;
  margin-top: ${({ theme }) => theme.spacing.xl};
`;

const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 40px;
  height: 40px;
  padding: 0 ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ $active, theme }) => ($active ? theme.colors.primary : 'rgba(255, 255, 255, 0.15)')};
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : 'rgba(255, 255, 255, 0.05)')};
  color: ${({ theme }) => theme.colors.text};
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Ellipsis = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};
  padding: 0 ${({ theme }) => theme.spacing.xs};
`;

const ReadMore = styled.span`
  align-self: flex-start;
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.glow};
`;

/**
 * Short card: title, date and the first paragraph. The whole card is a link to
 * the item's page (/novidades/:id), which has the longer article: the title's
 * link is stretched over the card, and the source link stays clickable on top.
 */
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
      {item.topics.map((t) => (
        <Tag key={t}>{t}</Tag>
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

/**
 * "Novidades": recent changes in the technologies of the Tecnologias section,
 * each one rewritten as a short, didactic summary with the official source at
 * the end. Same layout as the Radar da Reforma (indicators, filters, cards and
 * pages), but the content is curated in newsData.ts, so it needs no API.
 */
export const News: React.FC<{ items?: NewsItem[] }> = ({ items: all = NEWS_ITEMS }) => {
  const [category, setCategory] = useState<Category | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [requestedPage, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  // Phones get fewer cards per page, so the section isn't endless to scroll.
  const isPhone = useMediaQuery('(max-width: 768px)');
  const pageSize = isPhone ? MOBILE_PAGE_SIZE : PAGE_SIZE;

  const filtered = filterNews(all, { category, topic });
  const totalPages = Math.ceil(filtered.length / pageSize);
  // Keeps the page valid if the list gets shorter (e.g. a different items prop).
  const page = Math.min(requestedPage, Math.max(1, totalPages));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const stats = newsStats(all);
  const filtering = Boolean(category || topic);

  const selectCategory = (value: Category | null) => {
    setCategory(value);
    setTopic(null);
    setPage(1);
  };

  const toggleTopic = (value: string) => {
    setTopic((prev) => (prev === value ? null : value));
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

        <Indicators aria-label="Indicadores do Blog">
          <Indicator $glass>
            <IndicatorLabel>Artigos</IndicatorLabel>
            <IndicatorValue>{stats.total}</IndicatorValue>
            <IndicatorHint>Resumos publicados</IndicatorHint>
          </Indicator>
          <Indicator $glass>
            <IndicatorLabel>Tecnologias</IndicatorLabel>
            <IndicatorValue>{stats.technologies}</IndicatorValue>
            <IndicatorHint>Temas acompanhados</IndicatorHint>
          </Indicator>
          <Indicator $glass>
            <IndicatorLabel>Última revisão</IndicatorLabel>
            <IndicatorValueSmall>{formatDate(LAST_REVIEWED_AT)}</IndicatorValueSmall>
            <IndicatorHint>Fontes conferidas</IndicatorHint>
          </Indicator>
          <Indicator $glass>
            <IndicatorLabel>Fontes</IndicatorLabel>
            <IndicatorValue>{stats.sources}</IndicatorValue>
            <IndicatorHint>Sites oficiais</IndicatorHint>
          </Indicator>
        </Indicators>

        <Toolbar>
          <FilterBar role="group" aria-label="Filtrar por categoria">
            <FilterButton $active={category === null} onClick={() => selectCategory(null)} aria-pressed={category === null}>
              Todas
            </FilterButton>
            {categoriesWithItems(all).map((c) => (
              <FilterButton key={c} $active={category === c} onClick={() => selectCategory(c)} aria-pressed={category === c}>
                {c}
              </FilterButton>
            ))}
          </FilterBar>
          {category && (
            <FilterBar role="group" aria-label={`Tecnologias de ${category}`}>
              {topicsOf(all, category).map((t) => (
                <FilterButton key={t} $active={topic === t} onClick={() => toggleTopic(t)} aria-pressed={topic === t}>
                  {t}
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
          <Pagination aria-label="Páginas do Blog">
            <PageButton onClick={() => goToPage(page - 1)} disabled={page <= 1} aria-label="Página anterior">
              ‹
            </PageButton>
            {pageList(page, totalPages).map((p, i) =>
              p === null ? (
                <Ellipsis key={`gap-${i}`}>…</Ellipsis>
              ) : (
                <PageButton key={p} $active={p === page} onClick={() => goToPage(p)} aria-current={p === page ? 'page' : undefined}>
                  {p}
                </PageButton>
              ),
            )}
            <PageButton onClick={() => goToPage(page + 1)} disabled={page >= totalPages} aria-label="Próxima página">
              ›
            </PageButton>
          </Pagination>
        )}
      </Container>
    </NewsSection>
  );
};
