import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { formatDate } from '../../shared/utils/formatDate';
import { env } from '../../config/env';
import { Input } from '../../shared/components/Form';
import { getRadarStats, searchRadarNews, type RadarPage, type RadarStats } from '../../services/radarService';
import { PAGE_SIZE, TOPIC_GROUPS, formatDateTime, pageList, type TopicFilter } from './radarUtils';
import { impactLevel, isNewTechnicalNote, isOfficialSource, newsAgency, newsImpacts, newsType } from './radarInsights';

const RadarSection = styled(Section)`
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

const LiveBadge = styled.span`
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
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #2ecc71;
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

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const FilterGroupTitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const CardHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const TypeBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 700;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: ${({ theme }) => theme.colors.text};
`;

const SourceBadge = styled.span<{ $official: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  border: 1px solid ${({ $official }) => ($official ? 'rgba(46, 204, 113, 0.6)' : 'rgba(255, 255, 255, 0.2)')};
  color: ${({ $official, theme }) => ($official ? '#2ecc71' : theme.colors.textSecondary)};
`;

const NewBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 700;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
`;

const Agency = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const IMPACT_COLORS = { confirmado: '#ff6b6b', 'possível': '#f5a623', informativo: '#8a94a6' } as const;

const Impact = styled.div<{ $level: keyof typeof IMPACT_COLORS }>`
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm};
  border-left: 3px solid ${({ $level }) => IMPACT_COLORS[$level]};
  background: rgba(255, 255, 255, 0.04);
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textSecondary};

  strong {
    display: block;
    color: ${({ $level }) => IMPACT_COLORS[$level]};
    margin-bottom: 2px;
  }

  ul {
    margin: 0;
    padding-left: ${({ theme }) => theme.spacing.md};
  }
`;

const SourceLink = styled.span`
  margin-top: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.glow};
`;

const NewsCard = styled(Card)<{ $highlight?: boolean }>`
  ${({ $highlight, theme }) => ($highlight ? `border: 1px solid ${theme.colors.primary}; box-shadow: 0 0 18px rgba(123, 44, 255, 0.35);` : '')}
  display: flex;
  flex-direction: column;
  height: 100%;
  color: inherit;
  text-decoration: none;
`;

const NewsMeta = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const NewsTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.4;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  flex-grow: 1;
`;

const Topics = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const Status = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Toolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const SearchInput = styled(Input)`
  max-width: 520px;
  width: 100%;
  margin: 0 auto;
`;

const TopicBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
  justify-content: center;
`;

const TopicButton = styled(Tag).attrs({ as: 'button', type: 'button' })<{ $active?: boolean }>`
  cursor: pointer;
  font-family: inherit;
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : 'rgba(123, 44, 255, 0.2)')};
  transition: background ${({ theme }) => theme.transition.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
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

const ResultCount = styled.p`
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/**
 * "Radar da Reforma": news about the tax reform (IBS, CBS, ISS) and its fiscal
 * documents (NF-e, CT-e, BP-e, DC-e, Notas Técnicas...). The API keeps the whole
 * history; here it's paged, searchable by text and filterable by topic. Only
 * headline, source and date are shown, linking to the original article.
 * Hidden when no API is configured.
 */
export const RadarReforma: React.FC = () => {
  // Each response is tagged with the request it answers, so "loading" is simply
  // "the latest response isn't for the current request" (no setState in the effect body).
  const [response, setResponse] = useState<{ key: string; data: RadarPage | null; failed: boolean } | null>(null);
  const [searchText, setSearchText] = useState('');
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const isFirstLoad = useRef(true);

  // Debounce typing so every keystroke doesn't hit the API.
  useEffect(() => {
    const id = setTimeout(() => {
      setQuery(searchText);
      setPage(1);
    }, 400);
    return () => clearTimeout(id);
  }, [searchText]);

  const [stats, setStats] = useState<RadarStats | null>(null);
  const requestKey = JSON.stringify([query, topic, page]);

  useEffect(() => {
    if (!env.hasApi) return;
    let cancelled = false;
    getRadarStats()
      .then((data) => {
        if (!cancelled) setStats(data);
      })
      .catch((err) => console.error('Failed to load radar stats:', err));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!env.hasApi) return;
    let cancelled = false;

    searchRadarNews({ q: query, topic: topic ?? undefined, page, pageSize: PAGE_SIZE })
      .then((data) => {
        if (!cancelled) setResponse({ key: requestKey, data, failed: false });
      })
      .catch((err) => {
        console.error('Failed to load radar news:', err);
        if (!cancelled) setResponse((prev) => ({ key: requestKey, data: prev?.data ?? null, failed: true }));
      });

    return () => {
      cancelled = true;
    };
  }, [query, topic, page, requestKey]);

  const result = response?.data ?? null;
  const isLoading = response?.key !== requestKey;
  const failed = !isLoading && Boolean(response?.failed);

  const goToPage = (next: number) => {
    setPage(next);
    if (!isFirstLoad.current) sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    isFirstLoad.current = false;
  }, []);

  const toggleTopic = (value: string) => {
    setTopic((prev) => (prev === value ? null : value));
    setPage(1);
  };

  const selectTopic = (value: string) => {
    setTopic(value);
    setPage(1);
  };

  // A filter is lit when it, or one of its refinements, is selected.
  const isActive = (filter: TopicFilter) =>
    topic === filter.value || Boolean(filter.refinements?.some((r) => r.value === topic));
  const openFilter = TOPIC_GROUPS.flatMap((g) => g.filters).find((f) => f.refinements && isActive(f));

  if (!env.hasApi) return null;

  const items = result?.items ?? [];
  const totalPages = result?.totalPages ?? 0;
  const filtering = Boolean(query.trim() || topic);

  return (
    <RadarSection id="radar" ref={sectionRef}>
      <Container>
        <SectionTitle>Radar da Reforma Tributária</SectionTitle>
        <Intro>
          <LiveBadge>Atualizado automaticamente</LiveBadge>
          <Lead>Acompanhe as principais atualizações da Reforma Tributária e do ecossistema fiscal brasileiro.</Lead>
          <p>
            Monitore mudanças na legislação, atualizações técnicas, Notas Técnicas e impactos relacionados ao
            IBS, CBS, Imposto Seletivo e documentos fiscais eletrônicos.
          </p>
          <p>
            Informações organizadas por categorias, com histórico de publicações, identificação de possíveis
            impactos técnicos e acesso às fontes originais.
          </p>
          <p>Atualização automática para manter você informado sobre a evolução do cenário tributário brasileiro.</p>
        </Intro>

        {stats && (
          <Indicators aria-label="Indicadores do Radar">
            <Indicator $glass>
              <IndicatorLabel>Atualizações</IndicatorLabel>
              <IndicatorValue>{stats.totalItems}</IndicatorValue>
              <IndicatorHint>Publicações monitoradas</IndicatorHint>
            </Indicator>
            <Indicator $glass>
              <IndicatorLabel>Categorias</IndicatorLabel>
              <IndicatorValue>{stats.topicsTracked}</IndicatorValue>
              <IndicatorHint>Temas acompanhados</IndicatorHint>
            </Indicator>
            <Indicator $glass>
              <IndicatorLabel>Última atualização</IndicatorLabel>
              <IndicatorValueSmall>{stats.lastCollectedAt ? formatDateTime(stats.lastCollectedAt) : '—'}</IndicatorValueSmall>
              <IndicatorHint>Sincronização do radar</IndicatorHint>
            </Indicator>
            <Indicator $glass>
              <IndicatorLabel>Fontes</IndicatorLabel>
              <IndicatorValue>{stats.sources}</IndicatorValue>
              <IndicatorHint>Portais e veículos monitorados</IndicatorHint>
            </Indicator>
          </Indicators>
        )}

        <Toolbar>
          <SearchInput
            type="search"
            placeholder="Buscar por documento, tributo, palavra-chave ou fonte (ex.: NFS-e, IBS, split payment, Contábeis)"
            aria-label="Buscar notícias do Radar"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <TopicBar>
            <TopicButton $active={topic === null} onClick={() => { setTopic(null); setPage(1); }} aria-pressed={topic === null}>
              Todos os temas
            </TopicButton>
          </TopicBar>
          {TOPIC_GROUPS.map((group) => (
            <FilterGroup key={group.title}>
              <FilterGroupTitle id={`radar-group-${group.title}`}>{group.title}</FilterGroupTitle>
              <TopicBar role="group" aria-labelledby={`radar-group-${group.title}`}>
                {group.filters.map((filter) => (
                  <TopicButton
                    key={filter.label}
                    $active={isActive(filter)}
                    onClick={() => (filter.refinements && isActive(filter) && topic !== filter.value ? selectTopic(filter.value) : toggleTopic(filter.value))}
                    aria-pressed={isActive(filter)}
                  >
                    {filter.label}
                  </TopicButton>
                ))}
              </TopicBar>
            </FilterGroup>
          ))}
          {openFilter?.refinements && (
            <TopicBar role="group" aria-label={`Refinar ${openFilter.label}`}>
              <TopicButton $active={topic === openFilter.value} onClick={() => selectTopic(openFilter.value)} aria-pressed={topic === openFilter.value}>
                Todos os {openFilter.label}
              </TopicButton>
              {openFilter.refinements.map((r) => (
                <TopicButton key={r.value} $active={topic === r.value} onClick={() => selectTopic(r.value)} aria-pressed={topic === r.value}>
                  {r.label}
                </TopicButton>
              ))}
            </TopicBar>
          )}
          {result && !failed && (
            <ResultCount aria-live="polite">
              {result.totalItems} {result.totalItems === 1 ? 'notícia' : 'notícias'}
              {filtering ? ' encontradas' : ' no histórico'}
              {totalPages > 1 ? ` · página ${result.page} de ${totalPages}` : ''}
            </ResultCount>
          )}
        </Toolbar>

        {isLoading && !result ? (
          <Status>Carregando notícias...</Status>
        ) : failed ? (
          <Status role="alert">Não foi possível carregar as notícias agora. Tente novamente mais tarde.</Status>
        ) : items.length === 0 ? (
          <Status>{filtering ? 'Nenhuma notícia encontrada para esse filtro.' : 'Nenhuma notícia encontrada ainda.'}</Status>
        ) : (
          <FadeInWhenVisible delay={0.1}>
            <Grid $columns={3} style={{ opacity: isLoading ? 0.5 : 1 }}>
              {items.map((item) => {
                const agency = newsAgency(item.title, item.source);
                const impacts = newsImpacts(item.topics);
                const official = isOfficialSource(item.url);
                const level = impactLevel(item.topics, official);
                const isNewNote = isNewTechnicalNote(item.title, item.topics, item.publishedAt);
                return (
                  <NewsCard key={item.id} as="a" href={item.url} target="_blank" rel="noopener noreferrer" $glass $highlight={isNewNote}>
                    <CardHeader>
                      {isNewNote && <NewBadge>Nova</NewBadge>}
                      <TypeBadge>{newsType(item.title, item.topics)}</TypeBadge>
                      <SourceBadge $official={official}>{official ? 'Fonte oficial' : 'Imprensa'}</SourceBadge>
                      {agency && <Agency>{agency}</Agency>}
                    </CardHeader>
                    <NewsTitle>{item.title}</NewsTitle>
                    <NewsMeta>
                      {item.source} · Publicado em {formatDate(item.publishedAt)}
                    </NewsMeta>
                    <Topics>
                      {item.topics.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </Topics>
                    <Impact $level={level}>
                      <strong>
                        {level === 'confirmado'
                          ? '⚠ Impacto técnico confirmado'
                          : level === 'possível'
                            ? '⚠ Possível impacto técnico'
                            : 'ℹ Conteúdo informativo'}
                      </strong>
                      {impacts.length > 0 && (
                        <ul>
                          {impacts.map((i) => (
                            <li key={i}>{i}</li>
                          ))}
                        </ul>
                      )}
                    </Impact>
                    <SourceLink>Ler na fonte ↗</SourceLink>
                  </NewsCard>
                );
              })}
            </Grid>
          </FadeInWhenVisible>
        )}

        {totalPages > 1 && !failed && (
          <Pagination aria-label="Páginas do Radar">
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
    </RadarSection>
  );
};
