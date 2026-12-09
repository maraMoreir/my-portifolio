import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Container, Section, Grid } from '../../shared/components/Layout';
import { Card, Tag } from '../../shared/components/Card';
import { SectionTitle } from '../../shared/components/SectionTitle';
import { FadeInWhenVisible } from '../../shared/animations/FadeInWhenVisible';
import { formatDate } from '../../shared/utils/formatDate';
import { env } from '../../config/env';
import { searchRadarNews, type RadarPage } from '../../services/radarService';
import { Intro, LiveBadge, Lead } from '../../shared/components/SectionIntro';
import { PAGE_SIZE, TOPIC_GROUPS, pageList, type TopicFilter } from './radarUtils';
import { impactLevel, isNewTechnicalNote, isOfficialSource, newsAgency, newsImpacts, newsType } from './radarInsights';

const RadarSection = styled(Section)`
  min-height: auto;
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

// Content stays right under the title; only the link is pinned to the bottom
// so cards of different lengths in a row still line up there.
const SourceLink = styled.span`
  margin-top: auto;
  padding-top: ${({ theme }) => theme.spacing.md};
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
  margin-bottom: ${({ theme }) => theme.spacing.sm};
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
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

// The Radar header is more compact than the Blog's: less space between the
// title, the badge, the lead and the topic filters.
const CompactIntro = styled(Intro)`
  margin-top: -40px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  ${LiveBadge} {
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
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

const RetryButton = styled.button`
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid rgba(179, 136, 255, 0.4);
  background: rgba(123, 44, 255, 0.15);
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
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
// The free API server sleeps when idle and takes up to a minute to wake up:
// a failed load is retried a few times before giving up.
const RETRY_DELAYS_MS = [5000, 10000, 20000];

export const TaxReformRadar: React.FC<{ retryDelaysMs?: number[] }> = ({ retryDelaysMs = RETRY_DELAYS_MS }) => {
  // Each response is tagged with the request it answers, so "loading" is simply
  // "the latest response isn't for the current request" (no setState in the effect body).
  const [response, setResponse] = useState<{ key: string; data: RadarPage | null; failed: boolean } | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const isFirstLoad = useRef(true);

  // "Tentar de novo" bumps this to run the request again.
  const [reloads, setReloads] = useState(0);
  // True while a failed request is waiting to be retried (server waking up).
  const [waking, setWaking] = useState(false);
  const requestKey = JSON.stringify([topic, page, reloads]);

  useEffect(() => {
    if (!env.hasApi) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const load = (attempt: number) => {
      searchRadarNews({ topic: topic ?? undefined, page, pageSize: PAGE_SIZE })
        .then((data) => {
          if (cancelled) return;
          setWaking(false);
          setResponse({ key: requestKey, data, failed: false });
        })
        .catch((err) => {
          if (cancelled) return;
          if (attempt < retryDelaysMs.length) {
            setWaking(true);
            timer = setTimeout(() => load(attempt + 1), retryDelaysMs[attempt]);
            return;
          }
          console.error('Failed to load radar news:', err);
          setWaking(false);
          setResponse((prev) => ({ key: requestKey, data: prev?.data ?? null, failed: true }));
        });
    };
    load(0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [topic, page, requestKey, retryDelaysMs]);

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
  const filtering = Boolean(topic);

  return (
    <RadarSection id="radar" ref={sectionRef}>
      <Container>
        <SectionTitle>Radar da Reforma Tributária</SectionTitle>
        <CompactIntro>
          <LiveBadge>Atualizado automaticamente</LiveBadge>
          <Lead>Acompanhe as principais atualizações da Reforma Tributária e do ecossistema fiscal brasileiro.</Lead>
        </CompactIntro>

        <Toolbar>
          {/* All topics side by side in one row, like the Blog filters. */}
          <TopicBar role="group" aria-label="Filtrar por tema">
            <TopicButton $active={topic === null} onClick={() => { setTopic(null); setPage(1); }} aria-pressed={topic === null}>
              Todos os temas
            </TopicButton>
            {TOPIC_GROUPS.flatMap((group) => group.filters).map((filter) => (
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
          <Status aria-live="polite">
            {waking
              ? 'O servidor do Radar está acordando, isso pode levar até um minuto...'
              : 'Carregando notícias...'}
          </Status>
        ) : failed ? (
          <Status role="alert">
            <p>As notícias não carregaram agora. O servidor pode estar fora do ar por alguns minutos.</p>
            <RetryButton onClick={() => setReloads((n) => n + 1)}>Tentar de novo</RetryButton>
          </Status>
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
