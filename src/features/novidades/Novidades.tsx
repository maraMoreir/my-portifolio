import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { formatDate } from '../../shared/utils/formatDate';
import { pageList } from '../../shared/utils/pageList';
import { LAST_REVIEWED_AT, NOVIDADES, type Category, type Novidade } from './novidadesData';
import { PAGE_SIZE, categoriesWithItems, filterNovidades, novidadesStats, topicsOf } from './novidadesUtils';

const NovidadesSection = styled(Section)`
  min-height: auto;
`;

const Intro = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 760px;
  margin: -${({ theme }) => theme.spacing.md} auto ${({ theme }) => theme.spacing.xl};
  line-height: 1.6;

  p + p {
    margin-top: ${({ theme }) => theme.spacing.sm};
  }
`;

const CheckedBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  border: 1px solid rgba(46, 204, 113, 0.5);
  color: #2ecc71;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;

  &::before {
    content: '✓';
  }
`;

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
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
  display: flex;
  flex-direction: column;
  height: 100%;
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

const Highlights = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm};
  border-left: 3px solid ${({ theme }) => theme.colors.primary};
  background: rgba(255, 255, 255, 0.04);
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.5;

  strong {
    display: block;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: ${({ theme }) => theme.spacing.xs};
  }

  ul {
    margin: 0;
    padding-left: ${({ theme }) => theme.spacing.md};
  }

  li + li {
    margin-top: 2px;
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

const MoreButton = styled.button`
  align-self: flex-start;
  margin-top: ${({ theme }) => theme.spacing.sm};
  padding: 0;
  border: none;
  background: none;
  font-family: inherit;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.glow};
  cursor: pointer;
`;

/** Shows the first paragraph; the rest and the main points open with "Ver mais". */
const NovidadeCard: React.FC<{ item: Novidade }> = ({ item }) => {
  const [open, setOpen] = useState(false);
  const paragraphs = open ? item.summary : item.summary.slice(0, 1);
  return (
    <NewsCard as="article" $glass>
      <CardHeader>
        <CategoryBadge>{item.category}</CategoryBadge>
        <OfficialBadge>Fonte oficial</OfficialBadge>
      </CardHeader>
      <NewsTitle>{item.title}</NewsTitle>
      <NewsMeta>Publicado em {formatDate(item.publishedAt)}</NewsMeta>
      <Summary>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Summary>
      {open && (
        <Highlights>
          <strong>Principais pontos</strong>
          <ul>
            {item.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </Highlights>
      )}
      <MoreButton onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        {open ? 'Ver menos' : 'Ver mais'}
      </MoreButton>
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
};

/**
 * "Novidades": recent changes in the technologies of the Tecnologias section,
 * each one rewritten as a short, didactic summary with the official source at
 * the end. Same layout as the Radar da Reforma (indicators, filters, cards and
 * pages), but the content is curated in novidadesData.ts, so it needs no API.
 */
export const Novidades: React.FC<{ items?: Novidade[] }> = ({ items: all = NOVIDADES }) => {
  const [category, setCategory] = useState<Category | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [requestedPage, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  const filtered = filterNovidades(all, { category, topic });
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  // Keeps the page valid if the list gets shorter (e.g. a different items prop).
  const page = Math.min(requestedPage, Math.max(1, totalPages));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const stats = novidadesStats(all);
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
    <NovidadesSection id="novidades" ref={sectionRef}>
      <Container>
        <SectionTitle>Novidades</SectionTitle>
        <Intro>
          <CheckedBadge>Conferido nas fontes oficiais</CheckedBadge>
          <Lead>O que mudou nas tecnologias com que eu trabalho, explicado de forma direta.</Lead>
          <p>
            Cada novidade é um resumo didático feito a partir do anúncio ou da documentação oficial, com o link da
            fonte no final para quem quiser se aprofundar.
          </p>
        </Intro>

        <Indicators aria-label="Indicadores das Novidades">
          <Indicator $glass>
            <IndicatorLabel>Novidades</IndicatorLabel>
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
            {filtered.length} {filtered.length === 1 ? 'novidade' : 'novidades'}
            {filtering ? (filtered.length === 1 ? ' encontrada' : ' encontradas') : ''}
            {totalPages > 1 ? ` · página ${page} de ${totalPages}` : ''}
          </ResultCount>
        </Toolbar>

        <FadeInWhenVisible delay={0.1}>
          <Grid $columns={3}>
            {visible.map((item) => (
              <NovidadeCard key={item.id} item={item} />
            ))}
          </Grid>
        </FadeInWhenVisible>

        {totalPages > 1 && (
          <Pagination aria-label="Páginas das Novidades">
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
    </NovidadesSection>
  );
};
